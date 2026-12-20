### Finitely generated projectives prevent the Eilenberg swindle in K₀(R)

**Remember:** Restricting K₀(R) to finitely generated projectives blocks infinite direct-sum cancellation from killing K₀.

*Rules out counterexamples.* Rank \#953. MSC 19A99 (Grothendieck groups and K<sub>0</sub>), 18F25. arXiv math.KT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An additive category is one where maps can be added and finite direct sums exist. Its split Grothendieck group has a generator \[A\] for each object up to isomorphism and the relations \[A ⊕ B\] = \[A\] + \[B\]. The group K₀ of a ring applies this to finitely generated projective modules, a category with no infinite direct sums.

**Problem.** If an additive category has countable direct sums, then its split Grothendieck group is zero.

**How the definition helps.** For any A, the countable sum S of copies of A satisfies A ⊕ S ≅ S. The relation gives \[A\] + \[S\] = \[S\], so every generator vanishes. Finitely generated projectives exclude S: a countable sum of copies of ℤ is not finitely generated, and K₀(ℤ) = ℤ survives (our own example).

**nLab:** [Eilenberg swindle](https://ncatlab.org/nlab/show/Eilenberg+swindle). It says: “This is the reason that, for instance, one has to restrict oneself to categories of finitely generated (projective) modules (which lack infinite direct sums)”

**Sources:** none listed.

### The representation ring turns characters into a ring homomorphism

**Remember:** Taking formal differences of finite-dimensional G-representations under ⊕ and ⊗ turns characters into a ring map.

*True by definition.* Rank \#3367. MSC 19A22 (Frobenius induction, Burnside and representation rings), 20C15. arXiv math.RT, math.KT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The representation ring R(G) of a group G over a field is the Grothendieck group of isomorphism classes of finite-dimensional linear representations under direct sum, made into a commutative ring by tensor product. Its elements are virtual representations \[V\] − \[W\].

**Problem.** For a finite or compact Lie group G over ℂ, taking traces gives an injective ring homomorphism from R(G) into class functions on G.

**How the definition helps.** Because the character of a direct sum is the sum of characters and the character of a tensor product is their product, the universal property of R(G) extends character evaluation immediately to a ring homomorphism (our own). Injectivity moves into the orthogonality of irreducible characters (our own).

**Wikipedia:** [Representation ring](https://en.wikipedia.org/wiki/Representation_ring). It says: “the representation ring (or Green ring after J. A. Green) of a group is a ring formed from all the (isomorphism classes of the) finite-dimensional linear representations of the group.”

**Sources:**

- Jean-Pierre Serre, Linear Representations of Finite Groups (1977)
- Graeme Segal, The representation ring of a compact Lie group, Publ. Math. IHÉS 34 (1968) 113–128

### Morita equivalence makes K₀ invariant across matrix and endomorphism rings

**Remember:** Defining ring equivalence via module categories makes K₀(Mₙ(R)) ≅ K₀(R) immediate without matrix computations.

*True by definition.* Rank \#3440. MSC 19A49 (K<sub>0</sub> of other rings), 16D90. arXiv math.KT, math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Two unital rings R and S are Morita equivalent if their categories of left modules R-Mod and S-Mod are additively equivalent. Equivalently, S ≅ End<sub>R</sub>(P)ᵒᵖ for a finitely generated projective generator P of R-Mod.

**Problem.** Every Morita equivalence induces an isomorphism K₀(R) ≅ K₀(S), and in particular K₀(Mₙ(R)) ≅ K₀(R) for all n ≥ 1.

**How the definition helps.** Because K₀ depends only on the additive category of finitely generated projective modules, any equivalence of module categories preserves projectives and direct sums, making K₀-invariance automatic (our own). The hard work is Morita's theorem characterizing such equivalences via bimodules and progenerators.

**Wikipedia:** [Morita equivalence](https://en.wikipedia.org/wiki/Morita_equivalence). It says: “In abstract algebra, Morita equivalence is a relationship defined between rings that preserves many ring-theoretic properties. More precisely, two rings R, S are Morita equivalent (denoted by R≈S) if their categories of modules are additively equivalent (denoted by RM≈SM).”

**Sources:**

- T. Y. Lam, Lectures on Modules and Rings (1999)

### Reduced K̃₀(R) isolates the ideal class group of a Dedekind domain

**Remember:** Quotienting K₀(R) by free modules isolates the ideal class group Cl(R) for every Dedekind domain.

*True by definition.* Rank \#8982. MSC 19A31 (K<sub>0</sub> of group rings and orders), 11R29. arXiv math.KT, math.NT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a ring R where rank is well-defined, reduced K-theory K̃₀(R) is the kernel of the rank homomorphism K₀(R) → ℤ, equivalently K₀(R) modulo the subgroup generated by free modules \[Rⁿ\].

**Problem.** For a Dedekind domain R such as the ring of integers 𝒪<sub>F</sub> of a number field, K̃₀(R) is naturally isomorphic to the ideal class group Cl(R), so K₀(R) ≅ ℤ ⊕ Cl(R).

**How the definition helps.** Modding out free modules discards rank and leaves only the Steinitz determinant class in the Picard/class group (our own). The classification of finitely generated projective modules over a Dedekind domain as Rⁿ⁻¹ ⊕ I then turns direct sums into ideal multiplication (our own).

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory), [Ideal class group](https://en.wikipedia.org/wiki/Ideal_class_group). It says: “For a commutative ring R, the group K0(R) is related to the Picard group of R, and when R is the ring of integers in a number field, this generalizes the classical construction of the class group.”

**Sources:**

- John Milnor, Introduction to Algebraic K-Theory (1971)
- Charles A. Weibel, The K-book: An Introduction to Algebraic K-theory (2013)

### Rank classifies projective K₀ of every commutative local ring

**Remember:** Over a local ring every finitely generated projective module is free, so rank identifies K₀(R) with ℤ.

*Rules out counterexamples.* Rank \#9668. MSC 19A49 (K<sub>0</sub> of other rings), 13C10. arXiv math.KT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** K₀ of a ring is the group of formal differences of finitely generated projective modules, with direct sum as addition. A finitely generated projective module is a direct summand of a finite free module.

**Problem.** Rank identifies K₀ of a commutative local ring, a ring with one maximal ideal, with ℤ.

**How the definition helps.** Over a commutative local ring every finitely generated projective module is free, by the local freeness theorem (our own explanation). So rank is its only invariant, and rank adds under direct sum. Formal differences of nonnegative ranks give ℤ. Without the projective condition this fails: over ℤ/4ℤ, direct-sum classes of ℤ/2ℤ and ℤ/4ℤ stay independent (our own).

**Paper or page:** [Algebra](https://stacks.math.columbia.edu/tag/00JJ). It says: “Every finite projective R-module is finite free.”

**Sources:** none listed.

### Stably free modules separate K₀-triviality from freeness

**Remember:** Calling M stably free when M ⊕ Rⁿ is free captures exact K₀-triviality while exposing non-free projectives like TS².

*Rules out counterexamples.* Rank \#12992. MSC 19A13 (Stability for projective modules), 13C10. arXiv math.KT, math.AC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A finitely generated module M over a ring R is stably free if there exists a finitely generated free module F such that M ⊕ F is free. Equivalently, M is projective and its class in K₀(R) equals the class of a free module.

**Problem.** A projective module is stably free if and only if it admits a finite free resolution, yet stably free modules need not be free (for example, sections of the tangent bundle of S²), whereas over polynomial rings k\[x₁, …, xₙ\] every projective module is free (Quillen–Suslin).

**How the definition helps.** Because K₀ identifies modules after adding a free summand, stable freeness is the exact geometric condition for vanishing in K̃₀(R) (our own). Distinguishing stable freeness from freeness isolates cancellation theorems such as Bass cancellation and Quillen–Suslin (our own).

**Wikipedia:** [Stably free module](https://en.wikipedia.org/wiki/Stably_free_module), [Quillen–Suslin theorem](https://en.wikipedia.org/wiki/Quillen%E2%80%93Suslin_theorem). It says: “A module M over a ring R is stably free if there exists a free finitely generated module F over R such that M ⊕ F is a free module. A projective module is stably free if and only if it possesses a finite free resolution.”

**Sources:**

- Tsit-Yuen Lam, Serre's Problem on Projective Modules (2006)
- Daniel Quillen, Projective modules over polynomial rings, Invent. Math. 36 (1976) 167–171

### Whitehead's lemma equates elementary matrices with \[GL(R), GL(R)\]

**Remember:** Writing diag(u, u⁻¹) as four elementary shears proves E(R) = \[GL(R), GL(R)\], making K₁(R) computable via row moves.

*True by definition.* Rank \#1893. MSC 19B14 (Stability for linear groups), 19B99. arXiv math.KT, math.RA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For any unital ring R, E(R) is the subgroup of the stable linear group GL(R) generated by all elementary transvections e<sub>ij</sub>(s) = I + s E<sub>ij</sub> (i ≠ j). Whitehead's factorization expresses every block matrix diag(A, A⁻¹) explicitly as a product of elementary block matrices.

**Problem.** Whitehead's lemma proves E(R) = \[GL(R), GL(R)\] for every ring R, so K₁(R) = GL(R)/E(R) is automatically abelian and equals the abelianization of GL(R).

**How the definition helps.** Because every commutator \[A, B\] is a product of diag(X, X⁻¹) blocks after doubling matrix size, the explicit four-shear identity forces \[GL(R), GL(R)\] ⊆ E(R), while the Steinberg commutator e<sub>ik</sub>(st) = \[e<sub>ij</sub>(s), e<sub>jk</sub>(t)\] gives the reverse inclusion (our own). The hard work is finding the exact four-factor identity that works over noncommutative rings.

**Wikipedia:** [Whitehead's lemma](https://en.wikipedia.org/wiki/Whitehead%27s_lemma). It says: “Whitehead's lemma is a technical result in abstract algebra used in algebraic K-theory. The name "Whitehead's lemma" also refers to the closely related result that the derived group of the stable general linear group is the group generated by elementary matrices. In symbols, E(A)=\[GL(A),GL(A)\].”

**Sources:**

- J. Milnor, Introduction to Algebraic K-Theory (1971)

### Abelianizing GL(R) makes every abelian-valued matrix invariant factor

**Remember:** Defining K₁(R) as GL(R)ᵃᵇ gives a universal determinant through which every homomorphism to an abelian group factors.

*True by definition.* Rank \#6154. MSC 19B99 (Whitehead groups and K<sub>1</sub>). arXiv math.KT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** For a unital ring R, let GL(R) be the union of the groups GLₙ(R) under A ↦ diag(A,1). K₁(R) is the abelianization of GL(R), that is, GL(R) divided by its commutator subgroup.

**Problem.** Every group homomorphism from GL(R) to an abelian group factors uniquely through K₁(R). The determinant over a commutative ring is one example.

**How the definition helps.** A homomorphism to an abelian group kills every commutator, so it factors uniquely through the quotient by the commutator subgroup (our own). Whitehead's lemma says that this subgroup is E(R), the subgroup generated by elementary matrices, so K₁(R) is also GL(R)/E(R).

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “K₁(A) is the abelianization of the infinite general linear group”

**Sources:** none listed.

### The Witt index splits every quadratic form into hyperbolic and anisotropic parts

**Remember:** Counting the maximal totally isotropic dimension splits any nonsingular form uniquely as m·H ⊥ q<sub>an</sub> (Witt decomposition).

*Makes the theorem clean to state or prove.* Rank \#6200. MSC 19G05 (Stability for quadratic modules), 11E04, 11E88. arXiv math.KT, math.RA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In a nonsingular quadratic space (V, q), a subspace W is totally isotropic if q vanishes identically on W. The Witt index (isotropy index) of (V, q) is the maximum dimension of a totally isotropic subspace of V.

**Problem.** Witt's decomposition theorem proves that every nonsingular quadratic space splits uniquely up to isometry as V ≅ H<sup>m</sup> ⊥ V<sub>an</sub>, where m is the Witt index and V<sub>an</sub> is anisotropic, giving each Witt class a unique minimal representative.

**How the definition helps.** Pairing each basis vector of a maximal totally isotropic subspace with a dual isotropic vector peels off exactly m hyperbolic planes, leaving an anisotropic core whose uniqueness follows from Witt cancellation (our own). The hard work is verifying that all maximal totally isotropic subspaces have the same dimension.

**Wikipedia:** [Isotropic quadratic form](https://en.wikipedia.org/wiki/Isotropic_quadratic_form). It says: “Suppose that (V, q) is quadratic space and W is a subspace of V. Then W is called an isotropic subspace of V if some vector in it is isotropic, a totally isotropic subspace if all vectors in it are isotropic, and an anisotropic subspace if it does not contain any (non-zero) isotropic vectors. The isotropy index of a quadratic space is the maximum of the dimensions of the totally isotropic subspaces.”

**Sources:**

- T. Y. Lam, Introduction to Quadratic Forms over Fields (2005)

### Killing hyperbolic planes makes signature an isomorphism W(ℝ) ≅ ℤ

**Remember:** Cancelling positive and negative squares in pairs leaves only the signature, identifying the real Witt ring with ℤ.

*Rules out counterexamples.* Rank \#7210. MSC 19G12 (Witt groups of rings), 11E81. arXiv math.KT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The real Witt ring has nonsingular symmetric bilinear forms on finite-dimensional real spaces as elements, with direct sum as addition and tensor product as multiplication. It sets every hyperbolic plane, one positive square plus one negative square, equal to zero, so opposite squares cancel in pairs.

**Problem.** Signature identifies the real Witt ring with ℤ as a ring.

**How the definition helps.** Sylvester’s law makes the numbers of positive and negative squares well defined, and cancelling hyperbolic planes leaves only their difference, the signature (our own proof). Every integer occurs, orthogonal sums add signatures, and tensor products multiply them.

**Wikipedia:** [Witt group](https://en.wikipedia.org/wiki/Witt_group). It says: “Sylvester's law of inertia holds for quadratic forms over k and the signature defines a ring homomorphism”

**Sources:** none listed.

### Topological K⁰(X) turns complex vector bundles into a cohomology ring

**Remember:** Applying the Grothendieck group to complex vector bundles under ⊕ and ⊗ makes K⁰(X) a homotopy-invariant ring.

*True by definition.* Rank \#778. MSC 19L99 (Topological K-theory), 55N15. arXiv math.KT, math.AT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** For a compact Hausdorff space X, complex topological K-theory K⁰(X) is the Grothendieck group of isomorphism classes of finite-rank complex vector bundles over X under Whitney sum, with multiplication given by tensor product.

**Problem.** K⁰ is a contravariant homotopy functor from compact Hausdorff spaces to commutative rings, with K⁰(pt) ≅ ℤ via vector-space rank.

**How the definition helps.** Pullback of bundles preserves direct sums and tensor products, so the Grothendieck group automatically upgrades bundle operations into a commutative ring functor (our own). Homotopy invariance moves into the fact that homotopic maps pull back isomorphic bundles over compact spaces (our own).

**Wikipedia:** [Topological K-theory](https://en.wikipedia.org/wiki/Topological_K-theory). It says: “Kk(X) is defined to be the Grothendieck group of the commutative monoid of isomorphism classes of finite-dimensional k-vector bundles over X under Whitney sum. Tensor product of bundles gives K-theory a commutative ring structure.”

**Sources:**

- Michael F. Atiyah, K-Theory (1967)
- Allen Hatcher, Vector Bundles and K-Theory (2003)

### Locally varying bundle rank identifies K⁰(X) with K₀(C(X))

**Remember:** Allowing vector bundle rank to vary across components matches bundles on compact X with projective C(X)-modules.

*Rules out counterexamples.* Rank \#1485. MSC 19L99 (Topological K-theory). arXiv math.KT. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Over a compact Hausdorff space X, bundle K-theory uses complex vector bundles whose fiber dimension is locally constant, so it may change between components. Algebraic K₀ of C(X), the ring of continuous complex functions, uses finitely generated projective modules, the direct summands of finite free modules.

**Problem.** Taking sections identifies bundle K-theory with the algebraic K₀ of the complex continuous functions on a compact Hausdorff space.

**How the definition helps.** The Serre–Swan theorem identifies bundles with finitely generated projective modules by taking sections. Ranks must be allowed to vary: on two points, the projection with values one and zero has an image of ranks one and zero (our own). No difference of bundles of constant rank gives that module (our own).

**Wikipedia:** [Serre–Swan theorem](https://en.wikipedia.org/wiki/Serre%E2%80%93Swan_theorem). It says: “the category of real finite-rank vector bundles on X is equivalent to the category of finitely generated projective modules over C(X).”

**Sources:**

- [Richard G. Swan, Vector bundles and projective modules](https://doi.org/10.1090/s0002-9947-1962-0143225-6)

### Defining relative K(X, A) as K̃(X/A) builds in excision

**Remember:** Collapsing a closed subspace A to a point defines K(X, A) = K̃(X/A) so excision holds by definition.

*True by definition.* Rank \#9045. MSC 19L99 (Topological K-theory). arXiv math.KT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For compact Hausdorff X and a nonempty closed subset A, relative K-theory K(X,A) is the reduced K-theory of X/A, the space with A collapsed to one point.

**Problem.** Removing an open subset of X contained in A leaves relative K-theory unchanged, provided some of A remains.

**How the definition helps.** If U is open, lies in A, and leaves some of A, then (X∖U)/(A∖U) and X/A are the same pointed space (our own). The natural map between them is a continuous bijection from a compact space to a Hausdorff space, so it is a homeomorphism (our own).

**nLab:** [topological K-theory](https://ncatlab.org/nlab/show/topological+K-theory). It says: “K(X,A) ≔ K̃(X/A).”

**Sources:** none listed.

### Exact-sequence relations in abelian G₀ cancel Euler boundaries

**Remember:** Imposing \[B\] = \[A\] + \[B/A\] for every exact sequence makes a bounded complex's Euler class equal its homology's.

*True by definition.* Rank \#4202. MSC 19A99 (Grothendieck groups and K<sub>0</sub>), 18F30. arXiv math.KT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** An abelian category is a category where kernels and quotients behave as they do for modules. Its Grothendieck group has one generator \[B\] for each object up to isomorphism. Its relations are \[B\] = \[A\] + \[B/A\] for every subobject A of B.

**Problem.** In the Grothendieck group of an abelian category, a bounded complex has the same alternating sum of classes as its homology. In symbols, ∑ (−1)ⁱ\[Xᵢ\] = ∑ (−1)ⁱ\[Hᵢ(X)\].

**How the definition helps.** Let Zᵢ be the cycles and Bᵢ the boundaries in degree i. The relations give \[Xᵢ\] = \[Zᵢ\] + \[Bᵢ₋₁\], since Xᵢ/Zᵢ ≅ Bᵢ₋₁, and \[Zᵢ\] = \[Bᵢ\] + \[Hᵢ\]. So each term contributes its homology and two boundary classes, and each boundary class cancels across adjacent degrees (our own proof).

**Paper or page:** [Grothendieck's proof of Hirzebruch-Riemann-Roch theorem](https://arxiv.org/abs/2511.06880v2). It says: “Then we have the following equality in K₀(𝒞) ∑ (−1)ⁱ\[Xᵢ\] = ∑ (−1)ⁱ\[Hᵢ(X•)\].”

**Sources:** none listed.

### Elementary subgroups generate the representation ring R(G) by induction

**Remember:** Defining elementary subgroups as cyclic × p-group gives the exact atoms whose induced 1D characters span R(G).

*Makes the theorem clean to state or prove.* Rank \#4250. MSC 19A22 (Frobenius induction, Burnside and representation rings), 20C15. arXiv math.KT, math.RT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A subgroup E of a finite group G is p-elementary if E ≅ C × P is the direct product of a cyclic group C of order prime to p and a p-group P. An elementary subgroup is a subgroup that is p-elementary for some prime p.

**Problem.** Brauer's induction theorem states that every virtual character in the representation ring R(G) is an integer linear combination of characters induced from one-dimensional characters of elementary subgroups.

**How the definition helps.** Choosing elementary subgroups captures the smallest class closed under splitting primes where monomial characters suffice, so induction surjects onto R(G) with integer coefficients (our own). The hard work is proving congruences modulo p in the ring of cyclotomic integers to pass from rational Artin induction to integral combinations.

**Wikipedia:** [Brauer's theorem on induced characters](https://en.wikipedia.org/wiki/Brauer%27s_theorem_on_induced_characters). It says: “Brauer's theorem on induced characters, often known as Brauer's induction theorem, and named after Richard Brauer, is a basic result in the branch of mathematics known as character theory, which is part of the representation theory of finite groups.”

**Sources:**

- J.-P. Serre, Linear Representations of Finite Groups (1977)

### Rank exceeding Krull dimension forces projective splitting and cancellation

**Remember:** Once projective rank exceeds Krull dimension d, a free summand splits off (Serre) and stable freeness cancels (Bass).

*Rules out counterexamples.* Rank \#6428. MSC 19A13 (Stability for projective modules), 13C10. arXiv math.KT, math.AC. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Over a commutative Noetherian ring R of Krull dimension d, a finitely generated projective module P has local rank r(p) = dim<sub>κ(p)</sub>(P<sub>p</sub> / p P<sub>p</sub>) at each prime p. The excess rank condition requires r(p) &gt; d at every prime.

**Problem.** Serre's splitting theorem guarantees that P ≅ Q ⊕ R whenever rank(P) &gt; d, and Bass's cancellation theorem proves P ⊕ R ≅ Q ⊕ R implies P ≅ Q once rank(P) &gt; d, so K₀ classes stabilize past rank d.

**How the definition helps.** Comparing local rank directly to the Krull dimension isolates the exact threshold where low-dimensional obstructions like the tangent bundle of S² disappear (our own). The hard work is finding a unimodular element in P via prime avoidance and elementary transvections.

**Wikipedia:** [Projective module](https://en.wikipedia.org/wiki/Projective_module). It says: “A basic motivation of the theory is that projective modules (at least over certain commutative rings) are analogues of vector bundles. Every free module is a projective module, but the converse fails to hold over some rings, such as Dedekind rings that are not principal ideal domains.”

**Sources:**

- H. Bass, Algebraic K-Theory (1968)

### Mackey functors axiomatize restriction and transfer for induction theorems

**Remember:** Packaging restriction, induction, and the double-coset formula as a Mackey functor makes Dress induction uniform.

*Makes the theorem clean to state or prove.* Rank \#7455. MSC 19A22 (Frobenius induction, Burnside and representation rings), 20C15. arXiv math.KT, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Mackey functor M on a finite group G assigns an abelian group M(H) to each subgroup H ≤ G with restriction maps M(K) → M(H) and transfer maps M(H) → M(K) for H ≤ K, compatible with conjugation and obeying the Mackey double-coset formula.

**Problem.** Dress's induction theorem computes the defect group of any Mackey functor M from its restriction to hyperelementary subgroups, unifying Artin, Brauer, and Swan induction across K₀, Burnside rings, and representation rings.

**How the definition helps.** Abstracting the double-coset compatibility into a categorical axiom lets every induction theorem follow from the single universal case of the Burnside ring (our own). The hard work is analyzing prime ideals of the Burnside ring via marks to identify the minimal family of subgroups carrying surjective transfer.

**Wikipedia:** [Mackey functor](https://en.wikipedia.org/wiki/Mackey_functor). It says: “In mathematics, particularly in representation theory and algebraic topology, a Mackey functor is a type of functor that generalizes various constructions in group theory and equivariant homotopy theory. Named after American mathematician George Mackey, these functors were first introduced by German mathematician Andreas Dress in 1971.”

**Sources:**

- A. W. M. Dress, Contributions to the theory of induced representations, Lecture Notes in Math. 342 (1973)

### Spectral sequence pages preserve alternating Euler classes in G₀

**Remember:** Exact-sequence additivity in G₀ cancels boundaries at every page, making the Euler class invariant to E<sub>∞</sub>.

*True by definition.* Rank \#7521. MSC 19A99 (Grothendieck groups and K<sub>0</sub>), 18G40. arXiv math.KT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In the Grothendieck group of an abelian category, every object B has a class \[B\], and \[B\] = \[A\] + \[B/A\] for every subobject A. A spectral sequence has pages Eᵣ with entries Eᵣ(p,q). Each page is the homology of the previous page under a differential that changes p+q by one.

**Problem.** If one page has finitely many nonzero entries, the sum ∑ (−1)ᵖ⁺ᑫ\[Eᵣ(p,q)\] is the same for every later page. For the spectral sequence of a bounded complex with a finite filtration, this sum equals the alternating sum of its cohomology classes.

**How the definition helps.** The relation \[B\] = \[A\] + \[B/A\] makes a finite complex and its homology have the same alternating sum of classes. Each page is such a complex, graded by p+q, with the next page as its homology, so the sum does not change (our own proof). Convergence makes the final entries the successive quotients of a filtration of cohomology, and the quotient relations add them back together. With direct-sum relations alone, each of these short exact sequences would have to split.

**Paper or page:** [Homology](https://stacks.math.columbia.edu/tag/0BDW). It says: “Then only a finite number of Hⁿ(K•) are nonzero and we have ∑ (−1)ⁿ\[Hⁿ(K•)\] = ∑ (−1)ᵖ⁺ᑫ\[Eᵣ(p, q)\]”

**Sources:** none listed.

### Derived tensor product makes K₀ of perfect complexes a commutative ring

**Remember:** Bounding complexes of projectives keeps derived tensor products finite, giving K₀(Perf(R)) a ring structure.

*Rules out counterexamples.* Rank \#8219. MSC 19A49 (K<sub>0</sub> of other rings), 18F25. arXiv math.KT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A complex over a commutative ring is perfect if it is quasi-isomorphic (joined by homology isomorphisms) to a bounded complex of finitely generated projective modules. K₀ of perfect complexes has a generator \[P\] for each perfect complex P. Each mapping cone C of a map Q → P gives the relation \[P\] = \[Q\] + \[C\].

**Problem.** For every commutative ring, derived tensor product gives a ring structure on K₀ of perfect complexes.

**How the definition helps.** The tensor product of two bounded complexes of finitely generated projectives is again one, so the derived tensor product stays perfect (our own proof). Tensoring with a fixed complex preserves mapping cones, so it respects the relations of K₀ in each variable (our own proof). The ring in degree zero gives the unit. Without perfection the tensor can leave the category: over k\[x\]/(x²), k ⊗ᴸ k has homology in every degree (our own).

**Paper or page:** [Derived](https://stacks.math.columbia.edu/tag/0FCT). It says: “Then ⊗ induces a bilinear map K₀(𝒟) × K₀(𝒟′) → K₀(𝒟″) which sends (\[X\], \[X′\]) to \[X ⊗ X′\].”

**Sources:** none listed.

### Locally free class groups of orders isolate K̃₀(ℤG) and prove finiteness

**Remember:** Comparing an order ℤG to a maximal order via locally free modules isolates K̃₀(ℤG) as a finite class group Cl(ℤG).

*Makes the theorem clean to state or prove.* Rank \#9884. MSC 19A31 (K<sub>0</sub> of group rings and orders), 16H10. arXiv math.KT, math.NT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a ℤ-order Λ in a finite-dimensional semisimple ℚ-algebra A (such as Λ = ℤG), a finitely generated Λ-module P is locally free if P<sub>p</sub> is free over Λ<sub>p</sub> at every prime p. The locally free class group Cl(Λ) is the kernel of the rank map on the Grothendieck group of locally free Λ-modules.

**Problem.** Swan's theorem proves that every finitely generated projective ℤG-module is locally free, so K̃₀(ℤG) = Cl(ℤG), and Jordan–Zassenhaus shows this class group is always finite.

**How the definition helps.** Replacing global projectivity by local freeness at every prime aligns K̃₀(ℤG) with adelic double cosets and maximal orders, making finiteness and Mayer–Vietoris comparisons tractable (our own). The hard work is Swan's theorem that projective ℤG-modules become free after tensoring with ℚ and localizing at primes.

**Wikipedia:** [Order (ring theory)](https://en.wikipedia.org/wiki/Order_%28ring_theory%29). It says: “In an algebraic number field K, an order is a ring of algebraic integers whose field of fractions is K, and the maximal order, often denoted 𝒪K, is the ring of all algebraic integers in K. Giving the same name to such seemingly different notions is motivated by the local–global principle that relates properties of a number field with properties of all its local fields.”

**Sources:**

- C. W. Curtis and I. Reiner, Methods of Representation Theory, Vol. II (1987)

### Exact-category K₀ remembers nonsplit short exact sequences

**Remember:** Imposing \[M\] = \[L\] + \[N\] on chosen exact sequences collapses extensions, distinguishing exact K₀ from split K₀.

*Rules out counterexamples.* Rank \#10880. MSC 19A49 (K<sub>0</sub> of other rings), 19D06. arXiv math.KT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For an exact category, a category with a chosen class of short exact sequences, K₀ has a generator \[M\] for each object up to isomorphism. Each chosen sequence L ↪︎ M ↠ N gives the relation \[M\] = \[L\] + \[N\]. The split exact structure chooses only the split sequences.

**Problem.** For finite modules over ℤ/4ℤ, all short exact sequences give K₀ ≅ ℤ. Using only split sequences gives K₀ ≅ ℤ².

**How the definition helps.** With split sequences only, the relations record direct sums, and unique decomposition into copies of ℤ/2ℤ and ℤ/4ℤ gives ℤ² (our own calculation). With all sequences, the nonsplit sequence ℤ/2ℤ ↪︎ ℤ/4ℤ ↠ ℤ/2ℤ forces \[ℤ/4ℤ\] = 2\[ℤ/2ℤ\]. Composition length respects every exact sequence and sends \[ℤ/2ℤ\] to 1, so the group is ℤ.

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “the Q-construction works directly with short exact sequences.”

**Sources:**

- [Daniel Quillen, Higher algebraic K-theory I (1973)](https://doi.org/10.1007/BFb0067053)

### Idempotent matrices lift K₀ across nilpotent ideals

**Remember:** Representing projective modules by idempotent matrices e² = e lets K₀ lift cleanly across nilpotent ideals.

*True by definition.* Rank \#13211. MSC 19A49 (K<sub>0</sub> of other rings), 13C10. arXiv math.KT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A finite projective module over a ring R is the image of an idempotent matrix e over R, one with e² = e. K₀(R) is the group of formal differences of these modules under direct sum.

**Problem.** Let I be an ideal in a commutative ring R such that some power of I is zero. Reduction gives K₀(R) ≅ K₀(R/I).

**How the definition helps.** Lifting a module from R/I to R means lifting one idempotent matrix, and idempotents lift across nilpotent ideals, so every module over R/I lifts (our own proof). Two lifts are isomorphic, since a lifted isomorphism composed with a lifted inverse is the identity plus a nilpotent map. So reduction is a bijection on module classes and hence on K₀.

**Paper or page:** [Algebra](https://stacks.math.columbia.edu/tag/0D47). It says: “Then there exists a finite projective R-module P such that P/IP ≅ P̄.”

**Sources:** none listed.

### Burnside marks as hom-set sizes make the mark map a ring homomorphism

**Remember:** Counting G-maps G/H → X makes each mark an additive and multiplicative ring map out of the Burnside ring.

*True by definition.* Rank \#13500. MSC 19A22 (Frobenius induction, Burnside and representation rings), 20C15. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a finite group G and a subgroup H, the H-mark of a finite G-set X is the number of G-maps G/H → X. This equals the number of points of X that H fixes. The Burnside ring is the ring of formal differences of finite G-sets under disjoint union and Cartesian product.

**Problem.** For each subgroup H, the H-mark gives a ring homomorphism from the Burnside ring to ℤ.

**How the definition helps.** Maps into a product are pairs of maps, so the count is multiplicative. A map from the transitive set G/H into a disjoint union lands in one piece, so the count is additive. The one-point set has mark one, so the count extends to a unital ring map on formal differences (our own explanation).

**nLab:** [table of marks](https://ncatlab.org/nlab/show/table+of+marks). It says: “all other steps use that the mark homomorphism is a ring homomorphism, which we made manifest by expressing the marks via hom-sets”

**Sources:** none listed.

### Dividing GL(R) by elementary matrices makes K₁ of fields and ℤ equal units

**Remember:** Stabilizing GLₙ(R) and modding out elementary matrices makes K₁(R) = GL(R)/E(R) abelian and equal to R× for fields.

*True by definition.* Rank \#1654. MSC 19B99 (Whitehead groups and K<sub>1</sub>), 19B14, 20H25. arXiv math.KT, math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Stabilize GLₙ(R) into GL(R) by embedding A ↦ diag(A, 1), and let E(R) be the subgroup generated by elementary matrices that add a ring multiple of one row to another. Whitehead's group K₁(R) is the quotient GL(R)/E(R).

**Problem.** For any ring R, K₁(R) is the abelianization of GL(R), and for a field or Euclidean domain like ℤ, the determinant gives K₁(R) ≅ R×.

**How the definition helps.** By Whitehead's lemma, E(R) = \[GL(R), GL(R)\] once matrices can double in size, so the quotient is automatically abelian. Over a field or Euclidean domain, row and column reduction factors every invertible matrix into elementary matrices and a 1×1 determinant entry, making det an isomorphism (our own).

**Wikipedia:** [Whitehead's lemma](https://en.wikipedia.org/wiki/Whitehead%27s_lemma). It says: “The name "Whitehead's lemma" also refers to the closely related result that the derived group of the stable general linear group is the group generated by elementary matrices.”

**Sources:**

- [J. Milnor, Introduction to Algebraic K-Theory, Annals of Mathematics Studies 72, Princeton University Press, 1971](https://doi.org/10.1515/9781400881796)

### Bass's stable range condition forces GLₙ(R) to surject onto K₁(R)

**Remember:** Requiring unimodular rows of length &gt; n to shorten by one entry bounds K₁-generation to GLₙ(R) (Bass stability).

*Makes the theorem clean to state or prove.* Rank \#4303. MSC 19B10 (Stable range conditions), 19B14. arXiv math.KT, math.AC. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A ring R satisfies Bass's stable range condition SR<sub>n+1</sub> (has stable range ≤ n) if whenever v<sub>0</sub>, v<sub>1</sub>, …, v<sub>n</sub> generate R as a left ideal, there exist t<sub>1</sub>, …, t<sub>n</sub> ∈ R such that v<sub>1</sub> − v<sub>0</sub> t<sub>1</sub>, …, v<sub>n</sub> − v<sub>0</sub> t<sub>n</sub> still generate R.

**Problem.** Bass's theorem proves that a commutative Noetherian ring of Krull dimension d has stable range at most d + 1, and whenever sr(R) ≤ n the map GL<sub>n</sub>(R)/E<sub>n</sub>(R) → K₁(R) is surjective (and injective for n ≥ sr(R) + 1 by Bass–Vaserstein).

**How the definition helps.** Shortening a unimodular column by elementary moves lets Gaussian elimination clear the last row and column once matrix size exceeds sr(R), collapsing GL<sub>n+1</sub> down to GL<sub>n</sub> modulo elementary matrices (our own). The hard work is bounding sr(R) by d + 1 using prime avoidance and establishing injective stability.

**Wikipedia:** [Stable range condition](https://en.wikipedia.org/wiki/Stable_range_condition). It says: “In mathematics, particular in abstract algebra and algebraic K-theory, the stable range of a ring R is the smallest integer n such that whenever v0,v1,...,vn in R generate the unit ideal (they form a unimodular row), there exist some t1,...,tnin R such that the elements vi−v0ti for 1≤i≤n also generate the unit ideal. If R is a commutative Noetherian ring of Krull dimension d , then the stable range of R is at most d+1 (a theorem of Bass).”

**Sources:**

- H. Bass, K-theory and stable algebra, Publ. Math. IHÉS 22 (1964)

### Relative elementary groups E(R, I) build the K₁–K₀ exact sequence

**Remember:** Taking the normal closure E(R, I) of I-elementary matrices defines K₁(R, I) and yields the exact K₁–K₀ sequence.

*Makes the theorem clean to state or prove.* Rank \#5550. MSC 19B14 (Stability for linear groups), 19A49. arXiv math.KT, math.RA. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a two-sided ideal I ⊆ R, let GL(R, I) = ker(GL(R) → GL(R/I)) and let E(R, I) be the normal subgroup of E(R) generated by all elementary matrices e<sub>ij</sub>(x) with x ∈ I. The relative group is K₁(R, I) = GL(R, I)/E(R, I).

**Problem.** Relative K₁ fits into the six-term exact sequence K₁(R, I) → K₁(R) → K₁(R/I) → K₀(R, I) → K₀(R) → K₀(R/I) and yields Milnor's Mayer–Vietoris sequence for Cartesian squares with one surjective map.

**How the definition helps.** Taking the normal closure in E(R) rather than the subgroup generated by I-shears alone makes E(R, I) = \[GL(R), GL(R, I)\], guaranteeing K₁(R, I) is abelian and exactness holds at K₁(R) (our own). The hard work is proving the relative Whitehead lemma and Milnor patching for projective modules.

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “The first adequate definition of K1 of a ring was made by Hyman Bass and Stephen Schanuel.”

**Sources:**

- J. Milnor, Introduction to Algebraic K-Theory (1971)

### The reduced norm defines SK₁(A) for central simple algebras

**Remember:** Taking the determinant after splitting a central simple algebra defines Nrd: K₁(A) → F<sup>×</sup>, isolating SK₁(A).

*Makes the theorem clean to state or prove.* Rank \#8280. MSC 19B28 (K<sub>1</sub> of group rings and orders), 16K20. arXiv math.KT, math.RA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a central simple algebra A of degree n over a field F, choose a splitting isomorphism A ⊗<sub>F</sub> E ≅ M<sub>n</sub>(E). The reduced norm Nrd(a) = det(a ⊗ 1) lies in F independently of the splitting, giving a map Nrd: K₁(A) → F<sup>×</sup> whose kernel is the reduced Whitehead group SK₁(A) = SL₁(A)/\[A<sup>×</sup>, A<sup>×</sup>\].

**Problem.** Wang's theorem proves SK₁(A) = 1 over every local or global field (so Nrd injects K₁(A) into F<sup>×</sup>), whereas Platonov's counterexamples to the Tannaka–Artin problem show SK₁(A) can be nontrivial over fields of higher cohomological dimension.

**How the definition helps.** Splitting A over an extension field descends the ordinary matrix determinant to an intrinsic homomorphism on K₁(A) (our own). The hard work is analyzing norm-one elements modulo commutators using local class field theory (Wang) or valuation filtrations (Platonov).

**Wikipedia:** [Central simple algebra](https://en.wikipedia.org/wiki/Central_simple_algebra). It says: “By the Artin–Wedderburn theorem, a finite-dimensional simple algebra A is isomorphic to the matrix algebra M(n,S) for some division ring S. Given two central simple algebras A \~ M(n,S) and B \~ M(m,T) over the same field F, A and B are called similar (or Brauer equivalent) if their division rings S and T are isomorphic.”

**Sources:**

- P. Draxl, Skew Fields, LMS Lecture Note Series 81 (1983)

### Automorphism-category K₁(𝒞) makes K₁ functorial on exact categories

**Remember:** Generating K₁(𝒞) from object automorphisms modulo composition and exact sequences extends K₁ beyond matrix rings.

*Makes the theorem clean to state or prove.* Rank \#9273. MSC 19B99 (Whitehead groups and K<sub>1</sub>), 19B28, 18F25. arXiv math.KT, math.CT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For an exact category 𝒞, Bass's K₁(𝒞) is the abelian group generated by pairs (P, α) where α ∈ Aut\_𝒞(P), subject to \[P, αβ\] = \[P, α\] + \[P, β\] and \[P, α\] = \[P', α'\] + \[P'', α''\] for every short exact sequence of automorphisms.

**Problem.** For finitely generated projective R-modules, K₁(Proj(R)) coincides canonically with GL(R)/E(R), immediately proving Morita invariance of K₁ and defining K₁ for schemes, orders, and coherent sheaves.

**How the definition helps.** Replacing matrices by coordinate-free automorphisms of objects makes equivalence of categories induce K₁-isomorphisms by inspection (our own). The hard work is showing that every automorphism of a projective module becomes an elementary matrix after stabilizing with a complement.

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “The first adequate definition of K1 of a ring was made by Hyman Bass and Stephen Schanuel.”

**Sources:**

- H. Bass, Algebraic K-Theory (1968)

### Stabilizing GLₙ kills elementary commutators and small-size anomalies

**Remember:** Embedding GLₙ into GL(R) makes every elementary shear a commutator, avoiding low-rank exceptions like GL₂(𝔽₂).

*Rules out counterexamples.* Rank \#9937. MSC 19B14 (Stability for linear groups). arXiv math.KT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** K₁ of a ring R with identity is the abelianization of the stable group GL(R). Here GL(R) is the union of the groups GLₙ(R) of invertible matrices, with A identified with diag(A,1).

**Problem.** Every elementary row addition eᵢⱼ(a), the identity matrix plus a in the off-diagonal position (i,j), is trivial in K₁(R). Without stabilizing this can fail: over 𝔽₂ a row addition is nontrivial in the abelianization of GL₂(𝔽₂).

**How the definition helps.** Stabilizing gives every row addition eᵢⱼ(a) a spare index k, and then eᵢⱼ(a) is the commutator of eᵢₖ(a) and eₖⱼ(1) (our own). A commutator dies in any abelianization, so eᵢⱼ(a) is trivial in K₁(R) (our own). Over 𝔽₂ the two-by-two group permutes the three nonzero vectors, a row addition swaps two of them, and its sign survives abelianization (our own). The Whitehead lemma upgrades this to equality of the stable elementary and commutator subgroups (our own).

**nLab:** [Steinberg group](https://ncatlab.org/nlab/show/Steinberg+group). It says: “By the above Whitehead lemma this is also Gℓ(R)/E(R).”

**Sources:** none listed.

### Special Whitehead group SK₁(R) isolates elementary-factorization failure

**Remember:** Defining SK₁(R) = SL(R)/E(R) splits K₁(R) ≅ R× ⊕ SK₁(R) and isolates determinant-one elementary obstructions.

*True by definition.* Rank \#13054. MSC 19B99 (Whitehead groups and K<sub>1</sub>), 19B14. arXiv math.KT, math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a commutative ring R, the special Whitehead group is SK₁(R) = SL(R)/E(R), the kernel of the determinant homomorphism det: K₁(R) → R×.

**Problem.** For any commutative ring R, K₁(R) splits as R× ⊕ SK₁(R); SK₁(R) vanishes for Euclidean domains and rings of integers in number fields, but can be nonzero even for principal ideal domains.

**How the definition helps.** Embedding R× as 1×1 matrices splits the determinant surjection K₁(R) → R× automatically, so SK₁(R) isolates the exact obstruction to writing every determinant-one matrix as a product of elementary transvections (our own). Computing SK₁ moves into Mennicke symbols and Bass–Milnor–Serre (our own).

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “The determinant is split by including the group of units A× = GL(1, A) into the general linear group GL(A), so K1(A) splits as the direct sum of the group of units and the special Whitehead group: K1(A) ≅ A× ⊕ SK1(A).”

**Sources:**

- Hyman Bass, Algebraic K-Theory (1968)
- John Milnor, Introduction to Algebraic K-Theory (1971)

### The Dieudonné determinant computes K₁ of any division ring

**Remember:** Abelianizing the target D×/\[D×, D×\] defines a determinant on GLₙ(D) that identifies K₁(D) with D×/\[D×, D×\].

*True by definition.* Rank \#13219. MSC 19B28 (K<sub>1</sub> of group rings and orders), 16K20. arXiv math.KT, math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a division ring D, the Dieudonné determinant is the group homomorphism det: GLₙ(D) → D×/\[D×, D×\] invariant under elementary row additions and sending a diagonal matrix to the product of its entries modulo commutators.

**Problem.** For every division ring D, the Dieudonné determinant descends to an isomorphism K₁(D) ≅ D×/\[D×, D×\].

**How the definition helps.** Passing to the abelianization D×/\[D×, D×\] absorbs the order ambiguities of noncommutative Gaussian elimination so row reduction collapses every matrix to a unique 1×1 residue class (our own). Checking well-definedness under Bruhat/row moves is Dieudonné's theorem (our own).

**Wikipedia:** [Dieudonné determinant](https://en.wikipedia.org/wiki/Dieudonn%C3%A9_determinant). It says: “If K is a division ring, then the Dieudonné determinant is a group homomorphism from the group GLn(K) of invertible n-by-n matrices over K onto the abelianization K×/\[K×, K×\] of the multiplicative group K× of K.”

**Sources:**

- Jean Dieudonné, Les déterminants sur un corps non commutatif, Bull. Soc. Math. France 71 (1943) 27–45
- Jonathan Rosenberg, Algebraic K-Theory and Its Applications (1994)

### Steinberg relations present the universal central extension St(R)

**Remember:** Presenting St(R) by the universal commutator laws of shears makes K₂(R) = ker(St(R) → E(R)) explicit.

*True by definition.* Rank \#2781. MSC 19C09 (Central extensions and Schur multipliers), 19C20, 20H25. arXiv math.KT, math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The stable Steinberg group St(R) is generated by symbols x<sub>ij</sub>(a) for distinct i, j ≥ 1 and a ∈ R subject only to additivity x<sub>ij</sub>(a)x<sub>ij</sub>(b) = x<sub>ij</sub>(a+b) and the commutator laws \[x<sub>ij</sub>(a), x<sub>jk</sub>(b)\] = x<sub>ik</sub>(ab) (i ≠ k) and \[x<sub>ij</sub>(a), x<sub>kl</sub>(b)\] = 1 (j ≠ k, i ≠ l).

**Problem.** Milnor proved that St(R) → E(R) is the universal central extension of E(R), so its kernel K₂(R) is central in St(R) and captures every nontrivial relation among elementary matrices over R.

**How the definition helps.** Encoding the generic commutator identities of elementary matrices into an abstract presentation leaves precisely the ring-specific relations in the kernel (our own). The hard work is proving Kervaire–Steinberg's theorem that every central extension of St(R) splits.

**Wikipedia:** [Steinberg group (K-theory)](https://en.wikipedia.org/wiki/Steinberg_group_%28K-theory%29). It says: “In algebraic K-theory, a field of mathematics, the Steinberg group St(A) of a ring A is the universal central extension of the commutator subgroup of the stable general linear group of A. It is named after Robert Steinberg, and it is connected with lower K-groups, notably K2 and K3.”

**Sources:**

- J. Milnor, Introduction to Algebraic K-Theory (1971)

### Universal central extensions of perfect groups have kernel H₂(G; ℤ)

**Remember:** A group G has a unique initial central extension precisely when G = \[G, G\], and its kernel is H₂(G; ℤ).

*True by definition.* Rank \#4359. MSC 19C09 (Central extensions and Schur multipliers), 20J06. arXiv math.KT, math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A central extension 1 → A → E → G → 1 has A inside the center of E. It is universal if for every central extension E' → G there is a unique homomorphism E → E' over G.

**Problem.** A group G admits a universal central extension if and only if G is perfect (G = \[G, G\]), and then the kernel is canonically isomorphic to H₂(G; ℤ); applied to E(R), this identifies K₂(R) with H₂(E(R); ℤ).

**How the definition helps.** Characterizing the universal cover by initiality among central extensions pins down its kernel uniquely as the second homology group by the universal coefficient theorem (our own). The hard work is verifying that the Steinberg group St(R) is centrally closed, i.e., every central extension of St(R) splits.

**Wikipedia:** [Group extension](https://en.wikipedia.org/wiki/Group_extension). It says: “If Q and N are two groups, then G is an extension of Q by N if there is a short exact sequence 1→N→ιG→πQ→1. An extension is called a central extension if the subgroup N lies in the center of G.”

**Sources:**

- J. Milnor, Introduction to Algebraic K-Theory (1971)

### The Schur multiplier H₂(G; ℤ) classifies central extensions and K₂

**Remember:** Hopf's formula expresses the Schur multiplier H₂(G; ℤ) from a presentation, measuring nontrivial relations in K₂(R).

*Makes the theorem clean to state or prove.* Rank \#5612. MSC 19C09 (Central extensions and Schur multipliers), 20C25. arXiv math.KT, math.GR. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The Schur multiplier M(G) of a group G is its second integral homology group H₂(G; ℤ). For a presentation G ≅ F/R with F free, Hopf's formula identifies M(G) with (R ∩ \[F, F\]) / \[F, R\].

**Problem.** For any perfect group G, M(G) is the kernel of its universal central extension; for E(R), M(E(R)) = K₂(R) captures all nontrivial relations among elementary matrices beyond the Steinberg relations.

**How the definition helps.** Isolating commutators in the relation subgroup R modulo central commutators \[F, R\] directly measures hidden central relations among generators (our own). The hard work is computing M(E(R)) explicitly for fields, rings of integers, and Chevalley groups.

**Wikipedia:** [Schur multiplier](https://en.wikipedia.org/wiki/Schur_multiplier). It says: “In mathematical group theory, the Schur multiplier or Schur multiplicator is the second homology group H2(G,ℤ) of a group G. It was introduced by Issai Schur (1904) in his work on projective representations.”

**Sources:**

- G. Karpilovsky, The Schur Multiplier (1987)

### Lifting {−1, −1} into St(ℤ) computes K₂(ℤ) ≅ ℤ/2 and quadratic reciprocity

**Remember:** The single Steinberg symbol {−1, −1} generates K₂(ℤ) ≅ ℤ/2, tying K₂(ℚ) directly to quadratic reciprocity.

*Makes the theorem clean to state or prove.* Rank \#6496. MSC 19C20 (Symbols, presentations and stability of K<sub>2</sub>), 19F15. arXiv math.KT, math.NT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For commuting units u, v ∈ R<sup>×</sup>, lift diag(u, u⁻¹, 1) and diag(v, 1, v⁻¹) to St(R) and take their commutator to obtain the Steinberg symbol {u, v} ∈ K₂(R). Over ℤ, {−1, −1} is represented by h<sub>12</sub>(−1)² in St(ℤ).

**Problem.** Milnor proved that K₂(ℤ) is cyclic of order 2 generated by {−1, −1}, and Tate's computation of K₂(ℚ) turns the triviality of the product of Hilbert symbols into Gauss's law of quadratic reciprocity.

**How the definition helps.** Realizing {−1, −1} as the nontrivial lift of a 2π rotation in Spin(n) → SO(n) detects its non-vanishing immediately via topological K-theory of ℝ (our own). The hard work is Milnor's Euclidean-reduction argument showing no other relations survive in St(ℤ).

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “The subject also includes classical number-theoretic topics like quadratic reciprocity and embeddings of number fields into the real numbers and complex numbers, as well as more modern concerns like the construction of higher regulators and special values of L-functions.”

**Sources:**

- J. Milnor, Introduction to Algebraic K-Theory (1971)

### Steinberg symbols present K₂ of any field (Matsumoto's theorem)

**Remember:** Lifting commuting diagonal matrices to St(F) creates symbols {u, v} with {u, 1−u} = 1 that completely present K₂(F).

*Makes the theorem clean to state or prove.* Rank \#9986. MSC 19C20 (Symbols, presentations and stability of K<sub>2</sub>), 19C09. arXiv math.KT, math.NT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For units u, v in a field F, lift the diagonal matrices diag(u, u⁻¹, 1) and diag(v, 1, v⁻¹) to elements h₁₂(u) and h₁₃(v) in the Steinberg group St(F); their commutator {u, v} = \[h₁₂(u), h₁₃(v)\] lies in the center K₂(F) and is called a Steinberg symbol.

**Problem.** Matsumoto's theorem states that K₂(F) is generated by the Steinberg symbols {u, v} subject solely to bimultiplicativity and the Steinberg relation {u, 1 − u} = 1 for u ≠ 0, 1.

**How the definition helps.** Because commuting matrices in E(F) lift to elements whose commutator lies in the central kernel K₂(F), symbols extract concrete arithmetic invariants directly from St(F) (our own). Proving that bimultiplicativity and {u, 1 − u} = 1 exhaust all relations is Matsumoto's theorem (our own).

**Wikipedia:** [Steinberg group (K-theory)](https://en.wikipedia.org/wiki/Steinberg_group_%28K-theory%29), [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “K2(A) is the center of the Steinberg group. This was Milnor's definition, and it also follows from more general definitions of higher K-groups.”

**Sources:**

- Hideya Matsumoto, Sur les sous-groupes arithmétiques des groupes semi-simples déployés, Ann. Sci. ÉNS 2 (1969) 1–62
- John Milnor, Introduction to Algebraic K-Theory (1971)

### The Bloch–Suslin complex computes rational K₂(F) from cross-ratios

**Remember:** Sending five-term symbols \[x\] to x ∧ (1 − x) makes the second cohomology of the Bloch complex equal K₂(F) ⊗ ℚ.

*True by definition.* Rank \#11316. MSC 19C20 (Symbols, presentations and stability of K<sub>2</sub>), 19E15. arXiv math.KT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a field F, the rational Bloch–Suslin complex has two terms. Degree one is the rational vector space on symbols \[x\], for x in F outside {0,1}, modulo the five-term relation, which we omit. The differential sends \[x\] to x ∧ (1−x) in degree two, the exterior square of F× ⊗ ℚ.

**Problem.** For a field F, the second cohomology of this complex is K₂(F) ⊗ ℚ, where K₂ is Quillen’s second K-group.

**How the definition helps.** Second cohomology is the exterior square of F× ⊗ ℚ modulo all x ∧ (1−x), which is the rational symbol presentation of K₂ with its Steinberg relation (our own). Matsumoto’s theorem identifies that presentation with Quillen’s group.

**Wikipedia:** [Bloch group](https://en.wikipedia.org/wiki/Bloch_group). It says: “This assertion is due to the Matsumoto theorem on K₂ for fields.”

**Sources:**

- [Hideya Matsumoto, Sur les sous-groupes arithmétiques des groupes semi-simples déployés (1969)](https://numdam.org/articles/10.24033/asens.1174/)

### Quillen's plus construction defines higher K-groups as homotopy groups

**Remember:** Killing E(R) in π₁(BGL(R)) without changing homology produces BGL(R)⁺ whose homotopy groups define all Kₙ(R).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#1089. MSC 19D06 (Q- and plus-constructions). arXiv math.KT, math.AT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a unital ring R, let GL(R) be the union of the groups GLₙ(R) under A ↦ diag(A,1). The plus construction BGL(R)⁺ kills the subgroup E(R) generated by elementary matrices in π₁ of the classifying space BGL(R), without changing homology. Define Kₙ(R) = πₙ(BGL(R)⁺) for n ≥ 1.

**Problem.** The groups Kₙ(R) = πₙ(BGL(R)⁺) agree with the classical K₁(R) = GL(R)/E(R) for n = 1 and with Milnor's K₂(R) for n = 2.

**How the definition helps.** The plus construction gives π₁ = GL(R)/E(R) by construction. For π₂, the universal cover of BGL(R)⁺ has the homology of BE(R), so π₂ is H₂(E(R), ℤ) (our own explanation). This group is the kernel of the universal central extension of E(R) by the Steinberg group, which is Milnor’s K₂(R) (our own explanation).

**nLab:** [Quillen plus construction](https://ncatlab.org/nlab/show/Quillen+plus+construction), [algebraic K-theory](https://ncatlab.org/nlab/show/algebraic+K-theory), [Steinberg group](https://ncatlab.org/nlab/show/Steinberg+group). It says: “The plus construction doesn't change the homology of the space but 'kills' a perfect normal subgroup of G within the classifying space BG.”

**Sources:**

- [Charles Weibel, The K-book: An introduction to algebraic K-theory, Graduate Studies in Mathematics 145, AMS (2013), Section IV.1](https://sites.math.rutgers.edu/~weibel/Kbook.html)
- [Marc Hoyois, On Quillen's plus construction (2019)](https://hoyois.app.uni-regensburg.de/papers/acyclic.pdf)

### Quillen's Q-construction makes exact-category K-theory self-dual

**Remember:** Building arrows in Q(ℰ) from admissible quotients and inclusions makes K(ℰ) = ΩBQ(ℰ) invariant under duality.

*True by definition.* Rank \#1330. MSC 19D06 (Q- and plus-constructions). arXiv math.KT, math.AT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An exact category E is an additive category with a chosen class of short exact sequences, which supply its subobjects and quotient maps. In the category Q(E), an arrow X → Y is a subobject U of Y with a quotient map U ↠ X, up to isomorphism. Arrows compose by pullback, and the K-theory space of E is the loop space ΩBQ(E) at zero.

**Problem.** For every small exact category E, the opposite exact category has a K-theory space naturally equivalent to that of E.

**How the definition helps.** An arrow in Q of the opposite category presents X as a subobject of a quotient of Y, instead of a quotient of a subobject. From U ↠ X with U ↪︎ Y, embed X into Y/ker(U → X), and conversely pull X back along the quotient map of Y. These inverse correspondences respect composition, so they identify the Q-categories and their K-theory spaces (our own argument).

**nLab:** [Quillen Q-construction](https://ncatlab.org/nlab/show/Quillen+Q-construction). It says: “is a tool for producing the algebraic K-theory of a Quillen exact category 𝒞.”

**Sources:**

- [Daniel Quillen, Higher algebraic K-theory I (1973)](https://doi.org/10.1007/BFb0067053)

### Milnor K-theory's Steinberg relation matches the Galois symbol

**Remember:** Quotienting the tensor algebra of F× by a ⊗ (1 − a) builds K\_\*<sup>M</sup>(F) with the exact relation Galois symbols obey.

*True by definition.* Rank \#2832. MSC 19D45 (Higher symbols, Milnor K-theory), 12G05. arXiv math.KT, math.NT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a field F, the Milnor K-group Kₙᴹ(F) is generated by symbols {a₁,…,aₙ} with entries in F×, multiplicative in each slot. It has one further relation, the Steinberg relation: a symbol with adjacent entries a and 1−a is zero.

**Problem.** Let m be invertible in F, and let the Kummer class of each a ≠ 0 record how Galois moves its m-th roots. Cup products of Kummer classes give a homomorphism from Kₙᴹ(F)/m to the Galois cohomology of the n-fold tensor power of the m-th roots of unity.

**How the definition helps.** Kummer classes turn products into sums and the target is killed by m, so only the Steinberg relation needs checking. For a ≠ 0,1, the algebra F\[t\]/(tᵐ−a) splits the Kummer class of a, and the norm of 1−t is 1−a. The projection formula then makes the cup product for a and 1−a vanish (our own argument).

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “satisfying the defining relations of the Milnor K-group”

**Sources:**

- [John Milnor, Algebraic K-theory and quadratic forms (1970).](https://doi.org/10.1007/BF01425486)

### Defining relative K-theory as a homotopy fiber builds in exactness

**Remember:** Setting K(R, I) to the homotopy fiber of K(R) → K(R/I) gives the long exact sequence of an ideal automatically.

*True by definition.* Rank \#5675. MSC 19D99 (Higher algebraic K-theory), 19D06. arXiv math.KT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a ring R with an ideal I, relative K-theory K(R, I) is the homotopy fiber of the map of K-theory spaces K(R) → K(R/I). Its points are points of K(R) together with a path from their image to the base point.

**Problem.** The relative K-groups fit into a long exact sequence ⋯ → Kₙ(R, I) → Kₙ(R) → Kₙ(R/I) → Kₙ₋₁(R, I) → ⋯.

**How the definition helps.** Every map of spaces gives a long exact sequence of homotopy groups that includes its homotopy fiber, so the sequence holds by definition. Older algebraic definitions of relative K₀ and K₁ gave only the low-degree part, checked by hand (our own).

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “the long exact sequence for relative K-groups arises as the long exact homotopy sequence of a fibration”

**Sources:** none listed.

### Bass's Fundamental Theorem splits Laurent K-groups and defines K₋ₙ

**Remember:** Splitting Kₙ(R\[t, t⁻¹\]) into Kₙ(R) ⊕ Kₙ₋₁(R) ⊕ 2 NKₙ(R) defines negative K-groups inductively as Laurent obstructions.

*Makes the theorem clean to state or prove.* Rank \#6559. MSC 19D35 (Negative K-theory, NK and Nil), 19D50. arXiv math.KT, math.RA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For any ring R, set NKₙ(R) = ker(Kₙ(R\[t\]) → Kₙ(R)) at t = 0, and define negative K-groups K₋ₙ(R) inductively as the cokernel of K₁₋ₙ(R\[t\]) ⊕ K₁₋ₙ(R\[t⁻¹\]) → K₁₋ₙ(R\[t, t⁻¹\]).

**Problem.** For every ring R and integer n, Kₙ(R\[t, t⁻¹\]) ≅ Kₙ(R) ⊕ Kₙ₋₁(R) ⊕ NKₙ(R) ⊕ NKₙ(R), and when R is regular Noetherian both NKₙ(R) and all negative K-groups vanish.

**How the definition helps.** Reading Kₙ₋₁(R) directly as the Laurent summand of Kₙ(R\[t, t⁻¹\]) extends algebraic K-theory below degree zero without ad-hoc constructions (our own). Regularity kills polynomial-deformation terms NKₙ and negative K-groups simultaneously (our own).

**Wikipedia:** [Fundamental theorem of algebraic K-theory](https://en.wikipedia.org/wiki/Fundamental_theorem_of_algebraic_K-theory). It says: “For a regular noetherian ring R, its principal consequences are the natural isomorphisms Ki(R\[t\]) ≅ Ki(R) and Ki(R\[t, t⁻¹\]) ≅ Ki(R) ⊕ Ki−1(R), for i ≥ 1.”

**Sources:**

- Hyman Bass, Algebraic K-Theory (1968)
- Daniel Quillen, Higher algebraic K-theory I (1973)

### The Adams-operation fiber Fψᵠ computes all K-groups of finite fields

**Remember:** Taking the homotopy fiber of ψᵠ − 1 on BU computes K₂ᵢ(𝔽<sub>q</sub>) = 0 and K₂ᵢ₋₁(𝔽<sub>q</sub>) = ℤ/(qⁱ − 1) for every i ≥ 1.

*True by definition.* Rank \#6619. MSC 19D50 (Computations of higher K-theory of rings). arXiv math.KT, math.AT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Adams operation ψᵠ on BU, the classifying space of stable complex bundles, sends each line bundle to its qth tensor power. The space Fψᵠ is the homotopy fiber of the map ψᵠ − 1 from BU to BU.

**Problem.** For a finite field of order q and every i ≥ 1, the K-group in degree 2i vanishes. The K-group in degree 2i − 1 is cyclic of order qⁱ − 1.

**How the definition helps.** Quillen’s comparison identifies the positive K-groups of the field with the homotopy groups of Fψᵠ (our own summary). By Bott periodicity, BU has ℤ in each positive even degree and zero in odd degrees. On the copy of ℤ in degree 2i, ψᵠ − 1 is multiplication by qⁱ − 1. The fiber sequence turns this into kernel zero in degree 2i and cokernel ℤ/(qⁱ − 1) in degree 2i − 1.

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “to the homotopy fiber of ψᵠ − 1”

**Sources:**

- [Daniel Quillen, On the cohomology and K-theory of the general linear groups over a finite field (1972)](https://doi.org/10.2307/1970825)

### Finite resolutions identify K-theory with G-theory on regular rings

**Remember:** Resolving finitely generated modules by finite projective complexes proves Kₙ(R) ≅ Gₙ(R) for regular Noetherian rings.

*Makes the theorem clean to state or prove.* Rank \#8342. MSC 19D06 (Q- and plus-constructions). arXiv math.KT, math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a right noetherian ring R, define G(R) as the connective K-theory of finitely generated right modules with their short exact sequences. Define K(R) by the same construction on finitely generated projective right modules.

**Problem.** Suppose every finitely generated right module has a finite exact resolution by finitely generated projectives. Then inclusion induces an equivalence K(R) → G(R).

**How the definition helps.** Quillen’s resolution theorem says that a subcategory has the same K-theory when every object has a finite resolution by objects of the subcategory (our own explanation). The theorem also needs the subcategory to be closed under extensions and under kernels of surjections, which holds for projectives. The assumed finite resolutions supply the main condition, so the inclusion of projectives induces an equivalence.

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “This new definition began with an exact category”

**Sources:**

- [Daniel Quillen, Higher algebraic K-theory I (1973)](https://doi.org/10.1007/BFb0067053)

### Mixed complexes give Connes' SBI periodicity sequence automatically

**Remember:** Packaging Hochschild b and Connes B into b + uB links HH and HC in a long exact sequence transferring isomorphisms.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10031. MSC 19D55 (K-theory and homology; cyclic homology and cohomology), 16E40. arXiv math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A nonnegative mixed complex C has operators b of degree −1 and B of degree +1 that square to zero and anticommute. Hochschild homology HH is the homology of (C, b). Cyclic homology HC is the homology of C\[u⁻¹\] with differential b + uB, where u has degree −2 and kills constant terms.

**Problem.** A map of mixed complexes that is an isomorphism on HH is also an isomorphism on HC. For example, the trace map gives HCₙ(Mₘ(A)) ≅ HCₙ(A).

**How the definition helps.** Connes’s periodicity sequence relates HHₙ, HCₙ and HCₙ₋₂ and is natural in maps of mixed complexes. HC vanishes below degree zero, so induction on n with the five lemma gives the isomorphism (our own proof). The generalized matrix trace respects b and B and induces the Hochschild isomorphism by Morita invariance.

**nLab:** [mixed complex](https://ncatlab.org/nlab/show/mixed+complex). It says: “Equivalently, it is a dg-module over the dg-algebra k\[B\]/(B²), where k is the base ring, B is of degree −1, and dB = 0.”

**Wikipedia:** [Cyclic homology](https://en.wikipedia.org/wiki/Cyclic_homology). It says: “One of the striking features of cyclic homology is the existence of a long exact sequence connecting Hochschild and cyclic homology. This long exact sequence is referred to as the periodicity sequence.”

**Sources:**

- [C. Kassel, Cyclic homology, comodules, and mixed complexes, J. Algebra 107 (1987) 195–216](https://doi.org/10.1016/0021-8693(87)90086-x)

### Simple-module filtrations compute finite-length K-theory (dévissage)

**Remember:** Filtering finite-length objects by simple subquotients reduces abelian K-theory to its semisimple subcategory.

*Makes the theorem clean to state or prove.* Rank \#11983. MSC 19D06 (Q- and plus-constructions). arXiv math.KT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A module has finite length if it has a finite filtration whose layers are simple, that is, nonzero with no proper nonzero submodule. A finite-length module is semisimple if it is a finite direct sum of simple modules.

**Problem.** Over any unital ring, the inclusion of the semisimple finite-length modules into all finite-length modules induces an equivalence of connective K-theory spaces.

**How the definition helps.** Every finite-length module has a finite filtration with semisimple layers, and the semisimple modules are closed under submodules, quotients and finite sums. These are the hypotheses of Quillen’s dévissage theorem, which gives the equivalence (our own explanation).

**Paper or page:** [Dévissage Hermitian Theory](https://arxiv.org/abs/2408.09633). It says: “the induced map K(𝒝) → K(𝒜) is a homotopy equivalence of spaces.”

**Sources:**

- [Daniel Quillen, Higher algebraic K-theory I (1973)](https://doi.org/10.1007/BFb0067053)
- [Satya Mandal, Dévissage Hermitian Theory](https://arxiv.org/abs/2408.09633)

### Todd-corrected pushforwards compose cleanly in Grothendieck–Riemann–Roch

**Remember:** Twisting Chow pushforward by td(T<sub>f</sub>) makes it functorial, turning Grothendieck–Riemann–Roch into ch commuting with push.

*True by definition.* Rank \#2425. MSC 19E20 (Relations of K-theory with cohomology theories). arXiv math.KT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Consider a projective map f between smooth quasi-projective varieties X and Y over a field. Its relative tangent class is T<sub>f</sub> = T<sub>X</sub> − f\*(T<sub>Y</sub>). Define corrected pushforward on rational Chow groups by x ↦ f∗(td(T<sub>f</sub>) · x), using the Todd class td.

**Problem.** Corrected pushforwards compose. The Chern character takes the K₀ pushforward to the corrected pushforward, so ch(f∗α) = f∗(td(T<sub>f</sub>) · ch(α)).

**How the definition helps.** Relative tangent classes add under composition, after the second is pulled back, so their Todd classes multiply. The projection formula moves the pulled-back factor through the first pushforward, so corrected pushforwards compose. Grothendieck–Riemann–Roch gives the comparison with the K₀ pushforward, and the correction absorbs its Todd factor (our own).

**Paper or page:** [The Riemann-Roch theorem for the Adams operations](https://arxiv.org/abs/2211.10178). It says: “endowed with the modified direct images”

**Sources:**

- [A. Navarro and J. Navarro, The Riemann-Roch theorem for the Adams operations (2022 preprint)](https://arxiv.org/abs/2211.10178)

### The projective bundle formula splits K\_\*(ℙ(ℰ)) into copies of K\_\*(X)

**Remember:** Twisting pulled-back classes by 𝒪(−i) gives K<sub>n</sub>(ℙ(ℰ)) ≅ ⊕<sub>i=0</sub><sup>r−1</sup> K<sub>n</sub>(X), powering splitting-principle proofs.

*Makes the theorem clean to state or prove.* Rank \#5031. MSC 19E08 (K-theory of schemes), 14C35. arXiv math.KT, math.AG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a rank-r vector bundle ℰ on a scheme X, the projective bundle π: ℙ(ℰ) → X carries the tautological line bundle 𝒪(−1) and maps u<sub>i</sub>: K<sub>n</sub>(X) → K<sub>n</sub>(ℙ(ℰ)) sending α to π\*(α) ⊗ \[𝒪(−i)\] for 0 ≤ i &lt; r.

**Problem.** Quillen's projective bundle theorem proves that ⊕<sub>i=0</sub><sup>r−1</sup> u<sub>i</sub>: ⊕<sub>i=0</sub><sup>r−1</sup> K<sub>n</sub>(X) → K<sub>n</sub>(ℙ(ℰ)) is an isomorphism for every n ≥ 0, unlocking the splitting principle, Chern classes, and blow-up formulas in K-theory.

**How the definition helps.** Choosing the basis {𝒪(−i)} matches the Koszul resolution on each projective fiber so cohomology vanishes off the diagonal and splits the K-theory of ℙ(ℰ) cleanly (our own). The hard work is filtering coherent sheaves on ℙ(ℰ) by regularity to apply Quillen's resolution theorem.

**Wikipedia:** [Projective bundle](https://en.wikipedia.org/wiki/Projective_bundle). It says: “In mathematics, a projective bundle is a fiber bundle whose fibers are projective spaces. Over a regular scheme S such as a smooth variety, every projective bundle is of the form ℙ(E) for some vector bundle (locally free sheaf) E.”

**Sources:**

- D. Quillen, Higher algebraic K-theory I, Lecture Notes in Math. 341 (1973)

### Grothendieck's γ-filtration on a λ-ring defines Chern classes in K₀(X)

**Remember:** Shifting exterior powers to γ<sub>t</sub>(x) = λ<sub>t/(1−t)</sub>(x) filters K₀(X) so its rational graded ring equals CH\*(X)\_ℚ.

*True by definition.* Rank \#6669. MSC 19E20 (Relations of K-theory with cohomology theories), 19E08, 14C40. arXiv math.KT, math.AG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In a λ-ring with exterior-power series λ<sub>t</sub>(x) = ∑ λ<sup>k</sup>(x) t<sup>k</sup>, Grothendieck defines the γ-operations by γ<sub>t</sub>(x) = λ<sub>t/(1−t)</sub>(x). The γ-filtration F<sup>p\_γ</sup> K₀(X) is generated by products γ<sup>i<sub>1</sub></sup>(x<sub>1</sub>)⋯γ<sup>i<sub>m</sub></sup>(x<sub>m</sub>) of rank-zero classes with ∑ i<sub>j</sub> ≥ p.

**Problem.** For a smooth quasi-projective variety X, the γ-filtration matches the topological/codimension filtration rationally, and the Chern character induces an isomorphism gr<sup>p\_γ</sup> K₀(X) ⊗ ℚ ≅ CH<sup>p</sup>(X) ⊗ ℚ.

**How the definition helps.** The Möbius shift t ↦ t/(1−t) makes γ<sup>1</sup>(L − 1) = L − 1 vanish on trivial bundles and gives γ<sup>k</sup>(E − rk E) the exact vanishing order of the k-th Chern class (our own). The hard work is proving the Riemann–Roch comparison between γ-filtration and codimension of support.

**Wikipedia:** [Λ-ring](https://en.wikipedia.org/wiki/%CE%9B-ring). It says: “In algebra, a λ-ring or lambda ring is a commutative ring together with some operations λn on it that behave like the exterior powers of vector spaces. Many rings considered in K-theory carry a natural λ-ring structure. λ-rings were introduced by Grothendieck (1957, 1958, p.148).”

**Sources:**

- W. Fulton and S. Lang, Riemann–Roch Algebra (1985)

### Derived direct images make proper pushforward on coherent G₀ compose

**Remember:** Defining proper pushforward by ∑(−1)ⁱ\[Rⁱf∗ℱ\] makes pushforwards compose directly from Rg∗ ∘ Rf∗ ≃ R(g ∘ f)∗.

*True by definition. Confidence: medium.* Rank \#10933. MSC 19E08 (K-theory of schemes), 14F06. arXiv math.AG, math.KT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let G₀ of a Noetherian scheme be the Grothendieck group of coherent sheaves. For a proper map f, pushforward on G₀ sends the class of a sheaf F to the class of the derived direct image Rf∗F. That class is the alternating sum ∑ (−1)ⁱ\[Rⁱf∗F\] of the classes of the higher direct images.

**Problem.** Let f : X → Y and g : Y → Z be proper maps of Noetherian schemes. On G₀, pushing forward along g ∘ f equals pushing forward along f and then along g.

**How the definition helps.** Derived direct images compose up to natural isomorphism, so the classes agree. Proper direct image keeps cohomology bounded and coherent, so the class of Rf∗F is defined. The class of a bounded complex is the alternating sum of its cohomology classes, which gives the sheaf formula (our own explanation).

**Paper or page:** [Cohomology](https://stacks.math.columbia.edu/tag/0D5T). It says: “Then Rg∗ ∘ Rf∗ = R(g ∘ f)∗ as functors”

**Sources:** none listed.

### Formal series λₜ(E) extend exterior powers to virtual bundles

**Remember:** Collecting exterior powers into λₜ(E) = ∑ \[∧ⁱE\]tⁱ extends λ-operations to differences via λₜ(\[E\]−\[F\]) = λₜ(E)/λₜ(F).

*True by definition.* Rank \#12022. MSC 19E08 (K-theory of schemes), 19A99. arXiv math.KT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a vector bundle E on a scheme, the series λₜ(E) = ∑ᵢ \[∧ⁱE\]tⁱ in K₀\[\[t\]\] collects the exterior powers of E. For a formal difference \[E\]−\[F\], put λₜ(\[E\]−\[F\]) = λₜ(E)/λₜ(F).

**Problem.** On a scheme, λₜ is a well-defined homomorphism from K₀ under addition to the series with constant term one under multiplication. Its coefficients extend the exterior powers to formal differences of vector bundles.

**How the definition helps.** For a short exact sequence with middle E and ends E′ and E″, the exterior power filtration gives λₜ(E) = λₜ(E′)λₜ(E″). A series with constant term one is invertible, so the quotient is defined and the relations of K₀ give a homomorphism (our own explanation).

**Paper or page:** [Weil](https://stacks.math.columbia.edu/tag/0FIC). It says: “Let X be a scheme. There are maps λʳ : K₀(Vect(X)) → K₀(Vect(X))”

**Sources:** none listed.

### Coherent sheaf G-theory gives localization sequences on singular schemes

**Remember:** Using coherent sheaves instead of vector bundles gives G(Z) → G(X) → G(U) exactness even on singular schemes.

*Makes the theorem clean to state or prove.* Rank \#12634. MSC 19E08 (K-theory of schemes). arXiv math.KT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** On a Noetherian scheme, G-theory is the algebraic K-theory of coherent sheaves, those locally given by modules with finitely many generators and relations. Unlike vector bundles, coherent sheaves include sheaves supported on a closed subset, such as sheaves pushed forward from a closed subscheme (our own).

**Problem.** Let Z be a closed subscheme of a Noetherian scheme X, with open complement U. Then there is a long exact sequence ⋯ → Gₙ(Z) → Gₙ(X) → Gₙ(U) → Gₙ₋₁(Z) → ⋯ in G-theory.

**How the definition helps.** Restriction to the open set kills exactly the sheaves supported on the closed subset, so Quillen's localization theorem gives the sequence (our own explanation). A supported sheaf has a filtration with layers on the closed subscheme, so Quillen's dévissage theorem identifies the supported term with its G-theory.

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “He was, however, able to prove its existence for a related theory called G-theory”

**Sources:**

- [Daniel Quillen, Higher algebraic K-theory I (1973)](https://doi.org/10.1007/BFb0067053)

### Tame residues at all primes cut out integral K₂(𝒪<sub>F</sub>) inside K₂(F)

**Remember:** Collecting valuation tame symbols into K₂(F) → ⊕ k<sub>v</sub><sup>×</sup> gives a localization kernel that equals the finite group K₂(𝒪<sub>F</sub>).

*Makes the theorem clean to state or prove.* Rank \#8401. MSC 19F15 (Symbols and arithmetic (K-theoretic aspects)), 19D50. arXiv math.KT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let A be the ring of integers of a number field F. At a nonzero prime with local uniformizer π, write a = πʳu and b = πˢw with local units u and w. The tame residue at this prime sends the symbol {a,b} in K₂(F) to the reduction of (−1)ʳˢuˢ/wʳ.

**Problem.** K₂(A) embeds into K₂(F). Its image consists exactly of the classes with tame residue one at every nonzero prime.

**How the definition helps.** Symbols generate K₂(F), and their residues form the boundary of Quillen’s localization sequence, up to sign convention (our own explanation). Each finite residue field has zero K₂, which gives injectivity. Exactness then identifies the image with the common kernel.

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “then there is a long exact sequence”

**Sources:**

- [Daniel Quillen, Higher algebraic K-theory I (1973)](https://doi.org/10.1007/BFb0067053)
- [Daniel Quillen, On the cohomology and K-theory of the general linear groups over a finite field (1972)](https://doi.org/10.2307/1970825)
- [Hyman Bass and John Tate, The Milnor ring of a global field (1973)](https://doi.org/10.1007/BFb0073733)

### The tame symbol sign kills Steinberg relations on valued fields

**Remember:** Including (−1)<sup>(v(f)v(g))</sup> in the tame residue f<sup>(v(g))</sup>/g<sup>(v(f))</sup> cancels Steinberg relations to detect integral K₂.

*Rules out counterexamples.* Rank \#12251. MSC 19F15 (Symbols and arithmetic (K-theoretic aspects)). arXiv math.NT, math.KT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let v be a discrete valuation on F with residue field k. For f,g ∈ F× with orders m,n, define their tame symbol as the reduction of the unit (−1)ᵐⁿfⁿ/gᵐ in k×.

**Problem.** For f ≠ 0, 1, the tame symbol of (f,1 − f) is 1. It therefore defines a map from K₂ of F to k×.

**How the definition helps.** At a common pole of f and 1−f the orders agree and (1−f)/f reduces to −1, and the sign exactly cancels this. Without the sign, f = 1/t at t = 0 would give −1 in characteristic other than two (our own example). If either entry has positive order the other reduces to one, and two order-zero entries give one directly. Multiplicativity in both entries and Matsumoto’s presentation then give the map on K₂.

**Paper or page:** [A full-rank subgroup of Bloch Groups of CM Fields](https://arxiv.org/abs/2507.05792v2). It says: “{a,b} ↦ (−1)<sup>(v(a)v(b))</sup> a<sup>(v(b))</sup> b<sup>(−v(a))</sup> mod v”

**Sources:**

- [John Milnor, Algebraic K-theory and quadratic forms (1970)](https://doi.org/10.1007/BF01425486)
- [Hideya Matsumoto, Sur les sous-groupes arithmétiques des groupes semi-simples déployés (1969)](https://doi.org/10.24033/asens.1174)

### Pfister forms generate Iⁿ(F) and collapse to hyperbolic once isotropic

**Remember:** Tensor products ⟨⟨a₁,…,aₙ⟩⟩ = ⊗⟨1, −aᵢ⟩ are multiplicative forms that generate Iⁿ(F) and turn hyperbolic if isotropic.

*Makes the theorem clean to state or prove.* Rank \#4415. MSC 19G12 (Witt groups of rings), 11E81. arXiv math.KT, math.NT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Over a field F of characteristic ≠ 2, an n-fold Pfister form is the 2<sup>n-dimensional</sup> quadratic form ⟨⟨a<sub>1</sub>, …, a<sub>n</sub>⟩⟩ = ⟨1, −a<sub>1</sub>⟩ ⊗ ⋯ ⊗ ⟨1, −a<sub>n</sub>⟩ for a<sub>i</sub> ∈ F<sup>×</sup>. The fundamental ideal I(F) ⊂ W(F) consists of even-dimensional forms.

**Problem.** Pfister proved that n-fold Pfister forms are multiplicative, become hyperbolic as soon as they represent 0 nontrivially, additively generate I<sup>n</sup>(F), and yield the Arason–Pfister Hauptsatz bounding the dimension of anisotropic forms in I<sup>n</sup>(F) below by 2<sup>n</sup>.

**How the definition helps.** Building forms as iterated binary tensor products forces their nonzero values to form a subgroup of F<sup>×</sup>, so a single isotropic vector splits the entire form into hyperbolic planes (our own). The hard work is proving the multiplicativity lemma and the Arason–Pfister Hauptsatz.

**Wikipedia:** [Pfister form](https://en.wikipedia.org/wiki/Pfister_form). It says: “For a natural number n, an n-fold Pfister form over F is a quadratic form of dimension 2n that can be written as a tensor product of quadratic forms ⟨⟨a1,a2,…,an⟩⟩≅⟨1,−a1⟩⊗⟨1,−a2⟩⊗⋯⊗⟨1,−an⟩, for some nonzero elements a1, ..., an of F. The n-fold Pfister forms additively generate the n-th power I n of the fundamental ideal of the Witt ring of F.”

**Sources:**

- T. Y. Lam, Introduction to Quadratic Forms over Fields (2005)

### Metabolic spaces and Lagrangians extend the Witt group to arbitrary rings

**Remember:** Quotienting by spaces with a self-orthogonal summand L = L⊥ defines W(R) cleanly even when 2 is not invertible.

*Rules out counterexamples.* Rank \#7585. MSC 19G12 (Witt groups of rings), 19G24. arXiv math.KT, math.RA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A nonsingular symmetric bilinear space (P, b) over a ring R is metabolic if P contains a direct summand L (a Lagrangian) equal to its own orthogonal complement L<sup>⊥</sup>. The Witt group W(R) is the quotient of nonsingular bilinear spaces by metabolic spaces.

**Problem.** Over rings like ℤ where 2 is not invertible, not every metabolic space is hyperbolic, yet quotienting by metabolic spaces makes q ⊕ (−q) trivial via the diagonal Lagrangian and gives a well-defined Witt ring W(R).

**How the definition helps.** Relaxing the split hyperbolic plane condition to the existence of one self-orthogonal summand L = L<sup>⊥</sup> lets the diagonal inside (P, b) ⊕ (P, −b) witness additive inverses over every ring (our own). The hard work is classifying metabolic spaces that fail to split into hyperbolic planes in characteristic 2.

**Wikipedia:** [Witt group](https://en.wikipedia.org/wiki/Witt_group). It says: “Two spaces equipped with symmetric bilinear forms are equivalent if one can be obtained from the other by adding a metabolic quadratic space, that is, zero or more copies of a hyperbolic plane, the non-degenerate two-dimensional symmetric bilinear form with a norm 0 vector.”

**Sources:**

- J. Milnor and D. Husemoller, Symmetric Bilinear Forms (1973)

### Nondegenerate forms gain additive Witt inverses via sign reversal

**Remember:** Killing hyperbolic planes makes q ⊕ (−q) trivial for every nondegenerate form, turning Witt classes into a group.

*Rules out counterexamples.* Rank \#8463. MSC 19G12 (Witt groups of rings). arXiv math.KT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A symmetric bilinear form is nondegenerate if only zero pairs to zero with every vector. A hyperbolic plane is spanned by two self-orthogonal vectors that pair to one. Over a field of characteristic other than two, the Witt group consists of nondegenerate forms on finite-dimensional spaces, up to isometry and adding hyperbolic planes.

**Problem.** Every form has an additive inverse for orthogonal sum in the Witt group. The inverse is the form with its signs reversed.

**How the definition helps.** In the sum of a form and its negative, the diagonal pairs to zero with itself and has half the dimension (our own). A nondegenerate form with such a subspace is hyperbolic, so the sum is zero in the Witt group (our own). Without nondegeneracy, a zero form on a line keeps a vector orthogonal to everything, however many hyperbolic planes one adds (our own).

**Wikipedia:** [Witt group](https://en.wikipedia.org/wiki/Witt_group). It says: “zero or more copies of a hyperbolic plane, the non-degenerate two-dimensional symmetric bilinear form with a norm 0 vector.”

**Sources:** none listed.

### Hyperbolic stabilization makes quadratic K₀ and unitary groups stabilize

**Remember:** Stabilizing quadratic spaces by orthogonal sums of hyperbolic planes yields Bak–Bass cancellation and unitary K₁-stability.

*Makes the theorem clean to state or prove.* Rank \#10088. MSC 19G05 (Stability for quadratic modules), 19G38. arXiv math.KT, math.RA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a ring with involution R, the hyperbolic space H(R<sup>n</sup>) equips R<sup>n</sup> ⊕ (R<sup>n</sup>)\* with its canonical evaluation form. Hyperbolic stabilization embeds the unitary/orthogonal group U<sub>2n</sub>(R) into U<sub>2n+2</sub>(R) by acting as the identity on an added hyperbolic plane.

**Problem.** Bak's and Bass's quadratic stability theorems prove that once the Witt index of a quadratic module exceeds the Bass stable range of R, orthogonal cancellation holds and U<sub>2n</sub>(R)/EU<sub>2n</sub>(R) surjects onto unitary K₁.

**How the definition helps.** Using hyperbolic planes in place of free summands R mirrors GL<sub>n</sub> stabilization while preserving nondegeneracy and elementary transvections (our own). The hard work is proving transitivity of elementary unitary matrices on unimodular isotropic vectors past the stable range.

**Wikipedia:** [Quadratic form](https://en.wikipedia.org/wiki/Quadratic_form). It says: “Quadratic forms occupy a central place in various branches of mathematics, including number theory, linear algebra, group theory (orthogonal groups), differential geometry (the Riemannian metric, the second fundamental form), differential topology (intersection forms of manifolds, especially four-manifolds), Lie theory (the Killing form).”

**Sources:**

- A. Bak, K-Theory of Forms, Annals of Mathematics Studies 98 (1981)

### The Grothendieck–Witt ring turns form invariants into ring maps

**Remember:** Completing nondegenerate symmetric bilinear forms under ⊕ and ⊗ turns rank, discriminant, and signature into ring maps.

*True by definition.* Rank \#11362. MSC 19G12 (Witt groups of rings), 11E81. arXiv math.KT, math.NT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Over a field F of characteristic ≠ 2, the Grothendieck–Witt ring GW(F) is the Grothendieck group of isometry classes of finite-dimensional nondegenerate symmetric bilinear forms under orthogonal direct sum, with multiplication given by tensor product.

**Problem.** Unlike the Witt ring, GW(F) remembers dimension alongside signature and discriminant, with GW(ℂ) ≅ ℤ, GW(ℝ) ≅ ℤ\[C₂\], and GW(F) ≅ π₀,₀(𝕊<sub>F</sub>) in motivic homotopy theory.

**How the definition helps.** By keeping hyperbolic planes nonzero and adjoining only formal additive inverses, GW(F) satisfies the universal property for additive-multiplicative invariants of quadratic spaces (our own). Quotienting by the hyperbolic plane ideal then produces the Witt ring W(F) (our own).

**Wikipedia:** [Witt group](https://en.wikipedia.org/wiki/Witt_group). It says: “The Grothendieck–Witt ring GW is a related construction generated by isometry classes of nonsingular quadratic spaces with addition given by orthogonal sum and multiplication given by tensor product.”

**Sources:**

- Tsit-Yuen Lam, Introduction to Quadratic Forms over Fields (2005)
- Winfried Scharlau, Quadratic and Hermitian Forms (1985)

### Whitehead torsion classifies high-dimensional h-cobordisms (s-cobordism theorem)

**Remember:** An h-cobordism of dim ≥ 6 is a product M × \[0, 1\] precisely when its Whitehead torsion τ(W, M) ∈ Wh(π₁M) vanishes.

*Makes the theorem clean to state or prove.* Rank \#1701. MSC 19J10 (Whitehead (and related) torsion), 57R80, 57Q10. arXiv math.KT, math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An h-cobordism (W; M, N) is a compact (n+1)-manifold with boundary M ⊔ N such that both inclusions M ↪︎ W and N ↪︎ W are homotopy equivalences. Its torsion τ(W, M) ∈ Wh(π₁M) is the Whitehead torsion of the inclusion M ↪︎ W.

**Problem.** The Barden–Mazur–Stallings s-cobordism theorem proves that for dim W ≥ 6, h-cobordisms on M are classified up to diffeomorphism (or PL/topological isomorphism) by Wh(π₁M), and W ≅ M × \[0, 1\] iff τ(W, M) = 0.

**How the definition helps.** Translating handle slides into elementary matrix operations over ℤ\[π₁M\] turns geometric handle cancellation into reducing the boundary matrix of middle-dimensional handles in K₁(ℤ\[π₁M\])/(±π₁M) (our own). The hard work is applying the Whitney trick in dimension ≥ 6 to cancel algebraically paired handles.

**Wikipedia:** [H-cobordism](https://en.wikipedia.org/wiki/H-cobordism). It says: “In geometric topology and differential topology, an (n + 1)-dimensional cobordism W between n-dimensional manifolds M and N is an h-cobordism (the h stands for homotopy equivalence) if the inclusion maps M↪︎W and N↪︎W are homotopy equivalences. The h-cobordism theorem gives sufficient conditions for an h-cobordism to be trivial, i.e., to be C-isomorphic to the cylinder M × \[0, 1\].”

**Sources:**

- J. Milnor, Lectures on the h-Cobordism Theorem (1965)

### Dividing K₁(ℤ\[G\]) by ±g makes Whitehead torsion independent of lifts

**Remember:** Quotienting K₁(ℤ\[G\]) by units ±g makes Whitehead torsion lift-independent and detects h-cobordisms.

*True by definition. Confidence: medium.* Rank \#5083. MSC 19J10 (Whitehead (and related) torsion), 57Q10. arXiv math.GT, math.KT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Whitehead group Wh(G) of a group G is K₁(ℤ\[G\]) modulo the classes of the 1×1 matrices ±g for g ∈ G. The Whitehead torsion of a homotopy equivalence, with G the fundamental group, is a class in Wh(G) computed from cellular chains of universal covers. The basis of these chains has one vector for each cell, given by a chosen lift and orientation of the cell.

**Problem.** Whitehead torsion of a homotopy equivalence of finite connected CW complexes does not depend on the choices of cell lifts and orientations.

**How the definition helps.** Changing one lift or orientation multiplies a basis vector by ±g, which changes the torsion by \[±g\], and the quotient kills that class (our own). Independence from the other choices in the construction needs a separate check (our own).

**Wikipedia:** [Whitehead torsion](https://en.wikipedia.org/wiki/Whitehead_torsion). It says: “the quotient of GL(ℤ\[G\]) by the subgroup generated by elementary matrices, elements of G and ±1”

**Sources:**

- [John Milnor, Whitehead torsion (1966).](https://doi.org/10.1090/S0002-9904-1966-11484-2)

### Elementary collapses define simple-homotopy equivalence for Whitehead torsion

**Remember:** Generating equivalence by elementary cell expansions and collapses matches exactly homotopy equivalences with τ(f) = 0.

*True by definition.* Rank \#5739. MSC 19J10 (Whitehead (and related) torsion), 57Q10. arXiv math.KT, math.GT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An elementary collapse removes an n-cell and a free (n−1)-face from a finite CW complex; its inverse is an elementary expansion. A simple-homotopy equivalence is a map homotopic to a finite composition of elementary expansions and collapses.

**Problem.** Whitehead's theorem proves that a homotopy equivalence f: X → Y of finite CW complexes is a simple-homotopy equivalence if and only if its Whitehead torsion τ(f) ∈ Wh(π₁Y) vanishes.

**How the definition helps.** Each elementary expansion or collapse corresponds algebraically to adding a trivial 1×1 identity block or an elementary row operation in GL(ℤ\[π₁Y\]), so its torsion vanishes by definition (our own). The hard work is realizing every matrix in E(ℤ\[π₁Y\]) geometrically as a sequence of expansions and collapses.

**Wikipedia:** [Simple-homotopy equivalence](https://en.wikipedia.org/wiki/Simple-homotopy_equivalence). It says: “Two CW-complexes are simple-homotopy equivalent if they are related by a sequence of collapses and expansions (inverses of collapses), and a homotopy equivalence is a simple homotopy equivalence if it is homotopic to such a map. The obstruction to a homotopy equivalence being a simple homotopy equivalence is the Whitehead torsion, τ(f).”

**Sources:**

- M. M. Cohen, A Course in Simple-Homotopy Theory (1973)

### Finitely dominated complexes turn geometric finiteness into a projective Euler class

**Remember:** A finite domination yields a bounded projective ℤ\[π₁X\]-chain complex whose K̃₀ Euler class is Wall's obstruction.

*Makes the theorem clean to state or prove.* Rank \#6723. MSC 19J05 (Finiteness and other obstructions in K<sub>0</sub>), 55P15, 57Q12. arXiv math.KT, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A space X is finitely dominated if there is a finite CW complex K and maps i: X → K and r: K → X with r ∘ i ≃ id<sub>X</sub>. Wall associates to X a bounded chain complex A\_\* of finitely generated projective ℤ\[π₁X\]-modules chain-equivalent to C\_\*(X̃).

**Problem.** A finitely dominated connected CW complex X is homotopy equivalent to a finite CW complex if and only if its Wall finiteness obstruction w(X) = ∑ (−1)<sup>i</sup> \[A<sub>i</sub>\] vanishes in K̃₀(ℤ\[π₁X\]).

**How the definition helps.** Replacing the geometric retraction r ∘ i ≃ id by an algebraic idempotent on cellular chains splits C\_\*(X̃) into a bounded projective complex, turning cell-finiteness into an algebraic Euler characteristic (our own). The hard work is realizing projective summands geometrically by attaching cells.

**Wikipedia:** [Wall's finiteness obstruction](https://en.wikipedia.org/wiki/Wall%27s_finiteness_obstruction). It says: “A finite domination of X is a finite CW-complex K together with maps r:K→X and i:X→K such that r∘i≃1X. Wall then showed that the cellular chain complex C∗(X\~) is chain-homotopy equivalent to a chain complex A∗ of finite type of projective ℤ\[π1(X)\]-modules.”

**Sources:**

- C. T. C. Wall, Finiteness conditions for CW-complexes, Ann. of Math. 81 (1965)

### Reduced K̃₀(ℤ\[π₁X\]) removes free cells to isolate Wall's obstruction

**Remember:** Taking ∑(−1)ⁱ\[Pᵢ\] in K₀(ℤ\[π₁X\]) modulo free modules vanishes exactly when a finitely dominated space is finite.

*Rules out counterexamples.* Rank \#10141. MSC 19J05 (Finiteness and other obstructions in K<sub>0</sub>), 57Q12. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let X be a connected finitely dominated cell complex, a homotopy retract of a finite one, and put R = ℤ\[π₁X\]. Take a bounded complex P of finitely generated projective R-modules chain equivalent to the cellular chains of the universal cover. Wall’s obstruction is ∑(−1)ⁱ\[Pᵢ\] in K₀(R) modulo the class of R, so free modules count zero.

**Problem.** For a connected finitely dominated cell complex X, Wall’s obstruction vanishes exactly when X is homotopy equivalent to a finite cell complex.

**How the definition helps.** A finite model has free cellular chains, one basis element per cell, so its obstruction is zero in reduced K₀ (our own argument). Unreduced K₀ would give a point the nonzero class one. Wall builds the projective model, proves independence of the choices and proves the converse.

**nLab:** [Wall's finiteness obstruction](https://ncatlab.org/nlab/show/Wall%27s+finiteness+obstruction). It says: “the vanishing of Wall's finiteness obstruction is a necessary and sufficient condition for this to happen.”

**Sources:**

- [C. T. C. Wall, Finiteness Conditions for CW-Complexes (1965)](https://doi.org/10.2307/1970382)

### The Calkin K-theory boundary makes the Fredholm index additive

**Remember:** Viewing Fredholm operators as Calkin invertibles turns ind(T) into the boundary homomorphism K₁(Q) → K₀(𝒦) ≅ ℤ.

*True by definition. Confidence: medium.* Rank \#2876. MSC 19K56 (Index theory), 47A53, 46L80. arXiv math.OA, math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Calkin algebra is the bounded operators on a complex Hilbert space modulo the compact ones. A bounded operator T is Fredholm if its class in the Calkin algebra is invertible. Define ind(T) as the image of this class under the boundary map K₁(Calkin) → K₀(compacts) ≅ ℤ, which is a group homomorphism.

**Problem.** For Fredholm operators S and T, the index of ST is the index of S plus the index of T.

**How the definition helps.** The class of ST in K₁ of the Calkin algebra is the sum of the classes of S and T. The boundary map is a group homomorphism, so ind(ST) = ind(S) + ind(T). The Calkin boundary agrees with kernel dimension minus cokernel dimension (our own summary).

**Wikipedia:** [Operator K-theory](https://en.wikipedia.org/wiki/Operator_K-theory). It says: “The Fredholm index map appears in the 6-term exact sequence given by the Calkin algebra.”

**Sources:** none listed.

### C\*-algebra cones and suspensions build the six-term exact sequence

**Remember:** Forming contractible cones CA and suspensions SA yields suspension isomorphisms and a periodic six-term sequence.

*True by definition.* Rank \#5792. MSC 19K99 (K-theory and operator algebras), 46L80. arXiv math.OA, math.KT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a C\*-algebra A, the cone CA is the algebra of continuous A-valued paths on \[0,1\] that vanish at 0. The suspension SA is the kernel of evaluation at 1 from CA onto A, so it consists of the paths that vanish at both ends.

**Problem.** The boundary maps identify K₀(A) with K₁ of its suspension and K₁(A) with K₀ of its suspension.

**How the definition helps.** The exact sequence 0 → SA → CA → A → 0 gives a six-term exact sequence of K-groups (our own). Shrinking the paths contracts the cone, so the K-groups of the cone are zero. Exactness then makes each boundary map an isomorphism.

**Paper or page:** [Notes on C★-algebras](https://arxiv.org/abs/2505.17456v1), [Notes on C★-algebras](https://arxiv.org/abs/2505.17456v1). It says: “The cone CA is contractible. Hence K₀(CA) = 0 and K₁(CA) = 0.”

**Sources:** none listed.

### Trace-ordered K₀(A\_θ) ≅ ℤ + θℤ classifies irrational rotation algebras

**Remember:** Evaluating the unique trace on K₀(A\_θ) ≅ ℤ² yields ℤ + θℤ, distinguishing irrational rotation algebras up to θ ↦ ±θ mod ℤ.

*Makes the theorem clean to state or prove.* Rank \#5844. MSC 19K14 (K<sub>0</sub> as an ordered group, traces), 46L80. arXiv math.KT, math.OA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The irrational rotation C\*-algebra (noncommutative torus) A\_θ is generated by unitaries U, V with UV = e<sup>2πiθ</sup> VU for irrational θ. Its unique tracial state τ induces a homomorphism τ\_\*: K₀(A\_θ) → ℝ whose image equips K₀(A\_θ) with its positive cone.

**Problem.** By Pimsner–Voiculescu and Rieffel, K₀(A\_θ) ≅ ℤ² and K₁(A\_θ) ≅ ℤ² for every θ, yet τ\_\*(K₀(A\_θ)) = ℤ + θℤ as an ordered group with unit 1, proving A\_θ ≅ A\_η if and only if η ≡ ±θ (mod ℤ).

**How the definition helps.** Abstract K-groups are identical for all θ, so pairing K₀ against the canonical trace recovers the irrational slope θ via Rieffel projections (our own). The hard work is constructing a projection of trace θ (Powers–Rieffel) and proving the Pimsner–Voiculescu six-term exact sequence for crossed products by ℤ.

**Wikipedia:** [Noncommutative torus](https://en.wikipedia.org/wiki/Noncommutative_torus). It says: “The K-theory of Aθ is Z2 in both even dimension and odd dimension, and so does not distinguish the irrational rotation algebras. But as an ordered group, K0 ≃ Z + θZ. Therefore, two noncommutative tori Aθ and Aη are isomorphic if and only if either θ + η or θ − η is an integer.”

**Sources:**

- M. Pimsner and D. Voiculescu, Exact sequences for K-groups and Ext-groups of certain cross-product C\*-algebras, J. Operator Theory 4 (1980)

### Riesz interpolation characterizes dimension groups of AF C\*-algebras

**Remember:** An ordered abelian group is K₀ of an AF C\*-algebra iff it is countable, unperforated, and has Riesz interpolation.

*Makes the theorem clean to state or prove.* Rank \#6780. MSC 19K14 (K<sub>0</sub> as an ordered group, traces), 46L80. arXiv math.KT, math.OA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A partially ordered abelian group (G, G⁺) is unperforated if ng ∈ G⁺ (n ≥ 1) implies g ∈ G⁺, and has the Riesz interpolation property if whenever a<sub>1</sub>, a<sub>2</sub> ≤ b<sub>1</sub>, b<sub>2</sub> there exists c with a<sub>i</sub> ≤ c ≤ b<sub>j</sub> (equivalently, G⁺ is a refinement monoid).

**Problem.** The Effros–Handelman–Shen theorem proves that a countable ordered abelian group is isomorphic to the ordered K₀-group (dimension group) of an AF C\*-algebra if and only if it is unperforated and satisfies Riesz interpolation.

**How the definition helps.** Riesz interpolation is the exact finite-combinatorial shadow of decomposing matrix embeddings along a Bratteli diagram, letting any such group be written as a direct limit of simplicial groups ℤ<sup>r</sup> (our own). The hard work is constructing the positive factorizations of finite-rank maps ℤ<sup>r</sup> → G to build the inductive sequence.

**Wikipedia:** [Refinement monoid](https://en.wikipedia.org/wiki/Refinement_monoid). It says: “In mathematics, a refinement monoid is a commutative monoid M such that for any elements a0, a1, b0, b1 of M such that a0+a1=b0+b1, there are elements c00, c01, c10, c11 of M such that a0=c00+c01, a1=c10+c11, b0=c00+c10, and b1=c01+c11.”

**Sources:**

- E. G. Effros, D. E. Handelman, and C.-L. Shen, Dimension groups and their affine representations, Amer. J. Math. 102 (1980)

### Ordered K₀ with marked unit classifies AF C\*-algebras

**Remember:** Remembering the projection cone and unit class \[1\] in K₀(A) distinguishes matrix sizes and classifies AF algebras.

*Rules out counterexamples.* Rank \#8522. MSC 19K14 (K<sub>0</sub> as an ordered group, traces), 46L80. arXiv math.OA, math.KT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A projection over a complex matrix algebra A is a matrix p over A with p = p² = p\*. K₀(A) is the group of formal differences of projections, taken up to unitary conjugacy after adding zero blocks. The ordered K₀ group with marked identity also records the cone of projection classes and the class of the identity of A.

**Problem.** For complex square matrix algebras, the ordered K₀ group with its marked identity determines the matrix size. Forgetting the mark gives the same ordered group for every size.

**How the definition helps.** For A = Mₙ(ℂ), rank identifies the ordered K₀ group with the integers and their nonnegative part, for every n. The only order automorphism of the integers is the identity. The identity of Mₙ(ℂ) has rank n, so the mark recovers n (our own calculation).

**Paper or page:** [A review of the Elliott program of classification of simple amenable C\*-algebras](https://arxiv.org/abs/2311.14238v1). It says: “Then A ≅ B if and only if (K₀(A), K₀(A)₊, \[1ₐ\], K₁(A)) ≅ (K₀(B), K₀(B)₊, \[1ᵦ\], K₁(B)).”

**Sources:** none listed.

### An imprimitivity bimodule makes Morita equivalence a KK-equivalence

**Remember:** Viewing an A–B imprimitivity bimodule with F = 0 as a Kasparov cycle turns strong Morita equivalence into KK-invertibility.

*True by definition.* Rank \#9336. MSC 19K35 (Kasparov theory (KK-theory)), 46L08. arXiv math.OA, math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An A–B imprimitivity bimodule is a full Hilbert B-module E on which A acts as exactly the compact operators. Full means that the inner products of E span a dense subspace of B. For a Kasparov module (E, F), the operators \[F,a\], (F²−1)a and (F−F\*)a on a Hilbert B-module E must be compact for all a in A.

**Problem.** Let A and B be separable C\*-algebras, and let E be an A–B imprimitivity bimodule. Then (E, 0) is a Kasparov module, and its class in KK(A,B) is invertible, so A and B are KK-equivalent.

**How the definition helps.** A acts on E by compact operators, so with F = 0 the operator (F²−1)a = −a is compact. The other two conditions hold trivially. The conjugate bimodule gives the inverse, since the two interior tensor products are the identity bimodules of A and B (our own explanation).

**Paper or page:** [Notes on C\*-algebras](https://arxiv.org/abs/2505.17456). It says: “There exists a full Hilbert B-module and a faithful representation φ : A → 𝓛B(E) such that φ(A) = 𝒦B(E).”

**Sources:**

- [Marc A. Rieffel, Induced representations of C\*-algebras, Advances in Mathematics 13 (1974) 176–257](https://doi.org/10.1016/0001-8708(74)90068-1)
- [Gennadi G. Kasparov, The operator K-functor and extensions of C\*-algebras, Mathematics of the USSR-Izvestiya 16 (1981) 513–572](https://doi.org/10.1070/IM1981v016n03ABEH001320)

### Path components of stable unitaries define operator K₁(A)

**Remember:** Modding stable C\*-unitaries by continuous paths defines K₁(A) so the circle unitary represents it.

*True by definition.* Rank \#10203. MSC 19K99 (K-theory and operator algebras), 46L80. arXiv math.OA, math.KT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a unital C\*-algebra A, K₁(A) consists of unitary matrices over A, those with adjoint as inverse, up to continuous paths after adding identity blocks. So each class is given by one unitary u ∈ Mₙ(A).

**Problem.** Every class in K₁(A) comes from the circle coordinate \[z\] ∈ K₁(C(𝕋)). A unital \*-homomorphism C(𝕋) → Mₙ(A) induces the map, using K₁(Mₙ(A)) ≅ K₁(A).

**How the definition helps.** C(𝕋) is the universal C\*-algebra generated by one unitary, so u gives a unital \*-homomorphism C(𝕋) → Mₙ(A) that sends z to u. It sends \[z\] to \[u\], which is the original class under K₁(Mₙ(A)) ≅ K₁(A) (our own proof).

**Paper or page:** [Notes on C★-algebras](https://arxiv.org/abs/2505.17456v1). It says: “The algebra of continuous functions on the circle 𝕋 denoted C(𝕋) is the universal C★-algebra generated by u such that u\*u = uu\* = 1.”

**Sources:** none listed.

### Fredholm modules represent K-homology and pair with projections

**Remember:** Requiring \[F, a\] and (F² − 1)a to be compact makes pFp Fredholm, pairing analytic K-homology with K₀(A) into ℤ.

*True by definition. Confidence: medium.* Rank \#12057. MSC 19K33 (Ext and K-homology), 19K56. arXiv math.KT, math.OA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An even Fredholm module over A is a Hilbert space H₊ ⊕ H₋ with an even action of A and an odd self-adjoint operator F. Here A preserves H₊ and H₋, F is bounded and exchanges them, and \[F,a\] and (F²−1)a are compact for every a in A. So, up to compact operators, F commutes with each a and F²a equals a.

**Problem.** For a projection p in A, let G be the part of F from H₊ to H₋. Then pGp, from pH₊ to pH₋, is Fredholm, and its index depends only on the classes of p in K₀(A) and of F in K⁰(A).

**How the definition helps.** Modulo compacts, pG\*p inverts pGp, because F commutes with p and F²p equals p up to compacts (our own argument). Atkinson’s theorem then gives that pGp is Fredholm. Homotopy invariance and additivity of the index make it depend only on the two classes, as in the Kasparov index pairing.

**nLab:** [Fredholm module](https://ncatlab.org/nlab/show/Fredholm+module). It says: “A Fredholm module defines a class in K-homology, hence in KK-theory.”

**Wikipedia:** [Fredholm module](https://en.wikipedia.org/wiki/Fredholm_module), [K-homology](https://en.wikipedia.org/wiki/K-homology). It says: “a Fredholm module over A consists of an involutive representation of A on a Hilbert space H, together with a self-adjoint operator F, of square 1 and such that the commutator \[F, a\] is a compact operator”

**Sources:**

- [G. G. Kasparov, Topological invariants of elliptic operators. I: K-homology, Mathematics of the USSR-Izvestiya 9 (1975) 751–792](https://doi.org/10.1070/im1975v009n04abeh001497)

### Clutching functions on S² make Bott periodicity concrete

**Remember:** Gluing trivial bundles along an equatorial unitary loop reduces K⁰(X × S²) to linear loops and yields Bott periodicity.

*Makes the theorem clean to state or prove.* Rank \#1368. MSC 19L99 (Topological K-theory), 55R50. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The clutching construction glues trivial complex bundles over the two hemispheres of the two-sphere along a loop of unitary matrices on the equator. The winding number of such a loop is the winding number of its determinant, a loop of nonzero complex numbers.

**Problem.** The reduced group of virtual complex bundles of rank zero on the two-sphere is ℤ. A Hopf line, the bundle of lines over the complex projective line, minus a trivial line generates it.

**How the definition helps.** Clutching identifies stable classes with loops of unitary matrices up to homotopy and adding identity blocks. The winding number identifies these classes of loops with ℤ (our own calculation). Block sums add winding numbers, so this is a group isomorphism. A Hopf line has winding number ±1, depending on orientation, so its reduced class generates.

**nLab:** [clutching construction](https://ncatlab.org/nlab/show/clutching+construction). It says: “and one single transition function on that equator Sⁿ⁻¹ → G.”

**Paper or page:** [Topological K-Theory of Complex Projective Spaces](https://arxiv.org/abs/1303.3959v1). It says: “where γ = ζ − 1̃, ζ is the Hopf bundle”

**Sources:** none listed.

### Adams operations on two-cell complexes prove Hopf invariant one in one page

**Remember:** Comparing ψ² and ψ³ on the two-cell mapping cone of f: S<sup>2n−1</sup> → S<sup>n</sup> forces n ∈ {1, 2, 4, 8} by divisibility.

*Makes the theorem clean to state or prove.* Rank \#1751. MSC 19L64 (Geometric applications of topological K-theory), 19L20, 55Q25. arXiv math.KT, math.AT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a map f: S<sup>2n−1</sup> → S<sup>n</sup> with mapping cone C<sub>f</sub> = S<sup>n</sup> ∪<sub>f</sub> e<sup>2n</sup>, the Hopf invariant H(f) is the integer satisfying x² = H(f)y in H<sup>\*</sup>(C<sub>f</sub>; ℤ). In K-theory, K̃⁰(C<sub>f</sub>) ≅ ℤu ⊕ ℤv carries ring operations ψ<sup>k</sup> with ψ<sup>k</sup>(v) = k<sup>n</sup> v and ψ<sup>k</sup>(u) = k<sup>n/2</sup>u + c<sub>k</sub> v.

**Problem.** Adams and Atiyah proved in a few lines that H(f) = ±1 can occur only for n = 1, 2, 4, 8, immediately classifying parallelizable spheres (S¹, S³, S⁷) and finite-dimensional real division algebras (ℝ, ℂ, ℍ, 𝕆).

**How the definition helps.** Because ψ²(x) ≡ x² (mod 2) and ψ²ψ³ = ψ³ψ², equating the v-coefficients forces 2<sup>n/2</sup> to divide 3<sup>n/2</sup> − 1, which fails for all even n &gt; 8 by elementary arithmetic (our own). The hard work is already finished once Adams operations and Bott periodicity are built.

**Wikipedia:** [Hopf invariant](https://en.wikipedia.org/wiki/Hopf_invariant). It says: “The Hopf invariant is 1 for the Hopf maps, where n=1,2,4,8, corresponding to the real division algebras 𝔸=ℝ,ℂ,ℍ,𝕆, respectively. It is a theorem, proved first by Frank Adams, and subsequently by Adams and Michael Atiyah with methods of topological K-theory, that these are the only maps with Hopf invariant 1.”

**Sources:**

- J. F. Adams and M. F. Atiyah, K-theory and the Hopf invariant, Quart. J. Math. 17 (1966)

### The rational Chern character kills precisely torsion in K\*(X)

**Remember:** Sending bundles to exponential Chern sums gives a ring isomorphism K\*(X) ⊗ ℚ ≅ H\*(X; ℚ) whose kernel is torsion.

*True by definition. Confidence: medium.* Rank \#2059. MSC 19L10 (Riemann-Roch theorems, Chern characters), 55N15. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Chern character ch is a ring homomorphism from K⁰(X) to the even rational cohomology of X. Rationalization of an abelian group G is the map G → G ⊗ ℚ that sends g to g ⊗ 1.

**Problem.** On a finite cell complex, the kernel of the Chern character on K⁰ consists exactly of classes killed by some nonzero integer.

**How the definition helps.** The target of ch is a rational vector space, so ch factors through the rationalization of K⁰(X). For a finite cell complex the induced map from K⁰(X) ⊗ ℚ to even rational cohomology is an isomorphism. So the kernel of ch is the kernel of rationalization (our own proof). The kernel of rationalization is exactly the elements killed by some nonzero integer (our own).

**nLab:** [Chern character](https://ncatlab.org/nlab/show/Chern+character). It says: “there is a canonical localization map”

**Sources:** none listed.

### The J-homomorphism maps K-theory of spheres into stable homotopy stems

**Remember:** Framing spheres via π<sub>r</sub>(SO) → π<sub>r</sub><sup>S</sup> lets Adams operations compute the image of J from Bernoulli denominators.

*Makes the theorem clean to state or prove.* Rank \#2922. MSC 19L20 (J-homomorphism, Adams operations), 55Q50. arXiv math.KT, math.AT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The stable J-homomorphism J: π<sub>r</sub>(SO) → π<sub>r</sub><sup>S</sup> sends a map f: S<sup>r</sup> → SO(q) via the Hopf construction to a map S<sup>r+q</sup> → S<sup>q</sup> in the r-th stable homotopy group of spheres. More generally, Atiyah's J(X) quotients KO(X) by fiber homotopy equivalence of sphere bundles.

**Problem.** Adams and Quillen (proving the Adams conjecture that ψ<sup>k</sup>(x) − x lies in ker J after inverting k) determined the exact image of J in every stem: in degree 4m − 1 it is cyclic of order equal to the denominator of B<sub>2m</sub>/(4m).

**How the definition helps.** Translating fiber homotopy equivalence into the kernel of J lets Adams operations ψ<sup>k</sup> cut out J(X) inside KO(X) and read off the image of J via the Adams e-invariant (our own). The hard work is Quillen's proof of the Adams conjecture via étale homotopy of finite fields.

**Wikipedia:** [J-homomorphism](https://en.wikipedia.org/wiki/J-homomorphism). It says: “In mathematics, the J-homomorphism is a mapping from the homotopy groups of the special orthogonal groups to the homotopy groups of spheres. The image of the J-homomorphism was described by Frank Adams (1966), assuming the Adams conjecture of Adams (1963) which was proved by Daniel Quillen (1971).”

**Sources:**

- J. F. Adams, On the groups J(X) IV, Topology 5 (1966)
- D. Quillen, The Adams conjecture, Topology 10 (1971)

### Stunted projective spaces and KO(ℝPⁿ) solve vector fields on spheres

**Remember:** Turning k−1 vector fields on S<sup>n−1</sup> into a retraction of ℝP<sup>n−1</sup>/ℝP<sup>n−k−1</sup> lets KO-theory prove the exact ρ(n)−1 bound.

*Makes the theorem clean to state or prove.* Rank \#2990. MSC 19L64 (Geometric applications of topological K-theory), 19L20, 57R25. arXiv math.KT, math.AT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Write n = (2a + 1)·2<sup>4d+c</sup> with 0 ≤ c ≤ 3; the Radon–Hurwitz number is ρ(n) = 2<sup>c</sup> + 8d. A family of k − 1 linearly independent tangent vector fields on S<sup>n−1</sup> gives a splitting of the stunted real projective space ℝP<sup>n−1</sup>/ℝP<sup>n−k−1</sup> onto its bottom cell.

**Problem.** Adams proved that the maximum number of linearly independent vector fields on S<sup>n−1</sup> is exactly ρ(n) − 1, matching the Clifford-algebra lower bound.

**How the definition helps.** Translating vector fields into the reducibility of a stunted projective space lets Adams apply ψ<sup>k-operations</sup> on K̃O(ℝP<sup>m</sup>) ≅ ℤ/2<sup>φ(m)</sup> to rule out any retraction when k &gt; ρ(n) (our own). The hard work is computing K̃O of stunted projective spaces and their Adams-operation action.

**Wikipedia:** [Vector fields on spheres](https://en.wikipedia.org/wiki/Vector_fields_on_spheres). It says: “It was already known, by direct construction using Clifford algebras, that if ρ(n) is the Radon-Hurwitz number of the n-sphere, then there were at least ρ(n)−1 such fields. Adams applied homotopy theory and topological K-theory to prove that no more independent vector fields could be found. Hence ρ(n)−1 is the exact number of pointwise linearly independent vector fields that exist on an (n−1)-dimensional sphere.”

**Sources:**

- J. F. Adams, Vector fields on spheres, Ann. of Math. 75 (1962)

### Classifying maps into BU × ℤ make topological K-theory representable

**Remember:** Identifying stable complex bundles with homotopy classes \[X, BU\] turns bundle pullbacks into composition.

*True by definition.* Rank \#3681. MSC 19L99 (Topological K-theory). arXiv math.KT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a connected pointed finite CW complex X, reduced complex K-theory is the set of based homotopy classes of based maps X → BU. Here BU is the space that classifies stable complex bundles. A map f pulls a class back by composing with f (our own).

**Problem.** Based homotopic maps between connected pointed finite cell complexes induce the same pullback on reduced complex K-theory.

**How the definition helps.** Composing with a based homotopy from f to g gives a homotopy between the composites (our own). The bundle classification theorem matches this definition and its pullback with the bundle versions.

**Paper or page:** [Topological K-Theory of Complex Projective Spaces](https://arxiv.org/abs/1303.3959). It says: “For any finite CW complex X, K̃(X) is equal to the set of homotopic maps from X to BU.”

**Sources:** none listed.

### Line-bundle values make Adams operations compose multiplicatively

**Remember:** Characterizing ψᵏ as the unique natural ring endomorphism with ψᵏ(\[L\]) = \[L⊗ᵏ\] makes ψᵏ ∘ ψˡ = ψᵏˡ immediate.

*True by definition.* Rank \#5138. MSC 19L20 (J-homomorphism, Adams operations), 55S25. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For k ≥ 1, the Adams operation ψᵏ on complex K⁰ is the unique natural ring endomorphism sending each line bundle class \[L\] to \[L⊗ᵏ\].

**Problem.** On complex K-theory of finite CW complexes, ψᵐ ∘ ψⁿ = ψᵐⁿ.

**How the definition helps.** The composite ψᵐ ∘ ψⁿ is a natural ring map that sends \[L\] to \[L⊗ᵐⁿ\], so uniqueness makes it ψᵐⁿ (our own). Existence comes from the Newton formulas, and uniqueness from the splitting principle (our own).

**nLab:** [Adams operation](https://ncatlab.org/nlab/show/Adams+operation). It says: “applied to a class x ≔ \[L\] represented by a line bundle L, ψᵏ is the kth tensor power”

**Sources:**

- [J. F. Adams, Vector Fields on Spheres (1962).](https://doi.org/10.2307/1970213)

### Equivariant K<sub>G</sub>⁰(X) of G-bundles gives the representation ring at a point

**Remember:** Taking formal differences of G-equivariant vector bundles recovers R(G) at a point and makes K<sub>G</sub>(X) an R(G)-module.

*True by definition.* Rank \#5899. MSC 19L47 (Equivariant K-theory), 19A22. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let a compact Lie group G act on a space X. A G-bundle is a complex vector bundle of finite rank on which G acts by linear maps between fibers, covering its action on X. Equivariant K-theory K⁰<sub>G</sub>(X) is the ring of formal differences of G-bundles.

**Problem.** For a compact Lie group G, equivariant K-theory of a point is the complex representation ring R(G). R(G) consists of formal differences of finite-dimensional complex representations.

**How the definition helps.** Over a point, a G-bundle is one vector space with a linear G-action, that is, a representation. Direct sums and tensor products of G-bundles are then those of representations, so the two rings agree.

**nLab:** [equivariant K-theory](https://ncatlab.org/nlab/show/equivariant+K-theory). It says: “a G-equivariant vector bundle over the point is manifestly just a linear representation of G on a complex vector space”

**Sources:**

- [Graeme Segal, Equivariant K-theory (1968).](https://www.numdam.org/item/PMIHES%5F1968%5F%5F34%5F%5F129%5F0/)

### Clifford multiplication on spinors represents the K-theory Thom class

**Remember:** Pairing even and odd spinors by Clifford multiplication builds compactly supported Thom classes for Spinᶜ bundles.

*True by definition.* Rank \#5953. MSC 19L64 (Geometric applications of topological K-theory), 15A66, 81T30. arXiv math.KT, hep-th. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A compactly supported K-class on a space Y is given by two vector bundles E and F and a bundle map T: E → F that is invertible outside a compact set. On V = ℂᵏ, take E and F to be the even and odd spinors of V, each of dimension 2ᵏ⁻¹, and let T at v be Clifford multiplication by v. In Witten's picture, E and F live on branes and antibranes and T is the tachyon field.

**Problem.** This pair generates the compactly supported K-theory of ℂᵏ, which is ℤ. So the generator is made from two bundles of rank 2ᵏ⁻¹; in Witten’s picture, a brane of real codimension 2k comes from 2ᵏ⁻¹ brane–antibrane pairs.

**How the definition helps.** T(v) composed with its adjoint is \|v\|² times the identity, so T is invertible away from v = 0, which is all the definition asks for. The work moves into Bott periodicity, which shows that this class generates. Over the normal bundle of a brane with a spinᶜ structure, the same construction gives the Thom class of Atiyah, Bott and Shapiro.

**nLab:** [anti D-brane](https://ncatlab.org/nlab/show/anti+D-brane). It says: “pairs as above of the special form (W,W) are equivalent to pairs of the form (0,0).”

**Wikipedia:** [K-theory (physics)](https://en.wikipedia.org/wiki/K-theory_%28physics%29). It says: “Ashoke Sen's realization of arbitrary D-brane configurations as stacks of D9 and anti-D9-branes after tachyon condensation”

**Sources:**

- [Michael F. Atiyah, Raoul Bott and Arnold Shapiro, Clifford modules, Topology 3 (1964) 3–38](https://doi.org/10.1016/0040-9383(64)90003-5)
- [Edward Witten, D-branes and K-theory, JHEP 1998 (12) 019](https://doi.org/10.1088/1126-6708/1998/12/019)

### Atiyah's Real bundles unify KO-theory and KU-theory in KR(X)

**Remember:** Equipping complex bundles with an antilinear involution recovers KO on trivial actions and KU on swap involutions.

*True by definition.* Rank \#11687. MSC 19L47 (Equivariant K-theory), 55N15. arXiv math.KT, math.AT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Real space is a space X with an involution τ. A Real vector bundle over X is a complex vector bundle E with an antilinear involution that covers τ. KR(X) is the Grothendieck group of these bundles.

**Problem.** If τ is the identity, then KR(X) ≅ KO(X). If X is two copies of a space Y and τ swaps them, then KR(X) ≅ K(Y).

**How the definition helps.** When τ is the identity, the involution is a real structure on each fibre, and its fixed vectors form a real bundle whose complexification is E. When τ swaps the copies, the bundle on the second copy must be the conjugate of the bundle on the first, so it carries no extra data (our own). The work moves into Atiyah's (1,1)-periodicity theorem, which then gives real and complex Bott periodicity together.

**nLab:** [KR cohomology theory](https://ncatlab.org/nlab/show/KR+cohomology+theory). It says: “Over manifolds with trivial involution these are precisely the complexification of real vector bundles and hence over such spaces KR-theory reduces to KO-theory.”

**Wikipedia:** [KR-theory](https://en.wikipedia.org/wiki/KR-theory). It says: “A real vector bundle over a real space X is defined to be a complex vector bundle E over X that is also a real space”

**Sources:**

- [M. F. Atiyah, K-theory and reality, Quart. J. Math. 17 (1966) 367–386](https://doi.org/10.1093/qmath/17.1.367)

### Mennicke symbols turn SK₁(𝒪<sub>F</sub>, I) into power-residue reciprocity

**Remember:** Presenting SK₁(𝒪<sub>F</sub>, I) by universal multiplicative pairs \[a, b\] reduces congruence subgroups to reciprocity laws.

*Makes the theorem clean to state or prove.* Rank \#9648. MSC 19B14 (Stability for linear groups), 19B37, 11R70. arXiv math.KT, math.NT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** For an ideal I in a Dedekind domain R, a Mennicke symbol is a map sending each unimodular pair (a, b) with a ≡ 1 (mod I) and b ∈ I to an abelian group, invariant under adding multiples of one entry to the other and multiplicative in each coordinate.

**Problem.** Bass–Milnor–Serre proved that the universal Mennicke symbol identifies SK₁(𝒪<sub>F</sub>, I) with a cyclic group of roots of unity in F (or 1 when F is not totally imaginary), solving the congruence subgroup problem for SLₙ(𝒪<sub>F</sub>) with n ≥ 3.

**How the definition helps.** Collapsing 2×2 congruence matrices to their first row \[a, b\] converts matrix-group relations into two-variable multiplicative identities matching the power-residue symbol (our own). The hard work is proving that the universal Mennicke symbol vanishes precisely according to Artin–Hasse reciprocity.

**Wikipedia:** [Mennicke symbol](https://en.wikipedia.org/wiki/Mennicke_symbol). It says: “In mathematics, a Mennicke symbol is a map from pairs of elements of a number field to an abelian group satisfying some identities found by Mennicke (1965). They were named by Bass, Milnor &amp; Serre (1967), who used them in their solution of the congruence subgroup problem.”

**Sources:**

- H. Bass, J. Milnor, and J.-P. Serre, Solution of the congruence subgroup problem for SLₙ (n ≥ 3) and Sp₂ₙ (n ≥ 2), Publ. Math. IHÉS 33 (1967)

### Hilbert's Theorem 90 for K₂ drives the Merkurjev–Suslin exactness proof

**Remember:** Identifying ker(N: K₂(L) → K₂(K)) with (1 − σ)K₂(L) for cyclic L/K supplies the exactness engine of Merkurjev–Suslin.

*Makes the theorem clean to state or prove.* Rank \#7139. MSC 19C30 (K<sub>2</sub> and the Brauer group), 19D45, 12G05. arXiv math.KT, math.NT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a cyclic field extension L/K with Galois group generated by σ, the transfer (norm) map N<sub>L/K</sub>: K₂(L) → K₂(K) satisfies N<sub>L/K</sub>((1 − σ)x) = 0. Hilbert's Theorem 90 for K₂ states that ker(N<sub>L/K</sub>) = (1 − σ)K₂(L).

**Problem.** Merkurjev and Suslin proved Hilbert's Theorem 90 for K₂ of prime-degree cyclic extensions, immediately deducing injectivity and surjectivity of K₂(F)/n → Br(F)\[n\] and characterizing K₂-torsion via roots of unity.

**How the definition helps.** Formulating the K₂ analogue of classical Hilbert 90 isolates the exact cohomological vanishing needed to descend symbol presentations from cyclic extensions (our own). The hard work is analyzing K-cohomology of Severi–Brauer varieties via Quillen's spectral sequence.

**Wikipedia:** [Hilbert's Theorem 90](https://en.wikipedia.org/wiki/Hilbert%27s_Theorem_90). It says: “In abstract algebra, Hilbert's Theorem 90 (or Satz 90) is an important result on cyclic extensions of fields (or to one of its generalizations) that leads to Kummer theory. In its most basic form, it states that if L/K is an extension of fields with cyclic Galois group G = Gal(L/K) generated by an element σ, and if a is an element of L of relative norm 1, then there exists b in L such that a=b/σ(b).”

**Sources:**

- P. Gille and T. Szamuely, Central Simple Algebras and Galois Cohomology (2006)

### The double ring R ×<sub>R/I</sub> R defines relative K₂ and Mayer–Vietoris

**Remember:** Defining K₂(R, I) from the double ring D(R, I) extends the K₁–K₀ sequence to the left and yields Milnor's Mayer–Vietoris.

*Makes the theorem clean to state or prove.* Rank \#8861. MSC 19C40 (Excision for K<sub>2</sub>), 19C09. arXiv math.KT, math.RA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For a two-sided ideal I of a ring R, the double ring is the fiber product D(R, I) = R ×<sub>R/I</sub> R = {(r, s) ∈ R × R : r − s ∈ I}. Milnor defines relative K₂(R, I) as the kernel of the first-projection map K₂(D(R, I)) → K₂(R).

**Problem.** Every ideal I ⊆ R produces a long exact sequence K₂(R, I) → K₂(R) → K₂(R/I) → K₁(R, I) → K₁(R) → K₁(R/I) → K₀(R, I) → K₀(R) → K₀(R/I), and every Milnor square with both maps surjective yields a Mayer–Vietoris sequence through K₂.

**How the definition helps.** Doubling R along R/I splits the surjection D(R, I) → R, avoiding the failure of naive excision K₂(R, I) ≠ K₂(ℤ⋉I, I) while remaining purely elementary (our own). The hard work is constructing the boundary map K₂(R/I) → K₁(R, I) via lifting Steinberg generators.

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “The lower K-groups were discovered first, in the sense that adequate descriptions of these groups in terms of other algebraic structures were found.”

**Sources:**

- J. Milnor, Introduction to Algebraic K-Theory (1971)

### Symbol algebras identify K₂(F)/ℓ with ℓ-torsion Brauer classes

**Remember:** Sending {a, b} to the cyclic algebra xˡ = a, yˡ = b, yx = ζxy proves symbol algebras generate ℓ-torsion in Br(F).

*Makes the theorem clean to state or prove.* Rank \#9696. MSC 19C30 (K<sub>2</sub> and the Brauer group), 19F15. arXiv math.NT, math.KT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let ℓ be a prime invertible in F, with a primitive ℓth root of unity ζ in F. The symbol algebra of a, b ∈ F× is generated by x, y with x<sup>ℓ</sup> = a, y<sup>ℓ</sup> = b and yx = ζxy. It is the image of the Milnor symbol {a, b} in the Brauer group (our own explanation).

**Problem.** Every Brauer class killed by ℓ has a representative that is a tensor product of symbol algebras.

**How the definition helps.** The Merkurjev–Suslin theorem says that the map from degree-two Milnor K-theory mod ℓ to the ℓ-torsion of the Brauer group is an isomorphism. Every Milnor class is a sum of symbols, and a sum of Brauer classes is a tensor product of algebras.

**Wikipedia:** [Norm residue isomorphism theorem](https://en.wikipedia.org/wiki/Norm_residue_isomorphism_theorem). It says: “the case n = 2 is the Merkurjev–Suslin theorem.”

**Sources:**

- [Alexander Merkurjev and Andrei Suslin, K-cohomology of Severi–Brauer varieties and the norm residue homomorphism (1983 English translation)](https://doi.org/10.1070/IM1983v021n02ABEH001793)

### Tor-vanishing I ⊗ I characterizes excision for relative K₂(R, I)

**Remember:** Excision K₂(R, I) ≅ K₂(ℤ⋉I, I) holds precisely when I/I²-type Tor₁ obstructions vanish (Keune, Suslin–Wodzicki).

*Rules out counterexamples.* Rank \#10477. MSC 19C40 (Excision for K<sub>2</sub>), 19D35. arXiv math.KT, math.RA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A non-unital ring I satisfies excision for K₂ if for every unital ring R containing I as a two-sided ideal, the natural map K₂(ℤ ⋉ I, I) → K₂(R, I) is an isomorphism. For ideals I with I² = I, the excision defect is controlled by Tor<sub>1</sub><sup>ℤ⋉I</sup>(ℤ, ℤ).

**Problem.** Swan showed excision fails for K₂ in general, Keune identified the exact excision defect in terms of I/I² ⊗<sub>R/I</sub> I/I², and Suslin–Wodzicki proved Tor-unitality (H-unitality) is the exact criterion for excision in all degrees.

**How the definition helps.** Isolating the non-unital ring I inside its unitization ℤ ⋉ I separates intrinsic invariants of I from how R acts on I/I², pinning down the exact homological obstruction to excision (our own). The hard work is computing relative Steinberg-group relations via the bar complex.

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “Algebraic K-theory is a subject area in mathematics with connections to geometry, topology, ring theory, and number theory. Geometric, algebraic, and arithmetic objects are assigned objects called K-groups.”

**Sources:**

- A. Suslin and M. Wodzicki, Excision in algebraic K-theory, Ann. of Math. 136 (1992)

### Unstable Steinberg groups St<sub>r</sub>(R) establish K₂-stability past sr(R) + 2

**Remember:** Defining K<sub>2,r</sub>(R) = ker(St<sub>r</sub>(R) → E<sub>r</sub>(R)) lets van der Kallen prove K<sub>2,r</sub>(R) ≅ K₂(R) once r ≥ sr(R) + 2.

*Makes the theorem clean to state or prove.* Rank \#11590. MSC 19C20 (Symbols, presentations and stability of K<sub>2</sub>), 19B10. arXiv math.KT, math.GR. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For r ≥ 3, the unstable Steinberg group St<sub>r</sub>(R) is presented by generators x<sub>ij</sub>(a) (1 ≤ i ≠ j ≤ r) with the Steinberg commutator relations, and K<sub>2,r</sub>(R) is the kernel of St<sub>r</sub>(R) → E<sub>r</sub>(R).

**Problem.** Van der Kallen's stability theorem proves that K<sub>2,r</sub>(R) → K₂(R) is surjective for r ≥ sr(R) + 1 and an isomorphism for r ≥ sr(R) + 2, so finite-size matrices capture all of K₂.

**How the definition helps.** Restricting indices to 1 ≤ i ≠ j ≤ r gives a direct system whose colimit is K₂(R), allowing induction on rank via Bass stable range (our own). The hard work is proving centrality and surjectivity of unstable Dennis–Stein symbols in low rank.

**Wikipedia:** [Steinberg group (K-theory)](https://en.wikipedia.org/wiki/Steinberg_group_%28K-theory%29). It says: “The unstable Steinberg group of order r over A, denoted by Str(A), is defined by the generators xij(λ), where 1≤i≠j≤r and λ∈A, these generators being subject to the Steinberg relations. The stable Steinberg group, denoted by St(A), is the direct limit of the system Str(A)→”

**Sources:**

- W. van der Kallen, Homology stability for linear groups, Invent. Math. 60 (1980)

### Waldhausen categories extend K-theory via the S•-construction

**Remember:** Axiomatizing cofibrations and weak equivalences lets filtered diagrams define K-theory of homotopy categories.

*Makes the theorem clean to state or prove.* Rank \#3313. MSC 19D06 (Q- and plus-constructions), 19D10. arXiv math.KT, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A Waldhausen category is a pointed category equipped with classes of cofibrations and weak equivalences satisfying gluing and pushout axioms. Its K-theory spectrum is built from the simplicial category S•(𝒞) whose n-simplices are filtered sequences of n cofibrations with chosen quotients.

**Problem.** Waldhausen's S•-construction recovers Quillen K-theory on exact categories, defines K-theory of derived categories and spaces A(X), and satisfies the additivity and localization theorems.

**How the definition helps.** Replacing short exact sequences by cofibrations and isomorphisms by weak equivalences frees K-theory from abelian categories while preserving the exact-sequence splitting needed for additivity (our own).

**Wikipedia:** [Waldhausen category](https://en.wikipedia.org/wiki/Waldhausen_category). It says: “a Waldhausen category is a category C equipped with some additional data, which makes it possible to construct the K-theory spectrum of C using a so-called S-construction.”

**Sources:**

- Friedhelm Waldhausen, Algebraic K-theory of spaces, Lecture Notes in Math. 1126 (1985) 318–419
- Charles A. Weibel, The K-book: An Introduction to Algebraic K-theory (2013)

### Waldhausen's Additivity Theorem splits exact functor sequences in K-theory

**Remember:** For any cofibration sequence of exact functors F' ↣ F ↠ F'', Waldhausen's S<sub>•</sub>-construction forces K(F) ≃ K(F') + K(F'').

*Makes the theorem clean to state or prove.* Rank \#3363. MSC 19D06 (Q- and plus-constructions), 19D10. arXiv math.KT, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** In a Waldhausen category 𝒞, the category E(𝒞) of cofibration sequences A ↣ B ↠ C carries exact projections s(A ↣ B ↠ C) = A and q(A ↣ B ↠ C) = C. Additivity asserts that (s, q): K(E(𝒞)) → K(𝒞) × K(𝒞) is a homotopy equivalence.

**Problem.** Waldhausen's Additivity Theorem implies that every cofibration sequence of exact functors F' ↣ F ↠ F'' induces K(F) ≃ K(F') + K(F''), from which localization, resolution, fibration, and devissage theorems follow.

**How the definition helps.** The simplicial S<sub>•</sub>-construction encodes all iterated cofibration filtrations at once, turning splitting of E(𝒞) into a direct simplicial homotopy (our own). The hard work is proving the simplicial contraction for the diagonal of S<sub>•E</sub>(𝒞) → S<sub>•</sub>𝒞 × S<sub>•</sub>𝒞.

**Wikipedia:** [K-theory of a category](https://en.wikipedia.org/wiki/K-theory_of_a_category). It says: “In algebra, the S-construction is a construction in algebraic K-theory that produces a model that can be used to define higher K-groups. It is due to Friedhelm Waldhausen and concerns a category with cofibrations and weak equivalences; such a category is called a Waldhausen category and generalizes Quillen's exact category.”

**Sources:**

- F. Waldhausen, Algebraic K-theory of spaces, Lecture Notes in Math. 1126 (1985)

### Group-completing a symmetric monoidal category via S⁻¹S builds K(𝒞)

**Remember:** Forming the localization category S⁻¹S turns direct sum into group completion and proves Quillen's '+ = Q' theorem.

*True by definition.* Rank \#4040. MSC 19D23 (Symmetric monoidal categories), 19D06. arXiv math.KT, math.AT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Given a symmetric monoidal category (S, ⊕) where translations are faithful, Quillen's category S⁻¹S has pairs of objects (X, Y) representing formal differences X − Y, with morphisms built by stabilizing with a third object Z. Its classifying space B(S⁻¹S) is the group completion of BS.

**Problem.** For finitely generated projective R-modules under direct sum, B(S⁻¹S) is homotopy equivalent to K₀(R) × BGL(R)⁺ and to ΩBQ(Proj(R)), providing the bridge for Quillen's '+ = Q' theorem.

**How the definition helps.** Categorifying the Grothendieck group of differences directly on morphisms turns a monoidal sum into an H-space with inverses without leaving category theory (our own). The hard work is Quillen's Theorem B / group-completion homology calculation showing H\_\*(B(S⁻¹S)) ≅ H\_\*(BS)\[π₀(S)⁻¹\].

**Wikipedia:** [Symmetric monoidal category](https://en.wikipedia.org/wiki/Symmetric_monoidal_category). It says: “In category theory, a branch of mathematics, a symmetric monoidal category is a monoidal category (i.e. a category in which a "tensor product" ⊗ is defined) such that the tensor product is symmetric (i.e. A⊗B is, in a certain strict sense, naturally isomorphic to B⊗A for all objects A and B of the category).”

**Sources:**

- D. Grayson, Higher algebraic K-theory II (after Daniel Quillen), Lecture Notes in Math. 551 (1976)

### Segal's special Γ-spaces deloop symmetric monoidal categories into spectra

**Remember:** Encoding direct sum as a functor from pointed finite sets Γᵒᵖ deloops K(𝒞) into a connective infinite loop spectrum.

*Makes the theorem clean to state or prove.* Rank \#4768. MSC 19D23 (Symmetric monoidal categories), 55P47. arXiv math.KT, math.AT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let Γᵒᵖ be the category of finite pointed sets n\_+ = {0, 1, …, n}. A Γ-space is a functor X: Γᵒᵖ → Top\_\* with X(0\_+) ≃ \*; it is special if the Segal maps X(n\_+) → X(1\_+)<sup>n</sup> are weak equivalences, encoding a homotopy-coherent commutative sum.

**Problem.** Segal's infinite loop space machine produces a connective spectrum from every special Γ-space (and hence every symmetric monoidal category), realizing algebraic K-theory as a spectrum whose Ω<sup>∞</sup> is group completion.

**How the definition helps.** Packaging all n-ary sums and their coherences into a functor on finite pointed sets lets iterated bar constructions B<sup>k</sup> X deloop the space automatically (our own). The hard work is proving that B X is a delooping of the group completion of X(1\_+).

**Wikipedia:** [Loop space](https://en.wikipedia.org/wiki/Loop_space). It says: “The iterated loop spaces of X are formed by applying Ω a number of times. The loop space construction is right adjoint to the reduced suspension. This adjunction accounts for much of the importance of loop spaces in stable homotopy theory.”

**Sources:**

- G. Segal, Categories and cohomology theories, Topology 13 (1974)

### Finite coefficients make K-theory rigid across algebraically closed fields

**Remember:** Modding out an invertible integer n kills transcendental variation, so mod-n K-theory is invariant under field extension.

*Rules out counterexamples.* Rank \#7197. MSC 19D50 (Computations of higher K-theory of rings), 19E08. arXiv math.KT, math.AG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let G(X) be the K-theory spectrum of coherent sheaves on a variety X, and let n ≥ 2. The mod-n K-groups of coherent sheaves on X are the homotopy groups of G(X)/n, the cofiber of multiplication by n on G(X).

**Problem.** Let E/F be an extension of algebraically closed fields, X a variety over F, and n ≥ 2 invertible in F. Base change to E induces isomorphisms on all mod-n K-groups of coherent sheaves on X.

**How the definition helps.** Mod-n K-groups see only classes modulo n and n-torsion, so the divisible unit group of an algebraically closed field contributes only its roots of unity (our own). For ℚ̄ ⊂ ℂ, integral K₁ changes, since the unit groups have different cardinalities (our own). Modulo n it does not, since every unit has an nth root and neither K₀ has n-torsion (our own). Suslin rigidity gives the comparison for varieties in every degree.

**Wikipedia:** [Rigidity (K-theory)](https://en.wikipedia.org/wiki/Rigidity_%28K-theory%29). It says: “Suslin rigidity, named after Andrei Suslin, refers to the invariance of mod-n algebraic K-theory under the base change between two algebraically closed fields”

**Sources:**

- [A. Suslin, On the K-theory of algebraically closed fields, Inventiones Mathematicae 73 (1983) 241–245](https://doi.org/10.1007/BF01394024)

### Cyclotomic sphere maps define TC so it preserves fiber sequences

**Remember:** Defining topological cyclic homology as cyclotomic maps from the sphere makes TC preserve limits and fiber sequences.

*True by definition.* Rank \#7936. MSC 19D55 (K-theory and homology; cyclic homology and cohomology). arXiv math.KT, math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A cyclotomic spectrum has a circle action and compatible maps to the Tate constructions for the prime-order rotation groups Cₚ. Topological cyclic homology is the spectrum of cyclotomic maps from the sphere, so it is maps out of a fixed object (our own).

**Problem.** Topological cyclic homology carries fiber sequences of cyclotomic spectra to fiber sequences of spectra.

**How the definition helps.** Maps out of a fixed object preserve limits in the target, and fibers are limits (our own). Nikolaus and Scholze identify this TC with the older fixed-point construction for bounded-below spectra (our own).

**nLab:** [cyclotomic spectrum](https://ncatlab.org/nlab/show/cyclotomic+spectrum). It says: “where the circle action on the Tate spectrum comes from the canonical identification S¹/Cₚ ≃ S¹.”

**Sources:**

- [Thomas Nikolaus and Peter Scholze, On topological cyclic homology](https://people.mpim-bonn.mpg.de/scholze/CyclotomicSpectra.pdf)

### Connes' operator B becomes the de Rham differential on smooth algebras

**Remember:** Under HKR, Connes' mixed-complex operator B maps directly to exterior d, computing smooth cyclic homology from de Rham.

*Makes the theorem clean to state or prove.* Rank \#7996. MSC 19D55 (K-theory and homology; cyclic homology and cohomology), 14F40, 16E40. arXiv math.KT, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A mixed complex has a boundary b of degree −1 and an operator B of degree +1, with b² = B² = bB + Bb = 0. Hochschild chains with Connes' operator B form one, and cyclic homology HC and periodic cyclic homology HP are computed from it. For a commutative algebra in characteristic 0, the forms map sends a chain a₀ ⊗ ⋯ ⊗ aₙ to the form a₀da₁⋯daₙ/n!.

**Problem.** Let A be a smooth commutative algebra over a field of characteristic 0, with algebraic de Rham cohomology groups Hⁱ. Then HCₙ(A) ≅ Ωⁿ/dΩⁿ⁻¹ ⊕ Hⁿ⁻² ⊕ Hⁿ⁻⁴ ⊕ ⋯, and HPᵢ(A) is the product of the groups Hⁱ⁺²ᵐ.

**How the definition helps.** The forms map turns the Hochschild boundary b into 0 and Connes' B into the de Rham differential d (our own summary). For smooth A, the Hochschild–Kostant–Rosenberg theorem makes it an isomorphism on b-homology, hence on HC and HP. With b = 0, the cyclic bicomplex of forms has columns joined only by d, which gives the stated groups.

**Wikipedia:** [Cyclic homology](https://en.wikipedia.org/wiki/Cyclic_homology). It says: “In particular, if the variety V=Spec A is smooth, cyclic cohomology of A are expressed in terms of the de Rham cohomology of V as follows”

**Sources:**

- [J.-L. Loday, D. Quillen, Cyclic homology and the Lie algebra homology of matrices, Comment. Math. Helv. 59 (1984) 565–591](https://doi.org/10.1007/bf02566367)

### Periodic cyclic homology satisfies excision for every algebra ideal

**Remember:** Inverting the periodicity variable u kills excision defects, so HP(I) ≅ HP(A, I) holds for every ideal in char 0.

*Rules out counterexamples. Confidence: medium.* Rank \#8909. MSC 19D55 (K-theory and homology; cyclic homology and cohomology), 16E40. arXiv math.KT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Periodic cyclic homology HP is the homology of Hochschild chains in Laurent series C((u)), with u of degree −2 and differential b + uB. For an ideal I of A, relative HP(A, I) is the fiber of A → A/I on these complexes. HP(I) is the fiber of the augmentation from the unitization of I to the ground field k on these complexes.

**Problem.** Over a field k of characteristic zero, periodic cyclic homology satisfies excision: HP(I) ≅ HP(A, I) for every ideal I of every algebra A (Cuntz–Quillen). For upper triangular 2×2 matrices A and I = k·e₁₂, ordinary HC₀(I) = k but HC₀(A,I) = 0.

**How the definition helps.** With HP(I) defined through the unitization, excision is the statement HP(I) ≅ HP(A, I), which Cuntz and Quillen prove through quasi-free algebras (our own summary). For upper triangular A and I = k·e₁₂, I² = 0 gives HC₀(I) = I/\[I, I\] = I (our own computation). But e₁₁e₁₂ − e₁₂e₁₁ = e₁₂, so I is a boundary in the relative complex and HC₀(A, I) = 0 (our own computation).

**Wikipedia:** [Joachim Cuntz](https://en.wikipedia.org/wiki/Joachim_Cuntz). It says: “In collaboration with Daniel Quillen, he developed a new approach to cyclic cohomology and proved the excision property of periodic cyclic theory.”

**Sources:**

- [J. Cuntz, D. Quillen, Excision in bivariant periodic cyclic cohomology, Invent. Math. 127 (1997) 67–98](https://doi.org/10.1007/s002220050115)

### Topological Hochschild homology replaces ℤ by the sphere spectrum

**Remember:** Smashing over the sphere spectrum 𝕊 turns HH\*(𝔽<sub>p</sub>)'s divided powers into the polynomial ring THH\*(𝔽<sub>p</sub>) = 𝔽<sub>p</sub>\[u\].

*Rules out counterexamples.* Rank \#11190. MSC 19D55 (K-theory and homology; cyclic homology and cohomology), 55P43. arXiv math.KT, math.AT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Topological Hochschild homology THH(R) of a ring or ring spectrum R is the geometric realization of the cyclic bar construction with tensor products over ℤ replaced by smash products over the sphere spectrum 𝕊.

**Problem.** While ordinary Hochschild homology HH\*(𝔽<sub>p</sub>/ℤ) is a divided power algebra where uᵖ = 0, Bökstedt's theorem gives THH\*(𝔽<sub>p</sub>) ≅ 𝔽<sub>p</sub>\[u\] as a polynomial ring on a degree-2 generator.

**How the definition helps.** Working over the deeper base 𝕊 instead of ℤ eliminates the characteristic-p divided-power pathology of Hℤ ∧ Hℤ and equips THH with the cyclotomic Frobenius needed to build TC (our own).

**Wikipedia:** [Topological Hochschild homology](https://en.wikipedia.org/wiki/Topological_Hochschild_homology). It says: “In contrast, the Topological Hochschild Homology ring has the isomorphism THH\*(𝔽p) = 𝔽p\[u\] giving a less pathological theory.”

**Sources:**

- Marcel Bökstedt, Topological Hochschild homology (1985 preprint)
- Thomas Nikolaus and Peter Scholze, On topological cyclic homology, Acta Math. 221 (2018) 203–409

### Nonconnective K-theory gives Bass–Heller–Swan without idempotent closure

**Remember:** Delooping K-theory into negative degrees restores the Laurent splitting even on categories lacking idempotent splittings.

*Makes the theorem clean to state or prove.* Rank \#11877. MSC 19D35 (Negative K-theory, NK and Nil), 18F25. arXiv math.KT, math.AT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The nonconnective K-theory K∞(𝒜) of an additive category 𝒜 is a spectrum whose homotopy groups are the K-groups of 𝒜 in all degrees, negative ones included. Bass's delooping construction builds it, and in degrees at least 1 it agrees with ordinary K-theory (our own).

**Problem.** Let Φ be an automorphism of an additive category 𝒜, and let 𝒜\_Φ\[t,t⁻¹\] be its twisted Laurent category. Then K∞(𝒜\_Φ\[t,t⁻¹\]) splits as a mapping torus term for the action of Φ on K∞(𝒜), plus two Nil-terms, with no idempotent completeness needed.

**How the definition helps.** The inclusion of 𝒜 into its idempotent completion is full and cofinal, and K∞ turns such an inclusion into an equivalence. So K∞ cannot see idempotent completion, and idempotent completeness is not needed (our own interpretation). The nonconnective twisted Bass–Heller–Swan theorem supplies the mapping torus term and both Nil-terms.

**Paper or page:** [Vanishing of Nil-terms and negative K-theory for additive categories](https://arxiv.org/abs/2002.03412), [Vanishing of Nil-terms and negative K-theory for additive categories](https://arxiv.org/abs/2002.03412), [Vanishing of Nil-terms and negative K-theory for additive categories](https://arxiv.org/abs/2002.03412). It says: “Let I : 𝒜 → 𝒜′ be the inclusion of a full cofinal additive subcategory. … The induced map K∞(I) : K∞(𝒜) → K∞(𝒜′) is a weak homotopy equivalence.”

**Sources:**

- [Arthur Bartels, Wolfgang Lueck, Vanishing of Nil-terms and negative K-theory for additive categories, Proc. Roy. Soc. Edinburgh Sect. A 154 (2024) 1945–2023, arXiv:2002.03412](https://doi.org/10.1017/prm.2024.103)

### The cyclotomic trace fiber Kⁱⁿᵛ is rigid for every Henselian pair

**Remember:** Taking Kⁱⁿᵛ = fib(K → TC) removes TC's nilpotent sensitivity so mod-n Kⁱⁿᵛ is rigid for every Henselian pair.

*Rules out counterexamples.* Rank \#12388. MSC 19D55 (K-theory and homology; cyclic homology and cohomology), 19D50. arXiv math.KT, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a commutative ring A, Kⁱⁿᵛ(A) is the homotopy fiber of the cyclotomic trace K(A) → TC(A), the part of K-theory that TC does not see. With coefficients, Kⁱⁿᵛ(A; ℤ/n) is the cofiber of multiplication by n on it. A henselian pair (A, I) is a ring A with an ideal I in its Jacobson radical along which simple roots of monic polynomials lift.

**Problem.** For every henselian pair (A, I) and every n ≥ 1, the map Kⁱⁿᵛ(A; ℤ/n) → Kⁱⁿᵛ(A/I; ℤ/n) is an equivalence. No condition that n be invertible in A is needed.

**How the definition helps.** The trace fiber leaves out the part of K-theory that TC carries, which is the part that changes under henselian reduction (our own summary). Clausen, Mathew and Morrow prove that the fiber is then rigid for every n. For odd p, K₁(ℤₚ; ℤ/p) ≅ ℤ/p but K₁(𝔽ₚ; ℤ/p) = 0, so K-theory itself is not rigid (our own example).

**Wikipedia:** [Rigidity (K-theory)](https://en.wikipedia.org/wiki/Rigidity_%28K-theory%29). It says: “If n is not invertible in A, the result as above still holds, provided that K-theory is replaced by the fiber of the cyclotomic trace map between K-theory and topological cyclic homology.”

**Sources:**

- [D. Clausen, A. Mathew and M. Morrow, K-theory and topological cyclic homology of henselian pairs, Journal of the American Mathematical Society 34 (2021) 411–473](https://doi.org/10.1090/jams/961)

### Milnor–Witt K-theory unites Milnor K-theory and the Witt ring

**Remember:** Adjoining a degree −1 element η unites K\_\*<sup>M</sup>(F) (at η = 0) and W(F) (inverting η) in one ring computing motivic π₀.

*True by definition. Confidence: medium.* Rank \#12980. MSC 19D45 (Higher symbols, Milnor K-theory), 11E81, 14F42. arXiv math.KT, math.AG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The Milnor–Witt K-ring K\_\*<sup>MW</sup>(F) of a field F is generated by degree-1 symbols \[a\] for a ∈ F× and a degree-(−1) element η, modulo \[a\]\[1 − a\] = 0, \[ab\] = \[a\] + \[b\] + η\[a\]\[b\], η\[a\] = \[a\]η, and η(2 + η\[−1\]) = 0.

**Problem.** Setting η = 0 recovers Milnor K-theory K\_\*<sup>M</sup>(F), while inverting η yields the Witt ring W(F) in every degree; in degree 0, K₀<sup>MW</sup>(F) ≅ GW(F) computes π₀,₀ of the motivic sphere spectrum.

**How the definition helps.** The twisted multiplicativity relation \[ab\] = \[a\] + \[b\] + η\[a\]\[b\] becomes ordinary Milnor bilinearity when η = 0, while putting ⟨a⟩ = 1 + η\[a\] satisfies the Witt presentation of quadratic forms once η is inverted (our own). Morel proved this single ring computes the motivic Brouwer degree.

**Paper or page:** [Milnor-Witt K-groups of local rings](https://arxiv.org/abs/1501.07631). It says: “the nth Milnor-Witt K-group of a local ring R which contains an infinite field of characteristic not 2 is the pull-back of the nth power of the fundamental ideal in the Witt ring of R and the nth Milnor K-group of R over the nth Milnor K-group of R modulo 2. This generalizes the work of Morel-Hopkins on Milnor-Witt K-groups of fields.”

**Sources:**

- [F. Morel, Sur les puissances de l'idéal fondamental de l'anneau de Witt, Comment. Math. Helv. 79 (2004) 689–703](https://doi.org/10.1007/s00014-004-0815-z)
- [F. Morel, 𝔸¹-Algebraic Topology over a Field, Lecture Notes in Mathematics 2052, Springer, 2012](https://doi.org/10.1007/978-3-642-29514-0)
- [S. Gille, S. Scully and C. Zhong, Milnor–Witt K-groups of local rings, Adv. Math. 286 (2016) 729–753](https://doi.org/10.1016/j.aim.2015.09.014)

### Polynomial simplices enforce homotopy invariance in KH(R)

**Remember:** Realizing n ↦ Kᴮ(R\[Δⁿ\]) defines homotopy K-theory KH(R), forcing 𝔸¹-invariance and excision for singular rings.

*True by definition.* Rank \#13199. MSC 19D25 (Karoubi-Villamayor-Gersten K-theory), 19D99. arXiv math.KT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The homotopy K-theory KH(R) of a ring R is the geometric realization of a simplicial spectrum. Its d-simplices are the nonconnective K-theory of R\[t₀,…,t<sub>d</sub>\]/(t₀+⋯+t<sub>d</sub>−1), the ring of polynomial functions on the algebraic d-simplex.

**Problem.** Adjoining a polynomial variable induces an equivalence KH(R) → KH(R\[t\]). For a regular commutative Noetherian ring R, ordinary K-theory already agrees with KH.

**How the definition helps.** Realization over the polynomial simplices turns every polynomial homotopy into an actual homotopy (our own explanation). The substitution t ↦ st is a polynomial homotopy from evaluation at zero followed by inclusion to the identity of R\[t\] (our own explanation). So evaluation and inclusion are inverse equivalences on KH. For regular commutative Noetherian R, Quillen’s polynomial invariance and vanishing of negative K-groups identify K(R) with KH(R).

**nLab:** [algebraic K-theory spectrum](https://ncatlab.org/nlab/show/algebraic+K-theory+spectrum). It says: “it represents Weibel's homotopy invariant version of algebraic K-theory”

**Sources:**

- [Charles Weibel, Homotopy algebraic K-theory (1989)](https://doi.org/10.1090/conm/083/991991)

### Assembly on Waldhausen's A(X) splits off the Whitehead spectrum

**Remember:** Taking the cofiber of the assembly map X₊ ∧ A(∗) → A(X) recovers the geometric Whitehead spectrum of h-cobordisms.

*True by definition.* Rank \#13321. MSC 19D10 (Algebraic K-theory of spaces). arXiv math.KT, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Assembly is a map to A(X) from the generalized homology of X with coefficients in A(∗), the A-theory of a point. The piecewise linear Whitehead spectrum is its cofiber, so it divides A(X) by what comes from the point and the paths and loops of X.

**Problem.** Let X be connected with fundamental group G. The first homotopy group of this cofiber is the classical Whitehead group, K₁(ℤ\[G\]) modulo the classes of the units ±g.

**How the definition helps.** Assembly is split injective on π₀, split by augmentation, so π₁ of the cofiber is the cokernel of assembly on π₁. Linearization identifies π₁A(X) with K₁(ℤ\[G\]) (our own). There the image of assembly is generated by \[−1\] from the sign and \[g\] from the loops in X, which gives the quotient (our own explanation).

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “The Whitehead group was later discovered to be a quotient of K₁(ℤπ)”

**Sources:**

- [Jacob Lurie, The Algebraic K-Theory of Spaces, Lecture 21 (2014)](https://people.math.harvard.edu/~lurie/281notes/Lecture21-ATheory.pdf)
- [Friedhelm Waldhausen, Algebraic K-theory of spaces (1985)](https://doi.org/10.1007/BFb0074449)

### Motivic cohomology builds the Atiyah–Hirzebruch spectral sequence for K(X)

**Remember:** Weight-graded motivic cohomology H<sup>p−q</sup>(X, ℤ(−q)) forms the E₂-page converging directly to algebraic K<sub>−p−q</sub>(X).

*Makes the theorem clean to state or prove.* Rank \#3434. MSC 19E15 (Algebraic cycles and motivic cohomology (K-theoretic aspects)), 14F42, 19E20. arXiv math.KT, math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Motivic cohomology assigns bigraded abelian groups H<sup>p,q</sup>(X, ℤ) = H<sup>p</sup>(X, ℤ(q)) to smooth varieties X, extending Chow groups via CH<sup>q</sup>(X) = H<sup>2q,q</sup>(X, ℤ) and Milnor K-theory via K<sub>n</sub><sup>M</sup>(F) = H<sup>n,n</sup>(Spec F, ℤ).

**Problem.** The Friedlander–Suslin / Levine motivic spectral sequence has E<sub>2</sub><sup>p,q</sup> = H<sup>p−q</sup>(X, ℤ(−q)) ⇒ K<sub>−p−q</sub>(X), degenerating rationally and yielding Voevodsky's proof of the Quillen–Lichtenbaum conjecture.

**How the definition helps.** Organizing algebraic cycles by both degree and weight constructs the exact algebraic analogue of singular cohomology needed to filter K-theory by slices (our own). The hard work is constructing the slice filtration of KGL and identifying its layers with motivic Eilenberg–MacLane spectra.

**Wikipedia:** [Motivic cohomology](https://en.wikipedia.org/wiki/Motivic_cohomology). It says: “In algebraic geometry, motivic cohomology is an invariant of algebraic varieties and of more general schemes. It is a type of cohomology related to motives and includes the Chow ring of algebraic cycles as a special case.”

**Sources:**

- E. M. Friedlander and A. Suslin, The spectral sequence relating algebraic K-theory to motivic cohomology, Ann. Sci. ÉNS 35 (2002)

### Perfect complexes let Thomason–Trobaugh K-theory glue along covers

**Remember:** Replacing vector bundles by perfect complexes up to quasi-isomorphism gives algebraic K-theory Mayer–Vietoris descent.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4832. MSC 19E08 (K-theory of schemes), 18F25. arXiv math.KT, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A perfect complex on a scheme is locally quasi-isomorphic to a bounded complex of finite-rank vector bundles, so perfectness is local (our own). Thomason–Trobaugh nonconnective K-theory is the K-theory of perfect complexes, with quasi-isomorphisms as weak equivalences.

**Problem.** On a quasi-compact quasi-separated scheme, nonconnective K-theory of perfect complexes satisfies localization for quasi-compact open immersions and Mayer–Vietoris for quasi-compact open covers.

**How the definition helps.** Perfectness is local, so it makes sense even on schemes with few global vector bundles (our own explanation). The Thomason–Trobaugh localization and descent theorems then give the sequences, with the localization fiber given by perfect complexes supported on the complement.

**nLab:** [algebraic K-theory](https://ncatlab.org/nlab/show/algebraic+K-theory), [Waldhausen S-construction](https://ncatlab.org/nlab/show/Waldhausen+S-construction). It says: “Thomason-Trobaugh K-theory coincides with Quillen K-theory for schemes that admit an ample family of line bundles, but has the advantage of better global descent properties.”

**Sources:**

- [R. W. Thomason, Thomas Trobaugh, Higher algebraic K-theory of schemes and of derived categories, The Grothendieck Festschrift vol. III, Progress in Math. 88 (1990) 247–435](https://doi.org/10.1007/978-0-8176-4576-2_10)

### Higher Chow groups split rational algebraic K-theory into weight pieces

**Remember:** Bloch's cubical/simplicial cycle complex grades algebraic cycles so Kₙ(X) ⊗ ℚ splits directly into ∑ CHᵖ(X, n) ⊗ ℚ.

*Makes the theorem clean to state or prove.* Rank \#4899. MSC 19E20 (Relations of K-theory with cohomology theories), 19E15, 14C25. arXiv math.KT, math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Bloch's cycle complex has, in degree r, the free abelian group on integral codimension-p subvarieties of X × Δʳ that meet every face properly. Its differential is the alternating sum of restrictions to faces, and its nth homology is the higher Chow group CHᵖ(X, n).

**Problem.** For X smooth and quasi-projective over a field, Kₙ(X) ⊗ ℚ ≅ ⊕ₚ CHᵖ(X, n) ⊗ ℚ. The summand of weight p is the p-th graded piece of the γ-filtration on Kₙ(X) ⊗ ℚ.

**How the definition helps.** Higher Chow groups define each weight piece of rational K-theory directly by cycles, where before they were only eigenspaces of Adams operations (our own). Bloch proved the comparison through a localization sequence for his groups, which rests on his moving lemma (our own summary). The later motivic spectral sequence to K-theory degenerates after tensoring with ℚ, as quoted.

**nLab:** [motivic cohomology](https://ncatlab.org/nlab/show/motivic+cohomology). It says: “With rational coefficients, the motivic cohomology groups of X are the associated graded of the γ-filtration on the rational algebraic K-theory groups of X (at least if X is regular).”

**Wikipedia:** [Motivic cohomology](https://en.wikipedia.org/wiki/Motivic_cohomology), [Milnor K-theory](https://en.wikipedia.org/wiki/Milnor_K-theory). It says: “As in topology, the spectral sequence degenerates after tensoring with the rationals.”

**Sources:**

- [S. Bloch, Algebraic cycles and higher K-theory, Advances in Mathematics 61 (1986) 267–304](https://doi.org/10.1016/0001-8708(86)90081-2)

### The Gersten complex proves Bloch's formula Hᑫ(X, 𝒦ᑫ) ≅ CHᑫ(X)

**Remember:** Resolving the K-theory sheaf 𝒦ᑫ by residue-field K-groups along codimension ends with the divisor map defining CHᑫ(X).

*Makes the theorem clean to state or prove.* Rank \#8058. MSC 19E15 (Algebraic cycles and motivic cohomology (K-theoretic aspects)), 19E20. arXiv math.KT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Let X be a smooth variety over a field, and let 𝒦<sub>q</sub> be the Zariski sheaf of K-groups in degree q. Its Gersten complex has in degree c the sum of K\_(q−c)(k(x)) over the points x of codimension c, where k(x) is the residue field. It ends with the divisor map from the groups k(x)× at codimension-(q−1) points to one copy of ℤ per codimension-q point.

**Problem.** For q ≥ 0, the cohomology group H<sup>q</sup>(X, 𝒦<sub>q</sub>) is the Chow group CH<sup>q</sup>(X) of codimension-q cycles modulo rational equivalence.

**How the definition helps.** Quillen proved that the Gersten complex resolves 𝒦<sub>q</sub>, so it computes H<sup>q</sup>(X, 𝒦<sub>q</sub>). The complex stops in degree q, so its last cohomology is cycles of codimension q modulo divisors of functions on codimension-(q−1) subvarieties. That quotient is the Chow group (our own).

**Wikipedia:** [Bloch's formula](https://en.wikipedia.org/wiki/Bloch%27s_formula). It says: “The general case is due to Quillen.”

**Sources:**

- [Daniel Quillen, Higher algebraic K-theory I (1973)](https://doi.org/10.1007/BFb0067053)

### Imposing the multiplicative law on algebraic cobordism recovers K₀(X)

**Remember:** Specializing the Lazard ring of algebraic cobordism to x + y − βxy identifies Ω\*(X) ⊗ ℤ\[β, β⁻¹\] with K₀(X)\[β, β⁻¹\].

*True by definition. Confidence: medium.* Rank \#10535. MSC 19E08 (K-theory of schemes), 14F43, 14C40. arXiv math.AG, math.KT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let ℤ\[β, β⁻¹\], with β of degree −1, be an algebra over the Lazard ring L through the multiplicative law x + y − βxy. The theory K₀\[β, β⁻¹\] sends X to K₀(X)\[β, β⁻¹\], the Grothendieck group of vector bundles with β adjoined. Its first Chern class is c₁(L) = β⁻¹(1 − \[L<sup>∨</sup>\]), and its push-forward along a projective morphism is the alternating sum of higher direct images, times a power of β. This makes it an oriented theory whose law is multiplicative.

**Problem.** Let k have characteristic zero and X be smooth and quasi-projective over k. The canonical map Ω\*(X) ⊗ ℤ\[β, β⁻¹\] → K₀(X)\[β, β⁻¹\], with the tensor product over L, is an isomorphism (Levine and Morel). On a point, a smooth projective Y of dimension d goes to χ(Y, O<sub>Y</sub>)β<sup>d</sup>. So \[ℙⁿ\] goes to β<sup>n</sup>, and an elliptic curve goes to 0.

**How the definition helps.** The definition gives the map at once. K₀\[β, β⁻¹\] is an oriented theory with the multiplicative law, so the universal property of Ω\* gives a map. It sends L to ℤ\[β, β⁻¹\] through that law, so it factors through the tensor product (our own outline). On a point, \[Y\] goes to the push-forward of 1, which is the alternating sum of the cohomology groups of O<sub>Y</sub>. This is the Todd genus of Y, and χ(ℙⁿ, O) = 1 (our own). The work is the bijectivity. Levine and Morel prove it by showing that K₀\[β, β⁻¹\] is universal among oriented theories with the multiplicative law. This is the algebraic analogue of the Conner–Floyd theorem for complex cobordism.

**Wikipedia:** [Genus of a multiplicative sequence](https://en.wikipedia.org/wiki/Genus_of_a_multiplicative_sequence). It says: “The Todd genus has the particular property that it assigns the value 1 to all complex projective spaces”

**Sources:**

- [M. Levine and F. Morel, Algebraic Cobordism, Springer Monographs in Mathematics, Springer, 2007](https://doi.org/10.1007/3-540-36824-8)
- [P. E. Conner and E. E. Floyd, The Relation of Cobordism to K-Theories, Lecture Notes in Mathematics 28, Springer, 1966](https://doi.org/10.1007/BFb0071091)

### Dwyer–Friedlander étale K-theory matches topological K-theory over ℂ

**Remember:** Applying mod-ℓᵛ topological K-theory to the étale homotopy type forces descent and recovers KU over ℂ.

*True by definition. Confidence: medium.* Rank \#12994. MSC 19E20 (Relations of K-theory with cohomology theories), 14F35. arXiv math.KT, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Fix a prime ℓ invertible on X and v ≥ 1. Dwyer–Friedlander étale K-theory with ℤ/ℓᵛ coefficients applies topological K-theory mod ℓᵛ to the étale homotopy type of X.

**Problem.** For a complex variety X, étale K-theory of X with ℤ/ℓᵛ coefficients is isomorphic to topological K-theory with ℤ/ℓᵛ coefficients of the space X(ℂ).

**How the definition helps.** Étale K-theory is topological K-theory mod ℓᵛ of the étale homotopy type, and this K-theory sees a space only through its ℓ-completion (our own). For a complex variety, the Artin–Mazur comparison identifies the ℓ-completed étale homotopy type with the ℓ-completed homotopy type of X(ℂ) (our own explanation).

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “For varieties defined over the complex numbers, étale K-theory is isomorphic to topological K-theory.”

**Sources:**

- [W. G. Dwyer and E. M. Friedlander, Algebraic and étale K-theory, Transactions of the American Mathematical Society 292 (1985) 247–280](https://doi.org/10.1090/S0002-9947-1985-0805962-2)

### The norm-residue symbol identifies Kₙᴹ(F)/ℓ with Galois cohomology

**Remember:** Cupping Kummer classes into Hⁿ(F, μₗ⊗ⁿ) turns Milnor K-theory mod ℓ into Galois cohomology (Voevodsky–Rost).

*Rules out counterexamples.* Rank \#2718. MSC 19F27 (Étale cohomology, higher regulators, zeta and L-functions (K-theoretic aspects)). arXiv math.NT, math.KT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For a field F and a prime ℓ invertible in F, the Kummer class of a ∈ F× is σ ↦ σ(α)/α, where α<sup>ℓ</sup> = a. Its values are ℓth roots of unity, so it lives in cohomology with coefficients μℓ carrying their Galois action. The norm-residue map sends {a₁,…,aₙ} to the cup product of their Kummer classes in Hⁿ(F, μℓ⊗ⁿ), and sends 1 to 1 when n = 0.

**Problem.** For each n ≥ 0, the norm-residue map identifies degree n Milnor K-theory of F modulo ℓ with the Galois cohomology group Hⁿ(F, μℓ⊗ⁿ).

**How the definition helps.** Kummer classes take values in roots of unity, so only the twisted coefficients match Milnor K-theory. In our own example F = 𝔽₂ and ℓ = 3, Milnor K₁ modulo 3 is zero, but H¹(F, ℤ/3) = ℤ/3, so constant coefficients fail. Kummer theory proves degree one, and the norm-residue theorem proves the higher degrees.

**nLab:** [Milnor K-theory](https://ncatlab.org/nlab/show/Milnor+K-theory). It says: “the sheaf of lth roots of unity to the n (i.e. tensored with itself n times).”

**Paper or page:** [Brauer p-dimension of henselian discretely valued fields over characteristic p &gt; 0](https://arxiv.org/abs/2410.02938v1). It says: “Hⁿ(K,(ℤ/p)(n)) ≅ Kᴹₙ(K)/p”

**Sources:**

- [Vladimir Voevodsky, On motivic cohomology with ℤ/ℓ-coefficients (2011)](https://doi.org/10.4007/annals.2011.174.1.11)

### Étale comparison translates K-theory of number rings into Galois cohomology

**Remember:** Comparing finite-coefficient K-theory to étale cohomology turns K<sub>n</sub>(𝒪<sub>F</sub>) orders into Galois cohomology and zeta values.

*Makes the theorem clean to state or prove.* Rank \#4962. MSC 19F27 (Étale cohomology, higher regulators, zeta and L-functions (K-theoretic aspects)), 11R70. arXiv math.KT, math.NT. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For a prime ℓ invertible on a scheme X (such as Spec 𝒪<sub>F</sub>\[1/ℓ\]), the Quillen–Lichtenbaum comparison maps algebraic K-theory with ℤ/ℓ<sup>ν</sup> coefficients to étale K-theory, computed via a spectral sequence from H<sup>p</sup><sub>ét</sub>(X, μ<sub>ℓ<sup>ν</sup></sub><sup>⊗q</sup>).

**Problem.** Following Voevodsky–Rost's proof of the Bloch–Kato conjecture, the Quillen–Lichtenbaum conjecture holds for all primes, identifying K<sub>n</sub>(𝒪<sub>F</sub>; ℤ/ℓ<sup>ν</sup>) with étale K-theory in degrees n ≥ 1 (or n ≥ 2 at ℓ = 2) and computing K-group orders from Dedekind zeta values.

**How the definition helps.** Replacing algebraic K-theory by its étale sheafification transfers computation into Galois cohomology, where cohomological dimension 2 collapses the spectral sequence (our own). The hard work is proving the norm residue isomorphism theorem so motivic and étale cohomology agree in the weight range.

**Wikipedia:** [Quillen–Lichtenbaum conjecture](https://en.wikipedia.org/wiki/Quillen%E2%80%93Lichtenbaum_conjecture). It says: “In mathematics, the Quillen–Lichtenbaum conjecture is a conjecture relating étale cohomology to algebraic K-theory introduced by Quillen (1975, p. 175), who was inspired by earlier conjectures of Lichtenbaum (1973). Voevodsky, using some important results of Markus Rost, proved the Bloch–Kato conjecture, which implies the Quillen–Lichtenbaum conjecture for all primes.”

**Sources:**

- C. Weibel, Algebraic K-theory of rings of integers in local and global fields, Handbook of K-Theory (2005)

### The Borel regulator computes K₂ₙ₋₁(𝒪<sub>F</sub>) ranks and zeta covolumes

**Remember:** Integrating invariant forms on GL<sub>N</sub>(ℂ)/U(N) computes K₂ₙ₋₁(𝒪<sub>F</sub>) ranks and ties covolume to ζ<sub>F</sub>(1−n).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8115. MSC 19F27 (Étale cohomology, higher regulators, zeta and L-functions (K-theoretic aspects)), 11F75, 11R70. arXiv math.KT, math.NT. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For a ring R and m ≥ 1, the K-group K<sub>m</sub>(R) is the mth homotopy group of Quillen's space made from the group GL(R) of invertible matrices of all sizes. The Hurewicz map sends it to the homology of GL(R). For n ≥ 2 and N ≥ n, Borel chose a class b<sub>n</sub> of degree 2n − 1 in the continuous real cohomology of GL<sub>N</sub>(ℂ), given by an invariant differential form on GL<sub>N</sub>(ℂ)/U(N). The Borel regulator of an element of K<sub>2n−1</sub>(ℂ) is the value of b<sub>n</sub> on its Hurewicz image. Each embedding of a number field into ℂ gives one on the K-groups of its ring of integers.

**Problem.** Borel's theorem (1974): for each degree k and every large enough N, the real cohomology H<sup>k</sup>(SL<sub>N</sub>(ℤ); ℝ) is the degree k part of the exterior algebra on the restrictions of b₃, b₅, b₇, …, which have degrees 5, 9, 13, …. So this cohomology is 0 in degrees 1 to 4, and the restriction of b₃ spans it in degree 5.

**How the definition helps.** The regulator pairs K-groups with invariant differential forms, so a question on K-groups becomes one on forms (our own remark). An invariant form on X = SL<sub>N</sub>(ℝ)/SO(N) is closed and passes to the quotient of X by SL<sub>N</sub>(ℤ), which has the real cohomology of SL<sub>N</sub>(ℤ). The work is Borel's proof that, in degrees small compared with N, each class comes from exactly one invariant form, although the quotient is not compact. These forms give the cohomology of SU(N)/SO(N), which in low degrees is the exterior algebra. With the Milnor–Moore theorem, K<sub>m</sub>(ℤ) has rank 1 for m = 5, 9, 13, … and 0 for other m ≥ 1.

**Paper or page:** [Computing Borel's Regulator](https://arxiv.org/abs/0908.3765). It says: “We present an infinite series formula based on the Karoubi-Hamida integral, for the universal Borel class evaluated on H<sub>2n+1</sub>(GL(ℂ)).”

**Sources:**

- [A. Borel, Stable real cohomology of arithmetic groups, Ann. Sci. École Norm. Sup. (4) 7 (1974), 235–272](https://doi.org/10.24033/asens.1269)

### Tate-twisted roots of unity w₂(F) give the Birch–Tate formula for K₂(𝒪<sub>F</sub>)

**Remember:** Counting roots fixed by squared Galois action defines w₂(F), matching \|K₂(𝒪<sub>F</sub>)\| to w₂(F)\|ζ<sub>F</sub>(−1)\| for abelian fields.

*Rules out counterexamples.* Rank \#10595. MSC 19F27 (Étale cohomology, higher regulators, zeta and L-functions (K-theoretic aspects)). arXiv math.KT, math.NT. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For a number field F, w₂(F) is the largest m such that each F-automorphism of F(ζₘ) sends ζₘ to some ζₘᵃ with a² ≡ 1 modulo m. So it counts roots of unity fixed by the squared Galois action, not by the action itself (our own).

**Problem.** Let F be a totally real abelian extension of ℚ. Its second algebraic K-group of integers has order w₂(F) times the absolute value of its Dedekind zeta function at −1.

**How the definition helps.** The squared action gives the correction factor that ordinary roots of unity miss, in our own comparison. Over ℚ every unit modulo m squares to one exactly when m divides 24, so w₂(ℚ) = 24 although ℚ has only two roots of unity. The Birch–Tate theorem for totally real abelian fields supplies the special-value identity.

**Wikipedia:** [Birch–Tate conjecture](https://en.wikipedia.org/wiki/Birch%E2%80%93Tate_conjecture). It says: “the largest positive integer such that the extension of F by the N-th root of unity has an elementary abelian 2-group as its Galois group”

**Paper or page:** [On the p-divisibility of even K-groups of the ring of integers of a cyclotomic field](https://arxiv.org/abs/2308.04099). It says: “Let F be a totally real abelian number field of degree r.”

**Sources:** none listed.

### Pulling back three étale sheaves makes Selmer K-theory an étale sheaf

**Remember:** Defining K<sup>Sel</sup> as the pullback of L₁K → L₁TC ← TC builds étale descent directly into the arithmetic K-theory spectrum.

*Makes the theorem clean to state or prove.* Rank \#10648. MSC 19F27 (Étale cohomology, higher regulators, zeta and L-functions (K-theoretic aspects)), 19D55, 14F20. arXiv math.KT, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a scheme X, K(X) is the nonconnective algebraic K-theory spectrum of its perfect complexes, TC(X) is its topological cyclic homology, and the cyclotomic trace is a natural map K → TC. Let L₁ be Bousfield localization at complex K-theory: it keeps only what complex K-theory can detect. Selmer K-theory K<sup>Sel</sup>(X) is the homotopy pullback of L₁K(X) → L₁TC(X) ← TC(X).

**Problem.** On quasi-compact quasi-separated schemes, Selmer K-theory is a sheaf for the étale topology. Algebraic K-theory itself is not.

**How the definition helps.** A sheaf condition says that a map into a limit is an equivalence. Limits commute with pullbacks, so a pullback of sheaves is a sheaf (our own wording). The real work is in the three corners. L₁K and L₁TC are étale sheaves by a theorem of Clausen, Mathew, Naumann and Noel that extends work of Thomason. TC is an étale sheaf by a theorem of Geisser and Hesselholt. The other route to an étale sheaf is to sheafify K-theory, but the result no longer depends only on the category of perfect complexes.

**Paper or page:** [Hyperdescent and étale K-theory](https://arxiv.org/abs/1905.06611). It says: “it follows now that the pullback K<sup>Sel</sup> is an étale sheaf”

**Sources:**

- [D. Clausen and A. Mathew, Hyperdescent and étale K-theory, Inventiones Mathematicae 225 (2021) 981–1076](https://doi.org/10.1007/s00222-021-01043-3)
- [D. Clausen, A K-theoretic approach to Artin maps, arXiv:1703.07842 (2017)](https://arxiv.org/abs/1703.07842)
- [D. Clausen, A. Mathew, N. Naumann and J. Noel, Descent in algebraic K-theory and a conjecture of Ausoni–Rognes, Journal of the European Mathematical Society 22 (2020) 1149–1200](https://doi.org/10.4171/JEMS/942)

### Five-term cross-ratio relations turn the dilogarithm into a K₃ regulator

**Remember:** Modding out five-term cross-ratio relations makes the Bloch–Wigner dilogarithm descend linearly to the Bloch group.

*True by definition.* Rank \#11234. MSC 19F27 (Étale cohomology, higher regulators, zeta and L-functions (K-theoretic aspects)), 11G55. arXiv math.NT, math.AG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The rational pre-Bloch group of ℂ is the rational vector space on symbols \[z\], z ∈ ℂ ∖ {0,1}, modulo the five-term relations. Each relation is the alternating sum of the cross-ratios of the five four-point subsets of five distinct projective points.

**Problem.** The Bloch–Wigner dilogarithm D, a real single-valued version of the dilogarithm, gives a linear map \[z\] ↦ D(z) on this quotient. Restricting it to the kernel of \[z\] ↦ z ∧ (1 − z) gives the Bloch dilogarithm regulator.

**How the definition helps.** Abel’s five-term identity says that D vanishes on every defining relation, so \[z\] ↦ D(z) descends to the quotient (our own explanation). Restricting to the stated kernel gives the Bloch regulator.

**Wikipedia:** [Bloch group](https://en.wikipedia.org/wiki/Bloch_group). It says: “Abel's functional equation implies that D₂ vanishes on the subgroup D(K) of Z(K)”

**Paper or page:** [Cluster Polylogarithms I: Quadrangular Polylogarithms](https://arxiv.org/abs/2208.01564). It says: “All relations between them follow from the 5-term relation”

**Sources:**

- [Cluster Polylogarithms I: Quadrangular Polylogarithms](https://arxiv.org/abs/2208.01564)
- [A. B. Goncharov, Polylogarithms, regulators, and Arakelov motivic complexes](https://doi.org/10.1090/s0894-0347-04-00472-2)

### Étale cohomological dimension 2 collapses Quillen–Lichtenbaum

**Remember:** Vanishing of ℓ-torsion étale cohomology above degree 2 collapses the descent spectral sequence for number rings.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11925. MSC 19F27 (Étale cohomology, higher regulators, zeta and L-functions (K-theoretic aspects)), 11R70, 11R34. arXiv math.KT, math.NT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A scheme has étale ℓ-cohomological dimension at most two if every ℓ-primary torsion sheaf has zero étale cohomology above degree two. The Tate twist ℤℓ(i) is the limit of the i-th tensor powers of the groups of ℓ-power roots of unity.

**Problem.** Let F be a number field, ℓ an odd prime and i ≥ 2. Then K₂ᵢ₋₁(𝒪F) ⊗ ℤℓ ≅ H¹(𝒪F\[1/ℓ\], ℤℓ(i)) and K₂ᵢ₋₂(𝒪F) ⊗ ℤℓ ≅ H²(𝒪F\[1/ℓ\], ℤℓ(i)).

**How the definition helps.** For ℓ odd, 𝒪F\[1/ℓ\] has étale ℓ-cohomological dimension at most two (our own). So the descent spectral sequence has only columns zero to two and only even rows, and every differential is zero (our own). Nontrivial twists have zero H⁰ here, which leaves one group in each stated degree. Quillen–Lichtenbaum comparison and localization identify the limit with the displayed K-groups.

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory), [Quillen–Lichtenbaum conjecture](https://en.wikipedia.org/wiki/Quillen%E2%80%93Lichtenbaum_conjecture). It says: “In the case studied by Lichtenbaum, the spectral sequence would degenerate, yielding Lichtenbaum's conjecture.”

**Sources:**

- [C. Weibel, Algebraic K-theory of rings of integers in local and global fields, in Handbook of K-Theory, Springer (2005) 139–190](https://doi.org/10.1007/978-3-540-27855-9_5)

### Locally compact vector spaces make Moore reciprocity a localization sequence

**Remember:** K-theory of locally compact F-vector spaces turns Moore reciprocity into a single localization sequence.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12212. MSC 19F05 (Generalized class field theory (K-theoretic aspects)), 19F15. arXiv math.KT, math.NT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Give a number field F the discrete topology. Objects of LCA(F) are Hausdorff locally compact abelian groups with continuous F-vector space operations, such as F and its adeles (our own). Morphisms are continuous F-linear maps, and exact sequences use closed embeddings and open quotient maps.

**Problem.** For a number field F, K₂(LCA(F)) has profinite completion μ(F), the roots of unity of F. Modulo divisible elements, the K₂ part of the localization sequence is Moore's sequence K₂(F) → ⊕ μ(Fᵥ) → μ(F) → 0, over the noncomplex places v.

**How the definition helps.** Since F and its adeles both lie in LCA(F), one localization sequence holds the global and local K-groups (our own summary). Moore's theorem and class field theory identify its degree-two maps modulo divisible elements. Exactness then gives the Hilbert-symbol product formula.

**Paper or page:** [A non-commutative analogue of Clausen's view on the idèle class group](https://arxiv.org/abs/2109.04331), [A non-commutative analogue of Clausen's view on the idèle class group](https://arxiv.org/abs/2109.04331). It says: “If A is commutative (i.e. a number field), K₂(LCA<sub>A</sub>)<sup>∧</sup> ≅ μ(A), where μ(−) denotes the group of roots of unity.”

**Sources:**

- [O. Braunling, R. Henrard and A.-C. van Roosmalen, A non-commutative analogue of Clausen's view on the idèle class group, arXiv:2109.04331 (2021)](https://arxiv.org/abs/2109.04331)
- [C. C. Moore, Group extensions of p-adic and adelic linear groups, Publications Mathématiques de l'IHÉS 35 (1968) 5–70](https://doi.org/10.1007/BF02698923)

### The Beilinson regulator lifts Chern classes into Deligne cohomology

**Remember:** Mapping Kₙ(X) into Deligne cohomology generalizes Dirichlet's unit regulator and predicts special L-values.

*Makes the theorem clean to state or prove.* Rank \#12552. MSC 19F27 (Étale cohomology, higher regulators, zeta and L-functions (K-theoretic aspects)), 14F42. arXiv math.AG, math.KT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For a smooth complex projective variety X, the Beilinson regulator is the refined Chern class homomorphism from algebraic K-theory Kₙ(X) to Deligne–Beilinson cohomology ⊕<sub>p</sub> H<sub>D</sub><sup>2p−n</sup>(X, ℚ(p)).

**Problem.** For a number field ring 𝒪<sub>F</sub> in degree n = 1, the Beilinson regulator recovers Dirichlet's unit regulator x ↦ (log\|σ(x)\|), and up to a factor of 2 it generalizes Borel's higher regulator governing special values of L-functions.

**How the definition helps.** Because Deligne cohomology blends Betti cohomology with the Hodge filtration, lifting Chern classes there captures both topological classes and transcendental period regulators in one natural map (our own).

**Wikipedia:** [Beilinson regulator](https://en.wikipedia.org/wiki/Beilinson_regulator). It says: “the Beilinson regulator is the Chern class map from algebraic K-theory to Deligne cohomology: Kn(X) → ⊕p≥0 HD<sup>2p−n</sup>(X, ℚ(p)).”

**Sources:**

- Alexander A. Beilinson, Higher regulators and values of L-functions, J. Soviet Math. 30 (1985) 2036–2070
- Michael Rapoport, Norbert Schappacher, and Peter Schneider (eds.), Beilinson's Conjectures on Special Values of L-Functions (1988)

### The Hilbert symbol computes continuous K₂ of a local field

**Remember:** Defining (a, b) = Art(a)(b<sup>(1/m)</sup>)/b<sup>(1/m)</sup> identifies K₂ of a local field modulo divisible elements with roots of unity.

*Makes the theorem clean to state or prove.* Rank \#12854. MSC 19F15 (Symbols and arithmetic (K-theoretic aspects)), 11S70. arXiv math.KT, math.NT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For a local field F with m roots of unity, the Hilbert symbol of a, b ∈ F× is Art(a)(β)/β, where βᵐ = b. Here Art(a) is the image of a under the local reciprocity map, so the symbol records how Art(a) moves an mth root of b.

**Problem.** For a non-Archimedean local field F, and for F = ℝ, the Hilbert symbol K₂(F) → μ(F) is onto and its kernel is uniquely divisible. So K₂(F) is μ(F) plus a vector space over ℚ.

**How the definition helps.** The Hilbert symbol is bilinear and equals one on every pair (a, 1−a), and these are Matsumoto’s relations, so it defines a map on K₂(F) (our own). The local Hilbert-symbol theorem makes this map onto with uniquely divisible kernel. A divisible group is injective, so the kernel splits off as a vector space over ℚ (our own).

**Wikipedia:** [Algebraic K-theory](https://en.wikipedia.org/wiki/Algebraic_K-theory). It says: “For non-Archimedean local fields, the group K₂(F) is the direct sum of a finite cyclic group of order m, say, and a divisible group K₂(F)ᵐ.”

**Paper or page:** [A non-commutative analogue of Clausen's view on the idèle class group](https://arxiv.org/abs/2109.04331). It says: “the maps hᵥ: K₂(Fᵥ) → μ(Fᵥ) are epimorphisms with uniquely divisible kernels”

**Sources:**

- [C. C. Moore, Group extensions of p-adic and adelic linear groups, Publications Mathématiques de l'IHÉS 35 (1968) 5–70](https://doi.org/10.1007/BF02698923)
- [A. S. Merkurjev, On the torsion in K₂ of local fields, Annals of Mathematics 118 (1983) 375–381](https://doi.org/10.2307/2007033)
- [O. Braunling, R. Henrard and A.-C. van Roosmalen, A non-commutative analogue of Clausen's view on the idèle class group, arXiv:2109.04331 (2021)](https://arxiv.org/abs/2109.04331)

### Dividing out divisible elements lets Milnor K-theory state higher CFT

**Remember:** Quotienting Kₙᴹ(F) of an n-local field by divisible elements gives the Parshin–Kato reciprocity domain.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13489. MSC 19F05 (Generalized class field theory (K-theoretic aspects)), 11S70. arXiv math.NT, math.KT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** An element of an abelian group is divisible if it is an m-th multiple for every m ≥ 1. The topological Milnor K-group of a higher local field F is Kₙ(F) modulo its divisible elements. A higher local field is a complete discretely valued field whose residue field is a higher local field or a finite field.

**Problem.** For a higher local field F, the topological Milnor K-group is the largest separated topological quotient of Kₙ(F) for a suitable higher-dimensional topology (Fesenko). Higher local reciprocity is defined on this quotient.

**How the definition helps.** Every finite quotient kills divisible elements, so the profinite Galois target of reciprocity cannot see them (our own). Fesenko identifies the divisible subgroup with the closure of zero in the higher Milnor K-topology, and quotienting by that closure gives the largest separated quotient.

**Wikipedia:** [Higher local field](https://en.wikipedia.org/wiki/Higher_local_field). It says: “this quotient can also be viewed as the maximal separated topological quotient of the K-group endowed with appropriate higher dimensional topology.”

**Sources:**

- [Ivan Fesenko, Topological Milnor K-groups of higher local fields, in Invitation to Higher Local Fields (2000)](https://doi.org/10.2140/gtm.2000.3.61)

### Symmetric versus quadratic L-groups separate Poincaré duality from surgery

**Remember:** Distinguishing ℤ/2-fixed (symmetric L\*) from ℤ/2-coinvariant (quadratic L\_\*) chain complexes explains surgery obstructions.

*Makes the theorem clean to state or prove.* Rank \#7256. MSC 19G24 (L-theory of group rings), 19J25, 57R67. arXiv math.KT, math.AT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** For a ring with involution R, Ranicki defines symmetric L-groups L<sup>n</sup>(R) from chain complexes with a ℤ/2-homotopy-fixed duality structure, and quadratic L-groups L<sub>n</sub>(R) from ℤ/2-homotopy-orbit (coinvariant) structures; the symmetrization map L<sub>n</sub>(R) → L<sup>n</sup>(R) is an isomorphism away from the prime 2.

**Problem.** Every closed n-manifold has an intrinsic symmetric signature in L<sup>n</sup>(ℤ\[π₁M\]), whereas a degree-one normal map has a quadratic surgery obstruction in L<sub>n</sub>(ℤ\[π₁M\]), with the difference detected by 2-primary Wu classes.

**How the definition helps.** Replacing bilinear forms on single modules by duality structures on chain complexes lifts Wall's 4-periodic L-groups into spectra and handles odd dimensions uniformly via formations (our own). The hard work is proving algebraic surgery and the 1-to-1 correspondence between chain cobordism and Wall's classical L-groups.

**Wikipedia:** [L-theory](https://en.wikipedia.org/wiki/L-theory). It says: “One can define L-groups for any ring with involution R: the quadratic L-groups L∗(R) (Wall) and the symmetric L-groups L∗(R) (Mishchenko, Ranicki). The distinction between symmetric L-groups and quadratic L-groups, indicated by upper and lower indices, reflects the usage in group homology and cohomology.”

**Sources:**

- A. Ranicki, Algebraic L-Theory and Topological Manifolds (1992)

### Hyperbolic and forgetful functors tie Hermitian K-theory to K- and L-theory

**Remember:** Comparing K(R) and GW(R) via hyperbolic H and forgetful F yields Karoubi's fundamental theorem and 4-periodicity.

*Makes the theorem clean to state or prove.* Rank \#8960. MSC 19G38 (Hermitian K-theory, relations with K-theory of rings), 19G24. arXiv math.KT, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a ring with involution R (with 1/2 ∈ R), the hyperbolic functor H: K(R) → GW<sup>\[n\]</sup>(R) sends a module P to P ⊕ P\* with its hyperbolic ε-form, while the forgetful functor F: GW<sup>\[n\]</sup>(R) → K(R) forgets the form.

**Problem.** Karoubi's fundamental theorem identifies the homotopy fiber of F (or cofiber of H) with shifted Hermitian K-theory ΩGW<sup>\[n+1\]</sup>(R), uniting algebraic K-theory, Grothendieck–Witt theory, and Wall's 4-periodic L-groups in a single fiber sequence.

**How the definition helps.** Measuring the failure of F and H to be inverses isolates the purely quadratic part (L-theory) from the hyperbolic part (K-theory), making Bott-style periodicity emerge from iterating the fiber (our own). The hard work is proving the fundamental equivalence for general rings (Karoubi, Schlichting, Calmès–Dotto–Harpaz–Hebestreit–Land–Moi–Nardin–Nikolaus–Steimle).

**Wikipedia:** [L-theory](https://en.wikipedia.org/wiki/L-theory). It says: “In mathematics, algebraic L-theory is the K-theory of quadratic forms; the term was coined by C. T. C. Wall, with L being used as the letter after K. Algebraic L-theory, also known as "Hermitian K-theory", is important in surgery theory.”

**Sources:**

- M. Karoubi, Le théorème fondamental de la K-théorie hermitienne, Ann. of Math. 112 (1980)

### Witt ideal quotients Iⁿ/Iⁿ⁺¹ make Pfister symbols multilinear

**Remember:** Grading the Witt ring by powers of the even-dimensional ideal I identifies Iⁿ/Iⁿ⁺¹ with Milnor K-theory mod 2.

*Makes the theorem clean to state or prove.* Rank \#13007. MSC 19G12 (Witt groups of rings), 19D45. arXiv math.KT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The Witt ring W of a field F of characteristic different from two consists of nonsingular symmetric forms up to adding hyperbolic planes. Let I be its ideal of even-dimensional classes. The graded Witt ring has degree n part Iⁿ/Iⁿ⁺¹, with products taken in W.

**Problem.** Send a Milnor symbol {a₁,…,aₙ} to the product of the classes 1 − ⟨aᵢ⟩, where ⟨a⟩ is the class of the one-dimensional form ax². This gives a ring isomorphism from the Milnor K-ring modulo two to the graded Witt ring.

**How the definition helps.** With b(a) = 1 − ⟨a⟩, b(ac) = b(a) + b(c) − b(a)b(c), and the last term lies in I², so b is additive in I/I² (our own). Also b(a)b(1 − a) is hyperbolic and 2 lies in I, so the map is defined on Milnor K modulo two. It is onto because the classes b(a) generate I. The theorem of Orlov, Vishik and Voevodsky gives injectivity.

**Paper or page:** [Notes on Milnor-Witt K-theory](https://arxiv.org/abs/2305.18609v2). It says: “the map K× → I(K), u ↦ ⟨⟨u⟩⟩ induces a ring morphism”

**Sources:**

- [John Milnor, Algebraic K-theory and quadratic forms (1970)](https://doi.org/10.1007/BF01425486)
- [Dmitri Orlov, Alexander Vishik and Vladimir Voevodsky, An exact sequence for Kᴹ/2 with applications to quadratic forms (2007)](https://doi.org/10.4007/annals.2007.165.1)

### Shifted dualities make Hermitian K-theory (8, 4)-periodic

**Remember:** Indexing forms by duality shift q unifies orthogonal and symplectic GW-groups in an (8,4)-periodic spectrum.

*True by definition. Confidence: medium.* Rank \#13376. MSC 19G38 (Hermitian K-theory, relations with K-theory of rings), 14F42, 11E81. arXiv math.KT, math.AG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Hermitian K-theory KOₙ^\[q\](X) is the K-theory of symmetric forms on complexes under the duality Hom(−, 𝒪<sub>X</sub>) shifted by q degrees, with KO₀^\[0\](k) = GW(k) and KO₀^\[2\](k) symplectic GW. Panin and Walter assemble these into a motivic ring spectrum BO with BO<sup>p,q</sup>(X) ≅ KO<sub>2q−p</sub>^\[q\](X).

**Problem.** The Hermitian K-theory spectrum BO is (8,4)-periodic: S<sup>8,4</sup> ∧ BO ≃ BO, unifying symmetric and skew-symmetric forms in one periodic cohomology theory.

**How the definition helps.** Shifting a complex by 1 shifts duality by 2 and swaps symmetric with skew-symmetric forms, so shifting by 4 returns to the same theory while keeping 2q − p fixed as (p, q) → (p+8, q+4) (our own). This unifies Karoubi's 4-periodic fundamental theorem for Hermitian K-theory.

**Paper or page:** [On the motivic commutative ring spectrum BO](https://arxiv.org/abs/1011.0650). It says: “We construct an algebraic commutative ring T- spectrum BO which is stably fibrant and (8,4)- periodic”

**Sources:**

- [I. Panin and C. Walter, On the motivic commutative ring spectrum BO, St. Petersburg Mathematical Journal (2019)](https://doi.org/10.1090/spmj/1578)
- [M. Schlichting, Hermitian K-theory, derived equivalences and Karoubi's fundamental theorem, Journal of Pure and Applied Algebra (2017)](https://doi.org/10.1016/j.jpaa.2016.12.026)

### The surgery exact sequence classifies manifolds via normal invariants and L-groups

**Remember:** Sandwiching the structure set 𝒮(X) between normal maps \[X, G/O\] and Lₙ(ℤ\[π₁X\]) reduces manifold classification to algebra.

*Makes the theorem clean to state or prove.* Rank \#3499. MSC 19J25 (Surgery obstructions (K-theoretic aspects)), 57R67, 57P10. arXiv math.KT, math.GT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a closed n-manifold X (n ≥ 5), the structure set 𝒮(X) consists of homotopy equivalences M → X modulo s-cobordism (or homeomorphism). The surgery exact sequence relates 𝒮(X) to normal invariants 𝒩(X) = \[X, G/Cat\] and Wall's L-groups L<sub>n</sub>(ℤ\[π₁X\]).

**Problem.** The Browder–Novikov–Sullivan–Wall surgery exact sequence L<sub>n+1</sub>(ℤ\[π₁X\]) → 𝒮(X) → 𝒩(X) → L<sub>n</sub>(ℤ\[π₁X\]) computes 𝒮(X) from cohomology-like normal invariants and algebraic L-theory.

**How the definition helps.** Splitting the classification of manifolds within a homotopy type into bundle-theoretic normal data plus a single quadratic L-group obstruction converts high-dimensional geometric topology into algebraic K- and L-theory (our own). The hard work is proving the π–π theorem and realizing every L-group element by a cobordism.

**Wikipedia:** [Surgery exact sequence](https://en.wikipedia.org/wiki/Surgery_exact_sequence). It says: “In the mathematical surgery theory, the surgery exact sequence is the main technical tool to calculate the surgery structure set of a compact manifold in dimension &gt;4. The surgery structure set 𝒮(X) of a compact n-dimensional manifold X is a pointed set which classifies n-dimensional manifolds within the homotopy type of X.”

**Sources:**

- C. T. C. Wall, Surgery on Compact Manifolds (1970)

### Higher signatures link homotopy invariance to rational L-theory assembly

**Remember:** Pairing Hirzebruch L-classes with H\*(Bπ; ℚ) reduces homotopy invariance of higher signatures to L-assembly injectivity.

*Makes the theorem clean to state or prove.* Rank \#4089. MSC 19J25 (Surgery obstructions (K-theoretic aspects)), 19G24, 57R67. arXiv math.KT, math.GT. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For a closed oriented manifold M with reference map u: M → Bπ and cohomology class x ∈ H\*(Bπ; ℚ), the higher signature is the rational number ⟨L(M) ∪ u\*(x), \[M\]⟩, where L(M) is the Hirzebruch L-class.

**Problem.** The Novikov conjecture asserts that all higher signatures are oriented homotopy invariants; equivalently, the rational L-theory assembly map H<sub>n</sub>(Bπ; 𝕃<sub>•</sub>(ℤ)) ⊗ ℚ → L<sub>n</sub>(ℤ\[π\]) ⊗ ℚ is injective.

**How the definition helps.** Collecting all higher signatures into the image of the manifold's fundamental class under the assembly map replaces infinitely many numerical invariants by a single algebraic injectivity statement in L-theory (our own). The hard work is proving split injectivity via operator-algebraic index theory or geometric group actions.

**Wikipedia:** [Novikov conjecture](https://en.wikipedia.org/wiki/Novikov_conjecture). It says: “The Novikov conjecture concerns the homotopy invariance of certain polynomials in the Pontryagin classes of a manifold, arising from the fundamental group. According to the Novikov conjecture, the higher signatures, which are certain numerical invariants of smooth manifolds, are homotopy invariants.”

**Sources:**

- M. Kreck and W. Lück, The Novikov Conjecture: Geometry and Algebra (2005)

### Farrell–Jones assembly computes K- and L-theory from virtually cyclic subgroups

**Remember:** Assembling K\_\*(RG) and L\_\*(RG) from virtually cyclic subgroups reduces Wh(G) = 0 and Borel rigidity to elementary groups.

*Makes the theorem clean to state or prove.* Rank \#4141. MSC 19J25 (Surgery obstructions (K-theoretic aspects)), 19D35, 19G24. arXiv math.KT, math.GT. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** For a group G and ring R, let E<sub>VCyc</sub>(G) be the classifying space for actions with virtually cyclic isotropy. The Farrell–Jones assembly maps H<sup>G</sup><sub>n</sub>(E<sub>VCyc</sub>(G); 𝕂<sub>R</sub>) → K<sub>n</sub>(RG) and H<sup>G</sup><sub>n</sub>(E<sub>VCyc</sub>(G); 𝕃<sub>R</sub>) → L<sub>n</sub>(RG) assemble group-ring invariants from virtually cyclic subgroups.

**Problem.** Whenever the Farrell–Jones conjecture holds for a torsion-free group G, it immediately implies Wh(G) = 0, K̃₀(ℤG) = 0, K<sub>-i</sub>(ℤG) = 0, the Novikov conjecture, and the Borel rigidity conjecture in dimensions ≥ 5.

**How the definition helps.** Choosing the family of virtually cyclic subgroups is large enough to absorb all Bass–Heller–Swan Nil and UNil summands yet small enough to compute explicitly (our own). The hard work is proving controlled-topology transfer and foliated-control theorems for hyperbolic, CAT(0), and linear groups.

**Wikipedia:** [Farrell–Jones conjecture](https://en.wikipedia.org/wiki/Farrell%E2%80%93Jones_conjecture). It says: “The sources of the assembly maps are equivariant homology theory evaluated on the classifying space of G with respect to the family of virtually cyclic subgroups of G. So assuming the Farrell–Jones conjecture is true, it is possible to restrict computations to virtually cyclic subgroups to get information on complicated objects such as Kn(RG) or Ln(RG).”

**Sources:**

- A. Bartels and W. Lück, The Borel conjecture for hyperbolic and CAT(0)-groups, Ann. of Math. 175 (2012)

### The Borel conjecture turns topological rigidity into K- and L-assembly

**Remember:** Asking for homotopy-equivalent closed aspherical manifolds to be homeomorphic equals triviality of 𝒮(M) in surgery.

*Makes the theorem clean to state or prove.* Rank \#5487. MSC 19J25 (Surgery obstructions (K-theoretic aspects)), 57R67. arXiv math.KT, math.GT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A manifold M is aspherical if its universal cover is contractible (so M is a K(π, 1) space). The Borel conjecture asserts that every homotopy equivalence between closed aspherical manifolds is homotopic to a homeomorphism.

**Problem.** In dimensions ≥ 5, Ranicki's algebraic surgery sequence identifies the Borel conjecture for a torsion-free fundamental group π with the vanishing of Wh(π) and the isomorphism of the L-theory assembly map H\_\*(Bπ; 𝕃<sub>•</sub>(ℤ)) → L\_\*(ℤ\[π\]).

**How the definition helps.** Because the universal cover is contractible, all local homotopy data vanishes and the surgery structure set 𝒮(M) collapses directly to the cofiber of L-theory assembly (our own). The hard work is proving the K- and L-theoretic Farrell–Jones conjectures for large classes of groups.

**Wikipedia:** [Borel conjecture](https://en.wikipedia.org/wiki/Borel_conjecture). It says: “In geometric topology, the Borel conjecture (named for Armand Borel) asserts that an aspherical closed manifold is determined by its fundamental group, up to homeomorphism. It is a rigidity conjecture, asserting that a weak, algebraic notion of equivalence (namely, homotopy equivalence) should imply a stronger, topological notion (namely, homeomorphism).”

**Sources:**

- F. T. Farrell and L. E. Jones, Isomorphism conjectures in algebraic K-theory, J. AMS 6 (1993)

### Swan's finiteness obstruction governs free finite group actions on spheres

**Remember:** A finite group G acts freely on a finite complex ≃ Sⁿ iff it has periodic cohomology and its Swan class in K̃₀(ℤG) vanishes.

*Makes the theorem clean to state or prove.* Rank \#7313. MSC 19J35 (Obstructions to group actions (K-theoretic aspects)), 19J05, 57S17. arXiv math.KT, math.GT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A finite group G has periodic cohomology of period d if H<sup>i</sup>(G; ℤ) ≅ H<sup>i+d</sup>(G; ℤ) for all i &gt; 0, giving a periodic projective resolution of ℤ over ℤG. The Swan finiteness obstruction σ<sub>d</sub>(G) ∈ K̃₀(ℤG) / T(G) measures whether a periodic resolution can be built from finitely generated free ℤG-modules.

**Problem.** Swan proved that G acts freely on a finite CW complex homotopy equivalent to S<sup>d−1</sup> if and only if G has periodic cohomology and σ<sub>d</sub>(G) = 0; combined with Milnor's 2p-condition and surgery, Madsen–Thomas–Wall solved the spherical space form problem in dimensions ≥ 5.

**How the definition helps.** Replacing a free sphere action by a periodic projective resolution of ℤ converts existence of a free CW action into vanishing of Wall's K̃₀(ℤG) obstruction (our own). The hard work is computing Swan's obstruction and matching it with surgery obstructions in L\_\*(ℤG).

**Wikipedia:** [Spherical space form conjecture](https://en.wikipedia.org/wiki/Spherical_space_form_conjecture). It says: “In geometric topology, the spherical space form conjecture (now a theorem) states that a finite group acting on the 3-sphere is conjugate to a group of isometries of the 3-sphere.”

**Sources:**

- R. G. Swan, Periodic resolutions for finite groups, Ann. of Math. 72 (1960)
- I. Madsen, C. B. Thomas, and C. T. C. Wall, The topological spherical space form problem II, Topology 15 (1976)

### Hilbert-cube stabilization proves topological invariance of Whitehead torsion

**Remember:** Crossing CW complexes with the Hilbert cube Q proves Chapman's theorem: every homeomorphism is a simple homotopy equivalence.

*Makes the theorem clean to state or prove.* Rank \#8162. MSC 19J10 (Whitehead (and related) torsion), 57N20. arXiv math.KT, math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The Hilbert cube Q = \[0, 1\]<sup>∞</sup> is the countably infinite product of closed intervals. A Q-manifold is a separable metric space locally homeomorphic to Q; every finite CW complex X yields a Q-manifold X × Q.

**Problem.** Chapman's theorem proves that a map f: X → Y between finite CW complexes is a simple-homotopy equivalence if and only if f × id<sub>Q</sub>: X × Q → Y × Q is homotopic to a homeomorphism, immediately establishing topological invariance of Whitehead torsion.

**How the definition helps.** Stabilizing by Q absorbs all finite-dimensional general-position obstructions and makes every homeomorphism between CW complexes induce a Q-manifold homeomorphism, hence τ(f) = 0 (our own). The hard work is proving the triangulation and handle-splitting theorems for Q-manifolds.

**Wikipedia:** [Hilbert cube](https://en.wikipedia.org/wiki/Hilbert_cube). It says: “In mathematics, the Hilbert cube, named after David Hilbert, is a topological space that provides an instructive example of some ideas in topology. Furthermore, many interesting topological spaces can be embedded in the Hilbert cube.”

**Sources:**

- T. A. Chapman, Topological invariance of Whitehead torsion, Amer. J. Math. 96 (1974)

### Fixed-point homology and Oliver's K₀ invariant obstruct actions on disks

**Remember:** Prime-power fixed-point homology (Smith theory) and Oliver's Burnside/K₀ obstruction classify fixed-point-free disk actions.

*Rules out counterexamples.* Rank \#9751. MSC 19J35 (Obstructions to group actions (K-theoretic aspects)), 57S17. arXiv math.KT, math.GT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a finite group G acting smoothly or cellularly on a disk D<sup>n</sup>, Smith theory restricts the mod-p homology of fixed-point sets X<sup>P</sup> for p-subgroups P ≤ G, and Oliver's obstruction γ<sub>G</sub>(X) in the projective class group K̃₀(ℤG) measures whether an equivariant complex can be killed to a contractible one without adding global fixed points.

**Problem.** Smith's theorem forces every prime-power group acting on a disk to have a fixed point, while Oliver proved that a finite group G admits a smooth fixed-point-free action on some disk if and only if G is not in the class 𝒢¹ of groups with normal p-subgroup P, cyclic quotient H/P, and q-group G/H.

**How the definition helps.** Localizing equivariant chain complexes at prime-power isotropy subgroups splits the fixed-point question into Smith homology constraints plus a single Euler-characteristic obstruction in K̃₀(ℤG) (our own). The hard work is Oliver's computation of the subgroup of K̃₀(ℤG) realized by fixed-point-free G-resolutions.

**Wikipedia:** [Smith conjecture](https://en.wikipedia.org/wiki/Smith_conjecture). It says: “Paul A. Smith (1939, remark after theorem 4) showed that a non-trivial orientation-preserving diffeomorphism of finite order with fixed points must have a fixed point set equal to a circle.”

**Sources:**

- R. Oliver, Fixed-point sets of group actions on finite acyclic complexes, Comment. Math. Helv. 50 (1975)

### Tame manifold ends locate Siebenmann's boundary obstruction in K̃₀(ℤ\[π₁(ε)\])

**Remember:** Measuring Wall's finiteness obstruction at a tame end ε decides when an open manifold of dim ≥ 6 admits a boundary.

*Makes the theorem clean to state or prove.* Rank \#10697. MSC 19J05 (Finiteness and other obstructions in K<sub>0</sub>), 57N45. arXiv math.KT, math.GT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** An end ε of a non-compact manifold M is a decreasing family of connected components of complements of compact subsets. An end is tame if it has a stable fundamental group π₁(ε) and arbitrarily small finitely dominated neighborhoods.

**Problem.** Siebenmann's end theorem proves that an open manifold of dimension n ≥ 6 with a tame end ε is the interior of a compact manifold with boundary if and only if Siebenmann's obstruction σ(ε) ∈ K̃₀(ℤ\[π₁(ε)\]) vanishes.

**How the definition helps.** Isolating neighborhoods of infinity as finitely dominated spaces transfers Wall's algebraic K₀ obstruction directly onto the ideal boundary of the manifold (our own). The hard work is using handlebody theory in dimension ≥ 6 to realize the vanishing of σ(ε) by a product collar.

**Wikipedia:** [End (topology)](https://en.wikipedia.org/wiki/End_%28topology%29). It says: “In topology, a branch of mathematics, the ends of a topological space are, roughly speaking, the connected components of the "ideal boundary" of the space. That is, each end represents a topologically distinct way to move to infinity within the space.”

**Sources:**

- L. C. Siebenmann, The Obstruction to Finding a Boundary for an Open Manifold of Dimension Greater than Five, PhD thesis, Princeton (1965)

### Wall's surgery obstruction in Lₙ(ℤ\[π₁X\]) decides homotopy equivalence

**Remember:** Sending a normal map to its quadratic kernel in Lₙ(ℤ\[π₁X\]) detects when surgery yields a homotopy equivalence.

*Makes the theorem clean to state or prove.* Rank \#11637. MSC 19J25 (Surgery obstructions (K-theoretic aspects)), 57R67. arXiv math.GT, math.KT. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** Given an n-dimensional degree-one normal map (f, b): M → X, perform surgery below the middle dimension and take the resulting middle-dimensional quadratic kernel form (n even) or formation (n odd); its class θ(f, b) ∈ Lₙ(ℤ\[π₁X\]) is the surgery obstruction.

**Problem.** For n ≥ 5, a degree-one normal map (f, b): M → X is normally cobordant to a homotopy equivalence if and only if θ(f, b) = 0 in Lₙ(ℤ\[π₁X\]).

**How the definition helps.** Because a hyperbolic kernel means embedded framed spheres can be killed by surgery, vanishing in Lₙ(ℤ\[π₁X\]) is the exact algebraic condition for clearing the middle-dimensional kernel (our own).

**Wikipedia:** [Surgery obstruction](https://en.wikipedia.org/wiki/Surgery_obstruction). It says: “A degree-one normal map (f, b): M → X is normally cobordant to a homotopy equivalence if and only if the image θ(f, b) = 0 in Ln(ℤ\[π1(X)\]).”

**Sources:**

- C. T. C. Wall, Surgery on Compact Manifolds (1970)
- Wolfgang Lück, A Basic Introduction to Surgery Theory (2002)

### The universal property of KK-theory forces Bott periodicity

**Remember:** Universal homotopy-invariant, stable, split-exact KK forces every such C\*-functor to obey Bott periodicity.

*True by definition.* Rank \#2365. MSC 19K35 (Kasparov theory (KK-theory)), 46L80. arXiv math.KT, math.OA. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** KK is universal among homotopy-invariant, stable, split-exact functors from separable C\*-algebras to abelian groups. Each such functor F factors uniquely as F = H ∘ J, with J the canonical functor to KK and H additive.

**Problem.** Every additive, homotopy-invariant, stable, split-exact functor F to abelian groups satisfies F(S²A) ≅ F(A), naturally in A. Here SA = C₀(ℝ) ⊗ A.

**How the definition helps.** H sends the KK Bott isomorphism S²A ≅ A to the required natural isomorphism (our own). Higson proved the factorization theorem, and Kasparov proved Bott periodicity in KK.

**Wikipedia:** [KK-theory](https://en.wikipedia.org/wiki/KK-theory). It says: “Any such theory satisfies Bott periodicity in the appropriate sense”

**Sources:**

- [Gennady Kasparov, The operator K-functor and extensions of C\*-algebras (1981, English translation)](https://doi.org/10.1070/IM1981v016n03ABEH001320)
- [Nigel Higson, A characterization of KK-theory (1987)](https://doi.org/10.2140/pjm.1987.126.253)

### Proper classifying space E̲Γ makes Baum–Connes work with torsion

**Remember:** Requiring finite subgroups to fix contractible spaces defines K\_\*<sup>Γ</sup>(E̲Γ) so assembly handles torsion groups cleanly.

*Rules out counterexamples.* Rank \#9023. MSC 19K56 (Index theory), 19K33. arXiv math.KT, math.OA. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The classifying space for proper actions of a discrete group Γ, written E̲Γ, is a Γ-CW complex with a condition on fixed sets. The fixed set of each finite subgroup is contractible, and the fixed set of each infinite subgroup is empty.

**Problem.** For a finite group G, the space E̲G is a point, so the Baum–Connes assembly map of G is an isomorphism. Both sides are the representation ring R(G), the group of formal differences of representations of G.

**How the definition helps.** For finite G a point passes the fixed-set test (our own). Assembly there is the Green–Julg isomorphism, identifying representation classes with K₀(C\*ᵣG) and giving zero in odd degree (our own). Using the free space instead gives a rank mismatch for every nontrivial finite group (our own).

**Wikipedia:** [Baum–Connes conjecture](https://en.wikipedia.org/wiki/Baum%E2%80%93Connes_conjecture). It says: “In case Γ is discrete and torsion-free, the left hand side reduces to the non-equivariant K-homology with compact supports of the ordinary classifying space BΓ of Γ.”

**Sources:**

- [P. Baum, A. Connes and N. Higson, Classifying space for proper actions and K-theory of group C\*-algebras, Contemporary Mathematics 167 (1994)](https://doi.org/10.1090/conm/167/1292018)

### The reduced group C\*-algebra avoids the Kazhdan projection obstruction

**Remember:** Completing ℂ\[Γ\] on ℓ²(Γ) drops Kazhdan projections that break surjectivity, making Baum–Connes hold for hyperbolic groups.

*Rules out counterexamples. Confidence: medium.* Rank \#10746. MSC 19K56 (Index theory), 22D55, 46L80. arXiv math.OA, math.KT. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** For a discrete group Γ, the reduced C\*-algebra C\*ᵣ(Γ) is the operator-norm closure of the complex group ring acting on ℓ²(Γ) by left translation. Here ℓ²(Γ) is the space of square-summable functions on Γ. The maximal C\*-algebra instead completes the group ring in the largest C\*-norm.

**Problem.** For every hyperbolic group, reduced assembly is an isomorphism. For infinite hyperbolic groups with property (T), including cocompact lattices in Sp(n,1) for n ≥ 2, maximal assembly is not surjective.

**How the definition helps.** An infinite Γ has no nonzero invariant vector in ℓ²(Γ), so the Kazhdan projection p onto invariant vectors is zero in C\*ᵣ(Γ) (our own). In the maximal algebra of a group with property (T), p is nonzero, and the trivial representation detects its class \[p\] (our own). If maximal assembly hit \[p\], its preimage would map to zero under reduced assembly, which contradicts injectivity (our own). Lafforgue proves that reduced assembly is an isomorphism for hyperbolic groups.

**Wikipedia:** [Baum–Connes conjecture](https://en.wikipedia.org/wiki/Baum%E2%80%93Connes_conjecture). It says: “It was a long-standing problem since the first days of the conjecture to expose a single infinite property T-group that satisfies it.”

**Paper or page:** [K-theory of relative group C\*-algebras and the relative Novikov conjecture](https://arxiv.org/abs/2110.10859v4). It says: “Let G be a hyperbolic group and A any G-C\*-algebra. Then the Baum–Connes conjecture with coefficients in A holds for G”

**Sources:**

- [V. Lafforgue, La conjecture de Baum–Connes à coefficients pour les groupes hyperboliques, Journal of Noncommutative Geometry 6 (2012) 1–197](https://doi.org/10.4171/jncg/89)

### Invertible C\*-extensions make BDF Ext(A) a group equal to KK¹

**Remember:** Restricting to stably invertible extensions by compact operators turns Ext(A) into an abelian group matching KK¹(A, ℂ).

*Rules out counterexamples. Confidence: medium.* Rank \#12577. MSC 19K33 (Ext and K-homology), 19K35. arXiv math.OA, math.KT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For C\*-algebras A and B, extensions of A by B ⊗ 𝒦, with 𝒦 the compact operators, form a semigroup under direct sum. Classes are taken up to stable unitary equivalence, with split extensions as zero. An extension is invertible if some extension adds to it to give zero.

**Problem.** The invertible extensions form a group Ext⁻¹(A,B), and Kasparov showed that Ext⁻¹(A,B) ≅ KK¹(A,B) for separable A and σ-unital B. When A is nuclear, every extension is invertible, so Ext(A,B) is itself a group.

**How the definition helps.** Keeping only invertible classes removes the extensions that cannot be cancelled, which exist since Anderson found A with Ext(A) not a group. An invertible extension has a completely positive lift, and a Stinespring dilation turns it into a Kasparov module (our own). Kasparov’s theorem gives the isomorphism, and the Choi–Effros lifting theorem gives invertibility for nuclear A (our own).

**nLab:** [KK-theory](https://ncatlab.org/nlab/show/KK-theory). It says: “There is an isomorphism KK(A,B) ≃ Ext¹(A,B) to a suitable group of suitable extensions of A by B.”

**Sources:**

- [Joel Anderson, A C\*-algebra A for which Ext(A) is not a group, Annals of Mathematics 107 (1978) 455–458](https://doi.org/10.2307/1971124)
- [Gennadi G. Kasparov, The operator K-functor and extensions of C\*-algebras, Mathematics of the USSR-Izvestiya 16 (1981) 513–572](https://doi.org/10.1070/IM1981v016n03ABEH001320)

### Cuntz's qA picture turns the Kasparov product into composition

**Remember:** Representing KK(A, B) by homotopy classes of \*-maps qA → 𝒦 ⊗ B reduces the Kasparov product to ordinary composition.

*True by definition.* Rank \#12598. MSC 19K35 (Kasparov theory (KK-theory)). arXiv math.OA, math.KT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For a separable C\*-algebra A, let qA be the kernel of the fold map A∗A → A from the full nonunital free product. Cuntz’s picture represents KK(A,B) by homotopy classes of \*-homomorphisms qA → 𝒦 ⊗ B, where 𝒦 denotes the compact operators.

**Problem.** The Kasparov product KK(A,B) × KK(B,C) → KK(A,C) is well defined and associative. So separable C\*-algebras, with KK-groups as morphisms, form a category.

**How the definition helps.** Classes are now homomorphisms, so the product is composition after the canonical KK-equivalences qA → A and B → 𝒦 ⊗ B (our own explanation). Composition is associative and has identities, so KK-groups form a category. Cuntz’s comparison theorem identifies this composition with the Kasparov product.

**Wikipedia:** [KK-theory](https://en.wikipedia.org/wiki/KK-theory). It says: “The product can be defined much more easily in the Cuntz picture given that there are natural maps from QA to A, and from B to K(H) ⊗ B that induce KK-equivalences.”

**Paper or page:** [Equivariant KK-theory and model categories](https://arxiv.org/abs/2506.16238). It says: “there is a natural isomorphism KKᴳ(A,B) ≅ \[q(A ⊗ 𝒦G) ⊗ 𝒦G, B ⊗ 𝒦G\], where q denotes the kernel of the fold map A∗A → A”

**Sources:**

- [Joachim Cuntz, A new look at KK-theory, K-Theory 1 (1987) 31–51](https://doi.org/10.1007/BF00533986)

### The bootstrap class makes K-theory detect KK-equivalences (UCT)

**Remember:** Closing ℂ under KK-equivalence, suspensions, cones, and countable sums isolates where K-theory computes KK via the UCT.

*True by definition.* Rank \#12868. MSC 19K35 (Kasparov theory (KK-theory)), 18G80. arXiv math.OA, math.KT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** The bootstrap class is the smallest class of separable C\*-algebras that contains ℂ and is closed under KK-equivalence, suspension, mapping cones and countable direct sums. In the language of triangulated categories, it is the localizing subcategory of KK generated by ℂ.

**Problem.** If a KK-morphism f between algebras in the bootstrap class induces isomorphisms on K₀ and K₁, then f is a KK-equivalence. In particular, an algebra in the class with zero K-theory is KK-equivalent to 0.

**How the definition helps.** The cone C of f lies in the class and has zero K-theory, so KK(Σⁿℂ, C) = Kₙ(C) = 0 for all n (our own). The X with KK(ΣⁿX, C) = 0 for all n form a localizing subcategory containing ℂ, hence containing C. So the identity of C is zero, C is zero, and f is invertible.

**Paper or page:** [A survey on operator K-theory via homotopical algebra](https://arxiv.org/abs/2311.17191). It says: “That is, UCTsep is the smallest stable subcategory which is closed under countable colimits and contains kksep(ℂ).”

**Sources:**

- [Jonathan Rosenberg and Claude Schochet, The Künneth theorem and the universal coefficient theorem for Kasparov's generalized K-functor, Duke Mathematical Journal 55 (1987) 431–474](https://doi.org/10.1215/S0012-7094-87-05524-4)

### The Rosenberg index lets positive scalar curvature kill higher Â-genera

**Remember:** Twisting the spin Dirac operator by the flat C\*ᵣ(π) bundle yields an index obstructing positive scalar curvature.

*Makes the theorem clean to state or prove.* Rank \#13138. MSC 19K56 (Index theory), 53C21, 58J22. arXiv math.KT, math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For a closed spin manifold M with f:M → BΓ, pull back the flat Mishchenko bundle EΓ ×Γ C\*Γ along f. The Rosenberg index α(M,f) is the index of the spin Dirac operator twisted by this bundle.

**Problem.** If M has a metric of positive scalar curvature, then α(M,f) = 0. If also the rational assembly map of Γ is injective, then every higher Â-genus ⟨Â(M) ∪ f\*x, \[M\]⟩, with x in H\*(BΓ;ℚ), is zero.

**How the definition helps.** Flatness gives D² = ∇\*∇ + κ/4, so positive scalar curvature κ makes D invertible and its index zero (our own). Assembly sends f∗\[D\] to this index, so rational injectivity makes f∗\[D\] rationally zero (our own). The homological Chern character turns this into vanishing of every higher Â-genus (our own).

**Paper or page:** [Positive scalar curvature -- constructions and obstructions](https://arxiv.org/abs/2202.05904v1), [Positive Scalar Curvature due to the Cokernel of the Classifying Map](https://arxiv.org/abs/2006.15965v2). It says: “(Rosenberg) If M carries a positive scalar curvature metric, then α(M,f) vanishes.”

**Sources:**

- [J. Rosenberg, C\*-algebras, positive scalar curvature, and the Novikov conjecture, Publications Mathématiques de l'IHÉS (1983)](https://doi.org/10.1007/BF02953775)

### Asymptotic morphisms give E-theory exactness on every extension

**Remember:** Relaxing \*-maps to asymptotic families gives E-theory six-term exactness even for non-semisplit extensions.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13381. MSC 19K35 (Kasparov theory (KK-theory)). arXiv math.OA, math.KT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An asymptotic morphism A → B is a family φₜ, t ≥ 1, with bounded continuous paths t ↦ φₜ(a), that is a \*-homomorphism only in the limit. For all a, b and scalars λ, its failures to respect sums, scalar multiples, products and adjoints tend to zero in norm. E(A,B) is homotopy classes of such families between the suspensions of A and B stabilized by compact operators.

**Problem.** For any short exact sequence 0→J→A→B→0 of separable C\*-algebras and any separable D, E(D, –) and E(–, D) give six-term exact sequences. No splitting condition on the extension is needed.

**How the definition helps.** Every separable extension gives an asymptotic morphism ΣB → J by the Connes–Higson construction, with no multiplicative section needed (our own summary). It uses a lift of B and a quasicentral approximate unit in J. Composition gives the boundary maps, and excision with Bott periodicity gives exactness.

**nLab:** [E-theory](https://ncatlab.org/nlab/show/E-theory). It says: “This construction may be understood as the universal improvement of KK-theory under excision”

**Sources:**

- [Nigel Higson, Categories of fractions and excision in KK-theory, Journal of Pure and Applied Algebra 65 (1990) 119–138](https://doi.org/10.1016/0022-4049(90)90114-W)

### Projective unitary bundles make H³(X; ℤ) classify K-theory twists

**Remember:** Defining twists as principal PU(ℋ)-bundles realizes twisted K-theory as Fredholm sections for all classes in H³(X; ℤ).

*True by definition.* Rank \#12746. MSC 19L50 (Twisted K-theory; differential K-theory), 55R15, 46L80. arXiv math.KT, math.AT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A twist of K-theory on a space X is a principal bundle for PU(ℋ). This is the unitary group of an infinite-dimensional separable Hilbert space ℋ, modulo scalar phases. Twisted K-theory is the set of homotopy classes of sections of the associated bundle of Fredholm operators.

**Problem.** For a CW complex X, isomorphism classes of principal PU(ℋ)-bundles on X correspond bijectively to H³(X;ℤ). So each degree-three integral class gives one twisted K-theory, up to isomorphism.

**How the definition helps.** U(1) acts freely on U(ℋ), which is contractible, so the quotient PU(ℋ) is a model of BU(1) = K(ℤ,2). Then BPU(ℋ) is K(ℤ,3), and bundles on X are homotopy classes of maps X → K(ℤ,3), which form H³(X;ℤ) (our own last step). The work moves into Kuiper's theorem that U(ℋ) is contractible in the norm topology.

**nLab:** [twisted K-theory](https://ncatlab.org/nlab/show/twisted+K-theory). It says: “Since the homotopy type of PU(ℋ) is that of an Eilenberg-MacLane space K(ℤ,2), there is precisely one isomorphism class of such bundles representing a class α ∈ H³(X, ℤ).”

**Wikipedia:** [Projective unitary group](https://en.wikipedia.org/wiki/Projective_unitary_group), [Kuiper's theorem](https://en.wikipedia.org/wiki/Kuiper%27s_theorem). It says: “PU(ℋ) is defined precisely to be the space of orbits of the U(1) action on U(ℋ), thus PU(ℋ) is a realization of the classifying space BU(1).”

**Sources:**

- [Nicolaas H. Kuiper, The homotopy type of the unitary group of Hilbert space, Topology 3 (1965) 19–30](https://doi.org/10.1016/0040-9383(65)90067-4)
- [Jonathan Rosenberg, Continuous-trace algebras from the bundle theoretic point of view, J. Austral. Math. Soc. (1989)](https://doi.org/10.1017/S1446788700033097)

### Connective K-theory ku modulo Bott recovers integer cohomology

**Remember:** Killing negative homotopy of KU gives connective ku whose quotient by the degree-2 Bott class β is Hℤ.

*Rules out counterexamples.* Rank \#13393. MSC 19L41 (Connective K-theory, cobordism), 55N20. arXiv math.AT, math.KT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Connective K-theory ku is the connective cover of periodic K-theory KU, keeping its homotopy groups in degrees zero and up and removing the negative ones. The Bott element β generates its homotopy group in degree two (our own).

**Problem.** The cofiber of multiplication by β on ku represents ordinary integral cohomology. Here the cofiber is the homotopy version of the quotient by a map.

**How the definition helps.** The homotopy ring of ku is ℤ\[β\], where β is not invertible (our own). Multiplication by β on ℤ\[β\] is injective with cokernel ℤ in degree zero, so the cofiber has only ℤ in degree zero (our own). A spectrum with only ℤ in degree zero represents ordinary integral cohomology. In KU, β is invertible, so the cofiber vanishes instead.

**nLab:** [ku](https://ncatlab.org/nlab/show/ku), [Bott periodicity](https://ncatlab.org/nlab/show/Bott+periodicity). It says: “The ring spectrum commonly denoted ku is the connective cover of the spectrum KU, which represents complex topological K-theory.”

**Sources:** none listed.

### Group-multiplication pushforward makes Verlinde fusion associative

**Remember:** Pushing external products along G × G → G makes level-twisted K<sub>G</sub>(G) an associative ring matching the Verlinde ring.

*True by definition. Confidence: medium.* Rank \#13398. MSC 19L50 (Twisted K-theory; differential K-theory), 22E67, 81T40. arXiv math.KT, math.RT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let G be a compact connected Lie group acting on itself by conjugation, with a twist that comes from a level. The product of two twisted K-classes on G is the pushforward of their external product along multiplication G × G → G. The Verlinde ring is the ring of positive-energy representations of the loop group LG at that level, under fusion.

**Problem.** Fusion of positive-energy representations of the loop group LG at a fixed level is associative. Here LG is the group of smooth loops in G.

**How the definition helps.** Both ways of multiplying three classes push forward along the same map G × G × G → G, and pushforwards compose, so associativity is automatic (our own). The work moves into the Freed–Hopkins–Teleman theorem that this K-theory ring is the Verlinde ring. It also needs a check that the twist on G × G matches the pullback of the twist along multiplication (our own).

**nLab:** [Verlinde ring](https://ncatlab.org/nlab/show/Verlinde+ring), [Loop Groups and Twisted K-Theory](https://ncatlab.org/nlab/show/Loop+Groups+and+Twisted+K-Theory). It says: “The Verlinde ring is also understood as being the ring of equivariant twisted K-theory classes on G”

**Sources:**

- [Daniel S. Freed, Michael J. Hopkins and Constantin Teleman, Loop groups and twisted K-theory I, J. Topology 4 (2011) 737–798](https://doi.org/10.1112/jtopol/jtr019)
- [Daniel S. Freed, Michael J. Hopkins and Constantin Teleman, Loop groups and twisted K-theory II, J. Amer. Math. Soc. 26 (2013) 595–644](https://doi.org/10.1090/S0894-0347-2013-00761-4)

### Chern–Simons relations build differential K-theory from connections

**Remember:** Equating triples (E, ∇, φ) when φ shifts by CS(∇₁, ∇₂) cancels stabilization changes in differential K-theory.

*True by definition.* Rank \#13518. MSC 19L50 (Twisted K-theory; differential K-theory), 58J28. arXiv math.KT, math.DG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** A differential K-cycle is a Hermitian bundle with unitary connection ∇ and an odd form φ modulo exact forms. Two cycles are equivalent if, after adding a common bundle with connection and identifying the bundles, φ₁ − φ₂ equals the Chern–Simons form CS(∇₁,∇₂). The Chern–Simons form is an odd form with derivative ch(∇₂) − ch(∇₁).

**Problem.** Consider a family of closed even-dimensional Spinᶜ fibers with metrics and compatible connections defining its Dirac operators. Any two finite bundle additions making the positive operators surjective give the same differential analytic index.

**How the definition helps.** The definition lets a change of connection cancel against the same change in the form (our own). Ho proves that the two stabilized kernel bundles are isomorphic and that their eta forms differ by the required Chern–Simons form, modulo exact forms. So the two stabilizations give equivalent cycles (our own).

**Paper or page:** [Local index theory and ℤ/kℤ K-theory](https://arxiv.org/abs/2410.16399). It says: “Then there exists a ℤ₂-graded morphism”

**Sources:**

- [Man-Ho Ho, Local index theory and ℤ/kℤ K-theory, Proposition 5.1](https://arxiv.org/abs/2410.16399)

### Noncommutative Chern pairing forces integer quantum Hall quantization

**Remember:** Pairing the Fermi projection in K₀(𝒜) with the 2-cyclic Chern cocycle equals a Fredholm index, quantizing Hall conductance.

*Makes the theorem clean to state or prove.* Rank \#9080. MSC 19M05 (Miscellaneous applications of K-theory), 19K56, 81V70. arXiv math.KT, math.MP. Level 4: research. Mechanism: Test Against Probes.

**Definition.** In Bellissard's noncommutative Brillouin zone model of a disordered 2D electron gas in a magnetic field, the observable C\*-algebra 𝒜 carries derivations ∂₁, ∂₂ and a trace τ per unit area. When the Fermi energy lies in a mobility gap, the Fermi projection P<sub>F</sub> defines a class \[P<sub>F</sub>\] ∈ K₀(𝒜), and Hall conductance is σ<sub>H</sub> = (e²/h)·2πi·τ(P<sub>F</sub>\[∂₁P<sub>F</sub>, ∂₂P<sub>F</sub>\]).

**Problem.** Because the Kubo formula equals the pairing of \[P<sub>F</sub>\] ∈ K₀(𝒜) with a cyclic 2-cocycle represented by a Fredholm module, Connes' index theorem forces σ<sub>H</sub> to be an exact integer multiple of e²/h even under strong disorder.

**How the definition helps.** Replacing momentum-space Bloch bundles by a projection in the disorder-averaged noncommutative C\*-algebra preserves K-theoretic homotopy invariance when translational symmetry is broken (our own). The hard work is extending the pairing from spectral gaps to localized mobility gaps via Sobolev-norm estimates.

**Wikipedia:** [Quantum Hall effect](https://en.wikipedia.org/wiki/Quantum_Hall_effect). It says: “The striking feature of the integer quantum Hall effect is the persistence of the quantization (i.e. the Hall plateau) as the electron density is varied. Since the electron density remains constant when the Fermi level is in a clean spectral gap, this situation corresponds to one where the Fermi level is an energy with a finite density of states.”

**Sources:**

- J. Bellissard, A. van Elst, and H. Schulz-Baldes, The noncommutative geometry of the quantum Hall effect, J. Math. Phys. 35 (1994)

### T-duality acts as a degree-shifting isomorphism on twisted K-theory

**Remember:** Modeling H-flux by a degree-3 twist turns circle T-duality into a Fourier–Mukai isomorphism K<sup>\*</sup>(E, H) ≅ K<sup>\*+1</sup>(Ê, Ĥ).

*Makes the theorem clean to state or prove.* Rank \#10794. MSC 19M05 (Miscellaneous applications of K-theory), 19L50, 81T30. arXiv math.KT, hep-th. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A string background on a circle bundle π: E → B with NS-NS flux H ∈ H³(E; ℤ) has a T-dual circle bundle π̂: Ê → B with dual flux Ĥ ∈ H³(Ê; ℤ) swapping the Euler class e(E) with fiberwise integration π\_\*H. The correspondence space E ×<sub>B</sub> Ê carries a canonical Thom/Poincaré line-bundle twist.

**Problem.** The Bouwknegt–Evslin–Mathai theorem proves that T-duality induces a degree-shifting isomorphism of twisted K-theory K<sup>\*</sup>(E, H) ≅ K<sup>\*+1</sup>(Ê, Ĥ), matching Type IIA and Type IIB D-brane charges across topology-changing dualities.

**How the definition helps.** Pulling back to E ×<sub>B</sub> Ê, twisting by the Poincaré bundle where H − Ĥ trivializes, and pushing forward to Ê turns T-duality into a twisted Fourier–Mukai transform (our own). The hard work is proving the Gysin / Thom isomorphism for twisted K-theory and extending it to noncommutative torus bundles.

**Wikipedia:** [T-duality](https://en.wikipedia.org/wiki/T-duality). It says: “In theoretical physics, T-duality (short for target-space duality) is an equivalence of two physical theories, which may be either quantum field theories or string theories. The two T-dual theories are equivalent in the sense that all observable quantities in one description are identified with quantities in the dual description.”

**Sources:**

- P. Bouwknegt, J. Evslin, and V. Mathai, T-duality: topology change from H-flux, Comm. Math. Phys. 249 (2004)

### Trace on K₀ of the hull C\*-algebra labels all quasicrystal spectral gaps

**Remember:** Evaluating the canonical trace on K₀ of an aperiodic hull algebra constrains gap values of the integrated density of states.

*Makes the theorem clean to state or prove.* Rank \#11269. MSC 19M05 (Miscellaneous applications of K-theory), 19K14, 46L80. arXiv math.KT, math.MP. Level 4: research. Mechanism: Test Against Probes.

**Definition.** An aperiodic Schrödinger operator on a quasicrystal generates a crossed-product C\*-algebra 𝒜 = C(Ω) ⋊ G over the hull Ω of translates, equipped with an invariant probability measure μ giving a trace τ on 𝒜. In any spectral gap around energy E, the spectral projection χ<sub>(−∞, E\]</sub>(H) belongs to 𝒜 and yields a class in K₀(𝒜).

**Problem.** Bellissard's gap labelling theorem proves that the integrated density of states inside every spectral gap must lie in the countable abelian subgroup τ\_\*(K₀(𝒜)) ∩ \[0, 1\] ⊂ ℝ, predicting the exact gap labels of Penrose tilings and Hofstadter spectra.

**How the definition helps.** Because the spectral projection at a gap energy is continuous in the operator norm, it defines a K₀-class whose trace is literally the integrated density of states (our own). The hard work is computing K₀(C(Ω) ⋊ ℤ<sup>d</sup>) and showing τ\_\*(K₀) matches the frequency module of the tiling (Bellissard–Benedetti–Gambaudo, Kaminker–Putnam).

**Wikipedia:** [Jean Bellissard](https://en.wikipedia.org/wiki/Jean_Bellissard). It says: “Jean Vincent Bellissard (born 1 March 1946, Lyon) is a French theoretical physicist and mathematical physicist, known for his work on C\*-algebras, K-theory, noncommutative geometry as applied to solid state physics, particularly, to quantum Hall effect and topological insulators.”

**Sources:**

- J. Bellissard, Gap labelling theorems for Schrödinger operators, in From Number Theory to Physics (1992)

### Graded Morita classes make the ten-fold way the 2 + 8 K-theory degrees

**Remember:** Encoding free-fermion symmetries in Wall's graded Brauer group maps ten phases to 2 KU and 8 KO degrees.

*True by definition. Confidence: medium.* Rank \#13329. MSC 19M05 (Miscellaneous applications of K-theory), 19L50. arXiv math-ph, math.KT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Freed and Moore describe a symmetry class of free fermions by a group with two homomorphisms to ℤ/2. One marks the antiunitary elements and the other marks the elements that anticommute with the Hamiltonian. Such data give a central simple superalgebra over ℝ or ℂ, and its graded Morita class is an element of Wall's graded Brauer group.

**Problem.** The ten Altland–Zirnbauer symmetry classes match the graded Morita classes of complex Clifford algebras (two of them) and of real Clifford algebras (eight of them). So each class picks one degree of K-theory or KO-theory.

**How the definition helps.** Once a symmetry class is a graded Morita class, the count is Wall's computation that the graded Brauer group is ℤ/2 over ℂ and ℤ/8 over ℝ. The Morita class then names the degree shift of the K-group that classifies the phases. The work moves into Wall's computation and into Freed and Moore's theorem that the symmetry data give such a superalgebra.

**nLab:** [ten-fold way](https://ncatlab.org/nlab/show/ten-fold+way). It says: “related to the 2 + 8 topological K-theory-groups of the point up to Bott periodicity: 2 for KU and 8 for KO, which are unified in KR.”

**Sources:**

- [Daniel S. Freed and Gregory W. Moore, Twisted equivariant matter, Ann. Henri Poincaré 14 (2013) 1927–2023](https://doi.org/10.1007/s00023-013-0236-x)
- [C. T. C. Wall, Graded Brauer groups, J. Reine Angew. Math. 213 (1964) 187–199](https://doi.org/10.1515/crll.1964.213.187)

### Toeplitz K-theory boundary maps give bulk-boundary correspondence

**Remember:** A half-space Toeplitz extension makes the edge invariant the K-theory boundary of the bulk Fermi projection.

*True by definition. Confidence: medium.* Rank \#13449. MSC 19M05 (Miscellaneous applications of K-theory), 19K56. arXiv math-ph, math.KT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The half-plane system is modelled by a Toeplitz extension 0 → A<sub>bdr</sub> → A<sub>full</sub> → A<sub>blk</sub> → 0 of C\*-algebras, with A<sub>blk</sub> the bulk algebra and A<sub>bdr</sub> the edge algebra. A bulk insulator gives a class in K₀(A<sub>blk</sub>) by its Fermi projection. Its edge class is the image under the connecting map ∂ into K₁(A<sub>bdr</sub>).

**Problem.** Take a two-dimensional insulator whose Fermi level lies in a spectral gap. Its bulk Hall conductance, the Chern number of the Fermi projection, equals its edge conductance, a winding number of the edge unitary, with matching sign conventions.

**How the definition helps.** Since the edge class is defined as ∂ of the bulk class, the two classes correspond by definition, and only the numbers must be compared. The work moves into showing that the Chern cocycle on the bulk and the winding cocycle on the edge are dual under ∂, so that pairing with them commutes with the boundary map.

**nLab:** [bulk-boundary correspondence](https://ncatlab.org/nlab/show/bulk-boundary+correspondence). It says: “A general mathematical formalization of the correspondence goes back to Kellendonk, Richter &amp; Schulz-Baldes 2002, in the context of the K-theory classification of topological phases of matter”

**Sources:**

- [J. Kellendonk, T. Richter and H. Schulz-Baldes, Edge current channels and Chern numbers in the integer quantum Hall effect, Rev. Math. Phys. 14 (2002) 87–119](https://doi.org/10.1142/S0129055X02001107)

### D-brane charge as K-theory pushforward gives the √Â coupling formula

**Remember:** Defining D-brane charge as the K-theory pushforward f\_!E of its Chan–Paton bundle yields the ch(f\_!E)·√Â(X) coupling.

*True by definition.* Rank \#13473. MSC 19M05 (Miscellaneous applications of K-theory), 19L10. arXiv hep-th, math.KT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let f: W → X embed a closed spin brane worldvolume W in a closed spin spacetime X, with normal bundle N. A Chan–Paton bundle E on W gives the charge f\_!E in K(X), the K-theory pushforward along f. Its modified Chern character is ch(f\_!E)·√Â(X).

**Problem.** The modified Chern character of the charge equals f\_\*(ch(E)·√(Â(TW)/Â(N))), where f\_\* is the pushforward in cohomology. The right side is the curvature-corrected brane charge that Green, Harvey and Moore found from anomaly inflow.

**How the definition helps.** Riemann–Roch for the embedding gives ch(f\_!E)·Â(X) = f\_\*(ch(E)·Â(TW)), where N is spin because W and X are (our own). The splitting TX\|W = TW ⊕ N gives f\*Â(X) = Â(TW)·Â(N), and the projection formula moves 1/√Â(X) inside f\_\* (our own). So the formula follows in two lines. The work moves into the Riemann–Roch theorem of Atiyah and Hirzebruch.

**nLab:** [D-brane](https://ncatlab.org/nlab/show/D-brane). It says: “the D-brane charge is the push-forward (Umkehr map) of this class to spacetime, using a K-orientation of the embedding of the D-brane (a spinᶜ structure)”

**Sources:**

- [Ruben Minasian and Gregory Moore, K-theory and Ramond-Ramond charge, JHEP 1997 (11) 002](https://doi.org/10.1088/1126-6708/1997/11/002)
- [Michael B. Green, Jeffrey A. Harvey and Gregory Moore, I-brane inflow and anomalous couplings on D-branes, Class. Quantum Grav. 14 (1997) 47–52](https://doi.org/10.1088/0264-9381/14/1/008)
