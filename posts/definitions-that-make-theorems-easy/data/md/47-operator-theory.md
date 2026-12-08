### Surjectivity makes an isometry’s adjoint its inverse

**Remember:** A unitary map is a surjective linear isometry between Hilbert spaces, where an isometry preserves norms: ‖Ux‖ = ‖x‖ for all x.

*Rules out counterexamples.* MSC 47A05 (General (adjoints, conjugates, products, inverses, domains, ranges, etc.)). arXiv math.FA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A unitary map is a linear isometry between Hilbert spaces that is also onto. An isometry is a linear map U that preserves norms: ‖Ux‖ = ‖x‖ for every x.

**Problem.** The adjoint of a unitary map is its inverse.

**How the definition helps.** Polarization recovers inner products from norms, so ⟨Ux,Uy⟩ = ⟨x,y⟩ and U∗U = I (our own). A left inverse of a bijection is its inverse, so U∗ = U⁻¹ (our own). The right shift on ℓ² is an isometry that is not onto, and its adjoint is only a left inverse.

**Paper or page:** [Linear Transformation is Isomorphism iff Inverse Equals Adjoint](https://proofwiki.org/wiki/Linear_Transformation_is_Isomorphism_iff_Inverse_Equals_Adjoint). It says: “U is invertible and U⁻¹ = U∗, where U∗ denotes the adjoint of U.”

**Sources:** none listed.

### Taking adjoints preserves the operator norm

**Remember:** On Hilbert spaces, T has operator norm equal to the supremum of \|⟨Tx,y⟩\| over unit vectors x, y, and adjoint T∗ satisfying ⟨Tx,y⟩ = ⟨x,T∗y⟩.

*True by definition.* MSC 47A05 (General (adjoints, conjugates, products, inverses, domains, ranges, etc.)). arXiv math.FA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On Hilbert spaces, the operator norm of a bounded operator T is the supremum of \|⟨Tx,y⟩\| over unit vectors x and y. The adjoint T∗ is the operator with ⟨Tx,y⟩ = ⟨x,T∗y⟩ for all x and y.

**Problem.** A bounded operator between Hilbert spaces and its adjoint have the same operator norm.

**How the definition helps.** Since \|⟨T∗y,x⟩\| = \|⟨Tx,y⟩\|, the two-vector formula for T∗ runs over the same numbers as for T, so the suprema agree (our own). This formula equals the usual supremum of ‖Tx‖, since Cauchy–Schwarz bounds \|⟨Tx,y⟩\| by ‖Tx‖ and y along Tx attains it (our own).

**Paper or page:** [Norm of Adjoint](https://proofwiki.org/wiki/Norm_of_Adjoint). It says: “\\norm A\_{\\map B {H, K} }<sup>2</sup> = \\norm {A<sup>\*}\_{\\map</sup> B {K, H} }<sup>2</sup>”

**Sources:** none listed.

### The adjoint turns a kernel into an orthogonal complement

**Remember:** The adjoint of a bounded linear map T between Hilbert spaces is the map T∗ satisfying ⟨Tx,y⟩ = ⟨x,T∗y⟩ for all x and y.

*True by definition.* MSC 47A05 (General (adjoints, conjugates, products, inverses, domains, ranges, etc.)). arXiv math.FA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The adjoint of a bounded linear map T between Hilbert spaces is the map T∗ with ⟨Tx,y⟩ = ⟨x,T∗y⟩ for all x and y.

**Problem.** For a bounded linear map T between Hilbert spaces, Tx = 0 exactly when x is perpendicular to every output of the adjoint.

**How the definition helps.** By the definition, x is perpendicular to every output T∗y exactly when Tx is perpendicular to every y. A vector perpendicular to every y, including itself, is zero, so the second condition means Tx = 0 (our own).

**Paper or page:** [Kernel of Linear Transformation is Orthocomplement of Image of Adjoint](https://proofwiki.org/wiki/Kernel_of_Linear_Transformation_is_Orthocomplement_of_Image_of_Adjoint). It says: “ker A = (im A∗)⊥”

**Sources:** none listed.

### The inner product definition turns adjoint existence into Riesz representation

**Remember:** An adjoint of a bounded linear map T between Hilbert spaces is a basis-free map T∗ satisfying ⟨Tx,y⟩ = ⟨x,T∗y⟩ for all x and y.

*True by definition.* MSC 47A05 (General (adjoints, conjugates, products, inverses, domains, ranges, etc.)). arXiv math.FA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An adjoint of a bounded linear map T between Hilbert spaces is a map T∗ with ⟨Tx,y⟩ = ⟨x,T∗y⟩ for all x and y. The definition uses no basis.

**Problem.** Every bounded linear map between Hilbert spaces has a unique bounded adjoint.

**How the definition helps.** For each fixed y, the definition asks for a vector that represents the bounded functional x ↦ ⟨Tx,y⟩. Riesz representation gives exactly one such vector T∗y, with norm at most ‖T‖‖y‖ (our own). Uniqueness then makes T∗ linear in y, with the inner product linear in its first variable (our own).

**Paper or page:** [Existence and Uniqueness of Adjoint](https://proofwiki.org/wiki/Existence_and_Uniqueness_of_Adjoint). It says: “each bounded linear transformation between Hilbert spaces has a unique adjoint.”

**Sources:** none listed.

### Invertibility makes polynomial spectral mapping a factorization

**Remember:** The spectrum σ(T) of a bounded operator T consists of all scalars λ where T − λI fails to have a bounded inverse.

*Makes the theorem clean to state or prove.* MSC 47A10 (Spectrum, resolvent). arXiv math.FA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The spectrum σ(T) of a bounded operator T is the set of scalars λ for which T − λI has no bounded inverse.

**Problem.** For a bounded operator T on a nonzero complex Banach space and a polynomial p, σ(p(T)) = p(σ(T)).

**How the definition helps.** Factor p(z) − μ = c(z − λ₁)⋯(z − λₙ) over ℂ, so p(T) − μI is a product of the commuting factors T − λᵢI (our own). Such a product is invertible exactly when each factor is, so μ ∈ σ(p(T)) exactly when some root λᵢ lies in σ(T) (our own). For constant p = c both sides are {c}, since the spectrum is never empty (our own).

**Paper or page:** [Spectral Mapping Theorem for Polynomials](https://proofwiki.org/wiki/Spectral_Mapping_Theorem_for_Polynomials). It says: “\\map {\\sigma<sub>A</sub>} {\\map p x} = p \\sqbrk {\\map {\\sigma<sub>A</sub>} x}”

**Sources:** none listed.

### The continuous spectrum sees failures of surjectivity missed by eigenvalues

**Remember:** A scalar λ is in the continuous spectrum of a bounded operator T when T − λI is one-to-one with dense range short of the whole space.

*Makes the theorem clean to state or prove.* MSC 47A10 (Spectrum, resolvent). arXiv math.FA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A scalar λ lies in the continuous spectrum of a bounded operator T when T − λI is one-to-one and its range is dense but not the whole space. So no nonzero vector goes to zero, yet some vector is missed.

**Problem.** On ℓ², the space of square-summable sequences, the operator that divides coordinate n by n has zero in its continuous spectrum. Zero is not an eigenvalue.

**How the definition helps.** Dividing coordinate n by n is one-to-one, and its range contains every finitely supported sequence, so it is dense (our own). The sequence (1/n) is missed, since its only preimage is (1, 1, 1, …), which is not square-summable (our own).

**Wikipedia:** [Spectrum (functional analysis)](https://en.wikipedia.org/wiki/Spectrum_%28functional_analysis%29). It says: “is injective and has dense range, but is not surjective”

**Sources:** none listed.

### Rank one projectors show numerical range convexity

**Remember:** The numerical range of a complex square matrix A is all values x\*Ax for unit vectors x, or trace(AP) over rank-one orthogonal projections P = xx\*.

*True by definition.* MSC 47A12 (Numerical range, numerical radius). arXiv math.FA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The numerical range of a complex square matrix A is the set of values x\*Ax for unit vectors x. Equivalently, it is the set of trace(AP) over rank-one orthogonal projections P = xx\*, a linear function of P.

**Problem.** The numerical range of a complex square matrix is convex.

**How the definition helps.** Compressing A to the span of two unit vectors keeps both values, so it suffices to treat 2×2 matrices (our own). There the rank-one projections form a 2-sphere, and the linear map P ↦ trace(AP) sends it onto a filled ellipse, a segment or a point (our own). Each of these is convex, so it contains the segment between the two values (our own).

**Wikipedia:** [Numerical range](https://en.wikipedia.org/wiki/Numerical_range). It says: “The image of a 2-sphere under a linear projection is a filled ellipse.”

**Sources:** none listed.

### Normal pseudospectra are spectral neighborhoods

**Remember:** The ε-pseudospectrum of a complex square matrix A is the eigenvalues of all A + E with Euclidean operator norm ‖E‖ ≤ ε, or A's eigenvalues plus z with ‖(A − zI)⁻¹‖ ≥ 1/ε.

*True by definition.* MSC 47A55 (Perturbation theory of linear operators). arXiv math.SP, math.FA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The ε-pseudospectrum of a complex square matrix A is the set of eigenvalues of all matrices A + E with ‖E‖ ≤ ε, in the Euclidean operator norm. Equivalently, it is the eigenvalues of A together with the z where ‖(A − zI)⁻¹‖ ≥ 1/ε.

**Problem.** If A is normal, meaning AA\* = A\*A, its ε-pseudospectrum consists exactly of numbers at distance at most ε from an eigenvalue.

**How the definition helps.** For normal A the spectral theorem gives ‖(A − zI)⁻¹‖ = 1/dist(z, σ(A)) off the spectrum (our own). This is at least 1/ε exactly when z is within ε of an eigenvalue (our own).

**Wikipedia:** [Pseudospectrum](https://en.wikipedia.org/wiki/Pseudospectrum). It says: “The ε-pseudospectrum of a matrix A consists of all eigenvalues of matrices which are ε-close to A:”

**Paper or page:** [Stability Analysis of a Simple Discretization Method for a Class of Strongly Singular Integral Equations](https://arxiv.org/abs/2302.13159v3). It says: “‖(λ𝕀 − AΩ)⁻¹‖ = dist(λ, 𝒞)⁻¹.”

**Sources:** none listed.

### Compact operators cannot have bounded inverses in infinite dimension

**Remember:** A compact linear operator maps bounded sets to sets with compact closure, and the spectrum of T is all λ where T − λI has no bounded inverse.

*Rules out counterexamples.* MSC 47B07 (Linear operators defined by compactness properties). arXiv math.FA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A compact operator is a bounded linear operator that sends bounded sets to sets with compact closure. The spectrum of an operator T is the set of scalars λ for which T − λI has no bounded inverse.

**Problem.** Zero belongs to the spectrum of every compact operator on an infinite-dimensional complex Banach space.

**How the definition helps.** If 0 were outside the spectrum, T would have a bounded inverse, and the identity I = T⁻¹T would be compact (our own). Then the closed unit ball would be compact, which Riesz's lemma rules out in infinite dimension. Without compactness the theorem fails, since the identity is its own bounded inverse.

**Paper or page:** [Spectrum of Compact Linear Operator on Infinite-Dimensional Banach Space contains Zero](https://proofwiki.org/wiki/Spectrum_of_Compact_Linear_Operator_on_Infinite-Dimensional_Banach_Space_contains_Zero). It says: “That is, T is not invertible as a bounded linear operator.”

**Sources:** none listed.

### Compact self-adjoint operators have orthonormal eigenbases

**Remember:** A bounded Hilbert-space operator T is compact if bounded sequences have norm-convergent subsequences, and self-adjoint when ⟨Tx, y⟩ = ⟨x, Ty⟩ for all x, y.

*Rules out counterexamples.* MSC 47B07 (Linear operators defined by compactness properties). arXiv math.FA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A bounded operator T on a Hilbert space is compact if it takes bounded sequences to sequences with norm-convergent subsequences. It is self-adjoint if ⟨Tx,y⟩ = ⟨x,Ty⟩ for all x and y.

**Problem.** Every compact self-adjoint operator on a Hilbert space has an orthonormal basis of eigenvectors with real eigenvalues.

**How the definition helps.** A nonzero compact self-adjoint operator has an eigenvector with nonzero eigenvalue, and the space perpendicular to any eigenvectors is invariant (our own). Take a maximal orthonormal family of eigenvectors, so T maps the space perpendicular to it into itself (our own). There T is compact and self-adjoint with no eigenvector of nonzero eigenvalue, so it is zero, and a basis of that space completes the eigenbasis (our own). Eigenvalues are real because ⟨Tx,x⟩ is real, and multiplication by t on L²\[0,1\], which is not compact, has no eigenvectors at all.

**Wikipedia:** [Spectral theorem](https://en.wikipedia.org/wiki/Spectral_theorem). It says: “Then there is an orthonormal basis of V consisting of eigenvectors of A. Each eigenvalue is real.”

**Sources:** none listed.

### Compactness limits the dimension of nonzero eigenspaces

**Remember:** A compact operator is a bounded linear map that sends every bounded set to one with compact closure.

*Rules out counterexamples.* MSC 47B07 (Linear operators defined by compactness properties). arXiv math.FA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A compact operator is a bounded linear operator that sends bounded sets to sets with compact closure.

**Problem.** For a compact operator on a Hilbert space, every eigenspace for a nonzero eigenvalue is finite-dimensional.

**How the definition helps.** On the eigenspace for λ ≠ 0 the operator T is multiplication by λ, so the closed unit ball B of the eigenspace equals λ⁻¹T(B) (our own). The eigenspace is closed, so B is a closed set with compact closure, hence compact (our own). Riesz's lemma says a closed unit ball is compact only in finite dimension. The identity on ℓ² is bounded but not compact, and its eigenspace at 1 is infinite-dimensional.

**Paper or page:** [Nonzero Eigenvalue of Compact Operator has Finite Dimensional Eigenspace](https://proofwiki.org/wiki/Nonzero_Eigenvalue_of_Compact_Operator_has_Finite_Dimensional_Eigenspace). It says: “Then the eigenspace for λ has finite dimension.”

**Sources:** none listed.

### Finite covers make operator norm limits of compact maps compact

**Remember:** An operator into a Banach space is compact when, for every r &gt; 0, finitely many balls of radius r cover the image of its unit ball.

*True by definition.* MSC 47B07 (Linear operators defined by compactness properties). arXiv math.FA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An operator into a Banach space is compact when, for every r &gt; 0, finitely many balls of radius r cover the image of its unit ball. Because the target is complete, this is the same as the image having compact closure.

**Problem.** An operator norm limit of compact operators into a Banach space is compact.

**How the definition helps.** Pick a compact operator within r/2 of the limit in operator norm, and cover its unit ball image by finitely many balls of radius r/2 (our own). The same centers with radius r then cover the image under the limit (our own).

**Paper or page:** [Space of Compact Linear Transformations is Banach Space](https://proofwiki.org/wiki/Space_of_Compact_Linear_Transformations_is_Banach_Space). It says: “is a Banach space with respect to this norm.”

**Sources:** none listed.

### Relatively compact images survive composition on either side

**Remember:** A linear map between normed spaces is compact when it sends every bounded set to a set with compact closure.

*True by definition.* MSC 47B07 (Linear operators defined by compactness properties). arXiv math.FA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A linear map between normed spaces is compact if it sends every bounded set to a set with compact closure.

**Problem.** Composing a compact operator with a bounded linear operator on either side gives a compact operator whenever the spaces match.

**How the definition helps.** With the bounded map first, the set stays bounded, and the compact map then gives compact closure (our own). With the compact map first, the bounded map sends the compact closure to a compact set that contains the final image (our own).

**nLab:** [compact operator](https://ncatlab.org/nlab/show/compact+operator). It says: “A linear operator is compact if it sends bounded subsets to relatively compact subsets.”

**Sources:** none listed.

### Commuting with the adjoint makes the two kernels agree

**Remember:** A bounded operator T on a Hilbert space is normal if it commutes with its adjoint, T∗T = TT∗.

*Rules out counterexamples.* MSC 47B15 (Hermitian and normal operators (spectral measures, functional calculus, etc.)), 47A05. arXiv math.FA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A bounded operator T on a Hilbert space is normal if it commutes with its adjoint, T∗T = TT∗.

**Problem.** A bounded normal operator and its adjoint have the same kernel, the set of vectors they send to zero.

**How the definition helps.** For normal T, ‖Tx‖² = ⟨T∗Tx,x⟩ = ⟨TT∗x,x⟩ = ‖T∗x‖² for every x. So Tx is zero exactly when T∗x is zero (our own). Without commutation, (a,b) ↦ (b,0) has the first axis as kernel, but its adjoint (a,b) ↦ (0,a) has the second axis.

**Paper or page:** [Kernel of Normal Operator is Kernel of Adjoint](https://proofwiki.org/wiki/Kernel_of_Normal_Operator_is_Kernel_of_Adjoint). It says: “ker A = ker A∗”

**Sources:** none listed.

### Self-adjointness gives real spectrum beyond eigenvalues

**Remember:** A bounded complex Hilbert-space operator T is self-adjoint if ⟨Tx, y⟩ = ⟨x, Ty⟩ for all x, y, with spectrum the λ ∈ ℂ where T − λI has no bounded inverse.

*Rules out counterexamples.* MSC 47B15 (Hermitian and normal operators (spectral measures, functional calculus, etc.)), 47A10. arXiv math.FA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A bounded operator T on a complex Hilbert space is self-adjoint if ⟨Tx,y⟩ = ⟨x,Ty⟩ for all x and y. Its spectrum is the set of complex λ for which T − λI has no bounded inverse.

**Problem.** The spectrum of a bounded self-adjoint operator on a complex Hilbert space is real.

**How the definition helps.** For self-adjoint T, ⟨Tx,x⟩ is real, so ⟨(T − λI)x,x⟩ has imaginary part −(Im λ)‖x‖². Cauchy–Schwarz then gives ‖(T − λI)x‖ ≥ \|Im λ\|‖x‖ (our own). This bound gives closed range, and the same bound for the adjoint gives dense range, so T − λI has a bounded inverse (our own). Multiplication by i is not self-adjoint and has spectrum {i}.

**Paper or page:** [Spectrum of Self-Adjoint Bounded Linear Operator is Real](https://proofwiki.org/wiki/Spectrum_of_Self-Adjoint_Bounded_Linear_Operator_is_Real). It says: “σ(T) ⊆ ℝ”

**Sources:** none listed.

### A dense domain makes the adjoint of an operator well defined

**Remember:** T is densely defined if its domain is dense, and its adjoint T∗ maps y to z satisfying ⟨Tx, y⟩ = ⟨x, z⟩ on that domain whenever such z exists.

*Makes the theorem clean to state or prove.* MSC 47A05 (General (adjoints, conjugates, products, inverses, domains, ranges, etc.)), 47B25. arXiv math.FA, math.SP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The adjoint T\* of an operator T sends y to a vector z with ⟨Tx,y⟩ = ⟨x,z⟩ for all x in the domain of T. It is defined at those y for which such a z exists. T is densely defined if its domain is dense.

**Problem.** The adjoint T\* of a linear operator T on a Hilbert space is a well-defined, single-valued operator exactly when T is densely defined.

**How the definition helps.** Two choices of z differ by a vector perpendicular to the domain, and only zero is perpendicular to a dense subspace. So z is unique exactly when the domain is dense. Without density, adding any nonzero vector perpendicular to the domain gives a second z.

**Wikipedia:** [Unbounded operator](https://en.wikipedia.org/wiki/Unbounded_operator). It says: “The denseness of the domain is necessary and sufficient for the existence of the adjoint (if X and Y are Hilbert spaces) and the transpose; see the sections below.”

**Sources:**

- [J. von Neumann, Allgemeine Eigenwerttheorie Hermitescher Funktionaloperatoren, Mathematische Annalen 102 (1930), 49–131](https://doi.org/10.1007/BF01782338)

### Closability gives densely defined adjoints

**Remember:** A densely defined operator T is closable when its graph closure is still a graph, and T∗ is defined at y when x ↦ ⟨Tx, y⟩ is bounded on its domain.

*Rules out counterexamples.* MSC 47A05 (General (adjoints, conjugates, products, inverses, domains, ranges, etc.)), 46C05. arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A densely defined operator T is closable if the closure of its graph is still a graph, so it contains no vertical pair (0,y) with y ≠ 0. Its adjoint is defined at y when x ↦ ⟨Tx,y⟩ is bounded on the domain.

**Problem.** A densely defined linear operator on a complex Hilbert space has a densely defined adjoint if and only if it is closable.

**How the definition helps.** The vectors y with (0,y) in the closed graph form exactly the orthogonal complement of the adjoint domain (our own). So the adjoint domain is dense exactly when no nonzero such y exists, which is closability (our own). Evaluation f ↦ f(0)·1 on polynomials in L²\[0,1\] is not closable: (1−x)ⁿ tends to zero while its outputs stay 1.

**Paper or page:** [Densely-Defined Linear Operator is Closable iff Adjoint is Densely-Defined](https://proofwiki.org/wiki/Densely-Defined_Linear_Operator_is_Closable_iff_Adjoint_is_Densely-Defined). It says: “A densely-defined linear operator on a complex Hilbert space is closable if and only if its adjoint is also densely-defined.”

**Sources:** none listed.

### Closed densely defined operators are exactly those equal to their double adjoint

**Remember:** Linear T on a Hilbert space H is closed if its graph is closed in H × H; when densely defined, the graph of T∗ is the orthogonal complement of T's turned by (x, y) ↦ (−y, x).

*Makes the theorem clean to state or prove.* MSC 47A05 (General (adjoints, conjugates, products, inverses, domains, ranges, etc.)), 47B25. arXiv math.FA, math.SP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A linear operator T on a Hilbert space H is closed if its graph is closed in H × H, and densely defined if its domain is dense. When T is densely defined, the graph of T∗ is the orthogonal complement of the graph of T turned by (x,y) ↦ (−y,x) (our own).

**Problem.** An operator T on a Hilbert space is closed and densely defined if and only if T\*\* = T.

**How the definition helps.** For closed densely defined T, the adjoint domain is dense, and taking the turned complement twice gives back the closed graph, so T∗∗ = T (our own). Conversely, T∗∗ exists only if T is densely defined, and every adjoint has a closed graph (our own).

**Wikipedia:** [Unbounded operator](https://en.wikipedia.org/wiki/Unbounded_operator). It says: “An operator T is closed and densely defined if and only if T\*\* = T.”

**Sources:**

- [J. von Neumann, Über adjungierte Funktionaloperatoren, Annals of Mathematics 33 (1932), 294–310](https://doi.org/10.2307/1968331)

### Closed graphs give complete domains

**Remember:** The graph norm on the domain of a linear operator T is ‖x‖ + ‖Tx‖, matching the sum norm on its graph of pairs (x, Tx) in X × Y.

*True by definition.* MSC 47A05 (General (adjoints, conjugates, products, inverses, domains, ranges, etc.)). arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The graph norm of a linear operator T from X to Y is ‖x‖ + ‖Tx‖ on the domain of T. The graph of T is the set of pairs (x,Tx) in X × Y, which carries the sum norm.

**Problem.** For a linear operator between Banach spaces, the domain is complete in graph norm exactly when the operator has a closed graph.

**How the definition helps.** The map x ↦ (x,Tx) carries the graph norm to the sum norm, so the domain in graph norm is a copy of the graph (our own). So the domain is complete exactly when the graph is complete (our own). A subspace of the complete space X × Y is complete exactly when it is closed (our own).

**Wikipedia:** [Unbounded operator](https://en.wikipedia.org/wiki/Unbounded_operator). It says: “An operator T is said to be closed if its graph Γ(T) is a closed set.”

**Paper or page:** [The spectral theorem for normal operators on a Clifford module](https://arxiv.org/abs/2112.05201v1). It says: “is a complete normed right module over ℝₙ.”

**Sources:** none listed.

### Partial isometries give every bounded operator a polar decomposition

**Remember:** A partial isometry is a bounded operator preserving lengths orthogonal to its kernel, while the absolute value of A is the positive operator \|A\| = √(A∗A).

*Rules out counterexamples.* MSC 47A05 (General (adjoints, conjugates, products, inverses, domains, ranges, etc.)), 47A68. arXiv math.FA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A partial isometry is a bounded operator that preserves lengths on the orthogonal complement of its kernel, called its initial space. The absolute value of a bounded operator A is the positive operator \|A\| = √(A∗A).

**Problem.** Every bounded operator A between complex Hilbert spaces factors as A = U\|A\|, with U a partial isometry. The factorization is unique when the initial space of U is the closure of the range of \|A\|.

**How the definition helps.** Since ‖\|A\|x‖² = ⟨A∗Ax,x⟩ = ‖Ax‖², the map \|A\|x ↦ Ax is well defined and preserves lengths (our own). Extending it to the closure of the range of \|A\| and setting it to zero on the complement forces uniqueness (our own). For the unilateral shift \|A\| = I, so U is the shift itself, which is not onto, so U cannot always be unitary.

**Wikipedia:** [Polar decomposition](https://en.wikipedia.org/wiki/Polar_decomposition). It says: “The operator U must be weakened to a partial isometry, rather than unitary, because of the following issues.”

**Sources:** none listed.

### The weak operator topology makes taking adjoints continuous, unlike the strong one

**Remember:** The weak operator topology is the weakest making every T ↦ ⟨Tx, y⟩ continuous, and the strong operator topology is the weakest making every T ↦ Tx norm-continuous.

*True by definition.* MSC 47A05 (General (adjoints, conjugates, products, inverses, domains, ranges, etc.)). arXiv math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The weak operator topology is the weakest topology on bounded operators that makes each test T ↦ ⟨Tx,y⟩ continuous. The strong operator topology is the weakest one that makes each map T ↦ Tx continuous in norm.

**Problem.** On an infinite-dimensional Hilbert space, taking adjoints is continuous in the weak operator topology and discontinuous in the strong operator topology.

**How the definition helps.** The number ⟨T∗x,y⟩ is the conjugate of ⟨Ty,x⟩, so each weak test of T∗ is the conjugate of a weak test of T. Hence taking adjoints is continuous in the weak operator topology. For our own strong counterexample, let B be the backward shift on a copy of ℓ² inside the space and zero elsewhere. Then Bⁿ tends strongly to zero, but its adjoint preserves lengths on that copy.

**Wikipedia:** [Weak operator topology](https://en.wikipedia.org/wiki/Weak_operator_topology). It says: “The adjoint operation T → T\*, as an immediate consequence of its definition, is continuous in WOT.”

**Sources:** none listed.

### Closability rules out energy at zero

**Remember:** A nonnegative quadratic form q on D is closed if D is complete under √(‖x‖² + q(x)), and closable when xₙ → 0 with q(xₙ − xₘ) → 0 implies q(xₙ) → 0.

*Rules out counterexamples.* MSC 47A07 (Forms (bilinear, sesquilinear, multilinear)). arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A nonnegative quadratic form q on a subspace D of a Hilbert space is closed if D is complete in the norm √(‖x‖² + q(x)). It is closable if no energy sits at zero: whenever xₙ → 0 and q(xₙ − xₘ) → 0, also q(xₙ) → 0.

**Problem.** Let T be a densely defined linear operator between Hilbert spaces and put q(x)=‖Tx‖² on dom T. Then q is closable exactly when the closure of the graph of T is single-valued, and then q has a closed extension.

**How the definition helps.** With q(x) = ‖Tx‖², the test says that if xₙ → 0 and Txₙ converges, its limit is 0, which is exactly a single-valued graph closure (our own). A closed extension forces the test by completeness, and the closure of T gives the closed extension x ↦ ‖T̄x‖² (our own). Midpoint evaluation on smooth L² functions fails both, by shrinking bumps of height one.

**Paper or page:** [A generalized Birman-Schwinger principle and applications to one-dimensional Schrödinger operators with distributional potentials](https://arxiv.org/abs/2507.02251v2). It says: “Then the form 𝔞ₜ is closed (resp., closable) in ℋ₁ if and only if T is closed (resp., closable).”

**Sources:** none listed.

### Closed graph forms make adjoint products self-adjoint

**Remember:** For closed densely defined T, the energy form is a(u, v) = ⟨Tu, Tv⟩ on T's domain, and a nonnegative form is closed if its domain is complete in √(‖u‖² + a(u, u)).

*True by definition.* MSC 47A07 (Forms (bilinear, sesquilinear, multilinear)). arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a closed, densely defined operator T between Hilbert spaces, the energy form is a(u,v) = ⟨Tu,Tv⟩ on the domain of T. A nonnegative form is closed if its domain is complete in the form norm √(‖u‖² + a(u,u)).

**Problem.** For a closed, densely defined operator T between Hilbert spaces, the product T\*T is nonnegative and self-adjoint. Its domain is the set of u in the domain of T with Tu in the domain of T\*.

**How the definition helps.** The form norm of the energy form is the graph norm of T, so the closed graph makes the form closed. The representation theorem for closed nonnegative forms then gives a nonnegative self-adjoint operator for this form. In our own argument, its domain is the set of u with v ↦ ⟨Tv,Tu⟩ bounded, which means Tu lies in the domain of T∗. There it acts as T∗T (our own).

**Paper or page:** [A generalized Birman-Schwinger principle and applications to one-dimensional Schrödinger operators with distributional potentials](https://arxiv.org/abs/2507.02251v2). It says: “If T is closed, the unique nonnegative self-adjoint operator associated with 𝔞ₜ in ℋ₁ equals T\*T ≥ 0.”

**Sources:** none listed.

### An operator that is not closed has the whole plane as spectrum

**Remember:** A linear operator T on a complex Banach space X is closed if its graph is closed in X × X, and its spectrum is all λ ∈ ℂ where T − λI has no bounded inverse on all of X.

*Rules out counterexamples.* MSC 47A10 (Spectrum, resolvent), 47A05. arXiv math.SP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A linear operator T on a complex Banach space X is closed if its graph is closed in X × X. Its spectrum is the set of λ ∈ ℂ for which T − λI has no bounded inverse defined on all of X.

**Problem.** If an operator T on a Banach space is not closed, then its spectrum is all of ℂ. If T is closed, λ is in the spectrum exactly when T − λ is not a bijection from its domain onto the space.

**How the definition helps.** If T − λI has a bounded inverse defined on all of X, the graph of the inverse is closed. Swapping coordinates and shifting by λ then shows that T is closed (our own short proof). So an operator that is not closed has every λ in its spectrum. For a closed operator, the closed graph theorem makes an inverse bounded as soon as it exists.

**Wikipedia:** [Spectrum (functional analysis)](https://en.wikipedia.org/wiki/Spectrum_%28functional_analysis%29), [Closed linear operator](https://en.wikipedia.org/wiki/Closed_linear_operator). It says: “If the operator T is not closed, then σ(T)=ℂ.”

**Sources:** none listed.

### Compact resolvents give discrete spectra

**Remember:** A closed operator A has compact resolvent if for some z, A − zI has a bounded inverse on the whole space that sends bounded sets to sets with compact closure.

*Makes the theorem clean to state or prove.* MSC 47A10 (Spectrum, resolvent). arXiv math.SP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A closed operator A has compact resolvent if, for some z, A − zI has a bounded inverse on the whole space that is compact. A compact inverse sends bounded sets to sets with compact closure.

**Problem.** Let A be a closed operator with compact resolvent on a complex Banach space. Then every spectral point is an eigenvalue with a finite-dimensional space of generalized eigenvectors, and the spectrum has no finite accumulation point.

**How the definition helps.** The map λ ↦ 1/(λ − z) sends the spectrum of A onto the nonzero spectrum of the compact inverse (our own). A compact operator has only eigenvalues of finite multiplicity away from 0, accumulating only at 0, so A has isolated eigenvalues accumulating only at infinity (our own).

**Wikipedia:** [Resolvent formalism](https://en.wikipedia.org/wiki/Resolvent_formalism). It says: “The spectrum σ(A) of such A is a discrete subset of ℂ.”

**Paper or page:** [Spectral properties of Schrödinger operator with translations and Neumann boundary conditions](https://arxiv.org/abs/2506.23645v1). It says: “its spectrum consists of a countably many eigenvalues with the only accumulation point at infinity”

**Sources:** none listed.

### Defined by invertibility, the spectrum of an operator is never empty

**Remember:** The spectrum of a bounded operator T on a complex Banach space is all λ ∈ ℂ for which T − λI has no bounded inverse.

*Rules out counterexamples.* MSC 47A10 (Spectrum, resolvent), 47B01. arXiv math.SP, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The spectrum of a bounded operator T on a complex Banach space is the set of λ ∈ ℂ for which T − λI has no bounded inverse.

**Problem.** Every bounded operator on a nonzero complex Banach space has nonempty spectrum. This generalizes the fact that every complex square matrix has an eigenvalue.

**How the definition helps.** Off the spectrum, the inverse (T − λI)⁻¹ depends holomorphically on λ. If the spectrum were empty, this inverse would be an entire function of λ that tends to zero at infinity by the Neumann series (our own). Liouville's theorem would make it zero, which is impossible for an inverse. Invertibility matters here: the right shift on ℓ² has no eigenvalues but is not invertible at zero (our own).

**Wikipedia:** [Spectrum (functional analysis)](https://en.wikipedia.org/wiki/Spectrum_%28functional_analysis%29). It says: “In fact every bounded linear operator on a complex Banach space must have a non-empty spectrum.”

**Sources:** none listed.

### Graph norms test resolvent compactness

**Remember:** For closed A, its domain carries the graph norm ‖u‖ + ‖Au‖; z is a resolvent point if (A − zI)⁻¹ is bounded everywhere, and A has compact resolvent if it is compact.

*True by definition. Confidence: medium.* MSC 47A10 (Spectrum, resolvent). arXiv math.SP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The graph norm of a closed operator A is ‖u‖ + ‖Au‖ on the domain of A, and it makes the domain a Banach space. A resolvent point is a scalar z for which A − zI has a bounded inverse defined on the whole space, called the resolvent. A has compact resolvent if this inverse is a compact operator.

**Problem.** Let A be a closed operator with a resolvent point. Then A has compact resolvent exactly when the unit ball of its domain in the graph norm has compact closure in the whole space.

**How the definition helps.** At a resolvent point z, A − zI is a bounded isomorphism from the domain with the graph norm onto the whole space. The resolvent is the domain inclusion composed with this isomorphism's inverse, and the inclusion is the resolvent composed with A − zI (our own). Composing with a bounded map keeps compactness, so one map is compact exactly when the other is (our own).

**Paper or page:** [Conditions for sectoriality and compactness of the resolvent for a non-self-adjoint Sturm--Liouville operator with singular distributional potential](https://arxiv.org/abs/2503.16172v1). It says: “‖L₀y‖ + ‖y‖ ≤ 1”

**Sources:** none listed.

### Self-adjoint spectra admit approximate eigenvectors

**Remember:** λ is an approximate eigenvalue of T if unit vectors in T's domain make (T − λI)x arbitrarily small; otherwise T − λI is bounded below: ‖(T − λI)x‖ ≥ c‖x‖ for some c &gt; 0.

*Rules out counterexamples.* MSC 47A10 (Spectrum, resolvent). arXiv math.SP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A scalar λ is an approximate eigenvalue of T if some unit vectors x in the domain make (T − λI)x as small as we like. Otherwise T − λI is bounded below, which means ‖(T − λI)x‖ ≥ c‖x‖ for some c &gt; 0.

**Problem.** Every spectral point of a self-adjoint operator is an approximate eigenvalue.

**How the definition helps.** If a spectral point λ were not an approximate eigenvalue, T − λI would be bounded below, so one-to-one with closed range. The spectrum of a self-adjoint T is real, and for real λ the orthogonal complement of the range of T − λI is its kernel (our own). So T − λI would be onto with a bounded inverse, and λ would not be in the spectrum. The right shift on ℓ² is bounded below at zero but not onto.

**Paper or page:** [Element of Spectrum of Densely-Defined Linear Operator not in Residual Spectrum is Approximate Eigenvalue/Corollary](https://proofwiki.org/wiki/Element_of_Spectrum_of_Densely-Defined_Linear_Operator_not_in_Residual_Spectrum_is_Approximate_Eigenvalue/Corollary). It says: “Then λ is an approximate eigenvalue of (D(T), T).”

**Sources:** none listed.

### Singular sequences miss isolated finite eigenspaces

**Remember:** A singular sequence for λ is unit vectors xₙ in T's domain converging weakly to 0 while (T − λI)xₙ → 0 in norm.

*Rules out counterexamples.* MSC 47A10 (Spectrum, resolvent). arXiv math.SP. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A singular sequence for λ is a sequence of unit vectors xₙ in the domain of T with (T − λI)xₙ → 0 in norm and xₙ → 0 weakly. Weak convergence to zero makes the sequence escape every fixed finite-dimensional subspace, so it cannot just repeat an eigenvector.

**Problem.** For a self-adjoint operator, λ has a singular sequence exactly when λ belongs to the essential spectrum. The essential spectrum is the spectrum without the isolated eigenvalues of finite multiplicity.

**How the definition helps.** At an isolated eigenvalue of finite multiplicity no singular sequence exists: weak convergence makes the eigenspace component of xₙ tend to zero in norm (our own). On the rest, the spectral gap bounds the norm by a constant times the residual, which tends to zero, contradicting unit norm (our own). At every other spectral point, the spectral projections of shrinking intervals have infinite rank, and orthonormal vectors from their ranges form a singular sequence (our own). This equivalence is Weyl’s criterion.

**Wikipedia:** [Essential spectrum](https://en.wikipedia.org/wiki/Essential_spectrum). It says: “A number λ is in σₑₛₛ(T) if and only if there exists a sequence of unit vectors”

**Sources:** none listed.

### The essential spectrum is defined to survive compact perturbations

**Remember:** The essential spectrum of an operator T is the intersection of the spectra of T + B over all compact operators B.

*True by definition.* MSC 47A10 (Spectrum, resolvent), 47A55. arXiv math.SP, math.FA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The essential spectrum of an operator T is the intersection of the spectra of T + B over all compact operators B. It is the part of the spectrum that no compact perturbation removes.

**Problem.** Adding a compact self-adjoint operator to a self-adjoint operator does not change its essential spectrum (Weyl's theorem).

**How the definition helps.** With this definition the theorem holds at once, because T + K + B runs over the same operators as T + B. The work moves to showing that, for self-adjoint T, this set is the spectrum minus the isolated eigenvalues of finite multiplicity (our own).

**Wikipedia:** [Essential spectrum](https://en.wikipedia.org/wiki/Essential_spectrum). It says: “This explains why it is called the essential spectrum: Weyl (1910) originally defined the essential spectrum of a certain differential operator to be the spectrum independent of boundary conditions.”

**Sources:**

- [H. Weyl, Über gewöhnliche Differentialgleichungen mit Singularitäten und die zugehörigen Entwicklungen willkürlicher Funktionen, Mathematische Annalen 68 (1910), 220–269](https://doi.org/10.1007/BF01474161)

### Two-sided power bounds force scalars

**Remember:** An invertible bounded operator T on a complex Banach space is doubly power bounded if a single constant bounds ‖Tⁿ‖ for all n ∈ ℤ.

*Rules out counterexamples.* MSC 47A10 (Spectrum, resolvent). arXiv math.SP. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** An invertible bounded operator on a complex Banach space is doubly power bounded if one constant bounds ‖Tⁿ‖ for all integers n, positive and negative.

**Problem.** A doubly power bounded operator whose spectrum is a single point λ equals the scalar operator λI (Gelfand’s theorem).

**How the definition helps.** Scale so that λ = 1, and put S = log T, so S has spectrum {0} and exp(zS) has exponential type zero (our own). The two-sided power bound keeps the entire function exp(tS) bounded for real t, so a Phragmén–Lindelöf argument makes it constant, and T = I (our own). One direction is not enough: for the Volterra operator V on L²(0,1), exp(−V) is a contraction with spectrum {1} (our own). Its inverse powers exp(nV) send the constant 1 to functions at least 1 + nx, so they are unbounded (our own).

**Paper or page:** [Spectral decomposition of power-bounded operators: The finite spectrum case](https://arxiv.org/abs/2501.02769v1). It says: “Suppose further that the spectrum σ(a) = {λ} is a singleton. Then a = λe.”

**Sources:** none listed.

### Averaging over a finite group is orthogonal projection onto invariant functions

**Remember:** For a π-preserving finite group action, the averaging operator is Qf(x) = ∑<sub>g∈G</sub> f(gx)/\|G\|, and f is invariant if f(gx) = f(x) almost everywhere for each g.

*True by definition.* MSC 47A15 (Invariant subspaces of linear operators), 60J05, 20C05. arXiv math.PR, math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let a finite group G act measurably on a space and preserve a probability measure π. The averaging operator is Qf(x) = ∑<sub>g∈G</sub> f(gx)/\|G\|, the mean of f over the orbit of x. A function f is invariant if f(gx) = f(x) almost everywhere for each g.

**Problem.** In L²(π), the space of square-integrable functions, the averaging operator Q is the orthogonal projection onto the invariant functions. As a Markov kernel, Q is also reversible with respect to π.

**How the definition helps.** Replacing x by kx only permutes the summands, so Qf is invariant, and Q fixes invariant functions, so Q is a projection onto them (our own). Invariance of π and reindexing by g ↦ g⁻¹ give ⟨Qf,h⟩ = ⟨f,Qh⟩, so the projection is orthogonal (our own). Testing on indicator functions turns this symmetry into detailed balance, which is reversibility.

**Paper or page:** [Group-averaged Markov chains: mixing improvement](https://arxiv.org/abs/2509.02996v2). It says: “Q is the projection operator onto V”

**Sources:**

- [Michael C. H. Choi, Youjia Wang, Group-averaged Markov chains: mixing improvement, arXiv:2509.02996 (2025)](https://arxiv.org/abs/2509.02996v2)

### Unitary dilations bound operator polynomials

**Remember:** A unitary power dilation of T is a unitary U on a larger Hilbert space with Tⁿ = PUⁿ for all n ≥ 0, where P orthogonally projects onto the original space.

*True by definition.* MSC 47A20 (Dilations, extensions, compressions of linear operators). arXiv math.FA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A unitary power dilation of T is a unitary U on a larger Hilbert space with Tⁿ = PUⁿ on the original space for all n ≥ 0. Here P is the orthogonal projection back onto the original space.

**Problem.** Let T be an operator on a Hilbert space with operator norm at most one. For every complex polynomial p, the norm of p(T) is at most the maximum of \|p\| on the closed unit disk.

**How the definition helps.** Applying the dilation to each term gives p(T) = P p(U) on the original space, and a projection cannot increase the norm (our own). The spectral theorem for U bounds ‖p(U)‖ by the maximum of \|p\| on the unit circle, which is at most that on the disk. Sz.-Nagy's theorem supplies the dilation for every contraction.

**Wikipedia:** [Von Neumann's inequality](https://en.wikipedia.org/wiki/Von_Neumann%27s_inequality). It says: “The inequality can be proved by considering the unitary dilation of T, for which the inequality is obvious.”

**Sources:**

- [Béla Sz.-Nagy, Hari Bercovici, Ciprian Foias, and László Kérchy, Contractions and Their Dilations (2010).](https://doi.org/10.1007/978-1-4419-6094-8_1)

### Adjoints preserve the Fredholm property

**Remember:** A bounded Hilbert-space operator T is Fredholm if it is invertible up to compact errors, meaning ST − I and TS − I are compact for some bounded S.

*True by definition.* MSC 47A53 ((Semi-) Fredholm operators; index theories). arXiv math.FA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A bounded operator T on a Hilbert space is Fredholm if it is invertible up to compact errors: some bounded S makes ST − I and TS − I compact.

**Problem.** The adjoint of a bounded operator on a Hilbert space is Fredholm exactly when the operator is Fredholm.

**How the definition helps.** Taking adjoints gives T∗S∗ − I and S∗T∗ − I, which are compact because adjoints of compact operators are compact (our own). So T∗ is Fredholm, and applying this to T∗ gives the converse (our own). By Atkinson's theorem this definition agrees with the usual one by closed range and finite-dimensional kernel and cokernel (our own).

**Paper or page:** [Perturbations of APS Boundary Conditions for Lorentzian Dirac Operators](https://arxiv.org/abs/2408.16696v3). It says: “T\* is Fredholm if and only if T is Fredholm.”

**Sources:** none listed.

### Closed range matters for Fredholmness

**Remember:** A bounded operator T on a Hilbert space is Fredholm when its range is closed and the kernels of T and T∗ are finite-dimensional.

*Rules out counterexamples.* MSC 47A53 ((Semi-) Fredholm operators; index theories). arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A bounded operator T on a Hilbert space is Fredholm when its range is closed and the kernels of T and T\* are finite-dimensional.

**Problem.** A bounded Fredholm operator has finite-dimensional quotient by its range. The dimension of this quotient equals the dimension of the kernel of the adjoint.

**How the definition helps.** The closure of the range is always the orthogonal complement of the kernel of T\*, so a closed range equals that complement (our own). The quotient by a closed subspace is isomorphic to its orthogonal complement, which here is the kernel of T\* (our own). Without closed range this fails: on ℓ² the diagonal operator with entries 1/n has both kernels zero, but its dense range misses (1/n).

**Paper or page:** [Perturbations of APS Boundary Conditions for Lorentzian Dirac Operators](https://arxiv.org/abs/2408.16696v3). It says: “Ker(T) and Ker(T\*) are finite dimensional and T has closed range”

**Sources:** none listed.

### Fredholm as invertible modulo compacts makes compact perturbations harmless

**Remember:** The Calkin algebra is bounded operators modulo compacts; a Hilbert-space operator is Fredholm if invertible there, with index kernel minus cokernel dimension.

*True by definition.* MSC 47A53 ((Semi-) Fredholm operators; index theories), 47L20. arXiv math.FA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Calkin algebra is the algebra of bounded operators on a Hilbert space modulo the compact operators. A bounded operator is Fredholm if its image in the Calkin algebra is invertible. Its index is the dimension of its kernel minus the dimension of its cokernel.

**Problem.** If T is Fredholm and K is compact, then T + K is Fredholm with the same index.

**How the definition helps.** Adding a compact K does not change the image in the Calkin algebra, so T + K is Fredholm. The same holds for every T + sK with 0 ≤ s ≤ 1, and the index is locally constant, so it is equal at both ends (our own). By Atkinson’s theorem, this definition agrees with the classical one, which makes the kernel and cokernel finite-dimensional.

**Wikipedia:** [Atkinson's theorem](https://en.wikipedia.org/wiki/Atkinson%27s_theorem), [Calkin algebra](https://en.wikipedia.org/wiki/Calkin_algebra), [Fredholm operator](https://en.wikipedia.org/wiki/Fredholm_operator). It says: “In other words, an operator T ∈ L(H) is Fredholm, in the classical sense, if and only if its projection in the Calkin algebra is invertible.”

**Sources:**

- [J. W. Calkin, Two-sided ideals and congruences in the ring of bounded operators in Hilbert space, Annals of Mathematics 42 (1941), 839–873](https://doi.org/10.2307/1968771)
- [F. V. Atkinson, The normal solvability of linear equations in normed spaces, Matematicheskii Sbornik 28(70) (1951), 3–14](https://zbmath.org/?q=an:0042.12001)

### Parametrices make Fredholm operators compose

**Remember:** A parametrix for a bounded Banach-space map F is a bounded P with PF − I and FP − I compact; F is Fredholm if its kernel and cokernel are finite-dimensional.

*True by definition.* MSC 47A53 ((Semi-) Fredholm operators; index theories). arXiv math.FA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A parametrix for a bounded linear map F between Banach spaces is an inverse up to compact errors. It is a bounded map P with PF − I and FP − I compact. A bounded linear map is Fredholm if its kernel and cokernel are finite-dimensional.

**Problem.** The composite of two Fredholm maps between Banach spaces is Fredholm.

**How the definition helps.** By Atkinson’s theorem, a map is Fredholm exactly when it has a parametrix. If P₁ and P₂ are parametrices of F₁ and F₂, then P₁P₂ is a parametrix of F₂ ∘ F₁ (our own). Multiplying out leaves only compact errors, because compact operators stay compact when composed with bounded ones.

**nLab:** [Fredholm operator](https://ncatlab.org/nlab/show/Fredholm+operator). It says: “the composite F₂ ∘ F₁ : B₁ ⟶ B₃ is Fredholm”

**Sources:** none listed.

### The Fredholm index gives the Fredholm alternative

**Remember:** A bounded Banach-space operator is Fredholm if it has closed range and finite-dimensional kernel and cokernel, with index kernel minus cokernel dimension.

*Makes the theorem clean to state or prove.* MSC 47A53 ((Semi-) Fredholm operators; index theories), 47B07. arXiv math.FA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A bounded operator between Banach spaces is Fredholm if its range is closed and its kernel and cokernel (the target modulo the range) are finite-dimensional. Its index is the kernel dimension minus the cokernel dimension.

**Problem.** Small or compact changes to a Fredholm operator keep it Fredholm with the same index. In particular, for K compact and λ ≠ 0, λI − K is injective exactly when it is surjective.

**How the definition helps.** Fredholm operators form an open set, the index is locally constant on it, and compact perturbations keep an operator Fredholm. So the index of T + sK is constant for 0 ≤ s ≤ 1, and λI − K has the index zero of λI (our own). Index zero makes the kernel and cokernel dimensions equal, so one is zero exactly when the other is.

**Wikipedia:** [Fredholm operator](https://en.wikipedia.org/wiki/Fredholm_operator), [Fredholm alternative](https://en.wikipedia.org/wiki/Fredholm_alternative). It says: “If a Fredholm operator is modified slightly, it stays Fredholm and its index remains the same.”

**Sources:**

- [Fredholm, E. I. (1903). Sur une classe d'équations fonctionnelles. Acta Mathematica 27, 365–390.](https://doi.org/10.1007/BF02421317)

### Norm resolvents block spectral pollution

**Remember:** Self-adjoint Aₙ converge to A in norm resolvent sense if (Aₙ − iI)⁻¹ → (A − iI)⁻¹ in operator norm, or strongly if pointwise on each fixed vector.

*Rules out counterexamples.* MSC 47A55 (Perturbation theory of linear operators). arXiv math.SP, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Self-adjoint operators Aₙ converge to A in norm resolvent sense when (Aₙ − iI)⁻¹ converges to (A − iI)⁻¹ in operator norm. Strong resolvent convergence asks only for convergence on each fixed vector.

**Problem.** If self-adjoint Aₙ converge to A in norm resolvent sense, every finite limit of spectral points of the Aₙ lies in the spectrum of A. Strong resolvent convergence does not suffice.

**How the definition helps.** λ lies in the spectrum of A exactly when I − (λ − i)(A − iI)⁻¹ is not invertible, and non-invertible operators form a norm-closed set (our own). So spectral points λₙ of Aₙ with λₙ → λ give λ in the spectrum of A. The projections onto the nth coordinate of ℓ² all have eigenvalue one but converge in strong resolvent sense to zero, whose spectrum is {0} (our own).

**Paper or page:** [Diverging eigenvalues in domain truncations of Schrödinger operators with complex potentials](https://arxiv.org/abs/2107.10557v1). It says: “converge to T∞ in the norm resolvent sense (hence there is no spectral pollution)”

**Sources:** none listed.

### Defining the continuous functional calculus by uniqueness makes composition automatic

**Remember:** For normal a in a unital C∗-algebra A, the continuous functional calculus is the unique unital ∗-homomorphism C(σ(a)) → A sending the coordinate function to a.

*True by definition.* MSC 47A60 (Functional calculus for linear operators), 46L05. arXiv math.OA, math.FA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let a be a normal element of a unital C\*-algebra A, with spectrum σ(a). The continuous functional calculus f ↦ f(a) is the only unital \*-homomorphism from C(σ(a)) to A that sends the coordinate function to a.

**Problem.** Let f be continuous on σ(a) and let g be continuous on σ(f(a)). Then (g ∘ f)(a) = g(f(a)).

**How the definition helps.** The map g ↦ (g ∘ f)(a) is a unital \*-homomorphism on C(σ(f(a))) sending the coordinate to f(a), so uniqueness makes it the calculus of f(a) (our own). It is defined because spectral mapping gives σ(f(a)) = f(σ(a)). Uniqueness holds because such a map is fixed on polynomials in the coordinate and its conjugate, which are dense.

**nLab:** [functional calculus](https://ncatlab.org/nlab/show/functional+calculus). It says: “To see uniqueness, notice that any other morphism with these properties coincides with φ on all polynomials in ι and ῑ.”

**Sources:** none listed.

### Spectral projections pull back

**Remember:** When self-adjoint A multiplies by real a on L², Borel f gives f(A) multiplying by f ∘ a, and the spectral projection on Borel B multiplies by 𝟙<sub>B</sub> ∘ a.

*True by definition.* MSC 47A60 (Functional calculus for linear operators). arXiv math.SP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** By the spectral theorem, a self-adjoint operator A acts as multiplication by a real function a on some L² space. For a real Borel function f, the operator f(A) is multiplication by f ∘ a. The spectral projection of A for a Borel set B is multiplication by 𝟙<sub>B</sub> ∘ a, where 𝟙<sub>B</sub> is the indicator of B.

**Problem.** The spectral projection of f(A) for a Borel set B equals the spectral projection of A for the inverse image of B under f.

**How the definition helps.** The spectral projection of f(A) for B is multiplication by 𝟙<sub>B</sub> ∘ f ∘ a. Since 𝟙<sub>B</sub> ∘ f is the indicator of the inverse image of B under f, this is the spectral projection of A for that inverse image (our own).

**Wikipedia:** [Borel functional calculus](https://en.wikipedia.org/wiki/Borel_functional_calculus). It says: “this is multiplication by the composition of h with f.”

**Sources:** none listed.

### Square roots become ordinary functions

**Remember:** A bounded self-adjoint T is positive if ⟨Tx, x⟩ ≥ 0 for all x, and √T applies √t on T's spectrum via the continuous functional calculus.

*Rules out counterexamples.* MSC 47A60 (Functional calculus for linear operators). arXiv math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A bounded self-adjoint operator T is positive if ⟨Tx, x⟩ ≥ 0 for every x, which puts its spectrum in \[0, ∞). Its positive square root √T is the scalar function √t applied to T on its spectrum by the continuous functional calculus.

**Problem.** Every bounded positive operator on a Hilbert space has a unique positive square root.

**How the definition helps.** The functional calculus preserves products and positivity, so √T is positive and squares to T (our own). If B is any positive square root, applying √t to B² = T gives back B, so B = √T (our own). Asking for a positive root removes other roots such as −I for the identity (our own).

**Paper or page:** [The spectral theorem for normal operators on a Clifford module](https://arxiv.org/abs/2112.05201v1). It says: “Then there exists a unique positive operator A ∈ ℬ(ℋₙ) such that A² = T.”

**Sources:** none listed.

### The half-plane test orders fractional powers

**Remember:** A function f on an interval is operator monotone if B − A positive semidefinite implies the same for f(B) − f(A) on all Hermitian matrices with eigenvalues there.

*True by definition.* MSC 47A63 (Linear operator inequalities). arXiv math.FA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A function f on an interval is operator monotone if B − A positive semidefinite implies the same for f(B) − f(A). This must hold for Hermitian matrices of every size with eigenvalues in the interval.

**Problem.** Suppose A and B are positive definite matrices with A ≤ B. Raising both matrices to any real power α with 0 &lt; α ≤ 1 preserves their order.

**How the definition helps.** By Löwner’s theorem, f is operator monotone exactly when it extends holomorphically from the interval into the upper half-plane with nonnegative imaginary part. On (0, ∞), the principal branch extends the power tᵅ to the upper half-plane and multiplies arguments by α (our own). For 0 &lt; α ≤ 1, arguments in (0, π) stay in (0, π), so the imaginary part stays nonnegative (our own). So the power tᵅ is operator monotone.

**Wikipedia:** [Operator monotone function](https://en.wikipedia.org/wiki/Operator_monotone_function). It says: “states that a function f is operator monotone if and only if it allows an analytic continuation to the upper half-plane with non-negative imaginary part.”

**Sources:**

- [Karl Löwner, Über monotone Matrixfunktionen (1934).](https://doi.org/10.1007/bf01170633)

### Rigged Hilbert spaces hold Dirac's eigenvectors as generalized vectors

**Remember:** A rigged Hilbert space Φ ⊂ H ⊂ Φ′ embeds locally convex Φ densely and continuously in H, with antilinear dual Φ′ holding generalized eigenvectors F(Aφ) = λF(φ).

*Makes the theorem clean to state or prove.* MSC 47A70 ((Generalized) eigenfunction expansions of linear operators; rigged Hilbert spaces), 46A11. arXiv math.FA, math-ph. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A rigged Hilbert space is a chain Φ ⊂ H ⊂ Φ′ of test vectors, ordinary vectors and generalized vectors. Φ is a locally convex space densely and continuously embedded in H, and Φ′ is its continuous antilinear dual. A generalized eigenvector of a symmetric operator A acting continuously on Φ is a nonzero F in Φ′ with F(Aφ) = λF(φ) for every φ in Φ.

**Problem.** In the rigged Hilbert space of Schwartz functions in L²(ℝ), point masses and plane waves are complete systems of generalized eigenvectors of position and momentum. Neither operator has an eigenvector in L²(ℝ).

**How the definition helps.** The dual of Schwartz space contains point evaluations and integration against plane waves, which satisfy the eigenvalue equations for position and momentum (our own). Point evaluation and Fourier inversion show that each system is complete, as the nuclear spectral theorem does in general. No L² eigenvector exists, since it would be supported on one point or have constant modulus (our own).

**nLab:** [rigged Hilbert space](https://ncatlab.org/nlab/show/rigged+Hilbert+space). It says: “by enlarging the given Hilbert space ℋ to a space of generalized vectors in which the missing eigenvectors do exist”

**Sources:**

- [I. M. Gel'fand, N. Ya. Vilenkin, Generalized Functions, Vol. 4: Applications of Harmonic Analysis (1961; AMS Chelsea reprint 2016)](https://doi.org/10.1090/chel/380)
- [John E. Roberts, Rigged Hilbert spaces in quantum mechanics, Communications in Mathematical Physics 3 (1966) 98–119](https://doi.org/10.1007/BF01645448)

### Defining singular values by low-rank approximation makes them shrink under multiplication

**Remember:** For a compact operator T between Hilbert spaces, the nth singular value sₙ(T) is its operator-norm distance to operators of rank less than n.

*True by definition.* MSC 47B06 (Riesz operators; eigenvalue distributions; approximation numbers, s-numbers, Kolmogorov numbers, entropy numbers, etc. of operators), 47B10. arXiv math.FA, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a compact operator T between Hilbert spaces, the nth singular value sₙ(T) is the operator-norm distance from T to the operators of rank less than n.

**Problem.** Let T be compact and let A and B be bounded, with the product ATB defined. Then sₙ(ATB) ≤ ‖A‖ sₙ(T) ‖B‖ for every n.

**How the definition helps.** If L has rank below n, so does ALB, and ‖ATB − ALB‖ ≤ ‖A‖ ‖T − L‖ ‖B‖; taking the infimum over L gives the bound (our own). This distance equals the nth eigenvalue of \|T\| = √(T\*T), counted with multiplicity, by truncating the singular value expansion.

**Wikipedia:** [Singular value](https://en.wikipedia.org/wiki/Singular_value). It says: “σₙ(T) = inf { ‖T−L‖ : L is an operator of finite rank &lt; n }.”

**Sources:** none listed.

### Weak limits reveal compact operators

**Remember:** A bounded operator is compact if bounded sets have images with compact closure, and completely continuous if weakly convergent sequences become norm-convergent.

*Rules out counterexamples.* MSC 47B07 (Linear operators defined by compactness properties). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A bounded operator on a Hilbert space is compact if the image of every bounded set has compact closure. It is completely continuous if it turns weakly convergent sequences into norm-convergent ones.

**Problem.** A bounded operator on a Hilbert space is compact exactly when it is completely continuous. So the identity on an infinite-dimensional Hilbert space is not compact.

**How the definition helps.** Every bounded Hilbert space sequence has a weakly convergent subsequence, so a completely continuous operator maps bounded sets to sets with compact closure. Conversely, let T be compact and xₙ → x weakly. Every subsequence of (Txₙ) has a norm-convergent subsequence whose limit must be Tx, so Txₙ → Tx (our own). The identity is not compact, because an orthonormal sequence tends weakly to zero but keeps norm one.

**nLab:** [compact operator](https://ncatlab.org/nlab/show/compact+operator). It says: “For Hilbert spaces and more generally for reflexive Banach spaces, the two notions are equivalent.”

**Sources:** none listed.

### Adjoints preserve Hilbert–Schmidt norms

**Remember:** A bounded operator between separable Hilbert spaces is Hilbert–Schmidt when its orthonormal-basis matrix entries are square-summable, with norm the square root of that sum.

*True by definition.* MSC 47B10 (Linear operators belonging to operator ideals (nuclear, p-summing, in the Schatten-von Neumann classes, etc.)). arXiv math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A bounded operator between separable Hilbert spaces is Hilbert–Schmidt if the squared absolute values of its matrix entries in orthonormal bases have a finite sum. The square root of this sum is the Hilbert–Schmidt norm.

**Problem.** The adjoint of a Hilbert–Schmidt operator is Hilbert–Schmidt with the same norm.

**How the definition helps.** The matrix of the adjoint is the conjugate transpose, which has the same entries up to position and conjugation, so the sum of squares does not change (our own). Parseval’s identity makes the sum independent of the bases (our own).

**Wikipedia:** [Hilbert–Schmidt operator](https://en.wikipedia.org/wiki/Hilbert%E2%80%93Schmidt_operator). It says: “The Hilbert–Schmidt norm does not depend on the choice of orthonormal basis.”

**Sources:** none listed.

### Defining the Fredholm determinant by eigenvalues makes its zeros detect non-invertibility

**Remember:** For trace-class T with summable singular values, the Fredholm determinant det(I + T) multiplies 1 + λ over nonzero eigenvalues λ repeated by algebraic multiplicity.

*True by definition. Confidence: medium.* MSC 47B10 (Linear operators belonging to operator ideals (nuclear, p-summing, in the Schatten-von Neumann classes, etc.)), 45B05. arXiv math.FA, math.SP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A trace-class operator T on a Hilbert space is one whose singular values have a finite sum. Its determinant det(I + T) is the product of 1 + λ over the nonzero eigenvalues λ of T, repeated by algebraic multiplicity.

**Problem.** For a trace-class operator T, det(I + T) = 0 exactly when I + T has no bounded inverse.

**How the definition helps.** The eigenvalues are absolutely summable by Weyl’s inequality ∑\|λ\| ≤ ‖T‖₁, so the product is zero only when some factor 1 + λ is zero (our own). Since T is compact, I + T fails to be invertible exactly when −1 is an eigenvalue.

**nLab:** [Fredholm determinant](https://ncatlab.org/nlab/show/Fredholm+determinant). It says: “and d is an entire function of λ such that d(λ) ≠ 0 iff the integral equation has a unique solution.”

**Sources:**

- [Ivar Fredholm, Sur une classe d’équations fonctionnelles (1903)](https://doi.org/10.1007/BF02421317)
- [Folkmar Bornemann, On the numerical evaluation of Fredholm determinants (2010)](https://doi.org/10.1090/S0025-5718-09-02280-7)

### Defining trace class by completing finite-rank operators makes the trace cyclic

**Remember:** Trace-class operators complete finite-rank operators in the trace norm, the sum of singular values, and the trace extends the finite-rank trace continuously.

*True by definition. Confidence: medium.* MSC 47B10 (Linear operators belonging to operator ideals (nuclear, p-summing, in the Schatten-von Neumann classes, etc.)). arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The trace-class operators on a Hilbert space are the completion of the finite-rank operators in the trace norm, the sum of the singular values. The trace is the continuous extension of the finite-rank trace.

**Problem.** For a trace-class operator T and a bounded operator B on a Hilbert space, tr(TB) = tr(BT).

**How the definition helps.** For finite-rank T, tr(TB) = tr(BT) holds by linear algebra (our own). Both sides are continuous in T for the trace norm, since ‖TB‖₁ and ‖BT‖₁ are at most ‖B‖ ‖T‖₁ (our own). Density of the finite-rank operators extends tr(TB) = tr(BT) to all trace-class T.

**Wikipedia:** [Trace class](https://en.wikipedia.org/wiki/Trace_class). It says: “the space of all finite-rank operators is a dense subspace”

**Sources:** none listed.

### Exterior powers give entire determinants

**Remember:** The Fredholm determinant of trace-class K is det(I + zK) = ∑ zⁿ tr(ΛⁿK), where ΛⁿK acts factorwise on the nth exterior power and the n = 0 term is 1.

*True by definition.* MSC 47B10 (Linear operators belonging to operator ideals (nuclear, p-summing, in the Schatten-von Neumann classes, etc.)), 45B05. arXiv math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Fredholm determinant of a trace-class operator K on a separable Hilbert space is the power series det(I + zK) = ∑ zⁿ tr(ΛⁿK). Here ΛⁿK is K acting on each factor of the nth exterior power, and the term for n = 0 is one.

**Problem.** For a trace-class operator K, the Fredholm determinant det(I + zK) is an entire function of z.

**How the definition helps.** Each coefficient is at most ‖K‖₁ⁿ/(n!) in absolute value, so the series converges on all of ℂ like exp(\|z\| ‖K‖₁) (our own). The bound holds because \|tr(ΛⁿK)\| is at most the sum of products of n distinct singular values. Each such product occurs at least n factorial times in the expansion of ‖K‖₁ⁿ.

**nLab:** [Fredholm determinant](https://ncatlab.org/nlab/show/Fredholm+determinant). It says: “This is often considered as an analytic function of a perturbation parameter λ.”

**Paper or page:** [Numerical Fredholm determinants for matrix-valued kernels on the real line](https://arxiv.org/abs/2507.22875v1). It says: “converges uniformly and absolutely to an entire function of z”

**Sources:** none listed.

### Fredholm determinants isolate noninvertible points

**Remember:** For a trace-class operator A with summable singular values, the Fredholm determinant det(I − A) multiplies 1 − λ over nonzero eigenvalues λ with algebraic multiplicity.

*True by definition.* MSC 47B10 (Linear operators belonging to operator ideals (nuclear, p-summing, in the Schatten-von Neumann classes, etc.)), 47A53. arXiv math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A trace-class operator A is one whose singular values have a finite sum. Its Fredholm determinant det(I − A) is the product of 1 − λ over the nonzero eigenvalues λ of A, with algebraic multiplicity.

**Problem.** Let A(z) be trace-class operators on a separable complex Hilbert space that depend holomorphically, in trace norm, on z in a connected open set. If I − A(z) is invertible at one point, the points where it is not invertible are isolated.

**How the definition helps.** The determinant det(I − A) is zero exactly when I − A is not invertible (our own). So invertibility of I − A(z) is nonvanishing of one scalar function, which is holomorphic in z (our own). It is nonzero at one point, so the identity theorem makes its zeros isolated on the connected domain. The analytic Fredholm theorem gives the same conclusion for compact families, where no determinant need exist.

**Paper or page:** [A generalized Birman-Schwinger principle and applications to one-dimensional Schrödinger operators with distributional potentials](https://arxiv.org/abs/2507.02251v2). It says: “There is a discrete set 𝒟 ⊂ Ω such that \[Iℋ − A(·)\]⁻¹ exists and is analytic on Ω ∖ 𝒟 with poles at the discrete points of 𝒟.”

**Sources:** none listed.

### Trace norm preserves determinant multiplication

**Remember:** For A of finite trace norm, the sum of singular values, the Fredholm determinant det(I + A) continuously extends the finite-rank determinant on a range-containing subspace.

*True by definition.* MSC 47B10 (Linear operators belonging to operator ideals (nuclear, p-summing, in the Schatten-von Neumann classes, etc.)), 45B05. arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a finite-rank operator A on a Hilbert space, det(I + A) is the ordinary determinant on any finite-dimensional subspace containing the range of A. The trace norm of a compact operator is the sum of its singular values. For A of finite trace norm, the Fredholm determinant det(I + A) is the extension of this function that is continuous in trace norm.

**Problem.** If A and B have finite trace norm, the Fredholm determinant of (I + A)(I + B) is the product of their determinants.

**How the definition helps.** For finite-rank A and B, (I + A)(I + B) = I + A + B + AB acts on one finite-dimensional space, where determinants multiply (our own). Products of finite-rank approximations converge in trace norm, so continuity carries the identity to the limit (our own).

**Wikipedia:** [Fredholm determinant](https://en.wikipedia.org/wiki/Fredholm_determinant). It says: “The function det defines a homomorphism of type G → ℂ×”

**Sources:**

- [Barry Simon, Notes on infinite determinants of Hilbert space operators (1977)](https://doi.org/10.1016/0001-8708(77)90057-3)

### Trace-class operators have a trace that does not depend on the basis

**Remember:** A bounded operator T on a separable Hilbert space is trace class if \|T\| = √(T\*T) has a finite diagonal sum ∑ ⟨\|T\|eₖ, eₖ⟩ in some orthonormal basis (eₖ).

*True by definition. Confidence: medium.* MSC 47B10 (Linear operators belonging to operator ideals (nuclear, p-summing, in the Schatten-von Neumann classes, etc.)), 47B06. arXiv math.FA, math.SP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The absolute value of a bounded operator T on a separable Hilbert space is \|T\| = √(T\*T). T is trace class if, in some orthonormal basis (eₖ), the diagonal entries ⟨\|T\|eₖ, eₖ⟩ have a finite sum.

**Problem.** For a trace-class operator T, the sum Σₖ ⟨Teₖ, eₖ⟩ converges absolutely to a number that does not depend on the orthonormal basis (eₖ).

**How the definition helps.** With S = √\|T\| and U from the polar decomposition, T = (US)S, and the defining sum says S is Hilbert–Schmidt (our own). Then ⟨Teₖ, eₖ⟩ = ⟨Seₖ, SU\*eₖ⟩, so Cauchy–Schwarz gives absolute convergence. The sum is the Hilbert–Schmidt inner product of S and SU\*, which Parseval’s identity makes independent of the basis.

**Wikipedia:** [Trace class](https://en.wikipedia.org/wiki/Trace_class). It says: “a trace-class operator is a linear operator for which a trace may be defined, such that the trace is a finite number independent of the choice of basis used to compute the trace.”

**Sources:** none listed.

### Two Hilbert–Schmidt factors give trace class

**Remember:** Singular values of a compact operator A, the eigenvalues of √(A\*A), tend to 0 for compact, are square-summable for Hilbert–Schmidt, and are summable for trace class.

*Rules out counterexamples.* MSC 47B10 (Linear operators belonging to operator ideals (nuclear, p-summing, in the Schatten-von Neumann classes, etc.)). arXiv math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Hilbert–Schmidt operator is a compact operator on a Hilbert space whose singular values (the eigenvalues of √(A\*A)) have a finite sum of squares. Trace class asks for a finite sum, and compactness only for singular values tending to zero.

**Problem.** The product of two Hilbert–Schmidt operators is trace class, meaning its singular values are summable.

**How the definition helps.** Expanding AB through an orthonormal basis between the factors writes it as a sum of rank-one operators with trace norms ‖Ae‖ ‖B\*e‖ (our own). Cauchy–Schwarz bounds their sum by the product of the two Hilbert–Schmidt norms. Compactness is not enough: the diagonal operator with entries 1/√n has a square with trace norm ∑ 1/n = ∞.

**Wikipedia:** [Hilbert–Schmidt operator](https://en.wikipedia.org/wiki/Hilbert%E2%80%93Schmidt_operator). It says: “The product of two Hilbert–Schmidt operators has finite trace-class norm”

**Sources:** none listed.

### Projection measures multiply spectral integrals

**Remember:** A projection-valued measure assigns orthogonal projections with total I, vectorwise countable additivity, and P(A ∩ B) = P(A)P(B), integrating simple functions then uniform limits.

*True by definition.* MSC 47B15 (Hermitian and normal operators (spectral measures, functional calculus, etc.)), 28B05. arXiv math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A projection-valued measure P assigns an orthogonal projection on a Hilbert space to each measurable set, with P of the whole space equal to I. It is countably additive on each vector and turns intersections into products: P(A ∩ B) = P(A)P(B). Its spectral integral replaces each indicator in a simple function by its projection, and extends to bounded measurable functions by uniform limits.

**Problem.** For a projection-valued measure on a Hilbert space, the spectral integrals of bounded measurable functions multiply to the spectral integral of their product.

**How the definition helps.** The product of the indicators of A and B is the indicator of A ∩ B, and P(A ∩ B) = P(A)P(B), so the integral is multiplicative on simple functions (our own). The integral of a simple function has norm at most its supremum, so uniform approximation carries the product rule to bounded measurable functions (our own).

**nLab:** [projection measure](https://ncatlab.org/nlab/show/projection+measure). It says: “P(A₁ ∩ A₂) = P(A₁) P(A₂) for all A₁,A₂ ∈ B where the product is the composition of the operators”

**Sources:** none listed.

### Spectral measures express resolvent entries

**Remember:** For a bounded self-adjoint operator A with spectral projections E(B) on a complex Hilbert space, the spectral measure of a unit vector v is μ(B) = ‖E(B)v‖².

*True by definition. Confidence: medium.* MSC 47B15 (Hermitian and normal operators (spectral measures, functional calculus, etc.)), 44A15. arXiv math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let A be a bounded self-adjoint operator on a complex Hilbert space, with spectral projection E(B) for each Borel set B. The spectral measure of a unit vector v is μ(B) = ‖E(B)v‖².

**Problem.** Use an inner product linear in its first argument. For nonreal z, ⟨(A−zI)⁻¹v,v⟩ equals the integral of 1/(λ−z) against the spectral measure μ of v.

**How the definition helps.** The spectral measure satisfies ⟨f(A)v, v⟩ = ∫ f dμ for every bounded Borel function f (our own). Apply this to the bounded continuous function f(λ) = 1/(λ − z) on the real spectrum, for which f(A) = (A − zI)⁻¹ (our own). For a matrix, μ puts the squared length of the projection of v onto each eigenspace at its eigenvalue (our own).

**Paper or page:** [Spectral analysis of Jacobi operators and asymptotic behavior of orthogonal polynomials](https://arxiv.org/abs/2202.02087v1). It says: “For all z ∈ ℂ with Im z ≠ 0, we have”

**Sources:**

- [Spectral analysis of Jacobi operators and asymptotic behavior of orthogonal polynomials](https://arxiv.org/abs/2202.02087v1)

### The functional calculus definition makes Riesz projections of normal operators orthogonal

**Remember:** For bounded normal A commuting with its adjoint and σ₀ open and closed in its spectrum, the spectral projection χ(A) applies continuous functional calculus to the indicator χ of σ₀.

*True by definition.* MSC 47B15 (Hermitian and normal operators (spectral measures, functional calculus, etc.)), 47A60. arXiv math.SP, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let A be a bounded normal operator on a Hilbert space, one that commutes with its adjoint. Let σ₀ be a part of its spectrum that is open and closed in the spectrum. The spectral projection χ(A) comes from the continuous functional calculus, where χ is 1 on σ₀ and 0 on the rest of the spectrum.

**Problem.** The Riesz projection of A for σ₀ is the integral of (z − A)⁻¹/(2πi) around a contour enclosing σ₀ and no other spectrum. For a bounded normal operator A, it equals the spectral projection χ(A), so it is an orthogonal projection.

**How the definition helps.** χ² = χ and χ̄ = χ, so χ(A) is a self-adjoint idempotent, which is an orthogonal projection (our own). The holomorphic and continuous calculi agree on functions holomorphic near the spectrum. The indicator χ extends by constants near each part, so χ(A) is the Riesz projection.

**nLab:** [Riesz projection](https://ncatlab.org/nlab/show/Riesz+projection). It says: “is an orthogonal projection, and it coincides with the spectral projection”

**Sources:** none listed.

### Essential self-adjointness gives a quantum Hamiltonian a unique time evolution

**Remember:** A densely defined operator H is symmetric if ⟨Hx, y⟩ = ⟨x, Hy⟩, and essentially self-adjoint if it has a unique self-adjoint extension, meaning its closure is self-adjoint.

*True by definition.* MSC 47B25 (Linear symmetric and selfadjoint operators (unbounded)), 81Q10, 47D03. arXiv math.FA, math-ph. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A densely defined operator H on a complex Hilbert space is symmetric if ⟨Hx, y⟩ = ⟨x, Hy⟩ on its domain. A symmetric H is essentially self-adjoint if it has exactly one self-adjoint extension. Equivalently, its closure is self-adjoint.

**Problem.** A densely defined symmetric Hamiltonian H has exactly one strongly continuous unitary evolution exp(−itĤ) with Ĥ extending H exactly when H is essentially self-adjoint.

**How the definition helps.** Stone’s theorem matches strongly continuous unitary groups one to one with self-adjoint generators, so unitary evolutions extending H match self-adjoint extensions of H (our own). Hence the evolution is unique exactly when the self-adjoint extension is.

**Wikipedia:** [Self-adjoint operator](https://en.wikipedia.org/wiki/Self-adjoint_operator), [Extensions of symmetric operators](https://en.wikipedia.org/wiki/Extensions_of_symmetric_operators), [Stone's theorem on one-parameter unitary groups](https://en.wikipedia.org/wiki/Stone%27s_theorem_on_one-parameter_unitary_groups). It says: “A symmetric operator A is said to be essentially self-adjoint if the closure of A is self-adjoint. Equivalently, A is essentially self-adjoint if it has a unique self-adjoint extension.”

**Sources:**

- [von Neumann, J. (1930). Allgemeine Eigenwerttheorie Hermitescher Funktionaloperatoren. Mathematische Annalen 102, 49–131.](https://doi.org/10.1007/BF01782338)
- [Stone, M. H. (1932). On one-parameter unitary groups in Hilbert space. Annals of Mathematics 33(3), 643–648.](https://doi.org/10.2307/1968538)

### Quadratic forms give every nonnegative symmetric operator a self-adjoint extension

**Remember:** For a nonnegative densely defined symmetric operator T, the energy form is Q(ξ, η) = ⟨ξ, Tη⟩ + ⟨ξ, η⟩ on its domain, and the energy space H₁ is that domain's completion.

*Makes the theorem clean to state or prove.* MSC 47B25 (Linear symmetric and selfadjoint operators (unbounded)), 47A20, 47A07. arXiv math.SP, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let T be a densely defined symmetric operator on a Hilbert space H that is nonnegative, meaning ⟨ξ, Tξ⟩ ≥ 0. Its energy form is the inner product Q(ξ, η) = ⟨ξ, Tη⟩ + ⟨ξ, η⟩ on the domain of T. The energy space H₁ is the completion of the domain in this inner product.

**Problem.** Every nonnegative densely defined symmetric operator has a nonnegative self-adjoint extension, the Friedrichs extension. It exists even when the operator has many self-adjoint extensions.

**How the definition helps.** The Riesz representation theorem on H₁ turns the closed form Q into a self-adjoint operator that is at least I (our own). Subtracting I gives a nonnegative self-adjoint extension of T (our own). The one real step is that H₁ maps injectively into H, which follows from closability of the form of a nonnegative symmetric operator.

**Wikipedia:** [Friedrichs extension](https://en.wikipedia.org/wiki/Friedrichs_extension). It says: “This extension is particularly useful in situations where an operator may fail to be essentially self-adjoint or whose essential self-adjointness is difficult to show.”

**Sources:**

- [K. Friedrichs, Spektraltheorie halbbeschränkter Operatoren und Anwendung auf die Spektralzerlegung von Differentialoperatoren, Mathematische Annalen 109 (1934), 465–487](https://doi.org/10.1007/BF01449150)

### Spectral measures replace eigenbases in the spectral theorem

**Remember:** A spectral measure on ℝ assigns an orthogonal projection E(B) to each Borel set B with E(ℝ) = I and ∑ E(Bₙ)x = E(⋃ Bₙ)x in norm for disjoint Bₙ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 47B25 (Linear symmetric and selfadjoint operators (unbounded)), 47A60. arXiv math.FA, math.SP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A spectral measure on ℝ assigns an orthogonal projection E(B) to each Borel set B, with E(ℝ) = I. It is countably additive on each vector: for disjoint Bₙ, ∑ E(Bₙ)x converges in norm to E(⋃ Bₙ)x. E(B) picks out the part of the space where the spectral value lies in B, so no eigenvectors are needed.

**Problem.** Self-adjoint operators on a complex Hilbert space correspond bijectively to spectral measures on ℝ through A=∫λ E(dλ). This includes bounded and unbounded operators.

**How the definition helps.** Spectral measures need no eigenvectors, so the theorem covers operators that have none, such as multiplication by x on L²\[0,1\]. The proof is still real work; one route goes through the Gelfand representation.

**nLab:** [spectral theorem](https://ncatlab.org/nlab/show/spectral+theorem). It says: “theorem: there is a one to one correspondence of (bounded or unbounded) selfadjoint operators A and spectral measures E such that A = ∫ λ E(dλ)”

**Sources:**

- [J. von Neumann, Allgemeine Eigenwerttheorie Hermitescher Funktionaloperatoren, Mathematische Annalen 102 (1930) 49–131](https://doi.org/10.1007/BF01782338)

### The Cayley transform turns self-adjoint extensions into unitary extensions

**Remember:** For closed symmetric S, the Cayley transform (S − iI)(S + iI)⁻¹ maps ran(S + iI) isometrically onto ran(S − iI), whose orthogonal complement dimensions are the deficiency indices.

*Makes the theorem clean to state or prove.* MSC 47B25 (Linear symmetric and selfadjoint operators (unbounded)), 47A20. arXiv math.SP, math.FA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let S be the closure of a densely defined symmetric operator on a complex Hilbert space. Its Cayley transform (S − iI)(S + iI)⁻¹ is an isometry from the range of S + iI onto the range of S − iI. The deficiency indices are the dimensions of the orthogonal complements of these two ranges.

**Problem.** Von Neumann's theorem says that a densely defined symmetric operator has a self-adjoint extension exactly when its two deficiency indices are equal. It has exactly one when both are zero.

**How the definition helps.** Self-adjoint extensions of the operator correspond to unitary extensions of its Cayley transform. A unitary extension of the isometry must map the complement of its domain unitarily onto the complement of its range (our own). Such a map exists exactly when these dimensions agree, and it is unique exactly when both complements are zero.

**Wikipedia:** [Extensions of symmetric operators](https://en.wikipedia.org/wiki/Extensions_of_symmetric_operators), [Cayley transform](https://en.wikipedia.org/wiki/Cayley_transform). It says: “finding self-adjoint extensions, with various requirements, of symmetric operators is equivalent to finding unitary extensions of suitable partial isometries.”

**Sources:**

- [J. von Neumann, Allgemeine Eigenwerttheorie Hermitescher Funktionaloperatoren, Mathematische Annalen 102 (1930), 49–131](https://doi.org/10.1007/BF01782338)

### The spectral theorem needs self-adjoint operators, not only symmetric ones

**Remember:** A densely defined operator A is symmetric if ⟨Ax, y⟩ = ⟨x, Ay⟩ on its domain, so A ⊆ A\*, and self-adjoint if A = A\*.

*Rules out counterexamples.* MSC 47B25 (Linear symmetric and selfadjoint operators (unbounded)), 47A60. arXiv math.SP, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A densely defined operator A on a Hilbert space is symmetric if ⟨Ax, y⟩ = ⟨x, Ay⟩ on its domain, that is A ⊆ A\*. It is self-adjoint if A = A\*, so the adjoint has no larger domain.

**Problem.** Every self-adjoint operator on a Hilbert space is unitarily equivalent to multiplication by a real function on an L² space. So it has real spectrum and a functional calculus.

**How the definition helps.** Multiplication by a real function equals its own adjoint, domains included, so only self-adjoint operators can have the form the spectral theorem gives (our own). For −i d/dx on L²\[0,1\] with domain H¹₀(0,1), the adjoint acts on all of H¹(0,1), so this symmetric operator is not self-adjoint. In our own comparison, the periodic domain of f in H¹(0,1) with f(0) = f(1) gives a self-adjoint operator.

**Wikipedia:** [Self-adjoint operator](https://en.wikipedia.org/wiki/Self-adjoint_operator), [Hellinger–Toeplitz theorem](https://en.wikipedia.org/wiki/Hellinger%E2%80%93Toeplitz_theorem). It says: “Although the distinction between a symmetric operator and a (essentially) self-adjoint operator is subtle, it is important since self-adjointness is the hypothesis in the spectral theorem.”

**Sources:**

- [von Neumann, J. (1930). Allgemeine Eigenwerttheorie Hermitescher Funktionaloperatoren. Mathematische Annalen 102, 49–131.](https://doi.org/10.1007/BF01782338)

### Unbounded operators commute when their spectral projections commute (Nelson's example)

**Remember:** Two self-adjoint operators, possibly unbounded, commute if every spectral projection of one commutes with every spectral projection of the other.

*Rules out counterexamples. Confidence: medium.* MSC 47B25 (Linear symmetric and selfadjoint operators (unbounded)), 47A60. arXiv math.SP, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Two self-adjoint operators A and B, possibly unbounded, commute if every spectral projection of A commutes with every spectral projection of B.

**Problem.** If two self-adjoint operators A and B commute, all bounded Borel functions of them commute, and so do their unitary groups exp(itA) and exp(isB).

**How the definition helps.** Bounded Borel functions are uniform limits of finite linear combinations of spectral projections, so they commute when the projections do. The unitary groups are among these functions. Nelson’s differential operators commute on a common invariant core, yet their unitary groups do not commute. The definition excludes this example.

**nLab:** [unbounded operator](https://ncatlab.org/nlab/show/unbounded+operator). It says: “Nelson's example shows that the rather involved definition of commutativity of two unbounded operators is well motivated, because a more naive one will have unwanted consequences.”

**Sources:**

- [Edward Nelson, Analytic vectors, Annals of Mathematics 70 (1959) 572–615](https://doi.org/10.2307/1970331)

### Unitary changes preserve extremal extensions

**Remember:** The energy order A ≤ B requires dom(√B) ⊆ dom(√A) and ‖√A x‖ ≤ ‖√B x‖, giving S least Krein–von Neumann and greatest Friedrichs nonnegative self-adjoint extensions.

*True by definition.* MSC 47B25 (Linear symmetric and selfadjoint operators (unbounded)). arXiv math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The energy order compares nonnegative self-adjoint operators. It puts A ≤ B if the domain of √B lies in that of √A and ‖√A x‖ ≤ ‖√B x‖ there. The Krein–von Neumann and Friedrichs extensions of a nonnegative symmetric operator S are its least and greatest nonnegative self-adjoint extensions in this order.

**Problem.** Let S be a densely defined closed nonnegative symmetric operator, and let U be unitary. The Friedrichs and Krein–von Neumann extensions of USU\* are U times those of S times U\*.

**How the definition helps.** Conjugation by U preserves norms, so it preserves the energy order and maps the nonnegative self-adjoint extensions of S onto those of USU\* (our own). It therefore maps the least and greatest extensions to the least and greatest ones. Krein’s theorem gives their existence and identifies them with the named extensions.

**Paper or page:** [Some Remarks On Krein--von Neumann Extensions](https://arxiv.org/abs/2504.11718v2). It says: “among all non-negative self-adjoint extensions of S, there exist two distinguished ones”

**Sources:** none listed.

### Square integrable kernels give Hilbert–Schmidt operators

**Remember:** An operator K on L²\[0,1\] is Hilbert–Schmidt with norm √(∑ ‖Ke‖²) when that basis sum is finite, and a kernel k defines (Kf)(x) = ∫₀¹ k(x,y)f(y) dy.

*True by definition.* MSC 47B34 (Kernel operators). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An operator K on L²\[0,1\] is Hilbert–Schmidt if ∑ ‖Ke‖² over an orthonormal basis is finite, and the square root of this sum is its Hilbert–Schmidt norm. The integral operator with kernel k is (Kf)(x) = ∫₀¹ k(x,y)f(y) dy.

**Problem.** Every square integrable kernel on the unit square defines a Hilbert–Schmidt operator. Its Hilbert–Schmidt norm equals the L² norm of the kernel.

**How the definition helps.** For a basis vector e, (Ke)(x) is the coefficient of k(x,·) against the conjugate of e. Parseval’s identity in y then gives ∑ₑ \|(Ke)(x)\|² = ∫₀¹ \|k(x,y)\|² dy for almost every x, since the conjugate basis is also orthonormal (our own). Integrating in x, with Tonelli’s theorem to exchange sum and integral, gives ‖K‖²<sub>HS</sub> = ‖k‖₂².

**Wikipedia:** [Hilbert–Schmidt operator](https://en.wikipedia.org/wiki/Hilbert%E2%80%93Schmidt_operator). It says: “with kernel k is a Hilbert–Schmidt operator and ‖K‖HS = ‖k‖₂.”

**Sources:** none listed.

### Essential range discards invisible values

**Remember:** The essential range of a measurable function f consists of all values λ whose every neighborhood has an inverse image of positive measure.

*Rules out counterexamples.* MSC 47B38 (Linear operators on function spaces (general)), 47A10. arXiv math.SP. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The essential range of a measurable function f is the set of values λ that f comes close to on a set of positive measure. That is, every neighborhood of λ has an inverse image of positive measure, so values taken only on null sets do not count.

**Problem.** Suppose the measure space is a countable union of sets of finite measure. For bounded measurable f, the spectrum of multiplication by f on L² equals its essential range.

**How the definition helps.** Outside the essential range, \|f − λ\| is bounded below almost everywhere, so multiplication by 1/(f − λ) is a bounded inverse (our own). Inside it, normalized indicators of finite positive-measure sets where f is near λ show that f − λ has no bounded inverse (our own). A function equal to one at a single point and zero elsewhere acts as zero on Lebesgue L², so the value one is not spectral (our own).

**Wikipedia:** [Multiplication operator](https://en.wikipedia.org/wiki/Multiplication_operator). It says: “is the essential range of f”

**Sources:** none listed.

### Dissipative operators make semigroup generation easy to check

**Remember:** A Banach-space operator A is dissipative if ‖(λ − A)x‖ ≥ λ‖x‖ for λ &gt; 0, meaning Re⟨Ax, x⟩ ≤ 0 in Hilbert space, and maximally dissipative if λ₀ − A is also onto for some λ₀ &gt; 0.

*Makes the theorem clean to state or prove.* MSC 47B44 (Linear accretive operators, dissipative operators, etc.), 47D06. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An operator A on a Banach space is dissipative if ‖(λ − A)x‖ ≥ λ‖x‖ for all λ &gt; 0 and x in its domain. In a Hilbert space this means Re⟨Ax, x⟩ ≤ 0. A is maximally dissipative if, also, λ₀ − A is onto for some λ₀ &gt; 0.

**Problem.** A linear operator A on a Banach space generates a strongly continuous contraction semigroup exactly when it is densely defined and maximally dissipative. The evolution u′=Au then has a unique mild solution for each initial vector, with ‖u(t)‖ ≤ ‖u(0)‖.

**How the definition helps.** Dissipativity gives ‖(λ − A)⁻¹‖ ≤ 1/λ, which is the Hille–Yosida resolvent bound for contraction semigroups (our own). The Lumer–Phillips theorem turns this bound and surjectivity at one λ₀ into generation of a contraction semigroup. Its orbits are the mild solutions, and contractions give ‖u(t)‖ ≤ ‖u(0)‖.

**Wikipedia:** [Lumer–Phillips theorem](https://en.wikipedia.org/wiki/Lumer%E2%80%93Phillips_theorem), [C0-semigroup](https://en.wikipedia.org/wiki/C0-semigroup). It says: “Of more practical importance are however the much easier to verify conditions given by the Lumer–Phillips theorem.”

**Sources:**

- [G. Lumer, R. S. Phillips, Dissipative operators in a Banach space, Pacific Journal of Mathematics 11 (1961) 679–698](https://doi.org/10.2140/pjm.1961.11.679)

### Resolvent powers are time moments

**Remember:** A uniformly continuous semigroup T(t) on a complex Banach space has T(0) = I, T(s + t) = T(s)T(t), T(t) → I in norm as t ↓ 0, and generator the norm limit of (T(t) − I)/t.

*True by definition.* MSC 47D03 (Groups and semigroups of linear operators), 44A10. arXiv math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A uniformly continuous semigroup on a complex Banach space is a family of bounded operators T(t), t ≥ 0, with T(0) = I and T(s + t) = T(s)T(t). It must satisfy T(t) → I in norm as t ↓ 0. Its generator A is the norm limit of (T(t) − I)/t as t ↓ 0.

**Problem.** Suppose ‖T(t)‖ ≤ M exp(ωt) and Re λ &gt; ω. Then for each integer n ≥ 1, (λI − A)⁻ⁿ = ∫₀<sup>∞</sup> tⁿ⁻¹/(n − 1)! · exp(−λt)T(t) dt.

**How the definition helps.** For Re λ &gt; ω the resolvent is the Laplace transform (λI − A)⁻¹ = ∫₀<sup>∞</sup> exp(−λt)T(t) dt (our own). Multiplying n copies of this integral gives the operator T(t₁ + ⋯ + tₙ) by the semigroup law (our own). Grouping by the total time t, the times with sum t fill a simplex of volume tⁿ⁻¹/(n − 1)!, which gives the weight (our own). The growth bound makes all integrals converge absolutely (our own).

**Paper or page:** [On the Properties of the Semigroup Generated by the RL Fractional Integral](https://arxiv.org/abs/2405.05265v1). It says: “Let T be a uniformly continuous semigroup of type (M,ω) with the infinitesimal generator A.”

**Sources:** none listed.

### Convolving time laws composes averages

**Remember:** A convolution semigroup of subprobability measures μₜ on \[0, ∞) has μₛ ∗ μₜ = μₛ₊ₜ with μₜ tending to unit mass μ₀ at 0, defining subordinate operators Sμ(t)x = ∫ S(r)x dμₜ(r).

*True by definition.* MSC 47D06 (One-parameter semigroups and linear evolution equations). arXiv math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A convolution semigroup is a family of subprobability measures μₜ, t ≥ 0, on \[0, ∞) whose convolutions satisfy μₛ ∗ μₜ = μₛ₊ₜ. Here μ₀ is the unit mass at zero, and μₜ tends to μ₀ against continuous compactly supported functions as t ↓ 0. The subordinate operators average a semigroup S over random times: Sμ(t)x = ∫ S(r)x dμₜ(r).

**Problem.** Let S be a uniformly bounded, strongly continuous semigroup on a Banach space. Then the subordinate operators Sμ(t) of a convolution semigroup form a uniformly bounded, strongly continuous semigroup.

**How the definition helps.** Composing two averages gives a double integral of S(r + s)x, and convolution of the measures is exactly this addition of times, so the semigroup law holds (our own). Total mass at most one keeps the uniform bound. As t ↓ 0 the measures concentrate at zero, where S(r)x → x, which gives strong continuity.

**Paper or page:** [Final State Observability in Banach spaces with applications to Subordination and Semigroups induced by L{é}vy processes](https://arxiv.org/abs/2202.05835v2). It says: “is again a bounded C₀-semigroup on X.”

**Sources:** none listed.

### Eventually norm-continuous semigroups let the spectrum decide exponential stability

**Remember:** A strongly continuous semigroup T(t) is eventually norm-continuous if it is operator-norm continuous past some time, and its growth bound is inf{ω : ‖T(t)‖ ≤ M exp(ωt)}.

*Rules out counterexamples.* MSC 47D06 (One-parameter semigroups and linear evolution equations), 35B35. arXiv math.AP, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A strongly continuous semigroup T(t) is eventually norm-continuous if t ↦ T(t) is continuous in operator norm for all t beyond some time. Analytic semigroups, such as those that uniformly elliptic operators generate, have this property. The growth bound of T(t) is the infimum of all ω with ‖T(t)‖ ≤ M exp(ωt) for some M.

**Problem.** For an eventually norm-continuous semigroup, the growth bound equals the largest real part in the spectrum of the generator A. So the semigroup decays exponentially exactly when that largest real part is negative.

**How the definition helps.** Norm continuity gives the spectral mapping theorem σ(T(t)) ∖ {0} = exp(tσ(A)), and the spectral radius of T(t) is always exp(t times the growth bound) (our own). Without the condition the two numbers can differ. Zabczyk built a semigroup on a Hilbert space whose growth bound is above the supremum of the real parts in the spectrum of its generator. So for parabolic equations, whose semigroups are analytic, linear stability can be read off the spectrum (our own).

**Wikipedia:** [C0-semigroup](https://en.wikipedia.org/wiki/C0-semigroup). It says: “There are examples where s(A) &lt; ω₀(T). If s(A) = ω₀(T), then T is said to satisfy the spectral determined growth condition. Eventually norm-continuous semigroups satisfy the spectral determined growth condition.”

**Sources:**

- [K.-J. Engel and R. Nagel, One-Parameter Semigroups for Linear Evolution Equations, Graduate Texts in Mathematics 194, Springer, 2000](https://doi.org/10.1007/b97696)

### Mild solutions make well-posedness the same as generating a semigroup

**Remember:** For a closed Banach-space operator A, a mild solution from x is a continuous map u: \[0, ∞) → X whose integral v(t) = ∫₀ᵗ u(s) ds lies in dom(A) with Av(t) = u(t) − x.

*Makes the theorem clean to state or prove.* MSC 47D06 (One-parameter semigroups and linear evolution equations). arXiv math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For a closed operator A on a Banach space X, a mild solution with initial vector x is a continuous map u: \[0, ∞) → X. Its integral v(t) = ∫₀ᵗ u(s) ds must lie in the domain of A and satisfy Av(t) = u(t) − x for all t ≥ 0. Only the integral, not u itself, must lie in the domain.

**Problem.** For a closed operator A, every initial vector x in X has a unique mild solution exactly when A generates a strongly continuous semigroup T(t). The mild solution is then u(t) = T(t)x.

**How the definition helps.** Because only v(t) must lie in the domain of A, the equation makes sense for every initial vector. In our own account, the well-posedness theorem for semigroups says that unique mild solutions for all x amount to A generating a strongly continuous semigroup. If A generates T, then A applied to ∫₀ᵗ T(s)x ds gives T(t)x − x, so u(t) = T(t)x.

**Wikipedia:** [C0-semigroup](https://en.wikipedia.org/wiki/C0-semigroup). It says: “Any classical solution is a mild solution. A mild solution is a classical solution if and only if it is continuously differentiable.”

**Sources:**

- [W. Arendt, C. Batty, M. Hieber, F. Neubrander, Vector-valued Laplace Transforms and Cauchy Problems, 2nd ed., Birkhäuser (2011)](https://doi.org/10.1007/978-3-0348-0087-7)

### Strong continuity lets semigroups have unbounded generators, as Hille–Yosida needs

**Remember:** A strongly continuous semigroup T(t) has T(0) = I, T(s + t) = T(s)T(t), and continuous orbits t ↦ T(t)x for each x, with generator the derivative of T(t)x at t = 0 where it exists.

*Makes the theorem clean to state or prove.* MSC 47D06 (One-parameter semigroups and linear evolution equations). arXiv math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A one-parameter semigroup is a family of bounded operators T(t), t ≥ 0, with T(0) = I and T(s + t) = T(s)T(t). It is strongly continuous if t ↦ T(t)x is continuous for each vector x. This allows an unbounded generator A, the derivative of T(t)x at t = 0 where it exists (our own).

**Problem.** Fix M ≥ 1 and real ω, and let A be closed and densely defined on a Banach space, with resolvent R(λ) = (λI − A)⁻¹. Then A generates a strongly continuous semigroup bounded by M exp(ωt) exactly when R(λ) exists with ‖R(λ)ⁿ‖ ≤ M/(λ − ω)ⁿ for all real λ &gt; ω and n ≥ 1.

**How the definition helps.** Norm continuity would force a bounded generator, which the heat and wave equations do not have, so continuity is asked vector by vector (our own examples). Strong continuity makes the generator closed and densely defined, and the resolvent is the Laplace transform of the semigroup, which gives the resolvent bounds (our own). The converse builds the semigroup from A by the Yosida approximation with bounded operators (our own).

**Wikipedia:** [C0-semigroup](https://en.wikipedia.org/wiki/C0-semigroup), [Hille–Yosida theorem](https://en.wikipedia.org/wiki/Hille%E2%80%93Yosida_theorem). It says: “The infinitesimal generator of a strongly continuous one-parameter semigroup is a closed linear operator defined on a dense linear subspace of X.”

**Sources:**

- [K. Yosida, On the differentiability and the representation of one-parameter semi-group of linear operators, Journal of the Mathematical Society of Japan 1 (1948), 15–21](https://doi.org/10.2969/jmsj/00110015)

### Commutators make differential operator order subadditive under composition

**Remember:** With commutator \[P, f\]u = P(fu) − fP(u) against smooth functions f, a linear operator P has order at most k when any k + 1 nested commutators vanish.

*True by definition.* MSC 47F05 (General theory of partial differential operators), 13N10. arXiv math.AP, math.AC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The commutator \[P, f\] of a linear map P on smooth functions with multiplication by a smooth f acts on u as P(fu) − fP(u). P has order at most k if any k + 1 nested commutators of this kind give zero.

**Problem.** If P has order at most k and Q has order at most l, then PQ has order at most k + l.

**How the definition helps.** The rule \[PQ, f\] = \[P, f\]Q + P\[Q, f\] sends each commutator to one factor (our own). After k + l + 1 commutators, each term has more than k on P or more than l on Q, so it vanishes. This order agrees with the usual one, the highest derivative in local coordinates.

**Wikipedia:** [Differential operator](https://en.wikipedia.org/wiki/Differential_operator). It says: “This characterization of linear differential operators shows that they are particular mappings between modules over a commutative algebra, allowing the concept to be seen as a part of commutative algebra.”

**Sources:** none listed.

### Maximal monotone graphs retain limits

**Remember:** A graph of pairs in a real Hilbert space is monotone if ⟨x − y, u − v⟩ ≥ 0 for all its pairs, and maximal monotone if every pair keeping that inequality against it belongs to it.

*Rules out counterexamples.* MSC 47H05 (Monotone operators and generalizations). arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A graph, a set of pairs in a real Hilbert space, is monotone if ⟨x − y, u − v⟩ ≥ 0 for any two pairs (x, u) and (y, v). It is maximal monotone if every pair that satisfies this inequality against all graph pairs already belongs to the graph.

**Problem.** On a real Hilbert space, let pairs (xₙ, uₙ) of a maximal monotone graph have xₙ → x weakly and uₙ → u in norm. Then (x, u) belongs to the graph.

**How the definition helps.** For each graph pair (y, v), the inequality ⟨xₙ − y, uₙ − v⟩ ≥ 0 passes to the limit, because a weakly convergent sequence is bounded (our own). So (x, u) satisfies the inequality against every pair, and maximality puts it in the graph (our own). Without maximality this fails: the zero operator on the positive reals has pairs (1/n, 0) whose limit (0, 0) is missing (our own).

**Paper or page:** [A strongly convergent inertial inexact proximal-point algorithm for monotone inclusions with applications to variational inequalities](https://arxiv.org/abs/2407.03485v2). It says: “T is maximal monotone if and only if T = T⁰.”

**Sources:**

- [George J. Minty, Monotone (nonlinear) operators in Hilbert space (1962)](https://doi.org/10.1215/S0012-7094-62-02933-2)

### Composed averaged maps fix exactly the points that every factor fixes

**Remember:** A Hilbert-space map N is nonexpansive if ‖Nx − Ny‖ ≤ ‖x − y‖, and T is λ-averaged for 0 &lt; λ &lt; 1 when T = (1 − λ)I + λN for such a nonexpansive N.

*True by definition.* MSC 47H09 (Contraction-type mappings, nonexpansive mappings, A-proper mappings, etc.), 47H10. arXiv math.OC, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A map N on a Hilbert space is nonexpansive if ‖Nx − Ny‖ ≤ ‖x − y‖ for all x and y. For 0 &lt; λ &lt; 1, a map T is λ-averaged if T = (1 − λ)I + λN for some nonexpansive N. A map is averaged if it is λ-averaged for some λ.

**Problem.** A finite composition of averaged maps on a Hilbert space is averaged. If the maps have a common fixed point, the fixed points of the composition are exactly the common fixed points.

**How the definition helps.** Expanding the composition gives a convex combination of nonexpansive maps with identity weight ∏(1 − λᵢ) &gt; 0, so it is averaged (our own). A λ-averaged T with fixed point p satisfies ‖Tx − p‖² ≤ ‖x − p‖² − ((1 − λ)/λ)‖Tx − x‖² (our own). If the composition fixes x and p is a common fixed point, the distance to p cannot drop at any step. The inequality then forces every step to fix x, so x is fixed by every factor.

**Paper or page:** [Unrestricted Douglas-Rachford algorithms for solving convex feasibility problems in Hilbert space](https://arxiv.org/abs/2204.00275v2). It says: “then Fix(T) = ⋂ᵢ₌₁ⁿ Fix(Tᵢ).”

**Sources:**

- [Kay Barshad, Aviv Gibali, Simeon Reich, Unrestricted Douglas-Rachford algorithms for solving convex feasibility problems in Hilbert space, arXiv:2204.00275v2 (2022)](https://arxiv.org/abs/2204.00275v2)

### Firmly nonexpansive maps are exactly averages of identity and nonexpansive maps

**Remember:** A map T on a Hilbert space is firmly nonexpansive if ‖Tx − Ty‖² ≤ Re⟨Tx − Ty, x − y⟩ for all x and y.

*True by definition.* MSC 47H09 (Contraction-type mappings, nonexpansive mappings, A-proper mappings, etc.), 47H10. arXiv math.OC, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A map T on a Hilbert space is firmly nonexpansive if ‖Tx − Ty‖² ≤ Re⟨Tx − Ty, x − y⟩ for all x and y.

**Problem.** On a Hilbert space, T is firmly nonexpansive exactly when T = ½(Id + N) for some nonexpansive map N, one with ‖Nx − Ny‖ ≤ ‖x − y‖.

**How the definition helps.** With N = 2T − Id, expanding gives ‖Nx − Ny‖² = ‖x − y‖² − 4(Re⟨Tx − Ty, x − y⟩ − ‖Tx − Ty‖²) (our own calculation). So the firm inequality holds exactly when N is nonexpansive, and then T = ½(Id + N).

**Paper or page:** [Unrestricted Douglas-Rachford algorithms for solving convex feasibility problems in Hilbert space](https://arxiv.org/abs/2204.00275v2). It says: “There exists a nonexpansive operator N: ℋ → ℋ such that T = ½(Id + N).”

**Sources:**

- [Kay Barshad, Aviv Gibali, Simeon Reich, Unrestricted Douglas-Rachford algorithms for solving convex feasibility problems in Hilbert space, arXiv:2204.00275v2 (2022)](https://arxiv.org/abs/2204.00275v2)

### Linear relations realize pseudo-resolvents

**Remember:** A linear relation on a Banach space X is a linear subspace of X × X, and a pseudo-resolvent on Ω is bounded maps R(λ) satisfying R(λ) − R(μ) = (λ − μ)R(λ)R(μ).

*Makes the theorem clean to state or prove.* MSC 47A06 (Linear relations (multivalued linear operators)). arXiv math.FA. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A linear relation on a Banach space X is a linear subspace of X × X, a multivalued operator given by its graph. A pseudo-resolvent on a set Ω of scalars is a family of bounded maps R(λ) on X satisfying the resolvent identity R(λ) − R(μ) = (λ − μ)R(λ)R(μ).

**Problem.** On any nonempty parameter set, each pseudo-resolvent R comes from a unique closed linear relation L. At every λ, R(λ) is the inverse of L − λI.

**How the definition helps.** Let L be the pairs (R(λ)x, x + λR(λ)x): this is the graph of R(λ) flipped and shifted by λ, so it is closed and the inverse of L − λI is R(λ) (our own). The resolvent identity gives R(μ)(x + (λ − μ)R(λ)x) = R(λ)x, so the same pairs arise at every μ. Uniqueness holds because R(λ) determines L − λI and hence L (our own).

**Paper or page:** [A pseudo-resolvent approach to abstract differential-algebraic equations](https://arxiv.org/abs/2312.02303v1). It says: “is closed and independent of the particular choice of λ”

**Sources:**

- [Hannes Gernandt and Timo Reis, A pseudo-resolvent approach to abstract differential-algebraic equations (2025).](https://doi.org/10.1007/s00028-025-01106-5)

### Relations admit infinite operator limits

**Remember:** A linear relation on H is a linear subspace of H × H, and relations L converge in norm resolvent when their swapped shifted inverses (L − iI)⁻¹ converge in operator norm.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 47A06 (Linear relations (multivalued linear operators)). arXiv math.SP, math.FA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A linear relation on a Hilbert space H is a linear subspace of H × H, a graph that may pair one input with several outputs. Relations L converge in norm resolvent when their shifted inverses (L − iI)⁻¹, with the two coordinates swapped, converge in operator norm.

**Problem.** On a nonzero complex Hilbert space, the operators nI converge in norm resolvent to the self-adjoint relation consisting of all pairs (0,y).

**How the definition helps.** Shifting the vertical relation of all pairs (0, y) by i leaves it unchanged, and its inverse is the zero operator, so its resolvent at i is zero (our own). The resolvent of nI at i is (n − i)⁻¹I, whose norm tends to zero. The vertical relation is self-adjoint because its inverse, zero, is self-adjoint (our own).

**Paper or page:** [Sequences of operators, monotone in the sense of contractive domination](https://arxiv.org/abs/2401.00312v1). It says: “In fact, Hₙ → H∞ in the strong resolvent sense or, equivalently, in the strong graph sense.”

**Sources:** none listed.

### Koszul Laplacians test joint spectra

**Remember:** For commuting T₁, …, Tₙ, the Koszul complex on H ⊗ Λᵏℂⁿ has differential ∑ⱼ (Tⱼ − λⱼI) ⊗ ιⱼ, and exactness puts λ outside the Taylor spectrum.

*Makes the theorem clean to state or prove.* MSC 47A13 (Several-variable operator theory (spectral, Fredholm, etc.)). arXiv math.SP. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let T₁, …, Tₙ be commuting bounded operators on a Hilbert space H, and let λ be in ℂⁿ. The Koszul complex has spaces H ⊗ Λᵏℂⁿ and differential ∑ⱼ (Tⱼ − λⱼI) ⊗ ιⱼ, where Λᵏ is the kth exterior power and ιⱼ is contraction by the jth coordinate vector. The point λ is outside the Taylor spectrum when this complex is exact, with zero maps at the ends.

**Problem.** A point lies outside the Taylor spectrum exactly when at every stage the Laplacian BB\*+C\*C has a bounded inverse. Here B is the incoming differential and C the outgoing differential.

**How the definition helps.** Exactness splits each space orthogonally into ran B and (ker C)⊥, and the closed range theorem bounds the Laplacian energy ‖B\*x‖² + ‖Cx‖² below on each part (our own). Conversely, if the Laplacian is invertible, it maps ker C into itself because CB = 0, and equals BB\* there, so ker C lies in ran B. Thus invertibility at every stage is exactness.

**Paper or page:** [Spectral mapping theorem and the Taylor spectrum](https://arxiv.org/abs/2404.17907v1). It says: “if and only if Dₖ\*Dₖ + Dₖ₊₁Dₖ₊₁\* is invertible for all k.”

**Sources:**

- [Joseph L. Taylor, A joint spectrum for several commuting operators (1970).](https://doi.org/10.1016/0022-1236(70)90055-8)

### Equal power ranges preserve Wold parts

**Remember:** The Wold parts of an isometry V are its unitary part ⋂ₙ ran Vⁿ and orthogonal shift complement, and a subspace reduces W if W and W\* preserve it.

*True by definition.* MSC 47A15 (Invariant subspaces of linear operators). arXiv math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The unitary part of an isometry V on a Hilbert space is the intersection of the ranges of all powers Vⁿ. The shift part is its orthogonal complement, and these two subspaces are the Wold parts of V. A subspace reduces W if both W and W\* map it into itself.

**Problem.** Let V and W be isometries on one Hilbert space. If WVⁿ and VⁿW have equal ranges for every n ≥ 1, as do W\*Vⁿ and VⁿW\*, then both Wold parts of V reduce W.

**How the definition helps.** The range equalities give W(ran Vⁿ) = ran WVⁿ = ran VⁿW ⊆ ran Vⁿ, and the same for W\*, so each power range is invariant under W and W\* (our own). Hence so is their intersection, the unitary part, and its orthogonal complement then reduces W too (our own).

**Paper or page:** [Wold decomposition for isometries with equal range](https://arxiv.org/abs/2309.04445v2). It says: “then both the subspaces ℋᵤ and ℋₛ reduce W.”

**Sources:**

- [Satyabrata Majee, Wold decomposition for isometries with equal range (2026).](https://doi.org/10.7900/jot.2023sep07.2501)

### Minimal dilations are unique

**Remember:** A unitary dilation U(t) of an isometric semigroup V(t) agrees with V(t) on H for t ≥ 0, and is minimal when {U(t)x : t ∈ ℝ, x ∈ H} spans a dense subspace.

*Rules out counterexamples.* MSC 47A20 (Dilations, extensions, compressions of linear operators). arXiv math.FA. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let V(t), t ≥ 0, be isometries on a Hilbert space H with V(0) = I and V(s + t) = V(s)V(t). A unitary dilation is a unitary group U(t) on a larger Hilbert space that agrees with V(t) on H for t ≥ 0. It is minimal if the translates U(t)x, for real t and x in H, span a dense subspace.

**Problem.** Any two minimal unitary dilations of the same isometric semigroup are unitarily equivalent by a map that fixes the original space.

**How the definition helps.** Inner products of translates are fixed by V: for s ≤ t, ⟨U(s)x, U(t)y⟩ = ⟨x, V(t − s)y⟩ (our own). So sending each translate in one dilation to the matching translate in the other preserves inner products, and minimality extends this by density to a unitary map fixing H (our own). Without minimality, adding a direct summand with any unitary group gives a dilation that is not equivalent to a minimal one (our own).

**Paper or page:** [Notes on C\*-algebras](https://arxiv.org/abs/2505.17456v1). It says: “Moreover, any two minimal unitary dilations of V are unitarily equivalent.”

**Sources:** none listed.

### Unitary moments give positive Toeplitz matrices

**Remember:** Operators Aₙ with A₀ = I and A₋ₙ = Aₙ\* have a unitary moment dilation when orthogonal projection of Uⁿ onto H equals Aₙ for a unitary U, and Toeplitz entry (i,j) is Aⱼ₋ᵢ.

*True by definition.* MSC 47A20 (Dilations, extensions, compressions of linear operators). arXiv math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take operators Aₙ on a Hilbert space H, with A₀ = I and A₋ₙ = Aₙ\*. They have a unitary moment dilation if some unitary U on a larger space compresses to them: Aₙ is Uⁿ followed by orthogonal projection onto H. Their Toeplitz block matrices have the entry Aⱼ₋ᵢ in row i and column j.

**Problem.** A sequence has a unitary moment dilation exactly when all its finite Toeplitz block matrices are positive semidefinite.

**How the definition helps.** If each Aₙ is the compression of Uⁿ, the Toeplitz form at (xⱼ) equals ‖∑ⱼ Uʲxⱼ‖² ≥ 0 (our own). Conversely, take the Toeplitz form as an inner product on finitely supported sequences indexed by ℤ, divide out null vectors and complete, so that shifting the index is unitary. H sits at index zero, and compressing powers of the shift recovers the Aₙ.

**Paper or page:** [Operator moment dilations as block operators](https://arxiv.org/abs/2302.13873v2). It says: “Then the following are equivalent: (i) {Aₙ}ₙ≥₀ admits a unitary/isometric dilation.”

**Sources:**

- [B. V. Rajarama Bhat, Anindya Ghatak, and Santhosh Kumar Pamula, Block decompositions of operator moment dilations (2025).](https://doi.org/10.1007/s43037-025-00411-y)

### Outgoing subspaces make a unitary group unitarily equivalent to a translation

**Remember:** A closed subspace D₊ is outgoing for a unitary group U(t) when U(t)D₊ ⊆ D₊ for t ≥ 0, ⋂ₜ U(t)D₊ = {0}, and ⋃ₜ U(t)D₊ is dense.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 47A40 (Scattering theory of linear operators), 35P25, 35L05. arXiv math.AP, math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A closed subspace D₊ is outgoing for a unitary group U(t) when three things hold. U(t)D₊ ⊆ D₊ for t ≥ 0, the spaces U(t)D₊ meet only in 0, and their union is dense. For free waves in odd dimension, D₊ holds the data whose solutions vanish where \|x\| &lt; t, for t &gt; 0.

**Problem.** A unitary group with an outgoing subspace is unitarily equivalent to translation on L²(ℝ, 𝓜) for some Hilbert space 𝓜. The equivalence sends D₊ to the functions supported on a half-line.

**How the definition helps.** The three conditions make U(t) on D₊ a pure semigroup of isometries, and the Wold decomposition then gives the translation model (our own). For free waves, forward invariance is immediate, because U(s)f gives the wave u(t + s), which vanishes where \|x\| &lt; t + s (our own). The work moves into checking the other two conditions for a given scattering problem (our own).

**Paper or page:** [Outgoing monotone geodesics of standard subspaces](https://arxiv.org/abs/2409.08184). It says: “Then (𝓔,𝓔₊,U) is outgoing, if and only if there exists a complex Hilbert space 𝓜 and a unitary map ψ : 𝓔 → L²(ℝ,𝓜) such that ψ(𝓔₊) = L²(ℝ₊,𝓜) and ψ∘Uₜ = Ŝₜ∘ψ”

**Sources:** none listed.

### Inessential perturbations preserve Fredholmness

**Remember:** A bounded Banach-space operator is Fredholm if its kernel is finite-dimensional and its range is closed of finite codimension, and K is inessential if I − SK is Fredholm for all bounded S.

*True by definition.* MSC 47A53 ((Semi-) Fredholm operators; index theories). arXiv math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A bounded operator on a Banach space is Fredholm if its kernel has finite dimension and its range is closed with finite codimension. A bounded operator K is inessential if I − SK is Fredholm for every bounded operator S on that space.

**Problem.** Adding an inessential operator to a Fredholm operator preserves Fredholmness.

**How the definition helps.** By Atkinson’s theorem, an operator is Fredholm exactly when its image is invertible in the Calkin algebra, the bounded operators modulo the compact ones. If F is Fredholm with image f, then F + K has image f(1 + f⁻¹k), where k is the image of K (our own). Choose S with image −f⁻¹; then I − SK is Fredholm because K is inessential, so 1 + f⁻¹k is invertible. Hence F + K is Fredholm.

**Wikipedia:** [Strictly singular operator](https://en.wikipedia.org/wiki/Strictly_singular_operator). It says: “is called inessential whenever Idₓ − ST is a Fredholm operator”

**Sources:** none listed.

### Odd symmetry preserves kernel parity

**Remember:** For a conjugate-linear isometry τ with τ² = −1, a Fredholm operator D is odd symmetric when τDτ⁻¹ = D\*, and its parity index is dim ker D mod 2.

*Makes the theorem clean to state or prove.* MSC 47A53 ((Semi-) Fredholm operators; index theories), 58J20. arXiv math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a conjugate-linear isometry τ with τ² = −1 on a complex Hilbert space. A Fredholm operator D, a bounded operator with closed range and finite-dimensional kernel and cokernel, is odd symmetric if τDτ⁻¹ equals the adjoint D\*. Its parity index is dim ker D modulo two.

**Problem.** The parity index is constant under compact perturbations that preserve odd symmetry.

**How the definition helps.** Odd symmetry maps ker D onto ker D\*, so the ordinary index is zero and only the kernel parity carries information (our own). The mod-two index theorem makes this parity locally constant among odd symmetric Fredholm operators. A compact symmetry-preserving K keeps every D + tK, 0 ≤ t ≤ 1, Fredholm and odd symmetric, so the parity is equal at both ends.

**Paper or page:** [On the Z<sub>2</sub>-valued index of elliptic odd symmetric operators on non-compact manifolds](https://arxiv.org/abs/2403.13999v3). It says: “indτ(D + K) = indτ D.”

**Sources:**

- [Maxim Braverman and Ahmad Reza Haj Saeedi Sadegh, On the ℤ₂-valued index of elliptic odd symmetric operators on non-compact manifolds (2024)](https://doi.org/10.1007/s40316-024-00228-5)

### Paired eigenvalues make the mod 2 index of skew-adjoint operators invariant

**Remember:** A skew-adjoint Fredholm operator T on a real Hilbert space has T\* = −T, closed range, and finite-dimensional kernel, with mod 2 index dim ker T mod 2.

*True by definition.* MSC 47A53 ((Semi-) Fredholm operators; index theories), 19K56, 58J20. arXiv math.FA, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A real skew-adjoint Fredholm operator T on a real Hilbert space has T\* = −T, closed range and a finite-dimensional kernel. Its mod 2 index is dim ker T modulo 2.

**Problem.** Along any norm-continuous path of real skew-adjoint Fredholm operators, the dimension of the kernel modulo 2 stays constant.

**How the definition helps.** On an eigenspace of T\*T with eigenvalue λ² &gt; 0, the map T/λ squares to −1, so the eigenspace has even real dimension (our own). So the kernel can change only by an even number along a path (our own). Near a given operator, the spectral subspace of T\*T below a small gap varies continuously, so its dimension is fixed (our own). The deeper work is Atiyah and Singer's identification of the components of this operator space with KO⁻¹(point) = ℤ/2.

**Wikipedia:** [Kervaire semi-characteristic](https://en.wikipedia.org/wiki/Kervaire_semi-characteristic). It says: “showed that the Kervaire semi-characteristic of a differentiable manifold is given by the index of a skew-adjoint elliptic operator”

**Sources:**

- [M. F. Atiyah and I. M. Singer, Index theory for skew-adjoint Fredholm operators, Publ. Math. IHÉS 37 (1969) 5–26](https://doi.org/10.1007/BF02684885)

### A shifted inverse detects eigenvectors

**Remember:** For self-adjoint A, bounded nonnegative V, and λ outside the spectrum of A, the Birman–Schwinger operator is K(λ) = √V (A − λI)⁻¹ √V.

*True by definition. Confidence: medium.* MSC 47A75 (Eigenvalue problems for linear operators). arXiv math.SP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let A be a self-adjoint operator on a Hilbert space, and let V be bounded and nonnegative, so ⟨Vu, u⟩ ≥ 0. For λ outside the spectrum of A, the Birman–Schwinger operator is K(λ) = √V (A − λI)⁻¹ √V. Here √V is the positive square root of V.

**Problem.** For self-adjoint A, λ outside its spectrum is an eigenvalue of A − V exactly when 1 is an eigenvalue of K(λ). The eigenspace dimensions agree.

**How the definition helps.** The eigenvalue equation (A − V)u = λu says u = (A − λI)⁻¹Vu, and applying √V gives f = K(λ)f for f = √V u (our own). So u ↦ √V u sends eigenvectors of A − V at λ to fixed vectors of K(λ), and f ↦ (A − λI)⁻¹√V f sends them back (our own). The two maps are inverse to each other on these eigenspaces, so the dimensions agree (our own).

**Paper or page:** [Keller and Lieb-Thirring estimates of the eigenvalues in the gap of Dirac operators](https://arxiv.org/abs/2210.03091v2). It says: “λ is an eigenvalue of 𝒟̸ₘ − V if and only if 1 is an eigenvalue of Kᵥ(λ).”

**Sources:** none listed.

### Resolvent square roots preserve eigenspace dimension

**Remember:** For H₀ = −d²/dx², λ &lt; 0, R = (H₀ − λI)⁻¹/², and a continuous real distribution V on H¹(ℝ), the Birman–Schwinger operator is B = −RVR, meaning ⟨f, Bg⟩ = −V((Rf)̅·Rg).

*True by definition.* MSC 47A75 (Eigenvalue problems for linear operators). arXiv math.SP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let H₀ = −d²/dx² on L²(ℝ) with domain H²(ℝ), fix λ &lt; 0, and let R be the inverse square root of H₀ − λI. For a real distribution V acting continuously on H¹(ℝ), the Birman–Schwinger operator is B = −RVR. Precisely, ⟨f,Bg⟩ = −V((Rf)̅·Rg) for all f, g in L²(ℝ).

**Problem.** Let H be the Schrödinger operator H₀ + V, defined through its energy form. Its eigenspace at λ and the eigenspace of B at 1 have equal dimension.

**How the definition helps.** The eigenvalue equation (H₀ − λ)ψ = −Vψ becomes Bφ = φ for φ = R⁻¹ψ, because B = −RVR. So ψ ↦ R⁻¹ψ maps the eigenspace of H at λ bijectively onto the fixed vectors of B, with inverse φ ↦ Rφ (our own). The remaining work is checking operator domains through the energy form.

**Paper or page:** [A generalized Birman-Schwinger principle and applications to one-dimensional Schrödinger operators with distributional potentials](https://arxiv.org/abs/2507.02251v2). It says: “the geometric multiplicity of λ₀ as an eigenvalue of H coincides with the geometric multiplicity of the eigenvalue 1 of Aᵥ(λ₀).”

**Sources:**

- [Fritz Gesztesy and Roger Nichols, A generalized Birman-Schwinger principle and applications to one-dimensional Schrödinger operators with distributional potentials, Theorem 2.10 (2025).](https://arxiv.org/abs/2507.02251v2)
- [Fritz Gesztesy and Roger Nichols, A Generalized Birman–Schwinger Principle and Applications to One-Dimensional Schrödinger Operators with Distributional Potentials (2025).](https://doi.org/10.1134/s1234567825030024)

### Regularized determinants handle square-integrable kernels

**Remember:** For square-integrable-kernel K, the regularized determinant D(λ) is the Fredholm determinant ∏(1 + μ) of (I + λK)exp(−λK), defined when singular values are summable.

*Rules out counterexamples.* MSC 47B10 (Linear operators belonging to operator ideals (nuclear, p-summing, in the Schatten-von Neumann classes, etc.)), 45P05. arXiv math.FA. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** For an integral operator K with square-integrable kernel, the regularized determinant D(λ) is the Fredholm determinant of (I + λK)exp(−λK). The Fredholm determinant of I + T is the product of 1 + μ over the eigenvalues μ of T. It is defined when the singular values of T are summable.

**Problem.** D is an entire function of λ. Without the exponential correction, the product of 1 + λμ over the eigenvalues μ of K can diverge.

**How the definition helps.** The exponential cancels the linear term, so (I + λK)exp(−λK) is the identity plus K² times a bounded factor that is entire in λ (our own). The singular values of K are square-summable, so those of K² are summable, the Fredholm determinant applies, and D is entire (our own). For divergence, take K diagonal with entries 1/n in an orthonormal basis (our own). At λ = 1 the uncorrected partial products equal N + 1.

**Wikipedia:** [Hilbert–Schmidt integral operator](https://en.wikipedia.org/wiki/Hilbert%E2%80%93Schmidt_integral_operator). It says: “Hilbert–Schmidt integral operators are both continuous and compact.”

**Sources:**

- [Folkmar Bornemann, On the numerical evaluation of Fredholm determinants (2010)](https://doi.org/10.1090/s0025-5718-09-02280-7)

### Abstract Friedrichs operators split into skew-symmetric and bounded positive parts

**Remember:** An abstract Friedrichs pair T₀, T̃₀ shares a dense domain where ⟨T₀φ, ψ⟩ = ⟨φ, T̃₀ψ⟩ and T₀ + T̃₀ is bounded with ⟨(T₀ + T̃₀)φ, φ⟩ ≥ 2μ‖φ‖² for some μ &gt; 0.

*True by definition.* MSC 47B25 (Linear symmetric and selfadjoint operators (unbounded)), 47A05, 35F45. arXiv math.AP, math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An abstract Friedrichs pair is two operators T₀ and T̃₀ with a common dense domain in a Hilbert space. They are formal adjoints there, ⟨T₀φ, ψ⟩ = ⟨φ, T̃₀ψ⟩, and their sum is bounded there. For some μ &gt; 0, ⟨(T₀ + T̃₀)φ, φ⟩ ≥ 2μ‖φ‖² on that domain.

**Problem.** Every abstract Friedrichs pair splits in exactly one way as T₀ = L₀ + S and T̃₀ = −L₀ + S. Here L₀ is skew-symmetric (−L₀ ⊆ L₀\*), and S is bounded and self-adjoint with ⟨Su, u⟩ ≥ μ‖u‖².

**How the definition helps.** Adding and subtracting the two equations force S = (T₀ + T̃₀)/2 and L₀ = (T₀ − T̃₀)/2 on the common domain (our own). Formal adjointness makes S symmetric and L₀ skew-symmetric. Boundedness and density extend S uniquely to a bounded self-adjoint operator, and its lower bound passes to the extension by continuity (our own).

**Paper or page:** [The von Neumann extension theory for abstract Friedrichs operators](https://arxiv.org/abs/2312.09618v2). It says: “we show that every abstract Friedrichs operator can be written as the sum of a skew-symmetric operator and a bounded self-adjoint strictly positive operator.”

**Sources:**

- [Marko Erceg, Sandeep Kumar Soni, The von Neumann extension theory for abstract Friedrichs operators, arXiv:2312.09618v2 (2024)](https://arxiv.org/abs/2312.09618v2)

### Boundary data classify self-adjoint extensions

**Remember:** A boundary triple for closed, densely defined symmetric S is a Hilbert space G and linear surjection (Γ₀, Γ₁): dom S\* → G × G with ⟨S\*f,g⟩ − ⟨f,S\*g⟩ = ⟨Γ₁f,Γ₀g⟩ − ⟨Γ₀f,Γ₁g⟩.

*Makes the theorem clean to state or prove.* MSC 47B25 (Linear symmetric and selfadjoint operators (unbounded)), 81Q10. arXiv math-ph. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Let S be a closed, densely defined symmetric operator on a complex Hilbert space, with adjoint S\*. A boundary triple for S is a Hilbert space G with linear boundary maps Γ₀, Γ₁ from dom S\* to G, jointly onto G × G. They satisfy ⟨S\*f,g⟩ − ⟨f,S\*g⟩ = ⟨Γ₁f,Γ₀g⟩ − ⟨Γ₀f,Γ₁g⟩ for all f, g in dom S\*.

**Problem.** A boundary triple exists exactly when the eigenspaces of S\* at i and −i have equal dimension. For such a triple and a self-adjoint operator Θ in G, the condition Γ₁f = ΘΓ₀f defines a self-adjoint extension.

**How the definition helps.** By the boundary identity, the adjoint of the extension Γ₁f = ΘΓ₀f is the extension given by Θ\*, since surjectivity lets both boundary values vary independently (our own). So Θ = Θ\* gives a self-adjoint extension. Building a triple uses the equal dimensions of the two eigenspaces.

**Paper or page:** [Fundamental solutions and Hadamard states for a scalar field with arbitrary boundary conditions on an asymptotically AdS spacetimes](https://arxiv.org/abs/2101.10290v1). It says: “Then an associated boundary triple (𝖍, γ₀, γ₁) exists if and only if S∗ has equal deficiency indices.”

**Sources:**

- [Fundamental solutions and Hadamard states for a scalar field with arbitrary boundary conditions on an asymptotically AdS spacetimes](https://arxiv.org/abs/2101.10290v1)

### Boundary parameters carry extension kernels

**Remember:** For boundedly invertible self-adjoint extension A of S and Birman parameter T self-adjoint on closed M ⊆ N = ker S\*, S<sub>T</sub> restricts S\* to dom S + (I + A⁻¹T) dom T + A⁻¹(N ⊖ M).

*True by definition.* MSC 47B25 (Linear symmetric and selfadjoint operators (unbounded)). arXiv math.SP. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a boundedly invertible self-adjoint extension A of a closed densely defined symmetric operator S, and let N = ker S\*. A Birman parameter T is a self-adjoint operator on a closed subspace M of N, with N ⊖ M the orthogonal complement of M in N. Its extension S<sub>T</sub> is the restriction of S\* to the vectors u + v + A⁻¹(Tv + w), with u in dom S, v in dom T and w in N ⊖ M.

**Problem.** The extension S<sub>T</sub> and its Birman parameter T have the same kernel, as subspaces of the Hilbert space.

**How the definition helps.** S<sub>T</sub> sends u + v + A⁻¹(Tv + w) to Su + Tv + w, a sum of pieces in N⊥, M and N ⊖ M. These three pieces are orthogonal, so a zero output forces Su = 0, Tv = 0 and w = 0 (our own). Since A is invertible and extends S, Su = Au = 0 gives u = 0, so the kernel is exactly ker T. The Krein–Vishik–Birman theorem supplies the domain formula.

**Paper or page:** [On creating new essential spectrum by self-adjoint extension of gapped operators](https://arxiv.org/abs/2304.02579v3). It says: “ker Sₜ = ker T, and therefore Sₜ is injective ⇔ T is injective;”

**Sources:**

- [Alessandro Michelangeli, On creating new essential spectrum by self-adjoint extension of gapped operators (2024).](https://doi.org/10.1007/s43034-024-00319-y)

### Boundary triplets reduce eigenvalues of extensions to a boundary equation

**Remember:** In a boundary triplet (G, Υ₀, Υ₁) for S, off the spectrum of A₀ = S\* on ker Υ₀, γ(λ)h uniquely solves S\*f = λf with Υ₀f = h and the Weyl function is M(λ) = Υ₁γ(λ).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 47B25 (Linear symmetric and selfadjoint operators (unbounded)), 47A20, 47A75. arXiv math.SP, math.FA. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A boundary triplet for a closed densely defined symmetric S is a Hilbert space G with linear traces Υ₀, Υ₁ from dom S\* jointly onto G × G, satisfying ⟨S\*f,g⟩ − ⟨f,S\*g⟩ = ⟨Υ₁f,Υ₀g⟩ − ⟨Υ₀f,Υ₁g⟩. Off the spectrum of A₀ = S\* on ker Υ₀, each h ∈ G has exactly one solution γ(λ)h of S\*f = λf with Υ₀f = h. The Weyl function M(λ) = Υ₁γ(λ) reads off its second trace.

**Problem.** Self-adjoint extensions AΘ of S correspond to self-adjoint linear relations Θ, which are subspaces of G × G, through (Υ₀f, Υ₁f) ∈ Θ. Outside the spectrum of A₀, ker(AΘ − λI) = γ(λ) ker(Θ − M(λ)), so λ is an eigenvalue exactly when ker(Θ − M(λ)) is nonzero.

**How the definition helps.** Every solution of S\*f = λf is γ(λ)h for a unique h, and its boundary pair (h, M(λ)h) lies in Θ exactly when h ∈ ker(Θ − M(λ)) (our own). The boundary triplet theorem supplies the correspondence between extensions and relations.

**Paper or page:** [On Spectral Properties of Restricted Fractional Laplacians with Self-adjoint Boundary Conditions on a Finite Interval](https://arxiv.org/abs/2505.00094), [On Spectral Properties of Restricted Fractional Laplacians with Self-adjoint Boundary Conditions on a Finite Interval](https://arxiv.org/abs/2505.00094). It says: “λ ∈ σp(AΘ) if and only if 0 ∈ σp(Θ − M(λ)), and in this case ker(AΘ − λ) = γ(λ) ker(Θ − M(λ))”

**Sources:**

- [Jussi Behrndt, Markus Holzmann, Delio Mugnolo, On Spectral Properties of Restricted Fractional Laplacians with Self-adjoint Boundary Conditions on a Finite Interval, arXiv:2505.00094 (2025)](https://arxiv.org/abs/2505.00094)
- [V. A. Derkach, M. M. Malamud, Generalized resolvents and the boundary value problems for Hermitian operators with gaps, J. Funct. Anal. 95 (1991), 1–95](https://doi.org/10.1016/0022-1236(91)90024-y)

### Removing the Krein kernel recovers the inverse

**Remember:** For closed densely defined symmetric S bounded below by c &gt; 0, the Krein–von Neumann extension S<sub>K</sub> extends S by 0 on ker S\*, and the reduced operator restricts S<sub>K</sub> to ran S.

*True by definition.* MSC 47B25 (Linear symmetric and selfadjoint operators (unbounded)). arXiv math.SP. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let S be closed, densely defined, symmetric and bounded below by a positive constant. Its Krein–von Neumann extension S<sub>K</sub> extends S by zero on ker S\*. The reduced operator is S<sub>K</sub> restricted to the orthogonal complement of ker S\*, which is ran S.

**Problem.** Let y ∈ ran S, and let S̃ be any boundedly invertible self-adjoint extension of S. The orthogonal projection of S̃⁻¹y onto ran S equals the inverse of the reduced operator at y.

**How the definition helps.** Write y = Sx; every extension sends x to y, so S̃⁻¹y = x (our own). Projecting x onto ran S subtracts a vector of ker S\*, where S<sub>K</sub> vanishes, so the projection still maps to y. It lies in ran S, so it is the reduced operator's unique preimage of y (our own).

**Paper or page:** [Some Remarks On Krein--von Neumann Extensions](https://arxiv.org/abs/2504.11718v2). It says: “let S̃ be any self-adjoint extension S such that 0 ∈ ρ(S̃).”

**Sources:** none listed.

### Canonical factors invert Wiener–Hopf equations

**Remember:** A canonical factorization writes bounded G on the unit circle as G = V₋V₊ with V₊, 1/V₊ bounded analytic inside the disk and V₋, 1/V₋ bounded analytic outside including ∞.

*Rules out counterexamples.* MSC 47B35 (Toeplitz operators, Hankel operators, Wiener-Hopf operators), 45E10. arXiv math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A canonical factorization writes a bounded function G on the unit circle as G = V₋V₊, with no power of z between the factors. V₊ and 1/V₊ extend boundedly and analytically inside the disk, so they keep functions with only nonnegative Fourier modes. V₋ and 1/V₋ extend boundedly and analytically outside, including at infinity, so they keep functions with only negative modes.

**Problem.** If a bounded function G on the unit circle has a canonical factorization G = V₋V₊, its Toeplitz operator on the Hardy space H² is invertible. The inverse is T(1/V₊)T(1/V₋), where H² holds the square-integrable functions with no negative Fourier coefficients.

**How the definition helps.** Because each factor keeps its half of the modes, T(G) = T(V₋)T(V₊), and each factor's Toeplitz operator is inverted by that of its reciprocal (our own). For the symbol z, a power sits between the factors, and T(z) misses the constants (our own). The hard part is proving that a given symbol has canonical factors (our own).

**Paper or page:** [A new systems theory perspective on canonical Wiener-Hopf factorization on the unit circle](https://arxiv.org/abs/2409.17324v3). It says: “G(z) = V₋(z) V₊(z)”

**Sources:**

- [A new systems theory perspective on canonical Wiener-Hopf factorization on the unit circle](https://arxiv.org/abs/2409.17324v3)

### Simplicity of the irrational rotation algebra gives the almost Mathieu operator one spectrum for all phases

**Remember:** A C\*-algebra is simple if its only closed two-sided ideals are 0 and itself, like the irrational rotation algebra A\_θ generated by unitaries U, V with VU = exp(2πiθ)UV.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 47B36 (Jacobi (tridiagonal) operators (matrices) and generalizations), 46L55, 81Q10. arXiv math.SP, math.OA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A C\*-algebra is simple if its only closed two-sided ideals are 0 and the whole algebra. Then every nonzero \*-representation is injective, and an injective \*-homomorphism keeps the spectrum of each element. For irrational θ, the rotation algebra A<sub>θ</sub> is generated by unitaries U and V with VU = exp(2πiθ)UV, and it is simple.

**Problem.** The almost Mathieu operator on ℓ<sup>2</sup>(ℤ) is (Hψ)(n) = ψ(n+1) + ψ(n−1) + 2λ cos(2π(nθ + ω)) ψ(n). For irrational θ, its spectrum is the same set for every phase ω.

**How the definition helps.** For each ω, the shift (Uψ)(n) = ψ(n−1) and multiplication V by exp(2πi(nθ + ω)) satisfy the defining relation, so they give a representation of A<sub>θ</sub> that sends h = U + U\* + λ(V + V\*) to H (our own). Because A<sub>θ</sub> is simple, this representation is injective, so the spectrum of H is the spectrum of h in A<sub>θ</sub>, which does not mention ω (our own). The work moves into the proof that A<sub>θ</sub> is simple, which uses that an irrational rotation is minimal, that is, every orbit is dense.

**Wikipedia:** [Almost Mathieu operator](https://en.wikipedia.org/wiki/Almost_Mathieu_operator), [Noncommutative torus](https://en.wikipedia.org/wiki/Noncommutative_torus). It says: “Since the transformation ω ↦ ω + α is minimal, it follows that the spectrum of H<sup>λ,α</sup><sub>ω</sub> does not depend on ω.”

**Sources:**

- [Douglas R. Hofstadter, Energy levels and wave functions of Bloch electrons in rational and irrational magnetic fields, Physical Review B 14 (1976) 2239–2249](https://doi.org/10.1103/PhysRevB.14.2239)
- [Joseph Avron, Barry Simon, Almost periodic Schrödinger operators II. The integrated density of states, Duke Mathematical Journal 50 (1983) 369–391](https://doi.org/10.1215/S0012-7094-83-05016-0)

### Evolution semigroups put dichotomies in spectra

**Remember:** Evolution semigroup (S(h)f)(t) = V(t,t−h)f(t−h) acts on C₀(ℝ,X); exponential dichotomy splits X via bounded P(t) intertwining V with ran P and backward ker P norms ≤ C exp(−α(t−s)).

*Makes the theorem clean to state or prove.* MSC 47D06 (One-parameter semigroups and linear evolution equations). arXiv math.FA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The evolution semigroup of a strongly continuous evolution family V(t,s) on X shifts whole trajectories: on C₀(ℝ,X) it acts by (S(h)f)(t) = V(t,t−h)f(t−h) for h ≥ 0. An exponential dichotomy splits X at each time by uniformly bounded projections P(t) with V(t,s)P(s) = P(t)V(t,s), where V(t,s) maps ker P(s) bijectively onto ker P(t). For some C, α &gt; 0 and all s ≤ t, both V(t,s) on ran P(s) and the inverse of V(t,s) on ker P(t) have norm at most C exp(−α(t−s)).

**Problem.** Let V(t,s) be a strongly continuous evolution family on a complex Banach space with ‖V(t,s)‖ ≤ M exp(ω(t−s)) for s ≤ t. It has an exponential dichotomy exactly when the generator of its evolution semigroup has no spectrum on the imaginary axis.

**How the definition helps.** The semigroup turns a two-time family into one operator with a spectrum, so a dichotomy becomes invertibility of the generator minus iξ for real ξ (our own). Given a dichotomy, integrating the stable part forward and the unstable part backward gives that inverse (our own). The converse, recovering the splitting from the spectrum, is the evolution semigroup theorem (our own).

**Paper or page:** [Generalized Evolution Semigroups and $h-$Dichotomies for Evolution Families on Banach Spaces](https://arxiv.org/abs/2511.11670v1). It says: “σ(A) ∩ iℝ = ∅.”

**Sources:** none listed.

### Viewing PDHG and ADMM as proximal point steps gives one rate proof

**Remember:** A proximal point step in semidefinite P-metric sends zᵢ₋₁ to zᵢ with P(zᵢ₋₁ − zᵢ) in the saddle subgradient ∂ₓL(x,λ) × ∂λ(−L)(x,λ) of convex–concave L.

*Makes the theorem clean to state or prove.* MSC 47J25 (Iterative procedures involving nonlinear operators), 90C33, 90C47. arXiv math.OC. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A proximal point step in the metric of a positive semidefinite matrix P moves zᵢ₋₁ to a point zᵢ where P(zᵢ₋₁ − zᵢ) is a saddle subgradient. The saddle subgradient of a convex–concave L at z = (x,λ) is the set F(x,λ) = ∂ₓL(x,λ) × ∂λ(−L)(x,λ). The norm of P is given by ‖u‖²<sub>P</sub> = ⟨u,Pu⟩.

**Problem.** Let z₁, …, zₖ be proximal point steps in the metric of P, starting from z₀, and let (x̄,λ̄) be their average. For every feasible z = (x,λ), the saddle gap L(x̄,λ) − L(x,λ̄) is at most ‖z₀ − z‖²<sub>P</sub>/(2k).

**How the definition helps.** The subgradient inequalities bound each step's gap by ⟨P(zᵢ₋₁ − zᵢ), zᵢ − z⟩, which is half of ‖zᵢ₋₁ − z‖²<sub>P</sub> − ‖zᵢ − z‖²<sub>P</sub> − ‖zᵢ − zᵢ₋₁‖²<sub>P</sub> (our own). Summing telescopes, and convexity–concavity bounds the averaged gap by the mean gap. The paper writes the proximal point, primal–dual hybrid gradient and alternating direction method of multipliers iterations as such steps, each with its own P.

**Paper or page:** [On a Unified and Simplified Proof for the Ergodic Convergence Rates of PPM, PDHG and ADMM](https://arxiv.org/abs/2305.02165v2), [On a Unified and Simplified Proof for the Ergodic Convergence Rates of PPM, PDHG and ADMM](https://arxiv.org/abs/2305.02165v2), [On a Unified and Simplified Proof for the Ergodic Convergence Rates of PPM, PDHG and ADMM](https://arxiv.org/abs/2305.02165v2). It says: “This viewpoint shows the equivalence of these three algorithms upto a norm change, and it leads to a four-line simple proof of their 𝒪(1/k) ergodic rates.”

**Sources:**

- [Haihao Lu, Jinwen Yang, On a Unified and Simplified Proof for the Ergodic Convergence Rates of PPM, PDHG and ADMM, arXiv:2305.02165v2 (2023)](https://arxiv.org/abs/2305.02165v2)

### The evolution variational inequality gives gradient flows finite energy at once

**Remember:** For convex lower semicontinuous energy E, a curve u(t) solves the evolution variational inequality when ½(d/dt)‖u(t) − v‖² + E(u(t)) ≤ E(v) for all v.

*True by definition.* MSC 47J35 (Nonlinear evolution equations), 35K55, 49J40. arXiv math.AP, math.FA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** Let E be a convex, lower semicontinuous energy on a Hilbert space. A curve u(t) solves the evolution variational inequality if ½(d/dt)‖u(t)−v‖² + E(u(t)) ≤ E(v) for every v. With distance in place of norm, this also defines gradient flows in metric spaces.

**Problem.** Such a flow satisfies E(u(t)) ≤ E(v) + ‖u(0)−v‖²/(2t) for every v and t &gt; 0, so u(t) has finite energy at once. For the heat equation on a bounded domain with zero boundary values, the L² gradient flow of ½∫\|∇u\|², this gives ‖∇u(t)‖₂² ≤ ‖u(0)‖₂²/t.

**How the definition helps.** Integrate the defining inequality from 0 to t, drop ½‖u(t)−v‖², and use that E(u(s)) does not increase in s (our own). This gives tE(u(t)) ≤ tE(v) + ½‖u(0)−v‖² at once, while the usual definition u′ ∈ −∂E(u), with ∂E the subdifferential, needs a separate argument (our own). The work went into existence and energy monotonicity, proved by Brezis in Hilbert spaces and by Ambrosio, Gigli and Savaré in metric spaces.

**Paper or page:** [Hidden dissipation and convexity for Kimura equations](https://arxiv.org/abs/2209.15361). It says: “Regularizing effect: γ is locally Lipschitz, γₜ∈Dom(\|∂E\|)⊂Dom(E) for all t&gt;0, and t∈\[0,∞)↦E(γₜ) is nonincreasing”

**Sources:**

- [L. Ambrosio, N. Gigli and G. Savaré, Gradient Flows in Metric Spaces and in the Space of Probability Measures, Birkhäuser, 2nd ed. 2008](https://doi.org/10.1007/978-3-7643-8722-8)

### An operator-space spectral radius detects joint similarity to strict contractions

**Remember:** For an operator space norm ℰ on d-tuples, the similarity infimum ρℰ(X) is inf ‖(S⁻¹X₁S, …, S⁻¹X<sub>dS</sub>)‖ℰ over all invertible matrices S.

*True by definition. Confidence: medium.* MSC 47L25 (Operator spaces (= matricially normed spaces)), 47A13, 46L07. arXiv math.OA, math.FA. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** An operator space norm ℰ gives a norm to d-tuples of matrices of each size, with compatibility conditions that we omit. The similarity infimum ρℰ(X) of a d-tuple X = (X₁,…,X<sub>d</sub>) of matrices is the infimum of ‖(S⁻¹X₁S,…,S⁻¹X<sub>dS</sub>)‖ℰ over invertible matrices S. It is the smallest ℰ-norm that one simultaneous similarity of X can approach.

**Problem.** A d-tuple X of matrices is jointly similar to a tuple of strict contractions in the norm of ℰ exactly when ρℰ(X) &lt; 1. This extends Rota's theorem, which says that one matrix is similar to a strict contraction exactly when its spectral radius is below 1.

**How the definition helps.** If the infimum is below 1, some simultaneous conjugate has norm below 1; conversely, such a conjugate bounds the infimum by its norm (our own). Corollary 2.13 of the paper identifies this similarity infimum with the authors' spectral radius.

**Paper or page:** [A spectral radius for matrices over an operator space](https://arxiv.org/abs/2501.01325), [A spectral radius for matrices over an operator space](https://arxiv.org/abs/2501.01325). It says: “related to the joint spectral radius considered by Rota and Strang but differs from it and has the advantage that ρℰ(X) &lt; 1 if and only if X is simultaneously similar to a tuple of strict contractions.”

**Sources:**

- [Orr Shalit, Eli Shamovich, A spectral radius for matrices over an operator space, arXiv:2501.01325 (2025)](https://arxiv.org/abs/2501.01325)
