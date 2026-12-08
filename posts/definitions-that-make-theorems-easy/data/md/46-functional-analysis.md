### For 0 &lt; p ≤ 1, dropping the p-th root gives a metric

**Remember:** For 0 &lt; p ≤ 1, ℓᵖ consists of scalar sequences x with ∑ᵢ \|xᵢ\|ᵖ &lt; ∞ under the rootless metric d(x,y) = ∑ᵢ \|xᵢ − yᵢ\|ᵖ.

*Rules out counterexamples. Confidence: medium.* MSC 46B20 (Geometry and structure of normed linear spaces), 54E35. arXiv math.FA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For 0 &lt; p ≤ 1, ℓᵖ is the space of scalar sequences x with ∑ᵢ \|xᵢ\|ᵖ finite. Its distance is d(x,y) = ∑ᵢ \|xᵢ − yᵢ\|ᵖ, with no p-th root.

**Problem.** The function d is a metric on ℓᵖ. For 0 &lt; p &lt; 1, taking its p-th root breaks the triangle inequality.

**How the definition helps.** For 0 &lt; p ≤ 1 the map t ↦ tᵖ is concave on \[0,∞), so \|a + b\|ᵖ ≤ \|a\|ᵖ + \|b\|ᵖ. Summing this over coordinates gives the triangle inequality for d, and symmetry and separation hold term by term (our own). For 0 &lt; p &lt; 1, the rooted distance between two distinct coordinate unit vectors is 2¹⁄ᵖ &gt; 2, while the route through zero has length 2 (our own).

**nLab:** [p-norm](https://ncatlab.org/nlab/show/p-norm). It says: “A variant definition for 0 &lt; p ≤ 1 (which agrees with the usual definition for p = 1, preserving continuity in p) leaves out the pth root; then the result satisfies the triangle inequality (and indeed is a metric)”

**Sources:** none listed.

### Pythagoras is trivial in an inner product space

**Remember:** An inner product space is a real vector space with a symmetric positive definite bilinear form ⟨−,−⟩, where \|v\| = √⟨v,v⟩ and v ⊥ w means ⟨v,w⟩ = 0.

*True by definition.* MSC 46C05 (Hilbert and pre-Hilbert spaces: geometry and topology (including spaces with semidefinite inner product)), 51F20. arXiv math.FA, math.MG. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An inner product space is a real vector space with a symmetric, positive definite bilinear form ⟨−,−⟩. Length and perpendicularity both come from it: \|v\| = √⟨v,v⟩, and v ⊥ w means ⟨v,w⟩ = 0.

**Problem.** In an inner product space, if v ⊥ w then \|v + w\|² = \|v\|² + \|w\|².

**How the definition helps.** Expanding gives \|v + w\|² = \|v\|² + 2⟨v,w⟩ + \|w\|², and the cross term is zero when v ⊥ w. The nLab notes that the real work lies in showing that Euclidean geometry is an inner product space.

**nLab:** [Pythagorean theorem](https://ncatlab.org/nlab/show/Pythagorean+theorem). It says: “That the Pythagorean Theorem holds in an inner product space is trivial; all that matters is establishing that one is, in fact, working in an inner product space.”

**Sources:** none listed.

### Continuity makes the integral of \|x\| a norm, with no identification needed

**Remember:** For real a &lt; b, C\[a,b\] is the space of continuous real functions on \[a,b\] equipped with the norm ‖x‖₁ = ∫ₐᵇ \|x(t)\| dt.

*Rules out counterexamples.* MSC 46E05 (Lattices of continuous, differentiable or analytic functions), 46B20, 26A42. arXiv math.FA, math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For real a &lt; b, C\[a,b\] is the space of continuous real functions on \[a,b\], with ‖x‖₁ = ∫ₐᵇ \|x(t)\| dt.

**Problem.** On C\[a, b\], ‖x‖₁ = ∫ₐᵇ \|x(t)\| dt is a norm. On all integrable functions it is only a seminorm.

**How the definition helps.** A continuous function that is nonzero at one point is nonzero on a whole interval around it. So if x(t₀) ≠ 0, then \|x\| &gt; \|x(t₀)\|/2 on an interval and ‖x‖₁ &gt; 0, and the other norm axioms come from the integral (our own). On all integrable functions, the indicator of one point is nonzero but has ‖x‖₁ = 0, so one must identify functions equal almost everywhere, as in L¹ (our own).

**Paper or page:** [1-Seminorm on Continuous on Closed Interval Real-Valued Functions is Norm](https://proofwiki.org/wiki/1-Seminorm_on_Continuous_on_Closed_Interval_Real-Valued_Functions_is_Norm). It says: “Let ‖x‖₁ := ∫ₐᵇ \|x(t)\| dt be the 1-seminorm. Then ‖·‖₁ is a norm on C\[a, b\].”

**Sources:**

- [ProofWiki, 1-Seminorm on Continuous on Closed Interval Real-Valued Functions is Norm](https://proofwiki.org/wiki/1-Seminorm_on_Continuous_on_Closed_Interval_Real-Valued_Functions_is_Norm)

### The graph norm reduces the closed graph theorem to inversion

**Remember:** The graph norm of a linear map T between normed spaces X and Y is ‖x‖ + ‖Tx‖ on X, matching the norm of (x,Tx) in X × Y.

*True by definition.* MSC 46A30 (Open mapping and closed graph theorems; completeness (including B-, B<sub>r</sub>-completeness)), 47A05. arXiv math.FA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The graph norm of a linear map T from a normed space X to a normed space Y is ‖x‖ + ‖Tx‖ on X. It is the norm of the pair (x,Tx) in X × Y.

**Problem.** A linear map between Banach spaces is bounded if its graph, the set of pairs (x,Tx), is closed.

**How the definition helps.** The graph norm is the norm of the pair (x,Tx), so for Banach X and Y a closed graph makes X complete in the graph norm (our own). The identity from that space to X is then a bounded bijection between Banach spaces (our own). The bounded inverse theorem gives ‖x‖ + ‖Tx‖ ≤ C‖x‖, so T is bounded.

**Paper or page:** [Closed Graph Theorem/Banach Space](https://proofwiki.org/wiki/Closed_Graph_Theorem/Banach_Space). It says: “is closed in the direct product X × Y equipped with the direct product norm”

**Sources:** none listed.

### The dual unit ball recovers the norm of every vector

**Remember:** The dual unit ball of a normed space is the set of linear scalar-valued maps f satisfying \|f(y)\| ≤ ‖y‖ for every vector y.

*Makes the theorem clean to state or prove.* MSC 46B10 (Duality and reflexivity in normed linear and Banach spaces). arXiv math.FA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The dual unit ball of a normed space is the set of linear scalar-valued maps f with \|f(y)\| ≤ ‖y‖ for every vector y. These are the tests that never report more than the norm, and such maps are automatically bounded.

**Problem.** The norm of a vector in a normed space is the supremum of \|f(x)\| over the dual unit ball.

**How the definition helps.** Every f in the ball gives \|f(x)\| ≤ ‖x‖, so the supremum is at most ‖x‖ (our own). For nonzero x, the Hahn–Banach theorem extends tx ↦ t‖x‖ from the line through x to a map in the ball, which attains ‖x‖.

**Paper or page:** [Norm in terms of Normed Dual Space](https://proofwiki.org/wiki/Norm_in_terms_of_Normed_Dual_Space). It says: “$\\ds \\norm x = \\sup\_{f \\in B<sub>X<sup>\\ast</sup></sub><sup>-}</sup> \\cmod {\\map f x}$”

**Sources:** none listed.

### The quotient norm identifies its dual with the annihilator

**Remember:** The annihilator of M is the bounded functionals vanishing on M, and the quotient norm of x + M is inf ‖x + m‖ over m ∈ M.

*Makes the theorem clean to state or prove.* MSC 46B10 (Duality and reflexivity in normed linear and Banach spaces). arXiv math.FA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The annihilator of a subspace M of a normed space X is the set of bounded functionals on X that vanish on M. The quotient norm of a coset x + M is the infimum of ‖x + m‖ over m in M.

**Problem.** For a closed subspace M of a normed space X, the dual of X/M is isometrically isomorphic to the annihilator of M, by a linear bijection that preserves norms.

**How the definition helps.** A functional that vanishes on M is constant on cosets, so it is a functional on X/M, and composing with the quotient map reverses this (our own proof). Since f(x) = f(x + m) for every m in M, taking the infimum over representatives shows that the two norms agree.

**Paper or page:** [Normed Dual Space of Normed Quotient Vector Space is Isometrically Isomorphic to Annihilator](https://proofwiki.org/wiki/Normed_Dual_Space_of_Normed_Quotient_Vector_Space_is_Isometrically_Isomorphic_to_Annihilator). It says: “(X/Y)∗ is isometrically isomorphic to Y⊥”

**Sources:** none listed.

### The operator norm makes bounded maps a complete space

**Remember:** The operator norm of a bounded linear map T is the supremum of ‖Tx‖ over the unit ball ‖x‖ ≤ 1.

*Makes the theorem clean to state or prove.* MSC 46B28 (Spaces of operators; tensor products; approximation properties), 47A05. arXiv math.FA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The operator norm of a bounded linear map T is the supremum of ‖Tx‖ over ‖x‖ ≤ 1. So it gives one error bound for the whole unit ball at once.

**Problem.** Bounded linear maps from a normed space to a Banach space form a Banach space in the operator norm.

**How the definition helps.** A Cauchy sequence of maps is uniformly Cauchy on the unit ball, so completeness of the target gives a linear pointwise limit (our own proof). The bound ‖Tₙx − Tₘx‖ ≤ ε for ‖x‖ ≤ 1 survives the limit in m. So the limit is bounded and the maps converge to it in operator norm.

**nLab:** [Banach space](https://ncatlab.org/nlab/show/Banach+space). It says: “This will be a Banach space if (and, except for degenerate cases of V, only if) W is a Banach space.”

**Sources:** none listed.

### Closed subspaces make distance a quotient norm

**Remember:** The quotient seminorm of x + M is the distance from x to the subspace M, vanishing exactly on the closure of M.

*Rules out counterexamples.* MSC 46B99 (Normed linear spaces and Banach spaces; Banach lattices). arXiv math.FA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The quotient seminorm of a coset x + M is the distance from x to the subspace M. It is zero exactly when x lies in the closure of M.

**Problem.** For a closed subspace M of a normed space, distance to M defines a norm on the cosets.

**How the definition helps.** When M is closed, distance zero puts x in M, so only the zero coset has norm zero (our own proof). Scaling and the triangle inequality give the other norm laws. Without closedness, take M to be the finitely supported sequences in ℓ², where truncation shows that every sequence has distance zero from M.

**Paper or page:** [Quotient Norm is Norm](https://proofwiki.org/wiki/Quotient_Norm_is_Norm). It says: “Then $\\norm {\\, \\cdot \\,}<sub>X/N</sub>$ is indeed a norm.”

**Sources:** none listed.

### Completeness lets pointwise bounds control operator norms

**Remember:** A Banach space is a normed space where every Cauchy sequence converges, and pointwise bounded operators have bounded values at each fixed vector.

*Rules out counterexamples.* MSC 46B99 (Normed linear spaces and Banach spaces; Banach lattices). arXiv math.FA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Banach space is a normed space in which every Cauchy sequence converges, so the Baire category theorem applies to it. A family of operators is pointwise bounded when its values at each fixed vector form a bounded set.

**Problem.** A pointwise bounded family of bounded linear operators from a Banach space into a normed space has uniformly bounded operator norms.

**How the definition helps.** Completeness lets the Baire category theorem find a ball on which the whole family is bounded, and subtraction and scaling move this bound to the unit ball (our own proof). Without completeness the theorem fails. On finitely supported sequences with the supremum norm, the functionals x ↦ nxₙ are bounded at each sequence, yet their norms are n.

**Paper or page:** [From Uniform Boundedness to the Boundary Between Convergence and Divergence](https://arxiv.org/abs/2011.13871). It says: “Let X be a Banach space and let Y be a normed space. Consider a family F of bounded linear operators T : X → Y. If F is pointwise bounded, then it is uniformly bounded.”

**Sources:**

- [Stefan Banach and Hugo Steinhaus, Sur le principe de la condensation de singularités, Fundamenta Mathematicae 9 (1927), 50–61.](https://doi.org/10.4064/fm-9-1-50-61)

### Quotient norms make the quotient map open

**Remember:** For a closed subspace M, the quotient norm of a coset x + M is the infimum of the norms of its vectors.

*True by definition.* MSC 46B99 (Normed linear spaces and Banach spaces; Banach lattices). arXiv math.FA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The quotient norm of a coset x + M, for a closed subspace M, is the infimum of the norms of its vectors. So a coset has norm below r exactly when some vector in it has norm below r (our own).

**Problem.** The map sending vectors to cosets of a closed subspace is open in the quotient norm. That is, it sends open sets to open sets.

**How the definition helps.** The definition says that the quotient map sends the open ball of radius r about 0 onto the open ball of radius r about 0 (our own proof). Translation moves this to balls about any point (our own argument), and open sets are unions of balls. No completeness or open mapping theorem is needed.

**Paper or page:** [Quotient Mapping Maps Unit Open Ball in Normed Vector Space to Unit Open Ball in Normed Quotient Vector Space](https://proofwiki.org/wiki/Quotient_Mapping_Maps_Unit_Open_Ball_in_Normed_Vector_Space_to_Unit_Open_Ball_in_Normed_Quotient_Vector_Space). It says: “\\map \\pi {B<sub>X</sub>} = B<sub>X/N</sub>”

**Sources:** none listed.

### The quotient norm lets close cosets lift to close vectors

**Remember:** For a closed subspace M, the quotient norm of x + M is the infimum of representative norms, so cosets of norm under r have vectors of norm under r.

*Makes the theorem clean to state or prove.* MSC 46B99 (Normed linear spaces and Banach spaces; Banach lattices). arXiv math.FA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The quotient norm of a coset x + M, for a closed subspace M, is the infimum of the norms of its representatives. So every coset of norm below r has a representative of norm below r.

**Problem.** The quotient of a Banach space by a closed subspace is again a Banach space.

**How the definition helps.** Short cosets lift to short vectors, so a fast Cauchy sequence of cosets lifts to a convergent series in X (our own proof). Choose a subsequence whose successive differences have norm below 2⁻ⁿ, and lift those differences to vectors with the same bounds. Completeness of X sums the lifts, and their coset is the limit of the subsequence, hence of the whole sequence.

**Wikipedia:** [Quotient space (linear algebra)](https://en.wikipedia.org/wiki/Quotient_space_%28linear_algebra%29). It says: “If X is a Banach space and M is a closed subspace of X, then the quotient X/M is again a Banach space.”

**Sources:** none listed.

### Dense orthonormal spans turn Bessel’s bound into equality

**Remember:** An orthonormal basis is a set of mutually perpendicular unit vectors whose finite linear combinations are dense.

*Makes the theorem clean to state or prove.* MSC 46C05 (Hilbert and pre-Hilbert spaces: geometry and topology (including spaces with semidefinite inner product)). arXiv math.FA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An orthonormal basis is a set of mutually perpendicular unit vectors whose finite linear combinations are dense, so they approximate every vector as closely as we like.

**Problem.** For a countable orthonormal basis of a Hilbert space, the sum of squared magnitudes of the inner products with a vector equals its squared norm.

**How the definition helps.** Pythagoras writes ‖x‖² as the sum of the first n squared coordinates plus the squared distance from x to their span (our own proof). The projection is the closest point in that span, and dense span makes this distance tend to zero. The limit gives equality.

**Wikipedia:** [Orthonormal basis](https://en.wikipedia.org/wiki/Orthonormal_basis). It says: “An orthonormal basis is an orthonormal system with the additional property that the linear span of S is dense in H.”

**Sources:** none listed.

### Dense span lets every orthonormal set extend to a basis

**Remember:** An orthonormal basis consists of mutually perpendicular unit vectors whose finite linear combinations are dense.

*Makes the theorem clean to state or prove.* MSC 46C05 (Hilbert and pre-Hilbert spaces: geometry and topology (including spaces with semidefinite inner product)). arXiv math.FA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An orthonormal basis is a set of mutually perpendicular unit vectors whose finite linear combinations are dense.

**Problem.** Every orthonormal set in a Hilbert space extends to an orthonormal basis.

**How the definition helps.** Zorn’s lemma extends the given set to a maximal orthonormal set. A maximal set has no nonzero vector perpendicular to all its members, since normalizing one would enlarge the set. In a Hilbert space this makes the span dense, by subtracting the projection onto the closed span (our own argument).

**nLab:** [orthogonal basis](https://ncatlab.org/nlab/show/orthogonal+basis). It says: “any maximal orthogonal set (which must exist by an application of Zorn's lemma) is necessarily a basis in the topological sense.”

**Sources:** none listed.

### Inner product tests give bounded sequences weakly convergent subsequences

**Remember:** A sequence converges weakly to x when its inner products with every fixed vector y converge to ⟨x, y⟩.

*Makes the theorem clean to state or prove.* MSC 46C05 (Hilbert and pre-Hilbert spaces: geometry and topology (including spaces with semidefinite inner product)). arXiv math.FA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A sequence converges weakly to x when, for each fixed test vector y, its inner products with y converge to ⟨x, y⟩. So it asks only that some sequences of numbers converge, and bounded sequences of numbers have convergent subsequences.

**Problem.** Every bounded sequence in a Hilbert space has a weakly convergent subsequence.

**How the definition helps.** Each test vector gives a bounded sequence of numbers, so a diagonal subsequence converges against a countable dense set in the closed span of the sequence (our own proof). The uniform bound extends this to every test vector in the span, and the Riesz representation theorem gives the limit x. Test vectors perpendicular to the span see only zeros.

**Wikipedia:** [Weak convergence (Hilbert space)](https://en.wikipedia.org/wiki/Weak_convergence_%28Hilbert_space%29). It says: “every bounded sequence xₙ in a Hilbert space H contains a weakly convergent subsequence.”

**Sources:** none listed.

### Orthogonal projection gives Bessel’s inequality

**Remember:** The orthogonal projection of x onto a finite-dimensional subspace is the point p in it making x − p perpendicular to that subspace.

*True by definition.* MSC 46C05 (Hilbert and pre-Hilbert spaces: geometry and topology (including spaces with semidefinite inner product)). arXiv math.FA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The orthogonal projection of x onto a finite-dimensional subspace is the point p in it for which x − p is perpendicular to the subspace. For orthonormal vectors e₁, …, eₙ spanning it, p = ∑ ⟨x, eᵢ⟩eᵢ.

**Problem.** For a countable orthonormal set (eᵢ) in an inner product space and any vector x, the sum of the \|⟨x, eᵢ⟩\|² is at most ‖x‖².

**How the definition helps.** Since x − p is perpendicular to p, Pythagoras gives ‖x‖² = ‖p‖² + ‖x − p‖² ≥ ∑ᵢ₌₁ⁿ \|⟨x, eᵢ⟩\|² (our own proof). So every partial sum is at most ‖x‖², and the series is too.

**Paper or page:** [Bessel's Inequality](https://proofwiki.org/wiki/Bessel's_Inequality). It says: “∑ₙ₌₁∞ \|⟨h,eₙ⟩\|² ≤ ‖h‖²”

**Sources:** none listed.

### Vanishing at infinity means continuous at the added point

**Remember:** On locally compact Hausdorff X, continuous f vanishes at infinity when {\|f\| ≥ ε} is compact for ε &gt; 0, and p's neighbourhoods in X ∪ {p} are p plus compact-set complements.

*True by definition. Confidence: medium.* MSC 46E05 (Lattices of continuous, differentiable or analytic functions), 54D35. arXiv math.GN, math.FA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuous scalar function f on a locally compact Hausdorff space X vanishes at infinity if, for every ε &gt; 0, the set where \|f\| ≥ ε is compact. The one-point compactification X ∪ {p} adds a point p, and each open neighbourhood of p is p together with the complement in X of a compact set.

**Problem.** On a locally compact Hausdorff space X, a continuous function that vanishes at infinity extends continuously to X ∪ {p} with value 0 at p. These functions form a Banach space under the supremum norm.

**How the definition helps.** For each ε, the definition gives a neighbourhood of p on which the extended function has size below ε, which is continuity at p (our own proof). Extension keeps the supremum norm, so these functions form the continuous functions on the compact space X ∪ {p} that vanish at p (our own proof). Uniform limits keep the value 0 at p, so this subspace is closed and complete.

**Paper or page:** [Extension of Continuous Complex-Valued Function Vanishing at Infinity to Alexandroff Extension is Continuous](https://proofwiki.org/wiki/Extension_of_Continuous_Complex-Valued_Function_Vanishing_at_Infinity_to_Alexandroff_Extension_is_Continuous), [Space of Continuous Functions on Locally Compact Hausdorff Space Vanishing at Infinity is Banach Space](https://proofwiki.org/wiki/Space_of_Continuous_Functions_on_Locally_Compact_Hausdorff_Space_Vanishing_at_Infinity_is_Banach_Space). It says: “Let f : X → ℂ be a continuous complex-valued function vanishing at infinity. Define f\* : X\* → ℂ by taking”

**Sources:**

- [ProofWiki, Extension of Continuous Complex-Valued Function Vanishing at Infinity to Alexandroff Extension is Continuous](https://proofwiki.org/wiki/Extension_of_Continuous_Complex-Valued_Function_Vanishing_at_Infinity_to_Alexandroff_Extension_is_Continuous)
- [ProofWiki, Space of Continuous Functions on Locally Compact Hausdorff Space Vanishing at Infinity is Banach Space](https://proofwiki.org/wiki/Space_of_Continuous_Functions_on_Locally_Compact_Hausdorff_Space_Vanishing_at_Infinity_is_Banach_Space)

### Measuring derivatives as well makes the space of differentiable functions complete

**Remember:** The C¹ norm of a continuously differentiable function f on \[0, 1\] is sup\|f\| + sup\|f′\|, requiring both f and f′ to converge uniformly.

*Rules out counterexamples.* MSC 46E15 (Banach spaces of continuous, differentiable or analytic functions). arXiv math.FA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The C¹ norm of a continuously differentiable function f on \[0,1\] is sup\|f\| + sup\|f′\|. So a sequence converges in this norm exactly when both the functions and their derivatives converge uniformly.

**Problem.** Continuously differentiable functions on \[0,1\] form a Banach space in the norm sup\|f\| + sup\|f′\|.

**How the definition helps.** A Cauchy sequence in this norm has a uniform limit g for the functions and h for the derivatives (our own proof). Passing to the limit in fₙ(x) = fₙ(0) + ∫₀ˣ fₙ′ gives g′ = h, which is continuous. With only the supremum norm, √((x − ½)² + 1/n) converges uniformly to \|x − ½\|, which has a corner.

**Paper or page:** [Space of Continuously Differentiable on Closed Interval Real-Valued Functions with C<sup>1</sup> Norm is Banach Space](https://proofwiki.org/wiki/Space_of_Continuously_Differentiable_on_Closed_Interval_Real-Valued_Functions_with_C^1_Norm_is_Banach_Space). It says: “is a Banach space.”

**Sources:** none listed.

### Separating points is all that Stone–Weierstrass needs

**Remember:** A set A of functions separates points when for any distinct x and y, some function p in A satisfies p(x) ≠ p(y).

*Makes the theorem clean to state or prove.* MSC 46E25 (Rings and algebras of continuous, differentiable or analytic functions), 41A65. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A set A of functions on X separates points when, for any two different points x and y of X, some function p in A has p(x) ≠ p(y).

**Problem.** Let X be a compact Hausdorff space, and let C(X, ℝ) be the algebra of continuous real functions on X. A subalgebra of C(X, ℝ) that contains a non-zero constant function is dense in the uniform norm exactly when it separates points.

**How the definition helps.** The real Stone–Weierstrass theorem proves that separating points is enough. It is also needed, by our own argument: uniform limits keep p(x) = p(y) at any pair that A fails to separate, while continuous functions on a compact Hausdorff space separate all pairs.

**Wikipedia:** [Stone–Weierstrass theorem](https://en.wikipedia.org/wiki/Stone%E2%80%93Weierstrass_theorem). It says: “It turns out that the crucial property that a subalgebra must satisfy is that it separates points”

**Sources:**

- [M. H. Stone, Applications of the theory of Boolean rings to general topology, Trans. Amer. Math. Soc. 41 (1937), 375–481, doi:10.1090/S0002-9947-1937-1501905-7](https://doi.org/10.1090/S0002-9947-1937-1501905-7)

### Defining Lᵖ by completion gives completeness for finite p

**Remember:** For 1 ≤ p &lt; ∞, Lᵖ is the completion under (∫\|f\|ᵖ)¹ᐟᵖ of simple functions vanishing outside finite-measure sets, modulo equality almost everywhere.

*True by definition.* MSC 46E30 (Spaces of measurable functions (L<sup>p-spaces</sup>, Orlicz spaces, Köthe function spaces, Lorentz spaces, rearrangement invariant spaces, ideal spaces, etc.)), 28A25. arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For 1 ≤ p &lt; ∞, take the simple functions that vanish outside a set of finite measure, with norm (∫\|f\|ᵖ)¹ᐟᵖ, identifying functions equal almost everywhere. Lᵖ is the completion of this normed space, so every Cauchy sequence has a limit by construction (our own).

**Problem.** For 1 ≤ p &lt; ∞, Lᵖ is complete: every sequence that is Cauchy in its norm has a limit in the space.

**How the definition helps.** A completion is complete by construction, so the theorem is immediate (our own). The work moves to identifying the completion with measurable functions of finite norm, up to equality almost everywhere (our own). That step uses a subsequence with summable differences, Minkowski’s inequality and monotone convergence (our own).

**Wikipedia:** [Lp space](https://en.wikipedia.org/wiki/Lp_space). It says: “By construction of the integral, the vector space of integrable simple functions is dense in Lᵖ(S, Σ, μ).”

**Sources:** none listed.

### Grading Lebesgue spaces by 1/p makes Hölder's inequality a graded multiplication

**Remember:** Assign degree a to M(a) = L¹⁄ᵃ for real a &gt; 0 and degree 0 to M(0) = L∞, so each space Lᵖ gets reciprocal degree 1/p.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46E30 (Spaces of measurable functions (L<sup>p-spaces</sup>, Orlicz spaces, Köthe function spaces, Lorentz spaces, rearrangement invariant spaces, ideal spaces, etc.)), 26D15. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** On a fixed measure space, give the space M(a) = L¹⁄ᵃ degree a for each real a &gt; 0, and give M(0) = L∞ degree 0. So the degree of Lᵖ is the reciprocal exponent 1/p.

**Problem.** If f lies in M(a) and g lies in M(b), then fg lies in M(a + b). In the usual indexing this is Hölder's rule 1/p + 1/q = 1/r.

**How the definition helps.** Hölder’s inequality ‖fg‖ᵣ ≤ ‖f‖ₚ‖g‖<sub>q</sub> holds when 1/r = 1/p + 1/q, and in degrees this says that multiplication adds degrees. Our own endpoint check bounds a factor of degree zero by its essential supremum.

**nLab:** [Lebesgue space](https://ncatlab.org/nlab/show/Lebesgue+space). It says: “If we take M<sup>p=L^</sup>(1/p), the spaces M<sup>p</sup> form a C-graded algebra, where C denotes complex numbers. This is a conceptual explanation for the appearance of formulas like 1/p+1/q=1/r in Hölder's inequality.”

**Sources:** none listed.

### Lᵖ treats functions that agree almost everywhere as equal

**Remember:** For 1 ≤ p &lt; ∞, Lᵖ(S, μ) holds measurable functions with finite ∫\|f\|ᵖ dμ, identifying functions that agree almost everywhere.

*Makes the theorem clean to state or prove.* MSC 46E30 (Spaces of measurable functions (L<sup>p-spaces</sup>, Orlicz spaces, Köthe function spaces, Lorentz spaces, rearrangement invariant spaces, ideal spaces, etc.)). arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For 1 ≤ p &lt; ∞, Lᵖ(S,μ) consists of measurable functions f with ∫\|f\|ᵖ dμ finite, where two functions count as equal when they agree almost everywhere. This identification makes ∫\|f\|ᵖ = 0 happen only for f = 0.

**Problem.** The quantity ‖f‖ₚ = (∫\|f\|ᵖ)¹ᐟᵖ is a norm. Lᵖ is complete for this norm, so it is a Banach space (the Riesz–Fischer theorem).

**How the definition helps.** Without the identification, a function that is nonzero only on a null set would have norm zero, so ‖·‖ₚ would be only a seminorm. In our own argument, Minkowski’s inequality gives the triangle inequality and the Riesz–Fischer theorem gives completeness.

**Wikipedia:** [Lp space](https://en.wikipedia.org/wiki/Lp_space). It says: “Hence, strictly speaking Lᵖ(S, μ) consists of equivalence classes of functions.”

**Sources:**

- [F. Riesz, Untersuchungen über Systeme integrierbarer Funktionen, Math. Ann. 69 (1910), 449–497, doi:10.1007/BF01457637](https://doi.org/10.1007/BF01457637)

### Measured in mean square, every Fourier series converges

**Remember:** Functions gₙ converge to f in mean square, or the L² norm, when the integrated squared error ∫\|gₙ − f\|² tends to 0.

*Makes the theorem clean to state or prove.* MSC 46E30 (Spaces of measurable functions (L<sup>p-spaces</sup>, Orlicz spaces, Köthe function spaces, Lorentz spaces, rearrangement invariant spaces, ideal spaces, etc.)), 42A20. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A sequence of functions gₙ converges to f in mean square, or in the L² norm, when the integral of the squared error ∫\|gₙ − f\|² tends to 0. This norm comes from an inner product, so projections and Pythagoras apply.

**Problem.** On the circle with Lebesgue measure, the Fourier series of every square-integrable function converges to that function in the L² norm.

**How the definition helps.** In the L² norm, the Fourier partial sums are orthogonal projections onto trigonometric polynomials, whose span is dense, so they converge (our own remark). The Riesz–Fischer theorem gives this convergence. Pointwise the statement fails, since some continuous functions have Fourier series that diverge at some points.

**Wikipedia:** [Convergence of Fourier series](https://en.wikipedia.org/wiki/Convergence_of_Fourier_series), [Lp space](https://en.wikipedia.org/wiki/Lp_space). It says: “According to the Riesz–Fischer theorem, if ƒ is square-integrable then S<sub>N</sub>(f) converges to ƒ in the L²-norm”

**Sources:**

- [L. Carleson, On convergence and growth of partial sums of Fourier series, Acta Math. 116 (1966), 135–157, doi:10.1007/BF02392815 (for the pointwise question)](https://doi.org/10.1007/BF02392815)

### The Lebesgue integral makes L² complete

**Remember:** L² is the Lebesgue-measurable functions with finite Lebesgue integral ∫\|f\|², identified almost everywhere, with inner product ⟨f, g⟩ = ∫ f̄g.

*Makes the theorem clean to state or prove.* MSC 46E30 (Spaces of measurable functions (L<sup>p-spaces</sup>, Orlicz spaces, Köthe function spaces, Lorentz spaces, rearrangement invariant spaces, ideal spaces, etc.)), 46C05. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** L² consists of the Lebesgue-measurable functions f with Lebesgue integral ∫\|f\|² finite, identified when they agree almost everywhere, with inner product ⟨f,g⟩ = ∫ f̄g. Using the Lebesgue integral admits limit functions that are not Riemann integrable.

**Problem.** L² is complete (Riesz–Fischer, 1907). So every series in an orthonormal system with square-summable coefficients has a sum in L².

**How the definition helps.** The Riesz–Fischer theorem proves completeness from the convergence theorems of the Lebesgue integral. In our own deduction, orthonormality makes the squared norm of each tail of the series equal the matching sum of squared coefficients, so the partial sums are Cauchy and converge. With the Riemann integral, the limit can fail to be integrable.

**Wikipedia:** [Hilbert space](https://en.wikipedia.org/wiki/Hilbert_space). It says: “The Lebesgue integral is essential to ensure completeness: on domains of real numbers, for instance, not enough functions are Riemann integrable.”

**Sources:** none listed.

### Differentiating a step gives delta

**Remember:** A locally integrable f defines the distribution T(φ) = ∫ fφ on smooth compactly supported test functions, with derivative T′(φ) = −T(φ′).

*True by definition.* MSC 46F10 (Operations with distributions and generalized functions), 01A60. arXiv math.FA, math.HO. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A locally integrable function f defines a distribution T(φ) = ∫ fφ on smooth compactly supported test functions φ. Its derivative moves the derivative onto the test function: T′(φ) = −T(φ′).

**Problem.** The distributional derivative of the unit step is the Dirac delta, the rule that evaluates a test function at zero.

**How the definition helps.** For the unit step, T′(φ) = −∫₀∞ φ′(x) dx (our own calculation). The fundamental theorem of calculus and compact support make this equal to φ(0).

**Wikipedia:** [Dirac delta function](https://en.wikipedia.org/wiki/Dirac_delta_function). It says: “For instance, it is the distributional derivative of the Heaviside step function.”

**Sources:**

- [Laurent Schwartz, Généralisation de la notion de fonction et de dérivation, théorie des distributions (1948)](https://doi.org/10.1007/BF03020757)

### Local convexity is what the Hahn–Banach theorem needs

**Remember:** A locally convex space is a topological vector space whose topology comes from seminorms, or a base of convex neighbourhoods of zero.

*Rules out counterexamples. Confidence: medium.* MSC 46A03 (General theory of locally convex spaces), 46A22. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A locally convex space is a topological vector space whose topology comes from a family of seminorms. Equivalently, it has a base of convex neighbourhoods of zero.

**Problem.** In a Hausdorff locally convex space, every continuous linear functional on a subspace extends to a continuous linear functional on the whole space. So the continuous linear functionals separate points.

**How the definition helps.** In a locally convex space, a continuous linear functional on a subspace is bounded by a constant times one continuous seminorm. Hahn–Banach extends the functional with the same seminorm bound, so the extension is continuous. For separation, Hausdorffness gives a seminorm p with p(x) &gt; 0, so the functional tx ↦ t·p(x) on the line through x extends. In our own counterexample, Lᵖ\[0,1\] with 0 &lt; p &lt; 1 has zero continuous dual, so no nonzero functional on a line extends.

**Wikipedia:** [Locally convex topological vector space](https://en.wikipedia.org/wiki/Locally_convex_topological_vector_space). It says: “They are not locally convex, since the only convex neighborhood of zero is the whole space.”

**Sources:**

- [N. J. Kalton, Basic sequences in F-spaces and their applications, Proceedings of the Edinburgh Mathematical Society 19 (1974) 151–167](https://doi.org/10.1017/S0013091500010282)

### Barrelled spaces are the spaces where uniform boundedness holds

**Remember:** A barrel is a closed, convex, balanced, absorbing set, and a locally convex space is barrelled when every barrel is a neighbourhood of zero.

*True by definition.* MSC 46A08 (Barrelled spaces, bornological spaces). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A barrel is a closed convex set B that is balanced (tB ⊆ B for \|t\| ≤ 1) and absorbing (every vector lies in some multiple of B). A locally convex space is barrelled when every barrel is a neighbourhood of zero.

**Problem.** In a barrelled locally convex space, every family of continuous linear functionals that is bounded at each point is equicontinuous. That is, one neighbourhood of zero is sent into the unit disc by every member of the family.

**How the definition helps.** For a pointwise bounded family of continuous functionals, the set where all of them have size at most 1 is a barrel (our own sketch). The definition makes that set a neighbourhood of zero, and this is equicontinuity (our own sketch). So the definition builds in the step of the usual proof that needs completeness. The work moves to showing that Banach and Fréchet spaces are barrelled.

**Wikipedia:** [Barrelled space](https://en.wikipedia.org/wiki/Barrelled_space). It says: “It follows from the above two characterizations that in the class of locally convex TVS, barrelled spaces are exactly those for which the uniform boundedness principle holds.”

**Sources:**

- [N. Bourbaki, Sur certains espaces vectoriels topologiques, Annales de l'Institut Fourier 2 (1950), 5–16](https://doi.org/10.5802/aif.16)

### In bornological spaces, bounded linear maps are continuous by definition

**Remember:** A locally convex space is bornological when every convex balanced set absorbing all bounded sets is a neighbourhood of zero.

*True by definition.* MSC 46A08 (Barrelled spaces, bornological spaces). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A set is bounded when every neighbourhood of zero absorbs it after scaling. A locally convex space is bornological when every convex balanced set that absorbs all bounded sets is a neighbourhood of zero.

**Problem.** A linear map from a bornological space into a locally convex space is continuous exactly when it sends bounded sets to bounded sets.

**How the definition helps.** If a linear map sends bounded sets to bounded sets, the preimage of a convex balanced neighbourhood of zero absorbs every bounded set (our own sketch). So the preimage is a neighbourhood of zero by the definition, and the map is continuous (our own sketch). The work moves to showing that metrizable spaces and their inductive limits are bornological.

**Wikipedia:** [Bornological space](https://en.wikipedia.org/wiki/Bornological_space). It says: “Bornological spaces are distinguished by the property that a linear map from a bornological space into any locally convex spaces is continuous if and only if it is a bounded linear operator.”

**Sources:** none listed.

### Nuclear spaces make the Schwartz kernel theorem true

**Remember:** A locally convex space is nuclear when each continuous seminorm p has a continuous seminorm q ≥ p with nuclear map X<sub>q</sub> → X<sub>p</sub>, a sum of rank-one maps with summable norms.

*Makes the theorem clean to state or prove.* MSC 46A11 (Spaces determined by compactness or summability properties (nuclear spaces, Schwartz spaces, Montel spaces, etc.)), 46A32, 46F05. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A locally convex space X is nuclear if each continuous seminorm p has a continuous seminorm q ≥ p with nuclear natural map X<sub>q</sub> → X<sub>p</sub>. Here X<sub>p</sub> is the completion of X modulo the vectors where p vanishes. A nuclear map is a sum of rank-one maps whose norms have finite sum.

**Problem.** For open Euclidean sets Ω₁ and Ω₂, every continuous linear map from test functions on Ω₂ to distributions on Ω₁ comes from a unique distribution kernel in 𝒟′(Ω₁ × Ω₂). With strong dual topologies, this space is 𝒟′(Ω₁) ⊗̂ 𝒟′(Ω₂), the completed projective tensor product.

**How the definition helps.** Nuclearity makes the projective and injective tensor topologies agree (our own explanation). Test functions and distributions form nuclear spaces, so operators, kernels and completed tensor products describe one space (our own).

**Wikipedia:** [Nuclear space](https://en.wikipedia.org/wiki/Nuclear_space). It says: “Much of the theory of nuclear spaces was developed by Alexander Grothendieck while investigating the Schwartz kernel theorem”

**Sources:**

- [Grothendieck, A. (1955). Produits tensoriels topologiques et espaces nucléaires. Memoirs of the American Mathematical Society 16.](https://doi.org/10.1090/memo/0016)

### With the inductive limit topology every linear functional on polynomials is continuous

**Remember:** The inductive limit topology on all polynomials 𝒫 is the finest topology making each inclusion of degree-≤n polynomials 𝒫ₙ continuous.

*True by definition. Confidence: medium.* MSC 46A13 (Spaces defined by inductive or projective limits (LB, LF, etc.)), 33C45. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let 𝒫ₙ be the space of polynomials of degree at most n, with its usual finite-dimensional topology. The inductive limit topology on the space 𝒫 of all polynomials is the finest topology in which each inclusion of 𝒫ₙ is continuous. So a linear functional on 𝒫 is continuous exactly when it is continuous on every 𝒫ₙ.

**Problem.** Every linear functional on 𝒫, such as a moment functional of orthogonal polynomials, is continuous. For a basis Rₙ with deg Rₙ = n and dual basis aₙ, each functional u expands as u = ∑ ⟨u, Rₙ⟩ aₙ in the weak dual topology.

**How the definition helps.** Every linear functional is continuous on each finite-dimensional 𝒫ₙ, so it is continuous on 𝒫 by the definition. In our own proof of the expansion, each polynomial involves finitely many Rₙ, so its pairing with the partial sums is eventually constant.

**Paper or page:** [Classical orthogonal polynomials revisited](https://arxiv.org/abs/2110.00401v1), [Classical orthogonal polynomials revisited](https://arxiv.org/abs/2110.00401v1). It says: “Let 𝒫 = ind lim 𝒫ₙ, as in, and let 𝒫\* and 𝒫′ be the algebraic and the topological duals of 𝒫, respectively. Then 𝒫′ = 𝒫\*.”

**Sources:**

- [K. Castillo, J. Petronilho, Classical orthogonal polynomials revisited, arXiv:2110.00401 (2021)](https://arxiv.org/abs/2110.00401v1)

### For p &lt; 1 the space Lᵖ\[0, 1\] has no continuous linear functional except zero

**Remember:** For 0 &lt; p &lt; 1, Lᵖ\[0, 1\] consists of measurable functions with finite ∫\|f\|ᵖ modulo equality almost everywhere, under metric d(f, g) = ∫\|f − g\|ᵖ.

*Makes the theorem clean to state or prove.* MSC 46A16 (Not locally convex spaces (metrizable topological linear spaces, locally bounded spaces, quasi-Banach spaces, etc.)), 46E30. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let 0 &lt; p &lt; 1. The space Lᵖ\[0, 1\] is the set of measurable functions f on \[0, 1\] with ∫\|f\|ᵖ finite, where functions that agree almost everywhere count as equal. The expression (∫\|f\|ᵖ)<sup>1/p</sup> is not a norm: for the indicator functions f of \[0, ½\] and g of \[½, 1\] it is 1 for f + g but 2<sup>−1/p</sup> for each of f and g, and 2·2<sup>−1/p</sup> &lt; 1. Instead one uses the distance d(f, g) = ∫\|f − g\|ᵖ, without the root. It obeys the triangle inequality because (a + b)ᵖ ≤ aᵖ + bᵖ for a, b ≥ 0, and it makes Lᵖ\[0, 1\] a complete metric space in which addition and scalar multiplication are continuous.

**Problem.** Let 0 &lt; p &lt; 1. The only continuous linear functional on Lᵖ\[0, 1\] is 0, and the only nonempty open convex subset is the whole space (Day). So the Hahn–Banach theorem gives nothing here.

**How the definition helps.** The proof uses only the rule d(cf, 0) = \|c\|ᵖd(f, 0) with p &lt; 1. Suppose φ is continuous and linear with φ(f) = 1. Choose s with ∫₀ˢ\|f\|ᵖ equal to half of ∫\|f\|ᵖ, and write f = g + h, where g is f on \[0, s\] and 0 elsewhere. One of \|φ(g)\| and \|φ(h)\| is at least ½, say \|φ(g)\|. Then f₁ = 2g has \|φ(f₁)\| ≥ 1 and d(f₁, 0) = 2<sup>p−1</sup>d(f, 0). Repeating gives fₙ → 0 with \|φ(fₙ)\| ≥ 1, against continuity (our own account of the standard proof). For p ≥ 1 the factor 2<sup>p−1</sup> is at least 1. The cut needs a measure without atoms: on ℓᵖ with p &lt; 1 each coordinate is a continuous linear functional.

**Wikipedia:** [Lp space](https://en.wikipedia.org/wiki/Lp_space). It says: “The only nonempty convex open set in Lᵖ(\[0, 1\]) is the entire space. Consequently, there are no nonzero continuous linear functionals on Lᵖ(\[0, 1\]); the continuous dual space is the zero space.”

**Sources:**

- [M. M. Day, The spaces Lᵖ with 0 &lt; p &lt; 1, Bulletin of the American Mathematical Society 46 (1940), 816–823](https://doi.org/10.1090/S0002-9904-1940-07308-2)

### The weak-\* topology makes the dual unit ball compact

**Remember:** The weak-\* topology on X′ has the fewest open sets making every evaluation map f ↦ f(x) for x ∈ X continuous.

*Makes the theorem clean to state or prove.* MSC 46A20 (Duality theory for topological vector spaces), 46A50. arXiv math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The weak-\* topology on the dual X′ of a normed space X is the topology with the fewest open sets in which each evaluation f ↦ f(x), for x in X, is continuous. So functionals converge exactly when they converge at each vector, as in a product of copies of the scalars.

**Problem.** The closed unit ball of the dual is weak-\* compact (the Banach–Alaoglu theorem). For separable X, every bounded sequence in the dual has a weak-\* convergent subsequence.

**How the definition helps.** The dual ball is then a subset of the product of the discs of radius ‖x‖, one for each x in X, which Tychonoff’s theorem makes compact (our own proof). Linearity is a set of closed conditions, so the ball is closed in that product. For separable X, evaluations at a countable dense set give a metric on the ball, so compactness gives convergent subsequences.

**Wikipedia:** [Banach–Alaoglu theorem](https://en.wikipedia.org/wiki/Banach%E2%80%93Alaoglu_theorem). It says: “This theorem is one example of the utility of having different topologies on the same vector space.”

**Sources:**

- [Alaoglu, L. (1940). Weak topologies of normed linear spaces. Annals of Mathematics 41(1), 252 ff.](https://doi.org/10.2307/1968829)

### The Minkowski gauge reduces separation to Hahn–Banach extension

**Remember:** For an open convex set C containing 0, the Minkowski gauge is p(x) = inf{t &gt; 0 : x ∈ tC}, a sublinear function with C = {p &lt; 1}.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46A22 (Theorems of Hahn-Banach type; extension and lifting of functionals and operators), 46A55. arXiv math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For an open convex set C containing 0 in a real normed space, the Minkowski gauge p(x) is the infimum of the t &gt; 0 with x in tC. It is sublinear, meaning p(x + y) ≤ p(x) + p(y) and p(sx) = sp(x) for s ≥ 0, and C is exactly the set where p &lt; 1.

**Problem.** If x₀ is outside C, there is a continuous linear functional f such that f(x) &lt; f(x₀) for every x in C.

**How the definition helps.** Separation becomes finding a linear f ≤ p with f(x₀) = 1, since then f &lt; 1 on C. Our own proof sets f(tx₀) = t on the line through x₀, which is at most p(tx₀) because p(x₀) ≥ 1, and extends it by the analytic Hahn–Banach theorem. A ball about 0 inside C bounds p by a multiple of the norm, so f is continuous.

**Paper or page:** [Minkowski Functional of Open Convex Set in Normed Vector Space recovers Set](https://proofwiki.org/wiki/Minkowski_Functional_of_Open_Convex_Set_in_Normed_Vector_Space_recovers_Set), [Minkowski Functional of Convex Absorbing Set is Sublinear](https://proofwiki.org/wiki/Minkowski_Functional_of_Convex_Absorbing_Set_is_Sublinear). It says: “Let C be an open convex subset of X with 0 ∈ C. Let p<sub>C</sub> be the Minkowski functional for C. Then: C = {x ∈ X : p<sub>C</sub>(x) &lt; 1}”

**Sources:** none listed.

### Completeness is what makes the open mapping theorem true

**Remember:** A Banach space is a normed space where every Cauchy sequence converges, and an open map sends open sets to open sets.

*Rules out counterexamples.* MSC 46A30 (Open mapping and closed graph theorems; completeness (including B-, B<sub>r</sub>-completeness)), 47B01. arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Banach space is a normed space that is complete: every Cauchy sequence converges, so every series whose terms have summable norms has a sum. An open map sends open sets to open sets.

**Problem.** A bounded linear surjection between Banach spaces is open (the open mapping theorem). So a bounded linear bijection between Banach spaces has a bounded inverse.

**How the definition helps.** Completeness of the target gives the Baire category theorem, so the image of a ball is dense in some ball. Completeness of the domain then sums a series to make the image truly open. Without completeness it fails: on finitely supported sequences with the sup norm, T x = (x₁, x₂/2, x₃/3, …) is a bounded bijection whose inverse multiplies the n-th entry by n.

**Wikipedia:** [Open mapping theorem (functional analysis)](https://en.wikipedia.org/wiki/Open_mapping_theorem_%28functional_analysis%29). It says: “The statement of the theorem is no longer true if either space is assumed to be only a normed vector space”

**Sources:** none listed.

### Local convexity gives compact convex sets their extreme points

**Remember:** A topological vector space is locally convex when every zero-neighbourhood contains a convex one; an extreme point of convex K lies strictly between no two other points of K.

*Rules out counterexamples.* MSC 46A55 (Convex sets in topological linear spaces; Choquet theory), 46A03. arXiv math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A topological vector space is locally convex when every neighbourhood of zero contains a convex neighbourhood of zero. An extreme point of a convex set K is a point of K that is not strictly between two other points of K.

**Problem.** The Krein–Milman theorem says that a compact convex set in a Hausdorff locally convex space is the closed convex hull of its extreme points. In particular, a nonempty compact convex set has an extreme point.

**How the definition helps.** In a Hausdorff locally convex space, continuous linear functionals separate points from closed convex sets. In our own sketch, the points of K where a functional is largest form a smaller closed face, and the minimal faces must be single points. Separating a point from the closed convex hull of these points would give a face that misses them. Roberts found a compact convex set with no extreme points in Lᵖ\[0,1\] with 0 &lt; p &lt; 1, which is not locally convex.

**Wikipedia:** [Krein–Milman theorem](https://en.wikipedia.org/wiki/Krein%E2%80%93Milman_theorem). It says: “The assumption of local convexity for the ambient space is necessary, because James Roberts (1977) constructed a counter-example for the non-locally convex space Lᵖ\[0, 1\] where 0 &lt; p &lt; 1.”

**Sources:**

- [M. Krein and D. Milman, On extreme points of regular convex sets, Studia Mathematica 9 (1940), 133–138](https://doi.org/10.4064/sm-9-1-133-138)
- [J. W. Roberts, A compact convex set with no extreme points, Studia Mathematica 60 (1977), 255–266](https://doi.org/10.4064/sm-60-3-255-266)

### Asking isometries to be onto makes them affine

**Remember:** A surjective isometry maps onto the target while preserving all distances, and an affine map preserves every weighted average of two points.

*Rules out counterexamples.* MSC 46B04 (Isometric theory of Banach spaces). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A surjective isometry is a map onto the target that keeps all distances, so its inverse is an isometry too. An affine map keeps every weighted average of two points.

**Problem.** The Mazur–Ulam theorem says that a surjective isometry between real normed spaces is affine. So it is a real-linear map plus a translation.

**How the definition helps.** Midpoints can be described by distances alone, and the inverse lets the proof carry reflections through midpoints back and forth, so midpoints go to midpoints (our own account of the standard proof). Continuity then gives all weighted averages. Without surjectivity the theorem fails: in our own example, t ↦ (t, sin t) from ℝ into ℝ² with the maximum norm keeps distances but is not affine.

**Paper or page:** [Weighted composition operators preserving various Lipschitz constants](https://arxiv.org/abs/2306.12824v1). It says: “Every surjective isometry T: M→N between normed linear spaces is affine; namely, T(λx+(1−λ)y)= λTx+(1−λ)Ty, for all x,y∈M and 0≤λ≤1.”

**Sources:**

- [Weighted composition operators preserving various Lipschitz constants, arXiv:2306.12824 (2023)](https://arxiv.org/abs/2306.12824v1)

### Short linear maps make isomorphisms of Banach spaces isometries

**Remember:** In the category Ban, the morphisms between Banach spaces are short linear maps, meaning linear maps with operator norm ‖f‖ ≤ 1.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46B04 (Isometric theory of Banach spaces), 18D15. arXiv math.FA, math.CT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** In the category Ban, the morphisms between Banach spaces are the short linear maps, those with operator norm ‖f‖ ≤ 1, which never stretch a vector.

**Problem.** In Ban, the isomorphisms are exactly the surjective linear isometries. Here an isomorphism is a morphism whose inverse is also a morphism.

**How the definition helps.** If f and its inverse are both short, then ‖x‖ = ‖f⁻¹fx‖ ≤ ‖fx‖ ≤ ‖x‖, so f keeps norms. Conversely, a surjective linear isometry has a short inverse.

**nLab:** [Banach space](https://ncatlab.org/nlab/show/Banach+space), [Jordan-Banach algebra](https://ncatlab.org/nlab/show/Jordan-Banach+algebra). It says: “Another natural notion of isomorphism is a surjective linear isometry. In this case, we take a morphism to be a short linear map, or linear contraction: a linear map f such that ‖f‖ ≤ 1.”

**Sources:** none listed.

### Reflexivity uses the canonical map, so James' space is excluded

**Remember:** A Banach space X is reflexive when the canonical map sending x to evaluation at x on X′ is onto the bidual, not just some isomorphism.

*Rules out counterexamples.* MSC 46B10 (Duality and reflexivity in normed linear and Banach spaces), 46B50. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The canonical map sends each x in a Banach space X to the functional 'evaluate at x' on the dual. X is reflexive when this particular map into the bidual is onto, and another isomorphism of X with its bidual does not count.

**Problem.** A Banach space is reflexive exactly when its closed unit ball is weakly compact (Kakutani’s theorem). In a reflexive space, bounded closed convex sets are weakly compact.

**How the definition helps.** The canonical map turns the weak topology of X into the weak-\* topology on its image (our own proof). If the map is onto, Banach–Alaoglu makes the ball weakly compact, and conversely Goldstine’s theorem makes the image of a weakly compact ball fill the bidual ball. James’ space is isometric to its bidual, but its canonical image has codimension one, so it is not reflexive.

**Wikipedia:** [Reflexive space](https://en.wikipedia.org/wiki/Reflexive_space). It says: “So importantly, for a Banach space to be reflexive, it is not enough for it to be isometrically isomorphic to its bidual; it is the canonical evaluation map in particular that has to be a homeomorphism.”

**Sources:**

- [R. C. James, A non-reflexive Banach space isometric with its second conjugate space, Proc. Nat. Acad. Sci. USA 37 (1951), 174–177](https://doi.org/10.1073/pnas.37.3.174)

### Completeness makes Schauder coordinates continuous

**Remember:** In a Banach space where Cauchy sequences converge, a Schauder basis is a sequence (eₙ) giving every vector a unique norm-convergent sum ∑ aₙeₙ.

*Rules out counterexamples.* MSC 46B15 (Summability and bases; functional analytic aspects of frames in Banach and Hilbert spaces). arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Banach space is a normed space where every Cauchy sequence converges. A Schauder basis is a sequence (eₙ) in it such that each vector x equals ∑ aₙeₙ in norm for exactly one scalar sequence (aₙ).

**Problem.** Each coordinate functional of a Schauder basis in a Banach space is bounded. It sends a vector to its coefficient at a fixed basis position.

**How the definition helps.** Coefficient sequences whose series converge form a Banach space under the largest norm of their partial sums, and summation maps it boundedly and bijectively onto X (our own proof). The bounded inverse theorem, which needs completeness, then makes each coefficient depend continuously on x. Our own incomplete example uses finite sequences in ℓ² with basis e₁ and e₁ + eₙ for n ≥ 2, where a unit vector can have first coefficient −√N.

**Paper or page:** [Coordinate Functionals Associated with Schauder Basis of Banach Space are Bounded](https://proofwiki.org/wiki/Coordinate_Functionals_Associated_with_Schauder_Basis_of_Banach_Space_are_Bounded). It says: “Then each linear functional eₙ∗ is bounded.”

**Sources:** none listed.

### Riesz bases give stable unique coefficients

**Remember:** A Riesz basis of a Hilbert space is a sequence (vₙ) with dense span satisfying A‖c‖₂ ≤ ‖∑ cₙvₙ‖ ≤ B‖c‖₂ for fixed constants A, B &gt; 0.

*Rules out counterexamples.* MSC 46B15 (Summability and bases; functional analytic aspects of frames in Banach and Hilbert spaces). arXiv math.FA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Riesz basis of a Hilbert space is a sequence (vₙ) with dense span whose finite sums satisfy A‖c‖₂ ≤ ‖∑ cₙvₙ‖ ≤ B‖c‖₂ for fixed constants A, B &gt; 0. So building a vector from coefficients, and reading them back, change sizes by bounded factors.

**Problem.** Every vector has a unique square-summable coefficient sequence in a Riesz basis. The map to coefficients and the map back are both bounded.

**How the definition helps.** The upper bound extends the map c ↦ ∑ cₙvₙ to all of ℓ², and the lower bound makes it injective with closed range and bounded inverse (our own proof). Dense span then makes the map onto. Our own counterexample vₙ = eₙ/n has dense span but no lower bound, since recovering eₙ needs coefficient n.

**Wikipedia:** [Riesz sequence](https://en.wikipedia.org/wiki/Riesz_sequence). It says: “is an orthonormal basis for H and U : H → H is a bounded bijective operator.”

**Sources:** none listed.

### Unconditional convergence makes a sum independent of order by definition

**Remember:** A series in a normed space converges unconditionally when every reordering of its terms converges to the same sum.

*Makes the theorem clean to state or prove.* MSC 46B15 (Summability and bases; functional analytic aspects of frames in Banach and Hilbert spaces), 40A05. arXiv math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A series in a normed space converges unconditionally when every reordering of its terms converges, all to the same sum.

**Problem.** In a finite-dimensional space, a series converges unconditionally exactly when it converges absolutely. Every infinite-dimensional Banach space has an unconditionally convergent series that does not converge absolutely (the Dvoretzky–Rogers theorem).

**How the definition helps.** This definition asks nothing about order, so it makes sense in every dimension and can be compared with absolute convergence. In finite dimensions, our own argument applies the scalar rearrangement theorem in each coordinate and uses equivalence of norms. Absolute convergence implies unconditional convergence in any Banach space, and the Dvoretzky–Rogers theorem shows the converse fails in infinite dimensions.

**Wikipedia:** [Unconditional convergence](https://en.wikipedia.org/wiki/Unconditional_convergence), [Absolute convergence](https://en.wikipedia.org/wiki/Absolute_convergence). It says: “A theorem of A. Dvoretzky and C. A. Rogers asserts that every infinite-dimensional Banach space has an unconditionally convergent series that is not absolutely convergent.”

**Sources:**

- [A. Dvoretzky and C. A. Rogers, Absolute and unconditional convergence in normed linear spaces, Proc. Natl. Acad. Sci. USA 36 (1950), 192–197, doi:10.1073/pnas.36.3.192](https://doi.org/10.1073/pnas.36.3.192)

### A normed space is complete exactly when absolutely convergent series converge

**Remember:** A Banach space is a normed space where every Cauchy sequence converges, and ∑ aₙ converges absolutely when ∑ ‖aₙ‖ converges.

*True by definition. Confidence: medium.* MSC 46B20 (Geometry and structure of normed linear spaces), 46B15. arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Banach space is a normed space in which every Cauchy sequence converges. A series ∑ aₙ converges absolutely when the number series ∑ ‖aₙ‖ converges, and this makes its partial sums Cauchy.

**Problem.** A normed vector space X is a Banach space if and only if every absolutely convergent series in X is convergent.

**How the definition helps.** Summable norms bound the tails, so the partial sums are Cauchy and converge in a Banach space (our own proof). Conversely, a Cauchy sequence has a subsequence whose successive differences have norm below 2⁻ⁿ, so the difference series converges and telescoping gives a limit. A Cauchy sequence with a convergent subsequence converges to the same limit.

**Paper or page:** [Absolutely Convergent Series in Normed Vector Space is Convergent iff Space is Banach](https://proofwiki.org/wiki/Absolutely_Convergent_Series_in_Normed_Vector_Space_is_Convergent_iff_Space_is_Banach), [Absolutely Convergent Series in Normed Vector Space is Convergent iff Space is Banach/Sufficient Condition](https://proofwiki.org/wiki/Absolutely_Convergent_Series_in_Normed_Vector_Space_is_Convergent_iff_Space_is_Banach/Sufficient_Condition). It says: “every absolutely convergent series ∑ aₙ (n = 1 to ∞) is convergent.”

**Sources:**

- [ProofWiki, Absolutely Convergent Series in Normed Vector Space is Convergent iff Space is Banach](https://proofwiki.org/wiki/Absolutely_Convergent_Series_in_Normed_Vector_Space_is_Convergent_iff_Space_is_Banach)
- [ProofWiki, Absolutely Convergent Series in Normed Vector Space is Convergent iff Space is Banach/Sufficient Condition](https://proofwiki.org/wiki/Absolutely_Convergent_Series_in_Normed_Vector_Space_is_Convergent_iff_Space_is_Banach/Sufficient_Condition)

### A strictly convex dual makes Hahn–Banach extensions unique

**Remember:** A normed space is strictly convex if distinct unit vectors give ‖x + y‖ &lt; 2, and a Hahn–Banach extension extends f keeping its norm.

*Rules out counterexamples.* MSC 46B20 (Geometry and structure of normed linear spaces), 46A22. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A normed space is strictly convex when its unit sphere contains no line segment, that is, ‖x + y‖ &lt; 2 for any two different unit vectors x and y. A Hahn–Banach extension of a functional f on a subspace is a functional on the whole space that agrees with f and has the same norm.

**Problem.** Let X be a Banach space with strictly convex dual X\*, for example Lᵖ with 1 &lt; p &lt; ∞. Then every bounded linear functional on a subspace of X has exactly one Hahn–Banach extension.

**How the definition helps.** The Hahn–Banach extensions of f form a convex set inside the sphere of radius ‖f‖ in X\*. A strictly convex sphere holds no segment, so this set is a single point (our own account of the proof). In our own example, ℝ² with norm \|a\| + \|b\| has the functional (t, 0) ↦ t extended by (a, b) ↦ a + cb for every c in \[−1, 1\].

**Paper or page:** [Exploring Convexity in Normed Spaces](https://arxiv.org/abs/2405.13463v1), [Exploring Convexity in Normed Spaces](https://arxiv.org/abs/2405.13463v1). It says: “Let X be a Banach space with strictly convex dual X\*. Suppose U⊂X is a subspace and f:U→𝕂 a bounded linear functional. Then f has a unique Hahn–Banach extension in X\*.”

**Sources:**

- [Ryan L. Acosta Babb, Exploring Convexity in Normed Spaces, arXiv:2405.13463 (2024), Amer. Math. Monthly 132 (2025) 291–302](https://arxiv.org/abs/2405.13463v1)

### The ℓ¹ norm lets contractions on each summand extend to the sum

**Remember:** The ℓ¹ direct sum of Banach spaces Xᵢ consists of families (xᵢ) with xᵢ ∈ Xᵢ normed by the finite sum ∑ᵢ ‖xᵢ‖.

*True by definition.* MSC 46B20 (Geometry and structure of normed linear spaces). arXiv math.FA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The ℓ¹ direct sum of Banach spaces Xᵢ consists of the families (xᵢ), with xᵢ in Xᵢ, whose norms have finite sum ∑ᵢ ‖xᵢ‖. That sum is the norm of the family.

**Problem.** Let each Tᵢ be a linear map of norm at most one from a Banach space Xᵢ into one Banach space Z. Then exactly one bounded linear map on the ℓ¹ direct sum agrees with every Tᵢ, and it has norm at most one.

**How the definition helps.** For a family (xᵢ), the triangle inequality gives ‖∑ Tᵢxᵢ‖ ≤ ∑ ‖xᵢ‖, so the summed map has norm at most one. In our own argument, completeness of Z gives the sum, and density of finite families gives uniqueness.

**nLab:** [direct sum of Banach spaces](https://ncatlab.org/nlab/show/direct+sum+of+Banach+spaces). It says: “If short linear maps are taken as the morphisms in the category of Banach spaces, then the ℓ¹-direct sum is the coproduct, and the ℓ∞-direct sum is the product.”

**Sources:** none listed.

### Uniform convexity gives unique nearest points in closed subspaces

**Remember:** A Banach space is uniformly convex if each ε &gt; 0 has a δ &gt; 0 so unit vectors at least ε apart have midpoint norm at most 1 − δ.

*Makes the theorem clean to state or prove.* MSC 46B20 (Geometry and structure of normed linear spaces). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Banach space is uniformly convex if, for each ε &gt; 0, some δ &gt; 0 makes the midpoint of any two unit vectors at least ε apart have norm at most 1 − δ. So two far-apart points of nearly equal length have a markedly shorter midpoint.

**Problem.** In a uniformly convex Banach space, such as Lᵖ with 1 &lt; p &lt; ∞, every point has exactly one closest point in each closed subspace.

**How the definition helps.** If two late terms of a minimizing sequence in the subspace were far apart, their midpoint would beat the minimum, so the sequence is Cauchy. Completeness and closedness put the limit in the subspace, and the same midpoint argument gives uniqueness. In our own counterexample with the maximum norm on ℝ², every (0, t) with \|t\| ≤ 1 is a nearest point to (1, 0) on the vertical axis.

**Paper or page:** [Exploring Convexity in Normed Spaces](https://arxiv.org/abs/2405.13463v1), [Exploring Convexity in Normed Spaces](https://arxiv.org/abs/2405.13463v1). It says: “Let Y be a closed subspace of Lᵖ (1&lt;p&lt;∞). Then, for any f∉Y there is a unique closest point g∈Y, to f”

**Sources:**

- [Ryan L. Acosta Babb, Exploring Convexity in Normed Spaces, arXiv:2405.13463 (2024), Amer. Math. Monthly 132 (2025) 291–302](https://arxiv.org/abs/2405.13463v1)

### Uniform convexity is a two-vector test that gives reflexivity

**Remember:** A Banach space is uniformly convex if each ε &gt; 0 fixes δ &gt; 0 so unit vectors at least ε apart have midpoint norm at most 1 − δ.

*Makes the theorem clean to state or prove.* MSC 46B20 (Geometry and structure of normed linear spaces). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Banach space is uniformly convex if, for each ε &gt; 0, some δ &gt; 0 makes the midpoint of any two unit vectors at least ε apart have norm at most 1 − δ. So far-apart unit vectors have midpoints well inside the ball, at a depth that depends only on how far apart they are.

**Problem.** Every uniformly convex Banach space is reflexive, meaning the natural map into its double dual is onto (the Milman–Pettis theorem). Clarkson showed that Lᵖ is uniformly convex for 1 &lt; p &lt; ∞, so these spaces are reflexive without computing their duals.

**How the definition helps.** The Milman–Pettis theorem turns this uniform midpoint bound into surjectivity of the canonical map to the bidual. Uniformity matters: in our own example, an equivalent strictly convex norm on ℓ¹ leaves it nonreflexive.

**Paper or page:** [Exploring Convexity in Normed Spaces](https://arxiv.org/abs/2405.13463v1), [Exploring Convexity in Normed Spaces](https://arxiv.org/abs/2405.13463v1). It says: “Any uniformly convex Banach space is reflexive.”

**Sources:**

- [Ryan L. Acosta Babb, Exploring Convexity in Normed Spaces, arXiv:2405.13463 (2024), Amer. Math. Monthly 132 (2025) 291–302](https://arxiv.org/abs/2405.13463v1)
- [J. A. Clarkson, Uniformly convex spaces, Trans. Amer. Math. Soc. 40 (1936) 396–414](https://doi.org/10.1090/s0002-9947-1936-1501880-4)

### Uniform convexity turns weak convergence with converging norms into norm convergence

**Remember:** A Banach space is uniformly convex if each ε &gt; 0 gives δ &gt; 0 with midpoint norm ≤ 1 − δ for unit vectors ≥ ε apart.

*Makes the theorem clean to state or prove.* MSC 46B20 (Geometry and structure of normed linear spaces). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Banach space is uniformly convex if, for each ε &gt; 0, some δ &gt; 0 makes the midpoint of any two unit vectors at least ε apart have norm at most 1 − δ. Equivalently, unit vectors whose midpoints have norms tending to 1 must get close to each other.

**Problem.** Let xₙ → x weakly in a uniformly convex Banach space, meaning f(xₙ) → f(x) for every continuous linear functional f. If also ‖xₙ‖ → ‖x‖, then ‖xₙ − x‖ → 0, which is the Riesz–Radon property.

**How the definition helps.** Weak convergence pushes the midpoints of the normalized vectors to the unit sphere, and uniform convexity then forces the vectors together (our own proof). For x ≠ 0, set uₙ = xₙ/‖xₙ‖ and u = x/‖x‖, so the midpoints (uₙ + u)/2 converge weakly to u. Weak lower semicontinuity of the norm and the triangle inequality force the norms of these midpoints to 1. Then ‖uₙ − u‖ → 0, the converging norms give ‖xₙ − x‖ → 0, and the case x = 0 is immediate.

**Paper or page:** [Exploring Convexity in Normed Spaces](https://arxiv.org/abs/2405.13463v1), [Exploring Convexity in Normed Spaces](https://arxiv.org/abs/2405.13463v1). It says: “Every uniformly convex Banach space is a Riesz–Radon space.”

**Sources:**

- [Ryan L. Acosta Babb, Exploring Convexity in Normed Spaces, arXiv:2405.13463 (2024), Amer. Math. Monthly 132 (2025) 291–302](https://arxiv.org/abs/2405.13463v1)

### The approximation property makes compact operators limits of finite-rank operators

**Remember:** A Banach space has the approximation property when bounded finite-rank operators approximate the identity uniformly on every compact set.

*True by definition.* MSC 46B28 (Spaces of operators; tensor products; approximation properties), 47B07. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Banach space X has the approximation property if finite-rank maps approximate its identity uniformly on compact sets. That is, for every compact K ⊆ X and ε &gt; 0, some bounded finite-rank T has ‖Tx − x‖ &lt; ε on K.

**Problem.** Suppose X is a Banach space with the approximation property. Every compact operator into X from a Banach space is an operator-norm limit of finite-rank operators.

**How the definition helps.** A compact operator S sends the unit ball into a set with compact closure K, so a finite-rank T that moves each point of K by less than ε gives ‖TS − S‖ ≤ ε (our own sketch). Since TS has finite rank, this is the theorem. Enflo’s 1973 example of a space without the property shows that the hypothesis is needed.

**Wikipedia:** [Approximation property](https://en.wikipedia.org/wiki/Approximation_property), [Compact operator](https://en.wikipedia.org/wiki/Compact_operator). It says: “a Banach space is said to have the approximation property (AP) if every compact operator is a limit of finite-rank operators. The converse is always true.”

**Sources:**

- [P. Enflo, A counterexample to the approximation problem in Banach spaces, Acta Mathematica 130 (1973), 309–317](https://doi.org/10.1007/BF02392270)
- [A. Grothendieck, Produits tensoriels topologiques et espaces nucléaires, Memoirs of the AMS 16 (1955)](https://doi.org/10.1090/memo/0016)

### The injective tensor norm keeps isometric embeddings isometric after tensoring

**Remember:** The injective tensor product completes V ⊗ W under the injective norm sup \|(λ ⊗ μ)(t)\| over functionals λ on V and μ on W of norm ≤ 1.

*True by definition. Confidence: medium.* MSC 46B28 (Spaces of operators; tensor products; approximation properties), 46A22. arXiv math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let λ and μ range over linear functionals of norm at most one on Banach spaces V and W respectively. The injective norm of a tensor t in V ⊗ W is the supremum of \|(λ ⊗ μ)(t)\|. The injective tensor product is the completion of V ⊗ W in this norm.

**Problem.** Let V ⊆ X and W ⊆ Y be closed subspaces of Banach spaces. Then the injective tensor product of V and W sits isometrically inside that of X and Y.

**How the definition helps.** Hahn–Banach extends each unit test functional on V or W to X or Y, and restriction keeps tests in the unit ball, so the two suprema agree (our own proof). The isometry then extends to the completions. The projective norm is an infimum over decompositions, and the larger spaces can offer cheaper ones.

**nLab:** [tensor product of Banach spaces](https://ncatlab.org/nlab/show/tensor+product+of+Banach+spaces). It says: “If λ and μ are linear functionals on V and W (respectively), then λ ⊗ μ is a linear functional on V ⊗ W.”

**Sources:** none listed.

### The projective tensor norm makes Banach spaces a closed monoidal category

**Remember:** The projective tensor product V ⊗̂ W completes V ⊗ W under the projective norm inf ∑ᵢ ‖vᵢ‖‖wᵢ‖ over decompositions t = ∑ᵢ vᵢ ⊗ wᵢ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46B28 (Spaces of operators; tensor products; approximation properties), 46M05, 18D15. arXiv math.FA, math.CT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The projective norm of a tensor t is the infimum of ∑ᵢ ‖vᵢ‖‖wᵢ‖ over all ways to write t = ∑ᵢ vᵢ ⊗ wᵢ. The projective tensor product V ⊗̂ W of Banach spaces V and W is the completion of V ⊗ W in this norm.

**Problem.** For Banach spaces U, V, W, linear contractions V ⊗̂ W → U correspond exactly to linear contractions V → B(W,U). Here a contraction has norm at most one, and B(W,U) is the bounded linear maps W → U in operator norm.

**How the definition helps.** A bilinear map b of norm at most one satisfies ‖∑ᵢ b(vᵢ, wᵢ)‖ ≤ ∑ᵢ ‖vᵢ‖‖wᵢ‖ (our own). So b gives a linear contraction on V ⊗̂ W, and every linear contraction on V ⊗̂ W arises this way (our own). Such a b is also the same as a linear contraction v ↦ b(v, ·) from V to B(W,U) (our own). This correspondence is the closed structure of the category of Banach spaces and contractions, which the injective norm does not give (our own remark).

**nLab:** [tensor product of Banach spaces](https://ncatlab.org/nlab/show/tensor+product+of+Banach+spaces). It says: “One of these, the projective tensor product, makes Ban (the category of Banach spaces and short linear maps) into a closed symmetric monoidal category”

**Sources:**

- [A. Grothendieck, Produits tensoriels topologiques et espaces nucléaires, Memoirs of the AMS 16 (1955)](https://doi.org/10.1090/memo/0016)

### Uniform integrability and tightness describe the weakly compact sets of L¹

**Remember:** A family in L¹ is uniformly integrable if each ε &gt; 0 has δ &gt; 0 keeping ∫<sub>E</sub> \|u\| &lt; ε for E of measure &lt; δ, and tight if one finite-measure set keeps all but ε of each ∫\|u\|.

*Rules out counterexamples.* MSC 46B50 (Compactness in Banach (or normed) spaces), 46E30. arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A family F in L¹ is uniformly integrable if, for each ε &gt; 0, some δ &gt; 0 makes ∫<sub>E</sub> \|u\| &lt; ε for every u in F and every set E of measure below δ, so no mass piles up on small sets. It is tight if, for each ε &gt; 0, one set of finite measure carries all but ε of the integral of every \|u\|, so no mass escapes to infinity.

**Problem.** A sequence in L¹ is relatively weakly compact exactly when it is bounded, uniformly integrable and tight (the Dunford–Pettis theorem).

**How the definition helps.** The two conditions rule out the two ways a bounded sequence in L¹ can lose its weak limit. Uniform integrability excludes concentration, like n times the indicator of \[0, 1/n\] (our own example), and tightness excludes escape, like the indicators of \[n, n + 1\]. Proving that the conditions suffice still takes real work (our own remark).

**Paper or page:** [Banach-Saks Theorem for L¹ revisited](https://arxiv.org/abs/2311.07319v1). It says: “For sequence (uₙ)ₙ⊂L¹(X), the following assertions are equivalent. (i) The sequence (uₙ)ₙ is relatively weakly compact in L¹(X). (ii) The sequence (uₙ)ₙ is bounded in L¹(X), uniformly integrable and tight.”

**Sources:**

- [Guy Foghem, Banach-Saks Theorem for L¹ revisited, arXiv:2311.07319 (2023), Approx. Theory Spec. Funct. 2 (2026) 1–13](https://arxiv.org/abs/2311.07319v1)

### Weak-type bounds let Marcinkiewicz interpolate from endpoints where strong bounds fail

**Remember:** T has weak type (p,p) for 1 ≤ p &lt; ∞ if one C gives μ{\|Tf\| &gt; λ} ≤ (C‖f‖ₚ/λ)ᵖ for all f ∈ Lᵖ and λ &gt; 0, and means L∞-boundedness when p = ∞.

*Makes the theorem clean to state or prove.* MSC 46B70 (Interpolation between normed linear spaces), 42B25. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An operator T has weak type (p,p), for finite p ≥ 1, if one constant C gives μ{\|Tf\| &gt; λ} ≤ (C‖f‖ₚ/λ)ᵖ for every f in Lᵖ and every λ &gt; 0. This bounds only the size of each level set of Tf, so it can hold where an Lᵖ norm bound fails. At p = ∞, weak type means boundedness on L∞.

**Problem.** A sublinear operator of weak type (p₀,p₀) and (p₁,p₁), with 1 ≤ p₀ &lt; p₁ ≤ ∞, is bounded on Lᵖ (strong type) for every p between them. So the Hardy–Littlewood maximal operator, of weak type (1,1) and bounded on L∞, is bounded on Lᵖ for p &gt; 1.

**How the definition helps.** The Marcinkiewicz interpolation theorem needs only these level-set bounds at both ends: it splits f at each height and integrates the bounds over λ (our own summary). In our own example, the maximal function of the indicator of \[0,1\] decays like 1/\|x\|, so it is not integrable and strong type (1,1) fails.

**Paper or page:** [Embeddings of Weighted Morrey Spaces](https://arxiv.org/abs/2508.03387v1). It says: “Let 1≤p₀&lt;p₁≤∞ and an operator T: ℝⁿ→ℝⁿ be sublinear and of weak-type (p₀,p₀) and weak-type (p₁,p₁). Then T is of strong-type (p,p) for all p₀&lt;p&lt;p₁.”

**Sources:**

- [Marcus Gerhold, Embeddings of Weighted Morrey Spaces, arXiv:2508.03387 (2025)](https://arxiv.org/abs/2508.03387v1)

### Completeness gives Hilbert spaces the Riesz and projection theorems

**Remember:** A Hilbert space is an inner product space that is complete, meaning every Cauchy sequence in the inner product distance converges in the space.

*Rules out counterexamples.* MSC 46C05 (Hilbert and pre-Hilbert spaces: geometry and topology (including spaces with semidefinite inner product)). arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Hilbert space is an inner product space that is complete: every Cauchy sequence for the inner product distance converges to a point of the space. So the limits of minimizing sequences stay in the space.

**Problem.** In a Hilbert space H, every continuous linear functional is the inner product with a fixed vector. Every point of H has a unique nearest point in each nonempty closed convex set.

**How the definition helps.** The parallelogram law makes a minimizing sequence in a closed convex set Cauchy, and completeness puts its limit in the set, and the same law gives uniqueness. Projecting onto the kernel of a nonzero functional gives a perpendicular vector, and scaling it gives the Riesz representative. In our own counterexample on finite sequences with the ℓ² norm, pairing with (1/n) is a bounded functional whose representing vector lies outside the space.

**Wikipedia:** [Hilbert space](https://en.wikipedia.org/wiki/Hilbert_space). It says: “The Riesz representation theorem relies fundamentally not just on the presence of an inner product, but also on the completeness of the space.”

**Sources:** none listed.

### Converging distances to C make cluster points in C force weak convergence

**Remember:** In a real Hilbert space, (xₙ) is an Opial sequence for nonempty C if ‖xₙ − c‖ converges for every c ∈ C, and a weak cluster point is a subsequence's weak limit.

*Makes the theorem clean to state or prove.* MSC 46C05 (Hilbert and pre-Hilbert spaces: geometry and topology (including spaces with semidefinite inner product)), 46B10. arXiv math.OC, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A sequence (xₙ) in a real Hilbert space is an Opial sequence for a nonempty set C if ‖xₙ − c‖ converges for each point c of C. A weak cluster point is the weak limit of a subsequence.

**Problem.** An Opial sequence for C converges weakly to a point of C exactly when all its weak cluster points lie in C.

**How the definition helps.** Since ‖x − c‖² − ‖x − d‖² is affine in x, distance convergence makes ⟨xₙ, d − c⟩ converge for all c, d in C. If c and d in C are both weak cluster points, this sequence has the limits ⟨c, d − c⟩ and ⟨d, d − c⟩ (our own proof). So ‖d − c‖² = 0, and at most one weak cluster point lies in C. The sequence is bounded, so if all its weak cluster points lie in C it has exactly one and converges weakly to it.

**Paper or page:** [On Opial's Lemma](https://arxiv.org/abs/2503.22004v1). It says: “all weak cluster points of (xₙ)ₙ∈ℕ lie in C.”

**Sources:**

- [Aleksandr Arakcheev, Heinz H. Bauschke, On Opial's Lemma, arXiv:2503.22004v1 (2025)](https://arxiv.org/abs/2503.22004v1)
- [Zdzisław Opial, Weak convergence of the sequence of successive approximations for nonexpansive mappings, Bulletin of the American Mathematical Society (1967)](https://doi.org/10.1090/s0002-9904-1967-11761-0)

### A positive definite kernel determines exactly one reproducing kernel Hilbert space

**Remember:** K on A is positive definite if finite (K(xᵢ, xⱼ)) are positive semidefinite, and is a reproducing kernel of a function Hilbert space H if K(·, x) ∈ H gives f(x) = ⟨f, K(·, x)⟩.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46E22 (Hilbert spaces with reproducing kernels (= (proper) functional Hilbert spaces, including de Branges-Rovnyak and other structured spaces)). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A kernel K on a set A is positive definite if every matrix (K(xᵢ, xⱼ)) from finitely many points is positive semidefinite. A Hilbert space H of functions on A has reproducing kernel K if each function Kₓ = K(·, x) lies in H and reproduces values. That is, f(x) = ⟨f, Kₓ⟩ for every f in H and x in A.

**Problem.** Each positive definite kernel on a set A is the reproducing kernel of exactly one Hilbert space of functions on A (the Moore–Aronszajn theorem).

**How the definition helps.** The reproducing property gives ⟨Kₓ, Kᵧ⟩ = K(y, x), which fixes the inner product on finite sums of the Kₓ. These sums are dense, so the space is unique. Positive definiteness is exactly what makes this formula an inner product (our own remark). The remaining work is showing that the completion is still a space of functions, which holds because point evaluation is bounded (our own remark).

**Paper or page:** [Natural methods of unsupervised topological alignment](https://arxiv.org/abs/2510.26631v1). It says: “Suppose that K(x,y) is a Hermitian symmetric, positive definite kernel on the set 𝔄×𝔄. Then there exists a unique Hilbert space ℌ of functions defined on 𝔄, for which K is the reproducing kernel.”

**Sources:**

- [Natural methods of unsupervised topological alignment, arXiv:2510.26631 (2025)](https://arxiv.org/abs/2510.26631v1)
- [N. Aronszajn, Theory of reproducing kernels, Trans. Amer. Math. Soc. 68 (1950) 337–404](https://doi.org/10.1090/s0002-9947-1950-0051437-7)

### Continuous point evaluation gives a Hilbert space a reproducing kernel

**Remember:** A reproducing kernel Hilbert space is a Hilbert space of functions on X where every point evaluation f ↦ f(x) is a continuous linear functional.

*True by definition.* MSC 46E22 (Hilbert spaces with reproducing kernels (= (proper) functional Hilbert spaces, including de Branges-Rovnyak and other structured spaces)). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A reproducing kernel Hilbert space is a Hilbert space H of functions on a set X in which, for every x in X, evaluation f ↦ f(x) is a continuous linear functional.

**Problem.** Every reproducing kernel Hilbert space H on X has a kernel K. For every f ∈ H and x ∈ X, it satisfies f(x) = ⟨f,K(·,x)⟩.

**How the definition helps.** The Riesz representation theorem writes each continuous evaluation as the inner product with a unique vector Kₓ, and K(y, x) = Kₓ(y) is the kernel. Our own remark: L²(ℝ) is not such a space, since its elements are classes of functions and f(x) has no meaning.

**Wikipedia:** [Reproducing kernel Hilbert space](https://en.wikipedia.org/wiki/Reproducing_kernel_Hilbert_space). It says: “Such a reproducing kernel exists if and only if every evaluation functional is continuous.”

**Sources:**

- [Aronszajn, N. (1950). Theory of reproducing kernels. Transactions of the American Mathematical Society 68(3), 337–404.](https://doi.org/10.1090/S0002-9947-1950-0051437-7)

### Range norms make rows reproduce

**Remember:** For kernel rows kₓ in real L² and L(g)(x) = ⟨g, kₓ⟩, the range norm of an output is the smallest norm of an input g with Lg equal to it.

*True by definition.* MSC 46E22 (Hilbert spaces with reproducing kernels (= (proper) functional Hilbert spaces, including de Branges-Rovnyak and other structured spaces)), 45P05. arXiv math.FA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For each point x fix a real square-integrable function kₓ, called a kernel row. The operator L sends a square-integrable input g to the function x ↦ ⟨g, kₓ⟩. The range norm of an output is the smallest norm of an input that L sends to it.

**Problem.** With the range norm, the range of L is a Hilbert space with continuous point evaluations. Its reproducing kernel, which represents evaluation by an inner product, is K(x,y) = ⟨kₓ, kᵧ⟩.

**How the definition helps.** The null space of L is the set of inputs perpendicular to every row, so it is closed and its complement is the closed span of the rows (our own argument). Orthogonal projection onto that span picks the shortest input, so L maps the span isometrically onto the range. For g in the span, (Lg)(x) = ⟨g, kₓ⟩ = ⟨Lg, Lkₓ⟩, so the kernel at x, y is ⟨kₓ, kᵧ⟩.

**Paper or page:** [Minimal-norm solution to the Fredholm integral equations of the first kind via the H-HK formulation](https://arxiv.org/abs/2406.07303v1). It says: “R(L) is a RKHS with reproducing kernel defined by K(x,x′) = Gᵀ(x)HG(x′), x,x′ ∈ D.”

**Sources:** none listed.

### Defining Lorentz norms by decreasing rearrangement makes them rearrangement invariant

**Remember:** Decreasing rearrangement f\*(t) = inf{a ≥ 0 : μ{\|f\| &gt; a} ≤ t} preserves \|f\|'s superlevel measures, and the Lorentz quasinorm is the L<sup>q</sup>(dt/t) norm of t<sup>(1/p)</sup>f\*(t).

*True by definition.* MSC 46E30 (Spaces of measurable functions (L<sup>p-spaces</sup>, Orlicz spaces, Köthe function spaces, Lorentz spaces, rearrangement invariant spaces, ideal spaces, etc.)), 28A25. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The decreasing rearrangement f\* of f is the right-continuous decreasing function on (0,∞) whose superlevel sets have the same measures as those of \|f\|. Explicitly, f\*(t) = inf{a ≥ 0 : μ{\|f\| &gt; a} ≤ t}, with inf ∅ = ∞. For 0 &lt; p &lt; ∞ and 0 &lt; q ≤ ∞, the Lorentz quasinorm of f is the Lᑫ norm of t¹⁄ᵖf\*(t) for the measure dt/t.

**Problem.** Fix the Lorentz exponents. If {\|f\| &gt; t} and {\|g\| &gt; t} have equal measures for every t &gt; 0, then f and g have equal Lorentz quasinorms.

**How the definition helps.** The quasinorm is a formula in f\*, and f\* depends only on the measures μ{\|f\| &gt; a}. Wikipedia says the invariance holds essentially by definition. The work lies in checking that f\* has the same superlevel-set measures as \|f\| (our own).

**Wikipedia:** [Lorentz space](https://en.wikipedia.org/wiki/Lorentz_space). It says: “The quasinorm is invariant under rearranging the values of the function f, essentially by definition.”

**Sources:** none listed.

### Doubling makes simple functions dense in Orlicz spaces

**Remember:** For convex increasing Φ ≥ 0 with Φ(0) = 0 and Φ(t) → ∞, the Orlicz norm is the least λ &gt; 0 with ∫Φ(\|f\|/λ) ≤ 1, and Φ is doubling if Φ(2t) ≤ CΦ(t).

*Rules out counterexamples.* MSC 46E30 (Spaces of measurable functions (L<sup>p-spaces</sup>, Orlicz spaces, Köthe function spaces, Lorentz spaces, rearrangement invariant spaces, ideal spaces, etc.)). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let Φ be finite, convex and increasing on \[0,∞), with Φ(0) = 0 and Φ(t) → ∞. The Orlicz space holds the measurable f with ∫Φ(\|f\|/λ) ≤ 1 for some λ &gt; 0, normed by the least such λ. Φ is doubling if Φ(2t) ≤ CΦ(t) for one constant C and all t ≥ 0.

**Problem.** On a finite measure space, measurable functions taking finitely many values are dense in the Orlicz space when Φ satisfies the doubling condition.

**How the definition helps.** Doubling makes Φ(c\|f\|) integrable at every scale c, so truncated and rounded simple g give ∫Φ(c\|f − g\|) → 0 by dominated convergence (our own). Without doubling it fails: for Φ(t) = eᵗ − 1 on (0,1), f(x) = log(1/x) lies in the space at scale ½ (our own). Yet ∫Φ(\|f − g\|) = ∞ for every bounded simple g, so f stays at distance at least one.

**Paper or page:** [Convolutions of Orlicz spaces and Orlicz Schatten classes, with applications to Toeplitz operators](https://arxiv.org/abs/2505.01707v2). It says: “if $\\Phi$ is a quasi-Young function which satisfies a $\\Delta<sub>2</sub>$-condition, then the simple functions are dense in $L<sup>\\Phi</sup>(d\\mu)$;”

**Sources:** none listed.

### A weak bound on time derivatives gives the compactness Galerkin limits need

**Remember:** For Banach embeddings X₀ ⊂ X ⊂ X₁ with X₀ ⊂ X compact, W consists of u ∈ L<sup>p</sup>(0, T; X₀) whose time derivative lies in L<sup>q</sup>(0, T; X₁) with 1 ≤ q ≤ ∞.

*Makes the theorem clean to state or prove.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 46E40, 35K55. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let X₀ ⊂ X ⊂ X₁ be Banach spaces, with X₀ compactly embedded in X and X continuously embedded in X₁. The space W holds the functions u in Lᵖ(0, T; X₀) whose time derivative lies in L<sup>q</sup>(0, T; X₁), where 1 ≤ q ≤ ∞. So W controls the time derivative only in the large space X₁.

**Problem.** For 1 ≤ p &lt; ∞, bounded sets in W are relatively compact in Lᵖ(0, T; X). For example, functions bounded in L²(0, T; H₀¹(Ω)) with time derivatives bounded in L²(0, T; H⁻¹(Ω)) have a subsequence converging in L²(0, T; L²(Ω)).

**How the definition helps.** The compact embedding gives compactness in space, and the derivative bound gives equicontinuity in time (our own). The equation bounds the time derivatives of Galerkin approximations in a dual space such as H⁻¹, which is all that W asks (our own). Strong convergence then lets nonlinear terms pass to the limit, which weak convergence does not allow (our own).

**Wikipedia:** [Aubin–Lions lemma](https://en.wikipedia.org/wiki/Aubin%E2%80%93Lions_lemma). It says: “Typically, to prove the existence of solutions one first constructs approximate solutions (for example, by a Galerkin method or by mollification of the equation), then uses the compactness lemma”

**Sources:**

- [J. Simon, Compact sets in the space Lᵖ(0, T; B), Annali di Matematica Pura ed Applicata 146 (1986) 65–96](https://doi.org/10.1007/BF01762360)

### A weak derivative is what gives Sobolev functions boundary values

**Remember:** For 1 ≤ p &lt; ∞ on bounded Lipschitz Ω, W<sup>1,p</sup>(Ω) norms L<sup>p</sup> functions plus their weak derivatives, and a trace is a bounded linear map to L<sup>p</sup>(∂Ω) restricting smooth functions.

*Rules out counterexamples.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems). arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For 1 ≤ p &lt; ∞, the Sobolev space W¹,ᵖ(Ω) on a bounded Lipschitz domain Ω holds the Lᵖ functions with first weak derivatives in Lᵖ. Its norm adds the Lᵖ norms of the function and of these derivatives. A trace is a bounded linear map into Lᵖ(∂Ω) that restricts each function smooth up to the boundary.

**Problem.** On a bounded Lipschitz domain, W¹,ᵖ(Ω) has a trace, so every W¹,ᵖ function has boundary values in Lᵖ(∂Ω) that depend continuously on it. No bounded linear map from Lᵖ(Ω) to Lᵖ(∂Ω) restricts every smooth function to the boundary.

**How the definition helps.** The derivative term bounds boundary values, by the fundamental theorem of calculus along short segments entering Ω (our own). Without it, smooth compactly supported functions converge in Lᵖ to the constant 1, yet their boundary values are all 0 (our own). So no restriction map can be continuous for the Lᵖ norm alone.

**Wikipedia:** [Trace operator](https://en.wikipedia.org/wiki/Trace_operator). It says: “There is no sensible extension of the concept of traces to Lᵖ(Ω) for 1 ≤ p &lt; ∞ since any bounded linear operator which extends the classical trace must be zero on the space of test functions”

**Sources:** none listed.

### Absolute continuity on lines gives the chain rule for positive parts

**Remember:** An L<sup>p</sup>(Ω) function is absolutely continuous on lines if a representative is so on almost every axis-parallel segment, matching W<sup>1,p</sup>(Ω) when classical partials are in L<sup>p</sup>.

*True by definition.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 26B30. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A function u in Lᵖ(Ω) is absolutely continuous on lines if a representative is absolutely continuous on almost every axis-parallel segment in Ω. By Nikodym's characterization, W¹,ᵖ(Ω) holds exactly these u whose classical partial derivatives lie in Lᵖ. The weak and classical partial derivatives then agree almost everywhere.

**Problem.** If u ∈ W¹,ᵖ(Ω), then the positive part u⁺ = max(u, 0) lies in W¹,ᵖ(Ω). Its weak gradient equals ∇u almost everywhere on {u &gt; 0} and 0 almost everywhere on {u ≤ 0}.

**How the definition helps.** On almost every axis-parallel line, u⁺ is absolutely continuous, with derivative ∂ᵢu where u &gt; 0 and 0 almost everywhere else (our own). The second fact holds because an absolutely continuous function has zero derivative almost everywhere on each level set (our own). The work sits in Nikodym's characterization, which turns these line facts into a weak gradient without the usual smoothing by √(u² + ε²) (our own).

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “If a function is in W¹,ᵖ(Ω), then, possibly after modifying the function on a set of measure zero, the restriction to almost every line parallel to the coordinate directions in ℝⁿ is absolutely continuous”

**Sources:** none listed.

### Campanato's description of Hölder continuity turns Poincaré's inequality into Morrey's embedding

**Remember:** A function u is Campanato of order α ∈ (0, 1) if its mean oscillation, the ball average of \|u − mean<sub>B</sub>(u)\|, is at most K r<sup>α</sup> on every radius-r ball.

*True by definition.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 26A16. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function u is Campanato of order α ∈ (0, 1) if its mean oscillation on balls of radius r is at most K rᵅ. The mean oscillation on B is the mean over B of \|u − m(B)\|, where m(B) is the mean of u on B.

**Problem.** If p &gt; n and u ∈ W¹,ᵖ(ℝⁿ), then u has a representative that is Hölder continuous with exponent 1 − n/p. Its Hölder constant is at most C(n, p)‖∇u‖ₚ.

**How the definition helps.** Poincaré's and Hölder's inequalities bound the mean oscillation on a ball of radius r by C‖∇u‖ₚ r to the power 1 − n/p (our own). That is Campanato's condition of order 1 − n/p (our own). Campanato's theorem says that a Campanato function of order α is Hölder continuous with exponent α, so Hölder continuity follows at once. Morrey's usual proof compares u(x) and u(y) through averages over a ball holding both, and here that work sits in Campanato's theorem (our own).

**Paper or page:** [A nonlinear elliptic PDE from atmospheric science: well-posedness and regularity at cloud edge](https://arxiv.org/abs/2301.07611). It says: “Let u ∈ L²(𝕋ᵈ) be Campanato of order α, for some α ∈ (0, 1), with Campanato constant K. Then u is Hölder continuous with exponent α”

**Sources:**

- [A nonlinear elliptic PDE from atmospheric science: well-posedness and regularity at cloud edge (arXiv:2301.07611)](https://arxiv.org/abs/2301.07611)

### Connectedness excludes locally constant counterexamples to the Poincaré–Wirtinger inequality

**Remember:** A domain is a connected open set in ℝⁿ, meaning no two disjoint nonempty open sets cover it, and W<sup>1,p</sup>(Ω) holds L<sup>p</sup> functions with weak gradient in L<sup>p</sup>.

*Rules out counterexamples.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 26D10. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A domain is a connected open subset of ℝⁿ. Connected means that it is not the union of two disjoint nonempty open sets. Here W¹,ᵖ(Ω) holds the Lᵖ functions on Ω whose weak gradient ∇u is in Lᵖ.

**Problem.** Let Ω be a bounded domain with Lipschitz boundary, 1 ≤ p ≤ ∞, and m the mean of u over Ω. One constant C gives ‖u − m‖ₚ ≤ C‖∇u‖ₚ for every u in W¹,ᵖ(Ω), and no constant does on two disjoint balls.

**How the definition helps.** On a domain, a function with zero weak gradient is constant, because it is constant near each point and connectedness spreads one constant everywhere (our own). If the inequality failed, some functions would have mean 0, norm 1 and gradients tending to 0 (our own). Rellich compactness gives a limit with mean 0, norm 1 and zero gradient, which is then a constant with mean 0, a contradiction (our own). On two equal disjoint balls, the function equal to 1 on one and −1 on the other has mean 0 and zero gradient (our own).

**Wikipedia:** [Poincaré inequality](https://en.wikipedia.org/wiki/Poincar%C3%A9_inequality), [Rellich–Kondrachov theorem](https://en.wikipedia.org/wiki/Rellich%E2%80%93Kondrachov_theorem). It says: “Assume that 1 ≤ p ≤ ∞ and that Ω is a bounded connected open subset of the n-dimensional Euclidean space ℝⁿ with a Lipschitz boundary”

**Sources:** none listed.

### Every W¹,ⁿ function has bounded mean oscillation, though some are unbounded

**Remember:** A locally integrable u on ℝⁿ has bounded mean oscillation if averages of \|u − mean<sub>B</sub>(u)\| over all balls B have a finite supremum, its BMO seminorm.

*Makes the theorem clean to state or prove.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 42B35. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A locally integrable u on ℝⁿ has bounded mean oscillation if the mean of \|u − m(B)\| over B is bounded over all balls B. Here m(B) is the mean of u over B, and the least bound is the BMO seminorm of u.

**Problem.** Every u in W¹,ⁿ(ℝⁿ), the Lⁿ functions with weak gradient in Lⁿ, has bounded mean oscillation, with BMO seminorm at most C(n)‖∇u‖ₙ. For n ≥ 2 such functions need not be bounded.

**How the definition helps.** Poincaré's inequality on a ball of radius r bounds the mean oscillation by C r times the mean of \|∇u\| (our own). Hölder's inequality bounds this by C‖∇u‖ₙ, since the powers of r cancel exactly when p = n (our own). The function log log(1/\|x\|), cut off near \|x\| = 1/2, lies in W¹,ⁿ for n ≥ 2 but is unbounded (our own).

**Wikipedia:** [Sobolev inequality](https://en.wikipedia.org/wiki/Sobolev_inequality), [Bounded mean oscillation](https://en.wikipedia.org/wiki/Bounded_mean_oscillation). It says: “This estimate is a corollary of the Poincaré inequality.”

**Sources:**

- [F. John and L. Nirenberg, On functions of bounded mean oscillation, Communications on Pure and Applied Mathematics 14 (1961) 415–426](https://doi.org/10.1002/cpa.3160140317)

### Extension domains inherit every whole-space Sobolev embedding, but outward cusps do not

**Remember:** A domain Ω ⊂ ℝⁿ is a W<sup>1,p</sup> extension domain if a bounded linear map E sends W<sup>1,p</sup>(Ω) into W<sup>1,p</sup>(ℝⁿ) with Eu = u on Ω.

*Rules out counterexamples.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems). arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let W¹,ᵖ(Ω) hold the Lᵖ functions on Ω with weak gradient in Lᵖ. A domain Ω ⊂ ℝⁿ is a W¹,ᵖ extension domain if a bounded linear map E sends W¹,ᵖ(Ω) to W¹,ᵖ(ℝⁿ) with Eu = u on Ω.

**Problem.** On a bounded W¹,ᵖ extension domain, Sobolev's embedding into Lⁿᵖᐟ⁽ⁿ⁻ᵖ⁾ holds for p &lt; n, and Morrey's embedding into bounded Hölder functions for p &gt; n. Both fail on the planar outward cusp \|y\| &lt; xᵃ, 0 &lt; x &lt; 1, when a is large enough.

**How the definition helps.** Apply the whole-space inequality to Eu and restrict to Ω; the constant gains only the norm of E (our own). On the cusp, u = x⁻ᵇ has ∫\|u\|ᵠ finite exactly when bq &lt; a + 1 (our own). Its gradient is in Lᵖ exactly when (b + 1)p &lt; a + 1, and suitable b and a break both facts (our own).

**Wikipedia:** [Sobolev inequality](https://en.wikipedia.org/wiki/Sobolev_inequality). It says: “This version of the inequality follows from the previous one by applying the norm-preserving extension of W¹,ᵖ(U) to W¹,ᵖ(ℝⁿ).”

**Sources:**

- [P. W. Jones, Quasiconformal mappings and extendability of functions in Sobolev spaces, Acta Mathematica 147 (1981) 71–88](https://doi.org/10.1007/BF02392869)

### Fourier Sobolev norms make higher-to-lower order circle embeddings compact

**Remember:** For real s, the circle Sobolev space H<sup>s</sup> holds distributions f with finite ∑ₙ (1 + n²)<sup>s</sup> \|f̂(n)\|², normed by the square root of that sum.

*True by definition. Confidence: medium.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 42A16. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For real s, the circle Sobolev space Hˢ holds the distributions f on the circle with ∑ₙ (1 + n²)ˢ\|f̂(n)\|² finite. Here f̂(n) is the nth Fourier coefficient, and the norm is the square root of that sum.

**Problem.** For real s &gt; t, the inclusion Hˢ → Hᵗ on the circle is compact. This means it maps bounded sets to sets with compact closure.

**How the definition helps.** Each space is ℓ² in its weighted coefficients, so the inclusion Hˢ → Hᵗ is a diagonal operator. Its nth entry is (1 + n²) to the power (t − s)/2, which tends to zero when s &gt; t. A diagonal operator whose entries tend to zero is compact (our own). Keeping the frequencies \|n\| ≤ N gives a finite-rank operator within (1 + N²) to the power (t − s)/2 of it in norm.

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “Both representations follow easily from Parseval's theorem and the fact that differentiation is equivalent to multiplying the Fourier coefficient by in.”

**Sources:** none listed.

### Fourier Sobolev weights admit the delta exactly below order −n/2

**Remember:** For real s, H<sup>s</sup>(ℝⁿ) holds tempered distributions u whose Fourier transform û satisfies ∫(1 + \|ξ\|²)<sup>s</sup> \|û(ξ)\|² dξ &lt; ∞.

*True by definition. Confidence: medium.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 46F12. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For real s, Hˢ(ℝⁿ) holds the tempered distributions u whose Fourier transform û, multiplied by (1 + \|ξ\|²) to the power s/2, is square-integrable. So u lies in Hˢ exactly when ∫(1 + \|ξ\|²)ˢ\|û(ξ)\|² dξ is finite.

**Problem.** The Dirac delta δ, which evaluates a test function at zero, belongs to Hˢ(ℝⁿ) exactly when s &lt; −n/2.

**How the definition helps.** The delta has constant Fourier transform, so δ lies in Hˢ exactly when (1 + \|ξ\|²)ˢ is integrable on ℝⁿ (our own). In polar coordinates the integrand behaves like r to the power 2s + n − 1 at infinity, which is integrable exactly when 2s &lt; −n.

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “This motivates Sobolev spaces with non-integer order since in the above definition we can replace k by any real number s.”

**Sources:** none listed.

### Fourier Sobolev weights give continuity above order n/2

**Remember:** For s &gt; 0, H<sup>s</sup>(ℝⁿ) holds f ∈ L² whose Fourier transform f̂ gives (1 + \|ξ\|²)<sup>(s/2)</sup> f̂ in L², normed by the L² norm of that weighted transform.

*True by definition. Confidence: medium.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 42B10. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For s &gt; 0, Hˢ(ℝⁿ) holds the f in L² for which w f̂ is in L², where f̂ is the Fourier transform. Here w(ξ) = (1 + \|ξ\|²) to the power s/2, and the Hˢ norm of f is the L² norm of w f̂.

**Problem.** If s &gt; n/2, each f in Hˢ(ℝⁿ) agrees almost everywhere with a bounded continuous function. Its supremum norm is bounded by a constant times the Hˢ norm of f.

**How the definition helps.** The definition writes f̂ as the L² function w f̂ times 1/w, and 1/w is square-integrable when 2s &gt; n (our own). So Cauchy–Schwarz bounds ‖f̂‖₁ by a constant times the Hˢ norm of f (our own). Fourier inversion then gives a bounded continuous representative whose supremum is at most ‖f̂‖₁.

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “For k &gt; n/p, the space Wᵏ,ᵖ(Ω) will contain only continuous functions, but for which k this is already true depends both on p and on the dimension.”

**Sources:** none listed.

### Fourier Sobolev weights give global regularity for constant-coefficient elliptic operators

**Remember:** H<sup>r</sup>(ℝⁿ) holds tempered u with (1 + \|ξ\|²)<sup>(r/2)</sup> û ∈ L², and a constant-coefficient order-m operator multiplying û by P(ξ) is elliptic if P's degree-m part has no real zero ξ ≠ 0.

*True by definition. Confidence: medium.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 35B65, 35J30. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The space Hʳ(ℝⁿ) holds the tempered distributions u for which (1 + \|ξ\|²) to the power r/2 times û is in L². A constant-coefficient operator P of order m multiplies Fourier transforms by a polynomial P(ξ). It is elliptic if the degree-m part of P(ξ) has no real zero ξ ≠ 0.

**Problem.** Let P be elliptic of order m with constant coefficients on ℝⁿ. If u is in Hᵗ and Pu is in Hˢ for some real s and t, then u is in Hˢ⁺ᵐ.

**How the definition helps.** Ellipticity gives \|P(ξ)\| ≥ c\|ξ\|ᵐ at high frequency, so there \|û\| ≤ \|P(ξ)û\|/(c\|ξ\|ᵐ) (our own). Hence the Hˢ bound on Pu controls the Hˢ⁺ᵐ weight of û at high frequency (our own). At bounded frequency all Sobolev weights are comparable, so u ∈ Hᵗ supplies the rest.

**Wikipedia:** [Elliptic operator](https://en.wikipedia.org/wiki/Elliptic_operator), [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “The elliptic regularity theorem guarantees that, provided f is square-integrable, u will in fact have 2k square-integrable weak derivatives.”

**Sources:** none listed.

### Fourier Sobolev weights show why traces lose half a derivative

**Remember:** For s &gt; 0, H<sup>s</sup>(ℝⁿ) holds f ∈ L² with (1 + \|ξ\|²)<sup>(s/2)</sup> f̂ ∈ L², and the trace of a smooth function f is its restriction to the hyperplane xₙ = 0.

*True by definition. Confidence: medium.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 42B10. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For s &gt; 0, Hˢ(ℝⁿ) holds the L² functions f for which (1 + \|ξ\|²) to the power s/2 times f̂ is in L². The trace of a smooth f is its restriction to the hyperplane xₙ = 0.

**Problem.** Let n ≥ 2 and s &gt; 1/2. The trace extends from smooth, rapidly decreasing functions to a bounded linear map Hˢ(ℝⁿ) → Hˢ⁻¹⁄²(ℝⁿ⁻¹).

**How the definition helps.** The Fourier transform of the trace at ξ′ is, up to a constant, the integral of f̂(ξ′, ξₙ) over the normal frequency ξₙ. Cauchy–Schwarz in ξₙ bounds its square by the Hˢ-weighted integral of \|f̂\|² times ∫(1 + \|ξ′\|² + ξₙ²)⁻ˢ dξₙ (our own). For s &gt; 1/2 that integral is a constant times (1 + \|ξ′\|²) to the power ½ − s, the reciprocal Hˢ⁻¹⁄² weight. Integrating in ξ′ gives the bound for rapidly decreasing f, and density gives the extension.

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “Intuitively, taking the trace costs 1/p of a derivative.”

**Sources:** none listed.

### Fourier weights above half the dimension close Sobolev spaces under multiplication

**Remember:** H<sup>s</sup>(ℝⁿ) holds u ∈ L² normed by the L² norm of ⟨ξ⟩<sup>s</sup> û(ξ), where û is the Fourier transform and ⟨ξ⟩ = √(1 + \|ξ\|²).

*Rules out counterexamples.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 42B10. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Hˢ(ℝⁿ) holds the L² functions u with ⟨ξ⟩ˢ û(ξ) in L², where û is the Fourier transform and ⟨ξ⟩ = √(1 + \|ξ\|²). The Hˢ norm of u is the L² norm of ⟨ξ⟩ˢ û.

**Problem.** For s &gt; n/2, Hˢ(ℝⁿ) is a Banach algebra: ‖uv‖ in Hˢ is at most C‖u‖ in Hˢ times ‖v‖ in Hˢ. For s = 0 the bound fails, since a cut-off \|x\| to the power −1/3 lies in L²(ℝ) but its square does not.

**How the definition helps.** The weight satisfies ⟨ξ⟩ˢ ≤ 2ˢ(⟨ξ − η⟩ˢ + ⟨η⟩ˢ), so in a product it can pass to one of the two factors (our own). The transform of uv is û convolved with v̂, so Young's inequality bounds the Hˢ norm of uv by ‖⟨·⟩ˢû‖₂‖v̂‖₁ plus the symmetric term (our own). Cauchy–Schwarz gives ‖v̂‖₁ ≤ C‖v‖ in Hˢ, because ⟨ξ⟩ to the power −2s is integrable exactly when s &gt; n/2 (our own).

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “functions behaving like \|x\|⁻¹ᐟ³ at the origin are in L², but the product of two such functions is not in L²”

**Paper or page:** [Finite time blow-up for a nonlinear parabolic equation with smooth coefficients](https://arxiv.org/abs/2502.03931). It says: “Let f, g ∈ Hˢ(ℝⁿ), for s &gt; n/2. Then, Hˢ(ℝⁿ) is a Banach algebra.”

**Sources:**

- [Finite time blow-up for a nonlinear parabolic equation with smooth coefficients (arXiv:2502.03931)](https://arxiv.org/abs/2502.03931)

### Gagliardo's fractional seminorm describes exactly the boundary values of W¹,ᵖ functions

**Remember:** For 1 &lt; p &lt; ∞ and Ω ⊂ ℝⁿ, W<sup>1−1/p, p</sup>(∂Ω) holds g ∈ L<sup>p</sup>(∂Ω) with finite Gagliardo integral ∫∫ \|g(x) − g(y)\|<sup>p</sup> / \|x − y\|<sup>(n+p−2)</sup> over ∂Ω × ∂Ω.

*Makes the theorem clean to state or prove.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems). arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For 1 &lt; p &lt; ∞, the boundary space W¹⁻¹ᐟᵖ,ᵖ(∂Ω) holds the g in Lᵖ(∂Ω) whose Gagliardo double integral is finite. That integral is ∫∫\|g(x) − g(y)\|ᵖ/\|x − y\|ⁿ⁺ᵖ⁻² over ∂Ω × ∂Ω, for Ω in ℝⁿ. It is an Lᵖ form of Hölder continuity of order 1 − 1/p.

**Problem.** On a bounded Lipschitz domain and for 1 &lt; p &lt; ∞, the trace maps W¹,ᵖ(Ω) onto this space, with a bounded linear right inverse. For p = 1, it maps W¹,¹(Ω) onto all of L¹(∂Ω).

**How the definition helps.** The image of the trace is W¹,ᵖ(Ω) modulo the zero-trace functions, so the theorem says Gagliardo's seminorm is equivalent to the quotient norm (our own). One bound integrates ∇u along short paths between boundary points (our own). The other extends g by averaging over boundary balls of radius equal to the distance to the boundary (our own).

**Wikipedia:** [Trace operator](https://en.wikipedia.org/wiki/Trace_operator). It says: “The space W¹⁻¹ᐟᵖ,ᵖ(∂Ω) can then be identified as the image of the trace operator”

**Sources:** none listed.

### Perimeter as total variation gives the sharp W¹,¹ Sobolev inequality

**Remember:** De Giorgi's perimeter of a measurable set E ⊂ ℝⁿ is the total variation of its indicator, the supremum of ∫<sub>E</sub> div φ over smooth compactly supported φ with \|φ\| ≤ 1.

*Makes the theorem clean to state or prove.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 49Q20, 26B30. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** De Giorgi's perimeter of a measurable set E ⊂ ℝⁿ is the total variation of its indicator. It is the supremum of ∫ div φ over E, for smooth compactly supported vector fields φ with \|φ\| ≤ 1.

**Problem.** For n ≥ 2 and every u in W¹,¹(ℝⁿ), the Lⁿᐟ⁽ⁿ⁻¹⁾ norm of u is at most ‖∇u‖₁/(n ωₙ to the power 1/n). Here ωₙ is the volume of the unit ball, and this inequality is equivalent to the isoperimetric inequality.

**How the definition helps.** The coarea formula ∫\|∇u\| = ∫Per({u &gt; t}) dt splits ‖∇u‖₁ into the perimeters of the level sets (our own). The isoperimetric inequality bounds each perimeter from below (our own). Writing \|u\| as the integral over t &gt; 0 of the indicators of {\|u\| &gt; t}, Minkowski's inequality adds up these bounds (our own). Conversely, smoothed indicators of a set E have gradient norms tending to Per(E), which gives back the isoperimetric inequality (our own).

**Wikipedia:** [Coarea formula](https://en.wikipedia.org/wiki/Coarea_formula). It says: “Combining the coarea formula with the isoperimetric inequality gives a proof of the Sobolev inequality for W¹,¹ with best constant”

**Sources:**

- [H. Federer and W. H. Fleming, Normal and integral currents, Annals of Mathematics 72 (1960) 458–520](https://doi.org/10.2307/1970227)

### Sobolev spaces make Dirichlet's principle true

**Remember:** On open Ω, W<sup>1,2</sup>(Ω) holds u ∈ L² with weak derivatives gⱼ ∈ L² giving ∫u∂ⱼφ = −∫gⱼφ for smooth compactly supported φ, and W₀<sup>1,2</sup>(Ω) is the closure of such φ.

*Makes the theorem clean to state or prove.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 35J25, 49J05. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For open Ω, W¹,²(Ω) holds the u ∈ L² with weak derivatives gⱼ in L², so that ∫u∂ⱼφ = −∫gⱼφ for every test function φ. Here a test function is smooth with compact support, and W₀¹,²(Ω) is the closure of the test functions in W¹,².

**Problem.** On a bounded domain Ω, fix boundary data represented by g ∈ W¹,²(Ω). The Dirichlet energy ∫\|∇u\|² attains its minimum in g + W₀¹,²(Ω), and the minimizer solves Laplace’s equation weakly.

**How the definition helps.** W¹,²(Ω) is a Hilbert space, so a bounded minimizing sequence has a weakly convergent subsequence (our own). Its limit stays in g + W₀¹,²(Ω), which is closed and convex (our own). Poincaré's inequality makes the sequence bounded, and weak lower semicontinuity of the energy makes the limit a minimizer. Varying the minimizer along each test function gives the weak Laplace equation.

**Wikipedia:** [Dirichlet's principle](https://en.wikipedia.org/wiki/Dirichlet%27s_principle), [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space), [Direct method in the calculus of variations](https://en.wikipedia.org/wiki/Direct_method_in_the_calculus_of_variations). It says: “Their importance comes from the fact that weak solutions of some important partial differential equations exist in appropriate Sobolev spaces, even when there are no strong solutions in spaces of continuous functions with the derivatives understood in the classical sense.”

**Sources:**

- [D. Hilbert, Über das Dirichletsche Prinzip, J. reine angew. Math. 129 (1905), 63–67, doi:10.1515/crll.1905.129.63](https://doi.org/10.1515/crll.1905.129.63)

### The closure definition of zero-boundary Sobolev spaces makes extension by zero norm-preserving

**Remember:** On open Ω ⊆ ℝⁿ, W₀<sup>1,p</sup>(Ω) is the closure of smooth compactly supported functions in the W<sup>1,p</sup> norm summing the L<sup>p</sup> norms of u and its first weak derivatives.

*True by definition.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems). arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The zero-boundary Sobolev space W₀¹,ᵖ(Ω) of an open Ω ⊆ ℝⁿ is the closure of the smooth functions with compact support in Ω. The closure is taken in the W¹,ᵖ norm, the sum of the Lᵖ norms of a function and its first weak derivatives.

**Problem.** Let 1 ≤ p &lt; ∞ and take a function in the zero-boundary Sobolev space W₀¹,ᵖ(Ω). Its extension by zero outside Ω lies in W¹,ᵖ(ℝⁿ) and has the same norm.

**How the definition helps.** Each smooth function with compact support in Ω extends by zero to a smooth function on ℝⁿ with the same norm (our own). So the zero extensions of an approximating sequence form a Cauchy sequence in the complete space W¹,ᵖ(ℝⁿ) (our own). Their limit is the zero extension of the given function, with the same norm (our own). The zero-trace definition would first need the theorem Wikipedia states: on a bounded Lipschitz domain, trace-zero functions are limits of smooth compactly supported functions.

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “In other words, for Ω bounded with Lipschitz boundary, trace-zero functions in W¹,ᵖ(Ω) can be approximated by smooth functions with compact support.”

**Sources:** none listed.

### The completion definition of Sobolev spaces makes smooth density automatic

**Remember:** The Sobolev space H completes the finite-norm smooth functions under the Lᵖ norm sum of derivatives up to order k.

*True by definition.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems). arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On an open Ω ⊆ ℝⁿ, the Sobolev norm sums the Lᵖ norms of all derivatives up to order k, for 1 ≤ p &lt; ∞. The space H is the completion of the smooth functions on Ω of finite norm. The space W holds the Lᵖ functions whose weak derivatives up to order k lie in Lᵖ.

**Problem.** On every open subset of ℝⁿ and for 1 ≤ p &lt; ∞, smooth functions are dense in the space W.

**How the definition helps.** Smooth functions are dense in H by construction, so density in W is the same as the equality H = W. That equality is the Meyers–Serrin theorem, which holds on every open set with no condition on the boundary. Wikipedia says that this theorem establishes the equivalence of the two definitions.

**Wikipedia:** [Meyers–Serrin theorem](https://en.wikipedia.org/wiki/Meyers%E2%80%93Serrin_theorem). It says: “The theorem establishes the equivalence Wᵏ,ᵖ(Ω) = Hᵏ,ᵖ(Ω) of both definitions.”

**Sources:**

- [Norman G. Meyers and James Serrin, H = W (1964)](https://doi.org/10.1073/pnas.51.6.1055)

### The critical Sobolev space embeds into an exponential Orlicz space

**Remember:** For convex φ ≥ 0 with φ(0) = 0, the Orlicz space norms measurable u by inf{λ &gt; 0 : ∫φ(\|u\|/λ) ≤ 1}, using exp(\|t\|<sup>(n/(n−1))</sup>) − 1 here.

*Makes the theorem clean to state or prove.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 46E30. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Orlicz space of a convex function φ ≥ 0 with φ(0) = 0 holds the measurable u with ∫φ(\|u\|/λ) ≤ 1 for some λ &gt; 0. Its norm is the infimum of such λ. The exponential Orlicz space takes φ(t) = exp(\|t\| to the power n/(n − 1)) − 1.

**Problem.** For a bounded Lipschitz domain Ω ⊂ ℝⁿ with n ≥ 2, the space W₀¹,ⁿ(Ω) embeds continuously into the exponential Orlicz space. This is Trudinger's inequality: ∫exp((\|u\|/(C₁‖∇u‖ₙ)) to the power n/(n − 1)) ≤ C₂\|Ω\|.

**How the definition helps.** The embedding sums the bounds ‖u‖ in Lᵠ ≤ Cq¹⁻¹ᐟⁿ‖∇u‖ₙ over the exponential series (our own). Such bounds follow from writing u as a Riesz potential of ∇u (our own). Since a cut-off log log(1/\|x\|) lies in W₀¹,ⁿ, L∞ is too small a target (our own).

**Wikipedia:** [Orlicz space](https://en.wikipedia.org/wiki/Orlicz_space). It says: “This is the analytical content of the Trudinger inequality: For X ⊆ ℝⁿ open and bounded with Lipschitz boundary ∂X, consider the space W₀ᵏ,ᵖ(X) with kp = n and p &gt; 1.”

**Sources:**

- [N. S. Trudinger, On imbeddings into Orlicz spaces and some applications, Indiana University Mathematics Journal 17 (1967) 473–483](https://doi.org/10.1512/iumj.1968.17.17028)

### The Fourier definition of Bessel potentials makes their orders add

**Remember:** The Bessel potential (I − Δ)<sup>(−s/2)</sup> of order s &gt; 0 on ℝᵈ divides the Fourier transform by (1 + 4π²\|ξ\|²)<sup>(s/2)</sup>.

*True by definition.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 31B15. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Bessel potential of order s &gt; 0 on ℝᵈ is (I − Δ) to the power −s/2, where Δ is the Laplacian. It acts by dividing the Fourier transform by (1 + 4π²\|ξ\|²) to the power s/2, a power of one fixed weight.

**Problem.** For s, t &gt; 0, the Bessel potential of order s after that of order t is the Bessel potential of order s + t.

**How the definition helps.** Both potentials divide by powers of the same weight, and multiplying powers adds exponents, so the orders add. The potentials are also convolutions with Bessel kernels Gₛ, and Gₛ ∗ Gₜ = Gₛ₊ₜ follows once their Fourier transforms are known (our own).

**Wikipedia:** [Bessel potential](https://en.wikipedia.org/wiki/Bessel_potential). It says: “The Bessel potential acts by multiplication on the Fourier transforms”

**Sources:**

- [Nachman Aronszajn and K. T. Smith, Theory of Bessel potentials. I (1961)](https://doi.org/10.5802/aif.116)

### The quotient norm on boundary values gives an isometric extension operator

**Remember:** On a bounded Lipschitz domain Ω, the quotient norm ‖g‖ of a trace g is the infimum of H¹(Ω) norms ‖u‖ among functions with trace g.

*True by definition. Confidence: medium.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 46C05. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let Ω be a bounded Lipschitz domain and give H¹(Ω) its Hilbert norm on a function and its first weak derivatives. For each boundary value g of the trace map, the functions with trace g form a translate of the trace map's closed kernel. The quotient norm ‖g‖ is the infimum of ‖u‖ over that translate.

**Problem.** For the quotient norm, some linear map E sends each boundary value g to a function with trace g and ‖Eg‖ = ‖g‖. E is also bounded for the usual Sobolev–Slobodeckij norm on boundary values.

**How the definition helps.** In a Hilbert space each translate of a closed subspace has a unique shortest element, the one perpendicular to the subspace (our own). Orthogonal projection onto the complement of the kernel picks it linearly, so E attains the quotient norm. The trace theorem identifies the boundary values with H½(∂Ω), whose Sobolev–Slobodeckij norm is equivalent to the quotient norm, which gives boundedness.

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “it maps continuously onto the Sobolev–Slobodeckij space”

**Sources:** none listed.

### The segment condition makes functions smooth up to the boundary dense

**Remember:** The segment condition gives each boundary point of open Ω a neighbourhood U and nonzero y with z + ty ∈ Ω for z in the closure of Ω ∩ U and 0 &lt; t &lt; 1.

*Rules out counterexamples.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems). arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An open set Ω has the segment condition if each boundary point has a neighbourhood U and a nonzero vector y. These must satisfy z + ty ∈ Ω for every z in the closure of Ω ∩ U and every 0 &lt; t &lt; 1. So a small shift moves the nearby part of the closure of Ω into Ω.

**Problem.** If Ω satisfies the segment condition and 1 ≤ p &lt; ∞, restrictions of smooth compactly supported functions on ℝⁿ are dense in W¹,ᵖ(Ω). On the slit disk, the unit disk minus a radius, they are not dense.

**How the definition helps.** Shifting each local piece of u by ty and then mollifying gives functions smooth across the boundary (our own). On the slit disk, take u = ψ(\|x\|)θ(x), with θ the polar angle and ψ a smooth cutoff vanishing near 0 (our own). This u has bounded gradient but jumps across the slit, and W¹,ᵖ limits of functions smooth across the slit cannot jump (our own).

**Paper or page:** [The extension property for domains with one singular point](https://arxiv.org/abs/2110.07565). It says: “If a domain Ω ⊂ ℝⁿ satisfies the segment condition, then the set of restrictions to Ω of functions in C₀∞(ℝⁿ) is dense in W¹,ᵖ(Ω) for 1 ≤ p &lt; ∞.”

**Sources:**

- [The extension property for domains with one singular point (arXiv:2110.07565)](https://arxiv.org/abs/2110.07565)

### Weak derivatives make first-order Sobolev spaces complete

**Remember:** W¹,ᵖ(Ω) holds Lᵖ functions whose weak derivatives gⱼ in Lᵖ satisfy ∫u∂ⱼφ = −∫gⱼφ for smooth compactly supported φ, summing all Lᵖ norms.

*True by definition.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems). arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The weak derivative of u in direction j is the function gⱼ with ∫u∂ⱼφ = −∫gⱼφ for every smooth compactly supported φ. W¹,ᵖ(Ω) holds the Lᵖ functions with first weak derivatives in Lᵖ, normed by the sum of the Lᵖ norms of the function and these derivatives.

**Problem.** For any open Ω and 1 ≤ p ≤ ∞, W¹,ᵖ(Ω) is a Banach space, meaning a complete normed space.

**How the definition helps.** In a Cauchy sequence for this norm, the functions and their first derivatives converge in Lᵖ to some u and gⱼ (our own). Hölder's inequality passes both sides of the defining identity to the limit, so gⱼ is the weak derivative of u. Continuously differentiable functions alone are not complete. For finite p on (−1, 1), √(x² + ε²) converges in this norm to \|x\|, which has no classical derivative at 0.

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “The derivatives are understood in a suitable weak sense to make the space complete, i.e. a Banach space.”

**Sources:** none listed.

### Weak derivatives make Rademacher's theorem a special case of Calderón's

**Remember:** A weak derivative g of u satisfies ∫u∂ᵢφ = −∫gφ for smooth compactly supported φ, placing Lipschitz functions in W¹,ᵖ for p &gt; n on bounded open sets.

*True by definition.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 26B05. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weak derivative of u is a function g with ∫u ∂ᵢφ = −∫gφ for every smooth compactly supported φ. A Lipschitz function has weak first derivatives in L∞, since its difference quotients are bounded and have weak-star convergent subsequences. So it lies in W¹,ᵖ on every bounded open set, for every p &gt; n.

**Problem.** Every Lipschitz function on an open subset of ℝⁿ is differentiable almost everywhere.

**How the definition helps.** A Lipschitz function has weak first derivatives in L∞, since its difference quotients are bounded and have weak-star convergent subsequences. So it lies locally in W¹,ᵖ for some p &gt; n, and Calderón proved that such functions are differentiable almost everywhere. His proof applies Morrey's inequality to u minus its linear approximation at a Lebesgue point of ∇u (our own). So the work sits in Morrey's inequality and Lebesgue differentiation, not in the usual proof by directional derivatives (our own).

**Wikipedia:** [Rademacher's theorem](https://en.wikipedia.org/wiki/Rademacher%27s_theorem). It says: “Calderón's theorem is a relatively direct corollary of the Lebesgue differentiation theorem and Sobolev embedding theorem. Rademacher's theorem is a special case, due to the fact that any Lipschitz function on Ω is an element of the space W¹,∞(Ω).”

**Sources:** none listed.

### Weak gradients ignore exceptional curves

**Remember:** A p-weak upper gradient is measurable g ≥ 0 giving \|f(x) − f(y)\| ≤ ∫\_γ g on rectifiable curves off a family where one nonnegative Lᵖ function integrates to ∞.

*Rules out counterexamples.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 28A75. arXiv math.FA, math.MG. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** An upper gradient of f is a nonnegative measurable g with \|f(x) − f(y)\| ≤ ∫\_γ g along every rectifiable curve γ from x to y. A p-weak upper gradient needs this bound only off a family of curves of p-modulus zero. Such a family is one along every curve of which some nonnegative Lᵖ function has infinite line integral.

**Problem.** For 1 ≤ p &lt; n, the indicator of the origin in ℝⁿ has zero as a p-weak upper gradient. Zero is not an upper gradient for that representative.

**How the definition helps.** For g = 0, only curves joining the origin to another point break the bound, as a straight segment shows, and these have p-modulus zero (our own). The weight 1/\|x\| on the unit ball, zero outside, is in Lᵖ for p &lt; n. Its line integral diverges along each such curve, because distance to the origin is at most the arclength traveled.

**Paper or page:** [Density of continuous functions in Sobolev spaces with applications to capacity](https://arxiv.org/abs/2303.00649v3). It says: “If g ∈ Lᵖ(X) is any p-weak upper gradient for f, then for any ε &gt; 0, there exists a lower semicontinuous”

**Sources:** none listed.

### Zero boundary values give Poincaré's inequality on domains bounded in one direction

**Remember:** W₀¹,ᵖ(Ω) is the closure of smooth compactly supported functions in W¹,ᵖ(Ω), normed by summing the Lᵖ norms of function and weak gradient.

*Rules out counterexamples.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 26D10. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** W₀¹,ᵖ(Ω) is the closure in W¹,ᵖ(Ω) of the smooth functions with compact support in Ω, here called test functions. W¹,ᵖ(Ω) holds the Lᵖ functions with weak gradient in Lᵖ, with the sum of the two Lᵖ norms as norm.

**Problem.** If Ω lies in a slab 0 &lt; x₁ &lt; L and 1 ≤ p &lt; ∞, then ‖u‖ₚ ≤ L‖∂₁u‖ₚ on W₀¹,ᵖ(Ω). On all of ℝⁿ no such inequality holds.

**How the definition helps.** For a test function, u(x) is the integral of ∂₁u along the x₁-line from the slab's edge (our own). Hölder's inequality and integration over the line give the bound, and the closure definition carries it to all of W₀¹,ᵖ (our own). On ℝⁿ, dilates u(x/λ) of one test function have ‖u‖ₚ/‖∇u‖ₚ growing like λ (our own).

**Wikipedia:** [Poincaré inequality](https://en.wikipedia.org/wiki/Poincar%C3%A9_inequality). It says: “Let p, so that 1 ≤ p &lt; ∞ and Ω a subset bounded at least in one direction.”

**Sources:** none listed.

### Zero boundary values make gradient norms complete

**Remember:** H₀¹(Ω) is the closure of smooth compactly supported functions on Ω under the Sobolev norm adding the L² norms of function and weak gradient.

*Rules out counterexamples.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** H₀¹(Ω) is the closure of the smooth functions with compact support in Ω. The closure is taken in the Sobolev norm, which adds the L² norms of a function and its weak gradient.

**Problem.** On a bounded open subset of Euclidean space, the square-integral norm of the weak gradient is a complete norm on H₀¹.

**How the definition helps.** On a bounded Ω the Poincaré inequality ‖F‖₂ ≤ C‖∇F‖₂ holds on H₀¹(Ω). So the gradient norm is equivalent to the full Sobolev norm on H₀¹, and that norm is complete (our own). Zero boundary values are needed: the constant one on a bounded interval lies in the full Sobolev space and has zero gradient (our own).

**Paper or page:** [The S-resolvent estimates for the Dirac operator on hyperbolic and spherical spaces](https://arxiv.org/abs/2504.12725v1). It says: “∥F∥₍L²₎ ≤ Cₚ(Ω)∥F∥ᴅ, F ∈ H₀¹(Ω).”

**Sources:** none listed.

### Zero boundary values make Rellich compactness hold on every bounded open set

**Remember:** H₀¹(Ω) is the closure of smooth compactly supported functions inside H¹(Ω), the space of L² functions on Ω with L² weak gradient.

*Rules out counterexamples.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 35J25. arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** H¹(Ω) holds the L² functions on Ω with weak gradient in L². H₀¹(Ω) is the closure in H¹(Ω) of the smooth functions with compact support in Ω.

**Problem.** For every bounded open Ω ⊂ ℝⁿ, the inclusion of H₀¹(Ω) into L²(Ω) is compact. For the full space H¹(Ω), the same statement fails on some bounded open sets.

**How the definition helps.** Extension by zero maps H₀¹(Ω) isometrically into H¹ of a large ball, whatever the boundary of Ω, and Rellich's theorem holds on the ball (our own). For H¹, let Ω be infinitely many disjoint balls Bₖ in one ball, and let fₖ be 1/√\|Bₖ\| on Bₖ and 0 elsewhere (our own). These have zero gradient, unit L² norm and are orthogonal, so no subsequence converges in L² (our own).

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “When Ω is bounded, the injection from H¹₀(Ω) to L²(Ω), is compact.”

**Sources:** none listed.

### Zero traces allow zero extension

**Remember:** H₀¹(Ω) is the closure of smooth compactly supported functions in H¹(Ω), the L² functions with weak first derivatives in L².

*Rules out counterexamples.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 35J25. arXiv math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** H¹(Ω) holds the L² functions whose first weak derivatives, defined by integration by parts against smooth compactly supported test functions, are also in L². The zero boundary space H₀¹(Ω) is the closure in H¹ of the smooth functions with compact support inside Ω.

**Problem.** Suppose the bounded domain has a boundary locally given by graphs of Lipschitz functions. Every H¹ function with zero trace, its boundary value in the Sobolev sense, extends by zero to an H¹ function on the whole space.

**How the definition helps.** Each smooth function with compact support in Ω extends by zero to a smooth function on ℝⁿ with the same norm (our own). So zero extensions of an approximating sequence form a Cauchy sequence in H¹(ℝⁿ), and its limit is the zero extension (our own). On a Lipschitz domain the trace theorem identifies H₀¹(Ω) with the functions of zero trace. Zero trace is needed: extending the constant one from an interval puts point masses at the endpoints into its derivative (our own).

**Wikipedia:** [Trace operator](https://en.wikipedia.org/wiki/Trace_operator). It says: “is the subspace of functions in W¹˒ᵖ(Ω) with trace zero.”

**Sources:** none listed.

### Rapid decay of all derivatives makes Schwartz space Fourier invariant

**Remember:** A Schwartz function on ℝⁿ is smooth with every derivative, including the function itself, bounded when multiplied by any polynomial.

*True by definition.* MSC 46F05 (Topological linear spaces of test functions, distributions and ultradistributions), 42B10. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Schwartz space holds the smooth functions on ℝⁿ for which every polynomial times every derivative, including the function itself, is bounded.

**Problem.** The Fourier transform maps the Schwartz space into itself.

**How the definition helps.** The Fourier transform exchanges differentiation and multiplication by a coordinate, up to constants, and the Schwartz condition treats the two alike. So each polynomial times a derivative of f̂ is a finite sum of transforms of derivatives of polynomial multiples of f (our own). These inputs are again Schwartz functions, hence integrable, so their transforms are bounded.

**Wikipedia:** [Schwartz space](https://en.wikipedia.org/wiki/Schwartz_space). It says: “This space has the important property that the Fourier transform is an automorphism on this space.”

**Sources:** none listed.

### Weak convergence of distributions makes differentiation pass to limits by definition

**Remember:** Distributions are continuous linear functionals on smooth bounded-support φ, converging pointwise on each φ with T′(φ) = −T(φ′).

*True by definition.* MSC 46F05 (Topological linear spaces of test functions, distributions and ultradistributions), 46F10. arXiv math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A distribution is a continuous linear functional on test functions, which are smooth functions that vanish outside a bounded set. Say Tₙ → T when Tₙ(φ) → T(φ) for each test function φ. Define the derivative by T′(φ) = −T(φ′).

**Problem.** If distributions Tₙ converge to T in this sense, then Tₙ′ converges to T′.

**How the definition helps.** In our own proof, each derivative acts on φ by −Tₙ(φ′). Since φ′ remains a fixed test function, these values converge to −T(φ′). Continuity of differentiation on test functions ensures T′ is itself a distribution.

**Paper or page:** [Distributional Derivative on Distributions is Continuous Operator](https://proofwiki.org/wiki/Distributional_Derivative_on_Distributions_is_Continuous_Operator). It says: “The distributional derivative on Schwartz distributions is a continuous operator.”

**Sources:** none listed.

### Defining convolution by tensor product and addition makes distribution convolution commutative

**Remember:** When u or v has compact support on ℝⁿ, u ∗ v sends φ to (u ⊗ v)(χ(x, y)φ(x + y)) for a smooth cutoff χ, with (u ⊗ v)(f(x)g(y)) = u(f)v(g).

*True by definition. Confidence: medium.* MSC 46F10 (Operations with distributions and generalized functions). arXiv math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let u and v be distributions on ℝⁿ, at least one with compact support. Their tensor product u ⊗ v is the distribution on ℝⁿ × ℝⁿ that sends f(x)g(y) to u(f)v(g). Their convolution u ∗ v sends each test function φ to (u ⊗ v)(χ(x, y)φ(x + y)), with a suitable smooth cutoff χ.

**Problem.** Let u and v be distributions on ℝⁿ, and let at least one of them have compact support. Then u ∗ v = v ∗ u.

**How the definition helps.** Swapping x and y fixes φ(x + y) and turns u ⊗ v into v ⊗ u, by the Fubini theorem for distributions (our own). The cutoff χ has compact support and equals one near the pairs in supp u × supp v whose sum lies in supp φ. So it does not change the value.

**nLab:** [convolution product of distributions](https://ncatlab.org/nlab/show/convolution+product+of+distributions). It says: “is the unique distribution such that for f ∈ C<sup>∞</sup>(ℝⁿ) a smooth function, it satisfies (u₁ ⋆ u₂) ⋆ f = u₁ ⋆ (u₂ ⋆ f)”

**Sources:** none listed.

### Defining distributional derivatives by duality makes mixed partial derivatives always commute

**Remember:** A distribution is a continuous linear functional on smooth bounded-support test functions φ, with partial derivative (∂ᵢT)(φ) = −T(∂ᵢφ).

*True by definition.* MSC 46F10 (Operations with distributions and generalized functions). arXiv math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A distribution is a continuous linear functional on test functions, smooth functions that vanish outside a bounded set. Its partial derivative moves the derivative onto the test function: (∂ᵢT)(φ) = −T(∂ᵢφ).

**Problem.** For every distribution T on ℝᵈ and all indices i and j, ∂ᵢ∂ⱼT = ∂ⱼ∂ᵢT.

**How the definition helps.** Both sides send φ to T(∂ᵢ∂ⱼφ), because the two minus signs cancel and mixed partials of the smooth φ commute by Schwarz's theorem (our own). Classical mixed partial derivatives can differ unless they are continuous (our own).

**Paper or page:** [Distributional Partial Derivatives Commute](https://proofwiki.org/wiki/Distributional_Partial_Derivatives_Commute). It says: “Then in the distributional sense: ∂²T/∂xᵢ∂xⱼ = ∂²T/∂xⱼ∂xᵢ”

**Sources:** none listed.

### Distributions can be differentiated by definition

**Remember:** A distribution is a continuous linear functional T on smooth compactly supported φ, and its derivative is T′(φ) = −T(φ′).

*True by definition.* MSC 46F10 (Operations with distributions and generalized functions), 46F05. arXiv math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A distribution is a continuous linear functional T on test functions, smooth functions with compact support. Its derivative is T′(φ) = −T(φ′), which is again a distribution because φ ↦ φ′ is continuous on test functions.

**Problem.** Every distribution has derivatives of every order, obeying the usual linear differentiation rules and the product rule with smooth factors. These derivatives also exist for every locally integrable function.

**How the definition helps.** Since T′ is again a distribution, differentiation can be repeated to every order. The linear rules and the product rule with smooth factors follow from the same identities for test functions (our own). A locally integrable f gives the distribution φ ↦ ∫fφ, and integration by parts shows this matches ordinary differentiation for smooth f.

**Wikipedia:** [Distribution (mathematical analysis)](https://en.wikipedia.org/wiki/Distribution_%28mathematical_analysis%29). It says: “It turns out that this is the proper definition; it extends the ordinary definition of derivative, every distribution becomes infinitely differentiable and the usual properties of derivatives hold.”

**Sources:** none listed.

### The principal value makes 1/x a distribution that solves x·F = 1

**Remember:** The principal value PV(1/x) sends each smooth compactly supported φ on ℝ to lim<sub>ε→0</sub> ∫<sub>\|x\|&gt;ε</sub> φ(x)/x dx.

*Makes the theorem clean to state or prove.* MSC 46F10 (Operations with distributions and generalized functions), 26A42. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The principal value PV(1/x) sends a test function φ to the limit of ∫ φ(x)/x over \|x\| &gt; ε as ε → 0. A test function is a smooth function on ℝ with compact support.

**Problem.** The principal value PV(1/x) is a distribution with x·PV(1/x) = 1. The distributions F on ℝ with x·F = 1 are exactly PV(1/x) + cδ for constants c, where δ is the Dirac delta.

**How the definition helps.** The removed gap (−ε, ε) is symmetric, so φ(0)/x integrates to zero over ε &lt; \|x\| &lt; 1, leaving the bounded quotient (φ(x) − φ(0))/x. The bound \|φ(x) − φ(0)\| ≤ \|x\| sup\|φ′\| makes the limit exist and depend continuously on φ, and x·PV(1/x) sends φ to ∫φ (our own). If xF = 0, then F kills each test function vanishing at 0, because such a function is x times a test function. So F = cδ, and two solutions of x·F = 1 differ by such an F.

**nLab:** [Cauchy principal value](https://ncatlab.org/nlab/show/Cauchy+principal+value). It says: “When the Cauchy principal value exists but the full integral does not (hence when the full integral "diverges") one may think of the Cauchy principal value as "exracting a finite value from a diverging quantity".”

**Sources:** none listed.

### The test-function definition makes distribution convolution associative

**Remember:** For compactly supported v, u ⋆ v satisfies (u ⋆ v) ⋆ f = u ⋆ (v ⋆ f) for all smooth compactly supported f, with (u ⋆ f)(x) = u(y ↦ f(x − y)).

*True by definition.* MSC 46F10 (Operations with distributions and generalized functions). arXiv math.FA, math.AP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a distribution u and a test function f, u ⋆ f is the smooth function x ↦ u(y ↦ f(x − y)). For compactly supported v, u ⋆ v is the distribution with (u ⋆ v) ⋆ f = u ⋆ (v ⋆ f) for every smooth compactly supported f.

**Problem.** Let u, v and w be distributions on ℝⁿ with v and w of compact support. Then (u ⋆ v) ⋆ w = u ⋆ (v ⋆ w).

**How the definition helps.** In our own proof, convolving either parenthesization with f gives u ⋆ (v ⋆ (w ⋆ f)). Compact support ensures w ⋆ f remains a test function and v ⋆ w remains compactly supported. Evaluating at zero with reflected test functions recovers the distribution, so the parenthesizations agree.

**nLab:** [convolution product of distributions](https://ncatlab.org/nlab/show/convolution+product+of+distributions). It says: “is the unique distribution such that for f ∈ C∞(ℝⁿ) a smooth function, it satisfies (u₁ ⋆ u₂) ⋆ f = u₁ ⋆ (u₂ ⋆ f)”

**Sources:** none listed.

### Duality defines the Fourier transform of tempered distributions

**Remember:** A tempered distribution u is a continuous linear functional on the Schwartz space of smooth rapidly decaying functions, with Fourier transform û(f) = u(f̂).

*True by definition.* MSC 46F12 (Integral transforms in distribution spaces), 46F05, 42A38. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A tempered distribution is a continuous linear functional on the Schwartz space, the smooth functions that, with all their derivatives, decay faster than any power. Its Fourier transform û is defined by û(f) = u(f̂), which makes sense because the Fourier transform maps the Schwartz space to itself.

**Problem.** On a tempered distribution given by a Schwartz function f, this Fourier transform gives the distribution of f̂. Fourier inversion holds for every tempered distribution.

**How the definition helps.** The definition copies the identity ∫ f̂ g = ∫ f ĝ for Schwartz functions. So on the distribution of a Schwartz function it gives the distribution of its transform, and inversion moves onto the test function. The real work is in the Schwartz case (our own).

**nLab:** [Fourier transform](https://ncatlab.org/nlab/show/Fourier+transform). It says: “Property \[…\] of the ordinary Fourier transform on functions with rapidly decreasing partial derivatives motivates and justifies the fullowing generalization”

**Sources:**

- [Lars Hörmander, The Analysis of Linear Partial Differential Operators I, Springer (1983; 2nd ed. 1990), chapter 7](https://doi.org/10.1007/978-3-642-61497-2)

### Fourier duality preserves homogeneity and changes degree m to −n−m

**Remember:** A tempered distribution S on ℝⁿ is homogeneous of degree m if S(φₜ) = tᵐS(φ) for Schwartz φ, t &gt; 0, and φₜ(x) = t⁻ⁿφ(x/t), with Ŝ(φ) = S(φ̂).

*True by definition. Confidence: medium.* MSC 46F12 (Integral transforms in distribution spaces), 46F10. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On ℝⁿ let φₜ(x) = t⁻ⁿφ(x/t), the dilation of a Schwartz function φ that keeps its integral. A tempered distribution S is homogeneous of degree m if S(φₜ) = tᵐS(φ) for all φ and t &gt; 0. Its Fourier transform is Ŝ(φ) = S(φ̂).

**Problem.** If a tempered distribution S on ℝⁿ is homogeneous of degree m, then Ŝ is homogeneous of degree −n − m.

**How the definition helps.** In our own computation, the Fourier transform of φₜ equals t⁻ⁿ times the normalized dilation of φ̂ at scale 1/t. Applying S contributes another factor t⁻ᵐ by homogeneity. Thus Ŝ(φₜ) = t⁻ⁿ⁻ᵐŜ(φ), the defining identity at the claimed degree.

**Wikipedia:** [Homogeneous distribution](https://en.wikipedia.org/wiki/Homogeneous_distribution). It says: “The additional factor of t⁻ⁿ is needed to reproduce the usual notion of homogeneity for locally integrable functions, and comes about from the Jacobian change of variables.”

**Sources:** none listed.

### Fourier duality sends the constant one to the Dirac delta

**Remember:** A tempered distribution T is a continuous linear functional on smooth rapidly decreasing φ, with T̂(φ) = T(φ̂) where φ̂(ξ) = ∫φ(x) exp(−2πix·ξ) dx.

*True by definition.* MSC 46F12 (Integral transforms in distribution spaces), 42B10. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A tempered distribution T is a continuous linear functional on the Schwartz space of smooth, rapidly decreasing functions. Its Fourier transform is T̂(φ) = T(φ̂), where φ̂(ξ) = ∫φ(x) exp(−2πix·ξ) dx.

**Problem.** The Fourier transform of the constant function 1 is the Dirac delta δ, which acts by δ(φ) = φ(0).

**How the definition helps.** The constant 1 acts on test functions by integration, so its transform sends φ to ∫φ̂. Fourier inversion at zero says ∫φ̂ = φ(0), so the transform of 1 is δ (our own). The work is in proving inversion for Schwartz functions and that their transforms are again Schwartz functions.

**nLab:** [Fourier transform](https://ncatlab.org/nlab/show/Fourier+transform). It says: “û(f) ≔ u(f̂)”

**Paper or page:** [Fourier Transform of 1](https://proofwiki.org/wiki/Fourier_Transform_of_1). It says: “Let: f(x) = 1 Then: f̂(s) = δ(s) where f̂(s) is the Fourier transform of f(x).”

**Sources:** none listed.

### Fourier duality turns distribution derivatives into frequency multiplication

**Remember:** A tempered distribution u is a continuous linear functional on Schwartz φ, with (∂ⱼu)(φ) = −u(∂ⱼφ) and û(φ) = u(φ̂) using kernel exp(−2πix·ξ).

*True by definition.* MSC 46F12 (Integral transforms in distribution spaces), 42B10. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A tempered distribution u is a continuous linear functional on the Schwartz space of smooth, rapidly decreasing functions. Define (∂ⱼu)(φ) = −u(∂ⱼφ) and û(φ) = u(φ̂), with the Fourier integral with kernel exp(−2πix·ξ) on test functions.

**Problem.** For every tempered distribution u on ℝⁿ, the Fourier transform of ∂ⱼu is 2πiξⱼû.

**How the definition helps.** In our own proof, testing the transformed derivative on φ gives −u(∂ⱼφ̂). Differentiating the Schwartz Fourier integral gives ∂ⱼφ̂ as the transform of −2πixⱼφ. The result is û(2πixⱼφ), exactly the action of 2πiξⱼû.

**Wikipedia:** [Fourier transform](https://en.wikipedia.org/wiki/Fourier_transform). It says: “Distributions can be differentiated and the above-mentioned compatibility of the Fourier transform with differentiation and convolution remains true for tempered distributions.”

**Sources:** none listed.

### Differentiability as linear approximation excludes discontinuous functions with all directional derivatives

**Remember:** A map f between normed spaces is Fréchet differentiable at x if some bounded linear A gives f(x + h) = f(x) + Ah + r(h) with ‖r(h)‖/‖h‖ → 0 as h → 0.

*Rules out counterexamples.* MSC 46G05 (Derivatives of functions in infinite-dimensional spaces), 26B05. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A map f between normed spaces is Fréchet differentiable at x if some bounded linear map A satisfies f(x + h) = f(x) + Ah + r(h). Here the remainder must satisfy ‖r(h)‖/‖h‖ → 0 as h → 0, uniformly over all directions of h.

**Problem.** A map that is Fréchet differentiable at x is continuous at x. A composition of Fréchet differentiable maps is Fréchet differentiable, and its derivative is the composition of the derivatives.

**How the definition helps.** The increment Ah + r(h) tends to zero, which gives continuity, and substituting one expansion into the other gives the chain rule (our own). Directional derivatives alone are not enough: x³y/(x⁶ + y²), set to zero at the origin, has derivative zero along every line there. It equals ½ along (t, t³) for t ≠ 0, so it is not continuous.

**Wikipedia:** [Fréchet derivative](https://en.wikipedia.org/wiki/Fr%C3%A9chet_derivative). It says: “This is analogous to the fact that the existence of all directional derivatives at a point does not guarantee total differentiability (or even continuity) at that point.”

**Sources:**

- [Maurice Fréchet, La notion de différentielle dans l'analyse générale, Annales scientifiques de l'École normale supérieure 42 (1925)](https://doi.org/10.24033/asens.766)

### Strong measurability lets integrable norms give vector integrals

**Remember:** A Banach-space-valued function is strongly measurable if it is an almost-everywhere limit of finitely-valued measurable simple functions.

*Rules out counterexamples.* MSC 46G10 (Vector-valued measures and integration), 46E40. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function from a measure space into a Banach space is strongly measurable if it is an almost-everywhere limit of finitely-valued measurable functions. These simple functions are what the Bochner integral is built from. Weak measurability only tests the scalar functions φ ∘ f for bounded linear functionals φ.

**Problem.** A strongly measurable Banach-space-valued function with integrable norm has a Bochner integral. This is the norm limit of integrals of simple functions that approximate it in integrated norm.

**How the definition helps.** Strong measurability gives simple sₙ → f with ‖sₙ‖ ≤ 2‖f‖, and integrable norm then gives ∫‖f − sₙ‖ → 0 by dominated convergence (our own). Weak measurability is not enough (our own): t ↦ eₜ from \[0,1\] into ℓ²(\[0,1\]) is weakly measurable with norm one, as functionals see countably many coordinates. Each simple function also uses only countably many coordinates, so it stays at distance at least one from almost every eₜ, and there is no Bochner integral.

**Wikipedia:** [Bochner integral](https://en.wikipedia.org/wiki/Bochner_integral). It says: “a Bochner-measurable function f : X → B is Bochner integrable if and only if ∫₍X₎ ∥f∥ʙ dμ &lt; ∞.”

**Sources:** none listed.

### The weak Pettis definition lets bounded operators commute with the integral

**Remember:** A Banach-space-valued f is Pettis integrable when every continuous linear φ integrates φ ∘ f and each measurable A has e<sub>A</sub> with φ(e<sub>A</sub>) = ∫<sub>A</sub> φ(f) dμ.

*True by definition.* MSC 46G10 (Vector-valued measures and integration), 28B05. arXiv math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Banach-space-valued f is Pettis integrable if φ ∘ f is integrable for every continuous linear functional φ, with each integral given by one vector. That is, each measurable set A has a vector e<sub>A</sub> with φ(e<sub>A</sub>) = ∫<sub>A</sub> φ(f(x)) dμ(x) for every φ. So the integral is defined only through what continuous functionals see.

**Problem.** Let T be a continuous linear operator between Banach spaces and f be Pettis integrable. Then T ∘ f is Pettis integrable, and its integral is T applied to the integral of f.

**How the definition helps.** In our own proof, each target functional ψ pulls back to the continuous source functional ψ ∘ T. Thus ψ ∘ T ∘ f is integrable. For every measurable A, the defining identity gives ψ(T(e<sub>A</sub>)) = ∫<sub>A</sub> ψ(T(f(x))) dμ(x), so T(e<sub>A</sub>) represents the integral.

**Wikipedia:** [Pettis integral](https://en.wikipedia.org/wiki/Pettis_integral). It says: “⟨φ, e<sub>A</sub>⟩ = ∫<sub>A</sub> ⟨φ, f(x)⟩ dμ(x) for all φ ∈ V′.”

**Sources:** none listed.

### Complex scalars make ℂ the only Banach division algebra

**Remember:** A complex Banach division algebra is a nonzero associative unital complex algebra with a complete submultiplicative norm where every nonzero element is invertible.

*Rules out counterexamples. Confidence: medium.* MSC 46H05 (General theory of topological algebras), 46H20. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A complex Banach division algebra is a nonzero associative unital complex algebra with a complete submultiplicative norm in which every nonzero element has an inverse.

**Problem.** Every complex Banach division algebra is isomorphic to ℂ.

**How the definition helps.** The complex spectrum is never empty, so each element a has a scalar λ with a − λ1 not invertible. The division property forces a − λ1 = 0, so a = λ1. Real scalars do not suffice: the real quaternions form a real Banach division algebra with nonscalar elements (our own).

**Wikipedia:** [Gelfand–Mazur theorem](https://en.wikipedia.org/wiki/Gelfand%E2%80%93Mazur_theorem), [Gelfand representation](https://en.wikipedia.org/wiki/Gelfand_representation). It says: “the only complex Banach algebra that is a division algebra is the complex numbers ℂ.”

**Sources:** none listed.

### Defining the spectrum by characters makes polynomial spectral mapping immediate

**Remember:** In a commutative unital complex Banach algebra, the spectrum of a is {φ(a)} over all characters, the nonzero multiplicative linear functionals to ℂ.

*True by definition. Confidence: medium.* MSC 46H05 (General theory of topological algebras), 47A10. arXiv math.FA, math.SP. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** In a commutative unital complex Banach algebra, a character is a nonzero multiplicative linear functional to ℂ. Define the spectrum of a as the set of values φ(a) over all characters φ, so the spectrum is read one character at a time.

**Problem.** Let a be an element of a commutative unital complex Banach algebra, and let p be a polynomial. Then the spectrum of p(a) is the set of values p(λ) for λ in the spectrum of a.

**How the definition helps.** Each character satisfies φ(p(a)) = p(φ(a)), so the claim takes one line. The work moves to the theorem that this equals the usual spectrum, the λ with a − λ1 not invertible, which rests on Gelfand–Mazur. ProofWiki states that agreement; the comparison is our own.

**Paper or page:** [Spectrum of Element of Unital Commutative Banach Algebra](https://proofwiki.org/wiki/Spectrum_of_Element_of_Unital_Commutative_Banach_Algebra). It says: “σₐ(x) = {φ(x) : φ ∈ Φₐ}”

**Sources:** none listed.

### Because \|−1\| ≤ 1, the integers with the usual absolute value are the initial seminormed ring

**Remember:** A seminormed ring is a commutative unital ring with \|·\| ≥ 0 obeying \|0\| = 0, \|−1\| ≤ 1, \|xy\| ≤ \|x\|\|y\|, \|x+y\| ≤ \|x\|+\|y\|, and maps \|f(x)\| ≤ \|x\|.

*True by definition.* MSC 46J05 (General theory of commutative topological algebras), 13A18. arXiv math.AG, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A seminormed ring is a commutative ring R with a unit and a map \|·\|<sub>R</sub> from R to the real numbers ≥ 0 such that \|0\|<sub>R</sub> = 0, \|−1\|<sub>R</sub> ≤ 1, \|xy\|<sub>R</sub> ≤ \|x\|<sub>R</sub> \|y\|<sub>R</sub> and \|x + y\|<sub>R</sub> ≤ \|x\|<sub>R</sub> + \|y\|<sub>R</sub> for all x and y. A map of seminormed rings is a ring map f : R → S that does not increase the seminorm: \|f(x)\|<sub>S</sub> ≤ \|x\|<sub>R</sub> for all x.

**Problem.** The category of seminormed rings has all colimits. Its initial object is the ring ℤ of integers with the usual absolute value. The pushout of B ← A → C is the tensor product B ⊗<sub>A</sub> C with the projective seminorm: the infimum of ∑\|b<sub>i</sub>\|<sub>B</sub> \|c<sub>i</sub>\|<sub>C</sub> over all ways to write an element as ∑ b<sub>i</sub> ⊗ c<sub>i</sub>.

**How the definition helps.** The rule \|−1\|<sub>R</sub> ≤ 1 gives \|1\|<sub>R</sub> = \|(−1)<sup>2</sup>\|<sub>R</sub> ≤ 1, and the triangle inequality then gives \|n·1\|<sub>R</sub> ≤ \|n\| for every integer n. So the one ring map ℤ → R does not increase the seminorm, and ℤ is initial. The weaker rule \|1\|<sub>R</sub> ≤ 1 would not do this. On ℤ, the map that sends n to \|n\| for n ≥ 0 and to 2\|n\| for n &lt; 0 obeys the weaker rule, and the identity map from ℤ with the usual absolute value doubles the size of −1 (our own example). The rest of the work is in the other colimits. A filtered colimit takes the infimum of the seminorms along the diagram, and a pushout takes the projective seminorm. The paper says that it is easy to check that these give colimits.

**Paper or page:** [Berkovich Motives, Proposition 2.4](https://arxiv.org/abs/2412.03382). It says: “The initial object is given by ℤ with its standard norm \|n\|<sub>ℤ</sub> = ±n.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [V. G. Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields, Mathematical Surveys and Monographs 33, American Mathematical Society, 1990](https://doi.org/10.1090/surv/033)

### Defined by the Gelfand transform, a uniform Banach ring has a power-multiplicative norm and no nonzero nilpotent

**Remember:** A Banach ring R is uniform when \|x\|<sub>R</sub> = sup ‖x‖<sub>s</sub> over all multiplicative seminorms s ≤ \|·\|<sub>R</sub> in its Berkovich spectrum ℳ(R).

*True by definition.* MSC 46J05 (General theory of commutative topological algebras), 14G22, 13J10. arXiv math.AG, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Banach ring R is uniform if its norm is the supremum of the sizes at the points of its Berkovich spectrum: \|x\|<sub>R</sub> = sup ‖x‖<sub>s</sub> over all s in ℳ(R), for every x. The points s are the multiplicative seminorms on R that are bounded by \|·\|<sub>R</sub>. In other words, the Gelfand transform, which sends x to its images in all the residue fields K(s), keeps the norm.

**Problem.** In a uniform Banach ring R, the norm is power-multiplicative: \|x<sup>n</sup>\|<sub>R</sub> = \|x\|<sub>R</sub><sup>n</sup> for all x in R and all n ≥ 1. So R has no nilpotent element other than 0. Conversely, every Banach ring with a power-multiplicative norm is uniform.

**How the definition helps.** A supremum of multiplicative seminorms is power-multiplicative. So a uniform ring is power-multiplicative by the definition. If x<sup>n</sup> = 0, then \|x\|<sub>R</sub><sup>n</sup> = \|x<sup>n</sup>\|<sub>R</sub> = 0, so x = 0 (our own consequence). The other natural definition asks only for a power-multiplicative norm, and the work moves into the proof that the two definitions agree. For x with \|x\|<sub>R</sub> ≠ 0, one needs a point s with ‖x‖<sub>s</sub> = \|x\|<sub>R</sub>. The paper adjoins an inverse of x with \|x<sup>−1</sup>\| ≤ \|x\|<sub>R</sub><sup>−1</sup>. Because the norm is power-multiplicative, 1 still has norm 1 in the new ring. So the new ring has a point by Theorem 2.14, and at this point ‖x‖<sub>s</sub> = \|x\|<sub>R</sub>.

**Paper or page:** [Berkovich Motives, Proposition 2.21](https://arxiv.org/abs/2412.03382). It says: “The following conditions are equivalent. (i) The Banach ring R is uniform. (ii) The map x ↦ \|x\|<sub>R</sub> is power-multiplicative, i.e. \|x<sup>n</sup>\|<sub>R</sub> = \|x\|<sub>R</sub><sup>n</sup> for all n ≥ 1.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### Idempotent elements of a Banach ring match the open and closed subsets of its Berkovich spectrum

**Remember:** An idempotent e<sup>2</sup> = e of a Banach ring R has vanishing locus {s ∈ ℳ(R) : ‖e‖<sub>s</sub> = 0} among multiplicative seminorms bounded by \|·\|<sub>R</sub>.

*Makes the theorem clean to state or prove.* MSC 46J05 (General theory of commutative topological algebras), 14G22, 16U40. arXiv math.AG, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An idempotent element of a ring R is an element e with e<sup>2</sup> = e. For a Banach ring R, the vanishing locus of e is the set of points s of the Berkovich spectrum ℳ(R) with ‖e‖<sub>s</sub> = 0. Here ℳ(R) is the compact Hausdorff space of the multiplicative seminorms ‖·‖<sub>s</sub> on R that are bounded by the norm of R.

**Problem.** Let R be a Banach ring. The map that sends an idempotent element to its vanishing locus is a bijection from the idempotent elements of R to the subsets of ℳ(R) that are both open and closed. So for R ≠ 0, the space ℳ(R) is connected exactly when 0 and 1 are the only idempotent elements.

**How the definition helps.** At each point s, the equation e<sup>2</sup> = e gives ‖e‖<sub>s</sub> = 0 or 1, and ‖e‖<sub>s</sub> is continuous in s. So the vanishing locus is open and closed (our own step). Let e and e′ have the same vanishing locus. Then d = (e − e′)<sup>2</sup> is an idempotent element that vanishes at every point. So 1 − d is invertible by Corollary 2.15, which gives d = 0 and then e = e′ (our own details). The work is the other direction: each open and closed subset must come from an element of R. The paper glues idempotent elements over the sets {\|f\| ≤ r} and {\|f\| ≥ r}. The statement on connected spectra is our own consequence.

**Paper or page:** [Berkovich Motives, Theorem 2.18](https://arxiv.org/abs/2412.03382). It says: “idempotent elements in R are in bijection with open and closed subsets of ℳ(R), via the map sending an idempotent e ∈ R to the vanishing locus of e.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [K. S. Kedlaya and R. Liu, Relative p-adic Hodge theory: Foundations, Astérisque 371 (2015)](https://doi.org/10.24033/ast.957)

### The supremum over the Berkovich spectrum equals the limit of \|x<sup>n</sup>\|<sup>1/n</sup>

**Remember:** The spectral norm of x in a Banach ring R is sup ‖x‖<sub>s</sub> over all multiplicative seminorms s in ℳ(R) bounded by \|·\|<sub>R</sub>.

*Makes the theorem clean to state or prove.* MSC 46J05 (General theory of commutative topological algebras), 46H05, 14G22. arXiv math.FA, math.AG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The spectral norm of an element x of a Banach ring R is the supremum of ‖x‖<sub>s</sub> over all points s of the Berkovich spectrum ℳ(R). The points s are the multiplicative seminorms ‖·‖<sub>s</sub> on R that are bounded by the norm \|·\|<sub>R</sub>. So the spectral norm of x is the largest size that x has at a point.

**Problem.** For every element x of a Banach ring R, the spectral norm of x equals the limit of \|x<sup>n</sup>\|<sub>R</sub><sup>1/n</sup> as n → ∞. This limit is a power-multiplicative seminorm on R, and it is at most \|x\|<sub>R</sub>.

**How the definition helps.** A general Banach ring has no spectrum of an element in ℂ, so the classical spectral radius formula cannot be stated for it. The supremum over the Berkovich spectrum gives the largest size of x at a point, and with it the formula can be stated for every Banach ring (our own framing). Each point s is multiplicative and bounded, so ‖x‖<sub>s</sub> = ‖x<sup>n</sup>‖<sub>s</sub><sup>1/n</sup> ≤ \|x<sup>n</sup>\|<sub>R</sub><sup>1/n</sup> for every n. This gives one inequality (our own step). For the other inequality, complete R for the limit seminorm. The new ring has a power-multiplicative norm, so by Proposition 2.21 its norm is the supremum over its own points, and these are points of ℳ(R) (our own reading of the paper's 'it follows'). The work is in Proposition 2.21. Its proof adjoins an inverse of x and uses that a nonzero Banach ring has a point (Theorem 2.14). For a complex Banach algebra the statement is Gelfand's formula for the spectral radius.

**Wikipedia:** [Berkovich space](https://en.wikipedia.org/wiki/Berkovich_space). It says: “The spectral radius of f, ρ(f) = lim<sub>n→∞</sub> ‖f<sup>n</sup>‖<sup>1/n</sup> is equal to sup<sub>x∈ℳ(A)</sub> \|f\|<sub>x</sub>.”

**Paper or page:** [Berkovich Motives, Proposition 2.21](https://arxiv.org/abs/2412.03382). It says: “In general, the map x ↦ lim<sub>n→∞</sub> \|x<sup>n</sup>\|<sub>R</sub><sup>1/n</sup> defines a power-multiplicative norm bounded by the given norm. It follows that it is equal to the spectral norm.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [V. G. Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields, Mathematical Surveys and Monographs 33, American Mathematical Society, 1990](https://doi.org/10.1090/surv/033)

### An element of a Banach ring is a unit exactly when it is nonzero in every residue field

**Remember:** At a bounded multiplicative seminorm s ∈ ℳ(R) of a Banach ring R, completing R for ‖·‖<sub>s</sub>, taking fractions, and completing gives the residue field K(s).

*Makes the theorem clean to state or prove.* MSC 46J20 (Ideals, maximal ideals, boundaries), 14G22, 43A50. arXiv math.FA, math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let s be a point of the Berkovich spectrum ℳ(R) of a Banach ring R. So s is a multiplicative seminorm ‖·‖<sub>s</sub> on R that is bounded by the norm of R. Complete R for ‖·‖<sub>s</sub>, take the fraction field, and complete again. The result K(s) is the residue field at s. It is a Banach field, which is a complete field with a multiplicative norm, and ‖f‖<sub>s</sub> is the norm of the image of f under the map R → K(s).

**Problem.** An element f of a Banach ring R is invertible exactly when ‖f‖<sub>s</sub> &gt; 0 at every point s of ℳ(R). In other words, the image of f in every residue field K(s) is not zero. For the ring of absolutely convergent Fourier series this gives Wiener's theorem: if f is never zero, then 1/f also has an absolutely convergent Fourier series.

**How the definition helps.** The residue fields let the theorem read like the one for schemes: f is a unit exactly when its value in each residue field is not zero (our own comparison). An invertible f has ‖f‖<sub>s</sub> ‖f<sup>−1</sup>‖<sub>s</sub> = 1, so ‖f‖<sub>s</sub> &gt; 0 (our own line). Let f be not invertible. Maximal ideals of a Banach ring are closed, so the closure of the ideal (f) is a proper ideal. The quotient S is a nonzero Banach ring in which f is 0. A point of ℳ(S) gives a point of ℳ(R) where f is 0. So the work is in one statement: the Berkovich spectrum of a nonzero Banach ring is not empty (Theorem 2.14). Wiener's theorem also needs that each point of the spectrum of that ring sends f to \|f(z)\| for a point z of the circle (our own remark).

**Wikipedia:** [Wiener algebra](https://en.wikipedia.org/wiki/Wiener_algebra). It says: “if f has absolutely convergent Fourier series and is never zero, then its reciprocal 1/f also has an absolutely convergent Fourier series”

**Paper or page:** [Berkovich Motives, Corollary 2.15](https://arxiv.org/abs/2412.03382). It says: “Then f is invertible if and only if ‖f‖ : ℳ(R) → ℝ<sub>≥0</sub> is everywhere strictly positive.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [N. Wiener, Tauberian theorems, Ann. of Math. 33 (1932)](https://doi.org/10.2307/1968102)

### Completeness makes elements near 1 units, so maximal ideals of a Banach ring are closed

**Remember:** A Banach ring is a commutative unital ring with \|·\| ≥ 0 obeying \|0\| = 0, \|−1\| ≤ 1, \|xy\| ≤ \|x\|\|y\|, \|x+y\| ≤ \|x\|+\|y\|, and unique Cauchy limits.

*Rules out counterexamples.* MSC 46J20 (Ideals, maximal ideals, boundaries), 13J10. arXiv math.FA, math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Banach ring is a seminormed ring that is complete: every Cauchy sequence has exactly one limit. A seminormed ring is a commutative ring with a unit and a map \|·\|<sub>R</sub> to the real numbers ≥ 0 with \|0\|<sub>R</sub> = 0, \|−1\|<sub>R</sub> ≤ 1, \|xy\|<sub>R</sub> ≤ \|x\|<sub>R</sub> \|y\|<sub>R</sub> and \|x + y\|<sub>R</sub> ≤ \|x\|<sub>R</sub> + \|y\|<sub>R</sub>. Because limits are unique, \|x\|<sub>R</sub> = 0 holds only for x = 0.

**Problem.** In a Banach ring R, every element x with \|1 − x\|<sub>R</sub> &lt; 1 is a unit. So every maximal ideal of R is a closed subset of R.

**How the definition helps.** Completeness is what makes the theorem true. Put y = 1 − x, so \|y\|<sub>R</sub> &lt; 1. Then \|y<sup>n</sup>\|<sub>R</sub> ≤ \|y\|<sub>R</sub><sup>n</sup>, so the partial sums of 1 + y + y<sup>2</sup> + … form a Cauchy sequence, and their limit is an inverse of 1 − y = x. Now let m be a maximal ideal. Its closure is an ideal that contains m, so the closure is m or R. If it is R, it contains 1, so some x in m has \|1 − x\|R &lt; 1. This x is a unit, which is impossible. Without completeness the theorem fails. In ℂ\[T\] with the norm sup{\|z\| ≤ 1} \|f(z)\|, the maximal ideal (T − 2) is dense, because T − 2 has an inverse in the completion (our own example). The paper uses closed maximal ideals to reduce to a field in its proof that the Berkovich spectrum is not empty (Theorem 2.14). That proof carries the real work.

**Paper or page:** [Berkovich Motives, proof of Theorem 2.14](https://arxiv.org/abs/2412.03382). It says: “Note that any maximal ideal m of R is already closed.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [V. G. Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields, Mathematical Surveys and Monographs 33, American Mathematical Society, 1990](https://doi.org/10.1090/surv/033)

### Adding a unit makes non-unital C\*-algebras behave like compactified spaces

**Remember:** The unitization A⁺ = A ⊕ ℂ uses (a, z)(b, w) = (ab + wa + zb, zw), and K₀(A) is the kernel of K₀(A⁺) → ℤ induced by (a, z) ↦ z.

*Makes the theorem clean to state or prove.* MSC 46L05 (General theory of C<sup>\*-algebras</sup>), 46L80. arXiv math.OA, math.KT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The unitization A⁺ of a C\*-algebra A is A ⊕ ℂ with product (a, z)(b, w) = (ab + wa + zb, zw). For unital B, K₀(B) is the group of formal differences of finitely generated projective B-modules. Define K₀(A) as the kernel of the map K₀(A⁺) → ℤ induced by the scalar projection (a, z) ↦ z.

**Problem.** For a locally compact Hausdorff space X, let C₀(X) be the continuous complex functions vanishing at infinity. Then K₀(C₀(X)) is the degree-zero complex K-theory of X with compact support.

**How the definition helps.** For A = C₀(X), the unitization is C(X⁺), with X⁺ the one-point compactification, and the scalar projection is evaluation at the added point (our own). By Swan's theorem, vector bundles over the compact X⁺ match finitely generated projective modules over C(X⁺), so the kernel is the reduced K-theory of X⁺ (our own). That is the compactly supported K-theory of X by definition.

**nLab:** [unitization of a C-star-algebra](https://ncatlab.org/nlab/show/unitization+of+a+C-star-algebra). It says: “The generalization of the process of one-point compactification of possibly non-compact topological spaces from topology to non-commutative topology is the process of adding units to possibly non-unital C\*-algebras”

**Sources:** none listed.

### Characters must be nonzero, so the Gelfand spectrum is locally compact

**Remember:** The Gelfand spectrum of a commutative C\*-algebra is its nonzero \*-homomorphisms to ℂ under pointwise convergence.

*True by definition.* MSC 46L05 (General theory of C<sup>\*-algebras</sup>), 46J25. arXiv math.OA, math.FA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The spectrum of a commutative C\*-algebra A is the set of nonzero \*-homomorphisms from A to ℂ. It carries the weak-\* topology, the topology of pointwise convergence on A.

**Problem.** The spectrum of a commutative C\*-algebra A is a locally compact Hausdorff space. It is compact when A has a unit.

**How the definition helps.** The characters together with the zero map form a weak-\* closed part of the dual unit ball, so they are compact by Banach–Alaoglu (our own). Removing the single point 0 from this compact Hausdorff space leaves a locally compact space. With a unit every character sends 1 to 1, so no net of characters tends to 0, and the spectrum is itself compact.

**Wikipedia:** [Gelfand representation](https://en.wikipedia.org/wiki/Gelfand_representation). It says: “In the unital case, i.e. where the C\*-algebra has a multiplicative unit element 1, all characters f must be unital, i.e. f(1) is the complex number one. This excludes the zero homomorphism.”

**Sources:** none listed.

### Defining positive elements as b\*b makes adjoint-preserving homomorphisms preserve positivity

**Remember:** A positive element of a C\*-algebra is any element equal to b\*b for some element b.

*True by definition. Confidence: medium.* MSC 46L05 (General theory of C<sup>\*-algebras</sup>). arXiv math.OA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Call an element of a C\*-algebra positive if it equals b\*b for some element b of the algebra.

**Problem.** Every homomorphism between C\*-algebras that preserves adjoints sends positive elements to positive elements.

**How the definition helps.** An adjoint-preserving homomorphism φ sends b\*b to φ(b)\*φ(b), which is positive by definition. The work moves to the theorem that this agrees with the spectral definition: self-adjoint with spectrum in \[0, ∞). Its hard step is the Fukamiya–Kaplansky theorem that b\*b has such spectrum; Wikipedia states the agreement, and the comparison is our own.

**Wikipedia:** [C\*-algebra](https://en.wikipedia.org/wiki/C%2A-algebra). It says: “Elements of this cone are called non-negative (or sometimes positive”

**Sources:** none listed.

### If the star is isometric, the B\* and C\* identities agree

**Remember:** An isometric star satisfies ‖A\*‖ = ‖A‖, turning the C\*-identity ‖A\*A‖ = ‖A\*‖‖A‖ into the B\*-identity ‖A\*A‖ = ‖A‖².

*True by definition. Confidence: medium.* MSC 46L05 (General theory of C<sup>\*-algebras</sup>). arXiv math.OA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The involution of a Banach \*-algebra is isometric when ‖A\*‖ = ‖A‖ for every A. The C\*-identity asks ‖A\*A‖ = ‖A\*‖‖A‖ for every A, and the B\*-identity asks ‖A\*A‖ = ‖A‖².

**Problem.** In a Banach \*-algebra whose involution is an isometry, the C\*-identity holds exactly when the B\*-identity holds.

**How the definition helps.** With ‖A\*‖ = ‖A‖ the right sides are equal, so the identities say the same thing. Without the isometry clause, isometry follows easily from the B\*-identity, since then ‖A‖² ≤ ‖A\*‖‖A‖, but from the C\*-identity only with difficulty (our own). So the clause, which the nLab calls key, moves the hard part out of the equivalence.

**nLab:** [C-star-algebra](https://ncatlab.org/nlab/show/C-star-algebra). It says: “Often one sees the definition without the clause (which should be in the definition of Banach \*-algebra) that the involution is an isometry (so that ‖A\*‖ = ‖A‖, which is key for the equivalence of the B\* and C\* identities).”

**Sources:**

- [James G. Glimm, Richard V. Kadison, Unitary operators in C\*-algebras, Pacific Journal of Mathematics 10 (1960) 547–556 (the unital case of the hard direction)](https://doi.org/10.2140/pjm.1960.10.547)

### The C\*-identity makes the Gelfand transform an isometry

**Remember:** A C\*-algebra is a complex Banach \*-algebra with ‖x\*x‖ = ‖x‖², whose Gelfand transform sends a to f ↦ f(a) on nonzero homomorphisms to ℂ.

*Rules out counterexamples.* MSC 46L05 (General theory of C<sup>\*-algebras</sup>), 46J25. arXiv math.OA, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A C\*-algebra is a complex Banach algebra with an involution such that ‖x\*x‖ = ‖x‖². A character of a commutative one is a nonzero homomorphism to ℂ. The Gelfand transform sends a to the function f ↦ f(a) on the character space.

**Problem.** Let X be the character space of a commutative C\*-algebra A, with its topology of pointwise convergence. The Gelfand transform identifies A isometrically as a C\*-algebra with C₀(X), the continuous functions vanishing at infinity.

**How the definition helps.** The C\*-identity forces ‖a‖ to equal the spectral radius of a, which is the largest \|f(a)\| over characters f (our own). So the Gelfand transform is isometric and has closed image (our own). This rules out nonzero nilpotents, which every character kills and which would make the transform fail to be injective. The image is a closed subalgebra, closed under conjugation, that separates points and vanishes at no point, so Stone–Weierstrass gives all of C₀(X).

**Wikipedia:** [Gelfand representation](https://en.wikipedia.org/wiki/Gelfand_representation). It says: “Thus the Gelfand representation is injective if and only if A is (Jacobson) semisimple.”

**Sources:**

- [I. Gelfand and M. Neumark, On the imbedding of normed rings into the ring of operators in Hilbert space, Matematicheskii Sbornik 12(54) (1943), 197–217; reprinted in Contemporary Mathematics 167 (1994)](https://doi.org/10.1090/conm/167/16)

### The universal definition of Cuntz algebras gives the circle action for free

**Remember:** For n ≥ 2, the Cuntz algebra Oₙ is the universal unital C\*-algebra generated by s₁,…,sₙ with sᵢ\*sᵢ = 1 and ∑ᵢ sᵢsᵢ\* = 1.

*True by definition.* MSC 46L05 (General theory of C<sup>\*-algebras</sup>), 46L55. arXiv math.OA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For an integer n ≥ 2, the Cuntz algebra Oₙ has generators s₁,…,sₙ satisfying sᵢ\*sᵢ = 1 for every i and ∑ᵢ sᵢsᵢ\* = 1. Every family satisfying these relations in a unital C\*-algebra is the image of the generators under exactly one unital \*-homomorphism.

**Problem.** For each complex number z with \|z\| = 1, there is an automorphism of Oₙ that sends each sᵢ to zsᵢ. These automorphisms form a continuous action of the circle.

**How the definition helps.** In our own argument, replacing sᵢ by zsᵢ preserves both relations, so universality gives a homomorphism α<sub>z</sub>. Uniqueness on generators gives α<sub>z</sub>α<sub>w</sub> = α<sub>zw</sub> and α₁ is the identity, hence each α<sub>z</sub> is invertible. Continuity on polynomials extends by density because all these automorphisms are isometries.

**Wikipedia:** [Cuntz algebra](https://en.wikipedia.org/wiki/Cuntz_algebra). It says: “This universal C\*-algebra is called the Cuntz algebra”

**Sources:**

- [Joachim Cuntz, Simple C\*-algebras generated by isometries (1977)](https://doi.org/10.1007/BF01625776)

### The universal definition of the multiplier algebra makes essential extensions embed

**Remember:** The multiplier algebra M(A) contains A as an essential ideal, with only 0 annihilating A, and receives a unique \*-homomorphism fixing A from any C\*-algebra with closed ideal A.

*True by definition.* MSC 46L05 (General theory of C<sup>\*-algebras</sup>). arXiv math.OA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A closed ideal A of a C\*-algebra D is essential if no nonzero element of D multiplies all of A to zero. The multiplier algebra M(A) contains A as an essential ideal. For each C\*-algebra D containing A as a closed ideal, exactly one adjoint-preserving homomorphism D → M(A) restricts to the identity on A.

**Problem.** Let a C\*-algebra D contain A as an essential ideal. Then the canonical homomorphism from D to M(A) is injective.

**How the definition helps.** The canonical map fixes A, so its kernel J intersects A only in zero. Since both are ideals, JA lies in that intersection. In our own proof, essentiality now forces J = 0, giving injectivity.

**Wikipedia:** [Multiplier algebra](https://en.wikipedia.org/wiki/Multiplier_algebra). It says: “It also follows from the definition that for any D containing A as an essential ideal, the multiplier algebra M(A) contains D as a C\*-subalgebra.”

**Sources:** none listed.

### The tensor norm definition of nuclearity makes spatial tensor products nuclear

**Remember:** Nuclear means every tensor product with it has one C\*-norm.

*True by definition. Confidence: medium.* MSC 46L06 (Tensor products of C<sup>\*-algebras</sup>). arXiv math.OA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A C\*-algebra A is nuclear if, for every C\*-algebra B, the algebraic tensor product A ⊗ B has only one C\*-norm. Equivalently, its minimal and maximal completions agree: A ⊗min B = A ⊗max B.

**Problem.** If A and B are nuclear, then their spatial tensor product A ⊗min B is nuclear.

**How the definition helps.** Nuclearity of A and of B lets one trade each maximal tensor norm for the minimal one, using associativity of both tensor products (our own). For any C, (A ⊗min B) ⊗max C = (A ⊗max B) ⊗max C = A ⊗max (B ⊗max C) = A ⊗max (B ⊗min C). Nuclearity of A and associativity of ⊗min then give A ⊗min (B ⊗min C) = (A ⊗min B) ⊗min C.

**nLab:** [spatial tensor product](https://ncatlab.org/nlab/show/spatial+tensor+product). It says: “the maximal and minimal tensor norms on the algebraic tensor product A ⊗ B coincide”

**Sources:**

- [Man-Duen Choi and Edward Effros, Nuclear C\*-algebras and the approximation property (1978)](https://doi.org/10.2307/2373876)

### Complete positivity, not positivity, makes Stinespring's dilation theorem true

**Remember:** Complete positivity preserves positivity at every matrix size.

*Rules out counterexamples.* MSC 46L07 (Operator spaces and completely bounded maps), 46L05, 47A20. arXiv math.OA, math.FA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A linear map Φ between C\*-algebras is positive when it sends positive elements to positive elements. It is completely positive when Φ applied entrywise to n × n matrices is positive for every n.

**Problem.** Let Φ be a completely positive map from a unital C\*-algebra A to the bounded operators on a Hilbert space H. Then Φ(a) = V\*π(a)V for all a, for some \*-representation π of A on a Hilbert space K and some bounded operator V: H → K.

**How the definition helps.** Complete positivity makes the form ⟨a ⊗ ξ, b ⊗ η⟩ = ⟨Φ(b\*a)ξ, η⟩ positive semidefinite on A ⊗ H (our own). Quotienting A ⊗ H by the null space of this form and completing gives the dilation space, where A acts by left multiplication (our own). The operator V sends ξ to 1 ⊗ ξ. Positivity alone is not enough: transposition on M₂(ℂ) is positive but fails the size-two test, which every compression V\*π(·)V passes (our own).

**Wikipedia:** [Stinespring dilation theorem](https://en.wikipedia.org/wiki/Stinespring_dilation_theorem), [Completely positive map](https://en.wikipedia.org/wiki/Completely_positive_map). It says: “This is one way to see that completely positive maps, rather than merely positive ones, are the true generalizations of positive functionals.”

**Sources:**

- [W. F. Stinespring, Positive functions on C\*-algebras, Proceedings of the AMS 6 (1955), 211–216](https://doi.org/10.1090/S0002-9939-1955-0069403-4)
- [M.-D. Choi, Completely positive linear maps on complex matrices, Linear Algebra and its Applications 10 (1975), 285–290](https://doi.org/10.1016/0024-3795(75)90075-0)

### Countable generation lets every Hilbert module sit inside the standard module

**Remember:** A countably generated Hilbert B-module has a countable subset generating a dense submodule, while standard ℓ²(B) has sequences (bᵢ) in B with ∑ bᵢ\*bᵢ converging in B.

*Rules out counterexamples.* MSC 46L08 (C<sup>\*-modules</sup>), 19K35. arXiv math.OA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Hilbert B-module over a C\*-algebra B is a right B-module with a B-valued inner product, complete in the induced norm. It is countably generated when some countable subset generates a dense submodule. The standard module ℓ²(B) consists of the sequences (bᵢ) in B for which the sum of the bᵢ\*bᵢ converges in B.

**Problem.** For every countably generated Hilbert B-module E, E ⊕ ℓ²(B) ≅ ℓ²(B) as Hilbert modules. So E is the range of a projection on ℓ²(B).

**How the definition helps.** Countable generation removes modules too large for ℓ²(B): for B = ℂ, a nonseparable Hilbert space H fails, as H ⊕ ℓ² is nonseparable (our own). Wikipedia presents the theorem as the module version of the uniqueness of separable infinite-dimensional Hilbert space. The real work is Kasparov's proof of this stabilization theorem (our own).

**Wikipedia:** [Hilbert C\*-module](https://en.wikipedia.org/wiki/Hilbert_C%2A-module). It says: “if E is a countably generated Hilbert A-module, there is an isometric isomorphism E ⊕ ℓ₂(A) ≅ ℓ₂(A).”

**Sources:**

- [Iain Raeburn and Shaun J. Thompson, Countably generated Hilbert modules, the Kasparov stabilisation theorem, and frames in Hilbert modules, Proceedings of the American Mathematical Society 131 (2003) 1557–1564](https://doi.org/10.1090/S0002-9939-02-06787-4)

### Full Hilbert modules make matrix algebras, stabilizations and full corners Morita equivalent

**Remember:** A and B are strongly Morita equivalent when A ≅ 𝒦(E), the closed span of z ↦ x⟨y,z⟩, on a full Hilbert B-module E whose values ⟨x,y⟩ have dense span in B.

*True by definition.* MSC 46L08 (C<sup>\*-modules</sup>), 46L85. arXiv math.OA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Hilbert B-module E, a right B-module with a complete B-valued inner product, is full if the values ⟨x,y⟩ span a dense subset of B. Its compact operators 𝒦(E) are the closed span of the maps z ↦ x⟨y,z⟩. Two C\*-algebras A and B are strongly Morita equivalent if A ≅ 𝒦(E) for some full Hilbert B-module E.

**Problem.** Every C\*-algebra B is strongly Morita equivalent to the matrix algebra Mₙ(B), to its stabilization B ⊗ 𝒦, and to every full corner pBp. Here 𝒦 is the compact operators on ℓ², and a projection p is full when BpB spans a dense subset of B.

**How the definition helps.** Each algebra in the list is the compact operators on an evident full B-module: Mₙ(B) = 𝒦(Bⁿ), B ⊗ 𝒦 = 𝒦(ℓ²(B)) and pBp = 𝒦(pB) (our own). The usual definition asks for an imprimitivity bimodule, a bimodule with compatible full inner products on both sides. The work moves into the quoted theorem that the two definitions agree.

**Paper or page:** [Notes on C\*-algebras](https://arxiv.org/abs/2505.17456). It says: “Let A and B be C\*-algebras. The following are equivalent. (1) The C\*-algebras A and B are Morita equivalent. (2) There exists a full Hilbert B-module and a faithful representation φ : A → ℒ<sub>B</sub>(E) such that φ(A)=𝒦<sub>B</sub>(E).”

**Sources:**

- [Marc A. Rieffel, Induced representations of C\*-algebras, Advances in Mathematics 13 (1974) 176–257](https://doi.org/10.1016/0001-8708(74)90068-1)

### A predual defines von Neumann algebras without choosing a Hilbert space

**Remember:** A W\*-algebra is a C\*-algebra A isometrically isomorphic to the dual E\* of some Banach space E, which is called a predual of A.

*Makes the theorem clean to state or prove.* MSC 46L10 (General theory of von Neumann algebras). arXiv math.OA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A W\*-algebra is a C\*-algebra A for which some Banach space E admits an isometric linear isomorphism A ≅ E\*. Such an E is a predual of A.

**Problem.** The predual of a W\*-algebra is unique up to canonical isomorphism, so its weak-\* topology depends only on the algebra. Every W\*-algebra acts faithfully on some Hilbert space as a von Neumann algebra, a weakly closed unital \*-algebra of operators (Sakai's theorem).

**How the definition helps.** The predual is unique because it is the closed span of the normal positive functionals (our own). A positive functional is normal if it preserves suprema of bounded increasing nets, a condition that uses only the order of the algebra (our own). Sakai's theorem does the real work for the second claim, and the predual definition lets it be stated without choosing a Hilbert space.

**Wikipedia:** [Von Neumann algebra](https://en.wikipedia.org/wiki/Von_Neumann_algebra). It says: “Sakai (1971) showed that von Neumann algebras can also be defined abstractly as C\*-algebras that have a predual”

**Sources:**

- [S. Sakai, A characterization of W\*-algebras, Pacific Journal of Mathematics 6 (1956), 763–773](https://doi.org/10.2140/pjm.1956.6.763)

### The bicommutant theorem lets von Neumann algebras be defined by commutants

**Remember:** A von Neumann algebra is a unital \*-subalgebra M ⊆ B(H) equal to its double commutant (M′)′, where S′ is all operators in B(H) commuting with S.

*True by definition.* MSC 46L10 (General theory of von Neumann algebras). arXiv math.OA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For S ⊆ B(H), its commutant S′ consists of all bounded operators on H commuting with every member of S. A unital \*-subalgebra M of B(H) is a von Neumann algebra if M = (M′)′.

**Problem.** The commutant of any set of operators closed under adjoints is a von Neumann algebra. A von Neumann algebra contains the spectral projections of its self-adjoint elements.

**How the definition helps.** A spectral projection of a self-adjoint a in M commutes with each operator commuting with a, so it lies in M″ = M (our own). For a self-adjoint set S, S′ is a unital \*-algebra with (S′)″ = S‴ = S′, so it is a von Neumann algebra (our own). The work moves into the bicommutant theorem: the weak closure of a unital \*-algebra equals its bicommutant.

**Wikipedia:** [Von Neumann bicommutant theorem](https://en.wikipedia.org/wiki/Von_Neumann_bicommutant_theorem), [Von Neumann algebra](https://en.wikipedia.org/wiki/Von_Neumann_algebra). It says: “His double commutant theorem shows that the analytic definition is equivalent to a purely algebraic definition as an algebra of symmetries.”

**Sources:**

- [J. von Neumann, Zur Algebra der Funktionaloperationen und Theorie der normalen Operatoren, Mathematische Annalen 102 (1930), 370–427](https://doi.org/10.1007/BF01782352)

### Ordered K₀ groups classify AF algebras completely

**Remember:** A unital AF algebra is a unital sequential inductive limit of finite-dimensional C\*-algebras, whose ordered K₀ invariant is K₀ with positive matrix-projection cone and \[1\].

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46L35 (Classifications of C<sup>\*-algebras</sup>), 46L80. arXiv math.OA, math.KT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A unital AF algebra is a unital C\*-algebra that is a sequential inductive limit of finite-dimensional C\*-algebras. Its ordered K₀ invariant is the group K₀, the positive cone of classes of projections in matrices over the algebra, and the class \[1\].

**Problem.** Elliott's theorem says that two unital AF algebras are isomorphic exactly when their ordered K₀ groups, together with the class of the unit, are isomorphic.

**How the definition helps.** The invariant keeps exactly the data that an isomorphism must preserve: the order on projection classes and the class of the unit (our own). Elliott's classification theorem says that nothing more is needed (our own).

**Wikipedia:** [Approximately finite-dimensional C\*-algebra](https://en.wikipedia.org/wiki/Approximately_finite-dimensional_C%2A-algebra). It says: “Later, George A. Elliott gave a complete classification of AF algebras using the K₀ functor whose range consists of ordered abelian groups with sufficiently nice order structure.”

**Sources:**

- [G. A. Elliott, On the classification of inductive limits of sequences of semisimple finite-dimensional algebras, Journal of Algebra 38 (1976), 29–44](https://doi.org/10.1016/0021-8693(76)90242-8)

### Hulanicki's definition of amenability makes full and reduced crossed products agree

**Remember:** A locally compact group G is amenable when finite sums of ⟨λ(g)ξ,ξ⟩ in the left regular representation λ on L²(G) uniformly approximate 1 on every compact K ⊆ G.

*True by definition. Confidence: medium.* MSC 46L55 (Noncommutative dynamical systems), 22D25, 43A07. arXiv math.OA, math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A locally compact group G is amenable if its trivial representation is weakly contained in its left regular representation λ on L²(G). For every compact K ⊆ G and ε &gt; 0, some finite sum of functions g ↦ ⟨λ(g)ξ,ξ⟩ approximates 1 uniformly within ε on K.

**Problem.** For an amenable group G acting on a C\*-algebra A, the full crossed product A ⋊ G equals the reduced crossed product A ⋊ᵣ G. The free group on two generators fails this already for A = ℂ.

**How the definition helps.** Tensoring a covariant representation with λ gives a multiple of a regular one, by Fell's absorption principle (our own). Since the trivial representation is weakly contained in λ, every covariant representation is weakly contained in a regular one, so the norms agree (our own). For the free group on two generators the full algebra has a one-dimensional representation, but the reduced one is simple (our own).

**nLab:** [amenable topological groupoid](https://ncatlab.org/nlab/show/amenable+topological+groupoid). It says: “For an amenable Lie groupoid 𝒢, the full groupoid convolution algebra and the reduced one are naturally isomorphic.”

**Sources:**

- [Andrzej Hulanicki, Groups whose regular representation weakly contains all unitary representations, Studia Mathematica 24 (1964) 27–59](https://doi.org/10.4064/sm-24-1-27-59)

### Morita equivalence of crossed products gives Mackey's imprimitivity theorem

**Remember:** A system of imprimitivity on G/H for a unitary representation U of G is a nondegenerate \*-representation M of C₀(G/H) with U(g)M(f)U(g)\* = M(g·f) for (g·f)(xH) = f(g⁻¹xH).

*True by definition.* MSC 46L55 (Noncommutative dynamical systems), 22D30, 46L08. arXiv math.OA, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A system of imprimitivity based on G/H, for a unitary representation U of G, is a nondegenerate \*-representation M of C₀(G/H) on the same Hilbert space. It must satisfy U(g)M(f)U(g)\* = M(g·f) for every g and f, where (g·f)(xH) = f(g⁻¹xH).

**Problem.** Let H be a closed subgroup of a second countable locally compact group G. A unitary representation of G is induced from a unitary representation of H if and only if it has a system of imprimitivity based on G/H.

**How the definition helps.** A system of imprimitivity is, by definition, a covariant representation, that is, a representation of C₀(G/H) ⋊ G. The quoted Morita equivalence with C\*(H) matches these with representations of H, and the matching is induction (our own). Mackey's own proof uses projection-valued measures and Borel cross sections, while here the work moves into building the bimodule (our own).

**Wikipedia:** [System of imprimitivity](https://en.wikipedia.org/wiki/System_of_imprimitivity). It says: “It was used by George Mackey as the basis for his theory of induced unitary representations of locally compact groups.”

**Paper or page:** [Notes on C\*-algebras](https://arxiv.org/abs/2505.17456). It says: “Let G be a second countable locally compact topological group and H be a closed subgroup of G. The crossed product C₀(G/H) ⋊ G is Morita equivalent to C\*(H).”

**Sources:**

- [Marc A. Rieffel, Induced representations of C\*-algebras, Advances in Mathematics 13 (1974) 176–257](https://doi.org/10.1016/0001-8708(74)90068-1)
- [George W. Mackey, Induced representations of locally compact groups I, Annals of Mathematics 55 (1952) 101](https://doi.org/10.2307/1969423)

### The crossed product's universal property reduces Stone–von Neumann to compact operators

**Remember:** The full crossed product A ⋊ G has representations given by covariant pairs (π, U) with U(s)π(a)U(s)\* = π(s·a), as in the Schrödinger translation-and-character pair on L²(G).

*True by definition.* MSC 46L55 (Noncommutative dynamical systems), 22D25, 81S05. arXiv math.OA, math.RT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The full crossed product A ⋊ G is the C\*-algebra whose representations are the covariant pairs (π, U) on one Hilbert space. Here π is a nondegenerate \*-representation of A and U is a strongly continuous unitary representation of G with U(s)π(a)U(s)\* = π(s·a). The Schrödinger pair on L²(G) is translation, (U(s)f)(x) = f(xs), with multiplication by characters, (V(γ)f)(x) = γ(x)f(x).

**Problem.** Let G be locally compact abelian with dual Ĝ, and let U and V be strongly continuous unitary representations of G and Ĝ on one space. If U(s)V(γ)U(s)\* = γ(s)V(γ) for all s and γ, then (U, V) is a multiple of the Schrödinger pair.

**How the definition helps.** Such a pair is a covariant representation for G acting on C₀(G) ≅ C\*(Ĝ), so it is a representation of the crossed product. The quoted theorem says this crossed product is 𝒦(L²(G)), whose nondegenerate representations are multiples of the identity one, the Schrödinger pair (our own). This isomorphism replaces von Neumann's projections built from Weyl operators; for G = ℝⁿ it gives the Stone–von Neumann theorem (our own).

**Wikipedia:** [Stone–von Neumann theorem](https://en.wikipedia.org/wiki/Stone%E2%80%93von_Neumann_theorem). It says: “It is a general fact that covariant representations are in one-to-one correspondence with \*-representation of the corresponding crossed product.”

**Paper or page:** [Notes on C\*-algebras](https://arxiv.org/abs/2505.17456). It says: “Let G be a unimodular group. The crossed product C₀(G) ⋊\_α G is isomorphic to 𝒦(L²(G)).”

**Sources:**

- [George W. Mackey, A theorem of Stone and von Neumann, Duke Mathematical Journal 16 (1949) 313–326](https://doi.org/10.1215/S0012-7094-49-01631-2)
- [Marc A. Rieffel, On the uniqueness of the Heisenberg commutation relations, Duke Mathematical Journal 39 (1972) 745–752](https://doi.org/10.1215/S0012-7094-72-03982-8)

### The universal definition makes the noncommutative torus a crossed product by ℤ

**Remember:** The noncommutative torus A(θ) is the universal unital C\*-algebra generated by two unitaries U, V satisfying VU = exp(2πiθ)UV.

*True by definition.* MSC 46L55 (Noncommutative dynamical systems), 46L85. arXiv math.OA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For θ ∈ ℝ, A(θ) is the universal unital C\*-algebra generated by unitaries U,V satisfying VU = λUV, where λ = exp(2πiθ). Every pair satisfying this relation in a unital C\*-algebra determines a unique unital \*-homomorphism sending U,V to that pair.

**Problem.** A(θ) is isomorphic to the crossed product C(𝕋) ⋊ ℤ, where ℤ acts on the circle by rotation through the angle 2πθ.

**How the definition helps.** Both algebras have the same universal property, so they are isomorphic. C(𝕋) is universal for one unitary u, and the crossed product by ℤ adds a unitary w with w u w\* = λu (our own). That is the relation defining A(θ), so the work moves into the universal property of crossed products by ℤ (our own).

**Wikipedia:** [Noncommutative torus](https://en.wikipedia.org/wiki/Noncommutative_torus). It says: “The resulting C\*-crossed product C(S¹) ⋊ Z is isomorphic to Aθ.”

**Paper or page:** [Notes on C\*-algebras](https://arxiv.org/abs/2505.17456). It says: “The algebra of continuous functions on the circle 𝕋 denoted C(𝕋) is the universal C\*-algebra generated by u such that u\*u=uu\*=1.”

**Sources:**

- [Marc A. Rieffel, C\*-algebras associated with irrational rotations, Pacific Journal of Mathematics 93 (1981) 415–429](https://doi.org/10.2140/pjm.1981.93.415)

### Trivial dynamics turns thermal equilibrium into a trace

**Remember:** State ω obeys the Kubo–Martin–Schwinger condition for α, β &gt; 0 if A, B give bounded continuous F on 0 ≤ Im z ≤ β, holomorphic inside, with F(t) = ω(Aαₜ(B)) and F(t+iβ) = ω(αₜ(B)A).

*True by definition.* MSC 46L60 (Applications of selfadjoint operator algebras to physics). arXiv math.OA, math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let α be a strongly continuous automorphism group of a unital C\*-algebra and β &gt; 0. A state ω satisfies the Kubo–Martin–Schwinger condition if each pair A, B has one bounded continuous function F on the strip 0 ≤ Im z ≤ β, holomorphic inside. Its edges carry the two orders of multiplication: F(t) = ω(Aαₜ(B)) and F(t+iβ) = ω(αₜ(B)A) for every real t.

**Problem.** For trivial time evolution, the Kubo–Martin–Schwinger states at positive inverse temperature are exactly the tracial states.

**How the definition helps.** With trivial dynamics the lower edge value ω(AB) is constant in t, so the identity theorem, after reflection across that edge, makes F constant (our own). The upper edge then gives ω(BA) = ω(AB) (our own). Conversely, for a trace the constant function F = ω(AB) works (our own).

**Wikipedia:** [Tomita–Takesaki theory](https://en.wikipedia.org/wiki/Tomita%E2%80%93Takesaki_theory). It says: “there is a bounded continuous function F in the strip”

**Sources:**

- [Rudolf Haag, Nicolaas M. Hugenholtz and Marinus Winnink, On the equilibrium states in quantum statistical mechanics](https://doi.org/10.1007/BF01646342)

### Coefficient algebras give compact quantum groups a genuine Hopf \*-algebra

**Remember:** A compact matrix quantum group C is generated by uᵢⱼ with coproduct Δ(uᵢⱼ) = ∑ₖ uᵢₖ ⊗ uₖⱼ, and its coefficient algebra C₀ consists of \*-polynomials in uᵢⱼ.

*Makes the theorem clean to state or prove.* MSC 46L67 (Quantum groups (operator algebraic aspects)), 16T05. arXiv math.QA, math.OA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A compact matrix quantum group is a unital C\*-algebra C generated by the entries uᵢⱼ of a matrix u, with a coproduct Δ. The coproduct is a \*-homomorphism C → C ⊗ C with Δ(uᵢⱼ) = ∑ₖ uᵢₖ ⊗ uₖⱼ, and an invertibility condition on u that we omit (our own). The coefficient algebra C₀ is the \*-subalgebra of polynomials in the uᵢⱼ and their adjoints.

**Problem.** The coefficient algebra C₀ is a dense Hopf \*-algebra inside C, with counit ε(uᵢⱼ) = δᵢⱼ and antipode κ. The full algebra C is not a Hopf algebra in general.

**How the definition helps.** Because each Δ(uᵢⱼ) is a finite sum of products of entries, Δ maps C₀ into the algebraic tensor product of C₀ with itself (our own). The entries generate C as a C\*-algebra, so C₀ is dense, and Woronowicz’s theorem supplies the counit and antipode on C₀ (our own). On C itself Δ lands only in the completed tensor product (our own).

**nLab:** [representative function](https://ncatlab.org/nlab/show/representative+function). It says: “The set of all representative functions on G is a Hopf F-algebra.”

**Wikipedia:** [Compact quantum group](https://en.wikipedia.org/wiki/Compact_quantum_group). It says: “Strictly speaking, this does not make C(G) into a Hopf algebra, unless G is finite.”

**Sources:**

- [S. L. Woronowicz, Compact matrix pseudogroups, Communications in Mathematical Physics 111 (1987) 613–665](https://doi.org/10.1007/BF01219077)

### Two-sided invariance makes the Haar state of a compact quantum group unique

**Remember:** A Haar state h satisfies h⋆φ = h = φ⋆h for every state φ, where convolution is φ⋆ψ = (φ⊗ψ)∘Δ.

*True by definition.* MSC 46L67 (Quantum groups (operator algebraic aspects)), 58B32. arXiv math.OA, math.QA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The convolution of two states φ, ψ on a compact quantum group with coproduct Δ is φ⋆ψ = (φ⊗ψ)∘Δ. A Haar state is a state h that absorbs every state φ from both sides: h⋆φ = h = φ⋆h.

**Problem.** Every compact quantum group has exactly one Haar state.

**How the definition helps.** Two-sided absorption makes uniqueness one line: for Haar states h and h′, h⋆h′ equals h because h absorbs h′, and equals h′ because h′ absorbs h. Existence is the real work, which Woronowicz proved from the density axioms.

**Paper or page:** [Analysis for idempotent states on quantum permutation groups](https://arxiv.org/abs/2301.13423), [Quantum expanders and property (T) discrete quantum groups](https://arxiv.org/abs/2502.01974). It says: “The algebra of continuous functions C(𝔾) on a compact quantum group admits a unique invariant state h, such that for all states φ on C(𝔾): h⋆φ=h=φ⋆h.”

**Sources:**

- [S. L. Woronowicz, Compact matrix pseudogroups, Communications in Mathematical Physics 111 (1987) 613–665](https://doi.org/10.1007/BF01219077)

### Woronowicz density axioms exclude compact semigroups without a Haar state

**Remember:** A compact quantum group is a unital C\*-algebra C with coassociative unital \*-homomorphism Δ: C → C ⊗ C such that (C⊗1)Δ(C) and (1⊗C)Δ(C) each have dense span in C ⊗ C.

*Rules out counterexamples. Confidence: medium.* MSC 46L67 (Quantum groups (operator algebraic aspects)), 22C05. arXiv math.OA, math.QA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A compact quantum group is a unital C\*-algebra C with a coassociative unital \*-homomorphism Δ: C → C ⊗ C that satisfies two density axioms (our own). These axioms ask that the linear spans of (C⊗1)Δ(C) and of (1⊗C)Δ(C) are dense in C ⊗ C. Without them the object is only a compact quantum semigroup.

**Problem.** For a nonempty compact Hausdorff topological semigroup S, the density axioms for C(S) hold exactly when S is a group. The two-point semigroup with xy = x satisfies coassociativity but has no Haar state, meaning a state invariant under left and right translation.

**How the definition helps.** For C(S), Stone–Weierstrass turns the two density axioms into injectivity of (x,y) ↦ (x,xy) and (x,y) ↦ (xy,y), the two cancellation laws (our own). A nonempty compact Hausdorff cancellative semigroup is a group (our own). For xy = x on two points, left cancellation fails, and Haar invariance would require h(f) = f(x) for both points x (our own).

**Wikipedia:** [Compact quantum group](https://en.wikipedia.org/wiki/Compact_quantum_group). It says: “the sets {(C ⊗ 1) Δ(C)} and {(1 ⊗ C) Δ(C)} are dense in C ⊗ C.”

**Sources:** none listed.

### Defining K₀ of non-unital algebras by unitization matches compactly supported K-theory

**Remember:** For A⁺ with an adjoined unit, K₀(A) is the kernel of K₀(A⁺) → K₀(ℂ) induced by the scalar map A⁺ → ℂ, matching K⁰(X) as the kernel at the added point of X⁺.

*True by definition.* MSC 46L80 (K-theory and operator algebras (including cyclic theory)), 19K99, 55N15. arXiv math.OA, math.KT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a C\*-algebra A, let A⁺ be A with a new unit adjoined, even if A already has one. Then K₀(A) is the kernel of the map K₀(A⁺) → K₀(ℂ) = ℤ induced by the scalar part A⁺ → ℂ. Compactly supported K⁰(X) is likewise the kernel of restriction from K⁰(X⁺) to the added point of the one-point compactification X⁺.

**Problem.** For a locally compact Hausdorff space X, let C₀(X) be the continuous complex functions vanishing at infinity. Then operator K₀ of C₀(X) agrees with the compactly supported topological K-theory K⁰(X).

**How the definition helps.** Adjoining a unit to C₀(X) gives C(X⁺), and the scalar map becomes evaluation at the added point, so both groups are kernels of the same map. This needs K₀(C(X⁺)) ≅ K⁰(X⁺), which Swan’s theorem gives by matching projective modules over C(X⁺) with vector bundles on X⁺ (our own).

**nLab:** [unitization of a C-star-algebra](https://ncatlab.org/nlab/show/unitization+of+a+C-star-algebra). It says: “The topological K-theory of X is the kernel of the induced map in operator K-theory”

**Sources:**

- [Richard G. Swan, Vector bundles and projective modules (1962).](https://doi.org/10.1090/S0002-9947-1962-0143225-6)

### Defining operator K₁ by paths of unitaries makes it homotopy invariant

**Remember:** For a unital C\*-algebra A, K₁(A) consists of unitary matrices over A identified whenever adding identity blocks lets a continuous path of unitaries join them.

*True by definition. Confidence: medium.* MSC 46L80 (K-theory and operator algebras (including cyclic theory)), 19K99. arXiv math.OA, math.KT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a unital C\*-algebra A, K₁(A) is the set of classes of unitary matrices over A. Two unitaries have the same class when, after adding identity blocks to reach one size, a continuous path of unitaries joins them.

**Problem.** Homotopic unital \*-homomorphisms between unital C\*-algebras induce the same map on K₁.

**How the definition helps.** If φₛ is a homotopy from φ₀ to φ₁, then s ↦ φₛ(u) is a path of unitaries from φ₀(u) to φ₁(u), so the two classes agree (our own). With the suspension definition K₁(A) = K₀(SA), one would first need homotopy invariance of K₀ and then the theorem that the two definitions agree (our own).

**Wikipedia:** [Operator K-theory](https://en.wikipedia.org/wiki/Operator_K-theory). It says: “The higher K-functors are defined via a C\*-version of the suspension”

**Sources:** none listed.

### Projection-based operator K₀ is unchanged by passing to matrix algebras

**Remember:** For a unital C\*-algebra A, K₀(A) is the group completion under block sum of matrix projections p = p² = p\* modulo p = v\*v and q = vv\* for rectangular matrices v.

*True by definition. Confidence: medium.* MSC 46L80 (K-theory and operator algebras (including cyclic theory)), 19K99. arXiv math.OA, math.KT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a unital C\*-algebra A, K₀(A) is built from projections p = p² = p\* in matrices of every finite size over A. Two projections p and q are equivalent when p = v\*v and q = vv\* for a rectangular matrix v over A. K₀(A) is the group completion of the equivalence classes under block sum.

**Problem.** The corner map a ↦ diag(a, 0, …, 0) from A to the n × n matrix algebra Mₙ(A) induces an isomorphism on K₀.

**How the definition helps.** A k × k matrix over Mₙ(A) is a kn × kn matrix over A, so both sides use the same projections with the same equivalence (our own). The corner map only pads a projection with zero blocks, which does not change its class (our own).

**Wikipedia:** [Operator K-theory](https://en.wikipedia.org/wiki/Operator_K-theory). It says: “the Murray-von Neumann equivalence classes of projections”

**Sources:** none listed.

### Defining multipliers by a universal property gives the Stone–Čech compactification

**Remember:** The multiplier algebra M(A) is the C\*-algebra containing A as an essential ideal, meeting every nonzero closed ideal, into which every other such algebra embeds uniquely fixing A.

*True by definition.* MSC 46L85 (Noncommutative topology), 54D35, 46L05. arXiv math.OA, math.GN. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The multiplier algebra M(A) is the largest C\*-algebra containing A as an essential ideal, an ideal that meets every nonzero closed ideal nontrivially. Largest means that every C\*-algebra containing A as an essential ideal embeds uniquely into M(A) by a \*-homomorphism fixing A.

**Problem.** For a locally compact Hausdorff space X, the multiplier algebra of C₀(X) is Cb(X) ≅ C(βX), where βX is the Stone–Čech compactification. So the corona algebra M(C₀(X))/C₀(X) is C(βX ∖ X).

**How the definition helps.** For A = C₀(X), the unital commutative algebras containing A as an essential ideal are functions on compactifications of X, so the largest is C(βX). Directly, multipliers of C₀(X) are multiplications by bounded continuous functions, and Stone–Čech extension identifies these with C(βX) (our own). Restriction to the closed remainder is onto by Tietze extension and has kernel C₀(X), which gives the corona (our own).

**nLab:** [multiplier algebra](https://ncatlab.org/nlab/show/multiplier+algebra). It says: “In the commutative case, every unital commutative extension in which A is an essential ideal corresponds to a compactification of the spectrum Spec(A); M(A) is in that case the C\*-algebra of functions on the Stone–Čech compactification β(Spec(A)).”

**Sources:**

- [Charles A. Akemann, Gert K. Pedersen and Jun Tomiyama, Multipliers of C\*-algebras, Journal of Functional Analysis 13 (1973) 277–301](https://doi.org/10.1016/0022-1236(73)90036-0)

### Nondegenerate homomorphisms make Gelfand duality match proper maps exactly

**Remember:** A \*-homomorphism φ: A → B between C\*-algebras is nondegenerate when the products φ(a)b span a dense subset of B.

*Rules out counterexamples.* MSC 46L85 (Noncommutative topology), 46L05, 54D45. arXiv math.OA, math.GN. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A \*-homomorphism φ: A → B of C\*-algebras is nondegenerate when the products φ(a)b span a dense subset of B.

**Problem.** For locally compact Hausdorff X and Y, the nondegenerate \*-homomorphisms C₀(Y) → C₀(X) are exactly the maps g ↦ g∘f for proper continuous f: X → Y. Proper means that preimages of compact sets are compact.

**How the definition helps.** If a character of B vanished on φ(A), it would vanish on the dense span of the products φ(a)b, so it would be zero (our own). So each evaluation at x ∈ X pulls back to a nonzero character of C₀(Y), which is evaluation at a point f(x) (our own). That every g∘f vanishes at infinity then says exactly that f is proper (our own). The degenerate inclusion of C₀((0,1)) into C(\[0,1\]) comes from no map \[0,1\] → (0,1) (our own).

**nLab:** [Gelfand duality](https://ncatlab.org/nlab/show/Gelfand+duality). It says: “between the category of locally compact Hausdorff spaces and proper maps and the category of commutative nonunital C\*-algebras with nondegenerate \*-homomorphisms as morphisms.”

**Sources:** none listed.

### The universal definition gives the noncommutative torus a gauge action and trace

**Remember:** The noncommutative torus A(θ) is generated by unitaries U, V with VU = exp(2πiθ)UV, mapping uniquely by a unital \*-homomorphism to any other such pair.

*True by definition.* MSC 46L85 (Noncommutative topology), 46L55. arXiv math.OA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For θ ∈ ℝ, A(θ) is the universal unital C\*-algebra generated by unitaries U, V with VU = λUV, where λ = exp(2πiθ). Universal means that any two unitaries with this relation in a unital C\*-algebra are the images of U and V under one unital \*-homomorphism.

**Problem.** For every θ, A(θ) has a faithful tracial state τ with τ(UᵐVⁿ) = 0 unless m = n = 0. A faithful tracial state is a state with τ(xy) = τ(yx) and τ(x\*x) &gt; 0 for x ≠ 0.

**How the definition helps.** The unitaries zU and wV, with \|z\| = \|w\| = 1, satisfy the same relation, so universality gives an action of the torus 𝕋² by automorphisms (our own). Averaging over this continuous action gives a map onto the scalars, which is τ (our own). The average kills UᵐVⁿ unless m = n = 0, so τ(xy) = τ(yx) holds on monomials and hence everywhere (our own). The average of a nonzero positive element under a continuous action is nonzero, so τ is faithful (our own).

**nLab:** [noncommutative torus](https://ncatlab.org/nlab/show/noncommutative+torus). It says: “we get the C\*-algebra generated by two unitary operators U and V subject to the relation UV=θVU.”

**Wikipedia:** [Noncommutative torus](https://en.wikipedia.org/wiki/Noncommutative_torus). It says: “Every irrational rotation algebra has a unique tracial state.”

**Sources:**

- [Marc A. Rieffel, C\*-algebras associated with irrational rotations, Pacific Journal of Mathematics 93 (1981) 415–429](https://doi.org/10.2140/pjm.1981.93.415)

### Writing closed convex functions as suprema of affine functions gives weak semicontinuity

**Remember:** A convex function on a real normed space is closed when it is the pointwise supremum of all continuous affine functions below it, each a continuous linear functional plus a constant.

*True by definition. Confidence: medium.* MSC 46N10 (Applications of functional analysis in optimization, convex analysis, mathematical programming, economics), 49J45. arXiv math.FA, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Call a convex function on a real normed space closed if it is the pointwise supremum of the continuous affine functions below it. A continuous affine function is a continuous linear functional plus a constant.

**Problem.** A convex real function on a real normed space is lower semicontinuous in the norm topology exactly when it is weakly lower semicontinuous.

**How the definition helps.** Each continuous affine function is weakly continuous, so a closed convex function, as their supremum, is weakly lower semicontinuous (our own). Hahn–Banach separation does the real work: it shows that every norm lower semicontinuous convex function is closed (our own). The other direction is free, because weakly closed sets are norm closed.

**Paper or page:** [Convex Real Function on Normed Vector Space is Lower Semicontinuous iff Weakly Lower Semicontinuous](https://proofwiki.org/wiki/Convex_Real_Function_on_Normed_Vector_Space_is_Lower_Semicontinuous_iff_Weakly_Lower_Semicontinuous). It says: “Let f : X → ℝ be a convex function.”

**Sources:** none listed.

### Mackey completeness gives smooth primitives

**Remember:** A locally convex space is Mackey complete when every sequence whose late differences xₘ − xₙ shrink into εB for one bounded absolutely convex set B converges.

*Makes the theorem clean to state or prove.* MSC 46A03 (General theory of locally convex spaces), 58B10. arXiv math.FA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A locally convex space is Mackey complete if every Mackey–Cauchy sequence converges. A sequence is Mackey–Cauchy if, for one bounded absolutely convex set B, its late differences xₘ − xₙ lie in εB for arbitrarily small ε &gt; 0.

**Problem.** Every smooth curve in a Mackey-complete Hausdorff locally convex space has a smooth primitive, a curve whose derivative equals the given curve.

**How the definition helps.** The primitive is a limit of Riemann sums, and Mackey completeness supplies exactly that limit. In our own proof, bounded difference quotients on each compact interval put the errors between refinements in shrinking multiples of one bounded set. Integrating to a variable endpoint gives a curve with the prescribed derivative.

**nLab:** [convenient vector space](https://ncatlab.org/nlab/show/convenient+vector+space). It says: “there is a curve ∫ c (an antiderivative of c) such that c is the derivative of ∫ c.”

**Sources:**

- [Andreas Kriegl and Peter W. Michor, The Convenient Setting of Global Analysis (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)

### Webbed spaces extend the closed graph theorem beyond Fréchet spaces

**Remember:** A webbed locally convex space has a countable-branching covering tree of absolutely convex sets C(s) where each branch has λₙ &gt; 0 making ∑λₙxₙ converge for xₙ in its nth set.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46A30 (Open mapping and closed graph theorems; completeness (including B-, B<sub>r</sub>-completeness)). arXiv math.FA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A web on a locally convex space is a family of absolutely convex sets C(s), indexed by the nonempty finite lists s of positive integers. The sets C(n) cover the space, and the sets C(s, n) cover C(s). A webbed space has a web in which, along every branch, some positive λₙ make ∑λₙxₙ converge for all xₙ in the nth set.

**Problem.** A linear map with closed graph from an ultrabornological space, an inductive limit of Banach spaces, into a webbed space is continuous (De Wilde's closed graph theorem).

**How the definition helps.** The web gives the target a countable covering with built-in convergence, which is what Banach’s Baire-category argument needs (our own). De Wilde’s closed graph theorem then supplies continuity for ultrabornological source spaces.

**Wikipedia:** [Webbed space](https://en.wikipedia.org/wiki/Webbed_space). It says: “a webbed space is a topological vector space designed with the goal of allowing the results of the open mapping theorem and the closed graph theorem to hold for a wider class of linear maps whose codomains are webbed spaces.”

**Sources:** none listed.

### The UMD property is exactly what vector-valued Riesz projections need

**Remember:** A Banach space X has the UMD property when some 1 &lt; p &lt; ∞ and C &lt; ∞ bound every finite Lᵖ martingale difference sequence (dⱼ) and signs εⱼ = ±1 by ‖∑εⱼdⱼ‖ₚ ≤ C‖∑dⱼ‖ₚ.

*Makes the theorem clean to state or prove.* MSC 46B09 (Probabilistic methods in Banach space theory), 42B30, 60G46. arXiv math.FA, math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Banach space X has UMD (unconditional martingale differences) if changing the signs of martingale steps costs at most a fixed factor. For some 1 &lt; p &lt; ∞ and C &lt; ∞, every finite X-valued Lᵖ martingale difference sequence (dⱼ) and signs εⱼ = ±1 satisfy ‖∑εⱼdⱼ‖ₚ ≤ C‖∑dⱼ‖ₚ.

**Problem.** Let G be a Dirichlet group and 1 &lt; p &lt; ∞. The Riesz projection, which keeps only the nonnegative frequencies, is bounded on X-valued Lᵖ functions on G exactly when X has the UMD property.

**How the definition helps.** The Riesz projection equals (I + S)/2, where S changes the sign of each negative frequency, and UMD bounds the analogous sign changes of martingale differences (our own remark). Burkholder and Bourgain proved that these two bounds are equivalent on the circle, so the theorem becomes an if-and-only-if (our own remark). For functions with values in ℓ¹ or c₀ the Riesz projection is not bounded (our own remark).

**Paper or page:** [Hardy spaces of general Dirichlet series - a survey](https://arxiv.org/abs/1902.02073v1), [Hardy spaces of general Dirichlet series - a survey](https://arxiv.org/abs/1902.02073v1). It says: “Let G be a Dirichlet group, X a Banach space and 1&lt;p&lt;∞. Then X has UMD if and only if the Riesz projection … is bounded.”

**Sources:**

- [Andreas Defant, Ingo Schoolmann, Hardy spaces of general Dirichlet series - a survey, arXiv:1902.02073 (2019), Banach Center Publ. 119 (2019) 123–149](https://arxiv.org/abs/1902.02073v1)

### Type 2 and cotype 2 together characterize Hilbert spaces up to isomorphism

**Remember:** A Banach space has type 2 if 𝔼‖∑εᵢxᵢ‖² ≤ C∑‖xᵢ‖² and cotype 2 if ∑‖xᵢ‖² ≤ D𝔼‖∑εᵢxᵢ‖² for uniform random signs εᵢ and universal constants C, D.

*Makes the theorem clean to state or prove.* MSC 46B09 (Probabilistic methods in Banach space theory), 46C15. arXiv math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let εᵢ be independent uniform random signs, and compare 𝔼‖∑εᵢxᵢ‖² with ∑‖xᵢ‖² for finite lists of vectors xᵢ. A Banach space has type 2 if 𝔼‖∑εᵢxᵢ‖² ≤ C∑‖xᵢ‖², with one constant C for all finite lists. It has cotype 2 if ∑‖xᵢ‖² ≤ D𝔼‖∑εᵢxᵢ‖², with one constant D.

**Problem.** A Banach space is isomorphic to a Hilbert space exactly when it has type 2 and cotype 2 (Kwapień's theorem).

**How the definition helps.** Both inequalities hold with equality in a Hilbert space and survive passing to an equivalent norm, so both conditions are necessary (our own). Kwapień’s factorization argument does the hard direction, building an equivalent inner-product norm from the two inequalities (our own remark).

**Paper or page:** [Characterization of Hilbertizable spaces via convex functions](https://arxiv.org/abs/2506.04686v1). It says: “A space is isomorphic to a Hilbert space if and only if it is of type 2 and cotype 2.”

**Sources:**

- [N. Borchard and G. Wachsmuth, Characterization of Hilbertizable spaces via convex functions, arXiv:2506.04686 (2025)](https://arxiv.org/abs/2506.04686v1)
- [S. Kwapień, Isomorphic characterizations of inner product spaces by orthogonal series with vector valued coefficients, Studia Math. 44 (1972) 583–595](https://doi.org/10.4064/sm-44-6-583-595)

### Condensed duals of Banach spaces are Smith spaces, so biduality always holds

**Remember:** A Smith space is a complete Hausdorff compactly generated locally convex space containing a universal compact set K such that every compact subset lies in tK for some t &gt; 0.

*Rules out counterexamples.* MSC 46B10 (Duality and reflexivity in normed linear and Banach spaces), 46A20. arXiv math.FA. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A Smith space is a complete Hausdorff locally convex space whose topology is compactly generated and which contains a universal compact set K. Every compact subset must lie in tK for some t &gt; 0.

**Problem.** The condensed dual of a Banach space V is its dual with the topology of uniform convergence on compact sets. It is a Smith space, and V maps isomorphically onto its double condensed dual, so even c₀ is reflexive in this sense.

**How the definition helps.** Dualizing against compact sets, not the norm, makes the dual of a Banach space a Smith space whose universal compact set is the dual unit ball (our own). Banach–Smith duality then recovers the Banach space by dualizing again (our own). So c₀ returns to itself, although its usual Banach bidual is ℓ∞ (our own).

**Wikipedia:** [Smith space](https://en.wikipedia.org/wiki/Smith_space). It says: “a Smith space is a complete compactly generated locally convex topological vector space X having a universal compact set”

**Sources:**

- [Peter Scholze, Lectures on Analytic Geometry (all results joint with Dustin Clausen), lecture notes, University of Bonn (2019–2020)](https://www.math.uni-bonn.de/people/scholze/Analytic.pdf)
- [M. F. Smith, The Pontrjagin duality theorem in linear spaces, Annals of Mathematics 56 (1952), 248–253](https://doi.org/10.2307/1969798)

### Grothendieck's property forces separable Banach spaces to be reflexive

**Remember:** A Banach space X is a Grothendieck space when every weak-\* convergent sequence in X\*, tested against X, also converges weakly against all of X\*\*.

*True by definition. Confidence: medium.* MSC 46B10 (Duality and reflexivity in normed linear and Banach spaces). arXiv math.FA. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A Banach space X is a Grothendieck space if every weak-\* convergent sequence in the dual X\* also converges weakly. Weak-\* convergence tests against the elements of X, and weak convergence tests against all elements of X\*\*.

**Problem.** Every separable Grothendieck space is reflexive. More generally, a non-reflexive Grothendieck space has density at least the uncountable cardinal 𝔭.

**How the definition helps.** When the density of X is below 𝔭, which includes every separable X, the dual unit ball is weak-\* sequentially compact (our own). The Grothendieck property makes it weakly sequentially compact, and Eberlein–Šmulian makes it weakly compact (our own). So X\* is reflexive, and hence X is reflexive (our own).

**Paper or page:** [Grothendieck spaces: the landscape and perspectives](https://arxiv.org/abs/2102.03838v3), [Grothendieck spaces: the landscape and perspectives](https://arxiv.org/abs/2102.03838v3). It says: “A non-reflexive Grothendieck space has density at least 𝔭⩾ω₁.”

**Sources:**

- [Manuel González, Tomasz Kania, Grothendieck spaces: the landscape and perspectives, arXiv:2102.03838 (2021)](https://arxiv.org/abs/2102.03838v3)
- [A. Grothendieck, Sur les applications linéaires faiblement compactes d'espaces du type C(K), Canad. J. Math. 5 (1953) 129–173](https://doi.org/10.4153/cjm-1953-017-4)

### Defining subspace angles spectrally makes their squared cosines Ritz values

**Remember:** For orthogonal projections P, Q onto closed Hilbert subspaces M, N, the angles from M to N are those in \[0, π/2\] whose squared cosines form the spectrum of PQ restricted to M.

*True by definition.* MSC 46C05 (Hilbert and pre-Hilbert spaces: geometry and topology (including spaces with semidefinite inner product)), 47A15, 47A75. arXiv math.NA, math.FA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Let P and Q be the orthogonal projections onto closed subspaces M and N of a Hilbert space. The operator PQ restricted to M is self-adjoint on M. The angles from M to N are the angles in \[0, π/2\] whose squared cosines are the points of its spectrum.

**Problem.** Apply the Rayleigh–Ritz method to the orthogonal projection Q onto N, with a finite-dimensional trial subspace M. The Ritz values, the eigenvalues of Q compressed to M, are exactly the squared cosines of the angles from M to N.

**How the definition helps.** The Ritz values of Q on M are the eigenvalues of PQ restricted to M, the same operator that defines the angles (our own). Perturbation bounds for angles then bound how Ritz values move when the trial subspace changes.

**Paper or page:** [Angles Between Infinite Dimensional Subspaces with Applications to the Rayleigh-Ritz and Alternating Projectors Methods](https://arxiv.org/abs/0705.1023v2). It says: “We show that the squared cosines of the angles from one subspace to another can be interpreted as Ritz values in the Rayleigh-Ritz method”

**Sources:**

- [Andrew Knyazev, Abram Jujunashvili, Merico Argentati, Angles Between Infinite Dimensional Subspaces with Applications to the Rayleigh-Ritz and Alternating Projectors Methods, arXiv:0705.1023v2 (2010). Journal of Functional Analysis 259 (2010), pp. 1323-1345](https://arxiv.org/abs/0705.1023v2)

### A reproducing kernel solves the optimization that bounds vanishing of L-functions

**Remember:** A reproducing kernel K evaluates each entire function f of exponential type ≤ πΔ via f(w) = ⟨f, K(w,·)⟩ in the weighted Hilbert space.

*True by definition. Confidence: medium.* MSC 46E22 (Hilbert spaces with reproducing kernels (= (proper) functional Hilbert spaces, including de Branges-Rovnyak and other structured spaces)), 11M41. arXiv math.NT, math.FA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let H be the Hilbert space of entire functions of exponential type at most πΔ, with squared norm ∫ \|f(x)\|² W<sub>G</sub>(x) dx over ℝ. Here W<sub>G</sub> is the weight from the one-level density estimate. Its reproducing kernel K gives each point value as an inner product: f(w) = ⟨f, K(w,·)⟩.

**Problem.** Assume the generalized Riemann hypothesis for a family of L-functions with symmetry type G, and a one-level density estimate for test functions with Fourier support in (−Δ, Δ). Then the average order of vanishing of the family at the central point is at most 1/K(0, 0).

**How the definition helps.** The density estimate, applied to the test function \|f\|² with f(0) = 1, bounds the average order of vanishing by ‖f‖² (our own). The kernel gives f(0) = ⟨f, K(0,·)⟩, so Cauchy–Schwarz gives 1 ≤ ‖f‖²K(0,0) (our own). The function f = K(0,·)/K(0,0) attains equality, with endpoint support handled by approximation (our own).

**Paper or page:** [Hilbert spaces and low-lying zeros of L-functions](https://arxiv.org/abs/2109.10844v3). It says: “To solve the Fourier optimization problems that arise, we provide a unified framework based on the theory of reproducing kernel Hilbert spaces of entire functions”

**Sources:**

- [Emanuel Carneiro, Andrés Chirre, Micah B. Milinovich, Hilbert spaces and low-lying zeros of L-functions, arXiv:2109.10844v3 (2022)](https://arxiv.org/abs/2109.10844v3)

### The Pick property makes the two kinds of interpolating sequences agree

**Remember:** A kernel k has the complete Pick property when a norm-≤1 matrix multiplier takes xᵢ to Wᵢ iff \[k(xᵢ,xⱼ)(I − WᵢWⱼ\*)\] is positive semidefinite.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46E22 (Hilbert spaces with reproducing kernels (= (proper) functional Hilbert spaces, including de Branges-Rovnyak and other structured spaces)), 32E30, 47B32. arXiv math.CV, math.FA. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A multiplier of a reproducing kernel space with kernel k is a function that multiplies the space into itself. Take finitely many distinct points xᵢ and square matrices Wᵢ of one size. The complete Pick property says that a matrix-valued multiplier of norm at most one with values Wᵢ at xᵢ exists exactly when \[k(xᵢ,xⱼ)(I − WᵢWⱼ\*)\] is positive semidefinite.

**Problem.** Fix a sequence of points with nonzero kernel vectors in a complete Pick space. Normalized evaluation gives a bounded surjection onto ℓ² exactly when multiplier evaluation maps the multiplier algebra onto ℓ∞.

**How the definition helps.** The Pick property turns uniform interpolation of bounded data by multipliers into upper and lower bounds on the normalized kernel Gram matrix (our own). The same bounds say that normalized evaluation is a bounded surjection onto ℓ² (our own). For d ≥ 2 the space H²(𝔻ᵈ) lacks the Pick property, so the theorem does not apply there (our own).

**Paper or page:** [Random Interpolating Sequences in the Polydisc and the Unit Ball](https://arxiv.org/abs/2012.05381v4). It says: “For those spaces, such interpolating sequences coincide with interpolating sequences for their multiplier algebras, thanks to the Pick property. This is not the case for the Hardy space H²(𝔻ᵈ) and its multiplier algebra H∞(𝔻ᵈ)”

**Sources:**

- [Alberto Dayan, Brett D. Wick, Shengkun Wu, Random Interpolating Sequences in the Polydisc and the Unit Ball, arXiv:2012.05381 (2020)](https://arxiv.org/abs/2012.05381v4)

### The largest-K norm equals the L¹ norm exactly when the support is small

**Remember:** The largest-K norm \|u\|<sub>K</sub> of u ∈ L¹(Ω) is the supremum of ∫<sub>A</sub> \|u\| over measurable sets A of measure at most K.

*True by definition.* MSC 46E30 (Spaces of measurable functions (L<sup>p-spaces</sup>, Orlicz spaces, Köthe function spaces, Lorentz spaces, rearrangement invariant spaces, ideal spaces, etc.)), 90C26. arXiv math.OC, math.FA. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For u ∈ L¹(Ω) and K &gt; 0, the largest-K norm \|u\|<sub>K</sub> is the most mass of \|u\| that one set of measure at most K can hold. In symbols, it is the supremum of ∫<sub>A</sub> \|u\| over measurable sets A with μ(A) ≤ K.

**Problem.** Take u ∈ L¹(Ω) and K strictly between zero and μ(Ω). The support of u, the set where u ≠ 0 up to null sets, has measure at most K exactly when \|u\|<sub>K</sub> equals ‖u‖₁.

**How the definition helps.** If the support has measure at most K, the support itself is an allowed set and holds all the mass. Otherwise some set E = {\|u\| &gt; t} with t &gt; 0 has measure greater than K (our own). Every allowed set then misses mass at least t(μ(E) − K), so even the supremum falls short (our own).

**Paper or page:** [The Largest-K-Norm for General Measure Spaces and a DC Reformulation for L⁰-Constrained Problems in Function Spaces](https://arxiv.org/abs/2403.19437v2). It says: “Let u ∈ L¹(Ω) and K ∈ (0, μ(Ω)) be given. Then the following statements are equivalent: ‖u‖₀ ≤ K, ‖u‖₁ = \|u\|<sub>K</sub>, \|u\|<sub>H</sub> = \|u\|<sub>K</sub> for all H ∈ (K, μ(Ω)\].”

**Sources:**

- [Bastian Dittrich, Daniel Wachsmuth, The Largest-K-Norm for General Measure Spaces and a DC Reformulation for L⁰-Constrained Problems in Function Spaces, arXiv:2403.19437v2 (2024)](https://arxiv.org/abs/2403.19437v2)

### Capacity defined by the Sobolev norm makes every H¹ function quasicontinuous

**Remember:** The H¹ capacity of an open G ⊂ ℝⁿ is inf ‖v‖² over v ≥ 1 a.e. on G, and for general sets is the infimum over open supersets.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 31B15. arXiv math.FA, math.AP. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The capacity of an open G ⊂ ℝⁿ is the infimum of ‖v‖² in H¹(ℝⁿ) over all v ≥ 1 almost everywhere on G. Any other set gets the infimum of the capacities of the open sets containing it.

**Problem.** Every u in H¹(ℝⁿ) has a quasicontinuous representative: for each ε &gt; 0 it is continuous outside an open set of capacity less than ε. Two quasicontinuous representatives agree outside a set of capacity zero.

**How the definition helps.** The definition bounds the capacity of {\|u\| &gt; λ} by ‖u‖²/λ² for continuous u, so H¹ convergence controls where convergence fails (our own). Pick continuous uₖ → u with ‖uₖ₊₁ − uₖ‖ ≤ 4⁻ᵏ, so {\|uₖ₊₁ − uₖ\| &gt; 2⁻ᵏ} has capacity at most 4⁻ᵏ (our own). By countable subadditivity these sets for k ≥ m have small total capacity, and off them uₖ converges uniformly to a continuous limit (our own).

**Paper or page:** [Domination of nonlinear semigroups generated by regular, local Dirichlet forms](https://arxiv.org/abs/2311.16341). It says: “Let f₁, f₂ : X → ℝ be two quasicontinuous representatives of some f ∈ L²(X, m). Then f₁ = f₂ quasi everywhere on X.”

**Sources:**

- [Domination of nonlinear semigroups generated by regular, local Dirichlet forms (arXiv:2311.16341)](https://arxiv.org/abs/2311.16341)

### Chains of short steps define Sobolev spaces where continuous curves are missing

**Remember:** An ε-chain upper gradient g ≥ 0 bounds \|u(xₙ) − u(x₀)\| by ∑ᵢ d(xᵢ₋₁,xᵢ)(g(xᵢ₋₁)+g(xᵢ))/2 along every chain of steps ≤ ε.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 53C23. arXiv math.MG, math.FA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An ε-chain upper gradient of u bounds the change of u along every chain of short steps, so it needs no continuous curves. For every list x₀,…,xₙ with step lengths dᵢ = d(xᵢ₋₁,xᵢ) ≤ ε, the nonnegative Borel function g must satisfy \|u(xₙ) − u(x₀)\| ≤ ∑ᵢ dᵢ(g(xᵢ₋₁)+g(xᵢ))/2. The chain Sobolev space is defined from these gradients by a limit as ε → 0, which we omit.

**Problem.** On a metric measure space, complete or not, the chain Sobolev space equals the space obtained by relaxing local Lipschitz constants of Lipschitz functions. The space defined by upper gradients along continuous curves can be different.

**How the definition helps.** Chains jump across gaps that curves cannot pass, so they still measure how u varies (our own). In the plane restricted to points with both coordinates irrational, every continuous curve is constant (our own). The paper’s chain relaxation theorem identifies the limiting chain energy with the relaxed local Lipschitz energy.

**Paper or page:** [Sobolev spaces via chains in metric measure spaces](https://arxiv.org/abs/2408.15071v1). It says: “In the possible non-complete setting, we prove that the chain Sobolev space is equal to the one defined via relaxation of the local Lipschitz constant of Lipschitz functions,”

**Sources:**

- [Emanuele Caputo, Nicola Cavallucci, Sobolev spaces via chains in metric measure spaces, arXiv:2408.15071v1 (2024)](https://arxiv.org/abs/2408.15071v1)

### Extension by zero fails exactly at half-integer orders of smoothness

**Remember:** Hˢ(Ω) restricts Hˢ(ℝⁿ) to Ω, Hˢ₀(Ω) closes compactly supported smooth functions in Hˢ(Ω), and ũ extends u by 0 outside Ω.

*Rules out counterexamples.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems). arXiv math.FA, math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** On a bounded smooth domain Ω, Hˢ(Ω) holds the restrictions to Ω of functions in Hˢ(ℝⁿ). Hˢ₀(Ω) is the closure in Hˢ(Ω) of the smooth functions with compact support in Ω. The zero extension ũ equals u on Ω and 0 elsewhere.

**Problem.** For s &gt; 1/2, extension by zero is continuous from Hˢ₀(Ω) into Hˢ(ℝⁿ) exactly when s − 1/2 is not an integer. It also fails at s = 1/2, where Hˢ₀(Ω) equals Hˢ(Ω).

**How the definition helps.** For 0 &lt; s &lt; 1, zero extension adds to the seminorm a term comparable to ∫\|u\|²d⁻²ˢ, where d is the boundary distance (our own). So continuity is a Hardy inequality on Hˢ₀(Ω), which holds for s ≠ 1/2 and fails for s = 1/2 (our own). On (0, 1), the constant 1 lies in H¹ᐟ²₀, but ∫1/d diverges (our own).

**Wikipedia:** [Sobolev space](https://en.wikipedia.org/wiki/Sobolev_space). It says: “Let s &gt; ½. The map u ↦ ũ is continuous into Hˢ(ℝⁿ) if and only if s is not of the form n + ½ for n an integer.”

**Sources:** none listed.

### Lipschitz-domain harmonic functions of Sobolev order one-half with zero trace vanish

**Remember:** E is the H¹ᐟ²(Ω) functions whose first partials act continuously on H¹ᐟ²(Ω), and its trace extends smooth boundary restriction to L²(Γ).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems), 35J25, 35J67. arXiv math.AP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The space E holds the functions v in H¹ᐟ²(Ω) whose first partial derivatives extend to continuous linear functionals on H¹ᐟ²(Ω). Its norm is the H¹ᐟ² norm plus the dual norms of these derivatives. The trace on E is the continuous extension to E of the restriction of smooth functions to the boundary Γ, with values in L²(Γ).

**Problem.** Let Ω be a bounded Lipschitz domain in ℝᴺ with N ≥ 2, so its boundary Γ is locally the graph of a Lipschitz function. If u ∈ H¹ᐟ²(Ω) is harmonic and its trace on Γ is zero, then u = 0 in Ω.

**How the definition helps.** Restriction to Γ is continuous for the norm of E, so the trace on E exists and gives meaning to the zero boundary condition. The usual trace from H¹ᐟ²(Ω) into L²(Γ) is not bounded, so the smaller space E is needed (our own). The paper’s uniqueness theorem for harmonic functions then gives u = 0.

**Paper or page:** [Maximal regularity of Dirichlet problem for the Laplacian in Lipschitz domains](https://arxiv.org/abs/2509.08543v2). It says: “If u ∈ H¹⁄²(Ω) is harmonic and u = 0 on Γ, then u = 0 in Ω.”

**Sources:**

- [Chérif Amrouche, Mohand Moussaoui, Maximal regularity of Dirichlet problem for the Laplacian in Lipschitz domains, arXiv:2509.08543v2 (2025)](https://arxiv.org/abs/2509.08543v2)

### Normalizing by 1 − s makes fractional seminorms tend to gradient norms

**Remember:** The normalized Gagliardo integral multiplies ∫∫ \|u(x) − u(y)\|ᵖ/\|x − y\|ⁿ⁺ˢᵖ over Ω × Ω by (1 − s) for 0 &lt; s &lt; 1, 1 &lt; p &lt; ∞.

*Makes the theorem clean to state or prove.* MSC 46E35 (Sobolev spaces and other spaces of \`\`smooth'' functions, embedding theorems, trace theorems). arXiv math.FA, math.AP. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** For 0 &lt; s &lt; 1 and 1 &lt; p &lt; ∞, the Gagliardo integral of u is ∫∫\|u(x) − u(y)\|ᵖ/\|x − y\|ⁿ⁺ˢᵖ over Ω × Ω. The normalized Gagliardo integral of Bourgain, Brezis and Mironescu is 1 − s times this integral.

**Problem.** Let Ω be bounded and smooth, 1 &lt; p &lt; ∞ and u in Lᵖ(Ω). As s → 1, (1 − s) times the Gagliardo integral tends to K(n, p)∫\|∇u\|ᵖ when u ∈ W¹,ᵖ(Ω), and to infinity otherwise.

**How the definition helps.** For smooth u, u(x) − u(y) is close to ∇u(x)·(x − y) (our own). The integral of \|h\|ᵖ⁻ⁿ⁻ˢᵖ over the unit ball is \|𝕊ⁿ⁻¹\|/(p(1 − s)), so the factor 1 − s cancels this blow-up (our own). Without the factor, Brezis showed that the integral with s = 1 is finite only for constants on connected domains (our own).

**Paper or page:** [The Bourgain-Brézis-Mironescu formula in arbitrary bounded domains](https://arxiv.org/abs/2012.14505). It says: “If 1 &lt; p &lt; ∞ and f ∈ Lᵖ(Ω), lim s↗1 (1 − s) ∫Ω ∫\|x−y\|&lt;τd(x) \|f(y) − f(x)\|ᵖ/\|x − y\|ⁿ⁺ˢᵖ dy dx = Kₙ,ₚ ∫Ω \|∇f(x)\|ᵖ dx”

**Sources:**

- [H. Brezis, How to recognize constant functions. Connections with Sobolev spaces, Russian Mathematical Surveys 57 (2002) 693–708](https://doi.org/10.1070/RM2002v057n04ABEH000533)
- [The Bourgain-Brézis-Mironescu formula in arbitrary bounded domains (arXiv:2012.14505)](https://arxiv.org/abs/2012.14505)

### Upper gradients give Sobolev spaces on metric spaces that match classical ones

**Remember:** A Borel g ≥ 0 is an upper gradient of u if \|u(x) − u(y)\| ≤ ∫\_γ g on every rectifiable curve γ, and N¹,ᵖ is Lᵖ functions with g ∈ Lᵖ.

*Makes the theorem clean to state or prove.* MSC 46E36 (Sobolev (and similar kinds of) spaces of functions on metric spaces; analysis on metric spaces), 30L99. arXiv math.FA, math.MG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A Borel function g ≥ 0 is an upper gradient of u if \|u(x) − u(y)\| ≤ ∫\_γ g for every rectifiable curve γ from x to y. This uses only distances, curve lengths and a measure. The Newtonian space N¹,ᵖ consists of the u in Lᵖ that have an upper gradient in Lᵖ.

**Problem.** Take a Carnot group with its Carnot–Carathéodory distance and Haar measure, and 1 &lt; p &lt; ∞. Then N¹,ᵖ agrees with the horizontal Sobolev space W¹,ᵖ, defined by weak derivatives along the horizontal vector fields.

**How the definition helps.** Upper gradients need no derivative, so N¹,ᵖ is defined on any metric measure space, including a Carnot group with its Carnot–Carathéodory distance. The agreement theorem then lets results proved for Newtonian spaces apply to the horizontal Sobolev spaces. Shanmugalingam proved the case of ℝⁿ (our own remark).

**Paper or page:** [On some intrinsic differentiability properties for Absolutely continuous functions between Carnot groups and the Area formula](https://arxiv.org/abs/2405.05024v2). It says: “Let 1&lt;p&lt;∞ and Ω⊂𝔾 be an open set of a Carnot group 𝔾≡ℝⁿ. Then N¹,ᵖ𝔾(Ω)= W¹,ᵖ𝔾(Ω)”

**Sources:**

- [Andrea Pinamonti, Francesco Serra Cassano, Kilian Zambanini, On some intrinsic differentiability properties for absolutely continuous functions between Carnot groups and the area formula, arXiv:2405.05024 (2024)](https://arxiv.org/abs/2405.05024v2)
- [A. Pinamonti, F. Serra Cassano, K. Zambanini, On some intrinsic differentiability properties for absolutely continuous functions between Carnot groups and the area formula, J. Funct. Anal. 289 (2025) 110948](https://doi.org/10.1016/j.jfa.2025.110948)
- [N. Shanmugalingam, Newtonian spaces: an extension of Sobolev spaces to metric measure spaces, Rev. Mat. Iberoam. 16 (2000) 243–279](https://doi.org/10.4171/rmi/275)

### Keeping the scaling degree leaves only finitely many extensions of a distribution

**Remember:** The scaling degree of u at 0 is inf {ω ∈ ℝ : λ<sup>ω</sup> u(λ·) → 0 as λ ↓ 0 away from 0}, and its degree of divergence subtracts dimension n.

*Rules out counterexamples. Confidence: medium.* MSC 46F10 (Operations with distributions and generalized functions), 81T15. arXiv math.AP, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The scaling degree of a distribution u at zero measures how fast u blows up there. It is the infimum of the real ω with λ<sup>ω</sup> u(λ·) → 0 as λ ↓ 0, as distributions away from zero. The degree of divergence is the scaling degree minus the dimension n.

**Problem.** Let u be a distribution on ℝⁿ ∖ {0} with finite scaling degree at 0. Its extensions to ℝⁿ with the same scaling degree form a finite-dimensional affine space, a single point when the degree of divergence is negative.

**How the definition helps.** Two extensions differ by a distribution supported at zero, which is a finite sum of derivatives of δ (our own). A derivative of δ of order k has scaling degree n + k (our own). So keeping the scaling degree allows only orders k up to the degree of divergence, and none when it is negative (our own). Existence uses the scaling-degree extension theorem (our own).

**nLab:** [extension of distributions](https://ncatlab.org/nlab/show/extension+of+distributions), [scaling degree of a distribution](https://ncatlab.org/nlab/show/scaling+degree+of+a+distribution). It says: “However, if one requires that the scaling degree of the extended distribution at the given point is compatible with that of the original distribution, then there is only a finite set of possible extensions”

**Sources:**

- [Romeo Brunetti, Klaus Fredenhagen, Microlocal analysis and interacting quantum field theories: renormalization on physical backgrounds, Communications in Mathematical Physics 208 (2000) 623–661; arXiv:math-ph/9903028](https://arxiv.org/abs/math-ph/9903028)

### Colombeau algebras multiply distributions by keeping only smooth products

**Remember:** The special Colombeau algebra on Ω quotients smooth nets (u\_ε) with O(ε⁻ᴺ) derivatives on compact sets by those O(εᵐ) for all m.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46F30 (Generalized functions for nonlinear analysis (Rosinger, Colombeau, nonstandard, etc.)). arXiv math.FA, math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** On an open set Ω ⊆ ℝⁿ, the special Colombeau algebra is a quotient of nets (u\_ε) of smooth functions, indexed by 0 &lt; ε &lt; 1. A net is moderate if on each compact set every derivative is O(ε⁻ᴺ) for some N, and negligible if it is O(εᵐ) for every m. The algebra is the moderate nets modulo the negligible nets.

**Problem.** No associative algebra containing the distributions has unit 1, a Leibniz derivative extending theirs, and a product extending the product of continuous functions. The special Colombeau algebra has all of these once the product need only extend the product of smooth functions.

**How the definition helps.** Products and derivatives act on each smooth u\_ε, so the algebra has a Leibniz derivative, and constant nets keep smooth products (our own). Colombeau’s embedding theorem places the distributions inside it (our own). Schwartz’s impossibility theorem shows that continuous products cannot also be kept.

**Wikipedia:** [Colombeau algebra](https://en.wikipedia.org/wiki/Colombeau_algebra), [Distribution (mathematical analysis)](https://en.wikipedia.org/wiki/Distribution_%28mathematical_analysis%29). It says: “However, if one only wants to preserve the product of smooth functions instead such a construction becomes possible, as demonstrated first by Colombeau.”

**Sources:** none listed.

### The Gelfand transform is an arc-cover because each point of the spectrum is a factor of the target

**Remember:** The Gelfand transform maps a Banach ring R into the Banach product ∏ K(s) of complete residue fields over its Berkovich spectrum ℳ(R).

*True by definition.* MSC 46J05 (General theory of commutative topological algebras), 14G22, 54D35. arXiv math.AG, math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Gelfand transform of a Banach ring R is the map from R to the product of the residue fields K(s), taken over all points s of the Berkovich spectrum ℳ(R). It sends x to the tuple of its images x<sub>s</sub>. The product is taken among Banach rings: it holds the tuples whose norms ‖x<sub>s</sub>‖ have a bound that does not depend on s, and its norm is the supremum of these norms. Each K(s) is the complete field with a multiplicative norm that the point s defines.

**Problem.** For every Banach ring A, the Gelfand transform A → B is an arc-cover: the map ℳ(B) → ℳ(A) of Berkovich spectra is surjective. If A is analytic, which means that no residue field K(s) is discrete, then ℳ(B) is the Stone–Čech compactification of the set ℳ(A) with the discrete topology.

**How the definition helps.** A point s of ℳ(A) is the seminorm x ↦ ‖x<sub>s</sub>‖. Take the projection of B to the factor K(s) and then the norm of K(s). This is a point of ℳ(B), and it maps to s (our own step). So the map on spectra is surjective by the form of the target. The transform replaces a Banach ring by a product of fields and loses no point, and descent along arc-covers brings results back. The work is the description of ℳ(B). Proposition 3.11 of the paper shows that its points are the ultrafilters on the set ℳ(A), and that the residue fields of B are ultraproducts of the fields K(s).

**Wikipedia:** [Gelfand representation](https://en.wikipedia.org/wiki/Gelfand_representation). It says: “the map a ↦ â defines a norm-decreasing, unit-preserving algebra homomorphism from A to C<sub>0</sub>(Φ<sub>A</sub>)”

**Paper or page:** [Berkovich Motives, Example 3.6](https://arxiv.org/abs/2412.03382). It says: “As we will see, ℳ(B) agrees with the Stone-Čech compactification of the underlying discrete set of ℳ(A).”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)
- [V. G. Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields, Mathematical Surveys and Monographs 33, American Mathematical Society, 1990](https://doi.org/10.1090/surv/033)

### The spectrum of a Banach product of fields is the set of ultrafilters on the index set

**Remember:** The Banach product of complete multiplicatively normed fields K<sub>i</sub> is all uniformly bounded tuples (x<sub>i</sub>) under the norm sup<sub>i</sub> \|x<sub>i</sub>\|.

*Makes the theorem clean to state or prove.* MSC 46J05 (General theory of commutative topological algebras), 54D35, 03C20. arXiv math.AG, math.FA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Banach field is a field that is complete for a multiplicative norm. The Banach product of Banach fields K<sub>i</sub>, for i in a set I, is the ring of all families (x<sub>i</sub>) with x<sub>i</sub> in K<sub>i</sub> and with the norms \|x<sub>i</sub>\| bounded independently of i. Its norm is the supremum of the \|x<sub>i</sub>\|, and it is the product in the category of Banach rings (rings complete for a norm).

**Problem.** Let A be the Banach product of Banach fields K<sub>i</sub>, none of them with the discrete norm. Then the Berkovich spectrum ℳ(A), the space of bounded multiplicative seminorms on A, is the Stone–Čech compactification β(I) of the discrete set I, that is, the set of ultrafilters on I, and the residue field at an ultrafilter is the Banach ultraproduct of the K<sub>i</sub>. So A is totally disconnected, and if each K<sub>i</sub> is algebraically closed then so is each residue field.

**How the definition helps.** With bounded families, a partition of I into finitely many parts splits A as a finite product. So ℳ(A) maps to the inverse limit of the finite quotients of I, which is β(I). The fibre over an ultrafilter is the spectrum of a completed colimit of the products over the sets in the ultrafilter, and this ring is the Banach ultraproduct. The work is to show that the ultraproduct is a field, so that the fibre is one point. A nonzero element has norms bounded away from 0 on a set of the ultrafilter, so the inverses are bounded there. For algebraic closure, the proof lifts a monic equation to the product and picks a root of least norm in each K<sub>i</sub>.

**Wikipedia:** [Stone–Čech compactification](https://en.wikipedia.org/wiki/Stone%E2%80%93%C4%8Cech_compactification). It says: “if X is discrete, then it is possible to construct βX as the set of all ultrafilters on X, with the elements of X corresponding to the principal ultrafilters.”

**Paper or page:** [Berkovich Motives, Proposition 3.11](https://arxiv.org/abs/2412.03382). It says: “For any x ∈ ℳ(A) = β(I), the Banach field K(x) is a corresponding Banach ultraproduct of the Banach fields K<sub>i</sub>.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### Soft inductive limits make separable nuclear operator systems limits of matrices

**Remember:** An operator system S is nuclear when its identity factors within ε on finite sets via unital completely positive maps S → Mₙ → S.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46L07 (Operator spaces and completely bounded maps), 18A30. arXiv math.OA, math.FA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An operator system S, a unital self-adjoint space of bounded operators, is nuclear if its identity map factors approximately through matrix algebras (our own). That is, for every finite F ⊆ S and ε &gt; 0 there are unital completely positive maps u: S → Mₙ and v: Mₙ → S. They must satisfy ‖v(u(x)) − x‖ &lt; ε for every x ∈ F.

**Problem.** Every nuclear operator system is a soft inductive limit of matrix algebras. A separable operator system is nuclear exactly when it is an inductive limit of matrix algebras.

**How the definition helps.** The approximate factorizations through matrices supply the maps of the soft inductive system (our own). The paper’s construction makes these maps compatible (our own), and in the separable case an argument of Ding and Peterson gives an ordinary inductive limit.

**Paper or page:** [Soft inductive limits of operator systems and a noncommutative Lazar-Lindenstrauss theorem](https://arxiv.org/abs/2510.02019), [Soft inductive limits of operator systems and a noncommutative Lazar-Lindenstrauss theorem](https://arxiv.org/abs/2510.02019), [Soft inductive limits of operator systems and a noncommutative Lazar-Lindenstrauss theorem](https://arxiv.org/abs/2510.02019). It says: “we utilize an argument of Ding and Peterson to show that a separable operator system is nuclear if and only if it is an inductive limit of matrix algebras, generalizing a classic Theorem of Lazar and Lindenstrauss”

**Sources:**

- [Kristin Courtney, Niklas Galke, Lauritz van Luijk, Alexander Stottmeister, Soft inductive limits of operator systems and a noncommutative Lazar-Lindenstrauss theorem, arXiv:2510.02019 (2025)](https://arxiv.org/abs/2510.02019)

### Countable approximate units make Morita equivalence the same as stable isomorphism

**Remember:** A C\*-algebra A is σ-unital if it has a countable approximate unit: positive contractions eₙ with ‖eₙa − a‖ → 0 for all a ∈ A.

*Rules out counterexamples.* MSC 46L08 (C<sup>\*-modules</sup>), 46L80. arXiv math.OA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A C\*-algebra A is σ-unital if it has a countable approximate unit. This is a sequence of positive contractions eₙ in A with ‖eₙa − a‖ → 0 for every a ∈ A.

**Problem.** Two σ-unital C\*-algebras A and B are strongly Morita equivalent exactly when A ⊗ 𝒦 ≅ B ⊗ 𝒦. Here 𝒦 is the algebra of compact operators on a separable infinite-dimensional Hilbert space.

**How the definition helps.** A countable approximate unit makes the Morita bimodule countably generated, which is what the Brown–Green–Rieffel stabilization theorem needs (our own). Without it the result fails: for nonseparable H, 𝒦(H) and ℂ are strongly Morita equivalent through H, but only the stabilization of ℂ is separable (our own).

**Paper or page:** [Refinement of Higher-Rank Graph Reduction](https://arxiv.org/abs/2211.17156). It says: “Let 𝔸₁ and 𝔸₂ be C\*-algebras with countable approximate identities. Then 𝔸₁ ⊗ 𝒦 ≅ 𝔸₂ ⊗ 𝒦 if and only if 𝔸₁ is Morita equivalent to 𝔸₂”

**Sources:**

- [Lawrence G. Brown, Philip Green and Marc A. Rieffel, Stable isomorphism and strong Morita equivalence of C\*-algebras, Pacific Journal of Mathematics 71 (1977) 349–363](https://doi.org/10.2140/pjm.1977.71.349)

### Selfless C\*-algebras with a trace are simple with strict comparison

**Remember:** A C\*-probability space (A,ρ) with A ≠ ℂ and faithful GNS is selfless if its reduced free product with (C\*ᵣ(F∞),τ) embeds state-preservingly over A into an ultrapower.

*Makes the theorem clean to state or prove.* MSC 46L09 (Free products of C<sup>\*-algebras</sup>), 46L35, 46L54. arXiv math.OA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A C\*-probability space (A,ρ), a unital C\*-algebra with a state, is selfless if an ultrapower of it already contains a free partner for A. Precisely, A ≠ ℂ, the GNS representation of ρ is faithful, and the reduced free product of (A,ρ) with (C\*ᵣ(F∞),τ) embeds into an ultrapower of (A,ρ). The embedding must preserve the states and restrict to the diagonal embedding on A.

**Problem.** If (A, ρ) is selfless and ρ is a trace, then A is simple and ρ is its unique tracial state. Moreover A has stable rank one and strict comparison.

**How the definition helps.** Selflessness supplies, inside an ultrapower, elements free from A, and such free elements drive the regularity arguments (our own). The paper’s structural theorem for tracial selfless algebras then gives simplicity, the unique trace, stable rank one and strict comparison (our own).

**Paper or page:** [Selfless C\*-algebras](https://arxiv.org/abs/2309.14188), [Selfless C\*-algebras](https://arxiv.org/abs/2309.14188), [Strict comparison in reduced group C\*-algebras](https://arxiv.org/abs/2412.06031). It says: “In particular, A is a simple C\*-algebra that is either traceless, if ρ is not a trace, or such that ρ is the unique tracial state on A.”

**Sources:**

- [Leonel Robert, Selfless C\*-algebras, arXiv:2309.14188 (2023)](https://arxiv.org/abs/2309.14188)
- [Leonel Robert, Selfless C\*-algebras, Adv. Math. (2025)](https://doi.org/10.1016/j.aim.2025.110409)
- [Tattwamasi Amrutam, David Gao, Srivatsav Kunnawalkam Elayavalli, Gregory Patchell, Strict comparison in reduced group C\*-algebras, arXiv:2412.06031 (2024)](https://arxiv.org/abs/2412.06031)

### Bounded natural transformations give Hilbert spaces infinite direct sums

**Remember:** A natural transformation t between W\*-functors is bounded when a single constant C bounds every component norm ‖tₓ‖ ≤ C.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46L10 (General theory of von Neumann algebras), 46L05, 18D20. arXiv math.OA, math.CT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A natural transformation t between W\*-functors F, G is bounded if one finite constant C bounds every component: ‖tₓ‖ ≤ C for every object X.

**Problem.** In the bicategory of W\*-categories, W\*-functors and bounded natural transformations, the category of Hilbert spaces has infinite direct sums defined by a universal property.

**How the definition helps.** The uniform bound is the one infinite direct sums need, since a family of operators Tᵢ gives a bounded operator ⊕Tᵢ exactly when sup‖Tᵢ‖ &lt; ∞ (our own). With bounded natural transformations as 2-morphisms (our own), the Hilbert direct sum satisfies the direct-sum universal property, as the nLab states.

**nLab:** [W\*-category](https://ncatlab.org/nlab/show/W%2A-category), [C-star-category](https://ncatlab.org/nlab/show/C-star-category). It says: “In particular, in this bicategory, the category of Hilbert spaces has infinite direct sums (generalizing the definition of a biproduct to infinite families of objects)”

**Sources:**

- [P. Ghez, R. Lima, J. E. Roberts, W\*-categories, Pacific Journal of Mathematics 120 (1985) 79–109](https://doi.org/10.2140/pjm.1985.120.79)

### Trace logarithms recover Mahler measure

**Remember:** The Fuglede–Kadison determinant of T under normalized trace τ is Δ(T) = lim<sub>ε↓0</sub> exp(τ(log(√(T\*T) + εI))).

*True by definition.* MSC 46L10 (General theory of von Neumann algebras), 11R06. arXiv math.OA, math.NT. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The Fuglede–Kadison determinant of an operator T in a finite von Neumann algebra with normalized trace τ is the exponential of the trace of log\|T\|, where \|T\| = √(T\*T). To allow a kernel, one takes Δ(T) = lim<sub>ε↓0</sub> exp(τ(log(\|T\|+εI))).

**Problem.** Let P be a nonzero Laurent polynomial in n variables, and let T be P with each variable replaced by the corresponding shift on ℓ²(ℤⁿ). With the trace given by the diagonal entry at the origin, Δ(T) = exp(m(P)), where m(P) is the average of log\|P\| over the torus 𝕋ⁿ.

**How the definition helps.** Fourier transform turns each shift into multiplication by a circle coordinate and the trace into the torus average, so \|T\| becomes multiplication by \|P\| (our own). The trace of log(\|T\|+ε) is then the torus average of log(\|P\|+ε) (our own). Monotone convergence and integrability of log\|P\| let ε go to zero (our own).

**Wikipedia:** [Fuglede−Kadison determinant](https://en.wikipedia.org/wiki/Fuglede%E2%88%92Kadison_determinant). It says: “Then the Fuglede−Kadison determinant of X is defined as Δ(X) ≔ exp τ(log (X\*X)¹⁄²),”

**Sources:**

- [Deninger, Mahler measures and Fuglede-Kadison determinants](https://noah.nrw/ulbmshsnoah/download/pdf/4297304)

### Eigenstates make every spectral value of a self-adjoint element an eigenvalue

**Remember:** An eigenstate of x with eigenvalue λ is a positive unital functional E satisfying E(yx) = λE(y) for all y, or equivalently E((x − λ)\*(x − λ)) = 0.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46L30 (States of selfadjoint operator algebras), 47A10. arXiv math.OA, math.FA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A state on a unital C\*-algebra is a positive linear functional E with E(1) = 1. An eigenstate of x with eigenvalue λ is a state E that sees x as the scalar λ: E(yx) = λE(y) for every y. Equivalently, E((x − λ)\*(x − λ)) = 0.

**Problem.** If x is a self-adjoint element of a unital C\*-algebra, then every point of its spectrum is the eigenvalue of some eigenstate of x.

**How the definition helps.** For λ in the spectrum, evaluation at λ is a state on C\*(1,x) by continuous functional calculus, and it kills (x − λ)\*(x − λ) (our own). Any extension to a state on the whole algebra keeps this zero, which is the eigenstate condition (our own).

**Paper or page:** [Eigenstates of C\*-Algebras](https://arxiv.org/abs/2102.07049), [Eigenstates of C\*-Algebras](https://arxiv.org/abs/2102.07049). It says: “We introduce the notion of eigenstate of an operator in an abstract C\*-algebra, and prove several properties. Most significantly, if the operator is self-adjoint, then every element of its spectrum has a corresponding eigenstate.”

**Sources:**

- [Luther Rinehart, Eigenstates of C\*-Algebras, arXiv:2102.07049 (2021)](https://arxiv.org/abs/2102.07049)

### Viewing GNS as a weak natural transformation makes it a left adjoint

**Remember:** A lax natural transformation between category-valued functors F, G gives T<sub>A</sub>: F(A) → G(A) and coherent comparisons G(f)T<sub>A</sub> ⇒ T<sub>B</sub> F(f).

*Makes the theorem clean to state or prove.* MSC 46L30 (States of selfadjoint operator algebras), 18N10. arXiv math.OA, math.CT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A lax natural transformation between two functors F and G into categories gives a functor T<sub>A</sub>: F(A) → G(A) for each object A. For each arrow f: A → B it also gives a comparison G(f)T<sub>A</sub> ⇒ T<sub>B</sub> F(f), which need not be an isomorphism. The comparisons are identities on identity arrows and compatible with composites.

**Problem.** Restricting a representation of a C\*-algebra to a unit vector gives a state, and the GNS construction builds a representation from a state. Viewed as a lax natural transformation in a suitable 2-category, the GNS construction is left adjoint to this restriction.

**How the definition helps.** Changing the algebra can change the Hilbert space that a vector generates (our own). So the GNS construction commutes with a change of algebra only up to comparison maps, which a lax natural transformation allows (our own). The paper proves the universal property of the GNS construction in this 2-category, with the comparison maps fitting together.

**Paper or page:** [From observables and states to Hilbert space and back: a 2-categorical adjunction](https://arxiv.org/abs/1609.08975v2). It says: “To properly formulate this adjoint, it must be viewed as a weak natural transformation, a 1-morphism in a suitable 2-category, rather than as a functor between categories.”

**Sources:**

- [Arthur J. Parzygnat, From observables and states to Hilbert space and back: a 2-categorical adjunction, arXiv:1609.08975v2 (2018)](https://arxiv.org/abs/1609.08975v2)
- [Arthur J. Parzygnat, From Observables and States to Hilbert Space and Back: A 2-Categorical Adjunction, Applied Categorical Structures 26(6), 1123–1157 (2018)](https://doi.org/10.1007/s10485-018-9522-6)

### Intersecting the modular spectra over all states gives an invariant that sorts type III factors

**Remember:** Connes's invariant S(M) is the intersection of the spectra of modular operators Δ\_φ over all faithful normal semifinite weights φ on M.

*True by definition.* MSC 46L36 (Classification of factors), 46L10. arXiv math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Each faithful normal semifinite weight φ on a von Neumann algebra M, for example a faithful normal state, has a modular operator Δ<sub>φ</sub>. It is a positive operator, and conjugation with its powers Δ<sub>φ</sub><sup>it</sup> is the modular flow. Connes's invariant S(M) is the intersection of the spectra of the operators Δ<sub>φ</sub> over all such φ.

**Problem.** S(M) depends only on M. If M is a factor, the nonzero part of S(M) is a closed subgroup of the positive real numbers under multiplication, and 0 lies in S(M) exactly when M is of type III. So a type III factor has exactly one of three forms: S(M) = {0, 1} (type III<sub>0</sub>), S(M) = {0} ∪ {λ<sup>n</sup> : n ∈ ℤ} for one λ with 0 &lt; λ &lt; 1 (type III<sub>λ</sub>), or S(M) = \[0, ∞) (type III<sub>1</sub>).

**How the definition helps.** The spectrum of one Δ<sub>φ</sub> changes with φ, but an intersection over all φ makes no choice, so S(M) is an invariant of M by definition. The usual way to get an invariant is to fix one state and prove that the result does not depend on it; Connes did this for his invariant T(M), the set of t for which σ<sub>t</sub> is inner, with his cocycle theorem (our own). Here the work moves into Connes's theorems that 0 lies in S(M) exactly for type III and that the nonzero part is a closed group; the group property uses that two modular flows differ by a cocycle of unitaries (our own). A closed subgroup of the positive real numbers is {1}, the powers of one λ, or all of them, and this gives the three types.

**Wikipedia:** [Von Neumann algebra](https://en.wikipedia.org/wiki/Von_Neumann_algebra), [Tomita–Takesaki theory](https://en.wikipedia.org/wiki/Tomita%E2%80%93Takesaki_theory). It says: “The Connes spectrum is a closed subgroup of the positive reals, so these are the only possibilities.”

**Sources:**

- [Alain Connes, Une classification des facteurs de type III, Annales scientifiques de l'École normale supérieure 6 (1973) 133–252](https://doi.org/10.24033/asens.1247)

### Takesaki duality writes every type III factor as an algebra with a trace crossed with ℝ

**Remember:** The crossed product M ⋊ ℝ is generated by M and unitaries implementing modular flow σ, with dual ℝ-action θ fixing M and multiplying them by phases.

*Makes the theorem clean to state or prove.* MSC 46L36 (Classification of factors), 46L55, 46L10. arXiv math.OA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For a von Neumann algebra M with modular flow σ, the crossed product N = M ⋊ ℝ by σ is generated by M and unitaries that implement σ. It carries the dual action θ of ℝ, which fixes M and multiplies those unitaries by phases. B(L<sup>2</sup>(ℝ)) is the algebra of all bounded operators on L<sup>2</sup>(ℝ).

**Problem.** Every type III factor M with separable predual is isomorphic to N ⋊ ℝ, where N is a von Neumann algebra of type II<sub>∞</sub> with a faithful normal semifinite trace τ, and the action θ of ℝ scales the trace: τ∘θ<sub>s</sub> = exp(−s)τ.

**How the definition helps.** Takesaki's duality theorem says that the second crossed product N ⋊ ℝ, taken with θ, is isomorphic to M ⊗ B(L<sup>2</sup>(ℝ)). A type III factor with separable predual is isomorphic to M ⊗ B(L<sup>2</sup>(ℝ)), because all its nonzero projections are equivalent (our own). So M ≅ N ⋊ ℝ, and N has a trace that θ scales (our own). The work moves into the duality theorem and into the trace on N. The gain is that a question about a type III factor becomes a question about a flow that scales a trace.

**Wikipedia:** [Von Neumann algebra](https://en.wikipedia.org/wiki/Von_Neumann_algebra), [Crossed product](https://en.wikipedia.org/wiki/Crossed_product). It says: “In particular, any type III factor can be written in a canonical way as the crossed product of a type II∞ factor and the real numbers.”

**Sources:**

- [Masamichi Takesaki, Duality for crossed products and the structure of von Neumann algebras of type III, Acta Mathematica 131 (1973) 249–310](https://doi.org/10.1007/BF02392041)
- [Alain Connes, Une classification des facteurs de type III, Annales scientifiques de l'École normale supérieure 6 (1973) 133–252](https://doi.org/10.24033/asens.1247)

### Defining the index of a subfactor by a real-valued dimension lets it take the values 4cos<sup>2</sup>(π/n)

**Remember:** For type II<sub>1</sub> factors N ⊂ M, the subfactor index \[M:N\] is the tracial dimension dim<sub>N</sub>(L<sup>2</sup>(M)) of M completed under ⟨a, b⟩ = tr(b\*a).

*Makes the theorem clean to state or prove.* MSC 46L37 (Subfactors and their classification), 46L10. arXiv math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A type II<sub>1</sub> factor is an infinite-dimensional factor with a tracial state; the tracial state tr is unique. The trace gives each Hilbert space on which M acts a dimension dim<sub>M</sub> in \[0, ∞\], which can be any non-negative real value. For a type II<sub>1</sub> factor N inside M, the index \[M:N\] is dim<sub>N</sub>(L<sup>2</sup>(M)), where L<sup>2</sup>(M) is the completion of M in the inner product ⟨a, b⟩ = tr(b\*a). For the von Neumann algebras of a group and a subgroup, when both are factors, this is the usual index of the subgroup.

**Problem.** The index of a subfactor of a type II<sub>1</sub> factor is either 4cos<sup>2</sup>(π/n) for an integer n ≥ 3, or a real number that is at least 4, and every one of these values occurs (Jones).

**How the definition helps.** A count of cosets cannot give 4cos<sup>2</sup>(π/5) = 2.618…, so the theorem needs a dimension with real values, and the trace gives one (our own). The proof builds a tower of factors with projections e<sub>1</sub>, e<sub>2</sub>, … that satisfy the Temperley–Lieb relations with the parameter λ = 1/\[M:N\]: e<sub>i</sub> e<sub>i±1</sub> e<sub>i</sub> = λe<sub>i</sub>, and e<sub>i</sub> e<sub>j</sub> = e<sub>j</sub> e<sub>i</sub> when \|i − j\| ≥ 2. The trace must be positive on the algebra that they generate, and this allows only the listed values. The work is in this positivity argument.

**Wikipedia:** [Subfactor](https://en.wikipedia.org/wiki/Subfactor). It says: “The index \[M:N\] of a subfactor N is defined to be dim<sub>N</sub>(L<sup>2</sup>(M)).”

**Sources:**

- [V. F. R. Jones, Index for subfactors, Inventiones Mathematicae 72 (1983) 1–25](https://doi.org/10.1007/BF01389127)

### A trace gives every state a density operator, so entropy is defined on factors of type I and II but not on type III

**Remember:** A trace τ ≥ 0 is additive with τ(ca) = cτ(a) and τ(a\*a) = τ(aa\*); type I and II factors have a faithful normal semifinite trace, type III none.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46L51 (Noncommutative measure and integration), 46L10, 81P17. arXiv math.OA, quant-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A trace on a von Neumann algebra is an additive map τ from its positive elements to \[0, ∞\] with τ(ca) = cτ(a) for c ≥ 0 and τ(a\*a) = τ(aa\*). A factor is a von Neumann algebra whose centre is the scalars. A factor of type I or II has a faithful normal trace that is finite on enough elements (a semifinite trace); a factor of type III has none.

**Problem.** On a factor with a faithful normal semifinite trace τ, each normal state φ has a unique density operator ρ ≥ 0, possibly unbounded, with φ(a) = τ(ρa). So the entropy S(φ) = −τ(ρ log ρ) is defined whenever this trace converges. If τ is replaced by cτ, the density operator becomes ρ/c and every entropy increases by log c, so differences of entropy do not depend on the choice of trace.

**How the definition helps.** The trace plays the part of the sum of the diagonal entries of a matrix, and the density operator is the derivative of the state with respect to the trace, in the sense of the Radon–Nikodym theorem (our own). On a type II<sub>∞</sub> factor the trace is unique only up to a positive factor, and no choice is natural, so only differences of entropy have a meaning (our own). On a type III factor the only trace is infinite on every nonzero positive element, so no state has a density operator. The work moves into the Radon–Nikodym theorem for traces (our own).

**Wikipedia:** [Von Neumann algebra](https://en.wikipedia.org/wiki/Von_Neumann_algebra), [Von Neumann entropy](https://en.wikipedia.org/wiki/Von_Neumann_entropy). It says: “A factor of type II∞ has a semifinite trace, unique up to rescaling, and the set of traces of projections is \[0,∞\].”

**Sources:**

- [I. E. Segal, A note on the concept of entropy, Journal of Mathematics and Mechanics 9 (1960) 623–629](https://doi.org/10.1512/iumj.1960.9.59036)
- [Edward Witten, Gravity and the crossed product, Journal of High Energy Physics 2022 (2022) 8](https://doi.org/10.1007/JHEP10(2022)008)

### With the trace of a type II<sub>1</sub> factor normalized to 1, the trace is the state of greatest entropy

**Remember:** In a type II<sub>1</sub> factor with unique tracial state tr, a normal state φ(a) = tr(ρa) with ρ ≥ 0 and tr(ρ) = 1 has entropy S(φ) = −tr(ρ log ρ).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46L51 (Noncommutative measure and integration), 81P17. arXiv math.OA, hep-th. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A type II<sub>1</sub> factor has a unique tracial state tr, a normal state with tr(ab) = tr(ba). Each normal state φ has a density operator ρ ≥ 0 with φ(a) = tr(ρa) and tr(ρ) = 1, and its entropy is S(φ) = −tr(ρ log ρ). In the algebra of N × N matrices with the usual trace, which has trace N on the identity, the same formula gives entropies from 0 to log N.

**Problem.** On a type II<sub>1</sub> factor, S(φ) ≤ 0 for every normal state φ, and S(φ) = 0 only for φ = tr. So the tracial state is the unique state of greatest entropy.

**How the definition helps.** Because tr(1) = 1, the distribution of ρ under tr is a probability measure with mean tr(ρ) = 1. Jensen's inequality for the strictly convex function x log x then gives tr(ρ log ρ) ≥ 0, with equality only for ρ = 1 (our own). In the N × N matrices with the trace divided by N, the entropy is the usual entropy minus log N, so its greatest value is 0 for every N (our own). The usual greatest value log N has no limit as N grows, but the normalized one does, so only the normalized entropy gives a statement that makes sense on a type II<sub>1</sub> factor (our own). The work moves into the existence of the tracial state and of density operators. Chandrasekaran, Longo, Penington and Witten use this to say that empty de Sitter space is the state of greatest entropy (our own).

**Wikipedia:** [Von Neumann entropy](https://en.wikipedia.org/wiki/Von_Neumann_entropy), [Von Neumann algebra](https://en.wikipedia.org/wiki/Von_Neumann_algebra). It says: “S(ρ) is maximal and equal to ln N for a maximally mixed state, N being the dimension of the Hilbert space.”

**Sources:**

- [Venkatesa Chandrasekaran, Roberto Longo, Geoff Penington, Edward Witten, An algebra of observables for de Sitter space, Journal of High Energy Physics 2023 (2023) 82](https://doi.org/10.1007/JHEP02(2023)082)
- [I. E. Segal, A note on the concept of entropy, Journal of Mathematics and Mechanics 9 (1960) 623–629](https://doi.org/10.1512/iumj.1960.9.59036)

### A quantum Bayesian inverse is a disintegration exactly for deterministic maps

**Remember:** A unital completely positive map F: B → A is ω-a.e. deterministic if F(bc)p = F(b)F(c)p for all b, c ∈ B and support projection p of ω.

*Makes the theorem clean to state or prove.* MSC 46L53 (Noncommutative probability and statistics), 46L30, 81P45. arXiv math.OA, quant-ph. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let F: B → A be a unital completely positive map and ω a state on A with support projection p. The map F is ω-almost everywhere deterministic if it preserves products wherever ω can see. In symbols, F(bc)p = F(b)F(c)p for all b, c ∈ B.

**Problem.** Let F be a completely positive unital map of finite-dimensional C\*-algebras with a Bayesian inverse G, a reverse map that satisfies a quantum Bayes rule. Then G is a disintegration, a reverse map that undoes F almost everywhere, exactly when F is ω-almost everywhere deterministic.

**How the definition helps.** Deterministic maps are the quantum version of functions, and the support projection keeps only the part of the product law that ω can detect (our own). The paper’s equivalence theorem shows that this holds exactly when an existing Bayesian inverse is a disintegration.

**Paper or page:** [Inverses, disintegrations, and Bayesian inversion in quantum Markov categories](https://arxiv.org/abs/2001.08375v3). It says: “Then F is ω-a.e. deterministic if and only if G is a disintegration of (F, ω, ξ).”

**Sources:**

- [Arthur J. Parzygnat, Inverses, disintegrations, and Bayesian inversion in quantum Markov categories, arXiv:2001.08375v3 (2020)](https://arxiv.org/abs/2001.08375v3)

### Non-commutative disintegrations are unique once differences on null parts are ignored

**Remember:** Two maps G, H into B agree ξ-almost everywhere if G(a)p = H(a)p for all a, where p is the smallest projection with ξ(p) = 1.

*Rules out counterexamples.* MSC 46L53 (Noncommutative probability and statistics), 46L30, 81P45. arXiv math.OA, quant-ph. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let ξ be a state on a finite-dimensional C\*-algebra B, with support projection p, the smallest projection with ξ(p) = 1. Two maps G and H into B agree ξ-almost everywhere if they agree wherever ξ can see. In symbols, G(a)p = H(a)p for every input a.

**Problem.** In finite dimensions, a disintegration is a reverse map that undoes a state-preserving map almost everywhere. Any two disintegrations of the same map and states agree ξ-almost everywhere.

**How the definition helps.** Two classical conditional rules can differ at a zero-probability outcome, so literal uniqueness fails, and cutting down by the support projection ignores exactly those differences (our own). The quoted uniqueness theorem gives agreement on the support.

**Paper or page:** [Non-commutative disintegrations: existence and uniqueness in finite dimensions](https://arxiv.org/abs/1907.09689v2). It says: “We prove non-commutative disintegrations are a.e. unique whenever they exist.”

**Sources:**

- [Arthur J. Parzygnat, Benjamin P. Russo, Non-commutative disintegrations: existence and uniqueness in finite dimensions, arXiv:1907.09689v2 (2021), J. Noncommut. Geom. 17 (2023), no. 3, pp. 899-955](https://arxiv.org/abs/1907.09689v2)

### Relative modular entropy is nonnegative

**Remember:** For faithful states φ, ψ represented by ξ, η in the standard cone, Araki relative entropy is ∫ −log λ dμ(λ) for ξ's spectral measure μ of S\*S with S closing xξ ↦ x\*η.

*True by definition.* MSC 46L53 (Noncommutative probability and statistics), 46L10. arXiv math.OA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Represent faithful normal states φ and ψ of a von Neumann algebra M by unit vectors ξ and η in its standard positive cone. The relative modular operator is S\*S, where S is the closure of the antilinear map xξ ↦ x\*η. The Araki relative entropy is ∫ −log λ dμ(λ), where μ is the spectral measure of S\*S in the vector ξ.

**Problem.** The Araki relative entropy of any faithful normal state relative to another is nonnegative, even when it is infinite.

**How the definition helps.** The measure μ is a probability measure with mean ‖Sξ‖² = ‖η‖² = 1 (our own). So integrating −log λ ≥ 1 − λ gives a nonnegative value, possibly infinite (our own).

**nLab:** [relative entropy](https://ncatlab.org/nlab/show/relative+entropy). It says: “is the relative modular operator of any cyclic and separating vector representatives”

**Sources:**

- [Huzihiro Araki, Relative Entropy of States of von Neumann Algebras](https://doi.org/10.2977/prims/1195191148)

### Trace tests give entropy monotonicity

**Remember:** The entropy of a normal state ω relative to a faithful normal tracial state τ on M is sup {ω(h) − log τ(exp h) : h = h\* ∈ M}.

*True by definition.* MSC 46L53 (Noncommutative probability and statistics). arXiv math.OA. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let τ be a faithful normal tracial state on a von Neumann algebra M. The entropy of a normal state ω relative to τ is the best score over a set of tests. It is the supremum of ω(h) − log τ(exp h) over self-adjoint h ∈ M.

**Problem.** Let N be a unital von Neumann subalgebra of M. If ω has finite entropy, restricting both ω and τ to N cannot increase that entropy.

**How the definition helps.** Restricting to N keeps only the tests h ∈ N, and for those ω(h) and τ(exp h) do not change, so the supremum cannot grow (our own). The variational theorem identifies this supremum with τ(D log D), where the density D satisfies ω(a) = τ(Da).

**Paper or page:** [Variational formulae for entropy-like functionals for states in von Neumann algebras](https://arxiv.org/abs/2510.07605v1). It says: “ω(h) − log τ(eʰ)”

**Sources:** none listed.

### Condition (L) is exactly what Cuntz–Krieger uniqueness needs

**Remember:** A generalized Boolean dynamical system satisfies Condition (L) if its topological graph has no nonempty open set of base points of cycles without entrances.

*Rules out counterexamples.* MSC 46L55 (Noncommutative dynamical systems), 46L05, 05C20. arXiv math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A generalized Boolean dynamical system is a Boolean algebra with a family of actions indexed by labels, and it generalizes a directed graph. It satisfies Condition (L) if, in its associated topological graph, no nonempty open set of vertices consists of base points of cycles without entrances.

**Problem.** Under Condition (L), a \*-homomorphism from the system’s C\*-algebra is injective if it kills no generating projection pₐ for nonempty A. Conversely, if this test holds for every \*-homomorphism, Condition (L) holds.

**How the definition helps.** Cycles without entrances break the simple injectivity test, and Condition (L) stops their base points from filling a nonempty open set (our own). Theorem 3.6 shows that the condition is also necessary. One vertex with one loop gives C(𝕋), and restriction to a closed arc is not injective but keeps the vertex projection nonzero (our own example).

**Wikipedia:** [https://en.wikipedia.org/wiki/Graph<sub>C</sub>\*-algebra](https://en.wikipedia.org/wiki/https%3A//en.wikipedia.org/wiki/Graph_C%2A-algebra). It says: “Let E be a graph satisfying Condition (L), and let C\*(E) be the associated graph C\*-algebra.”

**Paper or page:** [A Cuntz--Krieger Uniqueness theorem for C\*-algebras of relative generalized Boolean dynamical systems](https://arxiv.org/abs/2305.09232). It says: “(1) (ℬ,ℒ,θ) satisfies Condition (L). (2) If C is C\*-algebra and ρ : C\*(ℬ,ℒ,θ,ℐα) → C is a \*-homomorphism, then ρ is injective if and only if ρ(pA) ≠ 0 for each A ∈ ℬ∖{∅}.”

**Sources:**

- [Toke Meier Carlsen, Eun Ji Kang, A Cuntz–Krieger Uniqueness theorem for C\*-algebras of relative generalized Boolean dynamical systems, arXiv:2305.09232 (2023)](https://arxiv.org/abs/2305.09232)
- [Alex Kumjian, David Pask, Iain Raeburn, Jean Renault, Graphs, groupoids, and Cuntz–Krieger algebras, J. Funct. Anal. (1997)](https://doi.org/10.1006/jfan.1996.3001)

### Effectiveness excludes group isotropy and makes ideals meet the diagonal

**Remember:** An étale groupoid G with local homeomorphism source s and range r is effective when the interior of {g ∈ G : s(g) = r(g)} is the unit space.

*Rules out counterexamples.* MSC 46L55 (Noncommutative dynamical systems), 22A22, 46L05. arXiv math.OA, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An étale groupoid is a groupoid G whose source map s and range map r are local homeomorphisms. It is effective if the interior of {g ∈ G : s(g) = r(g)} is the unit space. So no open set of loops contains anything beyond units.

**Problem.** Let G be an effective, locally compact Hausdorff étale groupoid. Then every nonzero ideal of the reduced C\*-algebra C\*ᵣ(G), the completion in its regular representation, contains a nonzero function on the unit space.

**How the definition helps.** Effectiveness removes cases like the group ℤ over one point, where the conclusion fails. There C\*(ℤ) ≅ C(𝕋), and the ideal of functions vanishing at 1 contains no nonzero constant (our own). With these cases removed, the quoted theorem shows that every nonzero ideal meets C₀(G⁽⁰⁾).

**Paper or page:** [Some results regarding the ideal structure of C\*-algebras of étale groupoids](https://arxiv.org/abs/2211.06126). It says: “If G is effective, then every nontrivial ideal of C\*<sub>r</sub>(G) contains a nonzero element of C₀(G⁽⁰⁾).”

**Sources:**

- [Jean Renault, A Groupoid Approach to C\*-Algebras, Lecture Notes in Mathematics 793, Springer (1980)](https://doi.org/10.1007/BFb0091072)

### Groupoid equivalence makes the Kronecker flow algebra Morita equivalent to A(θ)

**Remember:** The Kronecker flow on 𝕋² sends (x,y) to (x+t, y+θt) with algebra C(𝕋²) ⋊ ℝ, and a complete transversal is a closed curve across flow lines meeting every orbit.

*True by definition. Confidence: medium.* MSC 46L55 (Noncommutative dynamical systems), 46L85, 57R30. arXiv math.OA, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Kronecker flow of slope θ on the torus 𝕋² = ℝ²/ℤ² sends (x,y) to (x+t, y+θt) at time t. Its C\*-algebra is the crossed product C(𝕋²) ⋊ ℝ. A complete transversal of the flow is a closed curve across the flow lines that meets every orbit.

**Problem.** For irrational θ, the C\*-algebra C(𝕋²) ⋊ ℝ of the Kronecker flow is Morita equivalent to the noncommutative torus A(θ) = C(𝕋) ⋊ ℤ.

**How the definition helps.** The circle x = 0 is a complete transversal, and the first return map to it is y ↦ y + θ modulo one (our own). Reducing the flow groupoid to this transversal gives an equivalent groupoid, the rotation by θ on the circle (our own). The groupoid equivalence theorem then makes the two C\*-algebras Morita equivalent, and the rotation’s crossed product is A(θ) (our own).

**nLab:** [noncommutative torus](https://ncatlab.org/nlab/show/noncommutative+torus). It says: “The following Lie groupoid is Morita equivalent to the above Lie groupoid: take the groupoid quotient of U(1)² (i.e., a torus) by the action of the Lie group R of real numbers”

**Sources:**

- [Marc A. Rieffel, Strong Morita equivalence of certain transformation group C\*-algebras, Mathematische Annalen 222 (1976)](https://doi.org/10.1007/BF01418238)

### Groupoid equivalence makes the symmetric imprimitivity theorem a one-line check

**Remember:** An equivalence of topological groupoids Γ, Λ is a space Z with commuting free proper left Γ- and right Λ-actions inducing Z/Λ ≅ Γ⁽⁰⁾ and Γ∖Z ≅ Λ⁽⁰⁾.

*True by definition.* MSC 46L55 (Noncommutative dynamical systems), 22A22, 46L08. arXiv math.OA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** An equivalence between topological groupoids Γ and Λ is a space Z with a free and proper left action of Γ and a free and proper right action of Λ. The two actions commute. The anchor maps must induce homeomorphisms Z/Λ ≅ Γ⁽⁰⁾ and Γ∖Z ≅ Λ⁽⁰⁾, where ⁽⁰⁾ marks the unit space.

**Problem.** For closed subgroups H and K of a locally compact group G, the crossed products C₀(G/K) ⋊ H and C₀(H∖G) ⋊ K are Morita equivalent.

**How the definition helps.** The group G itself is an equivalence between the two transformation groupoids, with H acting by left and K by right translation (our own). These actions are free and proper, they commute, and the orbit spaces are H∖G and G/K (our own). The equivalence theorem of Muhly, Renault and Williams then gives the imprimitivity bimodule, which is a Morita equivalence.

**Paper or page:** [Groupoids, equivalence bibundles and bimodules for noncommutative solenoids](https://arxiv.org/abs/2503.13251). It says: “C<sub>c</sub>(Z) can be completed to a C\*(G,λ) - C\*(H,μ)- imprimitivity bimodule X=X<sub>H</sub><sup>G</sup>.”

**Sources:**

- [Marc A. Rieffel, Strong Morita equivalence of certain transformation group C\*-algebras, Mathematische Annalen 222 (1976) 7–22](https://doi.org/10.1007/BF01418238)

### Minimal effective groupoids have simple algebras, which excludes the trivial action

**Remember:** An étale groupoid is minimal if every orbit is dense in the unit space, and effective if the interior of loops with equal source and range is the units.

*Rules out counterexamples.* MSC 46L55 (Noncommutative dynamical systems), 22A22, 37A55. arXiv math.OA, math.DS. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An étale groupoid is minimal if every orbit is dense in its unit space, so no nonempty proper open set of units is invariant. It is effective if the interior of the arrows with equal source and range consists exactly of the units.

**Problem.** For a nonempty second countable locally compact Hausdorff étale groupoid G that is minimal and effective, the reduced C\*-algebra C\*ᵣ(G) is simple. In particular the noncommutative torus A(θ) is simple for irrational θ.

**How the definition helps.** Effectiveness makes every nonzero ideal meet C₀(G⁽⁰⁾) in some C₀(U) with U open, invariant and nonempty, and minimality forces U to be the whole unit space (our own). The trivial action of ℤ on a point is minimal but not effective, and its algebra C(𝕋) is not simple (our own). For Hausdorff groupoids the support condition in the quote holds automatically (our own).

**Paper or page:** [An overview on self-similar graphs, their generalizations, and their associated algebras](https://arxiv.org/abs/2509.18702), [Notes on C\*-algebras](https://arxiv.org/abs/2505.17456). It says: “If 𝒢 is minimal and effective and for every nonzero a ∈ C\*<sub>r</sub>(𝒢), supp(j(a)) has nonempty interior, then C\*<sub>r</sub>(𝒢) is simple.”

**Sources:**

- [Jonathan Brown, Lisa Orloff Clark, Cynthia Farthing and Aidan Sims, Simplicity of algebras associated to étale groupoids, Semigroup Forum 88 (2014) 433–452](https://doi.org/10.1007/s00233-013-9546-z)

### Outer modular flow forgets states

**Remember:** The outer modular flow of M sends time t to the modular flow σₜ of a faithful normal state modulo inner unitary conjugations in M.

*True by definition.* MSC 46L55 (Noncommutative dynamical systems), 46L10. arXiv math.OA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Tomita–Takesaki theory attaches to each faithful normal state on a von Neumann algebra M an automorphism group σₜ, its modular flow. The outer modular flow of M sends each time t to the class of σₜ modulo inner automorphisms, which are conjugations by unitaries of M.

**Problem.** The outer modular flow of a von Neumann algebra, a homomorphism from ℝ to its outer automorphism group, does not depend on the faithful normal state.

**How the definition helps.** Connes’s cocycle theorem shows that changing the state changes each σₜ by conjugation with a unitary of M. The quotient ignores exactly such conjugations, so the class does not change.

**Wikipedia:** [Tomita–Takesaki theory](https://en.wikipedia.org/wiki/Tomita%E2%80%93Takesaki_theory). It says: “independent of the choice of faithful state.”

**Sources:**

- [Alain Connes, Une classification des facteurs de type III](https://doi.org/10.24033/asens.1247)

### Stabilizing by compact operators makes Takai duality hold for abelian groups

**Remember:** The dual action of Ĝ on A ⋊ G makes each character γ fix A and scale each implementing unitary uₛ by γ(s).

*Makes the theorem clean to state or prove.* MSC 46L55 (Noncommutative dynamical systems), 46L05. arXiv math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let a locally compact abelian group G act strongly continuously on a C\*-algebra A, with crossed product A ⋊ G. The dual action is an action of the character group Ĝ on A ⋊ G. A character γ fixes the canonical copy of A and multiplies each implementing unitary uₛ by the number γ(s).

**Problem.** Let a locally compact abelian group G act on a C\*-algebra A, and let 𝒦 denote the compact operators on L²(G). Then (A ⋊ G) ⋊ Ĝ, formed with the dual action, is isomorphic to A ⊗ 𝒦, so it is Morita equivalent to A.

**How the definition helps.** The dual action provides the second crossed product, and Takai’s theorem identifies (A ⋊ G) ⋊ Ĝ with A ⊗ 𝒦(L²(G)) (our own). Tensoring with the compact operators gives a Morita equivalent algebra, so the result is Morita equivalent to A (our own).

**Paper or page:** [Bijections Between Sets of Invariant Ideals, Via the Ladder Technique](https://arxiv.org/abs/2406.06780). It says: “The canonical map Φ\_α is an α̂̂−(α ⊗ Ad ρ) equivariant isomorphism of A ⋊\_α G ⋊\_α̂ G onto A ⊗ 𝒦.”

**Sources:**

- [Hiroshi Takai, On a duality for crossed products of C\*-algebras, Journal of Functional Analysis 19 (1975) 25–39](https://doi.org/10.1016/0022-1236(75)90004-X)

### The Bost–Connes system has partition function ζ(β) and changes phase at β = 1

**Remember:** A β-KMS state satisfies φ(aσ<sub>iβ</sub>(b)) = φ(ba), while the Bost–Connes flow scales isometries μₙ by n<sup>it</sup> and fixes ℚ/ℤ unitaries e(r).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46L55 (Noncommutative dynamical systems), 11M06, 82B10. arXiv math.OA, math.NT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let A be a C\*-algebra with a group σₜ of automorphisms, the time evolution. A KMS state at inverse temperature β is a state φ (a positive linear functional with φ(1) = 1) with φ(a·σ<sub>iβ</sub>(b)) = φ(ba) for all a, b in a dense subalgebra on which σₜ extends to complex t; for matrices it is the Gibbs state. The Bost–Connes algebra is the universal C\*-algebra with isometries μₙ (n ≥ 1) and unitaries e(r) (r in ℚ/ℤ) such that μₙμₘ = μₙₘ, μₙ\*μₘ = μₘμₙ\* for coprime n and m, e(r)e(s) = e(r + s), and μₙe(r)μₙ\* is the mean of the e(s) with ns = r. It acts on the Hilbert space with basis ε₁, ε₂, … by μₙε<sub>k</sub> = ε<sub>nk</sub> and e(r)ε<sub>k</sub> = exp(2πikr)ε<sub>k</sub>. Its time evolution is σₜ(μₙ) = n<sup>it</sup>μₙ, σₜ(e(r)) = e(r), given by the operator H with Hε<sub>k</sub> = (log k)ε<sub>k</sub>.

**Problem.** Here Tr(exp(−βH)) = ∑ k<sup>−β</sup> = ζ(β), which is finite exactly for β &gt; 1. Bost and Connes proved that for 0 &lt; β ≤ 1 there is exactly one KMS state at inverse temperature β. For β &gt; 1 the KMS states form a simplex whose extreme points correspond to the elements of the Galois group of the field of all roots of unity over ℚ, and each extreme point is a Gibbs state with partition function ζ(β).

**How the definition helps.** The KMS condition makes sense at β ≤ 1, where the trace of exp(−βH) is infinite and the Gibbs formula Tr(a·exp(−βH))/Tr(exp(−βH)) gives no state. It also gives a first step for free. Take a = μₙ\* and b = μₙ. Since σ<sub>iβ</sub>(μₙ) = n<sup>−β</sup>μₙ and μₙ\*μₙ = 1, every KMS state has φ(μₙμₙ\*) = n<sup>−β</sup>. Here μₙμₙ\* is the projection onto the ε<sub>k</sub> with n dividing k, and n<sup>−β</sup> is the chance that n divides k when k has probability k<sup>−β</sup>/ζ(β) (our own). The work is the uniqueness for β ≤ 1 and the completeness of the list for β &gt; 1.

**Wikipedia:** [Bost–Connes system](https://en.wikipedia.org/wiki/Bost%E2%80%93Connes_system). It says: “In mathematics, a Bost–Connes system is a quantum statistical dynamical system related to an algebraic number field, whose partition function is related to the Dedekind zeta function of the number field.”

**Sources:**

- [J.-B. Bost and A. Connes, Hecke algebras, type III factors and phase transitions with spontaneous symmetry breaking in number theory, Selecta Mathematica 1 (1995), 411–457](https://doi.org/10.1007/BF01589495)

### The continuous core forgets states

**Remember:** The continuous core of M is its crossed product by the modular flow σₜ, generated by M and unitaries λₜ satisfying λₜxλₜ\* = σₜ(x).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46L55 (Noncommutative dynamical systems), 46L10. arXiv math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Tomita–Takesaki theory attaches to each faithful normal state on a von Neumann algebra M an automorphism group σₜ, its modular flow. The continuous core is the crossed product of M by σ, generated by M and unitaries λₜ with λₜxλₜ\* = σₜ(x). For each real s, its dual action fixes M and multiplies each λₜ by exp(ist).

**Problem.** The continuous cores built from two faithful normal states are isomorphic by a map that fixes the embedded algebra and respects the dual actions.

**How the definition helps.** Connes’s theorem gives unitaries uₜ in M that relate the two modular flows by conjugation and satisfy a cocycle identity (our own). So the corrected unitaries uₜλₜ form a unitary group that implements the new flow, which gives an isomorphism of cores fixing M (our own). Correcting by elements of M leaves the dual action unchanged.

**Wikipedia:** [Tomita–Takesaki theory](https://en.wikipedia.org/wiki/Tomita%E2%80%93Takesaki_theory). It says: “the modular automorphisms differ by inner automorphisms”

**Sources:**

- [Alain Connes, Une classification des facteurs de type III](https://doi.org/10.24033/asens.1247)

### The crossed product makes the modular flow inner, and an inner modular flow gives a trace

**Remember:** The crossed product M ⋊ ℝ by the modular flow σ<sub>t</sub> adjoins unitaries λ<sub>t</sub> = h<sup>it</sup> implementing σ<sub>t</sub>, with dual action θ<sub>s</sub> scaling h by exp(−s).

*Makes the theorem clean to state or prove.* MSC 46L55 (Noncommutative dynamical systems), 46L10, 81T05. arXiv math.OA, hep-th. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Tomita–Takesaki theory gives each faithful normal state φ on a von Neumann algebra M a one-parameter group of automorphisms σ<sub>t</sub>, the modular flow. The crossed product M ⋊ ℝ by this flow is generated by M and a one-parameter unitary group λ<sub>t</sub> = h<sup>it</sup>, with h a positive operator and λ<sub>t</sub> a λ<sub>t</sub>\* = σ<sub>t</sub>(a). Its dual action θ<sub>s</sub> fixes M and multiplies λ<sub>t</sub> by exp(−ist), so it sends h to exp(−s)h.

**Problem.** For every faithful normal state on M, the crossed product M ⋊ ℝ by the modular flow has a faithful normal semifinite trace τ, and the dual action scales it: τ∘θ<sub>s</sub> = exp(−s)τ. If M is a factor of type III<sub>1</sub>, the crossed product is a factor of type II<sub>∞</sub>.

**How the definition helps.** A von Neumann algebra has a faithful normal semifinite trace exactly when its modular flow is inner, that is, given by conjugation with a continuous one-parameter group of unitaries of the algebra (our own). In the crossed product the flow is conjugation with λ<sub>t</sub> by construction. The state φ extends to a weight on the crossed product, the dual weight, which θ keeps fixed and whose modular flow is conjugation with h<sup>it</sup>. So the weight τ = φ̃(h<sup>−1/2</sup> · h<sup>−1/2</sup>), with φ̃ the dual weight, has trivial modular flow, and it is a trace; because θ<sub>s</sub> sends h to exp(−s)h, it gives τ∘θ<sub>s</sub> = exp(−s)τ (our own). The work moves into the construction of the dual weight and into the Radon–Nikodym theorem of Pedersen and Takesaki (our own).

**Wikipedia:** [Crossed product](https://en.wikipedia.org/wiki/Crossed_product), [Tomita–Takesaki theory](https://en.wikipedia.org/wiki/Tomita%E2%80%93Takesaki_theory). It says: “The corresponding crossed product is a Type II∞ von Neumann algebra and the corresponding dual action restricts to an ergodic action of the reals on its centre, an Abelian von Neumann algebra.”

**Sources:**

- [Masamichi Takesaki, Duality for crossed products and the structure of von Neumann algebras of type III, Acta Mathematica 131 (1973) 249–310](https://doi.org/10.1007/BF02392041)
- [Edward Witten, Gravity and the crossed product, Journal of High Energy Physics 2022 (2022) 8](https://doi.org/10.1007/JHEP10(2022)008)

### The fixed points of the dual action give back the original algebra

**Remember:** In A ⋊ G with u<sub>g</sub> a u<sub>g</sub>\* = g·a, the dual action of Ĝ makes each character χ fix A and multiply each u<sub>g</sub> by χ(g).

*Makes the theorem clean to state or prove.* MSC 46L55 (Noncommutative dynamical systems), 46L10. arXiv math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let a locally compact abelian group G act on a von Neumann algebra A. The crossed product A ⋊ G is generated by a copy of A and unitaries u<sub>g</sub>, one for each g in G, with u<sub>g</sub> a u<sub>g</sub>\* = g·a. The dual action is an action of the character group Ĝ on A ⋊ G: a character χ fixes every element of A and multiplies each u<sub>g</sub> by the number χ(g).

**Problem.** The elements of A ⋊ G that every character fixes are exactly the elements of A. So the crossed product together with its dual action determines A.

**How the definition helps.** The dual action is defined so that it fixes A and multiplies each u<sub>g</sub> by χ(g), so A lies in the fixed points by definition. For a finite sum of terms a<sub>g</sub> u<sub>g</sub>, the characters separate the points of G, so the sum is fixed by every character only if a<sub>g</sub> = 0 for g ≠ e (our own). The work moves into the passage from finite sums to the whole crossed product, which is part of Takesaki's duality theory (our own).

**Wikipedia:** [Crossed product](https://en.wikipedia.org/wiki/Crossed_product). It says: “More generally A is the fixed point algebra of Γ in the crossed product.”

**Sources:**

- [Masamichi Takesaki, Duality for crossed products and the structure of von Neumann algebras of type III, Acta Mathematica 131 (1973) 249–310](https://doi.org/10.1007/BF02392041)
- [Magnus B. Landstad, Duality theory for covariant systems, Transactions of the American Mathematical Society 248 (1979) 223–267](https://doi.org/10.1090/S0002-9947-1979-0522262-6)

### Modular equilibrium recovers Gibbs states

**Remember:** A state ω is β-KMS for α if each pair A, B has a bounded continuous F on 0 ≤ Im z ≤ β, holomorphic inside, with F(t) = ω(Aαₜ(B)) and F(t+iβ) = ω(αₜ(B)A).

*Makes the theorem clean to state or prove.* MSC 46L60 (Applications of selfadjoint operator algebras to physics), 82B10. arXiv math.OA, math-ph. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let α be a weakly continuous automorphism group on B(H), and let β &gt; 0. A state ω is β-KMS if each pair A, B has one bounded continuous function F on the strip 0 ≤ Im z ≤ β, holomorphic inside. Its edges carry the two orders of multiplication: F(t) = ω(Aαₜ(B)) and F(t+iβ) = ω(αₜ(B)A) for every real t.

**Problem.** Let ω(A) = Tr(ρA) be a faithful normal β-KMS state, and put K = −(log ρ)/β. Then αₜ(A) = exp(itK)A exp(−itK), and exp(−βK) = ρ.

**How the definition helps.** Takesaki’s uniqueness theorem makes αₜ the modular automorphism of ω at time −t/β (our own). For ω = Tr(ρ·), the modular automorphism at time s is conjugation by exp(is log ρ), so αₜ is conjugation by exp(itK) with K = −(log ρ)/β (our own). Spectral calculus then gives exp(−βK) = ρ (our own).

**Paper or page:** [Rotational KMS states and type I conformal nets](https://arxiv.org/abs/1608.08903v2). It says: “there exists positive, non-singular, selfadjoint operator H”

**Sources:**

- [Roberto Longo and Yoh Tanimoto, Rotational KMS States and Type I Conformal Nets](https://doi.org/10.1007/s00220-017-2969-8)

### Crossed products make Rieffel deformation keep K-theory

**Remember:** The Rieffel deformation A(Θ) of a C\*-algebra A with an ℝⁿ-action consists of the multipliers of A ⋊ ℝⁿ fixed by the Θ-twisted dual action.

*True by definition.* MSC 46L65 (Quantizations, deformations for selfadjoint operator algebras), 46L80. arXiv math.OA, math.KT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The Rieffel deformation A(Θ) of a C\*-algebra A with an action of ℝⁿ depends on a real skew matrix Θ. Kasprzak builds A(Θ) inside the multipliers of the crossed product B = A ⋊ ℝⁿ. It consists of the multipliers fixed by the dual action twisted by Θ, with continuity conditions that we omit.

**Problem.** For every action of ℝⁿ on a C\*-algebra A, the Rieffel deformation has the same K-groups: K₀(A(Θ)) ≅ K₀(A) and K₁(A(Θ)) ≅ K₁(A). For example, each noncommutative torus, a Rieffel deformation of C(𝕋²), has K₀ ≅ K₁ ≅ ℤ².

**How the definition helps.** Kasprzak’s construction makes B also the crossed product of A(Θ) by ℝⁿ (our own). Connes’ Thom isomorphism says that a crossed product by ℝⁿ shifts K-theory by n degrees modulo 2. So Kᵢ(A) ≅ K<sub>i+n</sub>(B) ≅ Kᵢ(A(Θ)) (our own). The remaining work is the comparison of Kasprzak’s algebra with Rieffel’s.

**Paper or page:** [On q-tensor products of Cuntz algebras](https://arxiv.org/abs/2112.06690), [On q-tensor products of Cuntz algebras](https://arxiv.org/abs/2112.06690). It says: “For a C\*-algebra 𝒜 one has K₀(𝒜\_Θ) = K₀(𝒜) and K₁(𝒜\_Θ)=K₁(𝒜).”

**Sources:**

- [Paweł Kasprzak, Rieffel deformation via crossed products, Journal of Functional Analysis 257 (2009) 1288–1332](https://doi.org/10.1016/j.jfa.2009.05.013)
- [Marc A. Rieffel, Deformation quantization for actions of ℝᵈ, Memoirs of the AMS 106, no. 506 (1993)](https://doi.org/10.1090/memo/0506)

### Crossed products make Rieffel deformation keep nuclearity

**Remember:** A C\*-algebra is nuclear when its algebraic tensor product with any C\*-algebra has a unique C\*-norm, and Rieffel deformation A(Θ) twists A's product by a real skew matrix Θ.

*True by definition. Confidence: medium.* MSC 46L65 (Quantizations, deformations for selfadjoint operator algebras), 46L05. arXiv math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A C\*-algebra is nuclear if its algebraic tensor product with every C\*-algebra has a unique C\*-norm. The Rieffel deformation A(Θ) of a C\*-algebra A with an action of ℝⁿ twists the product of A by a real skew matrix Θ.

**Problem.** The Rieffel deformation A(Θ) is nuclear if and only if A is nuclear.

**How the definition helps.** Kasprzak’s construction gives A and A(Θ) the same crossed product by ℝⁿ (our own). A C\*-algebra C with an action of ℝⁿ is nuclear exactly when C ⋊ ℝⁿ is nuclear (our own). Nuclearity passes from C to C ⋊ ℝⁿ because ℝⁿ is amenable (our own). It passes back by Takai duality, since (C ⋊ ℝⁿ) ⋊ ℝⁿ ≅ C ⊗ 𝒦 (our own).

**Paper or page:** [On q-tensor products of Cuntz algebras](https://arxiv.org/abs/2112.06690). It says: “A C\*-algebra 𝒜\_Θ is nuclear if and only if 𝒜 is nuclear.”

**Sources:**

- [Paweł Kasprzak, Rieffel deformation via crossed products, Journal of Functional Analysis 257 (2009) 1288–1332](https://doi.org/10.1016/j.jfa.2009.05.013)

### Discrete ħ lets matrices quantize the sphere

**Remember:** A strict deformation quantization on ħ = 1/N gives linear adjoint-preserving maps Qħ from a dense Poisson \*-algebra into C\*-algebras recovering norms, products, and {f,g} as N → ∞.

*Makes the theorem clean to state or prove.* MSC 46L65 (Quantizations, deformations for selfadjoint operator algebras), 53D50. arXiv math.OA, math.SG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A strict deformation quantization on the values ħ = 1/N gives, for each N, a C\*-algebra and a linear adjoint-preserving map Qħ into it. The map is defined on a dense Poisson \*-algebra of functions, and its image generates the C\*-algebra. As N → ∞, norms, products and commutators must become classical: ‖Qħ(f)‖ → ‖f‖∞, ‖Qħ(f)Qħ(g) − Qħ(fg)‖ → 0 and ‖\[Qħ(f),Qħ(g)\]/(iħ) − Qħ({f,g})‖ → 0.

**Problem.** The 2-sphere has a strict deformation quantization with ħ = 1/N, by Bordemann, Meinrenken and Schlichenmaier. Each algebra is the algebra of (N + 1) × (N + 1) matrices, made of Berezin–Toeplitz operators on holomorphic sections of the N-th power of a line bundle.

**How the definition helps.** The definition needs algebras only at ħ = 1/N, where the N-th power of the line bundle exists and its holomorphic sections form an (N + 1)-dimensional space. The Toeplitz operator of f multiplies a section by f and projects back, so each algebra is a matrix algebra. The estimates of Bordemann, Meinrenken and Schlichenmaier for products and commutators of Toeplitz operators supply the limits.

**nLab:** [deformation quantization of the 2-sphere](https://ncatlab.org/nlab/show/deformation+quantization+of+the+2-sphere). It says: “One definition of strict deformation quantization takes it to be such a formal deformation quantization which happens to converge for finite real number values of ħ. This is not known to exist for the 2-sphere.”

**Paper or page:** [Strict Quantization for Compact Pseudo-Kähler Manifolds and Group Actions](https://arxiv.org/abs/2410.03322). It says: “the semi-classical Dirac condition holds ‖ki\[T<sup>G</sup><sub>k</sub>\[f̃\], T<sup>G</sup><sub>k</sub>\[g̃\]\] − T<sup>G</sup><sub>k</sub>\[{f̃, g̃}\]‖ = O(1/k)”

**Sources:**

- [Martin Bordemann, Eckhard Meinrenken, Martin Schlichenmaier, Toeplitz quantization of Kähler manifolds and gl(N), N → ∞ limits, Communications in Mathematical Physics 165 (1994) 281–296](https://doi.org/10.1007/BF02099772)

### Opposite phases invert Rieffel deformation

**Remember:** Rieffel deformation A(Θ) of a C\*-algebra A with a 𝕋ⁿ-action multiplies ab for a ∈ A(p), b ∈ A(q) by exp(2πi⟨Θp,q⟩) and completes the span in a C\*-norm.

*True by definition. Confidence: medium.* MSC 46L65 (Quantizations, deformations for selfadjoint operator algebras), 46L85. arXiv math.OA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Let the torus 𝕋ⁿ act on a C\*-algebra A, and let A(p) be the elements that transform by the character p ∈ ℤⁿ. Rieffel deformation by a real skew matrix Θ replaces the product ab of a ∈ A(p) and b ∈ A(q) by exp(2πi⟨Θp,q⟩)ab. The deformed algebra A(Θ) is the completion of the span of the subspaces A(p) in a suitable C\*-norm.

**Problem.** The torus action passes to A(Θ), and deforming A(Θ) by −Θ gives back A. The identity map on spectral subspaces is an equivariant \*-isomorphism from A to the deformation of A(Θ) by −Θ.

**How the definition helps.** The phases for Θ and −Θ cancel, so deforming twice gives back the product of A on each pair of spectral subspaces A(p) and A(q). The torus action still labels these subspaces in A(Θ). For the norms, a faithful representation π of A gives a faithful twisted representation πΘ, and twisting again by −Θ returns π (our own summary).

**Paper or page:** [On q-tensor products of Cuntz algebras](https://arxiv.org/abs/2112.06690), [On q-tensor products of Cuntz algebras](https://arxiv.org/abs/2112.06690). It says: “The mapping id : 𝒜 → (𝒜\_Θ)<sub>−Θ</sub> is an equivariant \*-isomorphism.”

**Sources:**

- [Marc A. Rieffel, Deformation quantization for actions of ℝᵈ, Memoirs of the AMS 106, no. 506 (1993)](https://doi.org/10.1090/memo/0506)

### Rieffel deformation transports invariant convolution semigroups

**Remember:** A convolution semigroup on 𝔾 is a weak-\* continuous family of states μₜ for t ≥ 0 with μ₀ the counit and μₛ⋆μₜ = μₛ₊ₜ, adjoint-invariant if Γ's adjoint action fixes each μₜ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46L65 (Quantizations, deformations for selfadjoint operator algebras), 46L67. arXiv math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let Γ be an abelian closed subgroup of a locally compact quantum group 𝔾. A convolution semigroup on 𝔾 is a weak-\* continuous family of states μₜ, t ≥ 0, with μ₀ the counit and μₛ⋆μₜ = μₛ₊ₜ. It is adjoint-invariant if the adjoint action of Γ leaves each μₜ unchanged.

**Problem.** The adjoint-invariant convolution semigroups on 𝔾 correspond one to one with those on its Rieffel deformation by a cocycle on the dual of Γ.

**How the definition helps.** Convolution by an invariant state commutes with the Γ-action that builds the Rieffel deformation (our own). So it extends to the crossed product and restricts to the deformed algebra, as the quote says. Restriction respects composition, so semigroups go to semigroups, and deforming back with the conjugate cocycle gives the inverse (our own). The remaining work shows that the restricted maps are again convolutions by states (our own).

**Paper or page:** [Convolution semigroups on Rieffel deformations of locally compact quantum groups](https://arxiv.org/abs/2311.04630), [Convolution semigroups on Rieffel deformations of locally compact quantum groups](https://arxiv.org/abs/2311.04630). It says: “Then the canonical completely positive ‘extension’ S̃ of S to the crossed product A ⋊\_ρ Γ is non-degenerate and preserves the algebra A<sup>Ψ</sup>, and the respective restriction S<sup>Ψ</sup>: A<sup>Ψ</sup> → A<sup>Ψ</sup> is a completely positive map of norm 1.”

**Sources:**

- [Adam Skalski, Ami Viselter, Convolution semigroups on Rieffel deformations of locally compact quantum groups, Letters in Mathematical Physics 114 (2024), article 52](https://doi.org/10.1007/s11005-024-01797-w)

### A two-sided null space restores the Kawada–Itô theorem for quantum groups

**Remember:** An idempotent state φ on a compact quantum group obeys φ⋆φ = φ, is a Haar idempotent when pulled back from a quantum subgroup's Haar state, and has null space {f : φ(f\*f) = 0}.

*Rules out counterexamples. Confidence: medium.* MSC 46L67 (Quantum groups (operator algebraic aspects)), 60B15. arXiv math.OA, math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An idempotent state φ on a compact quantum group is one with φ⋆φ = φ. It is a Haar idempotent when it is the Haar state of a quantum subgroup H, pulled back along C(G) → C(H). Its null space is the set of f with φ(f\*f) = 0, which is always a left ideal.

**Problem.** An idempotent state on a compact quantum group is the Haar state of a quantum subgroup exactly when its null space is a two-sided ideal. Not every idempotent state has this property, as Pal's example on the Kac–Paljutkin quantum group shows.

**How the definition helps.** A two-sided null space can be divided out, and the quotient is the algebra of the quantum subgroup. On a classical group C(G) is commutative, so every null space is two-sided and the Kawada–Itô theorem needs no condition. Pal's idempotent state on the Kac–Paljutkin quantum group comes from no subgroup, so its null space is only one-sided.

**Paper or page:** [Analysis for idempotent states on quantum permutation groups](https://arxiv.org/abs/2301.13423), [Analysis for idempotent states on quantum permutation groups](https://arxiv.org/abs/2301.13423). It says: “Let 𝔾 be a compact quantum group and φ∈C(𝔾)\* an idempotent state. Then φ is a Haar idempotent if and only if the null-space Nᵩ = { f∈C(𝔾) : φ(\|f\|²)=0 } is a two-sided ideal.”

**Sources:**

- [A. Pal, A counterexample on idempotent states on a compact quantum group, Letters in Mathematical Physics 37 (1996) 75–77](https://doi.org/10.1007/BF00400140)
- [U. Franz, A. Skalski and R. Tomatsu, Idempotent states on compact quantum groups and their classification on Uq(2), SUq(2), and SOq(3), Journal of Noncommutative Geometry 7 (2013) 221–254](https://doi.org/10.4171/JNCG/115)
- [U. Franz and A. Skalski, On idempotent states on quantum groups, Journal of Algebra 322 (2009) 1774–1802](https://doi.org/10.1016/j.jalgebra.2009.05.037)

### Fixing a state lets quantum automorphism groups of matrix algebras exist

**Remember:** The quantum automorphism group of (B, ψ) carries the universal action α preserving ψ via (ψ⊗id)α(b) = ψ(b)1, factoring every other ψ-preserving action uniquely.

*Rules out counterexamples. Confidence: medium.* MSC 46L67 (Quantum groups (operator algebraic aspects)), 58B32. arXiv math.OA, math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An action α of a compact quantum group on a C\*-algebra B preserves a state ψ if (ψ⊗id)α(b) = ψ(b)1 for all b ∈ B. A ψ-preserving action is universal if every other ψ-preserving action comes from it by a unique compact quantum group morphism. The acting quantum group is then the quantum automorphism group of (B, ψ).

**Problem.** Every finite-dimensional C\*-algebra B with a faithful state ψ has a quantum automorphism group. Without the condition on ψ, the matrix algebra Mₙ with n ≥ 2 has no universal action of a compact quantum group.

**How the definition helps.** Preserving ψ makes every action unitary on the fixed finite-dimensional space L²(B,ψ), so the universal object is a quotient of a universal unitary quantum group (our own). Without ψ, Wang showed that the actions on Mₙ have no final object (our own). For B = ℂⁿ no state is needed, since Sₙ⁺ is universal and preserves the uniform state (our own).

**Paper or page:** [On the von Neumann algebra of class functions on a compact quantum group](https://arxiv.org/abs/2103.06216), [A quantum Frucht's theorem and quantum automorphisms of quantum Cayley graphs](https://arxiv.org/abs/2503.11149). It says: “the quantum automorphism group of a finite dimensional C∗-algebra equipped with a δ-form”

**Sources:**

- [S. Wang, Quantum symmetry groups of finite spaces, Communications in Mathematical Physics 195 (1998) 195–211](https://doi.org/10.1007/s002200050385)

### Monoidal equivalence lets a genuine quantum group share SO(3)'s representations

**Remember:** Monoidal equivalence equates finite-dimensional unitary representation C\*-tensor categories, and fusion rules count irreducibles inside tensor products of irreducibles.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46L67 (Quantum groups (operator algebraic aspects)), 18M05. arXiv math.OA, math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Two compact quantum groups are monoidally equivalent if their finite-dimensional unitary representation categories are equivalent as C\*-tensor categories. The fusion rules of a compact quantum group are the multiplicities of irreducible representations in tensor products of irreducible representations.

**Problem.** The quantum permutation group S₄⁺ is monoidally equivalent to SO(3), though C(S₄⁺) is not commutative. So S₄⁺ has the fusion rules of SO(3), and properties of discrete duals that depend only on the tensor category pass between them.

**How the definition helps.** Fusion rules are read from the tensor category, so a tensor equivalence preserves them (our own). Banica's computation of the representations of S₄⁺ supplies the equivalence with SO(3) (our own).

**Paper or page:** [Classification of Quantum Graphs on M₂ and their Quantum Automorphism Groups](https://arxiv.org/abs/2110.09085), [The approximation property for locally compact quantum groups](https://arxiv.org/abs/2305.04894). It says: “(1) The special orthogonal group SO(3) is monoidally equivalent to the quantum symmetric group S₄⁺.”

**Sources:**

- [J. Bichon, A. De Rijdt and S. Vaes, Ergodic coactions with large multiplicity and monoidal equivalence of quantum groups, Communications in Mathematical Physics 262 (2006) 703–728](https://doi.org/10.1007/s00220-005-1442-2)

### Putting Haar weights in the axioms gives Pontryagin duality for quantum groups

**Remember:** A locally compact quantum group is a von Neumann algebra M with coassociative Δ: M → M ⊗̄ M and faithful normal semifinite Haar weights obeying φ((ω⊗id)Δx) = ω(1)φ(x) and its mirror.

*Makes the theorem clean to state or prove.* MSC 46L67 (Quantum groups (operator algebraic aspects)), 58B32. arXiv math.OA, math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A locally compact quantum group is a von Neumann algebra M with a normal unital coassociative \*-homomorphism Δ: M → M ⊗̄ M. Its axioms require a left-invariant and a right-invariant faithful normal semifinite weight, the quantum Haar weights, which build the regular representation. Left invariance means φ((ω⊗id)Δx) = ω(1)φ(x) for normal positive ω and positive x with φ(x) &lt; ∞, and right invariance is the mirror condition.

**Problem.** Every locally compact quantum group G has a dual locally compact quantum group Ĝ, and the dual of Ĝ is isomorphic to G. This extends Pontryagin duality and covers non-Kac examples such as quantum SU(2).

**How the definition helps.** The Haar weights supply the regular representation from which the dual is built, so no existence theorem for Haar measure is needed (our own). Kustermans and Vaes show that the dual satisfies the same axioms and that its dual is G again (our own).

**Wikipedia:** [Locally compact quantum group](https://en.wikipedia.org/wiki/Locally_compact_quantum_group). It says: “One of the main features distinguishing this new approach from its predecessors is the axiomatic existence of left and right invariant weights.”

**Sources:**

- [J. Kustermans and S. Vaes, Locally compact quantum groups, Annales Scientifiques de l'École Normale Supérieure 33 (2000) 837–934](https://doi.org/10.1016/S0012-9593(00)01055-7)

### The reduced completion makes the Haar state faithful

**Remember:** The reduced algebra Cᵣ(G) of a compact quantum group is the GNS image of C(G) for its Haar state h, dividing out elements a with h(a\*a) = 0.

*Rules out counterexamples.* MSC 46L67 (Quantum groups (operator algebraic aspects)), 46L30. arXiv math.OA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The reduced algebra Cᵣ(G) of a compact quantum group is the image of C(G) in the GNS representation of its Haar state h. This divides out the elements a with h(a\*a) = 0, the ones that h cannot see.

**Problem.** The Haar state of Cᵣ(G) is faithful, for every compact quantum group G. On the full algebra it can fail to be faithful, as for the dual of the free group F₂.

**How the definition helps.** Once the elements that h cannot see are divided out, h(a\*a) = 0 forces a = 0, which is faithfulness. The hard step, that these elements form a two-sided ideal, uses Woronowicz's modular theory of h (our own). For the dual of F₂, the full algebra C\*(F₂) has the canonical trace as Haar state, and it is not faithful because F₂ is not amenable (our own).

**Paper or page:** [Convergence of Fourier truncations for compact quantum groups and finitely generated groups](https://arxiv.org/abs/2210.00387). It says: “Assume that (𝒜,Δ) is in reduced form, that is, its Haar state is faithful.”

**Sources:** none listed.

### Closure under holomorphic functional calculus preserves operator K-theory

**Remember:** A dense subalgebra 𝒜 ⊂ A is closed under holomorphic functional calculus if f(a) ∈ 𝒜 whenever a ∈ 𝒜 and f is holomorphic near the spectrum of a.

*Makes the theorem clean to state or prove.* MSC 46L80 (K-theory and operator algebras (including cyclic theory)), 58B34, 46H30. arXiv math.OA, math.KT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** Let 𝒜 be a dense subalgebra of a C\*-algebra A. It is closed under holomorphic functional calculus if f(a) ∈ 𝒜 for every a ∈ 𝒜 and every f holomorphic near the spectrum of a. An example is C∞(M) inside C(M) for a compact manifold M (our own).

**Problem.** Suppose 𝒜 and all its matrix algebras are closed under holomorphic functional calculus in the matrix algebras of A. Then the inclusion gives K₀(𝒜) ≅ K₀(A), and likewise for K₁, so cyclic cocycles on 𝒜 pair with all of the K-theory of A.

**How the definition helps.** Every idempotent of A is close to an element of the dense algebra (our own). A contour integral turns that element into an idempotent of 𝒜 in the same K-theory class, and the same works for invertibles, paths and matrix algebras (our own). So the inclusion is a K-theory isomorphism, and cyclic cocycles on 𝒜 pair with all of K∗(A) (our own).

**Wikipedia:** [Cyclic homology](https://en.wikipedia.org/wiki/Cyclic_homology). It says: “Since, on the other hand, cyclic homology degenerates on C\*-algebras, there came up the need to define modified theories.”

**Paper or page:** [Finitely Summable K-homology, the Index Pairing, and Cantor Minimal Systems](https://arxiv.org/abs/2505.24135). It says: “for each n, Mₙ(𝒜) is closed under the holomorphic functional calculus in Mₙ(A) so that ι\*:K\*(𝒜) → K\*(A) is an isomorphism”

**Sources:** none listed.

### Placing gap projections in the rotation algebra labels each gap of Hofstadter's butterfly by ℤ + θℤ

**Remember:** In rotation algebra A<sub>θ</sub> with VU = exp(2πiθ)UV and unique trace τ, the integrated density of states at a gap E of h = U+U\*+λ(V+V\*) is τ(P<sub>E</sub>) for the (−∞, E\] projection P<sub>E</sub>.

*True by definition. Confidence: medium.* MSC 46L80 (K-theory and operator algebras (including cyclic theory)), 47B36, 81Q10. arXiv math.OA, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For irrational θ, the rotation algebra A<sub>θ</sub> is generated by unitaries U and V with VU = exp(2πiθ)UV, and it has a unique tracial state τ. Let h = U + U\* + λ(V + V\*). If E lies in a gap of the spectrum of h, the spectral projection P<sub>E</sub> of h for (−∞, E\] is a continuous function of h, so it lies in A<sub>θ</sub>. The integrated density of states at E is defined as τ(P<sub>E</sub>); the older definition counts the eigenvalues below E per unit length in large boxes.

**Problem.** In every gap of the spectrum of the almost Mathieu operator with irrational θ, the integrated density of states is a number m + nθ in \[0, 1\], with m and n integers.

**How the definition helps.** Because P<sub>E</sub> is a projection in A<sub>θ</sub>, it has a class in the group K<sub>0</sub>(A<sub>θ</sub>), which is built from classes of projections. So τ(P<sub>E</sub>) lies in the image of K<sub>0</sub> under τ, and Pimsner, Voiculescu and Rieffel showed that this image is ℤ + θℤ, as quoted. The work moves into that computation and into Shubin's formula, which says that τ(P<sub>E</sub>) agrees with the count in boxes (our own). Up to sign, the integer n is the Hall conductance of the gap, in units of e<sup>2</sup>/h, for the two-dimensional lattice model behind the operator; this is a separate theorem (our own).

**Wikipedia:** [Noncommutative torus](https://en.wikipedia.org/wiki/Noncommutative_torus), [Hofstadter's butterfly](https://en.wikipedia.org/wiki/Hofstadter%27s_butterfly). It says: “But as an ordered group, K<sub>0</sub> ≃ Z + θZ.”

**Sources:**

- [Marc A. Rieffel, C\*-algebras associated with irrational rotations, Pacific Journal of Mathematics 93 (1981) 415–429](https://doi.org/10.2140/pjm.1981.93.415)
- [Jean Bellissard, Gap labelling theorems for Schrödinger operators, in From Number Theory to Physics, Springer (1992) 538–630](https://doi.org/10.1007/978-3-662-02838-4_12)
- [G. H. Wannier, A result not dependent on rationality for Bloch electrons in a magnetic field, physica status solidi (b) 88 (1978) 757–765](https://doi.org/10.1002/pssb.2220880243)

### Stabilizing by the compact operators makes algebraic and topological K-theory agree

**Remember:** The stabilization of a C\*-algebra A is its spatial tensor product A ⊗ 𝒦 with the compact operators 𝒦 on a separable infinite-dimensional Hilbert space.

*Rules out counterexamples.* MSC 46L80 (K-theory and operator algebras (including cyclic theory)), 19D50. arXiv math.KT, math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The stabilization of a C\*-algebra A is A ⊗ 𝒦, its spatial tensor product with the compact operators 𝒦 on a separable infinite-dimensional Hilbert space.

**Problem.** For every C\*-algebra A and every n ≥ 0, the natural map Kₙᵃˡᵍ(A ⊗ 𝒦) → Kₙ(A ⊗ 𝒦) is an isomorphism.

**How the definition helps.** The functor A ↦ Kₙᵃˡᵍ(A ⊗ 𝒦) is stable by construction, and it is split exact by the excision theorem of Suslin and Wodzicki (our own). Higson’s theorem makes stable split-exact functors homotopy invariant, so the two theories agree (our own). Without stabilization the theorem fails: K₁ᵃˡᵍ(ℂ) = ℂˣ through the determinant, but K₁(ℂ) = 0 (our own).

**Wikipedia:** [Karoubi conjecture](https://en.wikipedia.org/wiki/Karoubi_conjecture). It says: “the Karoubi conjecture was a conjecture by Max Karoubi that the algebraic and topological K-theories coincide on C\* algebras spatially tensored with the algebra of compact operators.”

**Sources:**

- [Andrei Suslin and Mariusz Wodzicki, Excision in algebraic K-theory, Annals of Mathematics 136 (1992) 51–122](https://doi.org/10.2307/2946546)
- [Max Karoubi, K-théorie algébrique de certaines algèbres d'opérateurs, Lecture Notes in Mathematics 725, Springer (1979) 254–290](https://doi.org/10.1007/BFb0062621)

### The Pimsner–Voiculescu Toeplitz algebra turns crossed products by ℤ into six-term sequences

**Remember:** The Pimsner–Voiculescu Toeplitz algebra of an automorphism α of A is generated by a ⊗ 1 and au ⊗ S for a ∈ A, with u ∈ A ⋊α ℤ implementing α and unilateral shift S.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46L80 (K-theory and operator algebras (including cyclic theory)), 46L55. arXiv math.OA, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Pimsner–Voiculescu Toeplitz algebra of an automorphism α of a C\*-algebra A is generated by a ⊗ 1 and au ⊗ S for a ∈ A. Here u is the unitary in A ⋊α ℤ that implements α, and S is the unilateral shift.

**Problem.** Let α be an automorphism of a C\*-algebra A, and put B = A ⋊α ℤ. Then K₀(A) → K₀(A) → K₀(B) → K₁(A) → K₁(A) → K₁(B) → K₀(A) is exact, with maps 1 − α∗ from K∗(A) to K∗(A).

**How the definition helps.** The Pimsner–Voiculescu Toeplitz algebra is an extension of A ⋊α ℤ by A ⊗ 𝒦, and it has the same K-theory as A (our own). So the six-term sequence of this extension has K∗(A ⊗ 𝒦) = K∗(A) for the ideal and K∗(A) for the middle algebra (our own). Under these identifications, the map from the ideal to the middle algebra is 1 − α∗ (our own).

**Paper or page:** [Finitely Summable K-homology, the Index Pairing, and Cantor Minimal Systems](https://arxiv.org/abs/2505.24135). It says: “For a C\*-algebra A and an action α ∈ Aut(A) there is a Pimsner-Voiculescu exact sequence in K-homology for the crossed product A ⋊φ ℤ”

**Sources:**

- [Levi Lorenzo, Finitely summable K-homology, the index pairing, and Cantor minimal systems, arXiv:2505.24135 (2025)](https://arxiv.org/abs/2505.24135)

### Viewing a correspondence as a KK class gives the Cuntz–Pimsner exact sequence

**Remember:** An A-correspondence E is a right Hilbert A-module with adjointable left A-action; for separable A, countably generated E, and compact left action, (E, 0) gives \[E\] ∈ KK(A,A).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 46L80 (K-theory and operator algebras (including cyclic theory)), 19K35, 46L08. arXiv math.OA, math.KT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** An A-correspondence is a right Hilbert A-module E with a left action of A by adjointable operators. Suppose A is separable, E is countably generated and A acts by compact operators. Then (E, 0) is a Kasparov cycle, so E gives a class \[E\] in KK(A,A), which acts on K∗(A) by the Kasparov product.

**Problem.** Let a separable C\*-algebra A act injectively and by compact operators on a countably generated A-correspondence E, with Cuntz–Pimsner algebra 𝒪(E). Then K₀(A) → K₀(A) → K₀(𝒪(E)) → K₁(A) → K₁(A) → K₁(𝒪(E)) → K₀(A) is exact, with maps 1 − \[E\] from K∗(A) to K∗(A).

**How the definition helps.** Pimsner's Toeplitz extension has quotient 𝒪(E), and its ideal and middle algebra are both KK-equivalent to A (our own). Under these identifications, the map from the ideal to the middle algebra is 1 − \[E\], which gives the sequence (our own).

**Wikipedia:** [Hilbert C\*-module](https://en.wikipedia.org/wiki/Hilbert_C%2A-module). It says: “In particular, graph algebras, crossed products by ℤ, and the Cuntz algebras are all quotients of specific Toeplitz algebras.”

**Sources:**

- [Mihai V. Pimsner, A class of C\*-algebras generalizing both Cuntz–Krieger algebras and crossed products by ℤ, in Free Probability Theory, Fields Institute Communications 12, American Mathematical Society (1997) 189–212](https://doi.org/10.1090/fic/012/08)

### Defining the primitive ideal topology by ideals makes it Morita invariant

**Remember:** Prim(A) consists of the kernels of irreducible representations of A, carrying the hull–kernel topology whose closed sets are the primitive ideals containing a given ideal.

*True by definition.* MSC 46L85 (Noncommutative topology), 46L08. arXiv math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The primitive ideal space Prim(A) of a C\*-algebra A is the set of kernels of its irreducible representations. It carries the hull–kernel topology: each closed set consists of the primitive ideals that contain a given ideal.

**Problem.** Morita equivalent C\*-algebras have homeomorphic primitive ideal spaces. For locally compact Hausdorff X,Y, Morita equivalence of C₀(X) and C₀(Y) therefore implies X ≅ Y and C₀(X) ≅ C₀(Y).

**How the definition helps.** The hull–kernel topology is defined through containment of ideals alone (our own). Rieffel’s correspondence gives a lattice isomorphism of ideals between Morita equivalent algebras, and induction of representations matches the primitive ideals (our own). So this matching of primitive ideals is a homeomorphism (our own). For commutative algebras Prim(C₀(X)) is X, so Morita equivalence gives X ≅ Y (our own).

**Paper or page:** [The Rieffel Correspondence for Equivalent Fell Bundles](https://arxiv.org/abs/2309.12116). It says: “In particular, J ↦ X·J is a lattice isomorphism of ℐ(B) onto 𝒞(X) with inverse Y ↦ ⟨Y,Y⟩<sub>B</sub>, and K ↦ K·X is a lattice isomorphism of ℐ(A) onto 𝒞(X)”

**Sources:**

- [Marc A. Rieffel, Induced representations of C\*-algebras, Advances in Mathematics 13 (1974) 176–257](https://doi.org/10.1016/0001-8708(74)90068-1)

### Symmetric imprimitivity makes noncommutative tori in one GL(2,ℤ) orbit Morita equivalent

**Remember:** The noncommutative torus A(θ) for θ ≠ 0 is the crossed product C(ℝ/ℤ) ⋊ θℤ where θℤ acts on ℝ/ℤ by rotation by 2πθ.

*True by definition.* MSC 46L85 (Noncommutative topology), 46L55, 58B34. arXiv math.OA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For real θ ≠ 0, the noncommutative torus A(θ) is the crossed product C(ℝ/ℤ) ⋊ θℤ, in which θ rotates the circle ℝ/ℤ through the angle 2πθ. So A(θ) comes from the line ℝ and two lattices: ℤ divides it out and θℤ acts on the quotient (our own).

**Problem.** Let nonzero real θ,η be related by η = (aθ+b)/(cθ+d) with an integer matrix of determinant ±1 and cθ+d ≠ 0. Then A(θ) and A(η) are Morita equivalent, in particular for η = 1/θ.

**How the definition helps.** Symmetric imprimitivity makes C(ℝ/K) ⋊ H and C(H∖ℝ) ⋊ K Morita equivalent for lattices H and K in ℝ, so no bimodule is built by hand (our own). With H = ℤ and K = θℤ, rescaling turns this into A(1/θ) \~ A(θ) (our own). Together with A(θ) ≅ A(θ+1) ≅ A(−θ), these moves generate the GL(2,ℤ) action (our own).

**nLab:** [noncommutative torus](https://ncatlab.org/nlab/show/noncommutative+torus). It says: “Furthermore, two noncommutative tori with paremeters θ₁ and θ₂ are Morita equivalent if and only if θ₁ and θ₂ are in the same orbit with respect to the action of GL(2,Z) on U(1)”

**Wikipedia:** [Noncommutative torus](https://en.wikipedia.org/wiki/Noncommutative_torus). It says: “In particular, the noncommutative tori with θ rational are Morita equivalent to the classical torus.”

**Sources:**

- [Marc A. Rieffel, Strong Morita equivalence of certain transformation group C\*-algebras, Mathematische Annalen 222 (1976) 7–22](https://doi.org/10.1007/BF01418238)
- [Marc A. Rieffel, C\*-algebras associated with irrational rotations, Pacific Journal of Mathematics 93 (1981) 415–429](https://doi.org/10.2140/pjm.1981.93.415)

### Liquid tensor products of holomorphic functions on discs give polydisc functions

**Remember:** Liquidification L left-adjoins the inclusion of liquid condensed ℂ-vector spaces, making L(V) and L(W) have liquid tensor product L(V ⊗ W), with O(D) germs near closed disc D.

*Makes the theorem clean to state or prove.* MSC 46M05 (Tensor products in functional analysis), 46A32, 32A38. arXiv math.FA, math.CV. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Condensed complex vector spaces are a substitute for topological vector spaces, and liquidification L is the left adjoint to the inclusion of the liquid ones. For condensed complex vector spaces V and W, the liquid tensor product of L(V) and L(W) is L(V ⊗ W). Let O(D) be the space of germs of holomorphic functions near a closed disc D.

**Problem.** The k-fold liquid tensor product of O(D) is O(Dᵏ), the space of germs of holomorphic functions near the closed polydisc Dᵏ. For disjoint closed discs D₁ and D₂ in ℂ, the derived liquid tensor product of O(D₁) and O(D₂) over ℂ\[z\] is 0.

**How the definition helps.** On spaces such as O(D), the liquid tensor product agrees with the completed tensor product of function spaces, which gives the germs on the product (our own). Over ℂ\[z\], the derived product is computed by multiplication by z₁ − z₂ on O(D₁ × D₂) (our own). Disjoint discs make z₁ − z₂ invertible, so the result is 0 (our own).

**nLab:** [gaseous vector space](https://ncatlab.org/nlab/show/gaseous+vector+space). It says: “tensor products of spaces of holomorphic or real-analytic functions behave correctly under the gaseous tensor product, but tensor products of spaces of C<sup>∞</sup>-functions are only correct under the liquid tensor product”

**Sources:**

- [Peter Scholze, Lectures on Analytic Geometry (all results joint with Dustin Clausen), lecture notes, University of Bonn (2019–2020)](https://www.math.uni-bonn.de/people/scholze/Analytic.pdf)
- [Dustin Clausen, Peter Scholze, Condensed Mathematics and Complex Geometry, lecture notes, University of Bonn (2022)](https://people.mpim-bonn.mpg.de/scholze/Complex.pdf)

### Almost unit balls determine Banach modules together with their exact norms

**Remember:** The almost unit ball of a Banach A-module is its closed unit ball, treating modules killed by all pⁿ-th roots of the topologically nilpotent unit ϖ as zero.

*Rules out counterexamples. Confidence: medium.* MSC 46S10 (Functional analysis over fields other than ℝ or ℂ or the quaternions; non-Archimedean functional analysis), 46H25, 13J10. arXiv math.NT, math.FA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let A be a Banach ring with a norm-multiplicative, topologically nilpotent unit ϖ, ‖ϖ‖ ≤ 1, with compatible pⁿ-th roots of norm ‖ϖ‖<sup>(1/pⁿ)</sup>. The almost unit ball of a Banach A-module is its closed unit ball, with modules killed by all roots of ϖ treated as zero.

**Problem.** Taking almost unit balls equates submetric Banach A-modules and ϖ-adically complete, ϖ-torsion-free almost modules over the closed unit ball of A. The Banach module maps are contractions, and the almost unit ball determines the norm exactly.

**How the definition helps.** Since almost equal lattices are exactly those with the same gauge norm, the norm becomes an invariant of the almost module. For example, the open and closed unit balls each lie in the other after multiplying by any root of ϖ, so they are almost equal (our own). Without almost mathematics, a lattice fixes the norm only up to equivalence, as the paper's abstract says.

**Paper or page:** [Banach modules, almost mathematics and condensed mathematics](https://arxiv.org/abs/2508.11268). It says: “form a pair of quasi-inverse equivalences between the category Ban<sub>A</sub><sup>≤1</sup> of submetric Banach (A, ‖⋅‖)-modules with submetric A-module maps and the category of ϖ-adically complete, ϖ-torsion-free almost modules over the closed unit ball A\_≤1.”

**Sources:**

- [Dimitri Dine, Banach modules, almost mathematics and condensed mathematics, arXiv:2508.11268](https://arxiv.org/abs/2508.11268)

### The solid tensor product keeps adically complete modules complete

**Remember:** The derived solid tensor product ⊗ᴸ solidifies the derived condensed tensor product, and a solid A-complex M is derived I-complete if M → Rlimₙ(M ⊗ᴸ<sub>A</sub> A/Iⁿ) is an equivalence.

*Rules out counterexamples.* MSC 46S10 (Functional analysis over fields other than ℝ or ℂ or the quaternions; non-Archimedean functional analysis), 13J10, 13D09. arXiv math.AG, math.AC. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Solid modules are a class of condensed modules, and solidification is the left adjoint to their inclusion. The derived solid tensor product ⊗ᴸ is the solidification of the derived condensed tensor product. A complex M of solid A-modules is derived I-complete, for an ideal I of A, if M → Rlimₙ(M ⊗ᴸ<sub>A</sub> A/Iⁿ) is an equivalence.

**Problem.** Over a commutative ring A of finite type over ℤ, the derived solid tensor product of two bounded-below derived I-complete complexes is again derived I-complete. For instance, the derived solid tensor square of ℤₚ over ℤ is ℤₚ.

**How the definition helps.** Since solid tensor products of products of ℤ are again products, completion is built in (our own reading of the condensed notes, Proposition 6.3). This removes the ordinary ℤₚ ⊗ ℤₚ over ℤ, which contains a nonzero ℚ-vector space and is not p-adically complete (our own). For a general ideal I, the cited corollary shows that completion at I is symmetric monoidal.

**Paper or page:** [Beilinson-Parshin adeles via solid algebraic geometry](https://arxiv.org/abs/2403.08472), [The 6-Functor Formalism for ℤℓ- and ℚℓ-Sheaves on Diamonds](https://arxiv.org/abs/2209.08135). It says: “In particular, the tensor product of a pair of I-complete eventually connective A■-modules is I-complete.”

**Sources:**

- [Peter Scholze, Lectures on Condensed Mathematics (all results joint with Dustin Clausen), lecture notes, University of Bonn (2019)](https://www.math.uni-bonn.de/people/scholze/Condensed.pdf)
- [Christopher Brav, Grigorii Konovalov, Beilinson-Parshin adeles via solid algebraic geometry, arXiv:2403.08472](https://arxiv.org/abs/2403.08472)

### Unique extension along completed free groups makes solid abelian groups abelian

**Remember:** A condensed abelian group is solid if every map from a profinite set S = lim Sᵢ into it extends uniquely to a homomorphism from the completed free group ℤ\[S\]■ = lim ℤ\[Sᵢ\].

*True by definition.* MSC 46S10 (Functional analysis over fields other than ℝ or ℂ or the quaternions; non-Archimedean functional analysis), 18F20. arXiv math.AG, math.FA. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** For a profinite set S = lim Sᵢ, let ℤ\[S\]■ = lim ℤ\[Sᵢ\], the completed free group on S. A condensed abelian group, a sheaf of abelian groups on profinite sets, is solid if every map from S into it extends uniquely to a group map from ℤ\[S\]■.

**Problem.** Solid abelian groups form an abelian subcategory of condensed abelian groups, closed under all limits, colimits and extensions. Products of copies of ℤ are compact projective generators, and the inclusion has a left adjoint, called solidification.

**How the definition helps.** The unique-extension condition says that solid groups are the modules over the analytic ring ℤ■ (our own). The general theorem on analytic rings then gives the closure properties, generators and left adjoint (our own). The real work is proving that ℤ■ is analytic, using Nöbeling's theorem that continuous integer-valued functions on a profinite set form a free group (our own).

**nLab:** [solid abelian group](https://ncatlab.org/nlab/show/solid+abelian+group). It says: “A solid abelian group is a condensed abelian group A such that for all profinite sets S and all maps f:S → A, there is a unique map g:ℤ\[S\]<sup>□</sup> → A such that f = g ∘ m.”

**Sources:**

- [Peter Scholze, Lectures on Condensed Mathematics (all results joint with Dustin Clausen), lecture notes, University of Bonn (2019)](https://www.math.uni-bonn.de/people/scholze/Condensed.pdf)
