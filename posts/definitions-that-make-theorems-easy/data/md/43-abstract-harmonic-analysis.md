### Finite abelian characters form an orthogonal Fourier basis

**Remember:** Characters are homomorphisms G → 𝕋; shifting a nontrivial character rescales its sum, forcing orthogonality.

*True by definition.* Rank \#1821. MSC 43A40 (Character groups and dual objects), 43A70. arXiv math.NT, math.FA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A character of a finite abelian group G is a group homomorphism χ: G → 𝕋 into the unit circle of complex numbers. The character group Ĝ consists of all characters of G under pointwise multiplication.

**Problem.** Distinct characters of a finite abelian group G are orthogonal with respect to the normalized inner product on ℂ<sup>G</sup>, and they form an orthonormal basis that makes finite Fourier inversion immediate.

**How the definition helps.** For any nontrivial character χ, picking h with χ(h) ≠ 1 and shifting the sum S = ∑<sub>g ∈ G</sub> χ(g) by h gives χ(h)S = S, so S = 0 (our own). Applying this to χ₁ · conj(χ₂) yields orthogonality of all \|G\| characters, which then span the \|G\|-dimensional space ℂ<sup>G</sup> (our own). The remaining work is verifying \|Ĝ\| = \|G\| via the structure theorem for finite abelian groups (our own).

**Wikipedia:** [Character group](https://en.wikipedia.org/wiki/Character_group). It says: “The characters of irreducible representations are orthogonal. The primary importance of the character group for finite abelian groups is in number theory, where it is used to construct Dirichlet characters.”

**Sources:**

- Jean-Pierre Serre, A Course in Arithmetic (1973)

### Irreducibility forces intertwiners to be zero or invertible

**Remember:** With no proper invariant subspaces, any intertwiner's kernel and image must be trivial or full (Schur's lemma).

*True by definition.* Rank \#2148. MSC 43A65 (Representations of groups, semigroups, etc. (aspects of abstract harmonic analysis)). arXiv math.RT. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A representation V of a group G is irreducible if its only G-invariant subspaces are {0} and V. An intertwining map φ: M → N is a linear map satisfying φ(g·v) = g·φ(v) for all g ∈ G.

**Problem.** Every intertwining map between finite-dimensional irreducible representations is either zero or an isomorphism; over ℂ, every self-intertwiner and every central element acts as a scalar.

**How the definition helps.** Both ker(φ) and im(φ) are G-invariant subspaces, so irreducibility leaves only {0} or the whole space, forcing φ = 0 or φ bijective (our own). For M = N over ℂ, picking an eigenvalue λ makes φ − λI an intertwiner with nonzero kernel, hence identically zero (our own).

**Wikipedia:** [Schur's lemma](https://en.wikipedia.org/wiki/Schur%27s_lemma). It says: “In the group case it says that if M and N are two finite-dimensional irreducible representations of a group G and φ is a linear map from M to N that commutes with the action of the group, then either φ is invertible, or φ = 0.”

**Sources:**

- Issai Schur, Neue Begründung der Theorie der Gruppencharaktere (1905)

### The group ring turns finite convolution into multiplication

**Remember:** Forming formal linear combinations ∑ f(g)g turns group convolution into associative algebra multiplication.

*True by definition.* Rank \#5051. MSC 43A20 (L<sup>1-algebras</sup> on groups, semigroups, etc.). arXiv math.RT, math.FA. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The complex group algebra ℂ\[G\] of a finite group G is the free vector space with basis G, whose multiplication extends the group law by bilinearity. Under f ↦ ∑<sub>g ∈ G</sub> f(g)g, the product of two functions is their convolution (f ∗ h)(x) = ∑<sub>y ∈ G</sub> f(y)h(y⁻¹x).

**Problem.** Linear representations of a finite group G correspond bijectively to left modules over the associative algebra ℂ\[G\], and convolution inherits associativity and a unit directly from the group law.

**How the definition helps.** Extending the group law linearly embeds G into the units of ℂ\[G\], so any representation π: G → GL(V) extends uniquely to an algebra map ∑ f(g)g ↦ ∑ f(g)π(g) (our own). Associativity of convolution becomes associativity of group multiplication on basis elements, and the basis vector e acts as the multiplicative identity (our own).

**Wikipedia:** [Group ring](https://en.wikipedia.org/wiki/Group_ring). It says: “As a ring, its addition law is that of the free module and its multiplication extends "by linearity" the given group law on the basis. ... The apparatus of group rings is especially useful in the theory of group representations.”

**Sources:**

- William Fulton and Joe Harris, Representation Theory: A First Course (1991)

### Haar averaging unitarizes every compact-group representation

**Remember:** Integrating any inner product over a compact group's probability Haar measure makes every action unitary.

*True by definition.* Rank \#3405. MSC 43A77 (Harmonic analysis on general compact groups), 43A65. arXiv math.RT, math.FA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a compact topological group K with normalized bi-invariant Haar probability measure dk, the averaged inner product of a continuous representation π on V is ⟨u, v⟩<sub>K</sub> = ∫<sub>K</sub> ⟨π(k)u, π(k)v⟩ dk.

**Problem.** Every continuous finite-dimensional representation of a compact group is equivalent to a unitary representation and therefore completely reducible; via Weyl's unitarian trick, this extends to complex semisimple Lie groups.

**How the definition helps.** Replacing u and v by π(h)u and π(h)v merely right-translates the integrand by h, which leaves the Haar integral unchanged (our own). Positivity of the Haar measure keeps ⟨u, u⟩<sub>K</sub> &gt; 0 for u ≠ 0, so ⟨·,·⟩<sub>K</sub> is a K-invariant inner product and orthogonal complements split every subrepresentation (our own).

**Wikipedia:** [Compact group](https://en.wikipedia.org/wiki/Compact_group), [Unitarian trick](https://en.wikipedia.org/wiki/Unitarian_trick). It says: “Haar measure is easily normalized to be a probability measure, analogous to dθ/2π on the circle. ... From the fact that the representations of K are completely reducible, the same is concluded for the complex-analytic representations of G, at least in finite dimensions.”

**Sources:**

- Hermann Weyl, Theorie der Darstellung kontinuierlicher halb-einfacher Gruppen durch lineare Transformationen (1925)

### Logarithms linearize Mellin convolution

**Remember:** Using scaling-invariant measure dx/x and characters x<sup>iξ</sup>, x = e<sup>u</sup> turns Mellin convolution into Fourier products.

*True by definition.* Rank \#12619. MSC 43A32 (Other transforms and operators of Fourier type), 43A70. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Mellin convolution on the positive numbers is (f ∗ g)(x) = ∫f(y)g(x/y)dy/y, using the scaling-invariant measure dy/y. The Mellin transform of f at the imaginary point iξ is ∫f(x)x<sup>(iξ)</sup>dx/x.

**Problem.** For f and g integrable against dx/x on the positive half-line, logarithmic coordinates turn their Mellin convolution into ordinary convolution. Its Mellin transform on the imaginary axis is the product of their transforms.

**How the definition helps.** The substitution y = exp(u) turns dy/y into ordinary length and ratios into differences, so the integral becomes ordinary convolution. The Mellin kernel x<sup>(iξ)</sup> becomes exp(iξu), so the Fourier convolution theorem gives the product (our own).

**Wikipedia:** [Mellin transform](https://en.wikipedia.org/wiki/Mellin_transform). It says: “Notice that dx/x is a Haar measure on the multiplicative group ℝ₊× and x ↦ xˢ is a (generally non-unitary) multiplicative character.”

**Sources:** none listed.

### Uniqueness of Haar measure turns right scaling into a homomorphism

**Remember:** Uniqueness of left Haar measure forces right shifts to rescale it by a continuous homomorphism Δ: G → ℝ\_+<sup>×</sup>.

*True by definition.* Rank \#857. MSC 43A05 (Measures on groups and semigroups, etc.), 28C10, 22D05. arXiv math.FA, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A left Haar measure μ on a locally compact Hausdorff group G is a nonzero Radon measure satisfying μ(gE) = μ(E) for all g ∈ G and Borel sets E. For each x ∈ G, the modular function Δ(x) &gt; 0 is the unique scalar with μ(Ex) = Δ(x)μ(E).

**Problem.** The modular function Δ: G → (0, ∞) is a continuous group homomorphism independent of the choice of left Haar measure, and every compact or abelian group is unimodular (Δ ≡ 1).

**How the definition helps.** Right translation E ↦ μ(Ex) commutes with left translation, so it is another left Haar measure and therefore a positive scalar multiple Δ(x)μ by uniqueness (our own). Applying two right shifts gives Δ(xy) = Δ(x)Δ(y) in one line, and a compact group maps onto a compact subgroup of (0, ∞), which can only be {1} (our own). The hard work is proving existence and uniqueness of Haar measure.

**Wikipedia:** [Haar measure](https://en.wikipedia.org/wiki/Haar_measure). It says: “Thus, by uniqueness up to a constant scaling factor of the Haar measure, there exists a function Δ from the group to the positive reals, called the Haar modulus, modular function or modular character ... The modular function is a continuous group homomorphism from G to the multiplicative group of positive real numbers.”

**Sources:**

- Alfréd Haar, Der Massbegriff in der Theorie der kontinuierlichen Gruppen, Ann. of Math. 34 (1933)
- André Weil, L'intégration dans les groupes topologiques et ses applications (1940)

### Characters turn convolution into products

**Remember:** Integrating against multiplicative characters χ(x+y) = χ(x)χ(y) splits L¹(G) convolution into pointwise products.

*True by definition.* Rank \#1310. MSC 43A25 (Fourier and Fourier-Stieltjes transforms on locally compact and other abelian groups), 43A20. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** On a locally compact abelian group, a character χ is a continuous homomorphism to the unit circle, so χ(x+y) = χ(x)χ(y). The Fourier transform at χ integrates f against the conjugate of χ using Haar measure.

**Problem.** On a locally compact abelian group, the Fourier transform of a convolution of integrable functions equals the product of their transforms.

**How the definition helps.** The conjugate of χ(x) splits as the conjugate of χ(y) times the conjugate of χ(x−y), so the transform of f∗g splits into the two transforms (our own). Fubini's theorem and translation invariance of Haar measure justify the change of variables.

**nLab:** [Fourier transform](https://ncatlab.org/nlab/show/Fourier+transform). It says: “the transform of the convolution of two functions is the product of the transforms of each of the functions separately.”

**Sources:** none listed.

### Matrix coefficients form an orthonormal basis of L² on compact groups

**Remember:** Compact-group matrix coefficients form a point-separating \*-algebra, yielding the Peter–Weyl basis of L²(G).

*True by definition.* Rank \#1413. MSC 43A77 (Harmonic analysis on general compact groups). arXiv math.RT, math.FA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The trigonometric polynomials on a compact group G are the finite linear combinations of matrix coefficients g ↦ ⟨π(g)u, v⟩ of finite-dimensional continuous unitary representations π of G.

**Problem.** Trigonometric polynomials are uniformly dense in C(G), every irreducible unitary representation of G is finite-dimensional, and the scaled matrix coefficients √d\_α π<sup>α</sup><sub>ij</sub> form an orthonormal basis of L²(G) (Peter–Weyl theorem).

**How the definition helps.** Direct sums, tensor products, and conjugate representations show that matrix coefficients form a unital self-adjoint subalgebra of C(G) (our own). Once compact self-adjoint convolution operators provide enough finite-dimensional subrepresentations to separate points of G, Stone–Weierstrass yields density in C(G) and Schur orthogonality gives the orthonormal basis of L²(G) (our own).

**Wikipedia:** [Peter–Weyl theorem](https://en.wikipedia.org/wiki/Peter%E2%80%93Weyl_theorem). It says: “The first part states that the matrix coefficients of irreducible representations of G are dense in the space C(G) of continuous complex-valued functions on G, and thus also in the space L2(G) of square-integrable functions. ... Moreover, the matrix coefficients of the irreducible unitary representations form an orthonormal basis of L2(G).”

**Sources:**

- Fritz Peter and Hermann Weyl, Die Vollständigkeit der primitiven Darstellungen einer geschlossenen kontinuierlichen Gruppe, Math. Ann. 97 (1927)

### Positive definiteness characterizes Fourier transforms of positive measures

**Remember:** Requiring \[φ(x<sub>i</sub>−x<sub>j</sub>)\] ≥ 0 matches positive spectral weights on Ĝ, identifying φ with μ̂ for μ ≥ 0 (Bochner).

*True by definition.* Rank \#1741. MSC 43A35 (Positive definite functions on groups, semigroups, etc.), 43A25, 22B10. arXiv math.FA, math.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A continuous function φ on a locally compact abelian group G is positive definite if ∑<sub>i,j</sub> c<sub>i</sub> conj(c<sub>j</sub>) φ(x<sub>i</sub> − x<sub>j</sub>) ≥ 0 for every finite choice of x<sub>1</sub>,…,x<sub>n</sub> ∈ G and c<sub>1</sub>,…,c<sub>n</sub> ∈ ℂ.

**Problem.** A continuous function φ on a locally compact abelian group G is positive definite if and only if φ(x) = ∫\_Ĝ χ(x) dμ(χ) for a unique finite positive regular Borel measure μ on Ĝ (Bochner's theorem).

**How the definition helps.** For any positive measure μ on Ĝ, the quadratic form equals ∫\_Ĝ \|∑ c<sub>i</sub> χ(x<sub>i</sub>)\|² dμ(χ) ≥ 0 in one line (our own). Conversely, positive definiteness makes f ↦ ∫ f φ a positive functional on L¹(G), which extends via Gelfand–Naimark and Riesz representation to a positive measure on the spectrum Ĝ (our own).

**Wikipedia:** [Bochner's theorem](https://en.wikipedia.org/wiki/Bochner%27s_theorem). It says: “More generally in harmonic analysis, Bochner's theorem asserts that under Fourier transform a continuous positive-definite function on a locally compact abelian group corresponds to a finite positive measure on the Pontryagin dual group.”

**Sources:**

- Salomon Bochner, Vorlesungen über Fouriersche Integrale (1932)
- André Weil, L'intégration dans les groupes topologiques et ses applications (1940)

### The Gelfand transform makes Fourier transforms vanish at infinity

**Remember:** Viewing the Fourier transform as the Gelfand transform of L¹(G) proves Riemann–Lebesgue on every LCA group.

*True by definition.* Rank \#2864. MSC 43A25 (Fourier and Fourier-Stieltjes transforms on locally compact and other abelian groups), 46J05. arXiv math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The spectrum of a commutative Banach algebra is the set of its nonzero multiplicative linear functionals, with the topology of pointwise convergence. The Gelfand transform of an element a is the function φ ↦ φ(a) on the spectrum.

**Problem.** Let G be a locally compact Hausdorff abelian group and f an integrable function on G. Then the Fourier transform of f is continuous on the character group, vanishes at infinity, and has modulus at most ‖f‖₁.

**How the definition helps.** For the convolution algebra of integrable functions on G, the nonzero multiplicative functionals are exactly f ↦ f̂(χ), integration against the conjugate of a character χ. So the Fourier transform is a Gelfand transform. Gelfand theory shows that every Gelfand transform is continuous, vanishes at infinity on the spectrum and is bounded by the norm (our own). The work lies in identifying the spectrum with the character group, including its topology of uniform convergence on compact sets (our own).

**Wikipedia:** [Pontryagin duality](https://en.wikipedia.org/wiki/Pontryagin_duality). It says: “This means the Fourier transform is a special case of the Gelfand transform.”

**Sources:** none listed.

### Dual Haar measure normalizes Fourier inversion on every LCA group

**Remember:** Calibrating the dual Haar measure μ̂ on Ĝ makes Fourier inversion exact and Plancherel unitary on every LCA group.

*Makes the theorem clean to state or prove.* Rank \#3008. MSC 43A50 (Convergence of Fourier series and of inverse transforms), 43A25, 43A05. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Given a Haar measure μ on a locally compact abelian group G, its dual (Plancherel) measure μ̂ is the unique Haar measure on the Pontryagin dual Ĝ for which the inversion integral ∫\_Ĝ f̂(χ) χ(x) dμ̂(χ) recovers f(x) without an extra constant factor.

**Problem.** For every integrable function f on an LCA group G whose Fourier transform f̂ is integrable on Ĝ, Fourier inversion holds with constant 1 and the Fourier transform extends to a unitary isometry L²(G, μ) → L²(Ĝ, μ̂).

**How the definition helps.** Haar measure on Ĝ is unique up to a positive scalar, so calibrating that single scalar to μ̂ absorbs all 2π-type factors at once, making inversion exact and Plancherel isometric (our own). The hard work goes into proving that the positive-definite integrable span is dense and that the inversion integral defines a nonzero translation-invariant functional on Ĝ (our own).

**Wikipedia:** [Pontryagin duality](https://en.wikipedia.org/wiki/Pontryagin_duality). It says: “The measure ν on G^ that appears in the Fourier inversion formula is called the dual measure to μ and may be denoted μ^. ... In addition, this form is also necessarily isometric on L2 spaces.”

**Sources:**

- G. B. Folland, A Course in Abstract Harmonic Analysis (1995)
- W. Rudin, Fourier Analysis on Groups (1962)

### Invariant means forbid paradoxical decompositions, ruling out F₂

**Remember:** A left-invariant probability mean forces 1 ≥ 2 on any paradoxical decomposition, proving F₂ is non-amenable.

*True by definition.* Rank \#3165. MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 20E05. arXiv math.GR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A discrete group G is amenable if it has an invariant mean: a finitely additive measure μ on all subsets of G with μ(G) = 1 and μ(gA) = μ(A) for every g in G. G is paradoxical if it has pairwise disjoint subsets A<sub>1</sub>, …, A<sub>n</sub>, B<sub>1</sub>, …, B<sub>m</sub> and elements g<sub>i</sub>, h<sub>j</sub> such that the sets g<sub>i</sub> A<sub>i</sub> cover G and the sets h<sub>j</sub> B<sub>j</sub> also cover G.

**Problem.** No amenable group is paradoxical. The free group F<sub>2</sub> on a and b is paradoxical, so neither F<sub>2</sub> nor any group that contains it is amenable.

**How the definition helps.** Apply the mean to a paradoxical decomposition: 1 = μ(G) ≥ Σ μ(A<sub>i</sub>) + Σ μ(B<sub>j</sub>) = Σ μ(g<sub>i</sub> A<sub>i</sub>) + Σ μ(h<sub>j</sub> B<sub>j</sub>) ≥ μ(G) + μ(G) = 2, which is impossible (our own). For F<sub>2</sub>, sort the reduced words by their first letter: the words that start with a, together with a times the words that start with a⁻¹, give all of F<sub>2</sub>, and the same holds for b. The step to groups that contain F<sub>2</sub> uses the theorem that subgroups of amenable groups are amenable, and the hard direction is Tarski's converse, that every non-amenable group is paradoxical.

**Wikipedia:** [Banach–Tarski paradox](https://en.wikipedia.org/wiki/Banach%E2%80%93Tarski_paradox), [Paradoxical set](https://en.wikipedia.org/wiki/Paradoxical_set). It says: “Tarski proved that amenable groups are precisely those for which no paradoxical decompositions exist.”

**Sources:** none listed.

### L¹ contraction and Plancherel L² isometry interpolate to Hausdorff–Young

**Remember:** Norm-≤1 bounds on L¹→L<sup>∞</sup> and L²→L² interpolate directly to ‖f̂‖<sub>p'</sub> ≤ ‖f‖<sub>p</sub> on every LCA group (Hausdorff–Young).

*Makes the theorem clean to state or prove.* Rank \#4052. MSC 43A25 (Fourier and Fourier-Stieltjes transforms on locally compact and other abelian groups), 43A15, 42A38. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** On a locally compact abelian group G with dual Haar measure on Ĝ, the Fourier transform is viewed as a single linear operator acting simultaneously from L¹(G) to L<sup>∞</sup>(Ĝ) and from L²(G) to L²(Ĝ) with conjugate exponents 1/p + 1/p' = 1.

**Problem.** For every 1 ≤ p ≤ 2 and every locally compact abelian group G, the Fourier transform extends to a contraction Lᵖ(G) → L<sup>p'</sup>(Ĝ), i.e. ‖f̂‖<sub>p'</sub> ≤ ‖f‖<sub>p</sub> (the Hausdorff–Young inequality).

**How the definition helps.** The L¹ → L<sup>∞</sup> bound ‖f̂‖<sub>∞</sub> ≤ ‖f‖<sub>1</sub> is immediate from \|χ(x)\| = 1, and Plancherel gives the L² → L² isometry ‖f̂‖<sub>2</sub> = ‖f‖<sub>2</sub>; plugging both norm-1 endpoints into Riesz–Thorin complex interpolation proves the entire range 1 ≤ p ≤ 2 in one stroke. The hard work went into the Plancherel theorem and the Riesz–Thorin convexity theorem (and, for sharp constants on ℝⁿ, Beckner's Gaussian extremizer proof).

**Wikipedia:** [Hausdorff–Young inequality](https://en.wikipedia.org/wiki/Hausdorff%E2%80%93Young_inequality). It says: “There are two ingredients in the proof: ... according to the Plancherel theorem, the Fourier series (or Fourier transform) defines a bounded linear map L2→L2. The operator norm of either linear maps is less than or equal to one, as one can directly verify. One can then apply the Riesz–Thorin theorem.”

**Sources:**

- E. Hewitt and K. A. Ross, Abstract Harmonic Analysis, Vol. II (1970)
- W. Beckner, Inequalities in Fourier analysis, Ann. of Math. 102 (1975), 159–182

### Følner sets make ℤ and subexponential-growth groups amenable

**Remember:** Finite sets with \|gS △ S\| &lt; ε\|S\| certify amenability immediately for intervals in ℤ and balls of slow growth.

*True by definition.* Rank \#4185. MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 20F69. arXiv math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A discrete group is amenable, in Følner's form, if each finite set K and each ε &gt; 0 admit a Følner set S. A Følner set is a nonempty finite set with \|gS △ S\| &lt; ε\|S\| for every g ∈ K.

**Problem.** The integers are amenable. So are finitely generated groups of subexponential growth, meaning their balls in a finite generating set grow more slowly than every exponential.

**How the definition helps.** In ℤ, shifting an interval by g changes at most 2\|g\| elements, so long intervals pass the test (our own). In a group of subexponential growth, for fixed k some radii r have \|Bᵣ₊ₖ\|/\|Bᵣ\| close to one, since a uniform gap would force exponential growth. A shift of length at most k changes at most 2(\|Bᵣ₊ₖ\| − \|Bᵣ\|) elements of the ball Bᵣ (our own).

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “The group of integers is amenable (a sequence of intervals of length tending to infinity is a Følner sequence).”

**Sources:** none listed.

### The universal C\*-norm turns group actions into C\*-algebra homomorphisms

**Remember:** Completing L¹(G) in sup\_π ‖π(f)‖ builds C\*(G), putting unitary G-actions in bijection with C\*-representations.

*True by definition.* Rank \#4628. MSC 43A30 (Fourier and Fourier-Stieltjes transforms on nonabelian groups and on semigroups, etc.), 43A65, 22D25. arXiv math.OA, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The full group C\*-algebra C\*(G) of a locally compact group G is the completion of L¹(G) under the universal C\*-norm ‖f‖<sub>C\*</sub> = sup\_π ‖π(f)‖, where π ranges over all strongly continuous unitary representations of G.

**Problem.** Strongly continuous unitary representations of G correspond bijectively to nondegenerate \*-representations of the C\*-algebra C\*(G), and for abelian G, C\*(G) ≅ C<sub>0</sub>(Ĝ).

**How the definition helps.** Every unitary representation π integrates to a contractive \*-representation of L¹(G), which by definition of the supremum norm extends uniquely by continuity to C\*(G) (our own). Conversely, an approximate identity in L¹(G) recovers the strongly continuous group operators from any nondegenerate \*-representation of C\*(G) (our own).

**Wikipedia:** [Group algebra of a locally compact group](https://en.wikipedia.org/wiki/Group_algebra_of_a_locally_compact_group). It says: “For a locally compact group G, the group C\*-algebra C\*(G) of G is defined to be the C\*-enveloping algebra of L1(G), i.e. the completion of C<sub>c</sub>(G) with respect to the largest C\*-norm.”

**Sources:**

- Jacques Dixmier, C\*-Algebras (1977)

### Fixed-point amenability gives invariant measures on compact G-spaces

**Remember:** Fixed-point amenability on compact convex sets immediately fixes a probability measure on any compact G-space.

*True by definition.* Rank \#4778. MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 37A15. arXiv math.GR, math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A locally compact group G is amenable if each of its continuous affine actions on a compact convex set has a common fixed point. Here a compact convex set means a nonempty compact convex subset of a locally convex Hausdorff space.

**Problem.** If an amenable group acts continuously on a nonempty compact metric space X, then X has an invariant Borel probability measure.

**How the definition helps.** The Borel probability measures on X form such a compact convex set in the weak-star topology, by Riesz representation and Banach–Alaoglu (our own). G acts on them continuously and affinely by pushforward, so the action has a fixed point, which is an invariant measure (our own).

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “Fixed-point property. Any action of the group by continuous affine transformations on a compact convex subset of a (separable) locally convex topological vector space has a fixed point.”

**Sources:**

- [M. M. Day, Fixed-point theorems for compact convex sets, Illinois J. Math. 5 (1961) 585–590](https://doi.org/10.1215/ijm/1255631582)

### Translation-invariant L¹ multipliers are convolution with finite Borel measures

**Remember:** Applying an L¹ multiplier T to an approximate identity yields a weak-\* limit measure μ ∈ M(G) with Tf = μ ∗ f.

*True by definition.* Rank \#5845. MSC 43A22 (Homomorphisms and multipliers of function spaces on groups, semigroups, etc.), 43A10, 43A25. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An L¹(G) multiplier on a locally compact group G is a bounded linear operator T : L¹(G) → L¹(G) commuting with right translations (equivalently, on an LCA group, multiplying f̂ by a symbol m on Ĝ).

**Problem.** Every L¹(G) multiplier is given by left convolution Tf = μ ∗ f with a unique finite regular Borel measure μ ∈ M(G) of total variation ‖μ‖ = ‖T‖ (Wendel's theorem; on LCA groups, the symbol m = μ̂ is a Fourier–Stieltjes transform).

**How the definition helps.** Evaluating T on a bounded approximate identity (e\_α) in L¹(G) produces a norm-bounded net inside the dual space M(G) = C<sub>0</sub>(G)\*; Banach–Alaoglu gives a weak-\* cluster point μ ∈ M(G), and translation invariance forces T(f) = lim T(e\_α ∗ f) = lim T(e\_α) ∗ f = μ ∗ f (our own). The hard work lies in the Riesz representation theorem and weak-\* compactness of the unit ball of M(G) (our own).

**Wikipedia:** [Multiplier (Fourier analysis)](https://en.wikipedia.org/wiki/Multiplier_%28Fourier_analysis%29). It says: “Theorem: In the euclidean space ℝn a function m(ξ) is an L1 multiplier (equivalently an L∞ multiplier) if and only if there exists a finite Borel measure μ such that m is the Fourier transform of μ.”

**Sources:**

- J. G. Wendel, Left centralizers and isomorphisms of group algebras, Pacific J. Math. 2 (1952), 251–261
- R. Larsen, An Introduction to the Theory of Multipliers (1971)

### Wigner D-matrices give an explicit Peter–Weyl orthonormal basis of L²(SO(3))

**Remember:** SU(2)/SO(3) matrix entries D<sup>j</sup><sub>mm'</sub>(g) form a complete L² basis whose m'=0 column gives spherical harmonics.

*True by definition.* Rank \#5998. MSC 43A75 (Harmonic analysis on specific compact groups), 43A77, 22E70. arXiv math.RT, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Wigner D-matrix D<sup>j</sup>(g) of spin j ∈ (1/2)ℕ is the (2j + 1) × (2j + 1) unitary matrix representing g ∈ SU(2) (and SO(3) for integer j) in the standard angular-momentum eigenbasis \|j, m⟩.

**Problem.** The rescaled entries √(2j + 1) D<sup>j</sup><sub>mm'</sub> form a complete orthonormal basis of L²(SU(2)) (and of L²(SO(3)) for integer j), and restricting the m' = 0 column to S² = SO(3)/SO(2) recovers the spherical harmonics Y<sup>m</sup><sub>j</sub>.

**How the definition helps.** Because the D<sup>j</sup> exhaust all finite-dimensional irreducible unitary representations of SU(2) up to equivalence, Schur orthogonality and the Peter–Weyl theorem make their matrix entries an explicit orthonormal basis of L² immediately, while right SO(2)-invariance isolates the m' = 0 column on S² (our own). Classifying the irreps of SU(2) via ladder operators and proving Peter–Weyl completeness do the heavy lifting (our own).

**Wikipedia:** [Wigner D-matrix](https://en.wikipedia.org/wiki/Wigner_D-matrix). It says: “The Wigner D-matrix is a unitary matrix in an irreducible representation of the groups SU(2) and SO(3). ... This is a special case of the Schur orthogonality relations. Crucially, by the Peter–Weyl theorem, they further form a complete set.”

**Sources:**

- E. P. Wigner, Group Theory and its Application to the Quantum Mechanics of Atomic Spectra (1959)
- N. Ja. Vilenkin, Special Functions and the Theory of Group Representations (1968)

### Induced representations are the adjoint of subgroup restriction

**Remember:** Defining Ind<sub>H</sub><sup>G</sup> as H-equivariant functions on G makes it adjoint to restriction (Frobenius reciprocity).

*True by definition.* Rank \#6156. MSC 43A65 (Representations of groups, semigroups, etc. (aspects of abstract harmonic analysis)), 43A85. arXiv math.RT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a representation (σ, V) of a subgroup H ≤ G, the induced representation Ind<sub>H</sub><sup>G</sup> σ acts by translation on H-equivariant functions f: G → V satisfying f(gh) = σ(h⁻¹)f(g) (square-integrable on G/H in the unitary setting).

**Problem.** Induction is adjoint to restriction: Hom<sub>G</sub>(W, Ind<sub>H</sub><sup>G</sup> V) ≅ Hom<sub>H</sub>(Res<sub>H</sub><sup>G</sup> W, V) (Frobenius reciprocity), letting subgroup representations classify representations of G.

**How the definition helps.** Evaluating an equivariant function at the identity e ∈ G maps a G-intertwiner W → Ind<sub>H</sub><sup>G</sup> V to an H-intertwiner W → V, and shifting by g reconstructs the full function uniquely (our own). In the finite and compact group cases, this becomes equality of character inner products ⟨χ, Ind<sub>H</sub><sup>G</sup> ψ⟩<sub>G</sub> = ⟨Res<sub>H</sub><sup>G</sup> χ, ψ⟩<sub>H</sub> (our own).

**Wikipedia:** [Induced representation](https://en.wikipedia.org/wiki/Induced_representation), [Frobenius reciprocity](https://en.wikipedia.org/wiki/Frobenius_reciprocity). It says: “In other words, Ind<sub>H</sub><sup>G</sup> and Res<sub>H</sub><sup>G</sup> are Hermitian adjoint. ... These functors form an adjoint pair Ind<sub>H</sub><sup>G</sup> ⊣ Res<sub>H</sub><sup>G</sup>.”

**Sources:**

- Ferdinand Georg Frobenius, Über Relationen zwischen den Charakteren einer Gruppe und denen ihrer Untergruppen (1898)
- George W. Mackey, Induced representations of locally compact groups I, Ann. of Math. 55 (1952)

### Weak containment equates full and reduced group C\*-algebras

**Remember:** When every unitary π obeys ‖π(f)‖ ≤ ‖λ(f)‖ on L¹(G), full and reduced norms coincide, equating C\*(G) and C\*<sub>r</sub>(G).

*True by definition.* Rank \#6298. MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 22D25. arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The left regular representation λ of a locally compact group G acts on L²(G) by left translation. A unitary representation π is weakly contained in λ if ‖π(f)‖ ≤ ‖λ(f)‖ for all f ∈ L¹(G), where π(f) = ∫ f(g)π(g) dg. The full C\*-norm of f is the supremum of ‖π(f)‖ over all π, and the reduced norm is ‖λ(f)‖.

**Problem.** For a locally compact amenable group, the full C\*-norm and the reduced norm agree on L¹(G). So the two completions of L¹(G), the full and the reduced group C\*-algebra, are the same.

**How the definition helps.** Hulanicki's theorem says that for an amenable group every unitary representation is weakly contained in λ. So the full norm is at most the reduced norm, and the reverse holds because λ is one of the representations (our own). Equal norms give equal completions.

**Wikipedia:** [Group algebra of a locally compact group](https://en.wikipedia.org/wiki/Group_algebra_of_a_locally_compact_group). It says: “The reduced group C\*-algebra is isomorphic to the non-reduced group C\*-algebra defined above if and only if G is amenable.”

**Sources:**

- [Andrzej Hulanicki, Groups whose regular representation weakly contains all unitary representations (1964)](https://doi.org/10.4064/sm-24-1-27-59)
- [Andrzej Hulanicki, Means and Følner condition on locally compact groups (1966)](https://doi.org/10.4064/sm-27-2-87-104)

### Bi-invariant Haar measure makes L<sup>p</sup> convolution satisfy Young's bound

**Remember:** Splitting f(y)g(y⁻¹x) into three Hölder factors with bi-invariant Haar measure yields ‖f∗g‖<sub>r</sub> ≤ ‖f‖<sub>p</sub> ‖g‖<sub>q</sub>.

*True by definition.* Rank \#6751. MSC 43A15 (L<sup>p-spaces</sup> and other function spaces on groups, semigroups, etc.). arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** On a unimodular locally compact group G with bi-invariant Haar measure μ, the convolution of measurable functions is (f ∗ g)(x) = ∫<sub>G</sub> f(y) g(y⁻¹x) dμ(y), with conjugate exponents satisfying 1/p + 1/q = 1 + 1/r (1 ≤ p, q, r ≤ ∞).

**Problem.** Convolution maps L<sup>p</sup>(G) × L<sup>q</sup>(G) boundedly into L<sup>r</sup>(G) with norm at most one: ‖f ∗ g‖<sub>r</sub> ≤ ‖f‖<sub>p</sub> ‖g‖<sub>q</sub> (Young's convolution inequality).

**How the definition helps.** Factoring \|f(y)g(y⁻¹x)\| as (\|f(y)\|<sup>p</sup> \|g(y⁻¹x)\|<sup>q</sup>)<sup>1/r</sup> · \|f(y)\|<sup>p/q'</sup> · \|g(y⁻¹x)\|<sup>q/p'</sup> lets three-factor Hölder's inequality pull out ‖f‖<sub>p</sub><sup>p/q'</sup> ‖g‖<sub>q</sub><sup>q/p'</sup> (our own). Bi-invariance of Haar measure then lets Tonelli's theorem integrate the remaining r-th power cleanly to give ‖f‖<sub>p</sub> ‖g‖<sub>q</sub> (our own).

**Wikipedia:** [Young's convolution inequality](https://en.wikipedia.org/wiki/Young%27s_convolution_inequality). It says: “Young's convolution inequality has a natural generalization in which we replace ℝ<sup>d</sup> by a σ-compact unimodular group G. ... Then in this case, Young's inequality states that for f ∈ L<sup>p</sup>(G, μ) and g ∈ L<sup>q</sup>(G, μ) ...”

**Sources:**

- William Henry Young, On the multiplication of successions of Fourier constants, Proc. Roy. Soc. A 87 (1912)

### Left translation on L²(G) embeds convolution faithfully into operators

**Remember:** Left translation on L²(G) turns L¹(G) convolution into a faithful unitary \*-representation λ.

*True by definition.* Rank \#6906. MSC 43A65 (Representations of groups, semigroups, etc. (aspects of abstract harmonic analysis)). arXiv math.FA, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The left regular representation λ of a locally compact group G acts on L²(G) by (λ(g)f)(x) = f(g⁻¹x), integrating to the convolution representation λ(h)f = h ∗ f for h ∈ L¹(G).

**Problem.** Left translation is a faithful strongly continuous unitary representation of G that embeds L¹(G) injectively into B(L²(G)), and on a compact group it contains every irreducible representation.

**How the definition helps.** Left invariance of Haar measure makes each λ(g) unitary immediately (our own). If h ∗ f = 0 for all f ∈ L²(G), testing against an approximate identity forces h = 0 almost everywhere, giving faithfulness of L¹(G) → B(L²(G)) (our own).

**Wikipedia:** [Regular representation](https://en.wikipedia.org/wiki/Regular_representation). It says: “In mathematics, and in particular the theory of group representations, the regular representation of a group G is the linear representation afforded by the group action of G on itself by translation. One distinguishes the left regular representation λ given by left translation and the right regular representation ρ given by the inverse of right translation.”

**Sources:**

- Gerald B. Folland, A Course in Abstract Harmonic Analysis (1995)

### Shrinking unit-mass bumps give L¹(G) an approximate identity

**Remember:** Unit-integral nonnegative bumps in shrinking neighborhoods of e replace the missing Dirac unit in L¹(G).

*True by definition.* Rank \#7695. MSC 43A20 (L<sup>1-algebras</sup> on groups, semigroups, etc.), 43A55, 22B10. arXiv math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An approximate identity in L¹(G) is a net {f<sub>V</sub>} of nonnegative continuous functions of integral 1, supported in shrinking compact neighborhoods V of the identity e of a locally compact group G.

**Problem.** Even when G is non-discrete and L¹(G) has no unit, f<sub>V</sub> ∗ g → g in L¹(G) for every g ∈ L¹(G), identifying closed left ideals of L¹(G) with closed left-translation-invariant subspaces.

**How the definition helps.** Because ∫ f<sub>V</sub> = 1 and f<sub>V</sub> ≥ 0, ‖f<sub>V</sub> ∗ g − g‖₁ is bounded by the supremum of ‖L<sub>y</sub> g − g‖₁ over y ∈ V (our own). Strong continuity of translation on L¹(G) drives that supremum to zero as V shrinks to {e}, letting every closed left-invariant subspace absorb convolution limits and vice versa (our own).

**Wikipedia:** [Group algebra of a locally compact group](https://en.wikipedia.org/wiki/Group_algebra_of_a_locally_compact_group), [Approximate identity](https://en.wikipedia.org/wiki/Approximate_identity). It says: “Indeed, if V is a compact neighborhood of the identity, let f<sub>V</sub> be a non-negative continuous function supported in V such that ... Then {f<sub>V</sub>}<sub>V</sub> is an approximate identity. ... L1(G) also has a bounded approximate identity.”

**Sources:**

- Gerald B. Folland, A Course in Abstract Harmonic Analysis (1995)

### Cyclic vectors give unique unitary realizations

**Remember:** When π(G)v is dense, φ(h⁻¹g) = ⟨π(g)v, π(h)v⟩ fixes all inner products, making GNS realizations unique.

*Rules out counterexamples.* Rank \#8154. MSC 43A35 (Positive definite functions on groups, semigroups, etc.), 43A65. arXiv math.RT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A function φ on a group is positive definite if all matrices \[φ(xᵢ⁻¹xⱼ)\] are positive semidefinite. A realization of φ is a continuous unitary representation π with a vector v such that φ(g) = ⟨π(g)v,v⟩. It is cyclic if the translates π(g)v span a dense subspace.

**Problem.** Every continuous positive definite function on a locally compact group has a cyclic realization. Any two cyclic realizations admit a unique unitary map matching their chosen vectors and commuting with the group actions.

**How the definition helps.** In a realization, φ fixes every inner product ⟨π(g)v,π(h)v⟩ = φ(h⁻¹g), so matching π(g)v with π′(g)v′ extends to a unique unitary map between the dense spans (our own). The Gelfand–Naimark–Segal construction gives existence by completing finitely supported functions under the inner product from φ, after removing vectors of length zero. Without cyclicity, adding any orthogonal representation leaves φ unchanged.

**Wikipedia:** [Positive-definite function on a group](https://en.wikipedia.org/wiki/Positive-definite_function_on_a_group). It says: “The unitary representation is unique, up to Hilbert space isomorphism, provided the following minimality condition holds:”

**Sources:** none listed.

### The Bohr compactification reduces almost periodic functions to C(bG)

**Remember:** Factoring all compact-group maps through the universal Bohr compactification bG turns AP(G) into C(bG).

*True by definition.* Rank \#8287. MSC 43A60 (Almost periodic functions on groups and semigroups and their generalizations (recurrent functions, distal functions, etc.); almost automorphic functions), 43A40, 42A75. arXiv math.FA, math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The Bohr compactification of a topological group G is a compact Hausdorff group bG with a continuous homomorphism ι: G → bG through which every continuous homomorphism from G to any compact Hausdorff group factors uniquely. For LCA groups, bG is the Pontryagin dual of Ĝ with the discrete topology.

**Problem.** Pullback along ι: G → bG is an isometric isomorphism from C(bG) onto the algebra of uniformly almost periodic functions on G, transferring Haar measure and Peter–Weyl directly to AP(G).

**How the definition helps.** Because ι(G) is dense in compact bG, continuous functions on bG pull back isometrically to functions with precompact translate orbits on G (our own). Conversely, every almost periodic function yields a continuous action on a compact orbit closure, factoring through bG by the universal property (our own).

**Wikipedia:** [Bohr compactification](https://en.wikipedia.org/wiki/Bohr_compactification), [Almost periodic function](https://en.wikipedia.org/wiki/Almost_periodic_function). It says: “In mathematics, the Bohr compactification of a topological group G is a compact Hausdorff topological group H that may be canonically associated to G. Its importance lies in the reduction of the theory of uniformly almost periodic functions on G to the theory of continuous functions on H.”

**Sources:**

- Walter Rudin, Fourier Analysis on Groups (1962)

### Central summability kernels act as scalar multipliers on compact-group irreps

**Remember:** Central approximate identities lie in Z(L¹(G)), so Schur's lemma makes them scalar on every Peter–Weyl block.

*True by definition.* Rank \#8445. MSC 43A55 (Summability methods on groups, semigroups, etc.), 43A77, 43A20. arXiv math.FA, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A class (central) function on a compact group G satisfies k(hgh⁻¹) = k(g) for all g, h ∈ G; a central summability kernel is a nonnegative unit-mass approximate identity (k<sub>n</sub>) consisting of class functions.

**Problem.** Convolving with a central summability kernel multiplies each irreducible Peter–Weyl component of f by a single scalar λ\_π(k<sub>n</sub>) → 1 and recovers every f ∈ C(G) uniformly (and in Lᵖ(G) for 1 ≤ p &lt; ∞).

**How the definition helps.** Because class functions form the center of the convolution algebra, the operator π(k<sub>n</sub>) commutes with π(G) for every irreducible representation π; Schur's lemma forces π(k<sub>n</sub>) = λ\_π(k<sub>n</sub>) I, turning nonabelian convolution into scalar Fourier multipliers (our own). Constructing nonnegative central kernels supported in conjugation-invariant identity neighborhoods uses the coincidence of left and right uniformities on compact groups (our own).

**Wikipedia:** [Class function](https://en.wikipedia.org/wiki/Class_function), [Peter–Weyl theorem](https://en.wikipedia.org/wiki/Peter%E2%80%93Weyl_theorem). It says: “A class function is a function on a group G that is constant on the conjugacy classes of G. ... The class functions form the center of the group ring K\[G\]. ... When G is a compact group and K = C is the field of complex numbers, ... the irreducible characters form a Hilbert basis of the Hilbert space of square-integrable class functions, by the Peter–Weyl theorem.”

**Sources:**

- E. Hewitt and K. A. Ross, Abstract Harmonic Analysis, Vol. II (1970)
- G. B. Folland, A Course in Abstract Harmonic Analysis (1995)

### Compact-open topology makes compact abelian duals discrete

**Remember:** Testing characters uniformly on all of compact G traps near-1 characters in a small circle arc, isolating them.

*True by definition.* Rank \#9035. MSC 43A40 (Character groups and dual objects), 22B05. arXiv math.FA, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The dual of a topological abelian group G consists of its characters, the continuous homomorphisms to the unit circle 𝕋. In the compact-open topology, two characters are close when they differ by less than ε at every point of a chosen compact set K.

**Problem.** The dual of a compact Hausdorff abelian group is discrete.

**How the definition helps.** For compact G one may take K = G. A character within distance 1 of the constant character 1 on all of G has image in an arc, and the image is a subgroup (our own). That arc contains no nontrivial subgroup, so the character equals 1. Thus 1 is isolated, and translation isolates every character.

**Wikipedia:** [Pontryagin duality](https://en.wikipedia.org/wiki/Pontryagin_duality). It says: “That G being compact implies Ĝ is discrete or that G being discrete implies that Ĝ is compact is an elementary consequence of the definition of the compact-open topology on Ĝ and does not need Pontryagin duality.”

**Sources:**

- [L. Pontrjagin, The theory of topological commutative groups, Annals of Mathematics 35 (1934)](https://doi.org/10.2307/1968438)

### Compact-open topology makes discrete abelian duals compact

**Remember:** On discrete G, compact-open convergence is pointwise, realizing Ĝ as a closed subspace of the compact torus 𝕋<sup>G</sup>.

*True by definition.* Rank \#9192. MSC 43A40 (Character groups and dual objects), 22B05, 54D30. arXiv math.FA, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A character of a discrete abelian group G is a homomorphism to the circle 𝕋, and the dual is the set of characters. The compact-open topology on the dual is pointwise convergence, because the compact subsets of G are the finite ones.

**Problem.** Every discrete abelian group has a compact dual.

**How the definition helps.** The dual sits in the product 𝕋ᴳ as the set cut out by the equations χ(x+y) = χ(x)χ(y). Each equation is closed because evaluation and circle multiplication are continuous, so the dual is a closed subset of 𝕋ᴳ (our own). Tychonoff's theorem makes 𝕋ᴳ compact, so the dual is compact.

**Wikipedia:** [Pontryagin duality](https://en.wikipedia.org/wiki/Pontryagin_duality). It says: “That G being compact implies Ĝ is discrete or that G being discrete implies that Ĝ is compact is an elementary consequence of the definition of the compact-open topology on Ĝ and does not need Pontryagin duality.”

**Sources:**

- [L. Pontrjagin, The theory of topological commutative groups, Annals of Mathematics 35 (1934)](https://doi.org/10.2307/1968438)

### Følner sets forbid infinite amenable groups from having expanding finite quotients

**Remember:** Pushing a Følner set F into large finite quotients G/N<sub>i</sub> keeps its edge-to-size ratio &lt; \|S\|δ, killing Cheeger gaps.

*True by definition. Confidence: medium.* Rank \#9349. MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 05C48, 20E26. arXiv math.GR, math.CO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A group G with finite generating set S is amenable, in Følner's form, if for every δ &gt; 0 there is a finite nonempty set F ⊂ G such that fewer than δ\|F\| elements of SF lie outside F. A family of finite graphs of bounded degree is an expander family if their Cheeger constants are bounded below by a positive number; the Cheeger constant is the least ratio of the number of edges leaving a vertex set to its size, over sets with at most half the vertices.

**Problem.** Let G be an infinite amenable group with finite generating set S, and let N<sub>1</sub> ⊃ N<sub>2</sub> ⊃ … be normal subgroups of finite index with trivial intersection. Then the Cayley graphs of the quotients G/N<sub>i</sub> with respect to the image of S are not an expander family.

**How the definition helps.** Push a Følner set F into G/N<sub>i</sub>. For large i the map is injective on F, because N<sub>i</sub> meets the finite set F⁻¹F only in the identity, the image is at most half of the large quotient, and fewer than \|S\|·δ\|F\| edges leave it (our own). So the Cheeger constants tend to 0. The work went into the equivalence of Følner's condition with the invariant-mean definition.

**Wikipedia:** [Følner sequence](https://en.wikipedia.org/wiki/F%C3%B8lner_sequence), [Cheeger constant (graph theory)](https://en.wikipedia.org/wiki/Cheeger_constant_%28graph_theory%29). It says: “With the original definition of Følner sequence, a group has a Følner sequence if and only if it is countable and amenable.”

**Sources:**

- [A. Lubotzky, Discrete Groups, Expanding Graphs and Invariant Measures, Birkhäuser, 1994](https://doi.org/10.1007/978-3-0346-0332-4)

### Submultiplicative weights turn weighted L¹<sub>w</sub>(G) into a Banach convolution algebra

**Remember:** Requiring w(xy) ≤ w(x)w(y) makes ‖f ∗ g‖<sub>w</sub> ≤ ‖f‖<sub>w</sub>‖g‖<sub>w</sub> at once, putting weighted L¹<sub>w</sub>(G) inside Gelfand theory.

*True by definition.* Rank \#9907. MSC 43A20 (L<sup>1-algebras</sup> on groups, semigroups, etc.), 43A10, 46J05. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Beurling weight on a locally compact group G is a positive measurable function w with w(xy) ≤ w(x)w(y) (submultiplicativity); the Beurling algebra L¹<sub>w</sub>(G) consists of functions with finite weighted norm ‖f‖<sub>w</sub> = ∫ \|f(x)\| w(x) dx.

**Problem.** Under convolution, L¹<sub>w</sub>(G) is a Banach algebra, and for abelian G its Gelfand spectrum consists of all w-bounded generalized characters (yielding weighted Wiener 1/f inversion whenever w grows subexponentially).

**How the definition helps.** Substituting w(xy) ≤ w(x)w(y) into the convolution integral gives ∫ \|(f ∗ g)(z)\| w(z) dz ≤ ∫∫ \|f(x)\|w(x) \|g(y)\|w(y) dx dy = ‖f‖<sub>w</sub> ‖g‖<sub>w</sub> in one line, making L¹<sub>w</sub>(G) a Banach algebra without extra work (our own). Computing the exact Gelfand spectrum via the Gelfand–Beurling spectral radius formula does the remaining work (our own).

**Wikipedia:** [Beurling algebra](https://en.wikipedia.org/wiki/Beurling_algebra). It says: “We may consider a weight function w on ℤ such that w(m+n)≤w(m)w(n), w(0)=1, in which case Aw(𝕋)={f:f(t)=∑naneint,‖f‖w=∑n\|an\|w(n)&lt;∞}(∼ℓw1(ℤ)) is a unitary commutative Banach algebra.”

**Sources:**

- A. Beurling, Sur les intégrales de Fourier absolument convergentes (1938)
- E. Kaniuth, A Course in Commutative Banach Algebras (2009)

### Følner's boundary condition makes amenability a quasi-isometry invariant

**Remember:** Cayley-graph boundary ratios \|∂F\| ≤ ε\|F\| encode amenability geometrically and transfer across quasi-isometries.

*True by definition. Confidence: medium.* Rank \#10036. MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 20F65, 51F30. arXiv math.GR, math.MG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A finitely generated group is amenable, in Følner's form, if for every ε &gt; 0 its Cayley graph has a finite nonempty set F of vertices whose boundary has at most ε\|F\| elements. The boundary of F is the set of vertices outside F that are joined to F by an edge.

**Problem.** If two finitely generated groups are quasi-isometric and one of them is amenable, then so is the other.

**How the definition helps.** The boundary condition uses only vertices, edges and counting in a graph of bounded degree, so it can be carried across a quasi-isometry f between Cayley graphs (our own). Replace f(F) by its C-neighbourhood for a suitable constant C: its size is at least \|F\| divided by a constant, because f sends boundedly many vertices to each vertex, and each of its boundary vertices lies within a bounded distance of the image of the boundary of F (our own). Bounded degree turns each bounded distance into a constant factor, so a small ratio of boundary to size stays small (our own). The work went into Følner's theorem that this condition is equivalent to an invariant mean, a notion with no clear way across a map that is not a homomorphism.

**Wikipedia:** [Quasi-isometry](https://en.wikipedia.org/wiki/Quasi-isometry), [Følner sequence](https://en.wikipedia.org/wiki/F%C3%B8lner_sequence), [Geometric group theory](https://en.wikipedia.org/wiki/Geometric_group_theory). It says: “The following are some examples of properties of group Cayley graphs that are invariant under quasi-isometry”

**Sources:**

- [E. Følner, On groups with full Banach mean value, Mathematica Scandinavica 3 (1955) 243–254](https://doi.org/10.7146/math.scand.a-10442)

### Mean averaging makes bounded amenable actions unitary

**Remember:** Averaging ⟨π(g)u, π(g)v⟩ against a right-invariant mean builds an equivalent G-invariant inner product.

*True by definition.* Rank \#10184. MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 43A65. arXiv math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A right-invariant mean M on a locally compact group G is a positive linear functional on L∞(G) with M(1) = 1 that ignores right translation. An amenable group has one. The averaged inner product of a bounded representation π on a Hilbert space is \[u,v\] = M(g ↦ ⟨π(g)u,π(g)v⟩).

**Problem.** Every uniformly bounded, strongly continuous Hilbert space representation of a locally compact amenable group is unitary for an equivalent inner product. Strong continuity means that each vector moves continuously.

**How the definition helps.** Moving both vectors by π(h) only right-translates the averaged function, so right invariance of M makes every π(h) preserve the averaged inner product (our own). The operators π(g) and their inverses π(g⁻¹) are uniformly bounded. This gives constants 0 &lt; c ≤ C with c‖u‖² ≤ \[u,u\] ≤ C‖u‖², so the new norm is equivalent.

**nLab:** [unitarization](https://ncatlab.org/nlab/show/unitarization). It says: “every bounded strong-operator-continuous representation of a locally compact amenable group on a Hilbert space ℋ is unitarizable.”

**Sources:** none listed.

### A unique K-fixed line factors spherical averages

**Remember:** Averaging over compact K projects onto the unique K-fixed line ℝv, factoring ∫<sub>K</sub> φ(xky) dk = φ(x)φ(y) in one line.

*True by definition.* Rank \#11081. MSC 43A90 (Harmonic analysis and spherical functions), 43A65. arXiv math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let a locally compact group act continuously on a Hilbert space by unitary operators. Suppose the vectors fixed by a compact subgroup K form a line spanned by a unit vector v. The spherical function of this action is φ(x) = ⟨xv,v⟩.

**Problem.** For all x and y, the average of φ(xky) over k in K equals φ(x)φ(y). The average uses the translation-invariant measure on K of total mass one.

**How the definition helps.** Averaging the operators k over K, with Haar probability, gives the orthogonal projection onto the K-fixed vectors, which is the line through v (our own). Write φ(xky) = ⟨kyv, x⁻¹v⟩ and average over k to get ⟨⟨yv,v⟩v, x⁻¹v⟩ = φ(y)φ(x) (our own). This avoids the eigenfunction equations that characterize spherical functions.

**Paper or page:** [Spherical Fourier multipliers related to Gelfand pairs](https://arxiv.org/abs/2407.09225v3). It says: “\\int<sub>K</sub> \\varphi(xky)dk=\\varphi(x)\\varphi(y).”

**Sources:** none listed.

### Open compact valuation rings make local-field Fourier analysis self-dual

**Remember:** Locally constant compactly supported functions replace Schwartz space on local fields and stay Fourier self-dual.

*True by definition.* Rank \#11623. MSC 43A70 (Analysis on specific locally compact and other abelian groups), 43A25. arXiv math.NT, math.FA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A non-Archimedean local field F (such as ℚ<sub>p</sub>) is a locally compact field complete under a discrete valuation with finite residue field, whose valuation ring 𝒪<sub>F</sub> is open and compact. The Bruhat–Schwartz space consists of locally constant compactly supported functions on F.

**Problem.** The Fourier transform maps locally constant compactly supported functions on a non-Archimedean local field bijectively onto themselves, sending the indicator of 𝒪<sub>F</sub> to itself under self-dual Haar normalization.

**How the definition helps.** Every locally constant compactly supported function is a finite linear combination of indicators of cosets a + π<sup>k</sup> 𝒪<sub>F</sub> (our own). By character orthogonality on the compact subgroup π<sup>k</sup> 𝒪<sub>F</sub>, its Fourier transform is a shifted indicator of an orthogonal fractional ideal π<sup>−k</sup> 𝒪<sub>F</sub>, immediately preserving both local constancy and compact support (our own).

**Wikipedia:** [Local field](https://en.wikipedia.org/wiki/Local_field), [Locally constant function](https://en.wikipedia.org/wiki/Locally_constant_function). It says: “Non-Archimedean local fields can also be defined as those fields which are complete with respect to a metric induced by a discrete valuation whose residue field is finite. ... Moreover, tools like integration and Fourier analysis are available for functions defined on local fields.”

**Sources:**

- M. H. Taibleson, Fourier Analysis on Local Fields (1975)

### Unimodularity makes inversion measure-preserving

**Remember:** When left Haar measure is also right-invariant, inversion rescales it by c with c² = 1, forcing c = 1.

*True by definition.* Rank \#11901. MSC 43A05 (Measures on groups and semigroups, etc.). arXiv math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A left Haar measure on a locally compact Hausdorff group is a nonzero regular Borel measure, finite on compact sets and invariant under left translations. The group is unimodular if that measure is also invariant under right translations.

**Problem.** Inversion preserves left Haar measure exactly when the group is unimodular.

**How the definition helps.** Inversion turns a left Haar measure into a right one, which in a unimodular group is a left Haar measure and so a positive multiple c of the original (our own). Applying inversion twice gives c² = 1, so c = 1 (our own). Conversely, inversion invariance makes the left measure right invariant (our own).

**nLab:** [Haar integral](https://ncatlab.org/nlab/show/Haar+integral). It says: “The left and the right Haar measure may or may not coincide, groups for which they coincide are called unimodular.”

**Sources:** none listed.

### Tensor products multiply Fourier–Stieltjes coefficients

**Remember:** Inner products of simple tensors multiply, making pointwise products of unitary coefficients unitary again.

*True by definition.* Rank \#12005. MSC 43A30 (Fourier and Fourier-Stieltjes transforms on nonabelian groups and on semigroups, etc.), 43A65. arXiv math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Fourier–Stieltjes algebra of a locally compact group consists of all coefficients g ↦ ⟨π(g)u,v⟩ of strongly continuous unitary representations π. Here u and v are vectors in the Hilbert space of π.

**Problem.** The pointwise product of two Fourier–Stieltjes functions belongs to the Fourier–Stieltjes algebra of the same locally compact group.

**How the definition helps.** Inner products of simple tensors multiply: ⟨(π⊗ρ)(g)(u⊗u′), v⊗v′⟩ = ⟨π(g)u,v⟩⟨ρ(g)u′,v′⟩. So the product of two coefficients is one coefficient of the tensor product representation π⊗ρ. The only check is that π⊗ρ is again strongly continuous and unitary (our own).

**Wikipedia:** [Fourier algebra](https://en.wikipedia.org/wiki/Fourier_algebra). It says: “B(G) forms an algebra with pointwise addition and multiplication, as for any unitary representations π and ρ of G,”

**Sources:**

- [P. Eymard, L’algèbre de Fourier d’un groupe localement compact (1964)](https://doi.org/10.24033/bsmf.1607)

### Averaged squared Fourier modes isolate a measure's atomic mass

**Remember:** Convolving μ with its reflected conjugate turns Cesàro averages of \|μ̂(n)\|² into ∑\|μ({z})\|² (Wiener's lemma).

*True by definition.* Rank \#12422. MSC 43A10 (Measure algebras on groups, semigroups, etc.), 43A25. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a finite complex Borel measure μ on the circle 𝕋, its Fourier–Stieltjes coefficients are μ̂(n) = ∫\_𝕋 z<sup>−n</sup> dμ(z), and its reflected conjugate measure μ' satisfies μ'(B) = conj(μ(B⁻¹)).

**Problem.** The Cesàro limit of (1/(2N+1)) ∑<sub>\|n\|≤N</sub> \|μ̂(n)\|² equals ∑<sub>z ∈ 𝕋</sub> \|μ({z})\|², so μ is continuous (atomless) if and only if these averages tend to zero (Wiener's lemma).

**How the definition helps.** The convolution ν = μ ∗ μ' has Fourier coefficients \|μ̂(n)\|² and places mass ∑ \|μ({z})\|² at the identity 1 ∈ 𝕋 (our own). Averaging z<sup>−n</sup> over \|n\| ≤ N converges boundedly to the indicator of {1}, so dominated convergence integrates it against ν to extract ν({1}) = ∑ \|μ({z})\|² (our own).

**Wikipedia:** [Wiener's lemma](https://en.wikipedia.org/wiki/Wiener%27s_lemma). It says: “In mathematics, Wiener's lemma is a well-known identity which relates the asymptotic behaviour of the Fourier coefficients of a Borel measure on the circle to its discrete part.”

**Sources:**

- Norbert Wiener, The Fourier Integral and Certain of Its Applications (1933)

### Haar correction gives convolution adjoints

**Remember:** Setting f\*(x) = Δ(x⁻¹) conj(f(x⁻¹)) compensates for right Haar scaling so L¹(G) convolution adjoints match.

*Rules out counterexamples.* Rank \#12493. MSC 43A20 (L<sup>1-algebras</sup> on groups, semigroups, etc.), 43A05. arXiv math.FA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let G be a locally compact group with left Haar measure μ and modular function Δ, where μ(Ex) = Δ(x)μ(E). The adjoint of f ∈ L¹(G) is f\*(x) = Δ(x⁻¹) times the conjugate of f(x⁻¹). Equivalently, f\*μ is the conjugate of the measure fμ reflected through inversion x ↦ x⁻¹.

**Problem.** On a locally compact group, left convolution by f\* is the adjoint, on square-integrable functions, of left convolution by f.

**How the definition helps.** Each left translation is unitary on square-integrable functions, with adjoint translation by the inverse element (our own). Convolution by f integrates translations against fμ, so its adjoint integrates against the reflected conjugate measure, which is convolution by f\*. On the positive affine group, conjugating f(x⁻¹) alone misses the factor Δ.

**nLab:** [Haar integral](https://ncatlab.org/nlab/show/Haar+integral). It says: “The left and the right Haar measure may or may not coincide, groups for which they coincide are called unimodular.”

**Wikipedia:** [Group algebra of a locally compact group](https://en.wikipedia.org/wiki/Group_algebra_of_a_locally_compact_group). It says: “where Δ is the modular function on G. With this involution, it is a \*-algebra.”

**Sources:** none listed.

### Homomorphisms preserve measure convolution

**Remember:** Defining μ∗ν as the pushforward of μ×ν under multiplication makes continuous homomorphisms preserve convolution.

*True by definition. Confidence: medium.* Rank \#12959. MSC 43A10 (Measure algebras on groups, semigroups, etc.). arXiv math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The convolution μ∗ν of two finite positive regular Borel measures on a locally compact group is the image of μ×ν under multiplication (x,y) ↦ xy. Concretely, ∫ f d(μ∗ν) = ∫∫ f(xy) dμ(x) dν(y) for each continuous compactly supported f.

**Problem.** A continuous homomorphism of locally compact groups sends a convolution to the convolution of the image measures.

**How the definition helps.** Both sides are images of μ×ν, because applying the homomorphism φ after multiplying equals multiplying after applying φ to each factor (our own). Images of images compose, so φ sends μ∗ν to φ(μ)∗φ(ν).

**Paper or page:** [Homomorphisms of L¹ algebras and Fourier algebras](https://arxiv.org/abs/2302.09573v1). It says: “a homomorphism φ : L¹(F) → M(G) of the form f ↦ θ∗(f)”

**Sources:** none listed.

### Integrable convolution identities require discreteness

**Remember:** A convolution unit must mimic the point mass at e, which has an L¹(G) density if and only if G is discrete.

*Rules out counterexamples.* Rank \#12997. MSC 43A20 (L<sup>1-algebras</sup> on groups, semigroups, etc.), 43A10. arXiv math.FA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The group algebra L¹(G) of a locally compact group G consists of the functions integrable against left Haar measure. Its product is convolution, (f∗g)(x) = ∫ f(y)g(y⁻¹x) dy.

**Problem.** The group algebra of a locally compact group has an identity exactly when the group is discrete.

**How the definition helps.** A convolution identity must act like the point mass at the identity element, which has a density only when that point has positive Haar measure (our own). On a discrete group, the indicator of the identity divided by its measure is the identity (our own). Conversely, an identity e equals the L¹ limit of e∗u = u over normalized indicators u of shrinking identity neighbourhoods (our own). These u tend weakly to the point mass, so eμ is that point mass, which is impossible when single points have Haar measure zero (our own).

**Wikipedia:** [Group algebra of a locally compact group](https://en.wikipedia.org/wiki/Group_algebra_of_a_locally_compact_group). It says: “A group algebra has an identity, as opposed to just an approximate identity, if and only if the topology on the group is the discrete topology.”

**Sources:** none listed.

### Compactness gives the Fourier algebra a multiplicative identity

**Remember:** Matrix coefficients ⟨λ(g)u, v⟩ vanish at infinity, so the constant 1 lies in A(G) if and only if G is compact.

*Rules out counterexamples.* Rank \#13044. MSC 43A30 (Fourier and Fourier-Stieltjes transforms on nonabelian groups and on semigroups, etc.). arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Fourier algebra of a locally compact group consists of the coefficients g ↦ ⟨λ(g)u,v⟩ of square-integrable functions u and v. Here λ(g) is left translation by g, and the product is pointwise multiplication.

**Problem.** The Fourier algebra of a locally compact group has a multiplicative identity exactly when the group is compact.

**How the definition helps.** Any identity must equal one everywhere, because at each g the coefficient with v = λ(g)u, for a unit vector u, equals one there (our own). On a compact group with Haar probability, the constant vector 1 gives ⟨λ(g)1,1⟩ = 1. Approximating u and v by compactly supported functions shows that coefficients vanish at infinity, so one is absent on a noncompact group.

**Wikipedia:** [Fourier algebra](https://en.wikipedia.org/wiki/Fourier_algebra). It says: “We define the Fourier algebra A(G) to be the closed subalgebra spanned by the matrix coefficients of the left regular representation of G on L²(G).”

**Sources:**

- [Pierre Eymard, L’algèbre de Fourier d’un groupe localement compact (1964)](https://doi.org/10.24033/bsmf.1607)

### Hilbert coefficients have weakly compact translate orbits

**Remember:** Translating ⟨π(g)u, v⟩ stays in a weakly compact Hilbert ball, making B(G) weakly almost periodic.

*True by definition.* Rank \#13367. MSC 43A60 (Almost periodic functions on groups and semigroups and their generalizations (recurrent functions, distal functions, etc.); almost automorphic functions), 43A30. arXiv math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A bounded continuous function on a group is weakly almost periodic if its translates lie in a weakly compact set of bounded continuous functions. Weakly refers to the topology tested by every bounded linear functional on that space. A Fourier–Stieltjes function is a coefficient g ↦ ⟨π(g)u,v⟩ of a continuous unitary representation π.

**Problem.** Every Fourier–Stieltjes function is weakly almost periodic.

**How the definition helps.** Translating a coefficient g ↦ ⟨π(g)u,v⟩ only moves u or v inside a fixed Hilbert ball. A closed Hilbert ball is weakly compact, and the map from a vector to its coefficient is bounded and linear (our own). So this map carries the ball onto a weakly compact set, which contains all the translates.

**Wikipedia:** [Almost periodic function](https://en.wikipedia.org/wiki/Almost_periodic_function). It says: “A function on a locally compact group is called weakly almost periodic if its orbit is weakly relatively compact in L∞.”

**Paper or page:** [Power boundedness in Fourier and Fourier-Stieltjes algebra of an ultraspherical hypergroup](https://arxiv.org/abs/2309.11074). It says: “Let H be a locally compact hypergroup with a Haar measure. Then B(H) ⊂ wap(H).”

**Sources:**

- [Pierre Eymard, L’algèbre de Fourier d’un groupe localement compact (1964)](https://doi.org/10.24033/bsmf.1607)

### Inverse limits force profinite characters to have finite order

**Remember:** Open normal kernels form a basis at e in a profinite group, forcing every continuous character to factor finitely.

*True by definition. Confidence: medium.* Rank \#13415. MSC 43A40 (Character groups and dual objects), 20E18. arXiv math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A profinite group is an inverse limit of finite discrete groups. The kernels of the maps to these finite groups are open normal subgroups and form a neighbourhood basis of the identity. A character is a continuous homomorphism to the circle ℝ/ℤ.

**Problem.** Every character of a profinite group factors through a finite quotient and has finite order under pointwise addition. Thus the character group of an abelian profinite group is a torsion group, meaning every element has finite order.

**How the definition helps.** By continuity some open normal subgroup N maps into the arc (−¼,¼), and that arc contains no nontrivial subgroup, so the character kills N. It therefore factors through the finite group G/N, whose order annihilates it.

**nLab:** [Pontryagin duality for torsion abelian groups](https://ncatlab.org/nlab/show/Pontryagin+duality+for+torsion+abelian+groups). It says: “Notice that for G a profinite group then hom(G,ℝ/ℤ) ≃ hom(G,ℚ/ℤ)”

**Sources:** none listed.

### The adele ring turns L-function symmetry into Poisson summation

**Remember:** The restricted-product adele ring 𝔸<sub>K</sub> is locally compact and self-dual with K discrete cocompact (Tate's thesis).

*True by definition.* Rank \#5232. MSC 43A70 (Analysis on specific locally compact and other abelian groups), 43A25. arXiv math.NT, math.FA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** For a global field K, the adele ring 𝔸<sub>K</sub> is the restricted direct product of all completions K<sub>v</sub> with respect to the valuation rings 𝒪<sub>v</sub> at non-Archimedean places v, meaning all but finitely many coordinates lie in 𝒪<sub>v</sub>.

**Problem.** As an additive locally compact abelian group, 𝔸<sub>K</sub> is self-dual with K embedded as a discrete cocompact subgroup, so adelic Poisson summation yields the analytic continuation and functional equation of all Hecke L-functions (Tate's thesis).

**How the definition helps.** Restricting almost all coordinates to compact open 𝒪<sub>v</sub> keeps 𝔸<sub>K</sub> locally compact (unlike the full product), while combining all places balances valuations so K becomes discrete with compact quotient 𝔸<sub>K</sub>/K (our own). Integrating against a Hecke character then converts Poisson summation on 𝔸<sub>K</sub> directly into the global functional equation (our own).

**Wikipedia:** [Adele ring](https://en.wikipedia.org/wiki/Adele_ring), [Tate's thesis](https://en.wikipedia.org/wiki/Tate%27s_thesis). It says: “The restricted product topology makes 𝔸<sub>K</sub> a locally compact topological ring. The field K embeds diagonally in 𝔸<sub>K</sub> as a discrete subring, and the quotient 𝔸<sub>K</sub>/K is compact. As an additive locally compact abelian group, the adele ring is self-dual, making it a natural setting for Fourier analysis on global fields.”

**Sources:**

- John Tate, Fourier analysis in number fields and Hecke's zeta-functions (PhD thesis, 1950; published 1967)

### Stratified Lie gradings give Carnot groups intrinsic dilations for sub-Laplacians

**Remember:** Grading a nilpotent Lie algebra by bracket depth gives automorphic dilations δ\_λ scaling the sub-Laplacian by λ².

*Makes the theorem clean to state or prove.* Rank \#8881. MSC 43A80 (Analysis on other specific Lie groups), 22E25, 53C17. arXiv math.CA, math.DG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Carnot (stratified) group of step k is a connected, simply connected nilpotent Lie group whose Lie algebra splits as 𝔤 = V<sub>1</sub> ⊕ ⋯ ⊕ V<sub>k</sub> with \[V<sub>1</sub>, V<sub>j</sub>\] = V<sub>j+1</sub> and \[V<sub>1</sub>, V<sub>k</sub>\] = 0; scaling V<sub>j</sub> by λ<sup>j</sup> exponentiates to intrinsic group-automorphism dilations δ\_λ : G → G.

**Problem.** Carnot–Carathéodory metrics, homogeneous norms, and horizontal sub-Laplacians on Carnot groups (starting with the Heisenberg group) are homogeneous under δ\_λ, enabling scale-invariant singular-integral and fundamental-solution theory.

**How the definition helps.** Because the grading derivation multiplies each bracket layer V<sub>j</sub> by j, the linear maps λ<sup>j</sup> on V<sub>j</sub> preserve the Lie bracket and push forward via exp to genuine group automorphisms δ\_λ that scale horizontal vector fields by λ and the sub-Laplacian by λ² (our own). Proving hypoellipticity of the sub-Laplacian and sharp Folland–Stein Sobolev estimates requires nonabelian convolution and subelliptic regularity theory (our own).

**Wikipedia:** [Carnot group](https://en.wikipedia.org/wiki/Carnot_group). It says: “A Carnot (or stratified) group of step k is a connected, simply connected, finite-dimensional Lie group whose Lie algebra 𝔤 admits a step-k stratification. ... The reason is that G has an intrinsic dilation operation δλ:G→G ... The real Heisenberg group is a Carnot group which can be viewed as a flat model in Sub-Riemannian geometry as Euclidean space in Riemannian geometry.”

**Sources:**

- G. B. Folland and E. M. Stein, Hardy Spaces on Homogeneous Groups (1982)
- A. Bonfiglioli, E. Lanconelli, and F. Uguzzoni, Stratified Lie Groups and Potential Theory for their Sub-Laplacians (2007)

### Weyl-invariant exponential type characterizes spherical transforms on G/K

**Remember:** Weyl-invariant entire functions of type R let c-function contour shifts force compact ball support on G/K.

*Makes the theorem clean to state or prove.* Rank \#9745. MSC 43A85 (Harmonic analysis on homogeneous spaces), 43A90, 22E46. arXiv math.RT, math.FA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** On a Riemannian symmetric space G/K of noncompact type with Iwasawa subgroup A and Weyl group W, the spherical Paley–Wiener space PW<sub>R</sub>(𝔞\*)<sup>W</sup> consists of W-invariant entire functions on 𝔞\*\_ℂ that are rapidly decreasing along 𝔞\* and grow at most like exp(R \|Im λ\|).

**Problem.** The spherical Fourier transform maps smooth compactly supported K-biinvariant functions supported in the ball of radius R bijectively onto PW<sub>R</sub>(𝔞\*)<sup>W</sup> (the Gangolli–Helgason spherical Paley–Wiener theorem).

**How the definition helps.** Weyl invariance lets the spherical inversion integrand be rewritten with a single Harish-Chandra asymptotic term whose meromorphic continuation admits contour shifts to 𝔞\* + iμt; the exponential-type bound exp(R \|Im λ\|) then forces the shifted integral to vanish for geodesic distance &gt; R as t → ∞. Proving the meromorphic regularity of Harish-Chandra's c-function and the Gangolli–Rosenberg inversion estimates supplies the hard analysis.

**Wikipedia:** [Plancherel theorem for spherical functions](https://en.wikipedia.org/wiki/Plancherel_theorem_for_spherical_functions). It says: “The Paley-Wiener theorem generalizes the classical Paley-Wiener theorem by characterizing the spherical transforms of smooth K-bivariant functions of compact support on G. It is a necessary and sufficient condition that the spherical transform be W-invariant and that there is an R &gt; 0 such that for each N there is an estimate ... because the integrand defining the inverse transform extends to a meromorphic function on the complexification of 𝔞∗; the integral can be shifted to 𝔞∗+iμt for μ in 𝔞+∗ and t &gt; 0.”

**Sources:**

- R. Gangolli, On the Plancherel formula and the Paley–Wiener theorem for spherical functions on semisimple Lie groups, Ann. of Math. 93 (1971), 150–165
- S. Helgason, Groups and Geometric Analysis (1984)

### Covariant projection measures classify all induced unitary representations

**Remember:** Pairing a unitary action with a covariant projection measure on G/H classifies induced actions bijectively.

*True by definition.* Rank \#10822. MSC 43A65 (Representations of groups, semigroups, etc. (aspects of abstract harmonic analysis)), 43A85. arXiv math.RT, math.FA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A system of imprimitivity for a locally compact group G based on a G-space X is a pair (U, P) of a strongly continuous unitary representation U of G and a projection-valued Borel measure P on X satisfying U(g) P(E) U(g)⁻¹ = P(g·E).

**Problem.** For a transitive space X = G/H, unitary equivalence classes of systems of imprimitivity (U, P) correspond bijectively to unitary equivalence classes of representations of H via U ≅ Ind<sub>H</sub><sup>G</sup> σ (Mackey's imprimitivity theorem).

**How the definition helps.** Augmenting U with the multiplication-operator projections P(E) on L² sections over G/H records exactly how the representation localizes over cosets (our own). This extra covariance data removes ambiguity in recognizing induced actions and subsumes Stone–von Neumann as the special case G = ℝ<sup>n</sup> ⋉ ℝ<sup>n</sup> (our own).

**Wikipedia:** [System of imprimitivity](https://en.wikipedia.org/wiki/System_of_imprimitivity). It says: “Theorem. Suppose G acts on X transitively with quasi-invariant measure μ. There is a bijection from unitary equivalence classes of systems of imprimitivity of (G, X) and unitary equivalence classes of representation of G<sub>x</sub>.”

**Sources:**

- George W. Mackey, Imprimitivity for representations of locally compact groups I, Proc. Natl. Acad. Sci. 35 (1949)

### Hypergroup convolution extends group harmonic analysis to double-coset spaces

**Remember:** Replacing point products by probability convolutions δ<sub>x</sub> ∗ δ<sub>y</sub> lets double cosets K∖G/K carry harmonic analysis.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10965. MSC 43A62 (Harmonic analysis on hypergroups), 43A90, 43A10. arXiv math.FA, math.CA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A locally compact (Dunkl–Jewett–Spector) hypergroup equips a locally compact Hausdorff space H with an associative, continuous convolution of probability measures (x, y) ↦ δ<sub>x</sub> ∗ δ<sub>y</sub>, an identity element, and an involution, relaxing single-valued group multiplication to multi-valued probability averages.

**Problem.** Double-coset spaces K∖G/K of compact subgroups (including Gelfand pairs) and spaces of conjugacy classes carry a convolution measure algebra M(H), a Haar measure when commutative, and a Plancherel/Fourier theory even though they are not groups.

**How the definition helps.** By encoding the non-unique product of two double cosets KxK and KyK as the Haar-averaged probability measure ∫<sub>K</sub> δ<sub>KxkyK</sub> dk, associativity and involution survive at the measure level and produce a Banach \*-algebra M(H) directly (our own). Establishing existence of Haar measure on general noncommutative hypergroups and determining when the dual of a commutative hypergroup is again a hypergroup are where the hard work lives (our own).

**Wikipedia:** [Gelfand pair](https://en.wikipedia.org/wiki/Gelfand_pair), [Hyperstructure](https://en.wikipedia.org/wiki/Hyperstructure). It says: “When G is a finite group, the simplest definition is, roughly speaking, that the (K, K)-double cosets in G commute. More precisely, the Hecke algebra, the algebra of functions on G that are invariant under translation on either side by K, should be commutative for the convolution on G.”

**Sources:**

- W. R. Bloom and H. Heyer, Harmonic Analysis of Probability Measures on Hypergroups (1995)
- R. I. Jewett, Spaces with an abstract convolution of measures, Adv. Math. 18 (1975), 1–101

### Positive cones in linearly ordered duals generalize Hardy spaces beyond the circle

**Remember:** A translation-invariant positive cone Γ\_+ ⊂ Ĝ defines analytic Hardy spaces Hᵖ(G) beyond the circle.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11409. MSC 43A17 (Analysis on ordered groups, H<sup>p-theory</sup>), 43A40, 06F20. arXiv math.FA, math.CA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A linearly ordered abelian group Γ is specified by a positive cone Γ\_+ with 0 ∈ Γ\_+, Γ\_+ + Γ\_+ ⊆ Γ\_+, Γ\_+ ∩ (−Γ\_+) = {0}, and Γ\_+ ∪ (−Γ\_+) = Γ; for a compact abelian group G with dual Ĝ = Γ, the generalized Hardy space Hᵖ(G) consists of f ∈ Lᵖ(G) whose Fourier coefficients vanish off Γ\_+.

**Problem.** On any compact abelian group with linearly ordered dual, H<sup>∞</sup>(G) is a Banach algebra and both Szegő's log-integral infimum formula and the F. and M. Riesz absolute-continuity theorem extend verbatim (Helson–Lowdenslager theorem).

**How the definition helps.** Additive closure Γ\_+ + Γ\_+ ⊆ Γ\_+ guarantees that products of analytic trigonometric polynomials stay supported in Γ\_+, while totality splits Ĝ cleanly into negative, zero, and positive modes without needing complex disk geometry (our own). Proving the Helson–Lowdenslager extension of Szegő's theorem and the F. and M. Riesz theorem uses Hilbert-space projection onto H²(G, dμ) and Bochner's theorem (our own).

**Wikipedia:** [Partially ordered group](https://en.wikipedia.org/wiki/Partially_ordered_group). It says: “A partially ordered group is a group (G, +) equipped with a partial order "≤" that is translation-invariant ... The set of elements 0 ≤ x is often denoted with G+, and is called the positive cone of G. ... If the order on the group is a linear order, then it is said to be a linearly ordered group.”

**Sources:**

- H. Helson and D. Lowdenslager, Prediction theory and Fourier series in several variables, Acta Math. 99 (1958), 165–202
- W. Rudin, Fourier Analysis on Groups (1962), Ch. 8

### Spherical asymptotics give the Plancherel density via Harish-Chandra's c-function

**Remember:** The leading asymptotic coefficient c(λ) of zonal spherical functions gives the Plancherel density \|c(λ)\|⁻² dλ.

*True by definition.* Rank \#11498. MSC 43A90 (Harmonic analysis and spherical functions), 43A80. arXiv math.RT, math.FA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For a real semisimple Lie group G with maximal compact subgroup K and Iwasawa decomposition G = KAN, Harish-Chandra's c-function c(λ) is the leading asymptotic coefficient of the zonal spherical function φ\_λ(a) as a goes to infinity in the positive Weyl chamber.

**Problem.** The spherical Fourier transform maps L²(K∖G/K) unitarily onto Weyl-invariant L² functions on ia\* with Plancherel measure proportional to \|c(λ)\|⁻² dλ (Harish-Chandra's spherical Plancherel theorem).

**How the definition helps.** Just as scattering amplitudes determine spectral density in 1D Sturm–Liouville theory, the asymptotic wave coefficient c(λ) captures the exact normalization of the continuous spherical spectrum on the symmetric space G/K (our own). The Gindikin–Karpelevich product formula reduces computing c(λ) to rank-one roots (our own).

**Wikipedia:** [Harish-Chandra's c-function](https://en.wikipedia.org/wiki/Harish-Chandra%27s_c-function), [Plancherel theorem for spherical functions](https://en.wikipedia.org/wiki/Plancherel_theorem_for_spherical_functions). It says: “In mathematics, Harish-Chandra's c-function is a function related to the intertwining operator between two principal series representations, that appears in the Plancherel measure for semisimple Lie groups. Harish-Chandra (1958a, 1958b) introduced a special case of it defined in terms of the asymptotic behavior of a zonal spherical function of a Lie group.”

**Sources:**

- Harish-Chandra, Spherical functions on a semisimple Lie group I–II, Amer. J. Math. 80 (1958)
- Sigurdur Helgason, Groups and Geometric Analysis (1984)

### Proper conditionally negative definite functions give strong nonrigidity

**Remember:** A proper conditionally negative definite Ψ: G → ℝ\_+ defines the Haagerup property, negating Kazhdan's property (T).

*True by definition.* Rank \#12331. MSC 43A65 (Representations of groups, semigroups, etc. (aspects of abstract harmonic analysis)), 43A35. arXiv math.GR, math.OA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A second-countable locally compact group G has the Haagerup property (a-T-menability) if it admits a proper continuous conditionally negative definite function Ψ: G → \[0, ∞) (equivalently, a proper isometric affine action on a Hilbert space).

**Problem.** Every amenable group and every free group has the Haagerup property, any noncompact Haagerup group fails Kazhdan's property (T), and Haagerup groups embed uniformly into Hilbert space and satisfy the Baum–Connes conjecture.

**How the definition helps.** By Schoenberg's theorem, e<sup>−tΨ</sup> is a net of C<sub>0</sub> positive definite functions converging uniformly on compact sets to 1 as t → 0 (our own). Their GNS representations weakly contain 1<sub>G</sub> without having nonzero invariant vectors when G is noncompact, contradicting property (T) directly (our own).

**Wikipedia:** [Haagerup property](https://en.wikipedia.org/wiki/Haagerup_property). It says: “In mathematics, the Haagerup property, named after Uffe Haagerup and also known as Gromov's a-T-menability, is a property of groups that is a strong negation of Kazhdan's property (T). ... There is a proper continuous conditionally negative definite function Ψ: G → ℝ\_+.”

**Sources:**

- Uffe Haagerup, An example of a non nuclear C\*-algebra, which has the metric approximation property, Invent. Math. 50 (1979)
- Pierre-Alain Cherix et al., Groups with the Haagerup Property (2001)

### Negative definite kernels generate infinitely divisible positive kernels

**Remember:** Negative semidefiniteness on zero-sum vectors makes e<sup>−tψ</sup> positive definite for all t &gt; 0 (Schoenberg).

*True by definition.* Rank \#12811. MSC 43A35 (Positive definite functions on groups, semigroups, etc.). arXiv math.FA, math.PR. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A symmetric function ψ: X × X → ℝ (or ψ(g⁻¹h) on a group) is conditionally negative definite if ∑<sub>i,j</sub> c<sub>i</sub> c<sub>j</sub> ψ(x<sub>i</sub>, x<sub>j</sub>) ≤ 0 whenever ∑<sub>i</sub> c<sub>i</sub> = 0.

**Problem.** A symmetric kernel ψ is conditionally negative definite if and only if exp(−t ψ) is positive definite for every t &gt; 0 (Schoenberg's theorem), linking Euclidean metric embeddings and Lévy convolution semigroups.

**How the definition helps.** Restricting to ∑ c<sub>i</sub> = 0 kills constant shifts, so ψ(x, y) = ‖f(x) − f(y)‖² becomes conditionally negative definite directly from expanding the norm (our own). Conversely, differentiating (1 − e<sup>−tψ</sup>)/t at t = 0 recovers conditional negative definiteness, while the Schur product theorem builds e<sup>−tψ</sup> as a limit of positive definite powers (our own).

**Wikipedia:** [Positive-definite kernel](https://en.wikipedia.org/wiki/Positive-definite_kernel). It says: “One link between distances and p.d. kernels is given by a particular kind of kernel, called a negative definite kernel. ... On the other hand, n.d. kernels can be identified with a subfamily of p.d. kernels known as infinitely divisible kernels.”

**Sources:**

- Isaac J. Schoenberg, Metric spaces and positive definite functions, Trans. Amer. Math. Soc. 44 (1938)

### Discreteness is necessary and sufficient for abelian spectral synthesis

**Remember:** Every closed set in an LCA group G admits spectral synthesis in A(G) if and only if G is discrete (Malliavin).

*Rules out counterexamples.* Rank \#13198. MSC 43A45 (Spectral synthesis on groups, semigroups, etc.). arXiv math.FA. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For a locally compact abelian group G, A(G) is the algebra of Fourier transforms of integrable functions on the dual group, with their L¹ norm. A closed set E admits spectral synthesis if each function in A(G) vanishing on E is a norm limit of approximants in A(G). Each approximant must have compact support disjoint from E.

**Problem.** Every subset of a discrete abelian group admits spectral synthesis. Some closed subsets of the circle do not.

**How the definition helps.** On a discrete group compact support means finite support, and multiplying f by a finitely supported function in A(G) keeps every zero of f (our own). Leptin's theorem gives such multipliers whose products with f converge to f in norm (our own). The cited equivalence also gives a closed set on the circle where synthesis fails.

**Paper or page:** [Spectral synthesis in multidimensional Fourier algebras](https://arxiv.org/abs/2501.04349). It says: “Let G be a locally compact abelian group. Then every closed subset of Gⁿ is a set of spectral synthesis for Aⁿ(G) if and only if G is discrete.”

**Sources:**

- [Paul Malliavin, Impossibilité de la synthèse spectrale sur les groupes abéliens non compacts (1959)](https://doi.org/10.1007/bf02684707)

### Time-frequency L<sup>p,q</sup> norms make modulation spaces window-independent

**Remember:** Mixed L<sup>p,q</sup> norms of the short-time Fourier transform give window-independent modulation spaces and S<sub>0</sub>.

*True by definition.* Rank \#13272. MSC 43A15 (L<sup>p-spaces</sup> and other function spaces on groups, semigroups, etc.), 43A32. arXiv math.FA, math.CA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For a nonzero Schwartz window g ∈ 𝒮(ℝ<sup>d</sup>), the short-time Fourier transform is V<sub>g</sub> f(x, ω) = ∫ f(t) conj(g(t−x)) e<sup>−2πit·ω</sup> dt. The modulation space M<sup>p,q</sup>(ℝ<sup>d</sup>) consists of tempered distributions with finite mixed norm ‖V<sub>g</sub> f‖\_{L<sup>p,q</sup>(ℝ<sup>2d</sup>)}, with M<sup>1,1</sup> being Feichtinger's algebra S<sub>0</sub>.

**Problem.** Different Schwartz windows g define the same Banach space M<sup>p,q</sup>(ℝ<sup>d</sup>) with equivalent norms, and Feichtinger's algebra S<sub>0</sub> = M<sup>1,1</sup> is invariant under Fourier transforms, translations, and modulations.

**How the definition helps.** Changing from window g to h writes V<sub>h</sub> f as a twisted phase-space convolution of V<sub>g</sub> f with the Schwartz kernel V<sub>h</sub> g (our own). Young's convolution inequality on ℝ<sup>2d</sup> then bounds ‖V<sub>h</sub> f‖\_{L<sup>p,q</sup>} by ‖V<sub>h</sub> g‖<sub>1</sub> ‖V<sub>g</sub> f‖\_{L<sup>p,q</sup>}, proving window independence in one step (our own).

**Wikipedia:** [Modulation space](https://en.wikipedia.org/wiki/Modulation_space). It says: “Modulation spaces are a family of Banach spaces defined by the behavior of the short-time Fourier transform with respect to a test function from the Schwartz space. ... The space M<sub>m</sub><sup>p,q</sup>(ℝ<sup>d</sup>) is the same, independent of the test function g ∈ 𝒮(ℝ<sup>d</sup>) chosen.”

**Sources:**

- Hans G. Feichtinger, On a new Segal algebra, Monatsh. Math. 92 (1981)
- Karlheinz Gröchenig, Foundations of Time-Frequency Analysis (2001)

### Vanishing Fourier modes isolate measures obstructing uniqueness sets

**Remember:** A closed set E supporting a nonzero Rajchman measure (μ̂ → 0) immediately fails to be a set of uniqueness.

*True by definition.* Rank \#13338. MSC 43A46 (Special sets (thin sets, Kronecker sets, Helson sets, Ditkin sets, Sidon sets, etc.)), 43A10. arXiv math.CA, math.FA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A subset E ⊂ 𝕋 is a set of uniqueness if every trigonometric series ∑ c<sub>n</sub> e<sup>inθ</sup> converging to 0 outside E has all c<sub>n</sub> = 0. A Rajchman measure is a regular Borel measure μ on 𝕋 whose Fourier–Stieltjes coefficients satisfy μ̂(n) → 0 as \|n\| → ∞.

**Problem.** No set of uniqueness can support a nonzero Rajchman measure, whereas Menshov constructed null Cantor-like sets carrying singular Rajchman measures that therefore fail uniqueness.

**How the definition helps.** By Riemann's localization principle, the Fourier–Stieltjes series ∑ μ̂(n) e<sup>inθ</sup> of a measure μ with μ̂(n) → 0 converges to 0 on every open interval disjoint from supp(μ) (our own). Thus any nonzero Rajchman measure supported on closed E explicitly exhibits a nontrivial series vanishing off E (our own).

**Wikipedia:** [Set of uniqueness](https://en.wikipedia.org/wiki/Set_of_uniqueness), [Rajchman measure](https://en.wikipedia.org/wiki/Rajchman_measure). It says: “A subset E of the circle is called a set of uniqueness, or a U-set, if any trigonometric expansion which converges to zero for t ∉ E is identically zero. ... a Rajchman measure, studied by Rajchman (1928), is a regular Borel measure on a locally compact group such as the circle, whose Fourier transform vanishes at infinity.”

**Sources:**

- Alexander S. Kechris and Alain Louveau, Descriptive Set Theory and the Structure of Sets of Uniqueness (1987)

### Fixed-point amenability collapses every Furstenberg boundary to a point

**Remember:** Fixing a probability measure on a G-boundary forces a point mass with dense orbit, collapsing it to one point.

*True by definition. Confidence: medium.* Rank \#13465. MSC 43A07 (Means on groups, semigroups, etc.; amenable groups), 37B05. arXiv math.GR, math.DS. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A group G is amenable if every continuous affine action of G on a nonempty compact convex subset of a locally convex space has a fixed point. A G-boundary, in Furstenberg's sense, is a compact Hausdorff G-space X in which every orbit is dense and the closure of the orbit of every probability measure on X contains a point mass.

**Problem.** Every boundary of an amenable group is a single point. So a group with a boundary of more than one point, such as the free group F<sub>2</sub> acting on the space of ends of its Cayley tree, is not amenable.

**How the definition helps.** The probability measures on X form a compact convex set on which G acts affinely and continuously, so G fixes some measure ν. The orbit of ν is ν alone, and its closure must contain a point mass, so ν is the point mass at a fixed point x, and the orbit of x is dense only if X = {x} (our own). The work went into the equivalence of the fixed-point definition with invariant means. The converse, that a group whose boundaries are all points is amenable, also holds and is harder (Glasner).

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group), [Furstenberg boundary](https://en.wikipedia.org/wiki/Furstenberg_boundary). It says: “Any action of the group by continuous affine transformations on a compact convex subset of a (separable) locally convex topological vector space has a fixed point.”

**Sources:**

- [S. Glasner, Proximal Flows, Lecture Notes in Mathematics 517, Springer, 1976](https://doi.org/10.1007/BFb0080139)

### Nonnegative power series yield positive definite spherical kernels

**Remember:** Each ⟨x, y⟩<sup>n</sup> is a tensor-power Gram matrix, so nonnegative series ∑ a<sub>n</sub> t<sup>n</sup> are positive definite on all spheres.

*True by definition.* Rank \#13486. MSC 43A35 (Positive definite functions on groups, semigroups, etc.), 43A90. arXiv math.CA. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A continuous F on \[−1,1\] is positive definite on a real unit sphere if each matrix \[F(⟨xᵢ,xⱼ⟩)\] is positive semidefinite, for points x₁,…,xₙ on the sphere.

**Problem.** If F(t) = ∑ aₙtⁿ with all aₙ ≥ 0 and ∑ aₙ finite, then F is positive definite on every real unit sphere.

**How the definition helps.** Each power ⟨x,y⟩ⁿ is the inner product of the tensor powers x⊗ⁿ and y⊗ⁿ, so each matrix \[⟨xᵢ,xⱼ⟩ⁿ\] is a Gram matrix, hence positive semidefinite (our own). Nonnegative combinations and uniform limits keep this property, and a finite coefficient sum makes the series converge uniformly on \[−1,1\] (our own). Schoenberg proved the converse: positive definiteness on spheres of every dimension forces such a series.

**Paper or page:** [Positive definite singular kernels on two-point homogeneous spaces](https://arxiv.org/abs/2410.22104). It says: “A function f:\[−1,1\] → ℝ is positive definite on all spheres”

**Sources:**

- [Isaac J. Schoenberg, Positive definite functions on spheres (1942)](https://doi.org/10.1215/s0012-7094-42-00908-6)

### Test-kernel vanishing makes Beurling spectra survive weak-star limits

**Remember:** Defining sp(ψ) ⊆ A by ψ ∗ k = 0 for L¹ kernels supported off A makes spectral containment weak-star closed.

*True by definition.* Rank \#13520. MSC 43A45 (Spectral synthesis on groups, semigroups, etc.), 43A25. arXiv math.FA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A bounded measurable ψ on a locally compact abelian group has spectrum in a closed set A if every suitable kernel kills it. Suitable means integrable, with Fourier transform of compact support disjoint from A, and killing means ψ∗k = 0.

**Problem.** If every function in a net has spectrum inside the same closed set, so does its weak-star limit. This limit is taken by testing integrals against integrable functions.

**How the definition helps.** Each value ψ∗k(x) integrates ψ against an integrable function, so a weak-star limit of functions passing the test also passes it (our own). The equivalence with the frequency-by-frequency definition of the spectrum uses local Fourier cutoffs.

**Paper or page:** [On almost convergence on locally compact abelian groups](https://arxiv.org/abs/2301.01672). It says: “If w\*-limₐ ψₐ = ψ, namely, {ψₐ} converge to ψ in the weak\* sense, then we have sp(ψ) ⊆ A.”

**Sources:**

- [Ryoichi Kunisada, On almost convergence on locally compact abelian groups](https://arxiv.org/abs/2301.01672)
