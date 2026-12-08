### Power associativity gives exponent laws

**Remember:** An algebra is power-associative if each single element generates an associative subalgebra, making all bracketings of xⁿ equal.

*Rules out counterexamples.* MSC 17A05 (Power-associative rings). arXiv math.RA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An algebra, not assumed associative, is power-associative if each single element generates an associative subalgebra. So every way to bracket a product of n copies of x gives the same element, written xⁿ.

**Problem.** In a power-associative algebra, xᵐxⁿ = xᵐ⁺ⁿ for all positive integers m and n.

**How the definition helps.** All powers of x lie in an associative subalgebra, where regrouping gives xᵐxⁿ = xᵐ⁺ⁿ (our own). The third-power test alone fails in the commutative algebra with basis e,f,g, ee = f, ff = g and all other basis products zero. Commutativity gives (xx)x = x(xx), but (ee)(ee) = g while e(e(ee)) = 0 (our own).

**nLab:** [power-associative algebra](https://ncatlab.org/nlab/show/power-associative+algebra). It says: “it may be that all possible ways of parenthesizing the expression for xⁿ are equal.”

**Sources:** none listed.

### Alternating brackets exclude a characteristic two counterexample

**Remember:** A Lie bracket is a bilinear operation \[x,y\] that is alternating, meaning \[x,x\] = 0, and satisfies the Jacobi identity \[x,\[y,z\]\] + \[y,\[z,x\]\] + \[z,\[x,y\]\] = 0.

*Rules out counterexamples. Confidence: medium.* MSC 17B01 (Identities, free Lie (super)algebras), 17B50. arXiv math.RA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A Lie bracket on a vector space is a bilinear operation \[x,y\] that is alternating and satisfies the Jacobi identity. Alternating means \[x,x\] = 0 for every x. The Jacobi identity is \[x,\[y,z\]\] + \[y,\[z,x\]\] + \[z,\[x,y\]\] = 0.

**Problem.** Every Lie bracket is anticommutative, that is, \[x,y\] = −\[y,x\]. In characteristic two, anticommutativity and the Jacobi identity do not make a bilinear bracket a Lie bracket.

**How the definition helps.** Expanding \[x+y,x+y\] = 0 gives \[x,y\] = −\[y,x\] (our own). The converse fails in characteristic two: over the two-element field with basis e,f, set \[e,e\] = f and all other basis brackets zero. This bracket is symmetric, hence anticommutative, and all nested brackets vanish, so Jacobi holds, but \[e,e\] ≠ 0 (our own).

**Wikipedia:** [Lie algebra](https://en.wikipedia.org/wiki/Lie_algebra). It says: “If the field does not have characteristic 2, then anticommutativity implies the alternating property, since it implies \[x,x\]=−\[x,x\].”

**Paper or page:** [Lie Algebra is Anticommutative](https://proofwiki.org/wiki/Lie_Algebra_is_Anticommutative). It says: “Let L be a Lie algebra. Then L is anticommutative:”

**Sources:** none listed.

### Jacobi as a product rule gives the adjoint representation

**Remember:** A Lie bracket is bilinear, alternating, and satisfies the product rule \[x,\[a,b\]\] = \[\[x,a\],b\] + \[a,\[x,b\]\], making each adₓ = \[x,−\] a derivation.

*True by definition.* MSC 17B01 (Identities, free Lie (super)algebras), 17B10. arXiv math.RA, math.RT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Lie bracket is bilinear and alternating and obeys the product rule \[x,\[a,b\]\] = \[\[x,a\],b\] + \[a,\[x,b\]\], so each adₓ = \[x,−\] is a derivation.

**Problem.** The map x ↦ adₓ preserves brackets, using the commutator AB − BA as the bracket of operators.

**How the definition helps.** Move the last term left: \[x,\[a,b\]\] − \[a,\[x,b\]\] = \[\[x,a\],b\], which reads (adₓ adₐ − adₐ adₓ)(b) = ad\_\[x,a\](b) (our own). That is exactly the claim (our own). For an alternating bracket this product rule is equivalent to the cyclic Jacobi identity (our own).

**nLab:** [Jacobi identity](https://ncatlab.org/nlab/show/Jacobi+identity). It says: “If the bracket \[−,−\] is skew-symmetric the Jacobi identity for all triples is equivalent to the Leibniz identity that for all x,a,b, the linear map adₓ = \[x,−\] : 𝔤 → 𝔤 is a derivation”

**Wikipedia:** [Adjoint representation](https://en.wikipedia.org/wiki/Adjoint_representation). It says: “This last identity says that ad is a Lie algebra homomorphism; i.e., a linear mapping that takes brackets to brackets.”

**Sources:** none listed.

### Ruling out abelian ideals makes the adjoint representation faithful

**Remember:** A finite-dimensional Lie algebra 𝔤 is semisimple if it has no nonzero abelian ideal, meaning no nonzero subspace I with \[𝔤,I\] ⊆ I and \[I,I\] = 0.

*True by definition.* MSC 17B20 (Simple, semisimple, reductive (super)algebras), 17B05. arXiv math.RT, math.RA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite-dimensional Lie algebra 𝔤 is semisimple if it has no nonzero abelian ideal, that is, no nonzero subspace I with \[𝔤,I\] ⊆ I and \[I,I\] = 0.

**Problem.** For a semisimple Lie algebra 𝔤 in characteristic zero, the adjoint representation x ↦ \[x,−\] is injective.

**How the definition helps.** The kernel of x ↦ \[x,−\] is the centre, the elements that bracket to zero with everything. The centre is an abelian ideal, so semisimplicity forces it to be zero.

**Wikipedia:** [Semisimple Lie algebra](https://en.wikipedia.org/wiki/Semisimple_Lie_algebra). It says: “The center of a semisimple Lie algebra 𝔤 is trivial (since the center is an abelian ideal). In other words, the adjoint representation ad is injective.”

**Sources:** none listed.

### Killing squares gives Lie quotients

**Remember:** A left Leibniz algebra has a bilinear bracket with \[x,\[y,z\]\] = \[\[x,y\],z\] + \[y,\[x,z\]\], and its Lie quotient mods out the span of all squares \[x,x\].

*True by definition.* MSC 17A32 (Leibniz algebras). arXiv math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A left Leibniz algebra has a bilinear bracket for which each \[x,−\] obeys the product rule \[x,\[y,z\]\] = \[\[x,y\],z\] + \[y,\[x,z\]\]. Its Lie quotient divides out the span of all squares \[x,x\], so the bracket becomes alternating.

**Problem.** Every bracket-preserving linear map from a left Leibniz algebra to a Lie algebra factors uniquely through its Lie quotient.

**How the definition helps.** A map to a Lie algebra sends every square to zero, so it kills their span and factors uniquely through the quotient (our own). The span is an ideal: the rule gives \[\[x,x\],y\] = 0, and \[y,\[x,x\]\] = \[u,x\] + \[x,u\] with u = \[y,x\], a combination of squares. In the quotient the bracket alternates, so the product rule becomes Jacobi.

**nLab:** [Leibniz algebra](https://ncatlab.org/nlab/show/Leibniz+algebra). It says: “the maximal Lie algebra quotient”

**Sources:**

- [Jean-Louis Loday and Teimuraz Pirashvili. Universal enveloping algebras of Leibniz algebras and (co)homology (1993).](https://doi.org/10.1007/BF01445099)

### Anisotropic composition norms give division

**Remember:** An anisotropic unital composition algebra has a nondegenerate quadratic norm N(xy) = N(x)N(y) vanishing only at 0.

*Rules out counterexamples.* MSC 17A75 (Composition algebras). arXiv math.RA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A unital composition algebra over a field has an identity and a nondegenerate quadratic norm N with N(xy) = N(x)N(y). The norm is anisotropic if only zero has norm zero.

**Problem.** In a finite-dimensional composition algebra with anisotropic norm, multiplication by any nonzero element is invertible on both sides.

**How the definition helps.** If x and y are nonzero, then N(xy) = N(x)N(y) ≠ 0, so xy ≠ 0 (our own). Left and right multiplication by a nonzero element are therefore injective, hence invertible in finite dimension. Without anisotropy this fails: in 2×2 matrices with the determinant as norm, the diagonal matrices diag(1,0) and diag(0,1) multiply to zero (our own).

**nLab:** [composition algebra](https://ncatlab.org/nlab/show/composition+algebra). It says: “A fundamental dichotomy is whether or not the composition algebra has zero divisors, i.e., elements v such that N(v) = 0.”

**Sources:** none listed.

### Defining Cartan subalgebras as maximal toral makes the rank well defined

**Remember:** A Cartan subalgebra is nilpotent and equals its own normalizer.

*Rules out counterexamples.* MSC 17B05 (Structure theory for Lie algebras and superalgebras), 17B20. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Cartan subalgebra of a finite-dimensional Lie algebra is a nilpotent subalgebra C that equals its own normalizer, the set of x with \[x,C\] ⊆ C.

**Problem.** Over an algebraically closed field of characteristic 0, all Cartan subalgebras of a finite-dimensional Lie algebra are conjugate under automorphisms. So their common dimension, the rank, is an invariant.

**How the definition helps.** The Cartan conjugacy theorem applies to exactly these subalgebras over an algebraically closed field of characteristic zero, and conjugate subalgebras have equal dimension (our own). Maximal abelian subalgebras would not work. In sl₂ₙ(ℂ) for n ≥ 2, the matrices supported in the upper right n×n block commute and span dimension n², more than the rank 2n − 1 (our own).

**Wikipedia:** [Cartan subalgebra](https://en.wikipedia.org/wiki/Cartan_subalgebra). It says: “The dimension of a Cartan subalgebra is not in general the maximal dimension of an abelian subalgebra, even for complex simple Lie algebras.”

**Sources:** none listed.

### Invariant pairings identify the center

**Remember:** A metric Lie algebra carries a nondegenerate symmetric bilinear form B that is invariant, satisfying B(\[x,y\],z) = B(x,\[y,z\]).

*Rules out counterexamples. Confidence: medium.* MSC 17B05 (Structure theory for Lie algebras and superalgebras). arXiv math.RA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A metric Lie algebra is a Lie algebra with a nondegenerate symmetric bilinear form B that is invariant, meaning B(\[x,y\],z) = B(x,\[y,z\]).

**Problem.** In a finite-dimensional metric Lie algebra, the center is the orthogonal complement of the span of all brackets.

**How the definition helps.** Invariance gives B(z,\[x,y\]) = B(\[z,x\],y), so z is orthogonal to all brackets exactly when each \[z,x\] pairs to zero with everything (our own). Nondegeneracy turns this into \[z,x\] = 0 for every x (our own). Without invariance it fails for the real Heisenberg algebra with orthonormal basis x,y,z and \[x,y\] = z (our own). There the brackets span the z-axis, and the center is also the z-axis, not the perpendicular plane (our own).

**nLab:** [metric Lie algebra](https://ncatlab.org/nlab/show/metric+Lie+algebra). It says: “is symmetric and invariant under the adjoint action, hence is an invariant polynomial on 𝔤”

**Sources:** none listed.

### Fundamental weights make integral weights the integer combinations of a basis

**Remember:** Integral weights pair as integers with every coroot α∨ = 2α/(α,α), and fundamental weights are the dual basis to the simple coroots.

*True by definition.* MSC 17B10 (Representations of Lie algebras and Lie superalgebras, algebraic theory (weights)), 17B22. arXiv math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A weight λ is algebraically integral if its pairing (λ,α∨) with every coroot α∨ = 2α/(α,α) is an integer. The fundamental weights are the basis dual to the simple coroots, so the i-th coefficient of λ is (λ,αᵢ∨).

**Problem.** A weight is algebraically integral if and only if it is an integer combination of the fundamental weights. It is dominant integral, with (λ,α∨) ≥ 0 for every positive root α, exactly when these integers are all nonnegative.

**How the definition helps.** By duality, the coefficients of λ are its pairings with the simple coroots. Every positive coroot is a nonnegative integer combination of simple coroots, so integral and nonnegative simple pairings give the same for all coroots (our own).

**Wikipedia:** [Weight (representation theory)](https://en.wikipedia.org/wiki/Weight_%28representation_theory%29), [Root system](https://en.wikipedia.org/wiki/Root_system). It says: “An element λ is then algebraically integral if and only if it is an integral combination of the fundamental weights.”

**Sources:** none listed.

### Induction gives Verma modules their universal property

**Remember:** The Verma module M(λ) = U(𝔤) ⊗ ℂλ over U(𝔟) induces the line ℂλ where the Borel 𝔟 acts by λ on 𝔥 and 0 on positive root spaces.

*True by definition.* MSC 17B10 (Representations of Lie algebras and Lie superalgebras, algebraic theory (weights)). arXiv math.RT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let 𝔤 be a complex semisimple Lie algebra and 𝔟 a Borel subalgebra, the Cartan subalgebra 𝔥 plus the positive root spaces. Let 𝔟 act on a line ℂλ by the linear form λ on 𝔥 and by zero on the positive root spaces. The Verma module is the induced module M(λ) = U(𝔤) ⊗ ℂλ, with the tensor product over U(𝔟).

**Problem.** Every 𝔤-module generated by a vector of weight λ killed by the positive root spaces is a quotient of M(λ).

**How the definition helps.** A 𝔤-map from the induced module M(λ) to V is the same as a 𝔟-map from ℂλ to V (our own). Such a map is a choice of a vector of weight λ in V killed by the positive root spaces. If that vector generates V, the 𝔤-map is surjective.

**nLab:** [Verma module](https://ncatlab.org/nlab/show/Verma+module). It says: “Given a semisimple Lie algebra 𝔤 over a field F with Borel subalgebra 𝔟 ⊂ 𝔤 a Verma module is the induced module”

**Wikipedia:** [Verma module](https://en.wikipedia.org/wiki/Verma_module). It says: “If V is any representation generated by a highest weight vector of weight λ, there is a surjective 𝔤-homomorphism W\_\\lambda\\to V.”

**Sources:**

- [D.-N. Verma, Structure of certain induced representations of complex semisimple Lie algebras, Bulletin of the American Mathematical Society 74 (1968) 160–167](https://doi.org/10.1090/s0002-9904-1968-11921-4)

### Verma modules give an irreducible module of every highest weight

**Remember:** The Verma module M(λ) = U(𝔤) ⊗ ℂλ over U(𝔟) induces the line ℂλ on which 𝔟 acts by λ on the Cartan 𝔥 and 0 on positive root spaces.

*Makes the theorem clean to state or prove.* MSC 17B10 (Representations of Lie algebras and Lie superalgebras, algebraic theory (weights)). arXiv math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let 𝔤 be a complex semisimple Lie algebra with Cartan subalgebra 𝔥 and Borel subalgebra 𝔟, which is 𝔥 plus the positive root spaces. For a linear form λ on 𝔥, let 𝔟 act on a line ℂλ by λ on 𝔥 and by zero on its root spaces. The Verma module is M(λ) = U(𝔤) ⊗ ℂλ, with the tensor product over U(𝔟).

**Problem.** For every linear form λ on 𝔥, the Verma module M(λ) has a unique irreducible quotient. So, up to isomorphism, exactly one irreducible module has highest weight λ, that is, a generating vector of weight λ killed by the positive root spaces.

**How the definition helps.** Every module of highest weight λ is a quotient of M(λ), and by the Poincaré–Birkhoff–Witt theorem the λ-weight space of M(λ) is one line (our own). A submodule is proper exactly when it misses that line, so the sum of all proper submodules is still proper (our own). This sum is the unique maximal submodule, so the irreducible quotient is unique (our own).

**Wikipedia:** [Verma module](https://en.wikipedia.org/wiki/Verma_module), [Theorem of the highest weight](https://en.wikipedia.org/wiki/Theorem_of_the_highest_weight). It says: “In any case, the Verma module gives—for any λ, not necessarily dominant or integral—a representation with highest weight λ. The price we pay for this relatively simple construction is that Wλ is always infinite dimensional.”

**Sources:**

- [Verma, D.-N. (1968). Structure of certain induced representations of complex semisimple Lie algebras. Bulletin of the AMS 74, 160–167.](https://doi.org/10.1090/S0002-9904-1968-11921-4)
- [Bernshtein, I. N., Gel'fand, I. M., Gel'fand, S. I. (1971). Structure of representations generated by vectors of highest weight. Functional Analysis and Its Applications 5, 1–8.](https://doi.org/10.1007/BF01075841)

### Abelian Lie algebras are not simple, so semisimple means no abelian ideals

**Remember:** A simple Lie algebra is non-abelian with only ideals 0 and itself, and a semisimple Lie algebra is a direct sum of simple ones.

*Rules out counterexamples.* MSC 17B20 (Simple, semisimple, reductive (super)algebras), 17B05. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A simple Lie algebra is a non-abelian Lie algebra whose only ideals are 0 and itself. A semisimple Lie algebra is a direct sum of simple ones, so no summand is the abelian line.

**Problem.** A finite-dimensional Lie algebra over a field of characteristic zero is a direct sum of simple algebras exactly when it has no nonzero abelian ideal. Equivalently, its Killing form (x,y) ↦ tr(adₓ adᵧ) is nondegenerate.

**How the definition helps.** Requiring nonabelian factors removes the one-dimensional algebra, which has no proper nonzero ideal but is an abelian ideal with zero Killing form (our own). The structure theorem equates direct sums of simples with having no nonzero solvable ideal, and a nonzero solvable ideal ends its derived series in a nonzero abelian ideal. Cartan’s criterion gives the Killing form equivalence (our own).

**Wikipedia:** [Simple Lie algebra](https://en.wikipedia.org/wiki/Simple_Lie_algebra), [Semisimple Lie algebra](https://en.wikipedia.org/wiki/Semisimple_Lie_algebra). It says: “In algebra, a simple Lie algebra is a Lie algebra that is non-abelian and contains no nonzero proper ideals.”

**Sources:** none listed.

### Chevalley's integral basis builds the finite groups of Lie type uniformly

**Remember:** A Chevalley basis of simple coroots hᵢ and root vectors eα has \[eα,e₋α\] = hα and \[eα,eβ\] = ±(p+1)eα₊β, where p is maximal with β − pα a root.

*Makes the theorem clean to state or prove.* MSC 17B20 (Simple, semisimple, reductive (super)algebras), 20G40. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Chevalley basis of a complex simple Lie algebra consists of the simple coroots hᵢ and one root vector eα for each root α. It satisfies \[eα,e₋α\] = hα, and \[eα,eβ\] = ±(p+1)eα₊β when α+β is a root. Here p is the largest j ≥ 0 with β − jα a root, so all structure constants are integers.

**Problem.** For each complex simple Lie algebra and finite field, the adjoint Chevalley construction gives a finite group, simple apart from the small-field exceptions. This construction includes the classical untwisted types and the exceptional types E₆, E₇, E₈, F₄ and G₂.

**How the definition helps.** Integer structure constants make the divided powers eαⁿ/n! act integrally, so the root group elements exp(t eα) make sense over every finite field (our own). They generate the finite adjoint Chevalley group. Chevalley’s simplicity theorem gives simplicity apart from the small-field exceptions (our own).

**Wikipedia:** [Group of Lie type](https://en.wikipedia.org/wiki/Group_of_Lie_type). It says: “Chevalley constructed a Chevalley basis (a sort of integral form but over finite fields) for all the complex simple Lie algebras”

**Sources:**

- [C. Chevalley, Sur certains groupes simples, Tôhoku Mathematical Journal 7 (1955) 14–66](https://doi.org/10.2748/tmj/1178245104)

### Defining Lie algebras by Serre relations lifts diagram symmetries

**Remember:** A diagram automorphism is an index permutation π preserving the Cartan matrix entries A<sub>π(i)π(j)</sub> = Aᵢⱼ used in the Chevalley–Serre relations.

*True by definition.* MSC 17B20 (Simple, semisimple, reductive (super)algebras). arXiv math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Lie algebra of a finite-type Cartan matrix A has generators eᵢ, fᵢ, hᵢ and Chevalley–Serre relations that use the indices only through the entries Aᵢⱼ (our own). A diagram automorphism is a permutation π of the indices with A\_π(i)π(j) = Aᵢⱼ for every pair i,j.

**Problem.** Every permutation of the indices that preserves the Cartan matrix gives an automorphism of the Lie algebra. The automorphism permutes the generators eᵢ, fᵢ and hᵢ in the same way.

**How the definition helps.** Such a permutation sends every relation to a relation, so it induces a homomorphism of the Lie algebra (our own). The inverse permutation induces its inverse.

**nLab:** [Cartan matrix](https://ncatlab.org/nlab/show/Cartan+matrix). It says: “In fact, 𝔤 is presented by generators eᵢ, fᵢ, hᵢ and the relations”

**Sources:** none listed.

### Starting each classical family at the right rank makes the list non-redundant

**Remember:** The classical simple Lie algebras are Aₙ = slₙ₊₁ for n ≥ 1, Bₙ = so₂ₙ₊₁ for n ≥ 2, Cₙ = sp₂ₙ for n ≥ 3, and Dₙ = so₂ₙ for n ≥ 4.

*Makes the theorem clean to state or prove.* MSC 17B20 (Simple, semisimple, reductive (super)algebras), 17B22. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The classical families of complex simple Lie algebras are Aₙ = slₙ₊₁, Bₙ = so₂ₙ₊₁, Cₙ = sp₂ₙ and Dₙ = so₂ₙ, indexed by the rank n. They start at ranks 1, 2, 3 and 4, because lower ranks repeat another entry or are not simple.

**Problem.** Up to isomorphism, each finite-dimensional complex simple Lie algebra occurs exactly once among the four families in these ranges and the five exceptional algebras. Every entry is simple.

**How the definition helps.** Below the starting ranks the families overlap or fail to be simple: B₁ ≅ A₁, C₂ ≅ B₂, D₃ ≅ A₃, and D₂ splits into two simple factors (our own). The classification by Dynkin diagrams gives completeness and uniqueness (our own).

**Wikipedia:** [Semisimple Lie algebra](https://en.wikipedia.org/wiki/Semisimple_Lie_algebra). It says: “The enumeration of the four families is non-redundant and consists only of simple algebras if n ≥ 1 for Aₙ, n ≥ 2 for Bₙ, n ≥ 3 for Cₙ, and n ≥ 4 for Dₙ.”

**Sources:** none listed.

### Reduced crystallographic root systems are exactly those that Dynkin diagrams classify

**Remember:** A reduced crystallographic root system is a reflection-closed finite spanning set of nonzero vectors with 2(α,β)/(α,α) ∈ ℤ and only ±α proportional to α.

*Rules out counterexamples.* MSC 17B22 (Root systems), 17B20. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A root system is a finite spanning set of nonzero Euclidean vectors, closed under the reflection perpendicular to each root. It is crystallographic if every 2(α,β)/(α,α) is an integer, and reduced if the only roots proportional to a root α are ±α.

**Problem.** Every irreducible reduced crystallographic root system has type Aₙ, Bₙ, Cₙ, Dₙ, E₆, E₇, E₈, F₄ or G₂. These are exactly the root systems of finite-dimensional complex simple Lie algebras.

**How the definition helps.** Integrality excludes systems such as the decagonal I₂(5), and reducedness excludes BCₙ, which contains both e₁ and 2e₁ (our own). Dynkin diagram classification gives the list, and the complex simple Lie algebras realize every type (our own).

**Wikipedia:** [Root system](https://en.wikipedia.org/wiki/Root_system). It says: “Other authors omit condition 2; then they call root systems satisfying condition 2 reduced. In this article, all root systems are assumed to be reduced and crystallographic.”

**Sources:**

- [Killing, W. (1888). Die Zusammensetzung der stetigen endlichen Transformationsgruppen. Mathematische Annalen 33, 1–48.](https://doi.org/10.1007/BF01444109)

### Root reflections make the Weyl group visibly finite

**Remember:** The Weyl group of a root system Φ is generated by the reflections perpendicular to roots, each permuting the finite spanning set Φ.

*True by definition.* MSC 17B22 (Root systems), 20F55. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Weyl group of a root system Φ is the group generated by the reflections perpendicular to the roots. Each such reflection permutes the finite set Φ, which spans the space.

**Problem.** The Weyl group of a root system is finite.

**How the definition helps.** Every element of the Weyl group permutes Φ, and an element fixing every root fixes their span, so it is the identity (our own). The Weyl group therefore embeds in the finite group of permutations of Φ (our own).

**Wikipedia:** [Weyl group](https://en.wikipedia.org/wiki/Weyl_group). It says: “By the definition of a root system, each s\_\\alpha preserves Φ, from which it follows that W is a finite group.”

**Sources:** none listed.

### Defining enveloping algebras as left adjoints makes them preserve free products

**Remember:** The universal enveloping algebra U(𝔤) is left adjoint to viewing associative algebras as Lie algebras via ab − ba: Lie maps 𝔤 → A extend uniquely to U(𝔤) → A.

*True by definition.* MSC 17B35 (Universal enveloping (super)algebras), 18A40. arXiv math.RA, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The enveloping algebra U(𝔤) of a Lie algebra 𝔤 is the universal unital associative algebra with a Lie map from 𝔤. Every Lie map from 𝔤 to an associative algebra A, with bracket ab − ba, extends uniquely to a unital algebra map U(𝔤) → A. So U is left adjoint to the functor that views an associative algebra as a Lie algebra.

**Problem.** The enveloping algebra of a free product of Lie algebras is the free product of their enveloping algebras. Free products are the coproducts in both categories.

**How the definition helps.** The universal property makes U a left adjoint, and every left adjoint preserves coproducts. Free products are the coproducts of Lie algebras and of unital associative algebras (our own).

**nLab:** [universal enveloping algebra](https://ncatlab.org/nlab/show/universal+enveloping+algebra). It says: “which is the left adjoint to the forgetful functor”

**Sources:** none listed.

### Defining enveloping algebras universally makes direct sums give tensor products

**Remember:** The enveloping algebra U(𝔤) universally extends every Lie map 𝔤 → A into a unital associative algebra to U(𝔤) → A, and summands of 𝔤 ⊕ 𝔥 bracket to 0.

*True by definition.* MSC 17B35 (Universal enveloping (super)algebras). arXiv math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The enveloping algebra U(𝔤) of a Lie algebra 𝔤 is the universal unital associative algebra with a Lie map from 𝔤. Every Lie map from 𝔤 to an associative algebra A, with bracket ab − ba, extends uniquely to a unital algebra map U(𝔤) → A. In a direct sum 𝔤 ⊕ 𝔥, the two summands bracket to zero with each other.

**Problem.** Over a field, the enveloping algebra of a direct sum 𝔤 ⊕ 𝔥 of Lie algebras is the tensor product U(𝔤) ⊗ U(𝔥).

**How the definition helps.** An algebra map from either side to A amounts to Lie maps from 𝔤 and 𝔥 into A with commuting images (our own). For U(𝔤 ⊕ 𝔥) this holds because the summands bracket to zero, and for U(𝔤) ⊗ U(𝔥) by the universal property of the tensor product (our own). Both algebras have the same maps out, so they are isomorphic (our own).

**nLab:** [universal enveloping algebra](https://ncatlab.org/nlab/show/universal+enveloping+algebra). It says: “in the category of enveloping algebras of L, which implies that it is unique up to an isomorphism if it exists.”

**Sources:** none listed.

### Free Lie algebras yield tensor algebras

**Remember:** The free Lie algebra L(X) uniquely extends set maps from X to Lie maps, and U(𝔤) uniquely extends Lie maps from 𝔤 to unital associative algebra maps.

*True by definition.* MSC 17B35 (Universal enveloping (super)algebras), 17B01. arXiv math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The free Lie algebra L(X) is the Lie algebra on which each map from a set X to a Lie algebra extends uniquely to a Lie map. The enveloping algebra U(𝔤) is the associative algebra on which each Lie map from 𝔤 to an associative algebra extends uniquely to an algebra map. Here associative algebras are unital, and each is a Lie algebra with bracket ab − ba.

**Problem.** The enveloping algebra of the free Lie algebra on a set is the free unital associative algebra on that set.

**How the definition helps.** Composing the two rules, every map from X to an associative algebra extends uniquely to an algebra map on U(L(X)) (our own). That is the defining property of the free associative algebra on X.

**Wikipedia:** [Free Lie algebra](https://en.wikipedia.org/wiki/Free_Lie_algebra). It says: “The universal enveloping algebra of a free Lie algebra on a set X is the free associative algebra generated by X.”

**Sources:** none listed.

### Restricted enveloping algebras enforce powers

**Remember:** In characteristic p &gt; 0, the restricted enveloping algebra of a Lie algebra 𝔤 with power map P is U(𝔤) modulo xᵖ = P(x), forcing ρ(P(x)) = ρ(x)ᵖ.

*Rules out counterexamples.* MSC 17B35 (Universal enveloping (super)algebras). arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A restricted Lie algebra in characteristic p &gt; 0 is a Lie algebra 𝔤 with a power map P, modeled on the pth power of matrices. Its restricted enveloping algebra is U(𝔤) modulo the relations xᵖ = P(x) for all x in 𝔤. A restricted representation is a representation ρ with ρ(P(x)) = ρ(x)ᵖ.

**Problem.** Modules over the restricted enveloping algebra are exactly the restricted representations.

**How the definition helps.** A Lie representation, that is a U(𝔤)-module, factors through the quotient exactly when each relation xᵖ − P(x) acts as zero, which is the restricted condition (our own). Ordinary representations can fail this. On a one-dimensional algebra with zero power map, let the basis element act as the identity, whose pth power is not zero (our own).

**Wikipedia:** [Restricted Lie algebra](https://en.wikipedia.org/wiki/Restricted_Lie_algebra). It says: “Restricted representations of 𝔤 are equivalent to modules over the restricted enveloping algebra.”

**Sources:** none listed.

### The Casimir tensor gives a basis-free central element

**Remember:** For an invariant nondegenerate symmetric form B on 𝔤, the Casimir element in U(𝔤) multiplies out the tensor of id\_𝔤, equaling ∑ xᵢxⁱ in B-dual bases.

*True by definition. Confidence: medium.* MSC 17B35 (Universal enveloping (super)algebras), 17B10. arXiv math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let B be an invariant nondegenerate symmetric bilinear form on a finite-dimensional complex Lie algebra 𝔤. Then B turns the identity map of 𝔤 into a tensor in 𝔤 ⊗ 𝔤, and the Casimir element is its image under multiplication in U(𝔤) (our own). In a basis xᵢ with B-dual basis xⁱ, it is ∑ xᵢxⁱ.

**Problem.** The resulting Casimir element is independent of the basis and commutes with every element of U(𝔤).

**How the definition helps.** The identity map involves no basis and commutes with every adjoint operator (our own). Invariance of B carries this to the tensor, and multiplication turns the adjoint action into commutators (our own). So the element commutes with each generator of U(𝔤), hence with all of U(𝔤) (our own).

**Wikipedia:** [Casimir element](https://en.wikipedia.org/wiki/Casimir_element). It says: “Although the definition relies on a choice of basis for the Lie algebra, it is easy to show that Ω is independent of this choice.”

**Sources:**

- [H. Casimir and B. L. van der Waerden, Algebraischer Beweis der vollständigen Reduzibilität der Darstellungen halbeinfacher Liescher Gruppen, Mathematische Annalen 111 (1935) 1–12](https://doi.org/10.1007/bf01472196)

### The enveloping algebra turns the diagonal into a coproduct

**Remember:** Because every Lie map 𝔤 → A extends uniquely to a unital algebra map U(𝔤) → A, the diagonal Lie map x ↦ x ⊗ 1 + 1 ⊗ x extends to U(𝔤) → U(𝔤) ⊗ U(𝔤).

*True by definition.* MSC 17B35 (Universal enveloping (super)algebras), 16T05. arXiv math.RA, math.QA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The enveloping algebra U(𝔤) of a Lie algebra 𝔤 is the universal unital associative algebra with a Lie map from 𝔤. Every Lie map from 𝔤 to an associative algebra A, with bracket ab − ba, extends uniquely to a unital algebra map U(𝔤) → A. The map x ↦ x ⊗ 1 + 1 ⊗ x into U(𝔤) ⊗ U(𝔤) is such a Lie map (our own).

**Problem.** U(𝔤) is a Hopf algebra with coproduct x ↦ x ⊗ 1 + 1 ⊗ x, counit x ↦ 0 and antipode x ↦ −x for x in 𝔤.

**How the definition helps.** The three maps are Lie maps on 𝔤, with x ↦ −x taken into the opposite algebra, so they extend uniquely to algebra maps on U(𝔤) (our own). Coassociativity and the counit laws hold on generators, so they hold everywhere by uniqueness (our own). The antipode identities extend from generators to products because the antipode reverses multiplication (our own).

**nLab:** [universal enveloping algebra](https://ncatlab.org/nlab/show/universal+enveloping+algebra). It says: “The coproduct Δ: U(L) → U(L × L) ≅ U(L) ⊗ U(L) is induced by the diagonal map L → L × L”

**Sources:**

- [J. W. Milnor and J. C. Moore, On the structure of Hopf algebras, Annals of Mathematics 81 (1965) 211–264](https://doi.org/10.2307/1970615)

### The universal enveloping algebra makes Lie algebra representations into modules

**Remember:** The universal enveloping algebra U(𝔤) uniquely extends every Lie map 𝔤 → A into an associative algebra to U(𝔤) → A, turning representations 𝔤 → End(V) into U(𝔤)-modules.

*True by definition.* MSC 17B35 (Universal enveloping (super)algebras), 17B10. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The enveloping algebra U(𝔤) of a Lie algebra 𝔤 is the universal unital associative algebra with a Lie map from 𝔤. Every Lie map from 𝔤 to an associative algebra A, with bracket ab − ba, extends uniquely to a unital algebra map U(𝔤) → A. A representation of 𝔤 on V is such a Lie map into A = End(V).

**Problem.** Representations of 𝔤 on V correspond to U(𝔤)-module structures on V. Central elements, including any Casimir element, act on every representation and act by scalars on finite-dimensional irreducible complex representations.

**How the definition helps.** Apply the universal property to A = End(V) to extend each representation uniquely to a U(𝔤)-module. A central element then acts by a module endomorphism, so Schur’s lemma makes it a scalar on finite-dimensional irreducible complex modules (our own).

**Wikipedia:** [Universal enveloping algebra](https://en.wikipedia.org/wiki/Universal_enveloping_algebra). It says: “The universal property of the enveloping algebra immediately implies that every representation of 𝔤 acting on a vector space V extends uniquely to a representation of U(𝔤).”

**Sources:** none listed.

### Defining Lie algebras by dual-number points makes Lie commute with kernels

**Remember:** For a group scheme G over k, Lie(G) consists of the points of G over the dual numbers k\[t\]/(t²) that reduce to the identity modulo t.

*True by definition.* MSC 17B45 (Lie algebras of linear algebraic groups), 14L15. arXiv math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The dual numbers over a field k are k\[t\]/(t²). For a group scheme G over k, Lie(G) is the set of dual-number points of G that reduce to the identity modulo t.

**Problem.** For a map f: G → H of affine group schemes over a field, Lie(ker f) is the kernel of Lie(G) → Lie(H). Here ker f is the scheme kernel, which may have nilpotent functions.

**How the definition helps.** A point of the Lie algebra of the kernel is a point of G(k\[t\]/(t²)) that reduces to the identity and maps to the identity of H. These are exactly the points of Lie(G) that map to zero in Lie(H) (our own).

**nLab:** [affine group scheme](https://ncatlab.org/nlab/show/affine+group+scheme). It says: “This Lie algebra is also isomorphic to the Lie algebra of k-linear k-valued derivations of 𝒪(X).”

**Sources:**

- [J. S. Milne, Algebraic Groups, version 2.00 (2015), §12c, 12.12, and §12e](https://www.jmilne.org/math/CourseNotes/iAG200.pdf)

### Dual numbers expose derivations in the automorphism group

**Remember:** Lie(G) is the k\[ε\]/(ε²)-points of G reducing to the identity at ε = 0; for the automorphism group of A, these are automorphisms 1 + εD with D linear.

*True by definition.* MSC 17B45 (Lie algebras of linear algebraic groups), 17B40. arXiv math.AG, math.RA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a group scheme G over k, Lie(G) consists of the points over the dual numbers k\[ε\]/(ε²) that reduce to the identity at ε = 0. For the automorphism group of an algebra A, these are the automorphisms 1 + εD of A\[ε\] with D linear.

**Problem.** Let A be a finite-dimensional unital associative k-algebra. The Lie algebra of its automorphism group scheme is the Lie algebra of derivations of A, the linear maps D with D(xy) = D(x)y + xD(y), under the commutator bracket.

**How the definition helps.** Expanding (1+εD)(xy) = (1+εD)(x)·(1+εD)(y) modulo ε² gives exactly D(xy) = D(x)y + xD(y). Conversely each derivation gives an automorphism with inverse 1 − εD (our own). The group commutator in two independent square-zero parameters yields the bracket DE − ED (our own).

**Wikipedia:** [Lie algebra](https://en.wikipedia.org/wiki/Lie_algebra). It says: “Indeed, writing out the condition that (1+εD)(xy) ≡ (1+εD)(x)·(1+εD)(y) (mod ε²) (where 1 denotes the identity map on A) gives exactly the definition of D being a derivation.”

**Sources:** none listed.

### Invariant derivations give Lie algebras a pth power

**Remember:** For an affine group scheme G with coordinate algebra A and coproduct Δ, Lie(G) is the k-linear maps D on A with D(fg) = D(f)g + fD(g) and ΔD = (id ⊗ D)Δ.

*True by definition. Confidence: medium.* MSC 17B50 (Modular Lie (super)algebras), 14L15, 17B45. arXiv math.RA, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let G be an affine group scheme over a field k with coordinate algebra A and coproduct Δ. Then Lie(G) is the space of left-invariant derivations of A. These are the k-linear maps D on A with D(fg) = D(f)g + fD(g) and ΔD = (id ⊗ D)Δ.

**Problem.** Over a field of characteristic p &gt; 0, the map D ↦ Dᵖ makes the Lie algebra of an affine group scheme a restricted Lie algebra. That is, D ↦ Dᵖ is a pth power operation with the laws of pth powers in an associative algebra.

**How the definition helps.** By the product rule, Dᵖ(fg) is the sum over i of (p choose i)Dⁱ(f)Dᵖ⁻ⁱ(g), and the middle coefficients vanish in characteristic p, so Dᵖ is a derivation (our own). Dᵖ is still left-invariant, and the restricted identities hold because they hold for powers in the associative algebra Endₖ(A) (our own).

**Wikipedia:** [Restricted Lie algebra](https://en.wikipedia.org/wiki/Restricted_Lie_algebra). It says: “When k has characteristic p&gt;0, then iterating a derivation p times yields a derivation, and this makes Derₖ(A) into a restricted Lie algebra.”

**Sources:** none listed.

### Zero center makes powers unique

**Remember:** A Lie algebra 𝔤 has zero center if only 0 brackets to 0 with all elements, and a restricted power map P in characteristic p &gt; 0 satisfies ad(P(x)) = ad(x)ᵖ.

*Rules out counterexamples.* MSC 17B50 (Modular Lie (super)algebras). arXiv math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Lie algebra 𝔤 has zero center when only 0 brackets to zero with every element. In characteristic p &gt; 0, a restricted power map is a map P on 𝔤 with ad(P(x)) = ad(x)ᵖ, where ad(x) is the operator \[x,−\] (our own). It obeys further rules that we omit.

**Problem.** A Lie algebra with zero center has at most one restricted power map.

**How the definition helps.** Two power maps give values for P(x) with the same adjoint operator ad(x)ᵖ, so their difference is central and hence zero (our own).

**Wikipedia:** [Restricted Lie algebra](https://en.wikipedia.org/wiki/Restricted_Lie_algebra). It says: “their difference is a p-linear function from 𝔤 to the center 𝔷(𝔤).”

**Sources:** none listed.

### As codifferentials, L∞-algebras turn all higher Jacobi identities into D² = 0

**Remember:** An uncurved L∞ structure on a graded space 𝔤 is a degree −1 coderivation D with D² = 0 on the reduced symmetric coalgebra of the suspension of 𝔤.

*Makes the theorem clean to state or prove.* MSC 17B55 (Homological methods in Lie (super)algebras), 18M70. arXiv math.QA, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An uncurved L∞ structure on a graded vector space 𝔤 in characteristic zero is one map D of degree −1 with D² = 0. The map D is a coderivation, the dual of a derivation, on the reduced symmetric coalgebra on the suspension of 𝔤, which is cofree. Its component with n inputs and one output is the n-ary bracket.

**Problem.** A family of graded skew brackets of the prescribed degrees satisfies the higher Jacobi identities exactly when its associated coderivation squares to zero. L∞ morphisms are differential graded coalgebra maps between the corresponding coalgebras.

**How the definition helps.** By cofreeness, the suspended brackets determine a unique coderivation D (our own). Its square D² is again a coderivation, so its projections to the cogenerators determine it (our own). In each arity that projection is the corresponding higher Jacobi identity (our own).

**nLab:** [L-infinity-algebra](https://ncatlab.org/nlab/show/L-infinity-algebra). It says: “The higher Jacobi identity is equivalently the condition that D² = 0.”

**Sources:**

- [Tom Lada, Jim Stasheff, Introduction to sh Lie algebras for physicists, Int. J. Theor. Phys. 32 (1993), arXiv:hep-th/9209099](https://arxiv.org/abs/hep-th/9209099)
- [Tom Lada, Martin Markl, Strongly homotopy Lie algebras, Comm. Algebra 23 (1995), arXiv:hep-th/9406095](https://arxiv.org/abs/hep-th/9406095)

### Abelian extensions classified by H² make the Levi decomposition a vanishing statement

**Remember:** H²(𝔰,M) classifies extensions of a Lie algebra 𝔰 by an abelian ideal M, with the zero class marking those split by a Lie algebra section.

*True by definition.* MSC 17B56 (Cohomology of Lie (super)algebras), 17B05. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a Lie algebra 𝔰 and module M, H²(𝔰,M) classifies, up to equivalence, extensions of 𝔰 by an abelian ideal M with the given action. The zero class is exactly the split extensions, those with a Lie algebra section of the quotient map (our own).

**Problem.** Let 𝔤 be a finite-dimensional Lie algebra over a field of characteristic zero, with radical 𝔯 (its largest solvable ideal). Then 𝔤 = 𝔰 ⋉ 𝔯 for a semisimple subalgebra 𝔰, so 𝔤 = 𝔰 ⊕ 𝔯 as vector spaces (Levi).

**How the definition helps.** Induct on the dimension of the radical, and take the last nonzero term I of its derived series, an abelian ideal of 𝔤 (our own). The preimage in 𝔤 of a Levi factor of 𝔤/I is an extension of a semisimple algebra by I (our own). Whitehead’s second lemma makes its class zero, so it splits and gives a Levi factor of 𝔤 (our own).

**Wikipedia:** [Lie algebra cohomology](https://en.wikipedia.org/wiki/Lie_algebra_cohomology), [Whitehead's lemma (Lie algebra)](https://en.wikipedia.org/wiki/Whitehead%27s_lemma_%28Lie_algebra%29). It says: “Similarly, Whitehead's second lemma states that under the conditions of the first lemma, also H²(𝔤,V) = 0.”

**Sources:** none listed.

### Cocycles detect split central extensions

**Remember:** For a central extension with kernel Z and linear section s, the extension class is \[s(x),s(y)\] − s(\[x,y\]) modulo f(\[x,y\]) for linear f into Z.

*True by definition.* MSC 17B56 (Cohomology of Lie (super)algebras). arXiv math.RA. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** In a central extension with kernel Z, pick any linear section s of the quotient map and measure its bracket error c(x,y) = \[s(x),s(y)\] − s(\[x,y\]) in Z. The extension class is c modulo the errors f(\[x,y\]) that come from changing s by a linear map f into Z (our own).

**Problem.** A central extension of a Lie algebra 𝔤 by Z over a field splits exactly when its extension class in H²(𝔤,Z) is zero. Here splits means that some linear section preserves brackets.

**How the definition helps.** Changing s to s + f subtracts f(\[x,y\]) from c, because Z brackets to zero with everything (our own). So the class is zero exactly when some section has zero error, that is, preserves brackets (our own). Such a section splits the extension.

**nLab:** [Lie algebra extension](https://ncatlab.org/nlab/show/Lie+algebra+extension). It says: “The condition on μ₂ to be a 2-cocycle is precisely the condition that this formula satisfies the Jacobi identity.”

**Sources:** none listed.

### Cohomology turns Weyl’s splitting problem into vanishing

**Remember:** A module extension of V by W with linear section s has class in H¹(𝔤,Hom(V,W)) given by x·s(v) − s(x·v) modulo x ↦ x·f for linear f: V → W.

*True by definition. Confidence: medium.* MSC 17B56 (Cohomology of Lie (super)algebras), 17B10, 17B20. arXiv math.RT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a module extension of V by W, pick a linear section s and measure its failure to respect the action, c(x)(v) = x·s(v) − s(x·v). Its class in H¹(𝔤,Hom(V,W)) is c modulo the errors x ↦ x·f from changing s by a linear map f from V to W (our own).

**Problem.** Over a finite-dimensional semisimple Lie algebra in characteristic zero, every finite-dimensional module is a direct sum of irreducible modules. Whitehead’s first lemma gives H¹(𝔤,M) = 0 for every finite-dimensional module M.

**How the definition helps.** If the class is zero, changing s by a suitable f cancels its error (our own). The new section respects the action, so its image is a submodule complementing W (our own). Whitehead’s first lemma makes every class zero, and induction on dimension gives the decomposition (our own).

**Wikipedia:** [Weyl's theorem on complete reducibility](https://en.wikipedia.org/wiki/Weyl%27s_theorem_on_complete_reducibility). It says: “The theorem is an easy consequence of Whitehead's lemma”

**Sources:**

- [C. Chevalley and S. Eilenberg, Cohomology theory of Lie groups and Lie algebras, Transactions of the American Mathematical Society 63 (1948) 85–124](https://doi.org/10.1090/s0002-9947-1948-0024908-8)

### Defining cohomology as Ext lets the Casimir kill all cohomology

**Remember:** Lie algebra cohomology Hⁿ(𝔤,M) is Extⁿ over U(𝔤) from the trivial module k to M, so central elements of U(𝔤) act identically through either slot.

*True by definition.* MSC 17B56 (Cohomology of Lie (super)algebras), 17B10. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a Lie algebra 𝔤 over k and a module M, Hⁿ(𝔤,M) is Extⁿ over U(𝔤) from the trivial module k to M. So a central element of U(𝔤) acts on it through either argument, with the same result (our own).

**Problem.** Let 𝔤 be a finite-dimensional semisimple Lie algebra over a field of characteristic zero. If V is a finite-dimensional irreducible module on which 𝔤 acts nontrivially, then Hⁿ(𝔤,V) = 0 for every n.

**How the definition helps.** The Killing-form Casimir is central, acts by zero on k, and acts invertibly on a nontrivial irreducible V under these hypotheses (our own). Acting through k and through V gives the same map on Ext, which is both zero and invertible. So Ext vanishes (our own).

**Wikipedia:** [Whitehead's lemma (Lie algebra)](https://en.wikipedia.org/wiki/Whitehead%27s_lemma_%28Lie_algebra%29), [Lie algebra cohomology](https://en.wikipedia.org/wiki/Lie_algebra_cohomology). It says: “further let V be irreducible under the 𝔤-action and let 𝔤 act nontrivially, so 𝔤 · V ≠ 0. Then H<sup>q</sup>(𝔤,V) = 0 for all q ≥ 0.”

**Sources:** none listed.

### Defining Lie cohomology by exterior forms gives a commutative product

**Remember:** Trivial-coefficient cochains of 𝔤 are alternating forms under ∧, with Chevalley–Eilenberg differential d obeying d(α∧β) = dα∧β + (−1)ᵖα∧dβ for deg α = p.

*True by definition.* MSC 17B56 (Cohomology of Lie (super)algebras). arXiv math.RA, math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The trivial-coefficient cochains of 𝔤 are the alternating multilinear forms on 𝔤, multiplied by the wedge product. The Chevalley–Eilenberg differential d, the dual of the bracket extended to all forms, obeys the graded product rule d(α∧β) = dα∧β + (−1)ᵖα∧dβ for α of degree p (our own).

**Problem.** Lie algebra cohomology with trivial coefficients is a graded commutative ring. The product comes from the wedge product of forms.

**How the definition helps.** By the product rule, closed forms multiply to closed forms, and a closed form times an exact form is exact (our own). So the wedge product passes to cohomology and keeps its graded commutativity (our own).

**nLab:** [Chevalley-Eilenberg algebra](https://ncatlab.org/nlab/show/Chevalley-Eilenberg+algebra). It says: “the graded-commutative dg-algebra structures on ∧•𝔤∗ are precisely in bijection with Lie algebra structures on 𝔤”

**Sources:** none listed.

### Derivations modulo inner derivations make Levi factors conjugate

**Remember:** H¹(𝔰,M) is derivations f: 𝔰 → M obeying f(\[x,y\]) = x·f(y) − y·f(x) modulo inner derivations x ↦ x·m for m ∈ M.

*True by definition.* MSC 17B56 (Cohomology of Lie (super)algebras), 17B05. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a Lie algebra 𝔰 and an 𝔰-module M, a derivation into M is a linear map f: 𝔰 → M with f(\[x,y\]) = x·f(y) − y·f(x). The inner derivations are the maps x ↦ x·m for m in M. H¹(𝔰,M) is the space of derivations modulo the inner ones.

**Problem.** In a finite-dimensional Lie algebra over a field of characteristic zero, any two Levi subalgebras, the semisimple complements of the radical, are conjugate (Malcev). The conjugating automorphism has the form exp(ad z), with z in the nilradical.

**How the definition helps.** Two Levi sections agree modulo the nilradical, and at each lower central layer of the nilradical their difference is a derivation into that abelian layer (our own). Whitehead’s first lemma makes it inner, so conjugating by an exponential from that layer removes it (our own). Nilpotence ends the process, and the Baker–Campbell–Hausdorff formula combines the steps into one exp(ad z) (our own).

**Wikipedia:** [Levi decomposition](https://en.wikipedia.org/wiki/Levi_decomposition), [Lie algebra cohomology](https://en.wikipedia.org/wiki/Lie_algebra_cohomology). It says: “Moreover, Malcev (1942) showed that any two Levi subalgebras are conjugate by an (inner) automorphism of the form exp(ad(z)) where z is in the nilradical (Levi–Malcev theorem).”

**Sources:** none listed.

### Derived invariants give the cohomology long exact sequence

**Remember:** Hⁿ(𝔤,M) is the n-th right derived functor of taking 𝔤-invariants, the elements m ∈ M killed by every x ∈ 𝔤.

*True by definition.* MSC 17B56 (Cohomology of Lie (super)algebras), 18G15. arXiv math.RA, math.KT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Hⁿ(𝔤,M) is the n-th right derived functor of the invariants functor, which sends a module M to the elements m with x·m = 0 for every x in 𝔤. This functor is left exact on U(𝔤)-modules.

**Problem.** A short exact sequence of 𝔤-modules gives a long exact sequence in Lie algebra cohomology.

**How the definition helps.** The right derived functors of any left exact functor turn each short exact sequence into a long exact sequence. Invariants are left exact, so Lie algebra cohomology has this sequence (our own).

**Wikipedia:** [Lie algebra cohomology](https://en.wikipedia.org/wiki/Lie_algebra_cohomology). It says: “Equivalently, these are the right derived functors of the left exact invariant submodule functor”

**Sources:**

- [C. Chevalley and S. Eilenberg, Cohomology theory of Lie groups and Lie algebras, Transactions of the American Mathematical Society 63 (1948) 85–124](https://doi.org/10.1090/s0002-9947-1948-0024908-8)

### Invariant forms are cocycles, so the Killing 3-form gives nonzero H³

**Remember:** An alternating form on a Lie algebra 𝔤 is invariant when killed by θ(x) for every x ∈ 𝔤, where θ(x) is the adjoint action induced on forms.

*True by definition.* MSC 17B56 (Cohomology of Lie (super)algebras), 17B20. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An alternating form on a Lie algebra 𝔤 is invariant when every operator θ(x) kills it. Here θ(x) is the action of x in 𝔤 on forms that comes from the adjoint action.

**Problem.** For a finite-dimensional reductive Lie algebra 𝔤 over a characteristic-zero field k, H\*(𝔤;k) is the algebra of invariant alternating forms. For nonzero semisimple 𝔤, the Killing form gives a nonzero class in H³ via (x,y,z) ↦ ⟨x,\[y,z\]⟩, although H¹ and H² vanish.

**How the definition helps.** Koszul’s formula d = ½ ∑ᵢ eⁱ ∧ θ(eᵢ), for dual bases eᵢ and eⁱ, makes every invariant form closed (our own). Complete reducibility of the cochains, with 𝔤 acting trivially on cohomology, identifies invariant forms with all cohomology classes (our own). For nonzero semisimple 𝔤, the Killing form is nondegenerate and \[𝔤,𝔤\] = 𝔤, so the 3-form ⟨x,\[y,z\]⟩ is nonzero (our own).

**nLab:** [Lie algebra cohomology](https://ncatlab.org/nlab/show/Lie+algebra+cohomology). It says: “For instance for 𝔤 a semisimple Lie algebra, there is the Killing form ⟨−,−⟩. The corresponding 3-cocycle is μ := ⟨−,\[−,−\]⟩ ∈ CE(𝔤)”

**Sources:**

- [J.-L. Koszul, Homologie et cohomologie des algèbres de Lie, Bull. Soc. Math. France 78 (1950) 65–127](https://doi.org/10.24033/bsmf.1410)

### Invariants in two stages give the Hochschild–Serre spectral sequence

**Remember:** Hⁿ(𝔤,M) is the n-th right derived functor of 𝔤-invariants, which for an ideal 𝔥 factors as 𝔥-invariants followed by 𝔤/𝔥-invariants.

*True by definition.* MSC 17B56 (Cohomology of Lie (super)algebras), 18G40. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Hⁿ(𝔤,M) is the n-th right derived functor of taking 𝔤-invariants. For an ideal 𝔥 of 𝔤, taking 𝔤-invariants is the same as taking 𝔥-invariants and then 𝔤/𝔥-invariants.

**Problem.** For an ideal 𝔥 of a Lie algebra 𝔤 and a 𝔤-module M, there is a spectral sequence from H\*(𝔤/𝔥; H\*(𝔥;M)) to H\*(𝔤;M). Its low-degree terms give the five-term inflation-restriction exact sequence.

**How the definition helps.** Grothendieck’s spectral sequence for this composite of two functors gives the result (our own). It applies because 𝔥-invariants preserve injectives, being right adjoint to the exact inflation, and restriction to 𝔥 preserves injectives because U(𝔤) is free over U(𝔥) (our own). The five-term sequence comes from the low degrees.

**nLab:** [Hochschild-Serre spectral sequence](https://ncatlab.org/nlab/show/Hochschild-Serre+spectral+sequence). It says: “The invariants can be computed in two stages, hence as the composite of two functors”

**Paper or page:** [Kurosh theorem for certain Koszul Lie algebras](https://arxiv.org/abs/2201.03034). It says: “the inflation-restriction sequence (namely, the 5-term sequence induced by the Hochschild-Serre spectral sequence) associated with the exact sequence of ℕ-graded 𝔽-Lie algebras 0→I→ℱ→ℒ→0”

**Sources:**

- [G. Hochschild and J.-P. Serre, Cohomology of Lie algebras, Ann. of Math. 57 (1953) 591–603](https://doi.org/10.2307/1969740)

### Left-invariant forms make Lie algebra cohomology the cohomology of compact groups

**Remember:** A form ω on a Lie group G is left-invariant if Lₐ\*ω = ω for every left translation Lₐ, identifying them at the identity with alternating forms on 𝔤.

*True by definition.* MSC 17B56 (Cohomology of Lie (super)algebras), 57T10. arXiv math.RT, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A differential form ω on a Lie group G is left-invariant if Lₐ\*ω = ω for every left translation Lₐ. Evaluation at the identity turns these forms into the alternating forms on 𝔤, and the de Rham differential into the Chevalley–Eilenberg differential (our own).

**Problem.** For a compact connected Lie group G, the de Rham cohomology of G is isomorphic to the Lie algebra cohomology H\*(𝔤;ℝ). This fails without compactness: the group ℝ is contractible, but H¹ of its Lie algebra is ℝ.

**How the definition helps.** Evaluation at the identity identifies the complex of left-invariant forms with the Chevalley–Eilenberg complex, so these forms compute H\*(𝔤;ℝ). For compact G, Haar averaging projects all forms onto left-invariant forms and commutes with the differential. For connected G each translation is homotopic to the identity, so averaging does not change cohomology classes (our own).

**Wikipedia:** [Lie algebra cohomology](https://en.wikipedia.org/wiki/Lie_algebra_cohomology). It says: “Using an averaging process, this complex can be replaced by the complex of left-invariant differential forms.”

**Sources:**

- [C. Chevalley and S. Eilenberg, Cohomology theory of Lie groups and Lie algebras, Trans. Amer. Math. Soc. 63 (1948) 85–124](https://doi.org/10.1090/s0002-9947-1948-0024908-8)

### Relative cochains are invariant forms, so relative cohomology computes compact homogeneous spaces

**Remember:** For a subalgebra 𝔨 ⊂ 𝔤, relative cochains are the 𝔨-invariant alternating forms on 𝔤/𝔨 with the Chevalley–Eilenberg differential, giving H\*(𝔤,𝔨;ℝ).

*True by definition.* MSC 17B56 (Cohomology of Lie (super)algebras), 57T15. arXiv math.RT, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a Lie algebra 𝔤 with subalgebra 𝔨, the relative cochains are the 𝔨-invariant alternating forms on 𝔤/𝔨, with the Chevalley–Eilenberg differential. Their cohomology is the relative cohomology H\*(𝔤,𝔨;ℝ).

**Problem.** Let G be a compact connected Lie group and K a closed connected subgroup. Then the de Rham cohomology of G/K is isomorphic to H\*(𝔤,𝔨;ℝ).

**How the definition helps.** At the base point a G-invariant form on G/K is a K-invariant alternating form on 𝔤/𝔨, which for connected K means 𝔨-invariant, and the differentials agree (our own). Averaging over compact connected G shows that invariant forms compute de Rham cohomology (our own).

**nLab:** [Lie algebra cohomology](https://ncatlab.org/nlab/show/Lie+algebra+cohomology). It says: “consisting of the 𝔥-invariant elements in the tensor product of V with the exterior algebra of the coset 𝔤/𝔥.”

**Sources:**

- [C. Chevalley and S. Eilenberg, Cohomology theory of Lie groups and Lie algebras, Trans. Amer. Math. Soc. 63 (1948) 85–124](https://doi.org/10.1090/s0002-9947-1948-0024908-8)

### The Chevalley–Eilenberg resolution makes cohomology vanish above the dimension

**Remember:** Chevalley–Eilenberg n-cochains are alternating n-linear maps Λⁿ𝔤 → M from the U(𝔤) ⊗ Λⁿ𝔤 resolution of k.

*True by definition.* MSC 17B56 (Cohomology of Lie (super)algebras), 17B35. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The degree-n Chevalley–Eilenberg cochains of 𝔤 with values in M are the alternating n-linear maps from 𝔤 to M, that is, maps from Λⁿ𝔤. They come from a resolution of k by the modules U(𝔤) ⊗ Λⁿ𝔤, which stops at n = dim 𝔤.

**Problem.** For a Lie algebra 𝔤 of finite dimension d over a field, Hⁿ(𝔤,M) = 0 for every module M and every n &gt; d. Hence Ext over U(𝔤) between any two modules vanishes above degree d, so U(𝔤) has global dimension at most d.

**How the definition helps.** Λⁿ𝔤 = 0 for n &gt; d, so there are no cochains, hence no cohomology, above d (our own). For modules N and M, Ext from N to M over U(𝔤) is Lie cohomology with coefficients in Homₖ(N,M), so the same bound holds (our own).

**nLab:** [Lie algebra cohomology](https://ncatlab.org/nlab/show/Lie+algebra+cohomology). It says: “Lie algebra cohomology and homology were defined by Chevalley-Eilenberg with a help of concrete Koszul-type resolution”

**Sources:**

- [C. Chevalley and S. Eilenberg, Cohomology theory of Lie groups and Lie algebras, Trans. Amer. Math. Soc. 63 (1948) 85–124](https://doi.org/10.1090/s0002-9947-1948-0024908-8)

### The Ext definition gives free Lie algebras cohomological dimension one

**Remember:** Lie algebra cohomology Hⁿ(𝔤, M) is Extⁿ over U(𝔤) from the trivial module to M via any projective resolution.

*True by definition.* MSC 17B56 (Cohomology of Lie (super)algebras), 17B01. arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a Lie algebra 𝔤 and a module M, Hⁿ(𝔤,M) is Extⁿ over U(𝔤) from the trivial module to M. Any resolution of the trivial module by projective U(𝔤)-modules computes it.

**Problem.** If 𝔣 is a free Lie algebra, then Hⁿ(𝔣,M) = 0 for every module M and every n ≥ 2. Conversely, an ℕ-graded Lie algebra L generated by its degree-one part with H²(L,𝔽) = 0 is free.

**How the definition helps.** For the free Lie algebra on V, the enveloping algebra is the tensor algebra T(V), whose augmentation ideal is the free module T(V) ⊗ V. This gives a free resolution 0 → T(V) ⊗ V → T(V) → 𝔽 → 0, so Hⁿ = 0 for n ≥ 2. Conversely, write L = F/R with F free on L₁, so the ideal R starts in degree two (our own). Inflation-restriction, with H²(L,𝔽) = 0 and equal abelianizations of F and L, gives R = \[F,R\], so R = 0 by its lowest degree (our own).

**Paper or page:** [Kurosh theorem for certain Koszul Lie algebras](https://arxiv.org/abs/2201.03034). It says: “If ℒ is free, then H²(ℒ,𝔽)=0, since 0→𝒰(ℒ)⊗ℒ₁→𝒰(ℒ)→𝔽→0 is a projective resolution of the trivial 𝒰(ℒ)-module 𝔽.”

**Sources:**

- [Kurosh theorem for certain Koszul Lie algebras, arXiv:2201.03034](https://arxiv.org/abs/2201.03034)

### The symmetric-space involution kills the differential on invariant forms

**Remember:** A compact symmetric space G/K has an involution σ of G whose fixed group contains K as an open subgroup, acting as −1 on 𝔭.

*True by definition. Confidence: medium.* MSC 17B56 (Cohomology of Lie (super)algebras), 53C35, 57T15. arXiv math.RT, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A compact symmetric space G/K has an involution σ of G whose fixed group contains K as an open subgroup. At the base point σ acts as −1 on the tangent space 𝔭, where G-invariant forms are the K-invariant alternating forms on 𝔭 (our own).

**Problem.** Let G/K be a compact symmetric space with G compact and connected. Then every G-invariant differential form on G/K is closed, so the de Rham cohomology of G/K is (Λ𝔭\*)ᴷ, the K-invariant forms on 𝔭 (Cartan).

**How the definition helps.** Since σ acts as −1 on 𝔭, it acts by (−1)ᵏ on invariant k-forms and by (−1)ᵏ⁺¹ on their differentials (our own). Since σ commutes with d, every invariant form ω has dω = 0 (our own). Averaging over compact connected G shows that invariant forms compute de Rham cohomology (our own).

**nLab:** [Lie algebra cohomology](https://ncatlab.org/nlab/show/Lie+algebra+cohomology). It says: “consisting of the 𝔥-invariant elements in the tensor product of V with the exterior algebra of the coset 𝔤/𝔥.”

**Sources:** none listed.

### Universal central extensions exist exactly for perfect Lie algebras, with kernel H₂

**Remember:** A central extension 𝔢 → 𝔤 has central kernel, a universal one maps uniquely to every other, and 𝔤 is perfect when \[𝔤, 𝔤\] = 𝔤.

*Rules out counterexamples.* MSC 17B56 (Cohomology of Lie (super)algebras), 17B55. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A central extension of 𝔤 is a surjection 𝔢 → 𝔤 whose kernel lies in the center of 𝔢. A universal central extension is one with a unique map to every other central extension of 𝔤, and 𝔤 is perfect when \[𝔤,𝔤\] = 𝔤.

**Problem.** A Lie algebra 𝔤 over a field has a universal central extension if and only if 𝔤 is perfect. Then the extension is unique up to unique isomorphism, and its kernel is the homology H₂(𝔤).

**How the definition helps.** If 𝔤 is not perfect, a nonzero linear form vanishing on \[𝔤,𝔤\] gives two different maps into a split central extension, so none is universal (our own). If 𝔤 is perfect, Λ²𝔤 modulo boundaries from Λ³𝔤, mapped to 𝔤 by the bracket, is universal: it is perfect, and bracketing lifts gives the maps (our own). Its kernel is cycles modulo boundaries, H₂(𝔤), and initiality gives uniqueness up to unique isomorphism (our own).

**nLab:** [universal central extension](https://ncatlab.org/nlab/show/universal+central+extension). It says: “the universal central extension is, if it exists, the initial object in the category of central extensions of that object.”

**Wikipedia:** [Lie algebra extension](https://en.wikipedia.org/wiki/Lie_algebra_extension). It says: “By universality, it is easy to conclude that such universal central extensions are unique up to isomorphism.”

**Sources:** none listed.

### Counting the states of the fermionic Fock space in two ways gives the Jacobi triple product

**Remember:** Fermionic Fock states alter negative half-integers finitely, with charge as signed count and energy as absolute sum of the changes.

*True by definition. Confidence: medium.* MSC 17B65 (Infinite-dimensional Lie (super)algebras), 05A19, 11P84. arXiv math.QA, math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A state is a set S of half-integers that contains finitely many positive ones and misses finitely many negative ones. The fermionic Fock space F, or infinite wedge, has one basis vector for each state: the wedge product of vectors vₛ for s in S, in decreasing order. The vacuum is the set of all negative half-integers. The charge of S is the number of its positive elements minus the number of missing negative ones. The energy of S is the sum of the absolute values of these elements.

**Problem.** Counting the basis of F by charge and energy in two ways gives the Jacobi triple product identity ∏ (1 − qⁿ)(1 + zq<sup>n−½</sup>)(1 + z⁻¹q<sup>n−½</sup>) = ∑ zᵐq<sup>m²/2</sup>, with the product over n ≥ 1 and the sum over all integers m. Both sides are formal power series in q<sup>½</sup> with coefficients in ℤ\[z, z⁻¹\].

**How the definition helps.** Each half-integer n − ½ is in S or not, and each −(n − ½) is missing or not; each change adds charge ±1 and energy n − ½. So ∏ (1 + zq<sup>n−½</sup>)(1 + z⁻¹q<sup>n−½</sup>) counts the states. The states of charge m match the partitions. For m &gt; 0 the state of least energy is the vacuum with ½, 3/2, …, m − ½ added, of energy m²/2, and a partition of N says how far to move its elements up, which adds N. So the count is also ∑ zᵐq<sup>m²/2</sup>/∏ (1 − qⁿ) (our own account of a standard proof). The boson–fermion correspondence explains the factor: as a module over the Heisenberg algebra, the charge m part of F is a polynomial ring in x₁, x₂, … with xₙ of energy n.

**Wikipedia:** [Fock space](https://en.wikipedia.org/wiki/Fock_space). It says: “The boson–fermion correspondence identifies certain bosonic and fermionic Fock representations and is a central example of the role of Fock space in representation theory.”

**Sources:**

- [V. G. Kac, Infinite-Dimensional Lie Algebras, third edition, Cambridge University Press, 1990](https://doi.org/10.1017/CBO9780511626234)
- [V. G. Kac, A. K. Raina and N. Rozhkovskaya, Bombay Lectures on Highest Weight Representations of Infinite Dimensional Lie Algebras, second edition, World Scientific, 2013](https://doi.org/10.1142/8882)

### Witt brackets inherit Jacobi

**Remember:** The complex Witt algebra is the derivations of ℂ\[z, z⁻¹\] under the operator commutator DE − ED.

*True by definition.* MSC 17B66 (Lie algebras of vector fields and related (super) algebras). arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The complex Witt algebra is the space of complex-linear derivations of ℂ\[z,z⁻¹\], the linear maps D with D(fg) = D(f)g + fD(g). Its bracket is the commutator DE − ED of operators.

**Problem.** The bracket on the complex Witt algebra obeys the Jacobi identity.

**How the definition helps.** For commutators in an associative algebra of operators, the Jacobi sum expands into terms that cancel in pairs (our own). It remains only to check that a commutator of derivations is again a derivation (our own).

**Wikipedia:** [Witt algebra](https://en.wikipedia.org/wiki/Witt_algebra). It says: “the Lie algebra of derivations of the ring C\[z,z⁻¹\].”

**Sources:** none listed.

### Realizations of singular Cartan matrices keep simple roots linearly independent

**Remember:** A realization of an n×n rank-r Cartan matrix C is a complex space 𝔥 of dimension 2n − r with independent hᵢ and αⱼ satisfying αⱼ(hᵢ) = cᵢⱼ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 17B67 (Kac-Moody (super)algebras; extended affine Lie algebras; toroidal Lie algebras), 17B22. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A realization of an n×n generalized Cartan matrix C of rank r is a complex space 𝔥 of dimension 2n − r with extra data. The data are independent vectors h₁,…,hₙ in 𝔥 and independent linear forms α₁,…,αₙ on 𝔥 with αⱼ(hᵢ) = cᵢⱼ. The extra n − r dimensions keep the simple roots αⱼ independent even when C is singular.

**Problem.** Every generalized Cartan matrix has a realization, unique up to isomorphism. The Kac–Moody algebra it defines splits into 𝔥 and root spaces, and every root is an integer combination of simple roots with coefficients all of one sign.

**How the definition helps.** Dimension 2n − r is enough for n independent coroots and n independent roots with these pairings, and extending bases gives existence and uniqueness (our own). Independent simple roots give every root a well-defined degree. The Kac–Moody triangular decomposition then gives the root spaces and the sign rule (our own).

**Wikipedia:** [Kac–Moody algebra](https://en.wikipedia.org/wiki/Kac%E2%80%93Moody_algebra). It says: “The vector space 𝔥 has dimension 2n − r … The sets {αᵢ} and {αᵢ∨} are linearly independent”

**Sources:**

- [Moody, R. V. (1967). Lie algebras associated with generalized Cartan matrices. Bulletin of the AMS 73, 217–222.](https://doi.org/10.1090/S0002-9904-1967-11688-4)
- [Kac, V. G. (1968). Simple irreducible graded Lie algebras of finite growth. Mathematics of the USSR-Izvestiya 2.](https://doi.org/10.1070/IM1968v002n06ABEH000729)

### The Sugawara construction makes conformal weights Casimir eigenvalues

**Remember:** At level k ≠ −h∨, the Sugawara operators Lₙ sum normal-ordered orthonormal affine mode pairs :Jᵃₘ Jᵃₙ₋ₘ: divided by 2(k + h∨).

*True by definition.* MSC 17B67 (Kac-Moody (super)algebras; extended affine Lie algebras; toroidal Lie algebras), 17B68, 81R10. arXiv math.RT, math-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let 𝔤 be a simple Lie algebra with dual Coxeter number h∨ and an orthonormal basis Jᵃ for the normalized invariant form. At level k ≠ −h∨ the Sugawara operators are Lₙ = (1/(2(k+h∨))) Σₐ Σₘ :Jᵃₘ Jᵃₙ₋ₘ:, where Jᵃₘ = Jᵃ ⊗ tᵐ acts through the affine Lie algebra. Normal ordering :…: moves modes of positive index to the right.

**Problem.** On the lowest space of a level k highest-weight module with highest weight λ, L₀ acts by the scalar (λ, λ + 2ρ)/(2(k + h∨)). Here ρ is half the sum of the positive roots, and this scalar is the conformal weight of the primary field.

**How the definition helps.** The Sugawara L₀ is quadratic in the currents, not an abstract Virasoro generator, so its value on the lowest space is a direct computation (our own). Every mode Jᵃₘ with m &gt; 0 kills the lowest space, so only (1/(2(k+h∨))) Σₐ Jᵃ₀Jᵃ₀ survives (our own). That sum is the Casimir element divided by 2(k+h∨), and the Casimir acts by (λ, λ + 2ρ). The work moves into proving that the Lₙ satisfy the Virasoro relations, which needs k ≠ −h∨.

**Wikipedia:** [Wess–Zumino–Witten model](https://en.wikipedia.org/wiki/Wess%E2%80%93Zumino%E2%80%93Witten_model). It says: “An affine primary field is also a primary field for the Virasoro algebra that results from the Sugawara construction.”

**Sources:**

- [Victor Kac, Vertex algebras for beginners, AMS University Lecture Series 10 (1998)](https://doi.org/10.1090/ulect/010)

### Coset Virasoro operators inherit unitarity, giving the unitary discrete series

**Remember:** On the tensor product of level-k and level-1 affine sl₂ modules, coset Virasoro operators are Lₙ = Lₙ⁽ᵏ⁾ + Lₙ⁽¹⁾ − Lₙ⁽ᵏ⁺¹⁾.

*True by definition.* MSC 17B68 (Virasoro and related algebras), 81R10, 17B67. arXiv math-ph, math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Take unitary highest-weight representations of affine sl₂ at levels k and 1. Their tensor product carries the diagonal action at level k + 1. The coset Virasoro operators are Lₙ = Lₙ⁽ᵏ⁾ + Lₙ⁽¹⁾ − Lₙ⁽ᵏ⁺¹⁾, differences of Sugawara operators.

**Problem.** For every positive integer k, the Virasoro algebra has unitary highest-weight representations with central charge c = 1 − 6/((k+2)(k+3)). Every lowest weight h allowed by the Friedan–Qiu–Shenker conditions occurs.

**How the definition helps.** The coset operators commute with the diagonal currents, so they act on the multiplicity spaces of the diagonal decomposition (our own). They inherit from the Sugawara operators the property that Lₙ is adjoint to L₋ₙ for a positive definite inner product, which is unitarity. The central charges subtract to 3k/(k+2) + 1 − 3(k+1)/(k+3) = 1 − 6/((k+2)(k+3)) (our own). The work moves into the commutation with diagonal currents and into branching rules that show which h occur.

**Wikipedia:** [Vertex operator algebra](https://en.wikipedia.org/wiki/Vertex_operator_algebra). It says: “the embedding of SU(2) at level k+1 into the tensor product of two SU(2) algebras at levels k and 1 yields the Virasoro discrete series with p=k+2, q=k+3, and this was used to prove their existence in the 1980s.”

**Sources:**

- [Peter Goddard, Adrian Kent, David Olive, Unitary representations of the Virasoro and super-Virasoro algebras, Communications in Mathematical Physics 103 (1986)](https://doi.org/10.1007/BF01464283)

### Borcherds' three-index identity contains the commutator and associativity formulas

**Remember:** Borcherds' identity equates Σᵢ C(m,i)(u(q+i)v)(m+n−i)w to Σᵢ (−1)ⁱC(q,i)\[u(m+q−i)v(n+i)w − (−1)<sup>q</sup> v(n+q−i)u(m+i)w\] for vertex modes u(k).

*True by definition.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures). arXiv math.QA, math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Write u(k) for the coefficient of z⁻ᵏ⁻¹ in the field Y(u,z) of a vertex algebra, and C(m,i) for binomial coefficients. Borcherds' identity says Σᵢ C(m,i) (u(q+i)v)(m+n−i)w = Σᵢ (−1)ⁱ C(q,i) \[u(m+q−i)v(n+i)w − (−1)<sup>q</sup> v(n+q−i)u(m+i)w\] for all integers m, n, q. This one identity can serve as the main axiom.

**Problem.** In every vertex algebra the modes satisfy the commutator formula \[u(m), v(n)\] = Σᵢ≥₀ C(m,i) (u(i)v)(m+n−i). They also satisfy the associativity formula (u(q)v)(n) = Σᵢ≥₀ (−1)ⁱ C(q,i) \[u(q−i)v(n+i) − (−1)<sup>q</sup> v(n+q−i)u(i)\].

**How the definition helps.** Put q = 0: C(0,i) vanishes unless i = 0, so the right side becomes u(m)v(n)w − v(n)u(m)w, which is the commutator formula (our own). Put m = 0 instead: the left side becomes the single term (u(q)v)(n)w, which is the associativity formula (our own). The work moves into the theorem that Borcherds' identity is equivalent to the usual axioms with locality (our own summary).

**Wikipedia:** [Vertex operator algebra](https://en.wikipedia.org/wiki/Vertex_operator_algebra). It says: “He later gave a more expansive version that is equivalent but easier to use: for any u,v,w∈V and integers m,n,q we have”

**Sources:**

- [Richard Borcherds, Vertex algebras, Kac-Moody algebras, and the Monster, PNAS 83 (1986)](https://doi.org/10.1073/pnas.83.10.3068)
- [Victor Kac, Vertex algebras for beginners, AMS University Lecture Series 10 (1998)](https://doi.org/10.1090/ulect/010)

### Defining commutants by regular products makes them vertex subalgebras

**Remember:** The commutant C(V, S) consists of all v ∈ V with Y(s, z)v ∈ V\[\[z\]\], equivalently s(n)v = 0 for all s ∈ S and n ≥ 0.

*True by definition.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81R10. arXiv math.QA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let V be a vertex algebra and S ⊂ V a subset. The commutant C(V,S) consists of the v ∈ V with Y(s,z)v ∈ V\[\[z\]\] for every s ∈ S. In modes, s(n)v = 0 for all s ∈ S and all n ≥ 0.

**Problem.** The commutant C(V,S) contains the vacuum and is closed under all products a(m)b, so it is a vertex subalgebra of V. Its fields commute with the fields of S.

**How the definition helps.** Take a, b in the commutant and n ≥ 0. The commutator formula gives s(n)(a(m)b) = a(m)(s(n)b) + Σᵢ C(n,i)(s(i)a)(n+m−i)b, and both terms vanish (our own). The same formula makes every bracket \[s(n), a(m)\] zero, so the fields commute (our own). All the work is in the commutator formula, which follows from locality.

**Wikipedia:** [Vertex operator algebra](https://en.wikipedia.org/wiki/Vertex_operator_algebra). It says: “This turns out to be a vertex subalgebra, with Y, T, and identity inherited from V.”

**Sources:**

- [Peter Goddard, Adrian Kent, David Olive, Unitary representations of the Virasoro and super-Virasoro algebras, Communications in Mathematical Physics 103 (1986)](https://doi.org/10.1007/BF01464283)

### Locality and translation give skew symmetry

**Remember:** A vertex algebra has vacuum 1, translation T, and fields Y(u, z) with (z − w)ᴺ\[Y(u,z), Y(v,w)\] = 0, \[T, Y\] = ∂Y/∂z, T1 = 0, and Y(u,z)1 regular with constant term u.

*True by definition.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA, math-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A vertex algebra is a space with a vacuum vector 1, an operator T, and for each state u a series Y(u,z) of operators, with three axioms. Locality: (z − w)ᴺ\[Y(u,z),Y(v,w)\] = 0 for some N ≥ 0. Translation and creation: \[T,Y(u,z)\] = ∂Y(u,z)/∂z, T1 = 0, and Y(u,z)1 has no negative powers and constant term u.

**Problem.** For all states u,v in a complex vertex algebra, skew symmetry gives Y(u,z)v = exp(zT)Y(v,−z)u.

**How the definition helps.** Apply locality to the vacuum and use Y(a,w)1 = exp(wT)a (our own). Translation covariance rewrites the reversed product as exp(zT)Y(v,w − z)u (our own). After clearing poles, set w = 0 and cancel the common power of z (our own).

**Wikipedia:** [Vertex operator algebra](https://en.wikipedia.org/wiki/Vertex_operator_algebra). It says: “(skew-symmetry) Y(u,z)v=eᶻᵀY(v,−z)u”

**Sources:**

- [Frenkel and Ben-Zvi, Vertex Algebras and Algebraic Curves](https://doi.org/10.1090/surv/088)

### One character forces modular invariance

**Remember:** A holomorphic vertex operator algebra has V as its only simple module, with character q<sup>(−c/24)</sup> ∑ₙ dim(Vₙ)qⁿ.

*Rules out counterexamples.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA, math-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A holomorphic vertex operator algebra is a vertex operator algebra V, with standard finiteness conditions that we omit, whose only simple module is V itself. Its character is q<sup>(−c/24)</sup> ∑ₙ dim(Vₙ)qⁿ, with q = exp(2πiτ), Vₙ the weight-n part and c the central charge.

**Problem.** If a holomorphic vertex operator algebra has central charge divisible by 24, its character is invariant under the modular group.

**How the definition helps.** Zhu’s theorem makes the span of simple characters a modular representation, and here that span is one-dimensional, so each element acts by a scalar. Translation τ ↦ τ+1 multiplies the character by exp(−2πic/24), which is 1 when 24 divides c but not for the E₈ lattice algebra with c = 8 (our own). In the abelian image, S² = (ST)³ gives S = T⁻³, so inversion also acts trivially (our own).

**Paper or page:** [Character Vectors of Strongly Regular Vertex Operator Algebras](https://arxiv.org/abs/2111.04616v3), [Character Vectors of Strongly Regular Vertex Operator Algebras](https://arxiv.org/abs/2111.04616v3). It says: “Then 𝔠𝔥\[V\] is a right Γ-submodule of 𝔉.”

**Sources:**

- [Cameron Franc, Geoffrey Mason, Character Vectors of Strongly Regular Vertex Operator Algebras](https://arxiv.org/abs/2111.04616v3)
- [Yongchang Zhu, Modular invariance of characters of vertex operator algebras](https://doi.org/10.1090/s0894-0347-96-00182-8)
- [Chongying Dong, Vertex Algebras Associated with Even Lattices](https://doi.org/10.1006/jabr.1993.1217)

### Regular fields make commutative vertex algebras commutative rings with derivation

**Remember:** A vertex algebra is commutative when every field Y(u, z) has no negative z-powers, equivalently all fields commute.

*True by definition.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 13N15. arXiv math.QA, math.AC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A vertex algebra is commutative if every field Y(u,z) has no negative powers of z, so Y(u,z)v lies in V\[\[z\]\] for all u and v. Equivalently, all fields commute with each other.

**Problem.** Commutative vertex algebras are the same as commutative unital algebras with a derivation. The product is uv = u(−1)v, the unit is the vacuum and the derivation is T; conversely Y(u,z)v = (exp(zT)u)·v defines the fields.

**How the definition helps.** With no poles, all modes commute by the commutator formula, and the associativity formula at q = −1 gives (uv)w = u(vw) (our own). Skew symmetry at z = 0 gives uv = vu, and translation makes T a derivation (our own). For the converse, the fields Y(u,z)v = (exp(zT)u)·v satisfy the vacuum and translation axioms and commute, so locality holds (our own). The work sits in the skew symmetry and associativity theorems.

**Wikipedia:** [Vertex operator algebra](https://en.wikipedia.org/wiki/Vertex_operator_algebra). It says: “Hence the commutative vertex algebra equips V with the structure of a commutative unital algebra with derivation.”

**Sources:**

- [Richard Borcherds, Vertex algebras, Kac-Moody algebras, and the Monster, PNAS 83 (1986)](https://doi.org/10.1073/pnas.83.10.3068)
- [Edward Frenkel, David Ben-Zvi, Vertex Algebras and Algebraic Curves, AMS Mathematical Surveys and Monographs 88 (2004)](https://doi.org/10.1090/surv/088)

### The universal Virasoro vertex algebra turns conformal vectors into homomorphisms

**Remember:** The universal Virasoro vertex algebra Vir<sub>c</sub> is the left-adjoint vertex algebra of one generator L with \[L\_λ L\] = (∂ + 2λ)L + (c/12)λ³.

*True by definition.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 17B68. arXiv math.QA, math.RT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A Lie conformal algebra keeps only the singular part of operator products, recorded by a λ-bracket. The Virasoro conformal algebra has one generator L with \[L\_λ L\] = (∂ + 2λ)L + (c/12)λ³. The universal Virasoro vertex algebra Vir<sub>c</sub> is its image under the left adjoint of the forgetful functor from vertex algebras.

**Problem.** Vertex algebra maps from Vir<sub>c</sub> to a vertex algebra V correspond to certain vectors ω ∈ V. These are the ω with ω(0)ω = Tω, ω(1)ω = 2ω, ω(2)ω = 0, ω(3)ω = (c/2)𝟏 and ω(j)ω = 0 for j ≥ 4.

**How the definition helps.** The λ-bracket records the products ω(j)ω with j ≥ 0. So the conditions say that L ↦ ω is a map of Lie conformal algebras (our own). The adjunction turns such maps into vertex algebra maps from Vir<sub>c</sub>. The work moves into building the left adjoint, whose basis theorem identifies Vir<sub>c</sub> with an induced Virasoro vacuum module.

**Wikipedia:** [Vertex operator algebra](https://en.wikipedia.org/wiki/Vertex_operator_algebra). It says: “There is a functor from vertex algebras to Lie conformal algebras that forgets the regular part of OPEs, and it has a left adjoint, called the "universal vertex algebra" functor.”

**Sources:**

- [Victor Kac, Vertex algebras for beginners, AMS University Lecture Series 10 (1998)](https://doi.org/10.1090/ulect/010)

### Truncation excludes evaluation modules

**Remember:** A 𝔤̂-module has level k if the central element acts as k, and is restricted when x ⊗ tⁿ kills each vector for all large n.

*Rules out counterexamples.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures). arXiv math.QA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let 𝔤̂ be the loop algebra 𝔤 ⊗ ℂ\[t,t⁻¹\] of a finite-dimensional complex simple Lie algebra 𝔤, extended by one central element. A 𝔤̂-module has level k if the central element acts by k. It is restricted if, for each x in 𝔤 and each vector w, the modes x⊗tⁿ kill w for all large n.

**Problem.** The universal affine vertex algebra of level k is generated by the currents x(z) = ∑ₙ (x⊗tⁿ)z<sup>(−n−1)</sup> for x in 𝔤. Its modules are exactly the restricted 𝔤̂-modules of level k, through the action of the modes x⊗tⁿ.

**How the definition helps.** In a module of a vertex algebra, each generating series must be a field, which means that its high modes kill each vector. For the currents this is exactly the restricted condition (our own). Affine reconstruction then extends each restricted level-k action uniquely to the whole vertex algebra (our own). An evaluation module at t = 1 is not restricted, because there x⊗tⁿ acts by the same operator for every n (our own).

**Paper or page:** [A unified construction of vertex algebras from infinite-dimensional Lie algebras](https://arxiv.org/abs/2203.16744v1). It says: “Γσ-equivariant φε-coordinated quasi Vℒ̂(𝔟)-modules are exactly restricted ℒ̂(𝔟,σ)-modules.”

**Sources:**

- [Fulin Chen, Xiaoling Liao, Shaobin Tan, Qing Wang, A unified construction of vertex algebras from infinite-dimensional Lie algebras](https://arxiv.org/abs/2203.16744v1)
- [Edward Frenkel and David Ben-Zvi, Vertex Algebras and Algebraic Curves](https://doi.org/10.1090/surv/088)

### Unimodularity removes extra modules

**Remember:** An even positive definite lattice L is unimodular when it equals its dual lattice of real-span vectors pairing integrally with L.

*Rules out counterexamples.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA, math-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An even positive definite lattice L is unimodular if it equals its dual lattice. The dual lattice is the set of vectors in the real span of L that pair integrally with all of L.

**Problem.** An even positive definite lattice gives a holomorphic vertex operator algebra exactly when it is unimodular. Here holomorphic means that the vacuum module is the only simple module with finite-dimensional weight spaces and weights bounded below.

**How the definition helps.** Dong’s classification gives one simple module for each coset of L in its dual lattice, with L itself giving the vacuum module (our own). So the vacuum module is the only one exactly when the dual lattice equals L (our own). For L = ℤα with α² = 2, the vector α/2 lies in the dual lattice and gives a second module (our own).

**Wikipedia:** [Vertex operator algebra](https://en.wikipedia.org/wiki/Vertex_operator_algebra). It says: “Lattice vertex algebras are canonically attached to double covers of even integral lattices”

**Sources:**

- [Frenkel and Ben-Zvi, Vertex Algebras and Algebraic Curves](https://doi.org/10.1090/surv/088)
- [Chongying Dong, Vertex Algebras Associated with Even Lattices](https://doi.org/10.1006/jabr.1993.1217)

### Zero modes make V/TV a Lie algebra in every vertex algebra

**Remember:** In a vertex algebra, the zero mode u(0) is the residue coefficient of z⁻¹ in Y(u, z), giving the bracket \[u, v\] = u(0)v.

*True by definition.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 17B65. arXiv math.QA, math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let V be a vertex algebra with translation operator T, and write u(k) for the coefficient of z⁻ᵏ⁻¹ in Y(u,z). The zero mode of u is u(0), and the bracket is \[u,v\] = u(0)v, the residue of Y(u,z)v.

**Problem.** The bracket \[u,v\] = u(0)v is well defined on the quotient V/TV and makes it a Lie algebra. The map u ↦ u(0) is a representation of this Lie algebra on V.

**How the definition helps.** Borcherds' commutator formula with both indices zero reads \[u(0), v(0)\] = (u(0)v)(0). This is the Jacobi identity for the bracket, and it shows that u ↦ u(0) preserves brackets. Translation gives (Tu)(0) = 0 and u(0)Tv = T(u(0)v), so the bracket and the representation are defined on V/TV (our own). Skew symmetry of fields gives u(0)v + v(0)u ∈ TV, so the bracket is antisymmetric on V/TV (our own).

**Wikipedia:** [Vertex operator algebra](https://en.wikipedia.org/wiki/Vertex_operator_algebra). It says: “Borcherds formulated the notion of vertex algebra by axiomatizing the relations between the lattice vertex operators, producing an algebraic structure that allows one to construct new Lie algebras by following Frenkel's method.”

**Sources:**

- [Richard Borcherds, Vertex algebras, Kac-Moody algebras, and the Monster, PNAS 83 (1986)](https://doi.org/10.1073/pnas.83.10.3068)

### Parity signs give the supercommutator its Jacobi identity

**Remember:** In a modulo-two graded associative algebra, the supercommutator is \[x, y\] = xy − (−1)ⁱʲyx for parities i, j, extended bilinearly.

*Rules out counterexamples. Confidence: medium.* MSC 17B70 (Graded Lie (super)algebras). arXiv math.RA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In an associative algebra graded modulo two, the supercommutator of homogeneous x and y of parities i and j is \[x,y\] = xy − (−1)ⁱʲyx, extended bilinearly. The sign makes the bracket of two odd elements the anticommutator xy + yx, which is symmetric, as a Lie superalgebra requires (our own).

**Problem.** Over a field of characteristic zero, the supercommutator defines a Lie superalgebra on any associative algebra graded by parity.

**How the definition helps.** Expanding the signed Jacobi identity with associativity, each product of three factors appears twice with opposite signs, so the sum is zero (our own). The ordinary commutator fails in 2×2 matrices with off-diagonal matrices odd (our own). There \[E₁₂,E₂₁\] = E₁₁ − E₂₂ is nonzero and changes sign under exchange, but odd inputs need a symmetric bracket (our own).

**Paper or page:** [Superalgebras with Homogeneous structures of Lie type](https://arxiv.org/abs/2407.00618). It says: “Any Super-associative superalgebra is a Super-Lie admissible superalgebra.”

**Sources:** none listed.

### The Jacobi sum kills cubes

**Remember:** A commutative algebra is Jacobi–Jordan when its Jacobi sum (xy)z + (yz)x + (zx)y vanishes identically, where x³ = (xx)x.

*True by definition.* MSC 17C05 (Identities and free Jordan structures). arXiv math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A commutative algebra, not assumed associative, is Jacobi–Jordan if (xy)z + (yz)x + (zx)y = 0 for all x,y,z. The left side is its Jacobi sum, and the cube of x is x³ = (xx)x.

**Problem.** A commutative algebra over a field of characteristic other than two or three is Jacobi–Jordan exactly when x³ = 0 for every x.

**How the definition helps.** Setting all inputs equal gives 3x³ = 0, and 3 is invertible (our own). Conversely, (x+y+z)³ − (x+y)³ − (y+z)³ − (z+x)³ + x³ + y³ + z³ equals twice the Jacobi sum, and 2 is invertible (our own).

**Paper or page:** [Cohomology and deformations of Jacobi-Jordan algebras](https://arxiv.org/abs/2109.12364v1). It says: “such that x³ = 0, ∀ x ∈ J.”

**Sources:**

- [Amir Baklouti, Said Benayadi, Abdenacer Makhlouf, Sabeur Mansour. Cohomology and deformations of Jacobi-Jordan algebras, Proposition 2.](https://arxiv.org/abs/2109.12364v1)
- [Dietrich Burde and Alice Fialowski. Jacobi–Jordan algebras (2014).](https://doi.org/10.1016/j.laa.2014.07.034)

### Quadratic operators produce inner ideals

**Remember:** A quadratic Jordan algebra J has operators Q(a) obeying Q(Q(a)b) = Q(a)Q(b)Q(a), and an inner ideal B satisfies Q(b)c ∈ B for b ∈ B, c ∈ J.

*True by definition.* MSC 17C10 (Structure theory for Jordan algebras). arXiv math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A quadratic Jordan algebra J has an operator Q(a) for each element a, modeled on the sandwich c ↦ aca. Its axioms include the fundamental formula Q(Q(a)b) = Q(a)Q(b)Q(a). A subspace B is an inner ideal if Q(b)c lies in B for every b in B and c in J.

**Problem.** For every a in a quadratic Jordan algebra, the image of Q(a) is an inner ideal.

**How the definition helps.** For b′ = Q(a)b, the formula gives Q(b′)c = Q(a)(Q(b)Q(a)c), which lies in the image of Q(a) (our own). Starting from a binary Jordan product, one would first have to prove the fundamental formula (our own).

**Wikipedia:** [Quadratic Jordan algebra](https://en.wikipedia.org/wiki/Quadratic_Jordan_algebra). It says: “For given b, the image of Q(b) is an inner ideal”

**Sources:** none listed.

### Alternating associators force flexibility

**Remember:** An algebra is alternative when its associator (x, y, z) = (xy)z − x(yz) vanishes whenever any two inputs agree.

*Rules out counterexamples.* MSC 17D05 (Alternative rings). arXiv math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An algebra is alternative if its associator (x,y,z) = (xy)z − x(yz) is alternating, meaning it vanishes whenever two of its three inputs are equal. The usual left and right laws, (x,x,y) = 0 and (y,x,x) = 0, already give this.

**Problem.** Every alternative algebra satisfies (xy)x = x(yx), even in characteristic two.

**How the definition helps.** Flexibility (xy)x = x(yx) is the case (x,y,x) = 0 of equal first and third inputs. From the two laws, linearizing the right law gives (x,y,x) = −(x,x,y), which the left law makes zero, with no division by 2 (our own).

**Wikipedia:** [Alternative algebra](https://en.wikipedia.org/wiki/Alternative_algebra). It says: “By definition, a multilinear map is alternating if it vanishes whenever two of its arguments are equal.”

**Sources:** none listed.

### Artin’s theorem reverses unit products

**Remember:** A unital algebra is alternative when any two elements generate an associative subalgebra, where a unit has a two-sided inverse.

*True by definition.* MSC 17D05 (Alternative rings). arXiv math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A unital algebra is alternative if any two elements generate an associative subalgebra. By Artin’s theorem, this is equivalent to x(xy) = (xx)y and (yx)x = y(xx) for all x,y (our own). A unit is an element with a two-sided inverse.

**Problem.** In a finite-dimensional unital alternative algebra over a field, a product of two units is a unit. Its inverse is the product of their inverses in reverse order.

**How the definition helps.** Inside the associative subalgebra generated by units u, v and 1, the inverse of uv is v⁻¹u⁻¹, provided u⁻¹ and v⁻¹ lie there (our own). Finite dimension gives this (our own). Left multiplication by u is injective on the subalgebra generated by u and 1, hence onto. So some w there has uw = 1, and w equals u⁻¹ (our own).

**Wikipedia:** [Alternative algebra](https://en.wikipedia.org/wiki/Alternative_algebra). It says: “If x and y are invertible then xy is also invertible with inverse (xy)⁻¹ = y⁻¹x⁻¹.”

**Sources:** none listed.

### Commutative alternative algebras associate without three-torsion

**Remember:** An algebra is alternative when (x, y, z) = (xy)z − x(yz) vanishes on repeated inputs, and has no three-torsion when 3a = 0 forces a = 0.

*Rules out counterexamples.* MSC 17D05 (Alternative rings). arXiv math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An algebra is alternative if its associator (x,y,z) = (xy)z − x(yz) vanishes whenever two inputs agree, so it changes sign under any swap of two inputs. Its additive group has no three-torsion if 3a = 0 forces a = 0.

**Problem.** A commutative alternative algebra without additive three-torsion is associative.

**How the definition helps.** Commutativity makes the cyclic sum (x,y,z) + (y,z,x) + (z,x,y) vanish, and alternation makes its three terms equal, so 3(x,y,z) = 0 (our own). Without three-torsion every associator then vanishes (our own). In characteristic three, take the commutative algebra with basis x,y,z,u,v,w,t and nonzero products xy = u, yz = v, zx = w, uz = t, wy = −t (our own). It is alternative, yet (x,y,z) = t (our own).

**Paper or page:** [Cubic norm pairs and hermitian cubic norm structures](https://arxiv.org/abs/2501.10426). It says: “For each a,b,c ∈ K, we have 3((ab)c − a(bc)) = 0. Hence, K is associative if K has no 3-torsion.”

**Sources:**

- [Cubic norm pairs and hermitian cubic norm structures](https://arxiv.org/abs/2501.10426)

### Pre-Lie left multiplication preserves brackets

**Remember:** A bilinear product is left pre-Lie when left multiplications L(x)z = xz satisfy \[L(x), L(y)\] = L(xy − yx).

*True by definition.* MSC 17D25 (Lie-admissible algebras). arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a bilinear product on a vector space, let L(x) be left multiplication z ↦ xz. The product is left pre-Lie if \[L(x),L(y)\] = L(xy − yx) for all x,y, so left multiplication turns the commutator bracket into the operator commutator.

**Problem.** In a left pre-Lie algebra, the bracket \[x,y\] = xy − yx makes the algebra a Lie algebra. Left multiplication represents it by linear operators whose commutator equals L(\[x,y\]).

**How the definition helps.** The defining equation is exactly the claim that L preserves brackets. Applied to z, it says (x,y,z) = (y,x,z) for the associator (a,b,c) = (ab)c − a(bc) (our own). Expanding the Jacobi sum of xy − yx gives associators that this symmetry cancels in pairs.

**Paper or page:** [Cohomology and Deformations of left-symmetric Rinehart Algebras](https://arxiv.org/abs/2010.00335v5). It says: “Furthermore, the map adᴸ: L → gl(L) with x ↦ Lₓ gives a representation of the Lie algebra (L,\[·,·\]).”

**Sources:**

- [A. Ben Hassine, T. Chtioui, M. Elhamdadi, S. Mabrouk. Cohomology and Deformations of left-symmetric Rinehart Algebras, Lemma 2.2.](https://arxiv.org/abs/2010.00335v5)

### Dendriform sums are associative

**Remember:** A dendriform dialgebra has products ≺, ≻ with x∗y = x≺y + x≻y obeying (x≺y)≺z = x≺(y∗z), (x≻y)≺z = x≻(y≺z), and (x∗y)≻z = x≻(y≻z).

*True by definition.* MSC 17A30 (Nonassociative algebras satisfying other identities). arXiv math.RA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A dendriform dialgebra is a vector space with two bilinear products ≺ and ≻, whose sum is written x ∗ y = x ≺ y + x ≻ y. They obey three laws: (x≺y)≺z = x≺(y∗z), (x≻y)≺z = x≻(y≺z) and (x∗y)≻z = x≻(y≻z).

**Problem.** The sum of the two dendriform operations is associative.

**How the definition helps.** The three left sides add up to (x∗y)∗z, and the three right sides add up to x∗(y∗z) (our own). So adding the three laws gives (x∗y)∗z = x∗(y∗z) (our own).

**nLab:** [dendriform algebra](https://ncatlab.org/nlab/show/dendriform+algebra). It says: “The sum of the two binary operations is an associative operation.”

**Sources:**

- [Jean-Louis Loday. Dialgebras (2001).](https://doi.org/10.1007/3-540-45328-8_2)

### The free dendriform algebra on one generator has the planar binary trees as a basis

**Remember:** A dendriform algebra obeys (x≺y)≺z = x≺(y∗z), (x≻y)≺z = x≻(y≺z), (x∗y)≻z = x≻(y≻z) for x∗y = x≺y+x≻y, and a planar binary tree gives two upper branches per inner vertex.

*Makes the theorem clean to state or prove.* MSC 17A30 (Nonassociative algebras satisfying other identities), 18M70, 05C05. arXiv math.RA, math.QA. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A dendriform algebra is a vector space with two bilinear products ≺ and ≻ such that, with x ∗ y = x ≺ y + x ≻ y, (x ≺ y) ≺ z = x ≺ (y ∗ z), (x ≻ y) ≺ z = x ≻ (y ≺ z) and (x ∗ y) ≻ z = x ≻ (y ≻ z). The three relations add up to the associativity of ∗. Example: with I(f) the integral of f from 0 to x, put f ≺ g = f·I(g) and f ≻ g = I(f)·g on continuous functions. A planar binary tree is a rooted tree drawn in the plane in which each inner vertex has two branches above it.

**Problem.** Loday's theorem: the free dendriform algebra on one generator has a basis indexed by the planar binary trees with at least one inner vertex. Its part of degree n, which the products of n copies of the generator span, has dimension the Catalan number (2n)!/(n!(n+1)!). The first values are 1, 2, 5, 14. The free associative algebra on one generator has dimension 1 in each degree.

**How the definition helps.** The relations bring every product to a normal form, and the normal forms are the trees (our own account). Call the generator a. A tree with left part l and right part r stands for l ≻ a ≺ r, with empty parts left out; the second relation says that this needs no brackets, and the other two rewrite every other product. In degree 3 there are 8 products and 3 independent relations, which leaves 5 (our own count). The work is to show that the trees are independent. Loday defines ≺ and ≻ on trees by grafting and checks the relations.

**Paper or page:** [Dialgebras](https://arxiv.org/abs/math/0102053). It says: “The sum of these two operations defines a new operation which is associative. The free dendriform algebra can be described in terms of planar binary trees.”

**Sources:**

- [J.-L. Loday, Dialgebras, in Dialgebras and Related Operads, Lecture Notes in Mathematics 1763, Springer, 2001, 7–66](https://doi.org/10.1007/3-540-45328-8_2)

### Zinbiel symmetrization is associative

**Remember:** A Zinbiel algebra has a bilinear product satisfying (xy)z = x(yz + zy), with symmetrized product x ∗ y = xy + yx.

*Rules out counterexamples.* MSC 17A30 (Nonassociative algebras satisfying other identities). arXiv math.RA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Zinbiel algebra has a bilinear product with (xy)z = x(yz + zy), so a product grouped on the left becomes a sum over both orders on the right. Its symmetrized product is x∗y = xy + yx.

**Problem.** The symmetrized product of a Zinbiel algebra is commutative and associative.

**How the definition helps.** With the Zinbiel rule, both (x∗y)∗z and x∗(y∗z) expand to x(yz+zy) + y(zx+xz) + z(xy+yx), and ∗ is commutative by construction (our own). The original product need not be associative (our own). Over ℚ, take basis a,b,c with nonzero products aa = b, ab = c, ba = 2c. Then the rule holds, but (aa)a = 2c and a(aa) = c (our own).

**nLab:** [Zinbiel algebra](https://ncatlab.org/nlab/show/Zinbiel+algebra). It says: “A Zinbiel algebra or dual Leibniz algebra (in Vec) is a nonassociative algebra with a product satisfying (xy)z = x(zy + yz),”

**Paper or page:** [On Ternary F-manifold Algebras and their Representations](https://arxiv.org/abs/2212.13600). It says: “Then (A,·) is a commutative associative algebra, where x·y = x⋄y + y⋄x.”

**Sources:** none listed.

### Leibniz deformation maps give complements

**Remember:** In G ⊕ H with projections p, q, a map r: H → G with graph s(u) = r(u) + u is a Leibniz deformation map when p(\[s(u), s(v)\]) = r(q(\[s(u), s(v)\])).

*True by definition.* MSC 17A32 (Leibniz algebras). arXiv math.RA. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** Split a left Leibniz algebra as a vector space G ⊕ H, with projections p onto G and q onto H. For a linear map r from H to G, put s(u) = r(u) + u, a point of the graph of r. Then r is a deformation map if p(\[s(u),s(v)\]) = r(q(\[s(u),s(v)\])) for all u,v in H.

**Problem.** Deformation maps correspond one-to-one to the subalgebras that are vector space complements of G.

**How the definition helps.** The equation says that the bracket of two graph elements is the graph point over its H-component, so the graph is a subalgebra (our own). Conversely, a complement of G projects isomorphically onto H, so it is the graph of exactly one map from H to G (our own).

**Paper or page:** [Deformation maps in proto-twilled Leibniz algebras](https://arxiv.org/abs/2409.18599v2). It says: “A linear map r : h → g is a deformation map if and only if the graph Gr(r) = {(r(u), u) \| u ∈ h} is a subalgebra of the Leibniz algebra (G, \[ , \]).”

**Sources:**

- [Apurba Das, Suman Majhi, Ramkrishna Mandal. Deformation maps in proto-twilled Leibniz algebras, Proposition 4.1.](https://arxiv.org/abs/2409.18599v2)

### Nijenhuis operators preserve deformed products

**Remember:** A linear operator N is Nijenhuis when N(x ∗ y) = N(x)N(y) for the deformed product x ∗ y = N(x)y + xN(y) − N(xy).

*True by definition.* MSC 17A36 (Automorphisms, derivations, other operators (nonassociative rings and algebras)). arXiv math.RA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a linear operator N on an algebra, the deformed product is x ∗ y = N(x)y + xN(y) − N(xy). N is a Nijenhuis operator if N(x ∗ y) = N(x)N(y) for all x,y, which says that N carries the deformed product to the original one.

**Problem.** Let N be a Nijenhuis operator on a left pre-Jacobi–Jordan algebra, a nonassociative algebra given by one identity that we omit. Then x ∗ y is again a left pre-Jacobi–Jordan product, and N is a morphism from the new algebra to the original one.

**How the definition helps.** The morphism claim is the Nijenhuis equation itself. That ∗ is again left pre-Jacobi–Jordan needs the direct check of the source’s Proposition 5.3 (our own summary). Preservation alone only puts the identity defect of ∗ into the kernel of N (our own).

**Paper or page:** [Cohomologies and linear deformations of pre-Jacobi-Jordan algebras](https://arxiv.org/abs/2508.03076v1). It says: “is left pre-Jacobi-Jordan algebra and N is a morphism”

**Sources:**

- [Sylvain Attan, Nabil Oro Djibril. Cohomologies and linear deformations of pre-Jacobi-Jordan algebras, Proposition 5.3.](https://arxiv.org/abs/2508.03076v1)

### Faithful even brackets enable reconstruction

**Remember:** A graded Lie algebra's odd part forms a Lie triple system under T(x, y, z) = \[\[x, y\], z\], and its standard embedding uses span T(x, y, −) as the even part.

*Rules out counterexamples. Confidence: medium.* MSC 17A40 (Ternary compositions). arXiv math.RA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Take a Lie algebra split into even and odd parts, with brackets adding degrees modulo two. Its Lie triple system is the odd part with the triple product T(x,y,z) = \[\[x,y\],z\]. The standard embedding rebuilds a graded Lie algebra from it, with even part the span of the operators T(x,y,−).

**Problem.** The standard embedding recovers the original graded Lie algebra if brackets of odd elements span the even part, which acts faithfully on the odd part. Faithfully means that only zero acts by the zero operator.

**How the definition helps.** When brackets of odd elements span the even part, every even element acts on the odd part as a sum of operators T(x,y,−) (our own). Faithfulness then identifies the even part with the span of these operators (our own). Jacobi then matches the brackets (our own). An abelian graded Lie algebra with nonzero even part fails, since every T vanishes and the rebuilt even part is zero.

**nLab:** [Lie triple system](https://ncatlab.org/nlab/show/Lie+triple+system). It says: “any abelian ℤ/2-graded Lie algebra (hence with vanishing Lie bracket) converted into a Lie triple system and back into a ℤ/2-graded Lie algebra has a zero-dimensional space of even elements.”

**Sources:**

- [Oleg Smirnov, Imbedding of Lie triple systems into Lie algebras (2011)](https://doi.org/10.1016/j.jalgebra.2011.06.011)

### Octonions are associative inside a suitably twisted graded category

**Remember:** Octonions multiply via e<sub>a</sub> e<sub>b</sub> = ω(a,b)e\_(a+b) over ℤ₂³, and the twisted category rescales rebracketing in degrees a, b, c by φ = ω(a,b)ω(a+b,c)/(ω(b,c)ω(a,b+c)).

*True by definition. Confidence: medium.* MSC 17A75 (Composition algebras), 18M05, 18A50. arXiv math.RA, math.QA. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The octonions have a basis e<sub>a</sub> indexed by a in ℤ₂³, with e<sub>a</sub> e<sub>b</sub> = ω(a,b) e\_(a+b) for signs ω (our own). Put φ(a,b,c) = ω(a,b)ω(a+b,c)/(ω(b,c)ω(a,b+c)), which measures their failure of associativity (our own). The twisted category is ℤ₂³-graded real vector spaces, where rebracketing pieces of degrees a,b,c multiplies by φ(a,b,c).

**Problem.** In the category of ℤ₂³-graded real vector spaces with associator φ, the octonions are an associative algebra (a monoid object).

**How the definition helps.** On basis elements, (e<sub>a</sub> e<sub>b</sub>)e<sub>c</sub> = φ(a,b,c) e<sub>a</sub>(e<sub>b</sub> e<sub>c</sub>), so the twisted associativity law holds on the basis by the choice of φ (our own). Bilinearity extends it to all inputs (our own).

**nLab:** [Cayley-Dickson construction](https://ncatlab.org/nlab/show/Cayley-Dickson+construction). It says: “In the case of the octonions, these are better regarded as associative up to a nontrivial cocycle.”

**Sources:**

- [H. Albuquerque, S. Majid, Quasialgebra structure of the octonions, J. Algebra 220 (1999) 188–224](https://doi.org/10.1006/jabr.1998.7850)

### Ihara brackets inherit Jacobi

**Remember:** On the free Lie algebra L on x, y, the Ihara bracket is {a, b} = \[a, b\] + D(a)b − D(b)a for the derivation D(a) sending x ↦ 0 and y ↦ \[y, a\].

*True by definition.* MSC 17B01 (Identities, free Lie (super)algebras), 11M32. arXiv math.NT, math.AG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For a in the free Lie algebra L on x,y, let D(a) be the derivation of L with D(a)x = 0 and D(a)y = \[y,a\]. The Ihara bracket on L is {a,b} = \[a,b\] + D(a)b − D(b)a.

**Problem.** The Ihara bracket satisfies the Jacobi identity.

**How the definition helps.** Pair a with (a, D(a)) in the semidirect product of L with its derivations, where \[(a,D),(b,E)\] = (\[a,b\] + D(b) − E(a), \[D,E\]) (our own). The first coordinate of the bracket of two such pairs is {a,b}, and checking the two generators gives \[D(a),D(b)\] = D({a,b}) (our own). So the pairs form a Lie subalgebra, and the Ihara bracket inherits Jacobi from it (our own).

**Paper or page:** [AGZT-Lectures on formal multiple zeta values](https://arxiv.org/abs/2406.13630). It says: “The pair (𝔣₂, {−,−}) is a Lie algebra.”

**Sources:**

- [Annika Burmester, Niclas Confurius and Ulf Kühn, AGZT-Lectures on formal multiple zeta values](https://arxiv.org/abs/2406.13630)

### Paired derivations prove Ihara Jacobi

**Remember:** On the free Lie algebra on x, y, the Ihara bracket is {f, g} = \[f, g\] + dᶠ(g) − dᵍ(f) where the derivation dᶠ satisfies dᶠ(x) = 0 and dᶠ(y) = \[y, f\].

*True by definition.* MSC 17B01 (Identities, free Lie (super)algebras), 11M32. arXiv math.QA, math.NT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For f in the free Lie algebra on x,y, let dᶠ be the derivation with dᶠ(x) = 0 and dᶠ(y) = \[y,f\]. The Ihara bracket is {f,g} = \[f,g\] + dᶠ(g) − dᵍ(f).

**Problem.** The Ihara bracket satisfies the Jacobi identity.

**How the definition helps.** In the semidirect product of the Lie algebra with its derivations, {f,g} is the first coordinate of the bracket of the pairs (f,dᶠ) and (g,dᵍ) (our own). Checking the generators gives \[dᶠ,dᵍ\] = d of {f,g}, so the pairs (f,dᶠ) form a Lie subalgebra (our own). Jacobi for the Ihara bracket is then Jacobi in that subalgebra, read in the first coordinate (our own).

**Paper or page:** [AGZT-Lectures on formal multiple zeta values](https://arxiv.org/abs/2406.13630v1). It says: “The pair (𝔣₂, {−,−}) is a Lie algebra.”

**Sources:**

- [AGZT-Lectures on formal multiple zeta values](https://arxiv.org/abs/2406.13630v1)

### Category O keeps Verma modules while staying abelian and Noetherian

**Remember:** Category O consists of finitely generated 𝔤-modules summing 𝔥-weight spaces on which positive nilpotent 𝔫 acts locally finitely.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 17B10 (Representations of Lie algebras and Lie superalgebras, algebraic theory (weights)), 17B55. arXiv math.RT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** Fix a finite-dimensional complex semisimple Lie algebra 𝔤 with Cartan subalgebra 𝔥 and positive nilpotent subalgebra 𝔫. Category O consists of the finitely generated 𝔤-modules that are sums of 𝔥-weight spaces and on which 𝔫 acts locally finitely. Locally finitely means that every vector lies in a finite-dimensional 𝔫-submodule.

**Problem.** Category O is an abelian category with enough projectives, and it contains all Verma modules and all finite-dimensional modules. Every object is Noetherian and has finite-dimensional weight spaces.

**How the definition helps.** Each condition passes to submodules, quotients and finite sums, using that U(𝔤) is Noetherian, so the category is abelian and its objects are Noetherian (our own). Verma modules and finite-dimensional modules visibly satisfy all three conditions (our own). The Bernstein–Gelfand–Gelfand theory supplies finite-dimensional weight spaces and enough projectives (our own).

**Wikipedia:** [Category O](https://en.wikipedia.org/wiki/Category_O), [Verma module](https://en.wikipedia.org/wiki/Verma_module). It says: “Each module in category O has finite-dimensional weight spaces. … Each module in category O is a Noetherian module. … O is an abelian category.”

**Sources:**

- [Bernstein, I. N., Gelfand, I. M., Gelfand, S. I. (1976). Category of 𝔤-modules. Functional Analysis and Its Applications 10, 87–92.](https://doi.org/10.1007/BF01077933)
- [Humphreys, J. E. (2008). Representations of Semisimple Lie Algebras in the BGG Category 𝒪. Graduate Studies in Mathematics 94, AMS.](https://doi.org/10.1090/gsm/094)

### The five-cycle gives associator reversal

**Remember:** The five-cycle condition sets Φ(t₁₂,t₂₃)⋯Φ(t₄₅,t₅₁) = 1 for five-vertex edges tᵢⱼ with zero vertex sums and commuting disjoint edges.

*True by definition.* MSC 17B37 (Quantum groups (quantized enveloping algebras) and related deformations). arXiv math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take a group-like series Φ(a,b) over a field of characteristic zero in two noncommuting letters, equal to 1 modulo commutators, so Φ(a,0) = Φ(0,b) = 1 (our own). On five vertices use edge generators tᵢⱼ = tⱼᵢ, with zero sum of the edges at each vertex and commuting disjoint edges. The five-cycle condition is Φ(t₁₂,t₂₃)Φ(t₃₄,t₄₅)Φ(t₅₁,t₁₂)Φ(t₂₃,t₃₄)Φ(t₄₅,t₅₁) = 1 (our own).

**Problem.** Every such solution satisfies Φ(x,y)Φ(y,x) = 1.

**How the definition helps.** Forget vertex five: send t₁₂ and t₃₄ to x, t₂₃ and t₁₄ to y, t₁₃ and t₂₄ to −x−y, and edges at vertex five to 0, which respects all relations (our own). The three factors with an edge at vertex five become 1, and the product collapses to Φ(x,y)Φ(y,x) = 1 (our own).

**nLab:** [Drinfeld associator](https://ncatlab.org/nlab/show/Drinfeld+associator). It says: “The pentagon equation”

**Sources:**

- [Hidekazu Furusho, Pentagon and hexagon equations, Annals of Mathematics 171 (2010), 545–556](https://annals.math.princeton.edu/2010/171-1/p13)

### Torsors give rational associators

**Remember:** A G-torsor over ℚ is a ℚ-space X, nonempty over an algebraic closure, whose G-action makes (g, x) ↦ (gx, x) an isomorphism onto X × X.

*Makes the theorem clean to state or prove.* MSC 17B37 (Quantum groups (quantized enveloping algebras) and related deformations). arXiv math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A torsor under a group G over ℚ is a space X of solutions, defined over ℚ, on which G acts. The action map (g,x) ↦ (gx,x) must be an isomorphism onto pairs of solutions, and solutions must exist over some algebraically closed field. A prounipotent group is a limit of algebraic groups of upper triangular matrices with ones on the diagonal.

**Problem.** For each nonzero rational μ, the Drinfeld associators with parameter μ form a torsor under a prounipotent group over ℚ (our own). So a Drinfeld associator over ℚ exists for each nonzero rational μ.

**How the definition helps.** Drinfeld’s complex associator, rescaled to μ, gives a point over the algebraically closed field ℂ. A torsor under a prounipotent group over ℚ is built degree by degree from torsors under vector groups, and these always have rational points (our own). Compatible rational lifts in all degrees give a rational associator (our own).

**nLab:** [Drinfeld associator](https://ncatlab.org/nlab/show/Drinfeld+associator). It says: “An explicit associator over ℂ was constructed by Drinfeld from the monodromy of a universal version of the Knizhnik-Zamolodchikov equation.”

**Sources:**

- [Dror Bar-Natan, On associators and the Grothendieck–Teichmuller group I](https://www.math.toronto.edu/drorbn/papers/GT1/GT1.pdf)

### Graphs differentiate Rota–Baxter operators

**Remember:** A relative Rota–Baxter operator is a smooth H → G or linear 𝔥 → 𝔤 whose graph is a Lie subgroup of G ⋉ H or subalgebra of 𝔤 ⋉ 𝔥.

*True by definition.* MSC 17B38 (Yang-Baxter equations and Rota-Baxter operators). arXiv math.RA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let a Lie group G act smoothly by automorphisms on a Lie group H. A smooth map B: H → G is a relative Rota–Baxter operator if its graph {(B(h),h)} is a Lie subgroup of G ⋉ H. A linear map 𝔥 → 𝔤 of their Lie algebras is such an operator if its graph is a Lie subalgebra of 𝔤 ⋉ 𝔥 (our own).

**Problem.** The derivative at the identity of a relative Rota–Baxter operator on Lie groups is a relative Rota–Baxter operator on their Lie algebras.

**How the definition helps.** The tangent space at the identity of the graph of B is the graph of the derivative of B (our own). The tangent space of a Lie subgroup is a Lie subalgebra, so the derivative passes the graph test (our own). That these graph tests agree with the usual operator equations is the source’s theorem (our own).

**Paper or page:** [On the integration of relative Rota-Baxter Lie algebras](https://arxiv.org/abs/2410.23547). It says: “Then a smooth map ℬ: H → G is a relative Rota-Baxter operator if and only if the graph Gr(ℬ) = {(ℬ(h), h) \| h ∈ H} is a Lie subgroup”

**Sources:**

- [On the integration of relative Rota-Baxter Lie algebras](https://arxiv.org/abs/2410.23547)

### Odd squares need another rule

**Remember:** A Lie superalgebra in characteristic 3 is a parity-graded algebra with graded skew symmetry, graded Jacobi, and \[\[x,x\],x\] = 0 for odd x.

*Rules out counterexamples.* MSC 17B50 (Modular Lie (super)algebras). arXiv math.RA. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Over a field of characteristic three, a Lie superalgebra is an algebra graded by parity whose bracket obeys graded skew symmetry and the graded Jacobi identity. It also satisfies the extra axiom \[\[x,x\],x\] = 0 for every odd x. The extra axiom is needed because Jacobi for x,x,x only says 3\[\[x,x\],x\] = 0 (our own).

**Problem.** In a Lie superalgebra over a field of characteristic three, each odd x generates the subalgebra spanned by x and \[x,x\].

**How the definition helps.** For odd x, the span of x and y = \[x,x\] is closed: \[y,x\] = 0 by the axiom and \[y,y\] = 0 since y is even (our own). Without the axiom, take odd x,z and even y with \[x,x\] = y, \[y,x\] = z, \[x,y\] = −z and all other basis brackets zero (our own). Jacobi holds, since only x,x,x contributes and its three equal terms cancel, but x generates z (our own).

**Wikipedia:** [Lie superalgebra](https://en.wikipedia.org/wiki/Lie_superalgebra). It says: “\[\[x,x\],x\] = 0 for \|x\| = 1 (if 3 is invertible this follows automatically).”

**Sources:** none listed.

### Coalgebra conjugation preserves Koszul brackets

**Remember:** The Koszul brackets of D with D(1) = 0 are the one-output components of E⁻¹D̃E, where D̃ is D's coderivation and E multiplies on the reduced symmetric coalgebra.

*True by definition.* MSC 17B55 (Homological methods in Lie (super)algebras), 81T70. arXiv math.QA, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** On the reduced symmetric coalgebra of a graded commutative unital algebra in characteristic zero, let E be the coalgebra automorphism whose n-input component is multiplication. An operator D on the algebra with D(1) = 0 extends to the coderivation D̃ whose only component is D. The Koszul brackets of D are the one-output components of K(D) = E⁻¹D̃E (our own).

**Problem.** For operators D and T killing 1, K(\[D,T\]) = \[K(D),K(T)\], where the bracket is the commutator with the graded sign.

**How the definition helps.** K is the composite of D ↦ D̃ and conjugation by E, and both preserve graded commutators (our own). For D ↦ D̃, the commutator of two coderivations with only unary parts again has only the unary part \[D,T\], since terms acting on different factors cancel (our own). Matching the components of E⁻¹D̃E with the usual signed Koszul formula is a direct expansion (our own).

**Paper or page:** [Cumulants, Koszul brackets and homological perturbation theory for commutative BV∞ and IBL∞ algebras](https://arxiv.org/abs/2012.14812v1). It says: “is a morphism of graded Lie algebras.”

**Sources:**

- [Ruggero Bandiera, Cumulants, Koszul brackets and homological perturbation theory for commutative BV∞ and IBL∞ algebras](https://arxiv.org/abs/2012.14812v1)

### Curvature detects obstructed lifts

**Remember:** In a differential graded Lie algebra, curvature of degree-one a is da + ½\[a,a\], vanishing for Maurer–Cartan, and a central extension's kernel brackets to zero.

*Makes the theorem clean to state or prove.* MSC 17B55 (Homological methods in Lie (super)algebras). arXiv math.RA. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** In a differential graded Lie algebra, the curvature of a degree-one element a is da + ½\[a,a\], and a is Maurer–Cartan when its curvature vanishes. A central extension is a surjection of such algebras whose kernel K brackets to zero with everything.

**Problem.** Let 𝔤̂ → 𝔤 be a central extension of nilpotent differential graded Lie algebras in characteristic zero, with kernel K. Some lift of a Maurer–Cartan element a is Maurer–Cartan exactly when the curvature of any one lift â equals db for some b in K.

**How the definition helps.** Lifts differ by elements k of K, and adding k changes the curvature only by dk, because K brackets to zero with everything (our own). So subtracting b removes the curvature db (our own). The curvature lies in K because it maps to zero, and Jacobi makes it a cocycle (our own). So its class in H²(K) measures the obstruction independently of the lift (our own).

**Paper or page:** [Generalized Positive Energy Representations of Groups of Jets](https://arxiv.org/abs/2211.10390). It says: “\[h\] ∈ H²(K) is independent of the lift”

**Sources:**

- [Generalized Positive Energy Representations of Groups of Jets](https://arxiv.org/abs/2211.10390)

### Lie n-algebras let higher cohomology classify extensions

**Remember:** A skeletal Lie 2-algebra is an L∞ algebra in degrees 0 and 1 with zero differential, leaving a Lie bracket on 𝔤, an action on M, and a bracket Λ³𝔤 → M.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 17B55 (Homological methods in Lie (super)algebras), 17B56. arXiv math.RA, math.QA. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A skeletal Lie 2-algebra is an L∞ algebra in degrees zero and one with zero differential. Here an L∞ algebra is a graded space with brackets of every arity that satisfy higher Jacobi identities. Degree counting leaves a Lie bracket on the degree-zero part 𝔤, its action on the degree-one part M, and an alternating ternary bracket Λ³𝔤 → M (our own).

**Problem.** Over characteristic zero, skeletal Lie 2-algebras with fixed degree-zero Lie algebra 𝔤 and degree-one module M correspond to H³(𝔤;M) up to equivalences fixing both. For finite-dimensional simple 𝔤 the Killing three-form gives the string Lie 2-algebra.

**How the definition helps.** The higher Jacobi identity for the ternary bracket says exactly that it is a three-cocycle (our own). The Baez–Crans classification identifies changing it by a coboundary with equivalence fixing 𝔤 and M (our own). For simple 𝔤, the cocycle (x,y,z) ↦ ⟨x,\[y,z\]⟩ from the Killing form gives the string Lie 2-algebra (our own).

**Wikipedia:** [Lie algebra cohomology](https://en.wikipedia.org/wiki/Lie_algebra_cohomology). It says: “any element of the cohomology group Hⁿ⁺¹(𝔤; M) gives an equivalence class of ways to extend the Lie algebra 𝔤 to a "Lie n-algebra" with 𝔤 in grade zero and M in grade n−1.”

**Sources:** none listed.

### L∞ quasi-isomorphisms have quasi-inverses

**Remember:** An L∞ morphism is a sequence of bracket-compatible maps Fₙ in characteristic 0, and is a quasi-isomorphism when its linear part F₁ induces a cohomology isomorphism.

*Makes the theorem clean to state or prove.* MSC 17B55 (Homological methods in Lie (super)algebras), 53D55. arXiv math.QA. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An L∞ morphism in characteristic zero is a sequence of multilinear maps Fₙ with n inputs, n ≥ 1, compatible with all the brackets. Equivalently, it is one map of the symmetric coalgebras that commutes with the codifferentials. It is a quasi-isomorphism if its linear component F₁ induces an isomorphism on cohomology.

**Problem.** Over a field of characteristic zero, every L∞ quasi-isomorphism F has an L∞ quasi-inverse G, which induces the inverse map on cohomology. So being L∞ quasi-isomorphic is a symmetric relation that needs no zigzags.

**How the definition helps.** By homotopy transfer, each L∞ algebra splits into a minimal model, with zero differential, and a contractible part (our own). A quasi-isomorphism of minimal models has an invertible linear component, so it is invertible as an L∞ morphism (our own). The quasi-inverse theorem assembles this into one L∞ morphism G whose linear component inverts F on cohomology.

**nLab:** [formal deformation quantization](https://ncatlab.org/nlab/show/formal+deformation+quantization). It says: “L₁ and L₂ are quasi-isomorphic if there exists M with quasi-isomorphisms L₁ ← M → L₂.”

**Paper or page:** [Lectures on Symplectic Geometry, Poisson Geometry, Deformation Quantization and Quantum Field Theory](https://arxiv.org/abs/2012.14662). It says: “If F is a quasi-isomorphism it admits a quasi-inverse, i.e. there is an L∞-morphism G: (g̃,Q̃) → (g,Q) which induces the inverse isomorphism in the corresponding cohomologies.”

**Sources:**

- [Maxim Kontsevich, Deformation quantization of Poisson manifolds, Letters in Mathematical Physics 66 (2003) 157–216](https://doi.org/10.1023/B:MATH.0000027508.00421.bf)

### Translation preserves higher bracket identities

**Remember:** A curved L∞ structure is a degree-1 formal vector field Q with Q² = 0 on a complete filtered space, and its twist by degree-0 positive-filtration v is Qᵛ(x) = Q(v + x).

*True by definition.* MSC 17B55 (Homological methods in Lie (super)algebras). arXiv math.QA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A curved L∞ structure on a complete filtered graded space in characteristic zero is a formal vector field Q of degree one with Q² = 0. Its Taylor coefficients are the brackets, which add filtration degrees, so the series below converge. For v of degree zero and positive filtration, the twist Qᵛ is Q with the origin moved to v, Qᵛ(x) = Q(v + x) (our own).

**Problem.** The twist Qᵛ is again a curved L∞ structure on the same space.

**How the definition helps.** Translation by v is an automorphism of the formal space, and Qᵛ is Q conjugated by it, so (Qᵛ)² is the conjugate of Q² = 0 (our own). This proves all the new higher bracket identities at once (our own).

**Paper or page:** [A Lie theoretic approach to the twisting procedure and Maurer-Cartan simplicial sets over arbitrary rings](https://arxiv.org/abs/2303.16706v1). It says: “The twisted differential Qᵛ is a coderivation and squares to zero.”

**Sources:**

- [Niek de Kleijn, Felix Wierstra, A Lie theoretic approach to the twisting procedure and Maurer-Cartan simplicial sets over arbitrary rings](https://arxiv.org/abs/2303.16706v1)

### Twisting turns solutions into flatness

**Remember:** A curved L∞ structure is a degree-1 formal vector field Q with Q² = 0, flat when Q(0) = 0, twisted by degree-0 positive-filtration v to Qᵛ(x) = Q(v + x).

*True by definition.* MSC 17B55 (Homological methods in Lie (super)algebras). arXiv math.QA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A curved L∞ structure on a complete filtered graded space in characteristic zero is a formal vector field Q of degree one with Q² = 0. Its Taylor coefficients are the brackets lₙ, which add filtration degrees, and it is flat when Q vanishes at the origin. For v of degree zero and positive filtration, the twist Qᵛ is Q with the origin moved to v, Qᵛ(x) = Q(v + x) (our own).

**Problem.** The twist Qᵛ is flat exactly when v satisfies the Maurer–Cartan equation ∑ₙ lₙ(v,…,v)/n! = 0.

**How the definition helps.** The constant term of the twist is Q(v), the Maurer–Cartan series ∑ₙ lₙ(v,…,v)/n! (our own). So the twist is flat exactly when v solves the Maurer–Cartan equation (our own).

**Paper or page:** [A Lie theoretic approach to the twisting procedure and Maurer-Cartan simplicial sets over arbitrary rings](https://arxiv.org/abs/2303.16706v1). It says: “is flat if and only if v is a Maurer-Cartan element.”

**Sources:**

- [Niek de Kleijn, Felix Wierstra, A Lie theoretic approach to the twisting procedure and Maurer-Cartan simplicial sets over arbitrary rings](https://arxiv.org/abs/2303.16706v1)

### Characteristic zero excludes simple modular modules with nonzero first cohomology

**Remember:** The Casimir element of a finite-dimensional semisimple Lie algebra is the central enveloping element ∑ᵢ eᵢeⁱ for Killing-dual bases eᵢ and eⁱ.

*Rules out counterexamples.* MSC 17B56 (Cohomology of Lie (super)algebras), 17B50. arXiv math.RT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite-dimensional semisimple Lie algebra, take a basis eᵢ and its dual basis eⁱ under the Killing form. The Casimir element is ∑ᵢ eᵢeⁱ, a central element of the enveloping algebra.

**Problem.** For finite-dimensional semisimple 𝔤 in characteristic zero and every finite-dimensional module V, H¹(𝔤,V) = H²(𝔤,V) = 0. Over an algebraically closed field of characteristic p &gt; 3, the simple 𝔰𝔩₃-module L(p−2,1) of highest weight (p−2,1) has nonzero H¹.

**How the definition helps.** In characteristic zero the Casimir element acts on every nontrivial finite-dimensional irreducible module by a nonzero scalar, and this makes cohomology with these coefficients vanish (our own). This is the key step in Whitehead’s lemmas. In characteristic p &gt; 3 its normalized scalar on L(p−2,1) is 2p²/3, which is zero in the field (our own). The cited computation then gives nonzero H¹.

**Paper or page:** [Cohomology of 𝔰𝔩₃ and 𝔤𝔩₃ with Coefficients in Simple Modules and Weyl Modules in Positive Characteristics](https://arxiv.org/abs/2203.16142). It says: “Let 𝔤=𝔰𝔩₃(k) and M=L(p−2,1). Then, Hⁿ(𝔤,M)=0, except for the following cases: (i) H¹(𝔤,L(p−2,1))≅H⁷(𝔤,L(p−2,1))≅L(1,0)⁽¹⁾”

**Sources:**

- [Cohomology of 𝔰𝔩₃ and 𝔤𝔩₃ with Coefficients in Simple Modules and Weyl Modules in Positive Characteristics, arXiv:2203.16142](https://arxiv.org/abs/2203.16142)

### Cyclic homology makes the homology of matrix Lie algebras statable

**Remember:** Cyclic homology HC\*(A) of a unital characteristic-zero algebra is Hochschild homology of A⊗⁽ⁿ⁺¹⁾ modulo (−1)ⁿ cyclic rotations, while 𝔤𝔩(A) is the union of 𝔤𝔩ₙ(A).

*Makes the theorem clean to state or prove.* MSC 17B56 (Cohomology of Lie (super)algebras), 19D55. arXiv math.KT, math.RA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let A be a unital algebra over a field of characteristic zero. Its cyclic homology HC\*(A) is the homology of the Hochschild complex, with A⊗⁽ⁿ⁺¹⁾ in degree n, after identifying each tensor with its cyclic rotation times (−1)ⁿ (our own). Here 𝔤𝔩(A) is the union of the matrix Lie algebras 𝔤𝔩ₙ(A) under upper-left block inclusions (our own).

**Problem.** Let A be a unital associative algebra over a field k of characteristic zero. Then the Lie algebra homology of 𝔤𝔩(A) with coefficients in k is a Hopf algebra whose primitive part in degree n is HCₙ₋₁(A) (Loday–Quillen, Tsygan).

**How the definition helps.** By invariant theory for 𝔤𝔩ₙ, invariant Lie chains on matrices are built from traces of products, and the cyclic symmetry of a trace gives exactly the cyclic quotient (our own). The Loday–Quillen–Tsygan theorem makes this precise for the stable homology and identifies its primitive part in degree n with HCₙ₋₁(A) (our own).

**nLab:** [Loday-Quillen-Tsygan theorem](https://ncatlab.org/nlab/show/Loday-Quillen-Tsygan+theorem), [Lie algebra homology](https://ncatlab.org/nlab/show/Lie+algebra+homology). It says: “states that for any associative algebra, A in characteristic zero, the Lie algebra homology H•(𝔤𝔩(A)) of the infinite general linear Lie algebra 𝔤𝔩(A) with coefficients in A is, up to a degree shift, the exterior algebra”

**Sources:**

- [J.-L. Loday and D. Quillen, Cyclic homology and the Lie algebra homology of matrices, Comment. Math. Helv. 59 (1984) 565–591](https://doi.org/10.1007/BF02566367)

### Cyclic homology names the center of universal current algebras

**Remember:** HC₁(A) = Ω¹(A)/dA is Kähler 1-forms modulo exact forms, and current algebra 𝔤 ⊗ A with \[x⊗a, y⊗b\] = \[x,y\]⊗ab carries the Killing cocycle (x,y)\[a db\].

*Makes the theorem clean to state or prove.* MSC 17B56 (Cohomology of Lie (super)algebras), 17B67, 19D55. arXiv math.RA, math.RT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** For a commutative complex algebra A, the first cyclic homology HC₁(A) is Ω¹(A)/dA, the Kähler 1-forms, formal sums of a db, modulo exact forms. The current algebra 𝔤 ⊗ A has bracket \[x⊗a, y⊗b\] = \[x,y\]⊗ab. It carries the cocycle (x⊗a, y⊗b) ↦ (x,y)·\[a db\] with values in HC₁(A), where (x,y) is the Killing form (our own).

**Problem.** For finite-dimensional simple complex 𝔤 and a unital commutative complex algebra A, the universal central extension of 𝔤 ⊗ A has kernel HC₁(A) = Ω¹(A)/dA. For A = ℂ\[t,t⁻¹\], the class of t⁻¹dt spans the kernel, giving the affine algebra without its degree derivation.

**How the definition helps.** Kassel’s theorem says this cocycle is universal, so HC₁(A) names the kernel uniformly in A. For A = ℂ\[t,t⁻¹\], Ω¹/dA is spanned by the class of t⁻¹dt, and the cocycle becomes the affine one up to sign (our own).

**Paper or page:** [Affine super Yangians and deformed double current superalgebras](https://arxiv.org/abs/2404.07328). It says: “let HC₁(A) denote the first cyclic homology group of A. The universal central extension 𝔤(A) of … is given by 𝔤(A) ≃ 𝔤 ⊗ A ⊕ HC₁(A) if 𝔤 is not of type A(n,n)”

**Sources:**

- [C. Kassel, Kähler differentials and coverings of complex simple Lie algebras extended over a commutative algebra, J. Pure Appl. Algebra 34 (1984) 265–275](https://doi.org/10.1016/0022-4049(84)90040-9)

### Finite dimension excludes affine algebras without Levi decomposition

**Remember:** The affine Lie algebra of simple complex 𝔤 adds central c to 𝔤 ⊗ ℂ\[t,t⁻¹\] with bracket \[x⊗tᵐ, y⊗tⁿ\] = \[x,y\]⊗tᵐ⁺ⁿ + mδₘ₊ₙ,₀(x,y)c using the Killing form.

*Rules out counterexamples.* MSC 17B56 (Cohomology of Lie (super)algebras), 17B67. arXiv math.RT, math.RA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The affine Lie algebra of a finite-dimensional simple complex Lie algebra 𝔤 is the loop algebra 𝔤 ⊗ ℂ\[t,t⁻¹\] plus one central vector c. Its bracket is \[x⊗tᵐ, y⊗tⁿ\] = \[x,y\]⊗tᵐ⁺ⁿ + mδₘ₊ₙ,₀(x,y)c, where ( , ) is the Killing form (our own).

**Problem.** Every finite-dimensional Lie algebra over a field of characteristic zero is the semidirect product of a semisimple subalgebra and its radical. The finiteness condition is needed: the affine Lie algebra has radical equal to its one-dimensional center, but no complement.

**How the definition helps.** A complement to the center would map isomorphically onto the loop algebra, so lifts of commuting loops would commute (our own). Take h with (h,h) ≠ 0: the loops h⊗t and h⊗t⁻¹ commute, but any lifts have bracket (h,h)c ≠ 0 (our own). So the algebra has no Levi decomposition, and only its infinite dimension keeps it outside Levi’s theorem (our own).

**Wikipedia:** [Levi decomposition](https://en.wikipedia.org/wiki/Levi_decomposition). It says: “affine Lie algebras have a radical consisting of their center, but cannot be written as a semidirect product of the center and another Lie algebra.”

**Sources:** none listed.

### H² with adjoint coefficients counts deformations, so semisimple Lie algebras are rigid

**Remember:** A first-order deformation of a Lie bracket μ is a Lie bracket μ + tφ over k\[t\]/(t²), which H²(𝔤,𝔤) classifies up to basis changes trivial modulo t.

*True by definition.* MSC 17B56 (Cohomology of Lie (super)algebras), 17B20. arXiv math.RA, math.RT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A first-order deformation of a Lie bracket μ on 𝔤 is a Lie bracket μ + tφ over k\[t\]/(t²). Jacobi for it says exactly that φ is a two-cocycle with adjoint coefficients. A basis change equal to the identity modulo t changes φ by a coboundary, so H²(𝔤,𝔤) classifies first-order deformations up to such changes (our own).

**Problem.** A finite-dimensional semisimple Lie algebra over an algebraically closed field of characteristic zero is rigid. That is, its orbit under change of basis is open in the variety of all Lie brackets of that dimension.

**How the definition helps.** Whitehead’s second lemma gives H²(𝔤,𝔤) = 0 for semisimple 𝔤 in characteristic zero, so every first-order deformation is trivial (our own). The Nijenhuis–Richardson criterion turns H² = 0 into an open orbit.

**Paper or page:** [Deformations and rigidity in varieties of Lie algebras](https://arxiv.org/abs/2101.09670). It says: “Let 𝕂 be an algebraically closed field of characteristic zero and let ℒₙ=Lₙ(𝕂), with the structure of affine algebraic variety. Given μ ∈ ℒₙ, if H²(μ,μ)=0, then μ is rigid in ℒₙ.”

**Sources:**

- [A. Nijenhuis and R. W. Richardson, Cohomology and deformations in graded Lie algebras, Bull. Amer. Math. Soc. 72 (1966) 1–29](https://doi.org/10.1090/s0002-9904-1966-11401-5)

### Relative cohomology as Ext of (𝔤,K)-modules forces matching infinitesimal characters

**Remember:** A (𝔤,K)-module carries compatible actions of complexified 𝔤 and maximal compact K, and (𝔤,K)-cohomology Hⁿ(𝔤,K;V) is Extⁿ from the trivial module to V.

*True by definition.* MSC 17B56 (Cohomology of Lie (super)algebras), 22E47, 22E46. arXiv math.RT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let G be a connected real reductive group with maximal compact subgroup K and complexified Lie algebra 𝔤. A (𝔤,K)-module is a vector space with compatible actions of 𝔤 and K. The (𝔤,K)-cohomology Hⁿ(𝔤,K;V) is Extⁿ from the trivial module to V in the category of (𝔤,K)-modules.

**Problem.** If an irreducible (𝔤,K)-module π has nonzero (𝔤,K)-cohomology, then π has the infinitesimal character of the trivial representation (Wigner's lemma). That is, the center of U(𝔤) acts on π by the same scalars as on the trivial module.

**How the definition helps.** Each element of the center of U(𝔤) acts on this Ext through the trivial module and through π, with the same result (our own). If π has a different infinitesimal character, some central element acts by different scalars a ≠ b on the two modules (our own). So multiplication by a − b on Ext is both zero and invertible, and Ext vanishes (our own).

**Paper or page:** [Limit Multiplicity For Unitary Groups and The Stable Trace Formula](https://arxiv.org/abs/2105.09834). It says: “The group G has finitely many cohomological representations π, and Hⁱ(𝔤, K; π) ≠ 0 if and only if: (i) π has the infinitesimal character of the trivial representation of G, and;”

**Sources:**

- [Limit Multiplicity For Unitary Groups and The Stable Trace Formula, arXiv:2105.09834](https://arxiv.org/abs/2105.09834)

### Relative cohomology makes the Hochschild–Serre factorization one tensor product

**Remember:** Relative cohomology H\*(𝔤,𝔰;M) is the Chevalley–Eilenberg cohomology of 𝔰-equivariant alternating maps (𝔤/𝔰)ⁿ → M, or 𝔰-invariant cochains on 𝔯 for 𝔰 ⋉ 𝔯.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 17B56 (Cohomology of Lie (super)algebras), 18G40. arXiv math.RT, math.RA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** For a Lie subalgebra 𝔰 ⊂ 𝔤 and a 𝔤-module M, the relative cochains of degree n are the 𝔰-equivariant alternating maps (𝔤/𝔰)ⁿ → M. They form a subcomplex of the Chevalley–Eilenberg complex of 𝔤, and its cohomology is the relative cohomology H\*(𝔤,𝔰;M). For 𝔤 = 𝔰 ⋉ 𝔯 they are the 𝔰-invariant cochains on the ideal 𝔯 (our own).

**Problem.** Let 𝔤 = 𝔰 ⋉ 𝔯 be finite-dimensional over a field of characteristic zero, with 𝔰 semisimple, and let M be a finite-dimensional 𝔤-module. Then H\*(𝔤;M) ≅ H\*(𝔰;k) ⊗ H\*(𝔤,𝔰;M) (Hochschild and Serre).

**How the definition helps.** Complete reducibility for semisimple 𝔰 lets invariants commute with cohomology, so H\*(𝔤,𝔰;M) is the 𝔰-invariant part of H\*(𝔯;M) (our own). The Hochschild–Serre factorization theorem shows that the remaining factor is H\*(𝔰;k) (our own).

**nLab:** [Lie algebra cohomology](https://ncatlab.org/nlab/show/Lie+algebra+cohomology). It says: “Then the invariants in the Lie algebra cohomology of 𝔞 (either with respect to 𝔥 or all of 𝔤) coincide with the relative Lie algebra cohomology”

**Paper or page:** [Cohomology of perfect Lie algebras](https://arxiv.org/abs/2411.14952). It says: “Let 𝔤=𝔰⋉V with 𝔰=𝔰𝔩₂(ℂ), V=Vₘ and k≥0. Then we have Hᵏ(𝔤,𝔤) ≅ ⊕<sub>i+j=k</sub> Hⁱ(𝔰,ℂ)⊗Hʲ(V,𝔤)<sup>𝔰</sup>”

**Sources:**

- [G. Hochschild and J.-P. Serre, Cohomology of Lie algebras, Ann. of Math. 57 (1953) 591–603](https://doi.org/10.2307/1969740)

### Relative Lie algebra cohomology makes Matsushima's formula for locally symmetric spaces statable

**Remember:** A (𝔤,K)-module V has compatible 𝔤 and K actions, and its relative cohomology H\*(𝔤,K;V) is the Chevalley–Eilenberg cohomology of K-equivariant maps Λⁿ(𝔤/𝔨) → V.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 17B56 (Cohomology of Lie (super)algebras), 22E40, 11F75. arXiv math.RT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let G be a connected semisimple Lie group with maximal compact subgroup K, and 𝔤 ⊃ 𝔨 their complexified Lie algebras. A (𝔤,K)-module is a vector space V with compatible actions of 𝔤 and K. Its relative cohomology H\*(𝔤,K;V) is the cohomology of the K-equivariant maps Λⁿ(𝔤/𝔨) → V with the Chevalley–Eilenberg differential.

**Problem.** For a torsion-free cocompact lattice Γ in G, H\*(Γ∖G/K; ℂ) is the sum, over irreducible unitary π taken on their smooth K-finite vectors, of m(π,Γ) copies of H\*(𝔤,K;π). Here m(π,Γ) is the multiplicity of π in L²(Γ∖G) (Matsushima).

**How the definition helps.** With V the smooth functions on Γ∖G, the relative cochains are exactly the differential forms on Γ∖G/K (our own). So de Rham cohomology of Γ∖G/K is relative cohomology with coefficients in these functions (our own). Since Γ is cocompact, L²(Γ∖G) is a discrete sum of irreducibles with finite multiplicities, and Matsushima’s theorem passes this decomposition to cohomology (our own).

**Paper or page:** [Limit Multiplicity For Unitary Groups and The Stable Trace Formula](https://arxiv.org/abs/2105.09834). It says: “Let hⁱₖ(𝔭ⁿ) denote the dimension of the subspace of Hⁱ(Γ(𝔭ⁿ), 𝐂) coming from the (𝔤,K)-cohomology of the representation πₖ.”

**Sources:**

- [Y. Matsushima, A formula for the Betti numbers of compact locally symmetric Riemannian manifolds, J. Differential Geom. 1 (1967) 99–109](https://doi.org/10.4310/jdg/1214427883)

### Relative Lie algebra cohomology makes van Est's comparison theorem statable

**Remember:** Relative cohomology of 𝔨 ⊂ 𝔤 in V is the Chevalley–Eilenberg cohomology of alternating 𝔨-equivariant maps (𝔤/𝔨)ⁿ → V, i.e. G-invariant V-valued forms on G/K.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 17B56 (Cohomology of Lie (super)algebras), 22E41. arXiv math.RT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** For Lie algebras 𝔨 ⊂ 𝔤 and a 𝔤-module V, relative cohomology is the cohomology of the alternating 𝔨-equivariant maps (𝔤/𝔨)ⁿ → V with the Chevalley–Eilenberg differential. For a Lie group G with maximal compact K, these cochains are exactly the G-invariant V-valued forms on the contractible space G/K.

**Problem.** Let G be a connected Lie group with maximal compact subgroup K, and V a finite-dimensional continuous G-module. Then the continuous cohomology of G with coefficients in V is H\*(𝔤,𝔨;V), which is H\*(𝔤;V) when G is contractible (van Est).

**How the definition helps.** Differentiating continuous group cochains lands in G-invariant forms on G/K, that is, in relative cochains (our own). Van Est’s theorem shows that this map is an isomorphism on cohomology, using the contractibility of G/K. When G is contractible, K is trivial and the relative complex is the full Chevalley–Eilenberg complex (our own).

**nLab:** [van Est isomorphism](https://ncatlab.org/nlab/show/van+Est+isomorphism). It says: “The content of a van Est isomorphism is that the canonical comparison map from Lie group cohomology to Lie algebra cohomology (by differentiation) is an isomorphism whenever the Lie group is sufficiently connected.”

**Sources:** none listed.

### The dot action makes Kostant's theorem on nilradical cohomology one formula

**Remember:** The Weyl dot action is w·λ = w(λ + ρ) − ρ with ρ half the positive root sum, and Wᴾ picks minimal-length representatives of cosets wWₗ for the Levi Weyl group Wₗ.

*Makes the theorem clean to state or prove.* MSC 17B56 (Cohomology of Lie (super)algebras), 17B10. arXiv math.RT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The dot action of the Weyl group W on weights is w·λ = w(λ+ρ) − ρ, where ρ is half the sum of the positive roots. Fix a parabolic subalgebra of a complex semisimple Lie algebra 𝔤 containing the positive root spaces, with Levi factor 𝔩 and nilradical 𝔲. Then Wᴾ is the set of minimal-length representatives of the cosets wWₗ, where Wₗ is the Weyl group of 𝔩.

**Problem.** Let V(λ) be the irreducible finite-dimensional 𝔤-module of highest weight λ. The degree-q cohomology of 𝔲 in V(λ) is the direct sum of the irreducible 𝔩-modules of highest weight w⁻¹·λ, over w in Wᴾ of length q.

**How the definition helps.** The dot action lists the answer by Weyl group elements of each length, with no case analysis. For a Borel subalgebra this gives one weight for each w of length q. Kostant proved it with a Laplacian on the Chevalley–Eilenberg complex of 𝔲, whose kernel the Casimir element computes.

**Paper or page:** [Uniform twisted homological stability](https://arxiv.org/abs/2402.00354). It says: “H<sup>q</sup>(𝔲;V(λ)) = ⊕<sub>w ∈ W<sup>P</sup>, ℓ(w)=q</sub> V\_𝔩(w⁻¹•λ), where V\_𝔩(μ) denotes the irreducible representation of 𝔩 of highest weight μ.”

**Sources:**

- [B. Kostant, Lie algebra cohomology and the generalized Borel–Weil theorem, Ann. of Math. 74 (1961) 329–387](https://doi.org/10.2307/1970237)

### Unimodularity gives Lie algebra cohomology Poincaré duality

**Remember:** A d-dimensional Lie algebra 𝔤 is unimodular if tr(ad x) = 0 for every x, equivalently acting trivially on its top exterior power Λᵈ𝔤.

*Rules out counterexamples.* MSC 17B56 (Cohomology of Lie (super)algebras), 17B30. arXiv math.RA, math.RT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A finite-dimensional Lie algebra 𝔤 of dimension d is unimodular if tr(ad x) = 0 for every x, where ad x is the map y ↦ \[x,y\]. Equivalently, 𝔤 acts trivially on the top exterior power Λᵈ𝔤 (our own).

**Problem.** For a unimodular Lie algebra 𝔤 of dimension d over a field k, Hⁱ(𝔤;k) is dual to Hᵈ⁻ⁱ(𝔤;k), and the top cohomology is k. Without unimodularity this fails: for the two-dimensional algebra with \[x,y\] = y, H⁰ = k but H² = 0.

**How the definition helps.** Unimodularity says that 𝔤 acts trivially on the one-dimensional module Λᵈ𝔤\*, which is the dualizing module D of U(𝔤) in the quoted duality (our own). So the duality reads Hⁱ(𝔤;k) ≅ H\_(d−i)(𝔤;k), and this homology is the dual of Hᵈ⁻ⁱ(𝔤;k) (our own). In the example, tr(ad x) = 1 ≠ 0, and d(y\*) = −x\*∧y\* makes the top form exact, so H² = 0 (our own computation).

**Paper or page:** [Kurosh theorem for certain Koszul Lie algebras](https://arxiv.org/abs/2201.03034). It says: “Let D be the right A-module Hⁿ(A,A). Then for every left A-module M there holds the following homological duality Hⁱ(A,M)≃Torᴬₙ₋ᵢ(D,M).”

**Sources:** none listed.

### Vanishing H¹ and H² recognize the Virasoro algebra as universal

**Remember:** A central extension of a Lie algebra 𝔤 is a surjection 𝔢 → 𝔤 with central kernel, and is universal if it maps uniquely to every central extension of 𝔤.

*True by definition.* MSC 17B56 (Cohomology of Lie (super)algebras), 17B68. arXiv math.RT, math.RA. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A central extension of a Lie algebra 𝔤 is a surjection 𝔢 → 𝔤 of Lie algebras whose kernel lies in the centre of 𝔢. It is universal if it maps uniquely to every other central extension of 𝔤.

**Problem.** In characteristic zero, the Virasoro algebra is the universal central extension of the two-sided Witt algebra of polynomial vector fields on the circle. Its kernel is one-dimensional.

**How the definition helps.** A central extension 𝔢 → 𝔤 is universal when 𝔢 is perfect, meaning 𝔢 = \[𝔢,𝔢\], and H²(𝔢;k) = 0 (our own). The quoted theorem gives H¹ = H² = 0 for the Virasoro algebra, and H¹ = 0 means it is perfect (our own). Indeed, the pullback of any other central extension of the Witt algebra splits by H² = 0, and perfectness makes the splitting unique (our own). The Virasoro algebra adds one central generator, so the kernel is one-dimensional (our own).

**Wikipedia:** [Virasoro algebra](https://en.wikipedia.org/wiki/Virasoro_algebra). It says: “the Virasoro algebra is a complex Lie algebra and the unique nontrivial central extension of the Witt algebra.”

**Paper or page:** [Lie algebras whose derivation algebras are simple](https://arxiv.org/abs/2501.15560). It says: “Let 𝒱 denote the Virasoro algebra over a field 𝔽 of characteristic zero. Then H¹(𝒱,𝔽)=H²(𝒱,𝔽)=0. In particular, the Virasoro algebra 𝒱 is a universal central extension of the two-sided Witt algebra 𝒲.”

**Sources:**

- [I. M. Gel'fand and D. B. Fuks, The cohomologies of the Lie algebra of the vector fields in a circle, Funct. Anal. Appl. 2 (1968) 342–343](https://doi.org/10.1007/BF01075687)

### Vanishing second Lie algebra cohomology lets projective representations lift

**Remember:** A projective unitary representation of G on Hilbert space H is a continuous homomorphism to U(H)/U(1), unitaries modulo phases in the quotient strong operator topology.

*Rules out counterexamples.* MSC 17B56 (Cohomology of Lie (super)algebras), 22E70, 22D12. arXiv math.RT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A projective unitary representation of a topological group G on a Hilbert space H is a continuous homomorphism from G into U(H)/U(1). Here U(H)/U(1) is the group of unitary operators modulo scalar phases, with the quotient of the strong operator topology.

**Problem.** Let G be a connected Lie group whose Lie algebra 𝔤 has H²(𝔤;ℝ) = 0. Then every projective unitary representation of G lifts to a unitary representation of the universal cover of G.

**How the definition helps.** The unitary operators over the image of G form a central extension of G by the circle, and the representation lifts exactly when it splits (our own). Bargmann’s theorem makes this circle extension a Lie group, whose Lie algebra is a central extension of 𝔤 by ℝ. Vanishing H²(𝔤;ℝ) splits it, and the splitting integrates on the simply connected universal cover (our own). For ℝ²ⁿ with n ≥ 1, the Heisenberg representation shows the hypothesis is needed, since its cocycle is the nonzero symplectic form (our own).

**Wikipedia:** [Projective representation](https://en.wikipedia.org/wiki/Projective_representation). It says: “Bargmann's theorem states that if the second Lie algebra cohomology group H²(𝔤; ℝ) of 𝔤 is trivial, then every projective unitary representation of G can be de-projectivized after passing to the universal cover.”

**Sources:**

- [V. Bargmann, On unitary ray representations of continuous groups, Ann. of Math. 59 (1954) 1–46](https://doi.org/10.2307/1969831)
- [D. J. Simms, A short proof of Bargmann's criterion for the lifting of projective representations of Lie groups, Rep. Math. Phys. 2 (1971) 283–287](https://doi.org/10.1016/0034-4877(71)90011-5)

### Manin triples expose duality

**Remember:** A Manin triple is a Lie algebra with an invariant nondegenerate symmetric bilinear form B and two complementary Lie subalgebras on each of which B vanishes.

*True by definition.* MSC 17B62 (Lie bialgebras; Lie coalgebras). arXiv math.RA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Manin triple is a Lie algebra with a nondegenerate symmetric bilinear form B that is invariant, B(\[x,y\],z) = B(x,\[y,z\]), and two Lie subalgebras. The two subalgebras are complementary as vector spaces, and B vanishes on each of them.

**Problem.** A Lie bialgebra is a Lie algebra 𝔤 with a Lie bracket on the dual space 𝔤\*, subject to a compatibility condition that we omit. The dual 𝔤\* of a finite-dimensional Lie bialgebra 𝔤 is a Lie bialgebra.

**How the definition helps.** The definition of a Manin triple treats its two subalgebras alike, and the form makes each the dual space of the other (our own). A finite-dimensional Lie bialgebra 𝔤 gives a Manin triple on 𝔤 ⊕ 𝔤\* with 𝔤 as the first subalgebra (our own). Swapping the two subalgebras gives a Manin triple with 𝔤\* first, hence a Lie bialgebra structure on 𝔤\* (our own). The work lies in the equivalence between Manin triples and finite-dimensional Lie bialgebras (our own).

**Wikipedia:** [Manin triple](https://en.wikipedia.org/wiki/Manin_triple). It says: “There is an equivalence of categories between finite-dimensional Manin triples and finite-dimensional Lie bialgebras.”

**Sources:** none listed.

### A volume form turns d into a Batalin–Vilkovisky operator on multivector fields

**Remember:** On an oriented manifold with volume form ω, the operator Δ\_ω on multivector fields is the de Rham differential d carried across contraction with ω.

*True by definition.* MSC 17B63 (Poisson algebras), 53D17. arXiv math.DG, math.QA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** On an oriented n-manifold with volume form ω, contraction with ω is an isomorphism from k-vector fields to (n−k)-forms. Define the operator Δ\_ω on multivector fields as the de Rham differential carried across this isomorphism. On vector fields, Δ\_ω is the divergence with respect to ω.

**Problem.** The operator Δ\_ω squares to zero. With the wedge product, it makes multivector fields a Batalin–Vilkovisky algebra whose antibracket is the Schouten–Nijenhuis bracket, up to sign.

**How the definition helps.** Δ\_ω² = 0 is d² = 0 carried across an isomorphism (our own). The work moves into showing that Δ\_ω has order two and that its failure to be a derivation is the Schouten bracket. This is a computation in coordinates where ω = dx₁ ∧ … ∧ dxₙ (our own).

**nLab:** [BV-algebra](https://ncatlab.org/nlab/show/BV-algebra). It says: “Under this isomorphism the de Rham differential on forms becomes a BV-operator on multivector fields.”

**Sources:**

- [Jean-Louis Koszul, Crochet de Schouten-Nijenhuis et cohomologie, Astérisque S131 (1985) 257–271](http://www.numdam.org/item/?id=AST_1985__S131__257_0)

### Leibniz extension makes Sym(𝔤\[n−1\]) the free Poisson n-algebra on 𝔤

**Remember:** A Poisson n-algebra is a differential graded commutative algebra with a degree 1 − n Lie bracket deriving each slot, built on Sym(𝔤\[n−1\]) by Leibniz extension.

*True by definition. Confidence: medium.* MSC 17B63 (Poisson algebras), 18M70. arXiv math.QA, math-ph. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A Poisson n-algebra is a differential graded commutative algebra with a Lie bracket of degree 1 − n that is a derivation in each slot. For a differential graded Lie algebra 𝔤, give the symmetric algebra Sym(𝔤\[n−1\]) the bracket of 𝔤 on generators, extended to products by the Leibniz rule.

**Problem.** Sym(𝔤\[n−1\]) with this bracket is a Poisson n-algebra. Maps of Poisson n-algebras from it to B correspond to maps of differential graded Lie algebras from 𝔤 to B shifted by n − 1.

**How the definition helps.** Sym is the free commutative algebra, so an algebra map from it is fixed by its values on generators. The Leibniz rule then fixes the bracket on products (our own). The Jacobi identity holds everywhere because it holds on generators, and the Jacobiator of a biderivation bracket is a derivation in each slot (our own). The real work is the derived version, which serves as the universal enveloping algebra in factorization algebra theory.

**nLab:** [Poisson n-algebra](https://ncatlab.org/nlab/show/Poisson+n-algebra). It says: “Conversely, this functor has a derived left adjoint which sends a dg-Lie algebra (𝔤,d) to its universal enveloping Poisson n-algebra (Sym(𝔤\[n−1\], d)).”

**Sources:**

- [Kevin Costello, Owen Gwilliam, Factorization Algebras in Quantum Field Theory, Volume 2, Cambridge University Press (2021)](https://doi.org/10.1017/9781316678664)

### Δ's antibracket is a derivation exactly when Δ has order two

**Remember:** For degree −1 operator Δ with Δ(1) = 0 and multiplication L<sub>a</sub>, the antibracket is (−1)<sup>\|a\|</sup>\[\[Δ,L<sub>a</sub>\],L<sub>b</sub>\](1), and order at most two means \[\[\[Δ,L<sub>a</sub>\],L<sub>b</sub>\],L<sub>c</sub>\] = 0.

*True by definition.* MSC 17B63 (Poisson algebras), 81T70. arXiv math.QA, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let A be a graded commutative algebra with an operator Δ of degree −1 and Δ(1) = 0, and write L<sub>a</sub> for multiplication by a. The antibracket (a,b) = (−1)<sup>\|a\|</sup>\[\[Δ,L<sub>a</sub>\],L<sub>b</sub>\](1), with graded commutators, measures how far Δ is from a derivation. Δ has order at most two when \[\[\[Δ,L<sub>a</sub>\],L<sub>b</sub>\],L<sub>c</sub>\] = 0 for all a, b, c.

**Problem.** The antibracket of Δ obeys the Leibniz rule (ab,c) = a(b,c) ± b(a,c) exactly when Δ has order at most two. If moreover Δ² = 0, the antibracket also obeys the graded Jacobi identity, so A is a Gerstenhaber algebra.

**How the definition helps.** The failure of (−,c) to obey the Leibniz rule is the third nested commutator. So the Leibniz rule is the order-two condition word for word (our own). The Jacobi identity comes from expanding \[Δ,Δ\] = 2Δ² = 0 into nested commutators, where only the ordinary Jacobi identity survives once higher commutators vanish (our own). The remaining work is sign bookkeeping.

**Wikipedia:** [Batalin–Vilkovisky formalism](https://en.wikipedia.org/wiki/Batalin%E2%80%93Vilkovisky_formalism). It says: “A Batalin–Vilkovisky algebra becomes a Gerstenhaber algebra if one defines the Gerstenhaber bracket by (a,b) := (−1)<sup>\|a\|</sup>Δ(ab) − (−1)<sup>\|a\|</sup>Δ(a)b − aΔ(b) + aΔ(1)b.”

**Sources:**

- [Jean-Louis Koszul, Crochet de Schouten-Nijenhuis et cohomologie, Astérisque S131 (1985) 257–271](http://www.numdam.org/item/?id=AST_1985__S131__257_0)

### Opers on a disc are the operators ∂² − q, and they describe the centre of affine sl₂ at the critical level

**Remember:** An SL₂-oper is a rank-2 bundle E with trivialised determinant, compatible connection ∇, and line L where s ↦ ∇s mod L gives an isomorphism L → (E/L) ⊗ K.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 17B67 (Kac-Moody (super)algebras; extended affine Lie algebras; toroidal Lie algebras), 14D24, 34M03. arXiv math.QA, math.AG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An SL₂-oper on a complex curve has three parts: a vector bundle E of rank 2 with a fixed trivialisation of its determinant; a connection ∇ on E, a rule for differentiating sections, that respects the trivialisation; and a line subbundle L that ∇ moves as far as it can. This means that the map from L to (E/L) ⊗ K that sends s to ∇s modulo L is an isomorphism, where K is the bundle of 1-forms. On a disc with coordinate t, write ∂ = d/dt.

**Problem.** On a disc, every SL₂-oper has a frame, unique up to sign, in which ∇ = ∂ + A with A the matrix with rows (0, q), (1, 0). So the opers on a disc are the operators ∂² − q. Feigin and Frenkel proved that for the affine Lie algebra of sl₂ (the central extension of the loops in sl₂) at the critical level, −2 for the trace form, the centre of the completed enveloping algebra is the algebra of functions on the operators ∂² − q with q a formal Laurent series., that is, on the PGL₂-opers on the punctured disc.

**How the definition helps.** The first statement is a short calculation from the definition (our own). Take a section s of L with s ∧ ∇s equal to the fixed generator of the determinant; it is unique up to sign. In the frame (s, ∇s) the matrix has the stated form, with ∇²s = q·s. Under t = φ(u), q becomes q(φ(u))φ′(u)² − ½S(φ), with S the Schwarzian derivative, so q is not a quadratic differential, and the oper is the object that does not depend on the coordinate. The work is the proof of Feigin and Frenkel, which uses Wakimoto modules.

**Paper or page:** [Lectures on Wakimoto modules, opers and the center at the critical level](https://arxiv.org/abs/math/0210029). It says: “We then use Wakimoto modules to identify the center of the completed universal enveloping algebra of an affine Kac-Moody algebra at the critical level with the algebra of functions on the space of opers for the Langlands dual group on the punctured disc. These results were originally obtained by B. Feigin and the author.”

**Sources:**

- [B. Feigin and E. Frenkel, Affine Kac–Moody algebras at the critical level and Gelfand–Dikii algebras, Int. J. Mod. Phys. A 7, Suppl. 1A (1992), 197–215](https://doi.org/10.1142/S0217751X92003781)
- [A. Beilinson and V. Drinfeld, Opers, arXiv:math/0501398](https://arxiv.org/abs/math/0501398)

### The roots of affine sl₂ turn the Weyl denominator formula into the Jacobi triple product

**Remember:** The affine Lie algebra adds central c and d = t·d/dt to 𝔤\[t,t⁻¹\] with central term m⟨a,b⟩c at m + n = 0, giving sl₂ roots ±α + nδ and nδ for n ≠ 0.

*Makes the theorem clean to state or prove.* MSC 17B67 (Kac-Moody (super)algebras; extended affine Lie algebras; toroidal Lie algebras), 11P84, 17B10. arXiv math.RT, math.QA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let 𝔤 be a simple complex Lie algebra, such as sl₂, the 2 × 2 complex matrices of trace 0. Its loop algebra is the space of Laurent polynomials in t with coefficients in 𝔤. The affine Lie algebra adds a central element c and the derivation d = t·d/dt, with \[a tᵐ, b tⁿ\] = \[a, b\] tᵐ⁺ⁿ plus m⟨a, b⟩c when m + n = 0, where ⟨a, b⟩ is the invariant form of 𝔤. Its roots are the nonzero joint eigenvalues of d and of the diagonal matrices. For sl₂ with roots ±α they are ±α + nδ for all integers n and nδ for n ≠ 0, where δ records the power of t.

**Problem.** The denominator formula of Weyl and Kac for the affine Lie algebra of sl₂ is the Jacobi triple product identity: the product over n ≥ 1 of (1 − qⁿ)(1 − zqⁿ⁻¹)(1 − z⁻¹qⁿ) equals the sum over all integers m of (−1)ᵐ zᵐ q<sup>m(m−1)/2</sup>. For 𝔤 of rank r it gives Macdonald's identities, where the roots nδ give the factor ∏(1 − qⁿ)ʳ.

**How the definition helps.** The denominator formula equates a product over the positive roots with an alternating sum over the Weyl group, and the affine algebra lets it apply to infinitely many roots. Put z = e<sup>−α</sup> and q = e<sup>−δ</sup>. The positive roots α + nδ (n ≥ 0), −α + nδ (n ≥ 1) and nδ (n ≥ 1) give the three factors. The Weyl group is infinite dihedral and gives one term for each m (our own check, also numerically). The derivation d tells the roots α + nδ apart. The work is Kac's proof of the character formula for these algebras.

**Wikipedia:** [Weyl character formula](https://en.wikipedia.org/wiki/Weyl_character_formula), [Affine Lie algebra](https://en.wikipedia.org/wiki/Affine_Lie_algebra), [Macdonald identities](https://en.wikipedia.org/wiki/Macdonald_identities). It says: “Similarly there is a denominator identity for Kac–Moody algebras, which in the case of the affine Lie algebras is equivalent to the Macdonald identities. In the simplest case of the affine Lie algebra of type A₁ this is the Jacobi triple product identity”

**Sources:**

- [V. G. Kac, Infinite-dimensional Lie algebras and Dedekind's η-function, Funct. Anal. Appl. 8 (1974), 68–70](https://doi.org/10.1007/BF02028313)
- [I. G. Macdonald, Affine root systems and Dedekind's η-function, Invent. Math. 15 (1972), 91–143](https://doi.org/10.1007/BF01418931)

### Associated varieties make integrable affine vertex algebras C₂-cofinite

**Remember:** The C₂-algebra of V is V/C₂(V) modulo all a(−2)b; for simple affine Lₖ(𝔤) it is a quotient of S(𝔤), and its associated variety is the kernel's zero set in 𝔤\*.

*True by definition. Confidence: medium.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 17B67. arXiv math.QA, math.RT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The C₂-algebra of a vertex algebra V is the commutative algebra V/C₂(V), where C₂(V) is spanned by all products a(−2)b. Let Lₖ(𝔤) be the simple quotient of the universal affine vertex algebra of a simple Lie algebra 𝔤 at level k. Its C₂-algebra is a quotient of the polynomial ring S(𝔤), and its associated variety is the zero set in 𝔤\* of the kernel.

**Problem.** For every positive integer k, the simple affine vertex algebra Lₖ(𝔤) is C₂-cofinite: its C₂-algebra is finite-dimensional.

**How the definition helps.** The theory of integrable representations shows that e\_θ(−1)ᵏ⁺¹𝟏 = 0 in Lₖ(𝔤), where e\_θ is a root vector for the highest root. So e\_θᵏ⁺¹ vanishes in the C₂-algebra, and every point x of the associated variety has x(e\_θ) = 0 (our own). The kernel is stable under the adjoint group, and the conjugates of e\_θ span 𝔤, so x = 0 (our own). A finitely generated commutative algebra whose variety is one point is finite-dimensional, so Lₖ(𝔤) is C₂-cofinite.

**Wikipedia:** [Zhu algebra](https://en.wikipedia.org/wiki/Zhu_algebra). It says: “The algebra R<sub>V</sub> := V/C₂(V) with multiplication a·b = a₋₁b mod C₂(V) is called the C₂-algebra of V.”

**Sources:**

- [Tomoyuki Arakawa, A remark on the C2-cofiniteness condition on vertex algebras, Mathematische Zeitschrift 270 (2012)](https://doi.org/10.1007/s00209-010-0812-4)
- [Igor Frenkel, Yongchang Zhu, Vertex operator algebras associated to representations of affine and Virasoro algebras, Duke Mathematical Journal 66 (1992)](https://doi.org/10.1215/S0012-7094-92-06604-X)

### Associated varieties turn C₂-cofiniteness into the variety being one point

**Remember:** For a vertex operator algebra V, R<sub>V</sub> = V/C₂(V) quotients by all a(−2)b under product a(−1)b, X<sub>V</sub> is its reduced spectrum, and C₂-cofinite means finite-dimensional R<sub>V</sub>.

*True by definition.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA, math.RT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a vertex operator algebra V, C₂(V) is spanned by all products a(−2)b, and R<sub>V</sub> = V/C₂(V) is a commutative algebra under a·b = a(−1)b. The associated variety X<sub>V</sub> is the reduced spectrum of R<sub>V</sub>. V is C₂-cofinite when R<sub>V</sub> is finite-dimensional.

**Problem.** Let V be graded by nonnegative integers with V₀ = ℂ𝟏, and let R<sub>V</sub> be finitely generated. Then V is C₂-cofinite exactly when its associated variety is a single point.

**How the definition helps.** A finitely generated commutative algebra is finite-dimensional exactly when its spectrum is finite (our own). The grading passes to R<sub>V</sub> with only constants in degree zero. So ℂ<sup>×</sup> acts on X<sub>V</sub> by scaling, and every orbit except the origin is infinite (our own). Thus a finite X<sub>V</sub> is the origin alone, and R<sub>V</sub> is finitely generated whenever V is strongly generated by finitely many fields.

**Wikipedia:** [Zhu algebra](https://en.wikipedia.org/wiki/Zhu_algebra). It says: “Because the C₂-algebra R<sub>V</sub> is a commutative algebra it may be studied using the language of algebraic geometry.”

**Sources:**

- [Tomoyuki Arakawa, A remark on the C2-cofiniteness condition on vertex algebras, Mathematische Zeitschrift 270 (2012)](https://doi.org/10.1007/s00209-010-0812-4)

### Free orbits preserve irreducibility

**Remember:** Twisting a V-module M by g makes each state a act as g(a), and the G-orbit of M is free when no twist by g ≠ 1 is isomorphic to M.

*Rules out counterexamples.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let a finite group G act by automorphisms on a vertex algebra V. The twist of a V-module M by g in G is M with each state a acting as g(a) did. The orbit of M is free if no twist by g ≠ 1 is isomorphic to M, that is, if the stabilizer of M is trivial.

**Problem.** Let V be a simple complex vertex algebra of countable dimension. A simple V-module stays simple over the subalgebra fixed by G exactly when its orbit is free.

**How the definition helps.** The restriction theorem splits M over the fixed subalgebra into pieces labeled by simple modules of a twisted algebra of the stabilizer. A trivial stabilizer leaves one label of multiplicity one, so M stays simple (our own). For the rank-one lattice algebra with the sign involution, V itself has stabilizer of order two and splits into even and odd parts (our own).

**Paper or page:** [Orbifold theory for vertex algebras and Galois correspondence](https://arxiv.org/abs/2302.09474v1), [Orbifold theory for vertex algebras and Galois correspondence](https://arxiv.org/abs/2302.09474v1). It says: “Then M is an irreducible Vᴳ-module if and only if Gₘ = {1}.”

**Sources:**

- [Chongying Dong, Li Ren, Chao Yang, Orbifold theory for vertex algebras and Galois correspondence](https://arxiv.org/abs/2302.09474v1)

### Inversion reverses the dual twist

**Remember:** The graded dual M′ sums duals of M's finite-dimensional bounded-below weight spaces, where weight-h state a acts as transpose of Yᴹ(exp(zL₁)(−z⁻²)ʰa, 1/z).

*True by definition.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let M be a module over a vertex operator algebra whose fields acquire a twist g when z goes once around zero. The graded dual M′ is the direct sum of the duals of the weight spaces of M, which we assume finite-dimensional and bounded below. The field of a homogeneous state a of integral weight h on M′ is the transpose of Yᴹ(exp(zL₁)(−z⁻²)ʰa, 1/z) (our own).

**Problem.** Let g be a finite-order automorphism of a complex vertex operator algebra. If the fields on M acquire the twist g around zero, the fields on its graded dual M′ acquire the twist g⁻¹.

**How the definition helps.** Replacing z by 1/z reverses a loop around zero, so the twist g becomes g⁻¹ (our own). The correction exp(zL₁)(−z⁻²)ʰ contributes only integral powers of z, so it does not change the twist (our own). The cited theorem also checks the twisted module identities for the new fields.

**Paper or page:** [Twisted regular representations and bimodules in vertex operator algebra theory](https://arxiv.org/abs/2505.16464v1). It says: “(M′, Y\[M\]′) is a g⁻¹-twisted module”

**Sources:**

- [Yiyi Zhu, Twisted regular representations and bimodules in vertex operator algebra theory](https://arxiv.org/abs/2505.16464v1)

### Jet coordinates generate Li’s graded algebra

**Remember:** Giving a₍₋₁₋ₖ₎ weight k ≥ 0, Li’s filtration F(p) spans strings of these modes of total weight ≥ p acting on states, with Li’s graded algebra F(p)/F(p+1) in degree p.

*True by definition.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In a complex vertex algebra, give the mode a₍₋₁₋ₖ₎ the weight k, for k ≥ 0. Li’s filtration F(p) is the span of all strings of such modes of total weight at least p, applied to any state. Li’s graded algebra has the quotient F(p)/F(p+1) in degree p.

**Problem.** The jet algebra of R = F(0)/F(1) adjoins formal derivatives to R, subject to all differentiated relations. It maps onto Li’s graded algebra by a map that preserves products and derivatives.

**How the definition helps.** The mode a₍₋₁₋ₖ₎ equals (∂ᵏa/k!)₍₋₁₎, so it multiplies by a k-th derivative (our own). So the class of every spanning string is a product of derivatives of degree-zero classes (our own). Li’s theorem makes the graded algebra a differential commutative algebra, so the universal property of the jet algebra gives a map that hits every such product (our own).

**Paper or page:** [Li filtrations of SUSY vertex algebras](https://arxiv.org/abs/2111.05734v1), [Li filtrations of SUSY vertex algebras](https://arxiv.org/abs/2111.05734v1). It says: “then φ extends to a surjective morphism”

**Sources:**

- [Shintarou Yanagida, Li filtrations of SUSY vertex algebras](https://arxiv.org/abs/2111.05734v1)

### Li’s degree zero is Poisson

**Remember:** With a₍₋₁₋ₖ₎ of weight k ≥ 0, Li’s filtration F(p) spans mode strings of weight ≥ p on V, making the degree-zero quotient V/F(1) equal V modulo all products a₍₋₂₎b.

*True by definition.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In a complex vertex algebra V, give the mode a₍₋₁₋ₖ₎ the weight k, for k ≥ 0. Li’s filtration F(p) is the span of all strings of such modes of total weight at least p, applied to any state. Its degree-zero quotient V/F(1) is V modulo the span of all products a₍₋₂₎b (our own).

**Problem.** The degree-zero quotient V/F(1) is a Poisson algebra. Mode −1 gives its commutative product, and mode zero gives a Lie bracket satisfying the product rule.

**How the definition helps.** Li’s theorem makes the associated graded space a vertex Poisson algebra (our own). Its degree-zero part V/F(1) is therefore an ordinary Poisson algebra, with product from mode −1 and bracket from mode 0 (our own).

**Wikipedia:** [Zhu algebra](https://en.wikipedia.org/wiki/Zhu_algebra). It says: “The multiplication of the C₂-algebra is commutative”

**Paper or page:** [Li filtrations of SUSY vertex algebras](https://arxiv.org/abs/2111.05734v1). It says: “is equal to the degree zero subspace E₀(V)/E₁(V) = V/E₁(V) ⊂ gr\[E\] V of the Li filtration.”

**Sources:**

- [Shintarou Yanagida, Li filtrations of SUSY vertex algebras](https://arxiv.org/abs/2111.05734v1)

### Li’s graded fields lose poles

**Remember:** Li’s filtration F(p) spans strings of modes a₍₋₁₋ₖ₎ of weight k ≥ 0 totaling at least p, giving graded pieces F(p)/F(p+1).

*True by definition.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In a complex vertex algebra, give the mode a₍₋₁₋ₖ₎ the weight k, for k ≥ 0. Li’s filtration F(p) is the span of all strings of such modes of total weight at least p, applied to any state. Li’s graded algebra has the quotient F(p)/F(p+1) in degree p.

**Problem.** Li’s graded algebra is a vertex algebra in which every field has zero singular part.

**How the definition helps.** For a in F(r) and b in F(s), the mode a₍ₙ₎b lies in F(r+s−n−1), and the graded field records its class in that degree (our own). Li’s estimate improves this for n ≥ 0: a₍ₙ₎b lies in F(r+s−n), one step deeper (our own). So every class with n ≥ 0 is zero, and all pole coefficients of the graded fields vanish (our own).

**Paper or page:** [Li filtrations of SUSY vertex algebras](https://arxiv.org/abs/2111.05734v1), [Li filtrations of SUSY vertex algebras](https://arxiv.org/abs/2111.05734v1). It says: “is commutative if and only if a₍ₘ∣ᴹ₎b ∈ E\[r+s−m\]”

**Sources:**

- [Shintarou Yanagida, Li filtrations of SUSY vertex algebras](https://arxiv.org/abs/2111.05734v1)

### Local constancy makes fields commute

**Remember:** A prefactorization algebra is locally constant when every inclusion of one open disc into another induces an isomorphism.

*True by definition.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A prefactorization algebra gives each open set of the plane a vector space, and gives disjoint open sets inside a larger one a product map. It is locally constant if the structure map for every inclusion of one open disc into another is an isomorphism.

**Problem.** Let a prefactorization algebra on the plane be holomorphic, a technical condition that gives it an associated vertex algebra. If it is locally constant, this vertex algebra is commutative: all coefficients of negative powers in its fields vanish.

**How the definition helps.** Local constancy lets the product of two disc insertions extend across the point where they collide (our own). The vertex algebra reads its negative field coefficients from the poles of that product, so they vanish (our own).

**Paper or page:** [A note on vertex algebras and Costello-Gwilliam factorization algebras](https://arxiv.org/abs/2408.00412v2), [A note on vertex algebras and Costello-Gwilliam factorization algebras](https://arxiv.org/abs/2408.00412v2). It says: “then the vertex algebra 𝐕(ℱ) is commutative.”

**Sources:**

- [Yusuke Nishinaka, A note on vertex algebras and Costello-Gwilliam factorization algebras](https://arxiv.org/abs/2408.00412v2)

### Rationality excludes triplet character anomalies

**Remember:** A VOA is rational when every admissible module is a direct sum of simples, C₂-cofinite when a₍₋₂₎b have finite-codimensional span, and a character traces q raised to L₀ − c/24.

*Rules out counterexamples.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A vertex operator algebra is rational if every admissible module is a direct sum of simple modules. It is C₂-cofinite if the products a₍₋₂₎b span a subspace of finite codimension. The character of a module M is the graded trace of q raised to L₀ − c/24, where q = exp(2πiτ).

**Problem.** Let V be a simple self-dual vertex operator algebra of CFT type that is rational and C₂-cofinite. The characters of its simple modules span a space invariant under τ ↦ τ+1 and τ ↦ −1/τ.

**How the definition helps.** Rationality makes every module a direct sum of simple modules, so every character is a sum of the finitely many simple characters (our own). Zhu’s modular invariance theorem shows, under these hypotheses, that the span of the simple characters is closed under the modular group. Without rationality this fails for the C₂-cofinite triplet algebra W(2). There the inversion of a simple character produces a term with τ times a theta-function derivative, outside the span (our own illustration).

**Wikipedia:** [Zhu algebra](https://en.wikipedia.org/wiki/Zhu_algebra). It says: “the triplet vertex operator algebra is C₂-cofinite but not rational.”

**Paper or page:** [Character Vectors of Strongly Regular Vertex Operator Algebras](https://arxiv.org/abs/2111.04616v3), [Character Vectors of Strongly Regular Vertex Operator Algebras](https://arxiv.org/abs/2111.04616v3). It says: “Then 𝔠𝔥\[V\] is a right Γ-submodule of 𝔉.”

**Sources:**

- [Cameron Franc, Geoffrey Mason, Character Vectors of Strongly Regular Vertex Operator Algebras](https://arxiv.org/abs/2111.04616v3)
- [Fuchs, Hwang, Semikhatov and Tipunin, Nonsemisimple Fusion Algebras and the Verlinde Formula](https://doi.org/10.1007/s00220-004-1058-y)
- [Yongchang Zhu, Modular invariance of characters of vertex operator algebras](https://doi.org/10.1090/s0894-0347-96-00182-8)

### Sewing proves field associativity

**Remember:** A geometric VOA of central charge zero gives operations on spheres with marked punctures and coordinates, and sewing glues spheres at admissible punctures to compose them.

*True by definition.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA, math-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A geometric vertex operator algebra of central charge zero gives a multilinear operation for each sphere with marked punctures and local coordinates. Its sewing axiom says that gluing two such spheres at an admissible pair of punctures gives the composite of their operations. The composite is a sum over the intermediate weight spaces (our own).

**Problem.** Take states u, v, w of the corresponding vertex operator algebra and pair the output with any graded dual vector. The product Y(u,z₁)Y(v,z₂)w and the iterate Y(Y(u,z₁ − z₂)v,z₂)w agree wherever \|z₁\| &gt; \|z₂\| &gt; \|z₁ − z₂\| &gt; 0.

**How the definition helps.** Both expressions come from sewing the same four-point sphere in two ways, so they agree (our own). The inequalities put both sewing sums inside their regions of convergence. Huang’s equivalence theorem supplies convergence and matches the geometric operations with the formal fields.

**nLab:** [vertex operator algebra](https://ncatlab.org/nlab/show/vertex+operator+algebra). It says: “Composition of such spheres is by gluing along punctures.”

**Sources:**

- [Yi-Zhi Huang, Two-Dimensional Conformal Geometry and Vertex Operator Algebras](https://doi.org/10.1007/978-1-4612-4276-5)

### Twisting by the coordinate torsor makes vertex algebra bundles coordinate-free

**Remember:** A quasi-conformal vertex algebra V integrates Lₙ for n ≥ 0 to an Aut 𝒪 action, and 𝒱 is the bundle associated with the curve’s formal-coordinate Aut 𝒪-bundle.

*True by definition. Confidence: medium.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA, math.AG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a smooth curve X, the formal coordinates at all points form a principal bundle for Aut 𝒪, the group of coordinate changes z ↦ a₁z + a₂z² + … with a₁ ≠ 0. A vertex algebra V is quasi-conformal if its Lₙ with n ≥ 0 integrate to an action of Aut 𝒪. The bundle 𝒱 is associated with this principal bundle and this action.

**Problem.** For every quasi-conformal vertex algebra V and smooth curve X, the bundle 𝒱 needs no choice of coordinate. It carries a flat connection given by L₋₁, and the vertex operation becomes a coordinate-independent structure that makes 𝒱 a chiral algebra on X.

**How the definition helps.** An associated bundle depends only on the principal bundle and the group action, so 𝒱 is coordinate-free by construction. The work moves into integrating the Lₙ to an action of Aut 𝒪. It also moves into Huang's formula for how fields change under coordinate changes, which makes the vertex operation compatible with the gluing.

**Wikipedia:** [Vertex operator algebra](https://en.wikipedia.org/wiki/Vertex_operator_algebra). It says: “there is a natural way to attach a chiral algebra on a smooth algebraic curve to any vertex operator algebra.”

**Sources:**

- [Edward Frenkel, David Ben-Zvi, Vertex Algebras and Algebraic Curves, AMS Mathematical Surveys and Monographs 88 (2004)](https://doi.org/10.1090/surv/088)
- [Alexander Beilinson, Vladimir Drinfeld, Chiral Algebras, AMS Colloquium Publications 51 (2004)](https://doi.org/10.1090/coll/051)

### Zhu’s algebra detects endomorphisms

**Remember:** Zhu’s algebra of a VOA V quotients V by residues of (1+z)ʰY(a,z)b/z² for weight-h states a, multiplies via residues of (1+z)ʰY(a,z)b/z, and acts on degree zero via zero modes.

*Makes the theorem clean to state or prove.* MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA, math.RA. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Zhu’s algebra of a vertex operator algebra V is V modulo the span of all residues of F(z)/z², with product the class of the residue of F(z)/z. Here F(z) = (1+z)ʰY(a,z)b for a state a of weight h and any state b. Zhu’s algebra acts on the degree-zero space of every graded module through the zero modes of the fields (our own).

**Problem.** Let M be a simple admissible module, graded by nonnegative integers compatibly with the field modes, with nonzero degree zero. Restriction identifies its module endomorphism ring with the endomorphism ring of its degree-zero space over Zhu’s algebra.

**How the definition helps.** A simple module is generated by its degree-zero space, so restriction to that space is injective (our own). Zhu’s induction builds a module from any module over Zhu’s algebra, and its simple quotient recovers M (our own). Induction is functorial, so every endomorphism of the bottom extends to M (our own).

**Paper or page:** [Endomorphism property of vertex operator algebras over arbitrary fields](https://arxiv.org/abs/2211.16573v2), [Endomorphism property of vertex operator algebras over arbitrary fields](https://arxiv.org/abs/2211.16573v2). It says: “End\[V\](M) ≅ End\[A(V)\](M(0)).”

**Sources:**

- [Chao Yang, Jianqi Liu, Endomorphism property of vertex operator algebras over arbitrary fields](https://arxiv.org/abs/2211.16573v2)
- [Yongchang Zhu, Modular invariance of characters of vertex operator algebras](https://doi.org/10.1090/s0894-0347-96-00182-8)

### Quadratic operators preserve Jordan invertibility

**Remember:** A unital quadratic Jordan algebra equips a module with linear operators U(x) quadratic in x, U(1) = id, and U(U(x)y) = U(x)U(y)U(x), calling x invertible when U(x) is.

*True by definition.* MSC 17C05 (Identities and free Jordan structures). arXiv math.RA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A unital quadratic Jordan algebra is a module with a linear operator U(x) for each element x, quadratic in x, with U(1) the identity. Its axioms include the fundamental identity U(U(x)y) = U(x)U(y)U(x). An element x is invertible when U(x) is an invertible linear map.

**Problem.** In a unital quadratic Jordan algebra, U(x)y is invertible whenever x and y are invertible.

**How the definition helps.** The fundamental identity writes U(U(x)y) as a product of three invertible operators, so U(x)y is invertible (our own). With the bilinear Jordan product and two invertible, this identity needs a long proof; here it is an axiom.

**nLab:** [quadratic Jordan algebra](https://ncatlab.org/nlab/show/quadratic+Jordan+algebra). It says: “the fundamental identity holds: U(U(v) w) = U(v) U(w) U(v) for all v,w ∈ V,”

**Sources:**

- [Kevin McCrimmon. A Taste of Jordan Algebras (2004).](https://doi.org/10.1007/B97489)

### Jordan pairs accommodate rectangular matrices

**Remember:** A Jordan pair pairs two vector spaces via trilinear {abc}, symmetric in a,c from one and b from the other, where D(a,b)c = {abc} satisfies \[D(a,b),D(x,y)\] = D({abx},y) − D(x,{bay}).

*Makes the theorem clean to state or prove.* MSC 17C50 (Jordan structures associated with other structures). arXiv math.RA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Jordan pair is two vector spaces, each with a trilinear product {abc}. In each product, a, c and the output lie in one space, and the middle input b lies in the other. Each product is symmetric in a and c, and the operators D(a,b)c = {abc} satisfy \[D(a,b),D(x,y)\] = D({abx},y) − D(x,{bay}).

**Problem.** Over a field of characteristic zero, the spaces of m-by-n and n-by-m matrices form a Jordan pair with triple products abc + cba.

**How the definition helps.** With b of the opposite shape, abc + cba has the shape of a and c, as a Jordan pair needs. Our own check puts the m-by-n and n-by-m matrices in opposite off-diagonal blocks of square matrices, where the double bracket is abc + cba. The theorem that transfers the Lie bracket identities to Jordan pairs then gives the axioms.

**nLab:** [Jordan pair](https://ncatlab.org/nlab/show/Jordan+pair). It says: “it makes sense when a and c are m × n matrices and b is an n × m matrix, or vice versa.”

**Sources:**

- [Ottmar Loos. Jordan Pairs (1975).](https://doi.org/10.1007/BFb0080843)

### In a formally real algebra, sums of squares give a partial order

**Remember:** An algebra is formally real when ∑ᵢ xᵢ² = 0 for finitely many elements forces every xᵢ = 0.

*True by definition. Confidence: medium.* MSC 17C55 (Finite-dimensional structures of Jordan algebras), 17C90, 13J25. arXiv math.RA, math.OA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An algebra is formally real if, for every finite list x₁,…,xₙ, the equality ∑ᵢ xᵢ² = 0 implies xᵢ = 0 for every i.

**Problem.** In a formally real algebra, the relation x ≤ y, meaning that y − x is a sum of squares, is a partial order.

**How the definition helps.** Formal reality forces antisymmetry. If both differences are sums of squares, their sum is zero, so every squared element vanishes (our own). The zero square gives reflexivity, and concatenating sums gives transitivity (our own).

**nLab:** [formally real algebra](https://ncatlab.org/nlab/show/formally+real+algebra), [Jordan algebra](https://ncatlab.org/nlab/show/Jordan+algebra). It says: “The last condition (as in any formally real algebra) gives J a partial ordering: if we write x ≤ y when the element y − x is a sum of squares”

**Sources:**

- [Pascual Jordan, John von Neumann, Eugene Wigner, On an algebraic generalization of the quantum mechanical formalism, Annals of Mathematics 35 (1934) 29–64](https://doi.org/10.2307/1968117)
