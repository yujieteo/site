### Reversing multiplication turns right modules into left modules

**Remember:** Defining a ∗ b = b · a on Rᵒᵖ makes every right R-module literally a left Rᵒᵖ-module with one theory.

*True by definition.* Rank \#2478. MSC 16B50 (Category-theoretic methods and results in associative algebras (except as in 16D90)), 16D10. arXiv math.RA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The opposite ring Rᵒᵖ of a ring (R, +, ·) has the same underlying additive group as R, with reversed multiplication a ∗ b = b · a for all a, b ∈ R.

**Problem.** Right R-modules correspond isomorphically to left Rᵒᵖ-modules, and every theorem proved for left modules automatically yields its right-sided dual by passing to Rᵒᵖ.

**How the definition helps.** Reversing the product makes the right-action axiom (mr)s = m(rs) read identically to the left-action axiom s ∗ (r ∗ m) = (s ∗ r) ∗ m, so no separate right-module proofs are needed (our own). The real work lies in checking which noncommutative ring properties fail to be left–right symmetric, i.e., fail to pass from R to Rᵒᵖ (our own).

**Wikipedia:** [Opposite ring](https://en.wikipedia.org/wiki/Opposite_ring). It says: “More explicitly, the opposite of a ring (R, +, ⋅) is the ring (R, +, ∗) whose multiplication ∗ is defined by a ∗ b = b ⋅ a for all a, b in R. The opposite ring can be used to define multimodules, a generalization of bimodules. They also help clarify the relationship between left and right modules.”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)

### Componentwise operations make direct products categorical products of rings

**Remember:** Equipping ∏ Rᵢ with coordinatewise +, · gives projections turning the Chinese remainder theorem into R/⋂Iᵢ ≅ ∏ R/Iᵢ.

*True by definition.* Rank \#2540. MSC 16B50 (Category-theoretic methods and results in associative algebras (except as in 16D90)), 16D25. arXiv math.RA. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** The direct product ∏ᵢ Rᵢ of a family of rings is their Cartesian product equipped with coordinatewise addition, multiplication, and identity (1ᵢ).

**Problem.** Direct products are categorical products in the category of rings, and the Chinese remainder theorem identifies R/(I₁ ∩ ⋯ ∩ Iₙ) with ∏ R/Iᵢ whenever ideals Iᵢ are pairwise comaximal.

**How the definition helps.** Defining operations coordinatewise makes a map into ∏ᵢ Rᵢ a ring homomorphism if and only if each coordinate projection is one, giving the universal product property instantly (our own). The hard work in the Chinese remainder theorem moves to using comaximality Iᵢ + Iⱼ = R to build orthogonal elements proving surjectivity (our own).

**Wikipedia:** [Product of rings](https://en.wikipedia.org/wiki/Product_of_rings). It says: “a product of rings or direct product of rings is a ring that is formed by the Cartesian product of the underlying sets of several rings (possibly an infinity), equipped with componentwise operations. It is a direct product in the category of rings.”

**Sources:**

- S. Lang, Algebra (3rd ed., 2002)

### Allowing 0 = 1 gives the category of rings a terminal object

**Remember:** Allowing 0 = 1 makes {0} a unital ring, so every ring admits a unique unital map into it.

*True by definition.* Rank \#2224. MSC 16B50 (Category-theoretic methods and results in associative algebras (except as in 16D90)), 18A30. arXiv math.RA, math.CT. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The usual definition of a ring with identity does not forbid 0 = 1, so the one-element set {0} is a ring, the zero ring. Ring maps must send 1 to 1, and the zero ring's only element is its 1.

**Problem.** In the category of rings with identity, the zero ring is a terminal object. This means that every ring has exactly one ring map to it.

**How the definition helps.** Every ring has exactly one function to a one-element set. That function preserves addition, multiplication and 1 because the target has only one value (our own argument).

**Wikipedia:** [Zero ring](https://en.wikipedia.org/wiki/Zero_ring). It says: “In the category of rings, the zero ring is the terminal object, whereas the ring of integers Z is the initial object.”

**Sources:** none listed.

### Defining characteristic via ℤ → R makes target divide source

**Remember:** Defining char(R) via ker(ℤ → R) = nℤ makes any unital map R → S force char(S) \| char(R).

*True by definition. Confidence: medium.* Rank \#6880. MSC 16B99 (General and miscellaneous), 13B10. arXiv math.RA, math.AC. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** The characteristic of a unital ring R is the nonnegative integer n such that nℤ is the kernel of the unique unital map ℤ → R, k ↦ k·1.

**Problem.** Let R → S be a ring map that sends 1 to 1. Then the characteristic of S divides the characteristic of R.

**How the definition helps.** The map ℤ → S is ℤ → R followed by R → S, so its kernel contains the kernel for R. An inclusion nℤ ⊆ mℤ means exactly that m divides n. With the least-n definition, one must first prove that k·1 = 0 exactly when the characteristic divides k (our own remark).

**Paper or page:** [Principal Ideal of Characteristic of Ring is Subset of Kernel of Multiple Function](https://proofwiki.org/wiki/Principal_Ideal_of_Characteristic_of_Ring_is_Subset_of_Kernel_of_Multiple_Function). It says: “(p) ⊆ ker(gₐ)”

**Sources:** none listed.

### Module annihilators are two-sided ideals turning faithful actions into embeddings

**Remember:** Defining Ann<sub>R</sub>(M) = {r : rM = 0} gives ker(R → End(M)), always a two-sided ideal that vanishes iff R embeds.

*True by definition.* Rank \#3297. MSC 16D25 (Ideals in associative algebras), 16D10. arXiv math.RA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The annihilator of a left R-module M is Ann<sub>R</sub>(M) = {r ∈ R : rm = 0 for all m ∈ M}; M is faithful if Ann<sub>R</sub>(M) = 0.

**Problem.** For any left or right R-module M, Ann<sub>R</sub>(M) is a two-sided ideal of R, and R/Ann<sub>R</sub>(M) embeds canonically into End\_ℤ(M) with M as a faithful module.

**How the definition helps.** Viewing Ann<sub>R</sub>(M) as the kernel of the action homomorphism R → End\_ℤ(M) proves it is a two-sided ideal in one line and turns faithfulness into injectivity (our own). The work lies in analyzing which rings admit faithful simple modules (primitive rings) or faithful cyclic modules (our own).

**Wikipedia:** [Annihilator (ring theory)](https://en.wikipedia.org/wiki/Annihilator_%28ring_theory%29). It says: “If S is a module, then the annihilator is always a two-sided ideal, regardless of whether the module is a left module or a right module.”

**Sources:**

- F. W. Anderson &amp; K. R. Fuller, Rings and Categories of Modules (2nd ed., 1992)

### Requiring 1x = x makes ℤ-modules exactly the abelian groups

**Remember:** Defining an R-module via a unital map R → End(M) forces ℤ-modules to match abelian groups uniquely.

*True by definition.* Rank \#462. MSC 16D10 (General module theory in associative algebras). arXiv math.RA, math.GR. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let End(M) be the ring of group endomorphisms of an abelian group M, under pointwise addition and composition. A unital left R-module structure on M is a unital ring map R → End(M).

**Problem.** Every abelian group is a ℤ-module, and in only one way. So the theory of ℤ-modules is the theory of abelian groups.

**How the definition helps.** A unital map sends 1 to the identity of M, and additivity then forces n to act as x added n times, with negation for negative n. This action does satisfy the module laws, so it exists and is unique (our own check).

**Wikipedia:** [Module (mathematics)](https://en.wikipedia.org/wiki/Module_%28mathematics%29). It says: “every abelian group is a module over the ring of integers Z in a unique way.”

**Sources:** none listed.

### With a 1, the left ideal generated by f is simply Rf

**Remember:** Having 1 puts f = 1·f inside Rf, making the smallest left ideal containing f literally Rf.

*Rules out counterexamples.* Rank \#5292. MSC 16D25 (Ideals in associative algebras), 13A15. arXiv math.RA, math.AC. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** For f in a ring R, the left ideal generated by f is the intersection of all left ideals containing f.

**Problem.** In a ring with 1, the left ideal generated by f is Rf. So in a commutative ring with 1, (f) ⊆ (g) exactly when g divides f.

**How the definition helps.** In a unital ring, Rf contains f and every left ideal containing f contains Rf. Thus (f) ⊆ (g) in the commutative case precisely when f is a multiple of g. In 2ℤ, the multiples of 2 form 4ℤ and omit 2 itself (our own example).

**Wikipedia:** [Rng (algebra)](https://en.wikipedia.org/wiki/Rng_%28algebra%29). It says: “in a ring R, the left ideal (f) generated by an element f, defined as the smallest left ideal containing f, is simply Rf, but if R is only a rng, then Rf might not contain f”

**Sources:**

- [E. Noether, Idealtheorie in Ringbereichen, Mathematische Annalen 83 (1921) 24–66](https://doi.org/10.1007/BF01464225)

### Inverting every nonzero element makes every division ring simple

**Remember:** Giving every nonzero element an inverse kills all proper nonzero ideals, making division rings simple.

*True by definition.* Rank \#96. MSC 16K20 (Finite-dimensional division rings), 16K40. arXiv math.RA. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A division ring (or skew field) is a nontrivial unital ring in which every nonzero element a has a multiplicative inverse a⁻¹ satisfying aa⁻¹ = a⁻¹a = 1.

**Problem.** Every division ring is simple (it has no proper nonzero left, right, or two-sided ideals), every module over it is free with a well-defined dimension, and every finite division ring is a field (Wedderburn's little theorem).

**How the definition helps.** Any nonzero ideal I contains a nonzero element a, hence 1 = a⁻¹a ∈ I, forcing I = D immediately (our own). The same invertibility makes linear algebra work over noncommutative scalars, leaving the deep arithmetic work to Wedderburn's little theorem for finite division rings (our own).

**Wikipedia:** [Division ring](https://en.wikipedia.org/wiki/Division_ring). It says: “Specifically, it is a nontrivial ring in which every nonzero element a has a multiplicative inverse; that is, an element usually denoted a⁻¹ such that a a⁻¹ = a⁻¹ a = 1. All division rings are simple. That is, they have no two-sided ideal besides the zero ideal and itself.”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)
- J. H. M. Wedderburn, A theorem on finite algebras, Trans. AMS 6 (1905)

### Endomorphisms form a ring only when the group is abelian

**Remember:** Pointwise sum of group endomorphisms stays a homomorphism if and only if the group is abelian.

*Rules out counterexamples. Confidence: medium.* Rank \#6954. MSC 16S50 (Endomorphism rings; matrix rings), 20K30. arXiv math.RA, math.GR. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An endomorphism of a group G is a homomorphism from G to itself. The pointwise sum of endomorphisms f and g is the map that sends x to f(x)g(x).

**Problem.** For an abelian group, the endomorphisms form a ring under pointwise addition and composition. For a non-abelian group, this structure is not a ring.

**How the definition helps.** The pointwise sum of f and g preserves products exactly when each f(y) commutes with each g(x). In an abelian group this always holds, the endomorphisms form an abelian group, and composition distributes on both sides (our own argument). In a non-abelian group the sum of the identity with itself is x ↦ x². It is no endomorphism, because (xy)² = x²y² for all x, y forces xy = yx.

**Paper or page:** [Set of Endomorphisms of Non-Abelian Group is not Ring](https://proofwiki.org/wiki/Set_of_Endomorphisms_of_Non-Abelian_Group_is_not_Ring). It says: “Let (G, ⊕) be a group which is non-abelian. Let 𝔾 be the set of all group endomorphisms of (G, ⊕). Then the algebraic structure (𝔾, ⊕, \*) is not a ring.”

**Sources:**

- [ProofWiki, Set of Endomorphisms of Non-Abelian Group is not Ring](https://proofwiki.org/wiki/Set_of_Endomorphisms_of_Non-Abelian_Group_is_not_Ring)

### Forbidding zero divisors makes ring multiplication cancellative

**Remember:** Banning nonzero a, b with ab = 0 makes ab = ac force b = c, letting rings cancel like integers.

*Rules out counterexamples.* Rank \#106. MSC 16U10 (Integral domains (associative rings and algebras)), 16N60. arXiv math.RA. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A nonzero element a of a ring R is a left zero divisor if ax = 0 for some nonzero x ∈ R, and a domain is a nonzero ring with no nonzero zero divisors (so ab = 0 forces a = 0 or b = 0).

**Problem.** In a domain, every nonzero element satisfies both left and right cancellation: ab = ac or ba = ca implies b = c. Over a ring with zero divisors, such as ℤ/6ℤ, cancellation fails.

**How the definition helps.** Rewriting ab = ac as a(b − c) = 0 turns cancellation into the definition of having no zero divisors (our own). Excluding nonzero products equal to zero rules out counterexamples like 2·1 = 2·4 in ℤ/6ℤ where 2(4 − 1) = 0, and sets the stage for fractions and divisibility (our own).

**Wikipedia:** [Zero divisor](https://en.wikipedia.org/wiki/Zero_divisor), [Integral domain](https://en.wikipedia.org/wiki/Integral_domain). It says: “In an integral domain, every nonzero element a has the cancellation property, that is, if a ≠ 0, ab = ac implies b = c.”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)
- S. Lang, Algebra (3rd ed., 2002)

### The center makes every ring an algebra and is a field for every simple ring

**Remember:** Collecting all elements commuting with every y ∈ R yields a commutative subring Z(R), automatically a field if R is simple.

*True by definition.* Rank \#3413. MSC 16U70 (Center, normalizer (invariant elements) (associative rings and algebras)), 16K20. arXiv math.RA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The center Z(R) of a ring R is the set of all x ∈ R such that xy = yx for every y ∈ R.

**Problem.** Z(R) is a commutative subring making R an algebra over Z(R), and whenever R is a simple ring (or division ring), Z(R) is a field.

**How the definition helps.** Closure of Z(R) under sums and products follows immediately by sliding y past each term (our own). If R is simple and 0 ≠ z ∈ Z(R), then Rz is a nonzero two-sided ideal because z commutes with R, forcing Rz = R and giving z an inverse that also lies in Z(R). This turns every simple ring into a central simple algebra over a field.

**Wikipedia:** [Center (ring theory)](https://en.wikipedia.org/wiki/Center_%28ring_theory%29). It says: “the center of a ring R is the subring consisting of the elements x such that xy = yx for all elements y in R. It is a commutative ring and is denoted as Z(R) ... If R is a ring, then R is an associative algebra over its center.”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2001)

### Preserving 1 makes ring homomorphisms preserve units

**Remember:** Requiring f(1) = 1 carries uv = vu = 1 to f(u)f(v) = 1, turning ring maps into unit-group maps.

*Rules out counterexamples.* Rank \#644. MSC 16U60 (Units, groups of units (associative rings and algebras)). arXiv math.RA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A unital ring homomorphism preserves addition, multiplication and the identity 1. A unit is an element u with uv = vu = 1 for some v.

**Problem.** A unital ring homomorphism sends units to units and restricts to a homomorphism of their multiplicative groups.

**How the definition helps.** Applying the map to uv = vu = 1 gives f(u)f(v) = f(v)f(u) = 1, because f(1) = 1. Without that condition, the map n ↦ (n, 0) from ℤ to ℤ × ℤ sends the unit 1 to (1, 0), which is not invertible (our own counterexample).

**Wikipedia:** [Ring homomorphism](https://en.wikipedia.org/wiki/Ring_homomorphism). It says: “For any unit a in R, f(a) is a unit element such that f(a)⁻¹ = f(a⁻¹).”

**Sources:** none listed.

### Tensor product of algebras is universal for commuting homomorphisms

**Remember:** Multiplying (a ⊗ b)(a′ ⊗ b′) = aa′ ⊗ bb′ makes every pair of commuting algebra maps factor uniquely through A ⊗<sub>R</sub> B.

*True by definition.* Rank \#3383. MSC 16B50 (Category-theoretic methods and results in associative algebras (except as in 16D90)), 16D20. arXiv math.RA. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** For R-algebras A and B over a commutative ring R, the tensor product A ⊗<sub>R</sub> B is the R-module tensor product equipped with the unique R-bilinear multiplication satisfying (a ⊗ b)(a′ ⊗ b′) = aa′ ⊗ bb′.

**Problem.** Any pair of R-algebra homomorphisms f: A → C and g: B → C with elementwise commuting images factors uniquely through an R-algebra homomorphism A ⊗<sub>R</sub> B → C; for commutative R-algebras, A ⊗<sub>R</sub> B is the categorical coproduct.

**How the definition helps.** In A ⊗<sub>R</sub> B, elements a ⊗ 1 and 1 ⊗ b commute by construction, so sending a ⊗ b ↦ f(a)g(b) preserves multiplication whenever f(A) and g(B) commute (our own). The work lies in constructing the bilinear tensor product and checking well-definedness of multiplication (our own).

**Wikipedia:** [Tensor product of algebras](https://en.wikipedia.org/wiki/Tensor_product_of_algebras). It says: “the tensor product of two algebras over a commutative ring R is also an R-algebra. This gives the tensor product of algebras. When the ring is a field, the most common application of such products is to describe the product of algebra representations.”

**Sources:**

- M. F. Atiyah &amp; I. G. Macdonald, Introduction to Commutative Algebra (1969)

### Surjective projections make subdirect products decompose every ring

**Remember:** Requiring every projection R ↪︎ ∏ Rᵢ → Rᵢ to be onto lets Birkhoff split every ring into subdirectly irreducible pieces.

*Makes the theorem clean to state or prove.* Rank \#2413. MSC 16B50 (Category-theoretic methods and results in associative algebras (except as in 16D90)), 16N60, 16S60. arXiv math.RA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A ring R is a subdirect product of rings {Rᵢ} if R embeds into the direct product ∏ᵢ Rᵢ so that every coordinate projection πᵢ: R → Rᵢ is surjective; equivalently, R has ideals {Iᵢ} with ⋂ᵢ Iᵢ = 0 and R/Iᵢ ≅ Rᵢ.

**Problem.** Birkhoff's subdirect representation theorem proves every ring is a subdirect product of subdirectly irreducible rings (rings whose nonzero ideals have a nonzero intersection).

**How the definition helps.** Requiring projections onto each factor to be surjective prevents padding with unused factors and turns subdirect embeddings into zero-intersection families of ideals (our own). Zorn's lemma then produces, for each nonzero x ∈ R, a maximal ideal Iₓ avoiding x, making R/Iₓ subdirectly irreducible and ⋂ Iₓ = 0 (our own).

**Wikipedia:** [Subdirect product](https://en.wikipedia.org/wiki/Subdirect_product). It says: “a subdirect product is a subalgebra of a direct product that depends fully on all its factors without however necessarily being the whole direct product. The notion was introduced by Birkhoff in 1944, generalizing Emmy Noether's special case of the idea (and decomposition result) for Noetherian rings”

**Sources:**

- G. Birkhoff, Subdirect unions in universal algebra, Bull. AMS 50 (1944)

### Defining an algebra by a central scalar map makes linearity automatic

**Remember:** Defining an R-algebra via a central map η: R → Z(A) makes R-linearity a single check on η.

*True by definition.* Rank \#1488. MSC 16B99 (General and miscellaneous), 13B10. arXiv math.RA, math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A unital algebra over a commutative ring R is a unital ring A with a unital ring map η from R into its center. The scalar action is ra = η(r)a.

**Problem.** Let f be a ring map from A to B that sends 1 to 1. Then f is R-linear exactly when f(η<sub>A</sub>(r)) = η<sub>B</sub>(r) for every r in R.

**How the definition helps.** If f respects the scalar maps, multiplicativity gives f(ra) = f(η<sub>A</sub>(r))f(a) = η<sub>B</sub>(r)f(a) (our own argument). Conversely, R-linearity at a = 1 gives f(η<sub>A</sub>(r)) = η<sub>B</sub>(r), since f(1) = 1.

**Wikipedia:** [Algebra over a field](https://en.wikipedia.org/wiki/Algebra_over_a_field). It says: “This definition is equivalent to that above, with scalar multiplication”

**Sources:** none listed.

### Simple modules make every nonzero endomorphism invertible (Schur)

**Remember:** Having no proper nonzero submodules forces ker and im to be 0 or M, making End<sub>R</sub>(M) a division ring.

*True by definition.* Rank \#2756. MSC 16D60 (Simple and semisimple modules, primitive rings and ideals in associative algebras), 16K20. arXiv math.RA, math.RT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A left R-module M is simple (or irreducible) if M ≠ 0 and its only submodules are 0 and M.

**Problem.** Schur's lemma: every nonzero R-module map between simple modules is an isomorphism, so End<sub>R</sub>(M) is a division ring; over an algebraically closed field, finite-dimensional simple modules have End<sub>R</sub>(M) = k.

**How the definition helps.** Because ker(φ) and im(φ) are submodules of simple modules, a nonzero map φ must have ker(φ) = 0 and im(φ) = N, so φ is bijective in two lines (our own). Over an algebraically closed field, any endomorphism has an eigenvalue λ, so φ − λ·id has nonzero kernel and must be zero (our own).

**Wikipedia:** [Schur's lemma](https://en.wikipedia.org/wiki/Schur%27s_lemma). It says: “In the group case it says that if M and N are two finite-dimensional irreducible representations of a group G and φ is a linear map from M to N that commutes with the action of the group, then either φ is invertible, or φ = 0.”

**Sources:**

- I. Schur, Neue Begründung der Theorie der Gruppencharaktere (1905)
- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)

### Lifting through surjections makes projectives summands of free modules

**Remember:** Lifting maps across surjections splits any free cover F → P, making projectives summands of free modules.

*True by definition.* Rank \#596. MSC 16D40 (Free, projective, and flat modules and ideals in associative algebras), 18G05, 13C10. arXiv math.RA, math.CT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A module M is projective when every linear map f from M to the target of a surjection p lifts through p. Lifting means that some linear map g from M has pg = f.

**Problem.** For a module M over a ring, three conditions are equivalent. They are: M is projective, M is a direct summand of a free module, and every short exact sequence ending in M splits.

**How the definition helps.** Lifting the identity of M through a surjection onto M splits that surjection (our own proof). Splitting a surjection from a free module onto M exhibits M as a summand. Free modules lift maps by choosing preimages of the basis images. A summand lifts by extending a map by zero on the complement, lifting, and restricting.

**Paper or page:** [Equivalence of Definitions of Projective Module](https://proofwiki.org/wiki/Equivalence_of_Definitions_of_Projective_Module). It says: “(2): M is a direct summand of a free module. (3): Every short exact sequence of the form 0 → X → Y → M → 0 splits”

**Sources:**

- [ProofWiki, Equivalence of Definitions of Projective Module](https://proofwiki.org/wiki/Equivalence_of_Definitions_of_Projective_Module)

### Defining flatness as exact tensoring preserves exactness under base change

**Remember:** Defining M flat when M ⊗<sub>R</sub> − preserves injections makes free modules, localizations, and colimits flat.

*True by definition.* Rank \#633. MSC 16D40 (Free, projective, and flat modules and ideals in associative algebras), 16E30, 13C11. arXiv math.RA, math.AC. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A right R-module M is flat if the tensor functor M ⊗<sub>R</sub> − preserves all short exact sequences of left R-modules (equivalently, preserves injective module maps). It is faithfully flat if M ⊗<sub>R</sub> − also reflects exactness.

**Problem.** Every projective module is flat, every localization S⁻¹R is flat over R, and by Lazard's theorem a module is flat if and only if it is a filtered direct limit of finitely generated free modules.

**How the definition helps.** Because tensoring is already right exact and commutes with direct sums and filtered colimits, testing left exactness immediately certifies free modules, projective summands, and direct limits as flat (our own). The hard structural work moves to proving Lazard's theorem (our own).

**Wikipedia:** [Flat module](https://en.wikipedia.org/wiki/Flat_module). It says: “Formally, a module M over a ring R is flat if taking the tensor product over R with M preserves exact sequences. A module is faithfully flat if taking the tensor product with a sequence produces an exact sequence if and only if the original sequence is exact.”

**Sources:**

- J.-P. Serre, Géométrie algébrique et géométrie analytique, Ann. Inst. Fourier 6 (1956)
- D. Lazard, Autour de la platitude, Bull. Soc. Math. France 97 (1969)

### Dualizing projectivity gives injectives, testable on ideals alone

**Remember:** Injectivity asks submodule maps to extend, and Baer's criterion reduces that check to left ideals of R.

*Makes the theorem clean to state or prove.* Rank \#1405. MSC 16D50 (Injective modules, self-injective associative rings), 16E30. arXiv math.RA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A left R-module Q is injective if every R-module map from a submodule of any module Y into Q extends to all of Y (equivalently, Q is a direct summand of every module containing it).

**Problem.** Baer's criterion: Q is injective if and only if every R-module map from a left ideal I ⊆ R into Q extends to R. In particular, an abelian group is injective as a ℤ-module if and only if it is divisible.

**How the definition helps.** Zorn's lemma extends a map maximally on Y; if the domain misses an element y, extending across the left ideal {r ∈ R : ry ∈ domain} closes the gap (our own). Over ℤ every ideal is nℤ, so extending n ↦ q means solving nx = q, making injectivity literally divisibility (our own).

**Wikipedia:** [Injective module](https://en.wikipedia.org/wiki/Injective_module). It says: “Specifically, if Q is a submodule of some other module, then it is already a direct summand of that module; also, given a submodule of a module Y, any module homomorphism from this submodule to Q can be extended to a homomorphism from all of Y to Q.”

**Sources:**

- R. Baer, Abelian groups that are direct summands of every containing abelian group, Bull. AMS 46 (1940)
- T. Y. Lam, Lectures on Modules and Rings (1999)

### Free modules keep only finite sums so extensions are unique

**Remember:** Restricting free modules to finitely supported maps S → R makes every S → M extend uniquely.

*Rules out counterexamples.* Rank \#1236. MSC 16D40 (Free, projective, and flat modules and ideals in associative algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Over a nonzero ring R with 1, the free module on a set S consists of the functions S → R that are nonzero at only finitely many points. So each element is a finite sum ∑ r<sub>s</sub> e<sub>s</sub>, where e<sub>s</sub> is 1 at s and 0 elsewhere.

**Problem.** For any R-module M, every function S → M extends uniquely to a linear map from the free module.

**How the definition helps.** A linear extension must send ∑ r<sub>s</sub> e<sub>s</sub> to ∑ r<sub>s</sub> m<sub>s</sub>, and this finite sum always makes sense, so the extension exists and is unique. Without finite support uniqueness fails (our own counterexample). The map from all integer sequences to their classes modulo finitely supported sequences kills every coordinate vector but not the all-ones sequence.

**Paper or page:** [Universal Property of Free Module on Set](https://proofwiki.org/wiki/Universal_Property_of_Free_Module_on_Set). It says: “Then there exists a unique R-module morphism”

**Sources:** none listed.

### Composition series make module length additive

**Remember:** Filtering M by simple quotients splices chains of A and M/A, making Jordan–Hölder length additive.

*True by definition.* Rank \#1183. MSC 16D10 (General module theory in associative algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A composition series of a module is a finite chain of submodules from 0 to the module whose successive quotients are simple. A simple module is nonzero and has no proper nonzero submodule. The length of the module is the number of steps, which is the same for every composition series by Jordan–Hölder.

**Problem.** If a submodule A and its quotient M/A have composition series, then M has length equal to the sum of their lengths.

**How the definition helps.** A series for A followed by the lift of a series for M/A is a composition series of M with both sets of steps (our own construction). The lifted steps have the original simple quotients by the third isomorphism theorem. Jordan–Hölder makes the count independent of the chosen series.

**Paper or page:** [Lemma 10.52.3.](https://stacks.math.columbia.edu/tag/00IV). It says: “then the length of M is the sum of the lengths of M′ and M″.”

**Sources:** none listed.

### A section splits a short exact sequence into a direct sum

**Remember:** A right inverse s to p: B → C witnesses B ≅ ker(p) ⊕ C immediately via b = (b − sp(b)) + sp(b).

*True by definition.* Rank \#1339. MSC 16D10 (General module theory in associative algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Let p: B → C be a surjective module map with kernel A. A section is a linear map s: C → B with p(s(c)) = c for every c, so each b has a C-part s(p(b)) inside B.

**Problem.** If s is a section of p, then B is isomorphic to A ⊕ C by an isomorphism carrying p to projection onto C.

**How the definition helps.** Writing b = (b − s(p(b))) + s(p(b)) splits b into a part in A, since p kills it, and a part in s(C) (our own formula). So b ↦ (b − s(p(b)), p(b)) is an isomorphism B → A ⊕ C. Its inverse sends (a, c) to a + s(c).

**Paper or page:** [Lemma 12.5.10.](https://stacks.math.columbia.edu/tag/010G). It says: “Given a morphism s : C → B right inverse to B → C”

**Sources:** none listed.

### Faithfully flat modules reflect exactness to make base-change descent work

**Remember:** Requiring M ⊗<sub>R</sub> − to reflect exactness (not just preserve it) prevents killing nonzero modules and drives descent.

*Rules out counterexamples.* Rank \#231. MSC 16D40 (Free, projective, and flat modules and ideals in associative algebras), 13C11. arXiv math.RA, math.AC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A right R-module M is faithfully flat if a sequence of left R-modules is exact if and only if its tensor product with M over R is exact.

**Problem.** For a faithfully flat R-module M, M ⊗<sub>R</sub> N = 0 implies N = 0, a map f is injective/surjective/bijective iff id<sub>M</sub> ⊗ f is, and faithful flatness makes descent across ring extensions faithful.

**How the definition helps.** Strengthening flatness from 'preserves exactness' to 'preserves and reflects exactness' rules out zero-killing flat modules like ℚ over ℤ (where ℚ ⊗\_ℤ ℤ/2ℤ = 0), making exactness checkable after base change by definition (our own). The work moves into characterizing faithful flatness via M ≠ M𝔪 at maximal ideals (our own).

**Wikipedia:** [Flat module](https://en.wikipedia.org/wiki/Flat_module). It says: “A module is faithfully flat if taking the tensor product with a sequence produces an exact sequence if and only if the original sequence is exact.”

**Sources:**

- H. Matsumura, Commutative Ring Theory (1986)

### Sums of simple modules stay semisimple under quotients

**Remember:** Defining semisimple as a sum (not direct) of simples makes any quotient sum of their images simple.

*True by definition.* Rank \#1075. MSC 16D60 (Simple and semisimple modules, primitive rings and ideals in associative algebras). arXiv math.RA, math.RT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Here a semisimple module is a sum, not necessarily direct, of simple submodules, those nonzero modules with no proper nonzero submodule.

**Problem.** Every quotient of a semisimple module is semisimple.

**How the definition helps.** The quotient map carries a sum of simple submodules onto the sum of their images (our own proof). Each image is simple or zero because the restricted kernel is either zero or the whole simple module. Hence the quotient is again a sum of simple submodules.

**Wikipedia:** [Semisimple module](https://en.wikipedia.org/wiki/Semisimple_module). It says: “If M is semisimple and N is a submodule, then N and M / N are also semisimple.”

**Sources:** none listed.

### The quotient property makes Hom(−, M) left exact

**Remember:** Factoring maps killing A uniquely through B/A identifies Hom(B/A, M) with maps vanishing on A.

*True by definition.* Rank \#3693. MSC 16D10 (General module theory in associative algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The quotient B/A, where elements differing by an element of the submodule A become equal, comes with a map q: B → B/A. Every linear map from B that kills A factors uniquely through q.

**Problem.** For any module M, composition with the quotient map identifies maps from B/A to M with maps from B to M vanishing on A. This is left exactness of Hom(−, M).

**How the definition helps.** The mapping property is exactly the claimed identification of maps. A map from B kills A exactly when its restriction to A is zero, which gives left exactness of Hom(−, M) (our own explanation). The work lies in proving the mapping property from the coset construction.

**Paper or page:** [Proposition 3.4.](https://math.uchicago.edu/~amathew/CRing.pdf). It says: “is a left-exact contravariant functor.”

**Sources:** none listed.

### The socle as sum of simples equals the intersection of essential submodules

**Remember:** Summing all simple submodules isolates the largest semisimple core and equals the intersection of all essential submodules.

*Makes the theorem clean to state or prove.* Rank \#6543. MSC 16D60 (Simple and semisimple modules, primitive rings and ideals in associative algebras), 16D50. arXiv math.RA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The socle soc(M) of a module M is the sum of all simple (minimal nonzero) submodules of M (taken to be 0 if none exist).

**Problem.** For any module M, soc(M) is the largest semisimple submodule of M and coincides with the intersection of all essential submodules of M; M is finitely cogenerated iff soc(M) is finitely generated and essential.

**How the definition helps.** Defining soc(M) as the sum of minimal submodules makes every essential submodule contain every simple submodule (since nonzero intersection forces containment), yielding soc(M) ⊆ ⋂ E immediately (our own). Proving the reverse inclusion uses Zorn's lemma to construct complements (our own).

**Wikipedia:** [Socle (mathematics)](https://en.wikipedia.org/wiki/Socle_%28mathematics%29). It says: “the socle of a module M over a ring R is defined to be the sum of the minimal nonzero submodules of M. It can be considered as a dual notion to that of the radical of a module. In set notation, soc(M)=∑N is a simple submodule of MN. Equivalently, soc(M)=⋂E is an essential submodule of ME.”

**Sources:**

- F. W. Anderson &amp; K. R. Fuller, Rings and Categories of Modules (2nd ed., 1992)

### Quaternion algebras match 4D central simple splitting to rational points on a conic

**Remember:** Defining (a, b)<sub>F</sub> by i² = a, j² = b, ij = −ji makes splitting to M₂(F) equivalent to ax² + by² = z² having a point.

*True by definition.* Rank \#1185. MSC 16H05 (Separable algebras (e.g., quaternion algebras, Azumaya algebras, etc.)), 16K20, 11R52. arXiv math.RA, math.NT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Over a field F (char ≠ 2), the quaternion algebra (a, b)<sub>F</sub> is the 4-dimensional central simple algebra generated by i, j with i² = a, j² = b, and ij = −ji (with nonzero a, b ∈ F).

**Problem.** Every 4-dimensional central simple algebra over F is a quaternion algebra, and (a, b)<sub>F</sub> ≅ M₂(F) if and only if the associated conic ax² + by² = z² has a nontrivial F-rational point (equivalently, the norm form is isotropic).

**How the definition helps.** Anticommutativity ij = −ji makes the reduced norm diagonal as N(t + xi + yj + zij) = t² − ax² − by² + abz², so zero divisors in (a, b)<sub>F</sub> correspond directly to nontrivial solutions of the norm conic (our own). The hard work lies in classifying rational points over number fields via Hilbert symbols and Hasse–Minkowski (our own).

**Wikipedia:** [Quaternion algebra](https://en.wikipedia.org/wiki/Quaternion_algebra), [Brauer group](https://en.wikipedia.org/wiki/Brauer_group). It says: “a quaternion algebra over a field F is a central simple algebra A over F that has dimension 4 over F... The conic is isomorphic to the projective line ℙ1(K) if and only if the corresponding quaternion algebra is isomorphic to the matrix algebra M(2,K).”

**Sources:**

- J. Voight, Quaternion Algebras (2021)

### Adjoining half-integer Hurwitz quaternions restores Euclidean division

**Remember:** Adding ½(1 + i + j + k) shrinks the covering radius below 1, turning Lipschitz quaternions into a Euclidean maximal order.

*Rules out counterexamples.* Rank \#4153. MSC 16H10 (Orders in separable algebras), 11R52, 11E25. arXiv math.RA, math.NT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The ring of Hurwitz quaternions consists of a + bi + cj + dk ∈ ℍ whose coordinates a, b, c, d are either all integers or all half-odd-integers (in ℤ + ½).

**Problem.** Unlike the integer Lipschitz quaternions (whose covering radius is 1), the Hurwitz quaternions form a maximal order with a left and right Euclidean division algorithm, yielding a conceptual proof of Lagrange's four-square theorem.

**How the definition helps.** Including the body-centered half-integer lattice point (½, ½, ½, ½) cuts the maximum distance to a lattice point in ℝ⁴ from 1 down to 1/√2 &lt; 1, making the norm of every remainder strictly smaller than the divisor's norm (our own). The work moves into deducing every prime p splits in the Hurwitz order, giving p as a sum of four squares (our own).

**Wikipedia:** [Hurwitz quaternion](https://en.wikipedia.org/wiki/Hurwitz_quaternion). It says: “a Hurwitz quaternion (or Hurwitz integer) is a quaternion whose components are either all integers or all half-integers... Hurwitz integers have the advantage over Lipschitz integers that it is possible to perform Euclidean division on them, obtaining a small remainder.”

**Sources:**

- A. Hurwitz, Vorlesungen über die Zahlentheorie der Quaternionen (1919)

### Commutative orders sit inside a unique maximal order of algebraic integers

**Remember:** Requiring a subring of a number field K to be a full ℤ-lattice nests every order inside the unique maximal order 𝒪<sub>K</sub>.

*Makes the theorem clean to state or prove.* Rank \#6076. MSC 16H15 (Commutative orders), 11R04. arXiv math.RA, math.NT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An order in an algebraic number field K is a subring 𝒪 ⊆ K that is a finitely generated ℤ-module containing a ℚ-basis of K (so ℚ𝒪 = K).

**Problem.** Unlike noncommutative algebras, a number field K has a unique maximal order—its ring of algebraic integers 𝒪<sub>K</sub>—which contains every other order 𝒪 ⊆ 𝒪<sub>K</sub> with finite index \[𝒪<sub>K</sub> : 𝒪\].

**How the definition helps.** In a commutative field K, sums and products of integral elements remain integral, so the set of all algebraic integers 𝒪<sub>K</sub> is itself a ring; since every order consists of integral elements, 𝒪<sub>K</sub> automatically dominates all of them (our own). The work lies in showing 𝒪<sub>K</sub> is finitely generated over ℤ using the discriminant of a separable trace pairing (our own).

**Wikipedia:** [Order (ring theory)](https://en.wikipedia.org/wiki/Order_%28ring_theory%29). It says: “in an algebraic number field F, where an order R is a subring of F that is a finitely-generated ℤ-module, which contains a rational basis of F, i.e., such that ℚR=F... If the integral closure S of R in A is an R-order then the integrality of every element of every R-order shows that S must be the unique maximal R-order in A.”

**Sources:**

- D. A. Cox, Primes of the Form x² + ny² (2nd ed., 2013)

### Wedderburn–Artin needs semisimple rings, not simple rings

**Remember:** Requiring every module to split into simples decomposes R into matrix rings over division rings.

*Rules out counterexamples.* Rank \#427. MSC 16K99 (Division rings and semisimple Artin rings), 16D60. arXiv math.RA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A unital ring is semisimple when every left module is a direct sum of simple modules, those nonzero with no proper nonzero submodule. A simple ring, one that is nonzero with no proper nonzero two-sided ideal, need not be semisimple.

**Problem.** The Wedderburn–Artin theorem says that every semisimple ring is a finite product of matrix rings over division rings. The simple ones among them are single matrix rings.

**How the definition helps.** Wedderburn–Artin works from the splitting of the ring, as a left module, into simple summands, which simplicity of two-sided ideals does not give. A product of several nonzero matrix rings has proper nonzero two-sided ideals. The Weyl algebra in characteristic zero is simple, but not semisimple and not a matrix ring over a division ring.

**nLab:** [Wedderburn-Artin theorem](https://ncatlab.org/nlab/show/Wedderburn-Artin+theorem). It says: “For example, the Weyl algebra is simple but not semisimple, and not isomorphic to a matrix algebra over a division ring.”

**Sources:**

- [J. H. M. Wedderburn, On Hypercomplex Numbers, Proceedings of the London Mathematical Society s2-6 (1908) 77–118](https://doi.org/10.1112/plms/s2-6.1.77)

### Semisimple R/J(R) defines semilocal rings with cancellation

**Remember:** Defining semilocal by R/J(R) being semisimple Artinian (not finitely many maximal ideals) preserves Bass's stable range 1.

*Rules out counterexamples.* Rank \#6155. MSC 16L30 (Noncommutative local and semilocal rings, perfect rings), 16D70, 51C05. arXiv math.RA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A ring R is semilocal if the quotient R/J(R) by its Jacobson radical is semisimple Artinian (a finite product of matrix rings over division rings).

**Problem.** Every semilocal ring has Bass stable range 1, giving cancellation of finitely generated modules (A ⊕ B ≅ A ⊕ C ⇒ B ≅ C when End(A) is semilocal), and coincides with having finitely many maximal ideals in the commutative case.

**How the definition helps.** Matrix rings Mₙ(F) over infinite fields have infinitely many maximal left ideals yet behave completely locally modulo J(R); defining semilocal via R/J(R) keeps the class Morita invariant and makes Chinese-remainder lifting work (our own). The hard work goes into Bass's stable-range theorem deriving cancellation from semilocal endomorphism rings (our own).

**Wikipedia:** [Semi-local ring](https://en.wikipedia.org/wiki/Semi-local_ring). It says: “a semi-local ring is a ring for which R/J(R) is a semisimple ring, where J(R) is the Jacobson radical of R... When R is a commutative ring, the converse implication is also true, and so the definition of semi-local for commutative rings is often taken to be "having finitely many maximal ideals".”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)

### Noncommutative local rings use maximal left ideals, so non-units form an ideal

**Remember:** Having a unique maximal left ideal forces all non-units into that ideal, making R/J(R) a division ring.

*Rules out counterexamples.* Rank \#528. MSC 16L30 (Noncommutative local and semilocal rings, perfect rings), 16N20, 51C05. arXiv math.RA, math.AC. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A unital ring is local when it has exactly one maximal left ideal, not merely one maximal two-sided ideal.

**Problem.** In a local ring the non-units form a two-sided ideal, and the quotient by it is a division ring. This ideal is the Jacobson radical, the intersection of all maximal left ideals.

**How the definition helps.** The unique maximal left ideal m is the Jacobson radical, which is a two-sided ideal. If x is not in m, then Rx lies in no maximal left ideal, so Rx = R and x has a left inverse (our own deduction). That left inverse is also outside m, so it has a left inverse too, and x is a unit (our own deduction). The two-sided version fails: 2×2 matrices over a field are simple, yet the two diagonal projections are non-units that sum to 1 (our own example).

**Wikipedia:** [Local ring](https://en.wikipedia.org/wiki/Local_ring). It says: “However, in the non-commutative case, having a unique maximal two-sided ideal is not equivalent to being local.”

**Sources:** none listed.

### Jacobson radical quotients preserve all simple modules

**Remember:** Defining J(R) as the annihilator of every simple module makes R and R/J(R) share the exact same simples.

*True by definition.* Rank \#356. MSC 16N20 (Jacobson radical, quasimultiplication). arXiv math.RA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Jacobson radical of a unital ring is the set of elements that act as zero on every simple left module, a nonzero module with no proper nonzero submodule.

**Problem.** A ring and its quotient by the Jacobson radical have the same simple modules under restriction. In particular, the quotient has zero Jacobson radical.

**How the definition helps.** Each simple module is killed by the radical, so its action factors through the quotient, and each simple quotient module restricts to a simple module (our own explanation). So both rings have the same simple modules, and only zero acts as zero on all of them in the quotient.

**nLab:** [Jacobson radical](https://ncatlab.org/nlab/show/Jacobson+radical). It says: “Given any ring R, the quotient R/J(R) is semiprimitive.”

**Sources:** none listed.

### Testing aRb ≠ 0 instead of ab ≠ 0 makes matrix rings prime

**Remember:** Requiring aRb ≠ 0 for nonzero a, b bridges noncommutativity so matrix rings over domains stay prime.

*Makes the theorem clean to state or prove.* Rank \#2502. MSC 16N60 (Prime and semiprime associative rings), 16D60. arXiv math.RA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A nonzero unital ring R is prime when, for any nonzero a and b, some r ∈ R gives arb ≠ 0.

**Problem.** Every simple ring, every primitive ring and every matrix ring over an integral domain is prime. A commutative ring is prime exactly when it is an integral domain.

**How the definition helps.** A primitive ring has a faithful simple module; pick v with bv ≠ 0, so Rbv is the whole module and a nonzero a cannot kill it (our own). Simple unital rings are primitive, and over a domain a matrix unit links nonzero entries of two matrices (our own). In a commutative ring, aRb = 0 exactly when ab = 0.

**Wikipedia:** [Prime ring](https://en.wikipedia.org/wiki/Prime_ring). It says: “This definition can be regarded as a simultaneous generalization of both integral domains and simple rings.”

**Sources:** none listed.

### Semiprimitive rings decompose as subdirect products of primitive rings

**Remember:** Requiring J(R) = 0 makes primitive ideals intersect to 0, splitting every semiprimitive ring into dense linear subrings.

*True by definition.* Rank \#4880. MSC 16N20 (Jacobson radical, quasimultiplication), 16D60. arXiv math.RA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A ring R is semiprimitive (or Jacobson semisimple) if its Jacobson radical vanishes: J(R) = 0.

**Problem.** Every semiprimitive ring is a subdirect product of primitive rings (hence embeds in a product of dense endomorphism rings of vector spaces over division rings), and an Artinian semiprimitive ring is semisimple.

**How the definition helps.** Because J(R) is the intersection of all left primitive ideals (annihilators of simple modules), setting J(R) = 0 makes the diagonal map R → ∏ R/P injective with surjective projections by definition (our own). The hard work moves into Jacobson's density theorem describing each primitive factor R/P (our own).

**Wikipedia:** [Semiprimitive ring](https://en.wikipedia.org/wiki/Semiprimitive_ring). It says: “a semiprimitive ring or Jacobson semisimple ring or J-semisimple ring is a ring whose Jacobson radical is zero... Semiprimitive rings can be understood as (possibly infinite) subdirect products of primitive rings, which are described by the Jacobson density theorem.”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)

### Quasiregularity extends the Jacobson radical seamlessly to non-unital rings

**Remember:** Defining x ∘ y = x + y − xy shifts multiplication by 1 − x, letting J(R) work verbatim in non-unital rings (rngs).

*True by definition.* Rank \#5863. MSC 16N20 (Jacobson radical, quasimultiplication), 16B99. arXiv math.RA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In any (possibly non-unital) ring R, the circle operation is x ∘ y = x + y − xy; an element x is right quasiregular if x ∘ y = 0 for some y ∈ R (in a unital ring, this means 1 − x has a right inverse 1 − y).

**Problem.** For any ring or rng R, the Jacobson radical J(R) is the unique largest right (and left) quasiregular ideal, making J(I) = I ∩ J(R) hold for every ideal I even when I lacks an identity.

**How the definition helps.** Shifting multiplication via x ↦ 1 − x conjugates (1 − x)(1 − y) = 1 into x + y − xy = 0, eliminating the constant 1 so the monoid law works purely inside non-unital ideals (our own). The work moves into proving that the sum of quasiregular one-sided ideals remains quasiregular and equals the intersection of modular maximal ideals (our own).

**Wikipedia:** [Quasiregular element](https://en.wikipedia.org/wiki/Quasiregular_element). It says: “An element x of a non-unital ring R is said to be right quasiregular if there exists y in R such that x+y−xy=0... If one writes x⋅y=x+y−xy, then this binary operation ⋅ is associative. In fact, in the unital case, the map (R,⋅)→(R,×);x↦1−x... is a monoid isomorphism.”

**Sources:**

- N. Jacobson, Structure of Rings (1956)

### Defining prime ideals by AB ⊆ P preserves primeness of quotients in matrix rings

**Remember:** Testing ideals AB ⊆ P (not elements ab ∈ P) makes P prime iff R/P is a prime ring, even when R/P has zero divisors.

*Rules out counterexamples.* Rank \#4327. MSC 16N60 (Prime and semiprime associative rings), 16D25. arXiv math.RA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A proper two-sided ideal P of a (possibly noncommutative) ring R is prime if for any two-sided ideals A, B of R, AB ⊆ P implies A ⊆ P or B ⊆ P (equivalently, aRb ⊆ P ⇒ a ∈ P or b ∈ P).

**Problem.** A two-sided ideal P is prime if and only if the quotient ring R/P is a prime ring, allowing Mₙ(k) to have prime zero ideal despite having nilpotent zero divisors.

**How the definition helps.** Replacing the elementwise test ab ∈ P (which defines the stricter notion of completely prime ideal) with the ideal-product test AB ⊆ P keeps every maximal two-sided ideal prime in noncommutative rings (our own). The work shifts to proving that prime ideals still satisfy Krull-type existence theorems via m-systems (our own).

**Wikipedia:** [Prime ring](https://en.wikipedia.org/wiki/Prime_ring), [Radical of a ring](https://en.wikipedia.org/wiki/Radical_of_a_ring). It says: “a nonzero ring R is a prime ring if for any two elements a and b of R, arb = 0 for all r in R implies that either a = 0 or b = 0. This definition can be regarded as a simultaneous generalization of both integral domains and simple rings.”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)

### Primitive ideals generalize maximal ideals to noncommutative rings

**Remember:** Defining a primitive ideal as Ann<sub>R</sub>(S) for simple S makes quotients primitive and their intersection J(R).

*True by definition.* Rank \#4661. MSC 16N20 (Jacobson radical, quasimultiplication), 16D60. arXiv math.RA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A left primitive ideal of a ring R is the annihilator Ann<sub>R</sub>(S) of some nonzero simple left R-module S; equivalently, the largest two-sided ideal contained in a maximal left ideal.

**Problem.** Every primitive ideal is a prime two-sided ideal, R/P is a left primitive ring iff P is left primitive, J(R) is the intersection of all left primitive ideals, and in commutative rings primitive ideals are precisely maximal ideals.

**How the definition helps.** Quotienting by Ann<sub>R</sub>(S) makes S a faithful simple module over R/P immediately, while taking the annihilator of a simple module replaces maximal ideals (which fail to capture simple modules in noncommutative rings) (our own). The work lies in Bergman's discovery that left primitive ideals need not be right primitive (our own).

**Wikipedia:** [Primitive ideal](https://en.wikipedia.org/wiki/Primitive_ideal). It says: “a left primitive ideal is the annihilator of a (nonzero) simple left module... Left and right primitive ideals are always two-sided ideals. Primitive ideals are prime. The quotient of a ring by a left primitive ideal is a left primitive ring. For commutative rings the primitive ideals are maximal”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)

### Uniform nilpotence I<sup>k</sup> = 0 separates nilpotent from mere nil ideals

**Remember:** Asking I<sup>k</sup> = 0 globally—not just elementwise nil—lifts idempotents and matches Artinian radicals.

*Rules out counterexamples.* Rank \#5318. MSC 16N40 (Nil and nilpotent radicals, sets, ideals, associative rings), 16P20. arXiv math.RA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** An ideal I of a ring R is nilpotent if Iᵏ = 0 for some positive integer k, meaning every product of k elements of I vanishes; it is merely nil if each individual element has some power equal to zero.

**Problem.** Over a left Artinian ring (and by Levitzki's theorem, over any left Noetherian ring), every nil one-sided ideal is nilpotent, and idempotents always lift modulo any nilpotent ideal.

**How the definition helps.** A single uniform bound Iᵏ = 0 lets finite polynomial formulas lift idempotents from R/I to R step by step across I/I², …, Iᵏ⁻¹/Iᵏ (our own). Demanding global Iᵏ = 0 rules out non-nilpotent nil ideals in non-Noetherian rings, where Levitzki's theorem and Köthe's conjecture live (our own).

**Wikipedia:** [Nilpotent ideal](https://en.wikipedia.org/wiki/Nilpotent_ideal). It says: “An ideal I of a ring R is said to be a nilpotent ideal if there exists a natural number k such that Iᵏ = 0. The notion of a nilpotent ideal is much stronger than that of a nil ideal in many classes of rings. There are, however, instances when the two notions coincide—this is exemplified by Levitzky's theorem.”

**Sources:**

- J. Levitzki, On multiplicative systems, Compositio Math. 8 (1950)
- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)

### Descending chain condition gives Artinian modules minimal submodules

**Remember:** Forcing descending submodule chains to stabilize yields minimal submodules and closes Artinianity under extensions.

*True by definition.* Rank \#2890. MSC 16P20 (Artinian rings and modules (associative rings and algebras)), 16D10. arXiv math.RA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A module M is Artinian if every descending chain M₁ ⊇ M₂ ⊇ ⋯ of submodules eventually stabilizes (equivalently, every nonempty family of submodules has a minimal element).

**Problem.** Artinianity passes to submodules, quotients, and extensions (so finitely generated modules over an Artinian ring have finite length), and every nonzero Artinian module has a simple submodule.

**How the definition helps.** Equating DCC with the minimal-element property produces a minimal nonzero (hence simple) submodule immediately and traps chains inside submodules and quotients simultaneously to prove extension closure (our own). The hard work moves into showing that Artinian unital rings are automatically Noetherian (Hopkins–Levitzki) (our own).

**Wikipedia:** [Artinian module](https://en.wikipedia.org/wiki/Artinian_module). It says: “an Artinian module is a module that satisfies the descending chain condition on its poset of submodules... If M is an Artinian R-module, then so is any submodule and any quotient of M. The converse also holds: If M is any R-module and N any Artinian submodule such that M/N is Artinian, then M is Artinian.”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)

### Noetherian modules equate ACC with every submodule being finitely generated

**Remember:** Stabilizing ascending chains equates to every submodule being finitely generated, driving Noetherian induction.

*True by definition.* Rank \#2228. MSC 16P40 (Noetherian rings and modules (associative rings and algebras)), 16D10. arXiv math.RA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A module M over a ring R is Noetherian if it satisfies the ascending chain condition on submodules (equivalently, every submodule of M is finitely generated, or every nonempty set of submodules has a maximal element).

**Problem.** Over a left Noetherian ring, every finitely generated module is Noetherian (and finitely presented), and Hilbert's basis theorem lifts left Noetherianity from R to R\[x\].

**How the definition helps.** If a submodule N were not finitely generated, picking elements outside successive finitely generated submodules builds a strictly ascending infinite chain; conversely, the union of any chain is finitely generated and traps the chain at a finite step (our own). The hard work moves into proving noncommutative extensions (Ore extensions, enveloping algebras) stay Noetherian (our own).

**Wikipedia:** [Noetherian module](https://en.wikipedia.org/wiki/Noetherian_module). It says: “a Noetherian module is a module that satisfies the ascending chain condition on its submodules, where the submodules are partially ordered by inclusion. Historically, Hilbert was the first mathematician to work with the properties of finitely generated submodules.”

**Sources:**

- K. R. Goodearl &amp; R. B. Warfield, An Introduction to Noncommutative Noetherian Rings (2nd ed., 2004)

### Finite simple rings are completely classified as matrices over finite fields

**Remember:** Finiteness automatically supplies DCC and forces the division ring commutative, pinning every finite simple ring to Mₙ(𝔽<sub>q</sub>).

*Makes the theorem clean to state or prove.* Rank \#2692. MSC 16P10 (Finite rings and finite-dimensional associative algebras), 16K20. arXiv math.RA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A finite ring is a ring with finitely many elements; a finite simple ring is a nonzero finite ring with no proper nonzero two-sided ideals.

**Problem.** Every finite simple ring is isomorphic to Mₙ(𝔽<sub>q</sub>) for a unique integer n ≥ 1 and prime power q, and every finite ring splits as a direct product of rings of prime-power order.

**How the definition helps.** Finite cardinality guarantees the descending chain condition for free, so Wedderburn–Artin yields Mₙ(D) for a finite division ring D, and Wedderburn's little theorem collapses D to a finite field 𝔽<sub>q</sub> (our own). The hard work shifts to classifying non-semisimple finite rings of prime-power order (our own).

**Wikipedia:** [Finite ring](https://en.wikipedia.org/wiki/Finite_ring). It says: “it has been known since 1907 that any finite simple ring is isomorphic to the ring Mn(𝔽q) – the n-by-n matrices over a finite field of order q (as a consequence of Wedderburn's theorems, described below).”

**Sources:**

- B. R. McDonald, Finite Rings with Identity (1974)

### Dedekind-finite rings force every one-sided inverse to be two-sided

**Remember:** Requiring ab = 1 ⇒ ba = 1 rules out infinite shift operators and holds in every Noetherian, commutative, or finite ring.

*Rules out counterexamples.* Rank \#7822. MSC 16P70 (Chain conditions on other classes of submodules, ideals, subrings, etc.; coherence (associative rings and algebras)), 16U60. arXiv math.RA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A unital ring R is Dedekind-finite (or directly finite) if ab = 1 implies ba = 1 for all a, b ∈ R; it is stably finite if every matrix ring Mₙ(R) is Dedekind-finite.

**Problem.** Every commutative, finite, left Noetherian, or finite-dimensional ring is stably finite, whereas the endomorphism ring of an infinite-dimensional vector space fails Dedekind-finiteness via left/right shift operators.

**How the definition helps.** Banning asymmetric inverses ab = 1 ≠ ba directly rules out proper isomorphic direct summands R ≅ R ⊕ K (which occur whenever ba is a nontrivial idempotent), and in a left Noetherian ring ab = 1 forces ker(·bⁿ) to stabilize and collapse ba = 1 (our own). The hard work lies in Kaplansky's direct finiteness conjecture for group rings k\[G\] (our own).

**Wikipedia:** [Dedekind-finite ring](https://en.wikipedia.org/wiki/Dedekind-finite_ring). It says: “a ring is said to be a Dedekind-finite ring (also called directly finite rings and Von Neumann finite rings) if ab = 1 implies ba = 1 for any two ring elements a and b. In other words, all one-sided inverses in the ring are two-sided. Numerous examples of Dedekind-finite rings include commutative rings, finite rings, and Noetherian rings.”

**Sources:**

- T. Y. Lam, Lectures on Modules and Rings (1999)

### Hopfian and co-Hopfian definitions turn ACC and DCC into one-line bijections

**Remember:** Making surjective (or injective) endomorphisms automorphisms turns ACC into Hopfian and DCC into co-Hopfian.

*True by definition.* Rank \#7979. MSC 16P70 (Chain conditions on other classes of submodules, ideals, subrings, etc.; coherence (associative rings and algebras)), 16P20, 16P40. arXiv math.RA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A module M is Hopfian if every surjective endomorphism M → M is an isomorphism, and co-Hopfian if every injective endomorphism M → M is an isomorphism.

**Problem.** Every Noetherian module is Hopfian, every Artinian module is co-Hopfian, and every finitely generated module over a commutative ring is Hopfian (Vasconcelos).

**How the definition helps.** For a surjective endomorphism f of a Noetherian module, the ascending chain ker(f) ⊆ ker(f²) ⊆ ⋯ stabilizes at ker(fⁿ) = ker(f<sup>n+1</sup>); surjectivity writes any x ∈ ker(f) as fⁿ(y), giving f<sup>n+1</sup>(y) = 0 hence x = 0 in two lines (our own). Dually, DCC on im(fⁿ) proves Artinian modules are co-Hopfian (our own).

**Wikipedia:** [Hopfian object](https://en.wikipedia.org/wiki/Hopfian_object). It says: “a hopfian object is an object A such that any epimorphism of A onto A is necessarily an automorphism. The dual notion is that of a cohopfian object, which is an object B such that every monomorphism from B into B is necessarily an automorphism.”

**Sources:**

- W. V. Vasconcelos, On finitely generated flat modules, Trans. AMS 138 (1969)

### Finite central generation kills every alternating polynomial of higher degree

**Remember:** Spanning R by n generators over Z(R) makes every alternating multilinear polynomial of degree &gt; n vanish by pigeonhole.

*True by definition.* Rank \#6864. MSC 16R20 (Semiprime p.i. rings, rings embeddable in matrices over commutative rings), 16R10. arXiv math.RA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A ring R is centrally finite (or module-finite over its center) if R is finitely generated by n elements as a module over its center Z(R).

**Problem.** Every ring generated by n elements over its center satisfies every alternating multilinear polynomial of degree &gt; n (in particular s<sub>n+1</sub> = 0), and is therefore automatically a PI-ring.

**How the definition helps.** Expanding each of the n + 1 arguments in the n central generators pulls scalars outside by multilinearity, and by the pigeonhole principle every resulting term repeats a generator, which kills any alternating polynomial in one line (our own). The hard work in Amitsur–Levitzki is sharpening this trivial bound n² + 1 for Mₙ down to the optimal 2n (our own).

**Wikipedia:** [Polynomial identity ring](https://en.wikipedia.org/wiki/Polynomial_identity_ring). It says: “If a ring is finitely generated by n elements as a module over its center then it satisfies every alternating multilinear polynomial of degree larger than n. In particular it satisfies sN for N &gt; n and therefore it is a PI-ring.”

**Sources:**

- L. H. Rowen, Polynomial Identities in Ring Theory (1980)

### Inverting \|G\| lets averaging split every finite group-algebra module

**Remember:** When char(k) ∤ \|G\|, averaging any linear projection over G by 1/\|G\| makes it G-equivariant, splitting every k\[G\]-module.

*Rules out counterexamples.* Rank \#1640. MSC 16S34 (Group rings), 20C05. arXiv math.RA, math.RT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A finite group algebra k\[G\] is non-modular when the group order \|G\| is invertible in the field k (that is, char(k) does not divide \|G\|).

**Problem.** If char(k) ∤ \|G\|, then k\[G\] is semisimple: every representation of G over k decomposes as a direct sum of irreducible representations (Maschke's theorem).

**How the definition helps.** Given a subrepresentation W ⊆ V and any k-linear projection π: V → W, its G-average π̄(v) = (1/\|G\|) ∑ g π(g⁻¹v) is still a projection onto W and commutes with G, so ker(π̄) is a G-invariant complement (our own). When char(k) divides \|G\|, averaging fails and the augmentation ideal does not split off from k\[G\].

**Wikipedia:** [Maschke's theorem](https://en.wikipedia.org/wiki/Maschke%27s_theorem). It says: “when the theorem applies, any representation is a direct sum of irreducible pieces (constituents).”

**Sources:**

- C. W. Curtis and I. Reiner, Representation Theory of Finite Groups and Associative Algebras (1962)

### Matrix rings mirror every two-sided ideal of their base ring

**Remember:** Matrix units E<sub>ij</sub> isolate any single entry of a matrix, forcing every two-sided ideal of M<sub>n</sub>(R) to equal M<sub>n</sub>(I).

*True by definition.* Rank \#2054. MSC 16S50 (Endomorphism rings; matrix rings), 16D25. arXiv math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For any unital ring R and n ≥ 1, the full matrix ring M<sub>n</sub>(R) consists of n × n matrices over R with matrix addition and multiplication; it is spanned over R by the matrix units E<sub>ij</sub> satisfying E<sub>ij</sub> E<sub>kl</sub> = δ<sub>jk</sub> E<sub>il</sub>.

**Problem.** Every two-sided ideal of M<sub>n</sub>(R) has the form M<sub>n</sub>(I) for a unique two-sided ideal I of R; in particular, M<sub>n</sub>(D) is a simple ring whenever D is a division ring.

**How the definition helps.** Sandwiching a matrix A between matrix units gives E<sub>pi</sub> A E<sub>jq</sub> = a<sub>ij</sub> E<sub>pq</sub>, isolating any entry a<sub>ij</sub> into any matrix slot inside a two-sided ideal (our own). Hence the ideal is uniquely determined by the set I of entries appearing in its matrices. Without a 1 in R, matrix units may fail to lie in M<sub>n</sub>(R) and the correspondence can break.

**Wikipedia:** [Matrix ring](https://en.wikipedia.org/wiki/Matrix_ring). It says: “The set of all n × n matrices with entries in R is a matrix ring denoted Mn(R)”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2001)

### Requiring x² = x makes Boolean rings commutative and equivalent to Boolean algebras

**Remember:** Demanding x² = x for every element forces 2x = 0 and xy = yx, identifying Boolean rings with rings of clopen functions.

*True by definition.* Rank \#2572. MSC 16S60 (Associative rings of functions, subdirect products, sheaves of rings), 06E20, 16U40. arXiv math.RA, math.LO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Boolean ring is a ring R in which every element is idempotent: x² = x for all x ∈ R.

**Problem.** Every Boolean ring has characteristic 2, is commutative, is canonically equivalent to a Boolean algebra, and embeds as continuous 𝔽<sub>2</sub>-valued functions on its Stone space.

**How the definition helps.** Expanding (x + x)² = x + x yields 2x = 0 immediately, and expanding (x + y)² = x + y then forces xy + yx = 0, so xy = yx (our own). Defining meet as xy and symmetric difference as x + y gives the Boolean algebra equivalence directly. Representing every Boolean ring by clopen sets of its prime spectrum (Stone's theorem) uses Zorn's lemma.

**Wikipedia:** [Boolean ring](https://en.wikipedia.org/wiki/Boolean_ring). It says: “a Boolean ring R is a ring for which x2 = x for all x in R, that is, a ring that consists of only idempotent elements.”

**Sources:**

- M. H. Stone, The theory of representations for Boolean algebras, Trans. AMS 40 (1936)

### Termination plus local confluence forces unique normal forms (Newman)

**Remember:** Combining termination with local confluence lets Well-founded induction upgrade local joins to unique normal forms.

*Makes the theorem clean to state or prove.* Rank \#4638. MSC 16S15 (Finite generation, finite presentability, normal forms (diamond lemma, term-rewriting)), 68Q42, 08A50. arXiv math.RA, cs.LO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A rewriting system is terminating if every reduction sequence ends, locally confluent if any one-step fork x → y and x → z rejoins, and confluent if arbitrary multi-step forks rejoin.

**Problem.** Every terminating, locally confluent rewriting system is confluent, so every term reduces to a unique normal form.

**How the definition helps.** Termination enables Noetherian induction: resolve the first fork by local confluence, then apply the induction hypothesis to the strictly smaller terms below it (our own). Checking finite single-step overlaps thus replaces checking arbitrary multi-step derivations. In associative algebras, the remaining work is orienting relations into a terminating order and resolving overlaps.

**Wikipedia:** [Newman's lemma](https://en.wikipedia.org/wiki/Newman%27s_lemma). It says: “It states that local confluence is a sufficient condition for confluence, provided that the system is also terminating.”

**Sources:**

- M. H. A. Newman, On theories with a combinatorial definition of 'equivalence', Ann. Math. 43 (1942)

### The augmentation ideal isolates group abelianization and cohomology

**Remember:** Taking the kernel I of ∑ r<sub>g</sub> g ↦ ∑ r<sub>g</sub> gives a free R-basis {g − 1} whose quotient I/I² recovers G/\[G, G\].

*True by definition.* Rank \#3535. MSC 16S34 (Group rings), 20C05. arXiv math.RA, math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a group ring R\[G\], the augmentation map ε: R\[G\] → R sends ∑ r<sub>g</sub> g to ∑ r<sub>g</sub>, and its kernel I = ker(ε) is the augmentation ideal, freely spanned over R by {g − 1 : g ∈ G \\ {1}}.

**Problem.** In ℤ\[G\], the quotient I/I² is naturally isomorphic to the abelianization G/\[G, G\], and resolving ℤ = ℤ\[G\]/I computes group cohomology.

**How the definition helps.** Because (g − 1)(h − 1) = (gh − 1) − (g − 1) − (h − 1) lies in I², the map g ↦ (g − 1) + I² is automatically a group homomorphism into the abelian group I/I² (our own). Sending g − 1 to the coset of g in G/\[G, G\] gives the inverse on the free basis {g − 1}. Higher quotients Iⁿ/Iⁿ⁺¹ enter Fox calculus and dimension subgroups.

**Wikipedia:** [Augmentation ideal](https://en.wikipedia.org/wiki/Augmentation_ideal). It says: “The augmentation ideal A is the kernel of ε and is therefore a two-sided ideal in R\[G\]. A is generated by the differences g−g′ of group elements. Equivalently, it is also generated by {g−1:g∈G}, which is a basis for A as a free R-module.”

**Sources:**

- D. S. Passman, The Algebraic Structure of Group Rings (1977)

### Laurent polynomials invert the indeterminate to turn shifts into units

**Remember:** Adjoining negative powers X⁻¹ to F\[X\] yields F\[X, X⁻¹\] = F\[ℤ\], making monomial shifts invertible units.

*True by definition.* Rank \#1630. MSC 16S36 (Ordinary and skew polynomial rings and semigroup rings), 16S85. arXiv math.RA, math.AC. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Laurent polynomial ring R\[X, X⁻¹\] consists of finite sums ∑<sub>k∈ℤ</sub> a<sub>k</sub> X<sup>k</sup> with coefficients in R, obtained by localizing R\[X\] at the powers of X (equivalently, the group ring R\[ℤ\]).

**Problem.** Every unit of F\[X, X⁻¹\] over a domain F is a monomial cX<sup>k</sup>, and F\[X, X⁻¹\] is a PID whose modules classify pairs of a vector space and an invertible linear operator.

**How the definition helps.** Allowing negative exponents makes X invertible so multiplication by Xⁿ is a degree-shifting bijection, while keeping sums finite preserves degree bounds on products (our own). As a localization of the PID F\[X\], F\[X, X⁻¹\] automatically inherits the PID property and its ideals come from ideals of F\[X\] not divisible by X.

**Wikipedia:** [Laurent polynomial](https://en.wikipedia.org/wiki/Laurent_polynomial). It says: “Laurent polynomials in X form a ring denoted 𝔽\[X,X−1\]. They differ from ordinary polynomials in that they may have terms of negative degree.”

**Sources:**

- S. Lang, Algebra (2002)

### Dorroh unitization embeds every rng as an ideal of a unital ring

**Remember:** Adjoining ℤ to a rng R via (n, r)(m, s) = (nm, ns + mr + rs) makes R an ideal of a unital ring.

*True by definition.* Rank \#8437. MSC 16S70 (Extensions of associative rings by ideals), 16D25. arXiv math.RA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A rng is a ring that need not have an identity. The Dorroh extension of a rng R is ℤ × R with componentwise addition and product (n₁, r₁)(n₂, r₂) = (n₁n₂, n₁r₂ + n₂r₁ + r₁r₂).

**Problem.** Every rng is an ideal in a ring with 1, namely its Dorroh extension.

**How the definition helps.** By the product formula, (1, 0) is an identity, and multiplying (0, r) by any pair on either side gives a pair (0, r′) (our own). So the pairs (0, r) form an ideal. The map r ↦ (0, r) preserves sums and products, so this ideal is a copy of R.

**Wikipedia:** [Rng (algebra)](https://en.wikipedia.org/wiki/Rng_%28algebra%29). It says: “Every rng is an ideal in some ring, and every ideal of a ring is a rng.”

**Sources:**

- [J. L. Dorroh, Concerning adjunctions to algebras, Bulletin of the American Mathematical Society 38 (1932) 85–88](https://doi.org/10.1090/S0002-9904-1932-05333-2)

### Finiteness collapses every finite division ring into a commutative field (Wedderburn)

**Remember:** In a finite division ring, the class equation for D× collides with cyclotomic divisibility unless dim<sub>Z(D)</sub> D = 1.

*Rules out counterexamples.* Rank \#1873. MSC 16U80 (Generalizations of commutativity (associative rings and algebras)), 16K20. arXiv math.RA, math.NT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A finite division ring D is a finite associative ring in which every nonzero element is invertible; its center F = Z(D) is a finite field of order q, and \|D\| = qⁿ.

**Problem.** Every finite division ring (and hence every finite domain) is a commutative field (Wedderburn's little theorem).

**How the definition helps.** Counting conjugacy classes of D× by centralizer sizes yields qⁿ − 1 = (q − 1) + ∑ (qⁿ − 1)/(q<sup>d<sub>i</sub></sup> − 1) with proper divisors d<sub>i</sub> \| n (our own). The cyclotomic polynomial Φ<sub>n</sub>(q) divides both qⁿ − 1 and every quotient (qⁿ − 1)/(q<sup>d<sub>i</sub></sup> − 1), so it must divide q − 1, contradicting \|Φ<sub>n</sub>(q)\| &gt; q − 1 for n &gt; 1. For finite domains, injectivity of left multiplication forces invertibility first.

**Wikipedia:** [Wedderburn's little theorem](https://en.wikipedia.org/wiki/Wedderburn%27s_little_theorem). It says: “Wedderburn's little theorem states that every finite division ring is a field; thus, every finite domain is a field.”

**Sources:**

- J. H. M. Wedderburn, A theorem on finite algebras, Trans. AMS 6 (1905)

### A Euclidean division norm makes every ideal principal and computes GCDs

**Remember:** A well-ordered division norm lets a minimum-norm element generate any ideal and drives Euclid's algorithm.

*True by definition.* Rank \#227. MSC 16U30 (Divisibility, noncommutative UFDs), 13F07. arXiv math.RA, math.NT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Euclidean domain is an integral domain R with a function ν: R \\ {0} → ℕ such that for any a ∈ R and nonzero b ∈ R, there exist q, r ∈ R with a = bq + r and either r = 0 or ν(r) &lt; ν(b).

**Problem.** Every Euclidean domain is a principal ideal domain (and hence a UFD), and the Euclidean algorithm computes greatest common divisors and Bézout coefficients in finitely many steps.

**How the definition helps.** Pick a nonzero element b of minimal ν-value in a nonzero ideal I; dividing any a ∈ I by b leaves a remainder r ∈ I with ν(r) &lt; ν(b), forcing r = 0 so I = (b) (our own). Iterating division strictly decreases ν in ℕ and terminates at the GCD. Non-Euclidean PIDs like ℤ\[(1 + √−19)/2\] show why minimality is strictly stronger than principality.

**Wikipedia:** [Euclidean domain](https://en.wikipedia.org/wiki/Euclidean_domain). It says: “in any Euclidean domain, one can apply the Euclidean algorithm to compute the greatest common divisor of any two elements. In particular, the greatest common divisor of any two elements exists and can be written as a linear combination of them (Bézout's identity).”

**Sources:**

- M. Artin, Algebra (2011)

### Ring commutators \[a, b\] = ab − ba turn every associative ring into a Lie ring

**Remember:** Defining \[a, b\] = ab − ba makes associativity cancel all Jacobi terms, turning every associative ring Lie.

*True by definition.* Rank \#213. MSC 16U80 (Generalizations of commutativity (associative rings and algebras)), 17B60. arXiv math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The ring commutator of two elements a, b in an associative ring R is \[a, b\] = ab − ba.

**Problem.** Under the bracket \[a, b\] = ab − ba, every associative ring becomes a Lie ring, and each inner commutator map \[a, −\] is a derivation of R.

**How the definition helps.** Expanding \[\[a, b\], c\] + \[\[b, c\], a\] + \[\[c, a\], b\] produces twelve triple products that cancel in six opposite pairs purely by associativity (our own). Likewise, \[a, bc\] = \[a, b\]c + b\[a, c\] holds by adding and subtracting bac. Conversely, Ado's and PBW theorems show every Lie algebra embeds inside the commutator Lie algebra of an associative algebra.

**Wikipedia:** [Commutator](https://en.wikipedia.org/wiki/Commutator). It says: “the commutator gives an indication of the extent to which a certain binary operation fails to be commutative. There are different definitions used in group theory and ring theory.”

**Sources:**

- I. N. Herstein, Topics in Ring Theory (1969)

### Central idempotents split rings into direct products

**Remember:** A central idempotent e = e² turns 1 = e + (1 − e) into an exact ring splitting R ≅ eR × (1 − e)R.

*True by definition.* Rank \#409. MSC 16U40 (Idempotent elements (associative rings and algebras)), 16D70. arXiv math.RA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An element e of a unital ring R is idempotent if e² = e, and central if er = re for all r ∈ R. More generally, pairwise orthogonal idempotents e₁, …, eₙ summing to 1 decompose R into Peirce components eᵢReⱼ.

**Problem.** Direct-product decompositions R ≅ R₁ × ⋯ × Rₙ correspond bijectively to decompositions of 1 as a sum of pairwise orthogonal central idempotents e₁ + ⋯ + eₙ = 1.

**How the definition helps.** Because e² = e and e is central, e(1 − e) = 0 and both eR and (1 − e)R are two-sided ideals with identities e and 1 − e that annihilate each other (our own). The ring-splitting theorem becomes a one-line identity r = er + (1 − e)r, with deeper work moved to lifting idempotents modulo ideals (our own).

**Wikipedia:** [Idempotent (ring theory)](https://en.wikipedia.org/wiki/Idempotent_%28ring_theory%29), [Peirce decomposition](https://en.wikipedia.org/wiki/Peirce_decomposition). It says: “In ring theory, a branch of mathematics, an idempotent element or simply idempotent of a ring is an element a such that a² = a. A Peirce decomposition is a decomposition of an algebra as a sum of eigenspaces of commuting idempotent elements.”

**Sources:**

- B. Peirce, Linear Associative Algebra (1870)
- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)

### Prime divisibility p \| ab ⇒ p \| a or p \| b makes factorizations unique

**Remember:** Defining prime elements by p \| ab ⇒ p \| a or p \| b lets induction cancel matching factors one by one to prove uniqueness.

*True by definition.* Rank \#1003. MSC 16U30 (Divisibility, noncommutative UFDs), 13F15. arXiv math.RA, math.NT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A nonzero nonunit p in an integral domain is prime if p \| ab implies p \| a or p \| b, whereas it is irreducible if p = ab implies a or b is a unit.

**Problem.** Whenever a nonzero nonunit can be written as a product of prime elements, that factorization is unique up to order and units; thus an atomic domain is a UFD if and only if every irreducible element is prime.

**How the definition helps.** Given p<sub>1</sub>⋯p<sub>m</sub> = q<sub>1</sub>⋯q<sub>n</sub>, primality of p<sub>1</sub> forces p<sub>1</sub> to divide some q<sub>j</sub>; irreducibility of q<sub>j</sub> makes them associates, so cancellation reduces the length by one (our own). Separating primality from irreducibility immediately exposes why ℤ\[√−5\] fails unique factorization: 2 is irreducible yet divides (1 + √−5)(1 − √−5) without dividing either factor.

**Wikipedia:** [Prime element](https://en.wikipedia.org/wiki/Prime_element). It says: “Care should be taken to distinguish prime elements from irreducible elements, a concept that is the same in unique factorization domains but not the same in general.”

**Sources:**

- D. S. Dummit and R. M. Foote, Abstract Algebra (2004)

### Four Penrose involution equations make the pseudoinverse unique in any \*-ring

**Remember:** Imposing aba = a, bab = b, (ab)\* = ab, and (ba)\* = ba pins down a unique Moore–Penrose inverse giving minimum-norm solutions.

*True by definition.* Rank \#1581. MSC 16U90 (Generalized inverses (associative rings and algebras)), 15A09, 16W10. arXiv math.RA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In a \*-ring, the Moore–Penrose inverse a⁺ of a is an element satisfying aa⁺a = a, a⁺aa⁺ = a⁺, (aa⁺)\* = aa⁺, and (a⁺a)\* = a⁺a.

**Problem.** Whenever a Moore–Penrose inverse exists in a \*-ring, it is unique; over real or complex matrices, A⁺ always exists and yields the unique minimum-norm least-squares solution to Ax = b.

**How the definition helps.** Given two solutions b and c, alternating the four equations gives b = bab = b(ab)\* = bb\*a\* = bb\*(aca)\* = bb\*a\*c\*a\* = bc\*a\* = (ba)\*c\*a\* = a\*b\*a\*c\*a\* = a\*c\*a\* = (ca)\*a\* = caa⁺ = c in one algebraic chain (our own). Symmetry of AA⁺ and A⁺A makes them orthogonal projections onto the range and row space. Existence over matrices follows from singular value decomposition.

**Wikipedia:** [Moore–Penrose inverse](https://en.wikipedia.org/wiki/Moore%E2%80%93Penrose_inverse). It says: “A common use of the pseudoinverse is to compute a "best fit" (least squares) approximate solution to a system of linear equations that lacks an exact solution ... Another use is to find the minimum (Euclidean) norm solution to a system of linear equations with multiple solutions.”

**Sources:**

- R. Penrose, A generalized inverse for matrices, Proc. Cambridge Philos. Soc. 51 (1955)

### Peirce decomposition turns any idempotent into a 2×2 block ring splitting

**Remember:** Writing x = exe + ex(1−e) + (1−e)xe + (1−e)x(1−e) splits any ring with an idempotent into a 2×2 generalized matrix ring.

*True by definition.* Rank \#4815. MSC 16U40 (Idempotent elements (associative rings and algebras)), 16S50, 16D70. arXiv math.RA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For an idempotent e (e² = e) in a unital ring A, the two-sided Peirce decomposition writes A = eAe ⊕ eA(1 − e) ⊕ (1 − e)Ae ⊕ (1 − e)A(1 − e), and similarly A = ⨁<sub>i,j</sub> e<sub>i</sub> A e<sub>j</sub> for orthogonal idempotents summing to 1.

**Problem.** Every unital ring with a complete set of n orthogonal idempotents is isomorphic to a generalized n × n matrix ring (Morita context), isolating diagonal corner rings e<sub>i</sub> A e<sub>i</sub>.

**How the definition helps.** Multiplying on left and right by 1 = e + (1 − e) gives the sum decomposition in one line, and e(1 − e) = 0 forces the four summands to be direct and multiply exactly like 2 × 2 matrices (our own). When e is central, the off-diagonal pieces vanish and A splits as a direct product of rings. Analyzing the corner rings e<sub>i</sub> A e<sub>i</sub> drives Wedderburn and Artin algebra theory.

**Wikipedia:** [Peirce decomposition](https://en.wikipedia.org/wiki/Peirce_decomposition). It says: “If e is an idempotent element (e2 = e) of an associative algebra A, the two-sided Peirce decomposition of A given the single idempotent e is the direct sum of eAe, eA(1 − e), (1 − e)Ae, and (1 − e)A(1 − e).”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2001)

### Orthogonal idempotents decompose a ring into projective left-ideal summands

**Remember:** Idempotents with e<sub>i</sub> e<sub>j</sub> = 0 and ∑ e<sub>i</sub> = 1 split R = ⨁ Re<sub>i</sub> directly into projective summands, primitive iff indecomposable.

*True by definition.* Rank \#918. MSC 16U40 (Idempotent elements (associative rings and algebras)), 16D40. arXiv math.RA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Idempotents e<sub>1</sub>, …, e<sub>n</sub> in a ring R are mutually orthogonal if e<sub>i</sub> e<sub>j</sub> = 0 for i ≠ j, and complete if ∑ e<sub>i</sub> = 1; an idempotent e is primitive if it is not a sum of two nonzero orthogonal idempotents.

**Problem.** Direct-sum decompositions R = L<sub>1</sub> ⊕ ⋯ ⊕ L<sub>n</sub> into left ideals correspond bijectively to complete sets of orthogonal idempotents, and L<sub>i</sub> = Re<sub>i</sub> is indecomposable precisely when e<sub>i</sub> is primitive.

**How the definition helps.** Writing 1 = ∑ e<sub>i</sub> with e<sub>i</sub> ∈ L<sub>i</sub> forces e<sub>i</sub> e<sub>j</sub> = δ<sub>ij</sub> e<sub>i</sub> and L<sub>i</sub> = Re<sub>i</sub> immediately, and conversely any orthogonal decomposition of 1 projects R onto the direct summands Re<sub>i</sub> (our own). Because Re<sub>i</sub> is a summand of R, every Re<sub>i</sub> is projective. Lifting orthogonal idempotents modulo nil ideals transfers decompositions from R/J(R) to R.

**Wikipedia:** [Idempotent (ring theory)](https://en.wikipedia.org/wiki/Idempotent_%28ring_theory%29). It says: “an idempotent element or simply idempotent of a ring is an element a such that a2 = a. ... For general rings, elements idempotent under multiplication are involved in decompositions of modules, and connected to homological properties of the ring.”

**Sources:**

- F. W. Anderson and K. R. Fuller, Rings and Categories of Modules (1992)

### Banning square-zero elements rules out all nilpotents and centralizes idempotents

**Remember:** Requiring x² = 0 ⇒ x = 0 kills all nilpotents, forces ab = 0 ⇔ ba = 0, and makes every idempotent central.

*Rules out counterexamples.* Rank \#5642. MSC 16U10 (Integral domains (associative rings and algebras)), 16N40. arXiv math.RA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A ring R is reduced if it has no nonzero nilpotent elements; equivalently, x² = 0 implies x = 0 for all x ∈ R.

**Problem.** In every reduced ring (even noncommutative), ab = 0 implies ba = 0 and arb = 0, every idempotent is central, and commutative reduced rings embed in products of fields.

**How the definition helps.** If xⁿ = 0 with n ≥ 2, squaring a smaller power reaches a nonzero square-zero element unless x = 0 (our own). For any idempotent e, (er(1−e))² = 0 forces er = ere = re, making e central in one line; similarly (ba)² = b(ab)a = 0 gives ab = 0 ⇒ ba = 0. For commutative rings, Krull's theorem expresses the zero ideal as the intersection of all prime ideals.

**Wikipedia:** [Reduced ring](https://en.wikipedia.org/wiki/Reduced_ring). It says: “Equivalently, a ring is reduced if it has no non-zero elements with square zero, that is, x2 = 0 implies x = 0.”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2001)

### Multiplicatively closed sets ensure fraction denominators stay closed under products

**Remember:** Closing a denominator set S under products and 1 makes fraction multiplication (a/s)(b/t) = (ab)/(st) well-defined.

*True by definition.* Rank \#5716. MSC 16U20 (Ore rings, multiplicative sets, Ore localization), 13B30. arXiv math.RA, math.AC. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A multiplicatively closed set (multiplicative set) in a ring R is a subset S containing 1 and closed under multiplication (x, y ∈ S implies xy ∈ S).

**Problem.** Localizing a commutative ring (or an Ore ring with a denominator set) at any multiplicatively closed set S produces a ring S⁻¹R universal for inverting every element of S.

**How the definition helps.** Closure under finite products ensures that multiplying two fractions a/s and b/t keeps st inside S, while 1 ∈ S embeds r ∈ R as r/1 (our own). Saturating S (closing under divisors) does not change S⁻¹R and cleanly characterizes which elements become units. In noncommutative rings, S must also satisfy the Ore and reversibility conditions.

**Wikipedia:** [Multiplicatively closed set](https://en.wikipedia.org/wiki/Multiplicatively_closed_set). It says: “a multiplicatively closed set (or multiplicative set) is a subset S of a ring R such that the following two conditions hold: 1∈S, xy∈S for all x,y∈S.”

**Sources:**

- M. F. Atiyah and I. G. Macdonald, Introduction to Commutative Algebra (1969)

### Generalized inverses satisfying axa = a solve consistent linear equations directly

**Remember:** Relaxing ax = 1 to axa = a gives weak inverses that make ax and xa idempotent and solve ay = b whenever a solution exists.

*True by definition.* Rank \#2201. MSC 16U90 (Generalized inverses (associative rings and algebras)), 15A09. arXiv math.RA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** An element x of a ring (or semigroup) is a generalized inverse (inner inverse) of a if axa = a.

**Problem.** If axa = a, then e = ax and f = xa are idempotents, and whenever ay = b has any solution, y = xb is automatically a solution; rings where every element has one are von Neumann regular.

**How the definition helps.** If b = az for some z, then a(xb) = axaz = az = b in a single substitution, and (ax)² = (axa)x = ax makes ax idempotent immediately (our own). Because axa = a does not determine x uniquely, adding reflexive and involution conditions pins down canonical inverses like Moore–Penrose or Drazin.

**Wikipedia:** [Generalized inverse](https://en.wikipedia.org/wiki/Generalized_inverse). It says: “A matrix Ag∈ℝn×m is a generalized inverse of a matrix A∈ℝm×n if AAgA=A. A generalized inverse exists for an arbitrary matrix, and when a matrix has a regular inverse, this inverse is its unique generalized inverse.”

**Sources:**

- A. Ben-Israel and T. N. E. Greville, Generalized Inverses: Theory and Applications (2003)

### Dedekind-finiteness rules out one-sided inverses and infinite-shift paradoxes

**Remember:** Imposing ab = 1 ⇒ ba = 1 forces all one-sided inverses to be two-sided and blocks surjective non-injective self-maps of R.

*Rules out counterexamples.* Rank \#9538. MSC 16U10 (Integral domains (associative rings and algebras)), 16U60. arXiv math.RA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A unital ring R is Dedekind-finite (or directly finite) if ab = 1 implies ba = 1 for all a, b ∈ R.

**Problem.** Every commutative ring, finite ring, and one-sided Noetherian ring is Dedekind-finite, and a ring is stably finite (all M<sub>n</sub>(R) Dedekind-finite) precisely when Rⁿ ≅ Rⁿ ⊕ M forces M = 0.

**How the definition helps.** If ab = 1 but ba ≠ 1, then e<sub>ij</sub> = bⁱ(1 − ba)aʲ form an infinite matrix system splitting R as R ⊕ (1 − ba)R ≅ R, violating direct finiteness (our own). In a left Noetherian ring, the strictly increasing kernels ker(aⁿ) would fail ACC if ba ≠ 1. Constructing Dedekind-finite rings whose matrix rings M<sub>2</sub>(R) fail Dedekind-finiteness (Shepherdson) shows why stabilization is needed.

**Wikipedia:** [Dedekind-finite ring](https://en.wikipedia.org/wiki/Dedekind-finite_ring). It says: “a ring is said to be a Dedekind-finite ring (also called directly finite rings and Von Neumann finite rings) if ab = 1 implies ba = 1 for any two ring elements a and b.”

**Sources:**

- T. Y. Lam, Lectures on Modules and Rings (1999)

### Centralizers of arbitrary subsets automatically form subrings

**Remember:** All elements commuting with a subset S ⊆ R close automatically under +, −, and ·, forming a subring C<sub>R</sub>(S) containing Z(R).

*True by definition.* Rank \#5347. MSC 16U70 (Center, normalizer (invariant elements) (associative rings and algebras)), 16S50. arXiv math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The centralizer (or commutant) C<sub>R</sub>(S) of a subset S of a ring R is the set of all r ∈ R satisfying rs = sr for every s ∈ S.

**Problem.** For any subset S ⊆ R, C<sub>R</sub>(S) is a unital subring containing Z(R), contains inverses of its units in R, and yields a Galois-type order-reversing correspondence S ↦ C<sub>R</sub>(S).

**How the definition helps.** Distributivity preserves commutation under addition, associativity preserves it under products, and multiplying us = su on both sides by u⁻¹ gives su⁻¹ = u⁻¹s immediately (our own). In particular, the centralizer of a division subring or simple module action is a division ring or endomorphism ring. Showing when C<sub>R</sub>(C<sub>R</sub>(S)) = S is the double centralizer theorem.

**Wikipedia:** [Centralizer and normalizer](https://en.wikipedia.org/wiki/Centralizer_and_normalizer). It says: “In ring theory, the centralizer of a subset of a ring is defined with respect to the multiplication of the ring (a semigroup operation). The centralizer of a subset of a ring R is a subring of R.”

**Sources:**

- I. N. Herstein, Noncommutative Rings (1968)

### In characteristic p, the p-th power map is automatically a ring endomorphism

**Remember:** Because p divides every intermediate binomial coefficient, (x + y)<sup>p</sup> = x<sup>p</sup> + y<sup>p</sup> makes F(x) = x<sup>p</sup> a ring endomorphism.

*True by definition.* Rank \#289. MSC 16W20 (Automorphisms and endomorphisms), 13A35. arXiv math.RA, math.AC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a commutative ring R of prime characteristic p, the Frobenius endomorphism is the map F: R → R defined by F(x) = x<sup>p</sup>.

**Problem.** F is a ring endomorphism on every commutative ring of characteristic p, generates the Galois group of every finite field 𝔽<sub>pⁿ</sub>/𝔽<sub>p</sub>, and detects regularity via Kunz's theorem.

**How the definition helps.** For 0 &lt; k &lt; p, the prime p divides C(p, k) = p!/(k!(p−k)!), so all cross terms vanish in (x + y)<sup>p</sup> = x<sup>p</sup> + y<sup>p</sup>, while commutativity gives (xy)<sup>p</sup> = x<sup>p</sup> y<sup>p</sup> immediately (our own). Over a finite field, injectivity of F forces it to be an automorphism whose fixed points are 𝔽<sub>p</sub>. Extending Frobenius splittings to algebraic geometry yields deep vanishing theorems.

**Wikipedia:** [Frobenius endomorphism](https://en.wikipedia.org/wiki/Frobenius_endomorphism). It says: “the Frobenius endomorphism (after Ferdinand Georg Frobenius) is a special endomorphism of commutative rings with prime characteristic p, an important class that includes finite fields. The endomorphism maps every element to its pth power.”

**Sources:**

- D. Eisenbud, Commutative Algebra with a View Toward Algebraic Geometry (1995)

### Graded rings split ideal and module proofs into homogeneous degrees

**Remember:** Decomposing R = ⊕ R<sub>i</sub> with R<sub>i</sub> R<sub>j</sub> ⊆ R<sub>i+j</sub> lets homogeneous components isolate leading terms and grade Nakayama's lemma.

*True by definition.* Rank \#471. MSC 16W50 (Graded rings and modules (associative rings and algebras)), 13A02. arXiv math.RA, math.AC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A graded ring indexed by a monoid G is a ring R with an additive direct-sum decomposition R = ⨁<sub>g∈G</sub> R<sub>g</sub> satisfying R<sub>g</sub> R<sub>h</sub> ⊆ R<sub>gh</sub> for all g, h ∈ G.

**Problem.** In a nonnegatively graded ring, homogeneous ideals stay homogeneous under quotients, graded Nakayama's lemma needs no local condition, and minimal graded resolutions are unique up to isomorphism.

**How the definition helps.** Because the sum is direct, an equation holds in R iff it holds in every degree separately, letting induction on degree kill any positively graded module M satisfying R<sub>&gt;0</sub> M = M (our own). Homogeneous primes and radicals reduce many ring invariants to degree-by-degree linear algebra. Noncommutative graded rings power projective geometry via Artin–Zhang.

**Wikipedia:** [Graded ring](https://en.wikipedia.org/wiki/Graded_ring). It says: “a graded ring is a ring such that the underlying additive group is a direct sum of abelian groups Ri such that ⁠RiRj⊆Ri+j⁠.”

**Sources:**

- C. Năstăsescu and F. Van Oystaeyen, Methods of Graded Rings (2004)

### Formal power series invert every element whose constant term is a unit

**Remember:** Dropping convergence lets R\[\[x\]\] solve (∑ a<sub>n</sub> xⁿ)(∑ b<sub>n</sub> xⁿ) = 1 recursively whenever a<sub>0</sub> ∈ R×.

*True by definition.* Rank \#64. MSC 16W60 (Valuations, completions, formal power series and related constructions (associative rings and algebras)), 13F25. arXiv math.RA, math.CO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The ring of formal power series R\[\[x\]\] consists of formal infinite sums ∑<sub>n=0</sub><sup>∞</sup> a<sub>n</sub> xⁿ with coefficients in R, added termwise and multiplied by the Cauchy convolution product.

**Problem.** A formal power series f = ∑ a<sub>n</sub> xⁿ is a unit in R\[\[x\]\] if and only if its constant term a<sub>0</sub> is a unit in R; over a field k, k\[\[x\]\] is a complete discrete valuation ring.

**How the definition helps.** Equating coefficients of xⁿ in fg = 1 yields a<sub>0</sub> b<sub>n</sub> = −∑<sub>k=1</sub><sup>n</sup> a<sub>k</sub> b<sub>n−k</sub>, which solves uniquely for b<sub>n</sub> by induction as soon as a<sub>0</sub> is invertible, with zero convergence estimates needed (our own). In particular, 1 − xf always has inverse ∑ (xf)ⁿ. Over k, the ideals of k\[\[x\]\] are strictly the powers (xⁿ), making it local and complete.

**Wikipedia:** [Formal power series](https://en.wikipedia.org/wiki/Formal_power_series). It says: “formal power series can be viewed as a generalization of polynomials where the number of terms is allowed to be infinite, and differ from usual power series by the absence of convergence requirements”

**Sources:**

- R. P. Stanley, Enumerative Combinatorics, Vol. 1 (2012)

### Valuations measure algebraic size in ordered groups to control divisibility

**Remember:** Mapping K× → Γ with v(xy) = v(x) + v(y) and v(x + y) ≥ min(v(x), v(y)) cuts out a local valuation ring {v(x) ≥ 0}.

*True by definition.* Rank \#1892. MSC 16W60 (Valuations, completions, formal power series and related constructions (associative rings and algebras)), 13A18. arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A valuation on a field (or division ring) K is a homomorphism v: K× → Γ into a totally ordered group Γ (with v(0) = ∞) satisfying the ultrametric inequality v(x + y) ≥ min(v(x), v(y)).

**Problem.** The elements with v(x) ≥ 0 form a local valuation ring whose ideals are totally ordered by inclusion, inducing a non-Archimedean ring topology unifying p-adic orders and function poles.

**How the definition helps.** Because Γ is totally ordered, for any nonzero x ∈ K either v(x) ≥ 0 or v(x⁻¹) = −v(x) ≥ 0, making every pair of elements comparable by divisibility (our own). The ultrametric law ensures {v(x) &gt; 0} is the unique maximal ideal and makes open balls ideals. Extending valuations across field extensions (Chevalley's theorem) uses Zorn's lemma.

**Wikipedia:** [Valuation (algebra)](https://en.wikipedia.org/wiki/Valuation_%28algebra%29). It says: “a valuation is a function on a field that provides a measure of the size or multiplicity of elements of the field. ... in general, the integers are replaced by an abelian totally ordered group.”

**Sources:**

- N. Bourbaki, Commutative Algebra, Ch. VI (1972)

### Leibniz's rule makes derivations of an algebra a Lie algebra

**Remember:** Requiring D(ab) = D(a)b + aD(b) makes cross terms cancel in \[D₁, D₂\], turning Der(A) into a Lie algebra.

*True by definition.* Rank \#1903. MSC 16W25 (Derivations, actions of Lie algebras), 16E40, 17A36. arXiv math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A k-derivation of a k-algebra A is a k-linear map D: A → A obeying the Leibniz rule D(ab) = D(a)b + aD(b) for all a, b ∈ A. Inner derivations have the form ad<sub>x</sub>(a) = xa − ax.

**Problem.** The commutator \[D₁, D₂\] = D₁D₂ − D₂D₁ of two derivations is again a derivation, so Der<sub>k</sub>(A) is a Lie algebra containing the inner derivations as a Lie ideal, with quotient HH¹(A, A).

**How the definition helps.** Expanding D₁(D₂(ab)) − D₂(D₁(ab)) via the Leibniz rule cancels the two middle terms D₁(a)D₂(b) + D₂(a)D₁(b) immediately (our own). Computing \[D, ad<sub>x</sub>\] = ad<sub>D(x)</sub> likewise makes inner derivations a Lie ideal in one line, connecting derivations directly to Hochschild cohomology (our own).

**Wikipedia:** [Derivation (differential algebra)](https://en.wikipedia.org/wiki/Derivation_%28differential_algebra%29). It says: “Specifically, given an algebra A over a ring or a field K, a K-derivation is a K-linear map D: A → A that satisfies Leibniz's law: D(ab) = aD(b) + D(a)b.”

**Sources:**

- N. Jacobson, Basic Algebra II (1989)
- C. A. Weibel, An Introduction to Homological Algebra (1994)

### Graded-commutativity makes exterior and cohomology rings commute up to sign

**Remember:** Imposing xy = (−1)<sup>\|x\|\|y\|</sup> yx forces odd elements to satisfy 2x² = 0 and lets cup products behave like commutative algebra.

*True by definition.* Rank \#5545. MSC 16W55 (\`\`Super'' (or \`\`skew'') structure), 16W50. arXiv math.RA, math.AT. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A graded-commutative (or skew-commutative) ring is a ℤ-graded (or ℤ/2-graded) ring in which homogeneous elements satisfy xy = (−1)<sup>\|x\|\|y\|</sup> yx.

**Problem.** Exterior algebras, de Rham forms, and singular cohomology rings are all graded-commutative, and every odd element automatically satisfies 2x² = 0 (so x² = 0 when 2 is invertible).

**How the definition helps.** Setting y = x of odd degree gives x² = −x², hence 2x² = 0 in one line, while even elements lie in the center of the ring (our own). The Koszul sign rule (−1)<sup>\|x\|\|y\|</sup> makes tensor products of graded-commutative algebras graded-commutative again. Proving that cup products obey this sign law uses the Alexander–Whitney diagonal approximation.

**Wikipedia:** [Graded-commutative ring](https://en.wikipedia.org/wiki/Graded-commutative_ring). It says: “a graded-commutative ring (also called a skew-commutative ring) is a graded ring that is commutative in the graded sense; that is, homogeneous elements x, y satisfy xy=(−1)\|x\|\|y\|yx, where \|x\| and \|y\| denote the degrees of x and y.”

**Sources:**

- S. Mac Lane, Homology (1963)

### Involutive \*-algebras unify conjugation, adjoints, and Hermitian structure

**Remember:** A conjugate-linear order-reversing involution splits every element uniquely into self-adjoint and skew parts.

*Makes the theorem clean to state or prove.* Rank \#1502. MSC 16W10 (Rings with involution; Lie, Jordan and other nonassociative structures), 46K05. arXiv math.RA, math.OA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A \*-algebra over a commutative involutive ring R is an associative R-algebra A with an involution \*: A → A satisfying (a + b)\* = a\* + b\*, (ra)\* = r\*a\*, (ab)\* = b\*a\*, and (a\*)\* = a.

**Problem.** Over a field with 2 invertible (such as ℂ), every element of a \*-algebra decomposes uniquely into self-adjoint (x\* = x) and skew-adjoint (x\* = −x) parts, unifying Hermitian matrices and operator algebras.

**How the definition helps.** Writing a = ½(a + a\*) + ½(a − a\*) splits A canonically into the +1 and −1 eigenspaces of \* in one line (our own). Reversing multiplication order (ab)\* = b\*a\* makes self-adjoint elements closed under Jordan products and skew elements closed under Lie brackets. Adding a C\*-norm condition ‖a\*a‖ = ‖a‖² shifts the theory into spectral operator theory.

**Wikipedia:** [\*-algebra](https://en.wikipedia.org/wiki/%2A-algebra). It says: “Involutive algebras generalize the idea of a number system equipped with conjugation, for example the complex numbers and complex conjugation, matrices over the complex numbers and conjugate transpose, and linear operators over a Hilbert space and Hermitian adjoints.”

**Sources:**

- S. K. Berberian, Baer \*-Rings (1972)

### Inner automorphisms form a normal subgroup isolating outer ring symmetries

**Remember:** Conjugation maps x ↦ uxu⁻¹ by units form a normal subgroup Inn(R) ◁ Aut(R), making Out(R) = Aut(R)/Inn(R) well-defined.

*True by definition.* Rank \#2569. MSC 16W20 (Automorphisms and endomorphisms), 16U60. arXiv math.RA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** An inner automorphism of a unital ring R is an automorphism of the form c<sub>u</sub>(x) = uxu⁻¹ for some unit u ∈ R×. The quotient Out(R) = Aut(R)/Inn(R) is the outer automorphism group.

**Problem.** Inn(R) is always a normal subgroup of Aut(R) isomorphic to R×/(R× ∩ Z(R)), and Out(R) measures genuine ring symmetries not realized internally by units.

**How the definition helps.** For any σ ∈ Aut(R) and unit u ∈ R×, σ ∘ c<sub>u</sub> ∘ σ⁻¹ equals c<sub>σ(u)</sub> in one line, proving normality of Inn(R) immediately (our own). The kernel of u ↦ c<sub>u</sub> is precisely the central units, identifying Inn(R) with R×/(R× ∩ Z(R)). Showing Out(A) = 1 for central simple algebras is the Skolem–Noether theorem.

**Wikipedia:** [Inner automorphism](https://en.wikipedia.org/wiki/Inner_automorphism). It says: “an inner automorphism is an automorphism of a group, ring, or algebra given by the conjugation action of a fixed element, called the conjugating element. ... These inner automorphisms form a subgroup of the automorphism group, and the quotient of the automorphism group by this subgroup is defined as the outer automorphism group.”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2001)

### Topological rings make neighborhood bases of zero control ring completions

**Remember:** Continuous addition and multiplication let neighborhoods of 0 govern the topology and pass to completions.

*True by definition.* Rank \#2683. MSC 16W80 (Topological and ordered rings and modules), 22A05. arXiv math.RA, math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A topological ring is a ring R equipped with a topology in which both addition (x, y) ↦ x + y and multiplication (x, y) ↦ xy are continuous maps R × R → R (and negation is continuous).

**Problem.** A topological ring's topology is determined completely by its neighborhoods of 0, and its uniform completion is again a topological ring.

**How the definition helps.** Continuity of translation x ↦ x + a identifies neighborhoods of any point a with translates of neighborhoods of 0, while continuity of multiplication extends bilinearly to Cauchy filters or nets (our own). When neighborhoods of 0 form a base of two-sided ideals, the completion becomes the inverse limit lim← R/I (such as p-adic or profinite rings).

**Wikipedia:** [Topological ring](https://en.wikipedia.org/wiki/Topological_ring). It says: “a topological ring is a ring R that is also a topological space such that both the addition and the multiplication are continuous as maps R×R→R where R×R carries the product topology.”

**Sources:**

- S. Warner, Topological Rings (1993)

### Ordered ring axioms force every square to be nonnegative

**Remember:** Requiring ≤ to be preserved by addition and nonnegative multiplication forces x² ≥ 0 for all x, blocking −1 = ∑ x<sub>i</sub>².

*True by definition.* Rank \#2522. MSC 16W80 (Topological and ordered rings and modules), 06F25. arXiv math.RA. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** An ordered ring is a ring R with a total order ≤ such that a ≤ b implies a + c ≤ b + c, and 0 ≤ a, 0 ≤ b imply 0 ≤ ab.

**Problem.** In every ordered ring, x² ≥ 0 for all x, every nonzero ordered ring has characteristic zero, and −1 can never be a sum of squares.

**How the definition helps.** By totality, either x ≥ 0 (so x² ≥ 0) or −x ≥ 0 (so x² = (−x)² ≥ 0) in two lines (our own). Hence 1 = 1² &gt; 0 and every finite sum of squares is nonnegative, immediately forbidding characteristic p and ruling out any order on ℂ. Conversely, the Artin–Schreier theorem shows that −1 not being a sum of squares is sufficient for a field to be orderable.

**Wikipedia:** [Ordered ring](https://en.wikipedia.org/wiki/Ordered_ring). It says: “an ordered ring is a (usually commutative) ring R with a total order ≤ such that for all a, b, and c in R: if a ≤ b then a + c ≤ b + c. if 0 ≤ a and 0 ≤ b then 0 ≤ ab.”

**Sources:**

- T. Y. Lam, Introduction to Quadratic Forms over Fields (2005)

### An involution identifies a ring with its opposite

**Remember:** An order-2 anti-automorphism (ab)\* = b\*a\* gives R ≅ Rᵒᵖ, making left and right theory symmetric.

*True by definition.* Rank \#6769. MSC 16W10 (Rings with involution; Lie, Jordan and other nonassociative structures), 16K20. arXiv math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An involution on a ring R is an additive map a ↦ a\* satisfying (ab)\* = b\*a\* and (a\*)\* = a for all a, b ∈ R. A \*-algebra over a commutative \*-ring k also satisfies (λa)\* = λ\*a\*.

**Problem.** Every ring with involution is isomorphic to its opposite ring, so every left-sided property (Noetherian, Artinian, primitive) automatically holds on the right, and symmetric elements a\* = a form a Jordan algebra.

**How the definition helps.** Reversing multiplication in (ab)\* = b\*a\* is literally the definition of a ring isomorphism R → Rᵒᵖ (our own). This built-in symmetry transfers left ideals to right ideals on sight, while the deeper classification of involutions on central simple algebras lives in Albert–Riehm–Scharlau theory (our own).

**Wikipedia:** [\*-algebra](https://en.wikipedia.org/wiki/%2A-algebra). It says: “Involutive algebras generalize the idea of a number system equipped with conjugation, for example the complex numbers and complex conjugation, matrices over the complex numbers and conjugate transpose, and linear operators over a Hilbert space and Hermitian adjoints.”

**Sources:**

- M.-A. Knus, A. Merkurjev, M. Rost, J.-P. Tignol, The Book of Involutions (1998)
- I. N. Herstein, Rings with Involution (1976)

### Kleene algebras axiomatize regular languages and linear fixed-point equations

**Remember:** Adding a closure star x\* with least-fixed-point laws to an idempotent semiring solves x = ax + b via x = a\*b uniformly.

*True by definition.* Rank \#2269. MSC 16Y60 (Semirings), 68Q45, 20M35. arXiv math.RA, cs.FL. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Kleene algebra is an idempotent semiring (ordered by x ≤ y iff x + y = y) equipped with a unary star operation x\* satisfying 1 + xx\* ≤ x\*, 1 + x\*x ≤ x\*, and the least-fixed-point implications ax + b ≤ x ⇒ a\*b ≤ x and xa + b ≤ x ⇒ ba\* ≤ x.

**Problem.** Kozen's finite Horn axiomatization is complete for the equational theory of regular expressions, and n × n matrices over any Kleene algebra again form a Kleene algebra (unifying Floyd–Warshall and Kleene's theorem).

**How the definition helps.** The least-fixed-point axiom directly makes a\*b the least solution of ax + b ≤ x, letting block-matrix inversion compute transitive closures and finite-automaton languages in the same algebraic calculus (our own). Kozen's completeness proof reduces equality of regular expressions to bisimulation of minimal finite automata.

**Wikipedia:** [Kleene algebra](https://en.wikipedia.org/wiki/Kleene_algebra). It says: “a Kleene algebra ... is a semiring that generalizes the theory of regular expressions ... The addition is required to be idempotent (x+x=x for all x), and induces a partial order defined by x≤y if x+y=y. The Kleene star operation, denoted x∗, must satisfy the laws of a closure operator.”

**Sources:**

- D. Kozen, A completeness theorem for Kleene algebras and the algebra of regular events, Inform. and Comput. 110 (1994)

### Semirings unify ℕ, distributive lattices, and monoid endomorphisms without negatives

**Remember:** Dropping additive inverses unites ℕ, distributive lattices, and End(M) of any commutative monoid.

*Makes the theorem clean to state or prove.* Rank \#3808. MSC 16Y60 (Semirings), 06D05. arXiv math.RA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A semiring (or rig) is a set equipped with a commutative monoid addition (+, 0) and a monoid multiplication (·, 1) such that multiplication distributes over addition and 0 annihilates every element.

**Problem.** Matrix multiplication, polynomial rings, and shortest-path dynamic programming work over any semiring, unifying rings, bounded distributive lattices, and tropical algebras.

**How the definition helps.** Keeping distributivity and zero annihilation while discarding subtraction lets matrix products (AB)<sub>ij</sub> = ∑ A<sub>ik</sub> B<sub>kj</sub> stay associative for Boolean reachability, tropical shortest paths, and counting paths alike (our own). Endomorphisms of any commutative monoid form a semiring just as endomorphisms of an abelian group form a ring. Without negatives, kernels no longer determine congruences, shifting work to k-ideals.

**Wikipedia:** [Semiring](https://en.wikipedia.org/wiki/Semiring). It says: “Semirings are a generalization of rings, dropping the requirement that each element must have an additive inverse. At the same time, semirings are a generalization of bounded distributive lattices.”

**Sources:**

- J. S. Golan, Semirings and Their Applications (1999)

### Semifields invert nonzero elements to unify positive and tropical algebra

**Remember:** Requiring nonzero elements of a semiring to form a multiplicative group unifies ℝ<sub>&gt;0</sub>, Boolean, and tropical semifields.

*Makes the theorem clean to state or prove.* Rank \#9982. MSC 16Y60 (Semirings), 12K10. arXiv math.RA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A semifield is a semiring in which every nonzero element has a multiplicative inverse (equivalently, its nonzero elements form a group under multiplication).

**Problem.** Semifields carry subtraction-free rational maps, making positivity-preserving tropicalization and cluster-algebra coefficient dynamics functorial from ℝ<sub>&gt;0</sub> to the tropical semifield.

**How the definition helps.** Inverting all nonzero elements without requiring additive inverses ensures that ratios of positive expressions stay defined and map homomorphically from the positive real semifield to the tropical semifield via valuation (our own). Because a semifield either is a division ring or has no nontrivial additive inverses at all, its nonzero elements stay strictly positive. Analyzing tropical linear algebra over idempotent semifields carries the work.

**Wikipedia:** [Semifield](https://en.wikipedia.org/wiki/Semifield). It says: “In mathematics, a semifield is an algebraic structure with two binary operations, addition and multiplication, which is similar to a field, but with some axioms relaxed.”

**Sources:**

- J. S. Golan, Semirings and Their Applications (1999)

### Semimodules over semirings generalize modules to convex cones and tropical spaces

**Remember:** Acting by a semiring on a commutative monoid generalizes modules to convex cones and tropical spaces.

*Makes the theorem clean to state or prove.* Rank \#6689. MSC 16Y60 (Semirings), 15A80. arXiv math.RA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A left semimodule over a semiring R is a commutative monoid (M, +, 0) with a scalar multiplication R × M → M obeying associativity, unitality, both distributive laws, and zero annihilation.

**Problem.** Convex cones (over ℝ<sub>≥0</sub>), join-semilattices (over the Boolean semiring), and tropical polytopes (over ℝ<sub>max</sub>) are all semimodules, sharing tensor products and linear duality.

**How the definition helps.** Dropping additive inverses from module axioms keeps linearity of maps f(rx + sy) = rf(x) + sf(y) intact while admitting non-cancellative idempotent and positive cone geometries (our own). Unlike modules over fields, finitely generated semimodules over a semifield need not be free, shifting the structural work to extremal rays and bases.

**Wikipedia:** [Semimodule](https://en.wikipedia.org/wiki/Semimodule). It says: “a semimodule over a semiring R is an algebraic structure analogous to a module over a ring, with the exception that it forms only a commutative monoid with respect to its addition operation, as opposed to an abelian group.”

**Sources:**

- J. S. Golan, Semirings and Their Applications (1999)

### Level α-cuts turn fuzzy ideals into nested chains of ordinary ring ideals

**Remember:** Defining a fuzzy ideal by μ(x − y) ≥ min(μ(x), μ(y)) and μ(rx) ≥ μ(x) makes every α-cut {μ(x) ≥ α} an ordinary ideal.

*True by definition.* Rank \#9137. MSC 16Y80 (Γ and fuzzy structures), 08A72. arXiv math.RA, math.LO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A fuzzy subset μ: R → \[0, 1\] of a ring R has α-cuts μ\_α = {x ∈ R : μ(x) ≥ α}; μ is a fuzzy left ideal if μ(x − y) ≥ min(μ(x), μ(y)) and μ(rx) ≥ μ(x) for all r, x, y ∈ R.

**Problem.** A fuzzy subset μ of a ring R is a fuzzy left ideal if and only if every nonempty α-cut μ\_α is an ordinary left ideal of R, translating fuzzy ring theory directly into chains of crisp ideals.

**How the definition helps.** If x, y ∈ μ\_α, then min(μ(x), μ(y)) ≥ α forces μ(x − y) ≥ α and μ(rx) ≥ α, so μ\_α is closed under subtraction and left multiplication immediately (our own). Conversely, taking α = min(μ(x), μ(y)) recovers the fuzzy inequalities from the cuts. This lets Noetherian and prime-ideal theorems transfer via chains of level ideals.

**Wikipedia:** [Fuzzy set](https://en.wikipedia.org/wiki/Fuzzy_set). It says: “A≥α=Aα={x∈U∣m(x)≥α} is called its α-cut (aka α-level set)”

**Sources:**

- W. J. Liu, Fuzzy invariant subgroups and fuzzy ideals, Fuzzy Sets and Systems 8 (1982)

### Tropical max-plus addition makes every power map an endomorphism

**Remember:** In an idempotent semifield where 1 + 1 = 1, cross terms vanish so (x + y)ⁿ = xⁿ + yⁿ for every n.

*True by definition. Confidence: medium.* Rank \#4595. MSC 16Y60 (Semirings), 15A80, 12K10. arXiv math.RA, math.AG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A semiring has associative addition and multiplication with 0 and 1, distributivity, and 0·x = 0, without requiring additive inverses. It is idempotent if 1 + 1 = 1, as in the tropical semifield ℝ ∪ {−∞} with sum max and product +.

**Problem.** In the tropical semifield, and in every semifield of characteristic one, (x + y)ⁿ = xⁿ + yⁿ for all x and y and every integer n ≥ 1. So every map x ↦ xⁿ is an endomorphism of the semifield. In the tropical semifield it is the map that multiplies a real number by n.

**How the definition helps.** In the tropical semifield the identity says n·max(x, y) = max(nx, ny). In general, x + x = x removes the binomial coefficients, so (x + y)ᵐ is the sum of all xⁱyʲ with i + j = m (our own). For m = 2n − 1 each term has i ≥ n or j ≥ n, so (x + y)<sup>2n−1</sup> = (xⁿ + yⁿ)(x + y)<sup>n−1</sup>. Cancel (x + y)<sup>n−1</sup>, which is invertible unless x = y = 0 (our own). Without inverses this fails: for polynomials with coefficients in {0, 1} and 1 + 1 = 1, (x + y)² has the extra term xy. In characteristic p the identity needs n to be a power of p (our own).

**Wikipedia:** [Tropical semiring](https://en.wikipedia.org/wiki/Tropical_semiring). It says: “In idempotent analysis, the tropical semiring is a semiring of extended real numbers with the operations of minimum (or maximum) and addition replacing the usual ("classical") operations of addition and multiplication, respectively.”

**Paper or page:** [Characteristic one, entropy and the absolute point](https://arxiv.org/abs/0911.3537). It says: “We show that the mathematical meaning of working in characteristic one is directly connected to the fields of idempotent analysis and tropical algebraic geometry and we relate this idea to the notion of the absolute point.”

**Sources:**

- [A. Connes and C. Consani, Characteristic one, entropy and the absolute point, 2009, arXiv:0911.3537](https://arxiv.org/abs/0911.3537)
- [J.-É. Pin, Tropical semirings, in Idempotency, Cambridge University Press, 1998, 50–69](https://doi.org/10.1017/CBO9780511662508.004)

### Ordering by x + y = y turns idempotent addition into a join

**Remember:** Defining x ≤ y by x + y = y in an idempotent semiring makes x + y the least upper bound instantly.

*True by definition. Confidence: medium.* Rank \#8889. MSC 16Y60 (Semirings), 06F05. arXiv math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In an additively idempotent semiring, where x + x = x for all x, define x ≤ y to mean x + y = y.

**Problem.** In this order, x + y is the least upper bound, or join, of x and y. Multiplication on either side preserves these joins.

**How the definition helps.** Idempotence gives x + (x + y) = x + y, so x and y both lie below x + y. If x + z = z and y + z = z, then (x + y) + z = z, so x + y is the least upper bound (our own calculation). Distributivity on both sides then preserves joins.

**nLab:** [additively idempotent semiring](https://ncatlab.org/nlab/show/additively+idempotent+semiring). It says: “Due to idempotence the addition is a join with respect to this partial order”

**Sources:** none listed.

### Dropping one distributive law turns all self-maps of any group into a near-ring

**Remember:** Keeping only right distributivity (f + g)∘h = f∘h + g∘h lets all maps G → G form a near-ring.

*Makes the theorem clean to state or prove.* Rank \#8847. MSC 16Y30 (Near-rings), 16S50. arXiv math.RA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A right near-ring is a set N with a (not necessarily abelian) group addition and an associative multiplication satisfying only the right distributive law (a + b)c = ac + bc.

**Problem.** For any group G, abelian or not, the set M(G) of all functions G → G forms a near-ring under pointwise addition and function composition, embedding every near-ring into some M(G).

**How the definition helps.** Evaluating (f + g)∘h at x gives f(h(x)) + g(h(x)) identically without any assumption on f or G, whereas h∘(f + g) fails unless h is a homomorphism (our own). Relaxing left distributivity and additive commutativity turns arbitrary self-maps of nonabelian groups into an algebraic structure (our own).

**Wikipedia:** [Near-ring](https://en.wikipedia.org/wiki/Near-ring). It says: “In mathematics, a near-ring (also near ring or nearring) is an algebraic structure similar to a ring but satisfying fewer axioms. Near-rings arise naturally from functions on groups.”

**Sources:**

- G. Pilz, Near-Rings: The Theory and Its Applications (2nd ed., 1983)
- J. D. P. Meldrum, Near-Rings and Their Links with Groups (1985)

### Smith normal form computes finitely generated PID module structure algorithmically

**Remember:** Two-sided unimodular matrix operations diagonalize any PID matrix into invariant factors d<sub>1</sub> \| ⋯ \| d<sub>r</sub>.

*Makes the theorem clean to state or prove.* Rank \#1324. MSC 16Z05 (Computational aspects of associative rings (general theory)), 15A21, 16U30. arXiv math.RA, cs.SC. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Smith normal form of a matrix A over a principal ideal domain R is a diagonal matrix D = UAV (with U, V invertible over R) whose nonzero diagonal entries satisfy d<sub>1</sub> \| d<sub>2</sub> \| ⋯ \| d<sub>r</sub>.

**Problem.** Every matrix over a PID admits a Smith normal form unique up to units, algorithmically computing the invariant-factor decomposition Rⁿ/ARᵐ ≅ ⨁ R/(d<sub>i</sub>) ⊕ R<sup>n−r</sup> (and integral homology).

**How the definition helps.** Left and right multiplication by invertible matrices changes bases in the target and source free modules without changing the cokernel Rⁿ/ARᵐ, turning the quotient into a direct sum of cyclic modules R/(d<sub>i</sub>) immediately (our own). Over Euclidean domains, iterated row/column Euclidean steps reach diagonal divisibility constructively. Avoiding coefficient swell drives fast modern algorithms.

**Wikipedia:** [Smith normal form](https://en.wikipedia.org/wiki/Smith_normal_form). It says: “The Smith normal form of a matrix is diagonal, and can be obtained from the original matrix by multiplying on the left and right by invertible square matrices. ... The Smith normal form is very useful for working with finitely generated modules over a PID”

**Sources:**

- H. J. S. Smith, On systems of linear indeterminate equations and congruences, Philos. Trans. R. Soc. 151 (1861)

### Dickson's lemma forces finite minimal bases and halts monomial algorithms

**Remember:** Every subset of ℕⁿ has finitely many coordinatewise minimal elements, forcing every monomial ideal to be finitely generated.

*Rules out counterexamples.* Rank \#2017. MSC 16Z05 (Computational aspects of associative rings (general theory)), 16Z10, 06A07. arXiv math.CO, math.RA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Dickson's lemma states that under the componentwise partial order on ℕⁿ, every subset S ⊆ ℕⁿ has only finitely many minimal elements (equivalently, ℕⁿ has no infinite antichains or descending chains).

**Problem.** Every monomial ideal in k\[x<sub>1</sub>, …, x<sub>n</sub>\] is finitely generated, and every strictly ascending chain of monomial ideals stabilizes, guaranteeing termination of Buchberger's algorithm.

**How the definition helps.** Identifying monomials x<sup>α</sup> with exponent tuples α ∈ ℕⁿ turns divisibility into componentwise order, so the finitely many minimal elements of S generate the entire monomial ideal in one line (our own). In Buchberger's algorithm, adjoining a nonzero S-polynomial strictly enlarges the leading-term monomial ideal, which must halt by Dickson's lemma. Induction on n proves Dickson's lemma via Ramsey/pigeonhole extraction.

**Wikipedia:** [Dickson's lemma](https://en.wikipedia.org/wiki/Dickson%27s_lemma). It says: “Dickson's lemma states that every set of n-tuples of natural numbers has finitely many minimal elements, for the pointwise partial order.”

**Sources:**

- D. A. Cox, J. Little, and D. O'Shea, Ideals, Varieties, and Algorithms (2015)

### Frobenius normal form decides matrix similarity rationally without factoring

**Remember:** Putting xI − A into Smith normal form over F\[x\] yields companion blocks deciding similarity using only base-field operations.

*Makes the theorem clean to state or prove.* Rank \#2528. MSC 16Z05 (Computational aspects of associative rings (general theory)), 15A21. arXiv math.RA, cs.SC. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Frobenius (rational canonical) form of a square matrix A over a field F is the block-diagonal matrix of companion matrices for the invariant factors d<sub>1</sub> \| d<sub>2</sub> \| ⋯ \| d<sub>k</sub> of xI − A in M<sub>n</sub>(F\[x\]).

**Problem.** Two matrices over F are similar if and only if they share the same Frobenius normal form, which is computable using only F-arithmetic and proves similarity is invariant under field extensions.

**How the definition helps.** Viewing V as an F\[x\]-module via x·v = Av converts matrix similarity into F\[x\]-module isomorphism, whose unique invariant factors come directly from Smith normal form of xI − A (our own). Because every step uses only field operations in F without factoring polynomials, the canonical form never changes when extending F ⊆ K.

**Wikipedia:** [Frobenius normal form](https://en.wikipedia.org/wiki/Frobenius_normal_form). It says: “a matrix B is similar to A if and only if it has the same rational canonical form as A. Since this form can be found without any operations that might change when extending the field F (whence the "rational"), notably without factoring polynomials, this shows that whether two matrices are similar does not change upon field extensions.”

**Sources:**

- D. S. Dummit and R. M. Foote, Abstract Algebra (2004)

### Monomial orders make leading terms canonical and guarantee division terminates

**Remember:** A multiplicative well-ordering on monomials makes leading terms canonical and forces division to halt.

*Rules out counterexamples.* Rank \#1616. MSC 16Z10 (Gröbner-Shirshov bases), 13P10. arXiv math.AC, cs.SC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A monomial order on the monomials of K\[x<sub>1</sub>, …, x<sub>n</sub>\] (or words of K⟨X⟩) is a total well-ordering ≤ that respects multiplication: u ≤ v implies uw ≤ vw (and wu ≤ wv).

**Problem.** Every nonzero polynomial has a unique leading term satisfying LT(fg) = LT(f)LT(g), and multivariate division strictly lowers the leading monomial at each step so it always terminates.

**How the definition helps.** Compatibility with multiplication guarantees LT(fg) = LT(f)LT(g) and ensures multiplying a reduction rule preserves direction, while well-ordering forbids infinite descending chains of leading monomials during division (our own). Choosing lexicographic order isolates elimination ideals, whereas graded reverse-lexicographic order minimizes degree blowup.

**Wikipedia:** [Monomial order](https://en.wikipedia.org/wiki/Monomial_order). It says: “a monomial order (sometimes called a term order or an admissible order) is a total order on the set of all (monic) monomials in a given polynomial ring, satisfying the property of respecting multiplication, i.e., If u≤v and w is any other monomial, then uw≤vw.”

**Sources:**

- D. A. Cox, J. Little, and D. O'Shea, Ideals, Varieties, and Algorithms (2015)

### Positive-primitive formulas make first-order module logic eliminate quantifiers

**Remember:** Existentially quantified linear systems ∃y (y, x)A = 0 let Baur–Monk reduce every module formula to Boolean combos.

*Makes the theorem clean to state or prove.* Rank \#11447. MSC 16B70 (Applications of logic in associative algebras), 03C60. arXiv math.RA, math.LO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A positive-primitive (pp) formula in the language of right R-modules is an existentially quantified finite system of homogeneous linear equations ∃ȳ (ȳ, x̄)A = 0 for a matrix A over R.

**Problem.** Baur–Monk quantifier elimination: modulo the complete theory of any R-module M, every first-order formula is equivalent to a Boolean combination of pp-formulas, so M's theory is determined by the indices \[φ(M) : ψ(M) ∩ φ(M)\].

**How the definition helps.** Every pp-formula cuts out an additive subgroup of Mⁿ (invariant under all module homomorphisms), so Boolean combinations of cosets of pp-subgroups close under existential projection by Neumann's lemma (our own). The deep work goes into classifying definable invariants and deciding theories via the lattice of pp-subgroups (our own).

**Wikipedia:** [Ziegler spectrum](https://en.wikipedia.org/wiki/Ziegler_spectrum). It says: “A (right) pp-n-formula is a formula in the language of (right) R-modules of the form ∃y‾ (y‾,x‾)A=0 where ℓ,n,m are natural numbers, A is an (ℓ+n)×m matrix with entries from R, and y‾ is an ℓ-tuple of variables and x‾ is an n-tuple of variables.”

**Sources:**

- M. Prest, Model Theory and Modules (1988)

### Categorical module properties are automatically Morita invariant

**Remember:** Defining Morita equivalence as Mod-R ≃ Mod-S makes every categorical module property invariant at once.

*True by definition.* Rank \#541. MSC 16D90 (Module categories in associative algebras), 16B50. arXiv math.RA, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Two rings are Morita equivalent when their module categories are equivalent as additive categories.

**Problem.** Every categorical property of modules and their maps is invariant under Morita equivalence. In particular, every positive-size matrix ring over a von Neumann regular ring is von Neumann regular.

**How the definition helps.** An equivalence preserves anything said only in terms of modules and maps. Every ring R is Morita equivalent to its ring of n × n matrices for n ≥ 1. Von Neumann regularity means that each a has some x with axa = a. It holds exactly when every module is flat, and flatness is such a property (our own explanation).

**Wikipedia:** [Morita equivalence](https://en.wikipedia.org/wiki/Morita_equivalence). It says: “Generally speaking, any property of modules defined purely in terms of modules and their homomorphisms (and not to their underlying elements or ring) is a categorical property which will be preserved by the equivalence functor.”

**Sources:** none listed.

### Local endomorphism rings make direct sum decompositions unique

**Remember:** Local End(M) gives indecomposables cancellation, making Krull–Schmidt decompositions unique up to order.

*Makes the theorem clean to state or prove.* Rank \#3244. MSC 16D70 (Structure and classification for modules, bimodules and ideals (except as in 16Gxx), direct sum decomposition and cancellation in associative algebras)), 16L30. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A nonzero module is strongly indecomposable if its endomorphism ring is local. Local means that the noninvertible endomorphisms form an ideal, so a sum of noninvertible endomorphisms is never invertible.

**Problem.** Krull–Schmidt theorem: a nonzero module of finite length is a direct sum of indecomposable modules, unique up to order and isomorphism. Azumaya's theorem extends this to any decomposition, even infinite, into strongly indecomposable modules.

**How the definition helps.** Locality means a sum of endomorphisms is invertible only if some term is, and this drives the exchange of summands (our own explanation). Fitting's lemma makes finite-length indecomposables strongly indecomposable, so Krull–Schmidt follows. Azumaya's theorem runs the same exchange for arbitrary direct sums.

**Wikipedia:** [Krull–Schmidt theorem](https://en.wikipedia.org/wiki/Krull%E2%80%93Schmidt_theorem). It says: “if a module has a (possibly infinite) decomposition into strongly indecomposable modules, then this decomposition is unique up to a permutation and isomorphism.”

**Sources:**

- [A. Facchini, D. Herbera, L. S. Levy and P. Vámos, Krull–Schmidt fails for Artinian modules, Proceedings of the American Mathematical Society 123 (1995) 3587](https://doi.org/10.1090/S0002-9939-1995-1277109-4)

### Faithful simple modules make primitive rings act densely over a division ring

**Remember:** Requiring a faithful simple module U lets R match any End<sub>D</sub>(U)-map on every finite D-independent tuple (Jacobson density).

*Makes the theorem clean to state or prove.* Rank \#2602. MSC 16D60 (Simple and semisimple modules, primitive rings and ideals in associative algebras), 16N60, 16S50. arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A ring R is left primitive if it admits a faithful simple left R-module U; by Schur's lemma, D = End<sub>R</sub>(U) is a division ring making U a vector space over D.

**Problem.** Jacobson density theorem: R is left primitive if and only if R is isomorphic to a dense subring of End<sub>D</sub>(U), meaning every D-linear map agrees with some r ∈ R on any finite D-linearly independent subset of U.

**How the definition helps.** Defining primitivity via a faithful simple module immediately supplies the vector space U over D = End<sub>R</sub>(U) with R ↪︎ End<sub>D</sub>(U) injective, generalizing Artin–Wedderburn without finiteness hypotheses (our own). The hard work is the induction on finite tuple length proving density from simplicity (our own).

**Wikipedia:** [Jacobson density theorem](https://en.wikipedia.org/wiki/Jacobson_density_theorem), [Primitive ring](https://en.wikipedia.org/wiki/Primitive_ring). It says: “The structure of left primitive rings is completely determined by the Jacobson density theorem: A ring is left primitive if and only if it is isomorphic to a dense subring of the ring of endomorphisms of a left vector space over a division ring.”

**Sources:**

- N. Jacobson, Structure theory of simple rings without finiteness assumptions, Trans. AMS 57 (1945)

### Determining cocontinuous functors on R gives Eilenberg–Watts

**Remember:** Preserving cokernels and direct sums forces F(M) ≅ M ⊗<sub>R</sub> F(R), identifying functors with bimodules.

*Makes the theorem clean to state or prove.* Rank \#2650. MSC 16D90 (Module categories in associative algebras), 18E10. arXiv math.RA, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An additive functor between module categories is cocontinuous when it preserves all small colimits. Equivalently, it preserves cokernels and arbitrary direct sums.

**Problem.** Let F be an additive cocontinuous functor from right R-modules to right S-modules. Then F is naturally isomorphic to tensoring over R with the bimodule F(R), and this gives an equivalence between R–S bimodules and such functors.

**How the definition helps.** Every module is the cokernel of a map between free modules, so a functor preserving sums and cokernels is fixed by its value on R (our own). The left R-action on F(R) comes from applying F to left multiplication by each r. The comparison map M ⊗ F(R) → F(M) is natural and an isomorphism on R, hence on every module (our own).

**nLab:** [Eilenberg-Watts theorem](https://ncatlab.org/nlab/show/Eilenberg-Watts+theorem). It says: “Conversely, if F : Mod<sub>R</sub> → Mod<sub>S</sub> is additive and cocontinuous, then it is naturally isomorphic to tensoring with a bimodule.”

**Sources:**

- [C. E. Watts, Intrinsic characterizations of some additive functors, Proc. Amer. Math. Soc. 11 (1960) 5–8](https://doi.org/10.1090/S0002-9939-1960-0118757-0)

### Bimodules as A ⊗ Aᵒᵖ-modules automatically form an abelian category

**Remember:** Folding commuting left and right actions into Aᵉ = A ⊗ Aᵒᵖ turns bimodules into ordinary left modules.

*True by definition.* Rank \#816. MSC 16D20 (Bimodules in associative algebras), 16D90. arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The enveloping algebra of an algebra A over a commutative ring R is A ⊗<sub>R</sub> Aᵒᵖ, where Aᵒᵖ is A with its multiplication reversed. An A-bimodule is a module with commuting left and right actions of A that agree on R.

**Problem.** The category of A-bimodules is abelian, meaning that kernels, cokernels and exact sequences behave as for modules. Kernels and cokernels are computed on the underlying abelian groups.

**How the definition helps.** An A-bimodule is the same as a left module over the enveloping algebra, with a ⊗ b acting by m ↦ amb (our own summary). So bimodules form the category of left modules over one ring, which is abelian, and no new proof is needed. This match also respects the maps, so it is an isomorphism of categories (our own).

**nLab:** [enveloping algebra](https://ncatlab.org/nlab/show/enveloping+algebra). It says: “The left Aᵉ-modules in C are in 1-1 correspondence with the A-A-bimodules in C.”

**Sources:** none listed.

### Double centralizers turn Schur–Weyl and CSA structure into balancedness

**Remember:** Asking when C<sub>R</sub>(C<sub>R</sub>(S)) = S turns semisimple actions, Schur–Weyl duality, and CSA centralizers into one balancedness test.

*Makes the theorem clean to state or prove.* Rank \#9777. MSC 16D20 (Bimodules in associative algebras), 16K20. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a subring S of a ring R, its centralizer is C<sub>R</sub>(S) = {r ∈ R : rs = sr for all s ∈ S}, and its double centralizer is C<sub>R</sub>(C<sub>R</sub>(S)); a module M is balanced when R → End<sub>End<sub>R</sub>(M)</sub>(M) is surjective.

**Problem.** Double centralizer theorem: for a simple subalgebra S of a central simple k-algebra R, C<sub>R</sub>(S) is simple with dim S · dim C<sub>R</sub>(S) = dim R and C<sub>R</sub>(C<sub>R</sub>(S)) = S; over a semisimple ring every faithful module is balanced (yielding Schur–Weyl duality).

**How the definition helps.** Passing to the commutant twice always contains S canonically, so asking for equality C<sub>R</sub>(C<sub>R</sub>(S)) = S frames duality between commuting actions as a single exactness question (our own). The hard work uses Jacobson density or Skolem–Noether to show no extra bicommutant maps exist (our own).

**Wikipedia:** [Double centralizer theorem](https://en.wikipedia.org/wiki/Double_centralizer_theorem). It says: “These results concern the centralizer of a subring S of a ring R, denoted CR(S) in this article. It is always the case that CR(CR(S)) contains S, and a double centralizer theorem gives conditions on R and S that guarantee that CR(CR(S)) is equal to S.”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)

### With a 1, every simple ring is primitive

**Remember:** Unitality guarantees a maximal left ideal m, making R/m a faithful simple module for Jacobson density.

*Rules out counterexamples.* Rank \#9710. MSC 16D60 (Simple and semisimple modules, primitive rings and ideals in associative algebras), 16N20. arXiv math.RA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A ring is left primitive if it has a faithful simple left module, one on which only 0 acts as zero. A simple ring is a nonzero ring whose only two-sided ideals are 0 and itself.

**Problem.** Every simple ring with 1 is left and right primitive. So the Jacobson density theorem describes it as a dense ring of linear maps of a vector space over a division ring.

**How the definition helps.** With 1, a maximal left ideal L exists, and R/L is a simple module whose annihilator is a proper two-sided ideal, hence zero (our own argument). The same holds on the right, and Jacobson density then applies. Without 1 this fails: the zero-product ring of prime order has RM = 0 on every simple module, so none is faithful (our own counterexample).

**Wikipedia:** [Primitive ring](https://en.wikipedia.org/wiki/Primitive_ring), [Rng (algebra)](https://en.wikipedia.org/wiki/Rng_%28algebra%29), [Jacobson radical](https://en.wikipedia.org/wiki/Jacobson_radical). It says: “Every simple ring R with unity is both left and right primitive. (However, a simple non-unital ring may not be primitive.)”

**Sources:**

- [N. Jacobson, The radical and semi-simplicity for arbitrary rings, American Journal of Mathematics 67 (1945) 300–320](https://doi.org/10.2307/2371731)

### Absolutely simple modules make Schur's lemma give scalars over any field

**Remember:** Requiring End(M) = k turns central elements into scalars on M, giving a central character over any k.

*True by definition.* Rank \#2375. MSC 16D60 (Simple and semisimple modules, primitive rings and ideals in associative algebras), 20C15. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A simple module over a k-algebra is a nonzero module with no proper nonzero submodule. It is absolutely simple when its only module endomorphisms are multiplications by elements of the base field k.

**Problem.** Every central element of the algebra acts on an absolutely simple module as a scalar. So the module has a central character, a ring map from the center to k.

**How the definition helps.** A central element commutes with the whole algebra, so acting by it is a module endomorphism and hence a scalar. The scalar is unique since the module is nonzero, and it adds and multiplies with the central element, giving a ring map from the center to k (our own argument).

**Wikipedia:** [Schur's lemma](https://en.wikipedia.org/wiki/Schur%27s_lemma). It says: “A simple module over a k-algebra is said to be absolutely simple if its endomorphism ring is isomorphic to k. This is in general stronger than being irreducible over the field k”

**Sources:** none listed.

### Defining the center as End(Id) makes ring centers Morita invariant

**Remember:** Realizing Z(R) as natural endomorphisms of Id on R-Mod makes the center manifestly Morita invariant.

*True by definition.* Rank \#10333. MSC 16D90 (Module categories in associative algebras). arXiv math.RA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The center of a module category is the ring of natural endomorphisms of its identity functor. Such an endomorphism is a choice of a map on every module that commutes with all module maps.

**Problem.** Rings with equivalent module categories have isomorphic centers.

**How the definition helps.** The center is defined from modules and maps alone, so an equivalence transports it. On the free module R, naturality forces the chosen map to be multiplication by a central element, and maps out of R fix all other choices (our own proof). Thus the category center is the ring center.

**nLab:** [Morita equivalence](https://ncatlab.org/nlab/show/Morita+equivalence). It says: “the center of an algebra is isomorphic to the center of its category of modules and that Morita equivalent algebras have isomorphic centers.”

**Sources:** none listed.

### Essential extensions make the injective hull unique

**Remember:** Requiring every nonzero submodule of E to meet M traps E as the unique minimal injective extension.

*Makes the theorem clean to state or prove.* Rank \#828. MSC 16D50 (Injective modules, self-injective associative rings), 18G05, 13C11. arXiv math.RA, math.CT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** An injective hull of M is an injective module E that contains M essentially, meaning every nonzero submodule of E meets M in a nonzero element. Injective means every map into E from a submodule extends to the whole module.

**Problem.** Every module M has an injective hull. Any two injective hulls of M are isomorphic by an isomorphism that fixes M.

**How the definition helps.** Injectivity extends the identity of M to a map between two hulls, and essentiality makes it injective because its kernel misses M (our own argument). Its image is injective, hence a direct summand, and essentiality in the target kills the complement. Existence comes from the injective envelope theorem.

**Wikipedia:** [Injective hull](https://en.wikipedia.org/wiki/Injective_hull), [Injective module](https://en.wikipedia.org/wiki/Injective_module). It says: “the injective hull (or injective envelope) of a module is both the smallest injective module containing it and the largest essential extension of it.”

**Sources:**

- [B. Eckmann and A. Schopf, Über injektive Moduln, Archiv der Mathematik 4 (1953) 75–78](https://doi.org/10.1007/BF01899665)
- [E. Matlis, Injective modules over Noetherian rings, Pacific Journal of Mathematics 8 (1958) 511–528](https://doi.org/10.2140/pjm.1958.8.511)

### Pure submodules make tensor-exact sequences filtered limits of split ones

**Remember:** Requiring M ⊆ N to stay injective under tensoring with every module makes pure sequences direct limits of split ones.

*Makes the theorem clean to state or prove.* Rank \#11205. MSC 16D80 (Other classes of modules and ideals in associative algebras), 16D40. arXiv math.RA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A submodule M ⊆ N of right R-modules is pure (and 0 → M → N → N/M → 0 is a pure exact sequence) if M ⊗<sub>R</sub> L → N ⊗<sub>R</sub> L remains injective for every left R-module L.

**Problem.** A short exact sequence is pure exact if and only if it is a direct limit of split exact sequences (Lazard–Govorov), and a module F is flat iff every short exact sequence ending in F is pure.

**How the definition helps.** Relaxing 'direct summand' to 'survives tensoring with all probes L' captures exactness of finite linear systems over M inside N while remaining closed under direct limits (our own). The hard work is expressing N/M as a direct limit of finitely presented modules to lift maps on finite pieces (our own).

**Wikipedia:** [Pure submodule](https://en.wikipedia.org/wiki/Pure_submodule). It says: “While flat modules are those modules which leave short exact sequences exact after tensoring, a pure submodule defines a short exact sequence (known as a pure exact sequence) that remains exact after tensoring with any module. Similarly a flat module is a direct limit of projective modules, and a pure exact sequence is a direct limit of split exact sequences.”

**Sources:**

- T. Y. Lam, Lectures on Modules and Rings (1999)

### Basic algebras give unique Morita representatives up to isomorphism

**Remember:** Keeping one copy of each indecomposable projective makes each Morita class have a unique basic algebra.

*Rules out counterexamples.* Rank \#9631. MSC 16D90 (Module categories in associative algebras). arXiv math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A finite-dimensional algebra A is basic when A, as a right module over itself, is a direct sum of pairwise non-isomorphic indecomposable modules.

**Problem.** Consider finite-dimensional algebras over a field whose module categories are equivalent by functors linear over that field. Each such equivalence class has exactly one basic algebra up to algebra isomorphism.

**How the definition helps.** An equivalence carries the sum P of one copy of each indecomposable finitely generated projective to the same kind of sum (our own argument). A basic algebra is the endomorphism algebra of its own such sum, and Morita's theorem shows End(P) is basic and equivalent. A field and its 2 × 2 matrix algebra are equivalent but not isomorphic, so without the basic condition uniqueness fails.

**Wikipedia:** [Morita equivalence](https://en.wikipedia.org/wiki/Morita_equivalence). It says: “While isomorphic rings are Morita equivalent, Morita equivalent rings can be nonisomorphic.”

**Paper or page:** [Rickard's Derived Morita Theory: Review and Outlook](https://arxiv.org/abs/2509.06369v1). It says: “the regular representation of B is a direct summand of a finite direct sum of copies of P.”

**Sources:** none listed.

### Totally ordered submodules make serial rings decompose every finite module

**Remember:** Requiring submodules to form a chain makes serial rings decompose every finitely presented module into uniserial summands.

*Makes the theorem clean to state or prove.* Rank \#12195. MSC 16D80 (Other classes of modules and ideals in associative algebras), 16G10. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A module M is uniserial if its submodules are totally ordered by inclusion (for any N₁, N₂ ⊆ M, either N₁ ⊆ N₂ or N₂ ⊆ N₁); a module or ring is serial if it is a direct sum of uniserial modules.

**Problem.** Nakayama–Warfield theorem: over a serial ring (such as ℤ/nℤ or an Artinian serial ring), every finitely presented module decomposes into a direct sum of uniserial modules, unique up to isomorphism.

**How the definition helps.** Forcing submodules into a single linear chain collapses the lattice of submodules to a string with no branching obstructions, making homomorphisms lift cleanly along chains (our own). The hard work goes into Warfield's diagonalization of matrices over serial rings to split arbitrary finitely presented modules (our own).

**Wikipedia:** [Serial module](https://en.wikipedia.org/wiki/Serial_module). It says: “a uniserial module M is a module over a ring R, whose submodules are totally ordered by inclusion. This means simply that for any two submodules N1 and N2 of M, either N1⊆N2 or N2⊆N1. A module is called a serial module if it is the direct sum of uniserial modules.”

**Sources:**

- R. B. Warfield, Serial rings and finitely presented modules, J. Algebra 37 (1975)

### Dual functionals separate elements precisely in torsionless modules

**Remember:** Separating nonzero elements by R-linear functionals M → R characterizes exactly the submodules of direct products R<sup>I</sup>.

*True by definition.* Rank \#11252. MSC 16D80 (Other classes of modules and ideals in associative algebras), 16D40. arXiv math.RA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A left R-module M is torsionless if the canonical evaluation map M → M\*\* = Hom<sub>R</sub>(Hom<sub>R</sub>(M, R), R) is injective, equivalently if every nonzero m ∈ M has f(m) ≠ 0 for some f ∈ Hom<sub>R</sub>(M, R).

**Problem.** A module M is torsionless if and only if it embeds into a direct product R<sup>I</sup> of copies of the base ring R; over a Dedekind domain, finitely generated torsionless modules coincide with torsion-free projective modules.

**How the definition helps.** Packaging all dual functionals f ∈ M\* into the product map m ↦ (f(m))<sub>f</sub> turns separation by functionals into injectivity of M → R<sup>M\*</sup> immediately (our own). The hard work shifts to determining which rings (like QF or semihereditary rings) force every finitely generated torsionless module to be reflexive or projective (our own).

**Wikipedia:** [Torsionless module](https://en.wikipedia.org/wiki/Torsionless_module). It says: “a module M over a ring R is called torsionless if it can be embedded into some direct product RI. Equivalently, M is torsionless if each non-zero element of M has non-zero image under some R-linear functional f: f∈M∗=HomR(M,R),f(m)≠0.”

**Sources:**

- H. Bass, Finitistic dimension and a homological generalization of semi-primary rings, Trans. AMS 95 (1960)

### Superfluous kernels make projective covers unique summands

**Remember:** A surjection P → M with superfluous kernel splits off every projective cover, making it unique.

*True by definition.* Rank \#10978. MSC 16D40 (Free, projective, and flat modules and ideals in associative algebras), 18G05. arXiv math.RA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A projective cover of M is a surjection p from a projective module P onto M with superfluous kernel. Projective means that maps out of P lift through every surjection. Superfluous means that no proper submodule N of P has N + ker p = P, so none still maps onto M.

**Problem.** Let p: P → M be a projective cover and P′ → M any surjection from a projective module. Then P is a direct summand of P′ over M, so projective covers are unique up to isomorphism.

**How the definition helps.** Projectivity lifts P′ → M to a map α into P whose image plus ker p equals P (our own proof). Superfluity makes α surjective, and projectivity of P gives a section. If P′ also covers M, the section's image still surjects onto M, so superfluity makes that image all of P′.

**Wikipedia:** [Projective cover](https://en.wikipedia.org/wiki/Projective_cover). It says: “If (P,p) is a projective cover of M, and P' is another projective module with an epimorphism p′:P′→M, then there is a split epimorphism α from P' to P such that pα=p′”

**Paper or page:** [Stacks Project, Dualizing Complexes, Lemma 47.4.2](https://stacks.math.columbia.edu/tag/08XZ). It says: “If a projective cover of M exists, then it is unique up to isomorphism.”

**Sources:**

- [H. Bass, Finitistic dimension and a homological generalization of semi-primary rings, Transactions of the American Mathematical Society 95 (1960)](https://doi.org/10.1090/S0002-9947-1960-0157984-8)

### Full idempotent corners eRe recover the module category

**Remember:** When ReR = R, sending M to Me gives a Morita equivalence between R and its corner ring eRe.

*Rules out counterexamples.* Rank \#11224. MSC 16D90 (Module categories in associative algebras). arXiv math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An idempotent e, one with e² = e, is full when the two-sided ideal ReR is all of R, that is, 1 = ∑ aᵢebᵢ for finitely many aᵢ, bᵢ.

**Problem.** For a full idempotent e in a ring R with identity, the corner eRe is a ring with identity e. Sending each right R-module M to Me is an equivalence onto right eRe-modules, a Morita equivalence.

**How the definition helps.** Writing 1 = ∑ aᵢebᵢ makes R a summand of finitely many copies of eR, so eR is a projective generator (our own argument). Morita's theorem then gives the equivalence M ↦ Hom(eR, M) = Me. For e = (1, 0) in k × k, which is not full, M ↦ Me kills the nonzero module on the second factor (our own example).

**Paper or page:** [Rickard's Derived Morita Theory: Review and Outlook](https://arxiv.org/abs/2509.06369v1), [On compatibility of Koszul- and higher preprojective gradings](https://arxiv.org/abs/2411.13283v3). It says: “is a graded basic algebra and Morita equivalent to R.”

**Sources:** none listed.

### Ext as derived Hom classifies module extensions and exactness failures

**Remember:** Measuring Hom(−, N) on a projective resolution yields Ext¹, classifying all extensions 0 → N → E → M → 0.

*True by definition.* Rank \#1186. MSC 16E30 (Homological functors on modules (Tor, Ext, etc.) in associative algebras), 16E05, 20K35. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For R-modules M and N, Extⁿ<sub>R</sub>(M, N) is the n-th cohomology of Hom<sub>R</sub>(P<sub>•</sub>, N) for any projective resolution P<sub>•</sub> → M (equivalently, the right derived functor of Hom<sub>R</sub>(M, −)).

**Problem.** Every short exact sequence induces a long exact sequence in Ext, and Ext¹<sub>R</sub>(M, N) is in natural bijection with equivalence classes of module extensions 0 → N → E → M → 0 (with 0 corresponding to the split extension).

**How the definition helps.** Applying Hom(−, N) to a projective resolution captures exactly the obstruction to lifting maps across surjections, turning a short exact sequence into a long exact sequence by the snake lemma (our own). Pushing out the first syzygy sequence along a 1-cocycle builds the Yoneda extension directly (our own).

**Wikipedia:** [Ext functor](https://en.wikipedia.org/wiki/Ext_functor). It says: “In mathematics, the Ext functors are the derived functors of the Hom functor. The name comes from the fact that the first Ext group Ext¹ classifies extensions of one module by another.”

**Sources:**

- H. Cartan &amp; S. Eilenberg, Homological Algebra (1956)
- C. A. Weibel, An Introduction to Homological Algebra (1994)

### Tor as derived tensor makes flatness Tor₁ = 0 and symmetric in both slots

**Remember:** Defining Torₙ(M, N) as the left derived functor of M ⊗<sub>R</sub> N turns flatness into Tor₁ = 0 and computes Tor from either side.

*True by definition.* Rank \#1241. MSC 16E30 (Homological functors on modules (Tor, Ext, etc.) in associative algebras), 18G15. arXiv math.RA, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The Tor functors Torₙ<sup>R</sup>(M, N) are the left derived functors of the tensor product M ⊗<sub>R</sub> N, computed by taking homology of P• ⊗<sub>R</sub> N for a projective (or flat) resolution P• → M.

**Problem.** Torₙ<sup>R</sup>(M, N) is balanced (computable by resolving either M or N), gives long exact sequences repairing tensor's failure of left exactness, and characterizes flat modules by Tor₁<sup>R</sup>(M, −) = 0.

**How the definition helps.** Keeping the full derived homology of P• ⊗<sub>R</sub> N instead of only its 0th term automatically restores long exact sequences and detects failure of left exactness at degree 1 (our own). The work moves to proving balance (via the double complex of two resolutions) and computing Tor for group, Lie, and Hochschild homology (our own).

**Wikipedia:** [Tor functor](https://en.wikipedia.org/wiki/Tor_functor). It says: “the Tor functors are the derived functors of the tensor product of modules over a ring. Along with the Ext functor, Tor is one of the central concepts of homological algebra... The homology of groups, Lie algebras, and associative algebras can all be defined in terms of Tor.”

**Sources:**

- H. Cartan &amp; S. Eilenberg, Homological Algebra (1956)

### The Grothendieck group K₀ is the universal additive invariant

**Remember:** Forcing \[B\] = \[A\] + \[C\] on every short exact sequence makes K₀(R) the universal target for additive invariants.

*True by definition.* Rank \#239. MSC 16E20 (Grothendieck groups, K-theory, etc.), 19A49, 13D15. arXiv math.KT, math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For an abelian category (or finitely generated projective R-modules), the Grothendieck group K₀ is the abelian group generated by isomorphism classes \[M\] modulo the relations \[B\] = \[A\] + \[C\] for every short exact sequence 0 → A → B → C → 0.

**Problem.** Every additive invariant (dimension, length, rank, Euler characteristic) factors uniquely through K₀, and for a finite-dimensional algebra K₀(mod A) is freely generated by the classes of the simple modules.

**How the definition helps.** Building the short-exact-sequence relations directly into the quotient makes the universal property tautological (our own). For finite-length modules, Jordan–Hölder uniqueness turns the composition-factor count into an explicit isomorphism onto ℤⁿ (our own).

**Wikipedia:** [Grothendieck group](https://en.wikipedia.org/wiki/Grothendieck_group). It says: “This abelian group is constructed from M in the most universal way, in the sense that any abelian group containing a homomorphic image of M will also contain a homomorphic image of the Grothendieck group of M.”

**Sources:**

- J. Rosenberg, Algebraic K-Theory and Its Applications (1994)
- C. A. Weibel, The K-book: An Introduction to Algebraic K-Theory (2013)

### Defining Hochschild homology as Tor over Aᵉ makes it Morita invariant

**Remember:** Writing HHₙ(A) = Torₙ<sup>Aᵉ</sup>(A, A) lets a Morita bimodule transport resolutions, making HH Morita invariant.

*True by definition. Confidence: medium.* Rank \#1140. MSC 16E40 ((Co)homology of rings and associative algebras (e.g., Hochschild, cyclic, dihedral, etc.)), 19D55, 16D90. arXiv math.KT, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For an algebra A over a field k and an A-bimodule M, the Hochschild homology HHₙ(A, M) is Torₙ of A and M over Aᵉ = A ⊗ₖ Aᵒᵖ. Here A-bimodules are the same as Aᵉ-modules, and HHₙ(A) means HHₙ(A, A).

**Problem.** If k-algebras A and B have k-linearly equivalent module categories, then HHₙ(A) ≅ HHₙ(B) for every n ≥ 0. In particular, HHₙ(Mₘ(A)) ≅ HHₙ(A) for every positive matrix size m.

**How the definition helps.** Morita equivalences come from tensoring with bimodules, which carry A to B and Tor over Aᵉ to Tor over Bᵉ (our own). With the explicit chain complex, one must instead build a trace map from Mₘ(A) to A and a chain homotopy by hand. The work went into the theorem that the explicit complex computes Tor.

**Wikipedia:** [Hochschild homology](https://en.wikipedia.org/wiki/Hochschild_homology). It says: “Bimodules over A are essentially the same as modules over the enveloping algebra of A, so in particular A and M can be considered as Aᵉ-modules.”

**Sources:**

- [J.-L. Loday, Cyclic Homology, 2nd ed., Grundlehren der mathematischen Wissenschaften 301, Springer (1998)](https://doi.org/10.1007/978-3-662-11389-9)

### Syzygy kernels along projective resolutions shift Ext and Tor down in degree

**Remember:** Taking the kernel ΩM of a projective cover P → M shifts Ext<sup>n+1</sup>(M, N) ≅ Extⁿ(ΩM, N), reducing all degrees to Ext¹.

*Makes the theorem clean to state or prove.* Rank \#6232. MSC 16E05 (Syzygies, resolutions, complexes in associative algebras), 16E30. arXiv math.RA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A projective resolution of a module M is an exact sequence ⋯ → P₁ → P₀ → M → 0 of projective modules; the first syzygy ΩM is ker(P₀ → M), and higher syzygies iterate ΩᵏM = Ω(Ωᵏ⁻¹M).

**Problem.** Syzygies are well-defined up to projective summands (Schanuel's lemma), and dimension shifting identifies Ext<sup>n+1</sup>(M, N) ≅ Extⁿ(ΩM, N) and Tor<sub>n+1</sub>(M, N) ≅ Torₙ(ΩM, N) for all n ≥ 1.

**How the definition helps.** Because Extⁱ(P, −) and Torᵢ(P, −) vanish for projective P and i ≥ 1, the long exact sequence of 0 → ΩM → P₀ → M → 0 collapses to isomorphisms shifting degree down by 1 (our own). The hard work shifts to proving projective resolutions terminate in finite length (such as Hilbert's syzygy theorem) (our own).

**Wikipedia:** [Resolution (algebra)](https://en.wikipedia.org/wiki/Resolution_%28algebra%29), [Linear relation](https://en.wikipedia.org/wiki/Linear_relation). It says: “The syzygy module depends on the choice of a generating set, but it is unique up to the direct sum with a free module... Higher order syzygy modules are defined recursively: a first syzygy module of a module M is simply its syzygy module.”

**Sources:**

- C. A. Weibel, An Introduction to Homological Algebra (1994)

### Tilting complexes detect derived Morita equivalence (Rickard)

**Remember:** A compact generator T with no self-Ext realizes every derived equivalence as RHom(T, −) to End(T).

*Makes the theorem clean to state or prove.* Rank \#6060. MSC 16E35 (Derived categories and associative algebras). arXiv math.RA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A tilting complex is a bounded complex T of finitely generated projective modules with Hom(T, T\[i\]) = 0 in the derived category for every i ≠ 0. It must also generate every such bounded complex by shifts, cones and direct summands.

**Problem.** Two algebras over a field k have k-linearly triangulated equivalent unbounded derived categories exactly when one is End(T), computed in the derived category, for a tilting complex T over the other.

**How the definition helps.** The definition lists the properties of the image of the ring under a derived equivalence, so one direction is immediate (our own explanation). Rickard's theorem gives the converse, building an equivalence that sends T to the ring End(T).

**Paper or page:** [Rickard's Derived Morita Theory: Review and Outlook](https://arxiv.org/abs/2509.06369v1). It says: “the regular representation of B can be obtained from T and its shifts by forming extensions and taking direct summands.”

**Sources:**

- [Jeremy Rickard, Morita Theory for Derived Categories](https://doi.org/10.1112/jlms/s2-39.3.436)

### The Gerstenhaber bracket turns associativity into \[μ, μ\] = 0

**Remember:** Packaging associator compositions into \[f, g\] turns associativity into \[μ, μ\] = 0 and deformations into Maurer–Cartan.

*True by definition.* Rank \#4604. MSC 16E40 ((Co)homology of rings and associative algebras (e.g., Hochschild, cyclic, dihedral, etc.)), 16S80. arXiv math.RA, math.QA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Gerstenhaber bracket of two bilinear maps f, g on a vector space A is \[f,g\] = f ∘ g + g ∘ f. Here (f ∘ g)(a,b,c) = f(g(a,b),c) − f(a,g(b,c)) (our own).

**Problem.** Over a field of characteristic not 2, a bilinear map μ on A is associative if and only if \[μ, μ\] = 0. If μ is associative, then μ + c is associative if and only if c satisfies the Maurer–Cartan equation dc + ½\[c, c\] = 0, where dc = \[μ, c\].

**How the definition helps.** With f = g = μ, the map μ ∘ μ sends (a,b,c) to μ(μ(a,b),c) − μ(a,μ(b,c)), which is the associator of μ (our own). So \[μ, μ\] = 2 μ ∘ μ vanishes exactly when μ is associative, once 2 is invertible (our own). Expanding \[μ + c, μ + c\] = 0 with \[μ, μ\] = 0 gives 2\[μ, c\] + \[c, c\] = 0, which is the Maurer–Cartan equation (our own).

**nLab:** [formal deformation quantization](https://ncatlab.org/nlab/show/formal+deformation+quantization). It says: “Note that μ is associative iff μ ∘ μ = 0 iff \[μ, μ\] = 0.”

**Sources:**

- [M. Gerstenhaber, The cohomology structure of an associative ring, Annals of Mathematics 78 (1963)](https://doi.org/10.2307/1970343)

### Schanuel's lemma makes projective dimension independent of the resolution

**Remember:** Two projective presentations satisfy K ⊕ P′ ≅ K′ ⊕ P, so syzygies and projective dimension are well-defined.

*Makes the theorem clean to state or prove.* Rank \#5084. MSC 16E05 (Syzygies, resolutions, complexes in associative algebras), 16E10, 13D02. arXiv math.RA, math.AC. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given a short exact sequence 0 → K → P → M → 0 with P projective, K is a first syzygy of M. Projective dimension measures the shortest length of a projective resolution of M.

**Problem.** Schanuel's lemma: if 0 → K → P → M → 0 and 0 → K′ → P′ → M → 0 have P and P′ projective, then K ⊕ P′ ≅ K′ ⊕ P. Consequently, whether a syzygy is projective—and hence projective dimension—is independent of the resolution.

**How the definition helps.** Forming the pullback of P → M ← P′ splits along both projections because P and P′ are projective, yielding K ⊕ P′ ≅ pullback ≅ K′ ⊕ P in three lines (our own). Iterating this makes dimension shifting and projective dimension completely canonical (our own).

**Wikipedia:** [Schanuel's lemma](https://en.wikipedia.org/wiki/Schanuel%27s_lemma). It says: “Schanuel's lemma, named after Stephen Schanuel, allows one to compare how far modules depart from being projective. It is useful in defining the Heller operator in the stable category, and in giving elementary descriptions of dimension shifting.”

**Sources:**

- T. Y. Lam, Lectures on Modules and Rings (1999)
- C. A. Weibel, An Introduction to Homological Algebra (1994)

### The graded Leibniz rule makes dg algebra cohomology a graded algebra

**Remember:** Requiring d(ab) = (da)b + (−1)<sup>\|a\|</sup>a(db) closes cocycles and coboundaries, making H\*(A) a graded algebra.

*True by definition.* Rank \#2124. MSC 16E45 (Differential graded algebras and applications (associative algebraic aspects)), 18G35, 55N45. arXiv math.KT, math.AT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A differential graded algebra is a graded algebra A with a degree-1 linear map d satisfying d² = 0 and the graded Leibniz rule d(ab) = (da)b + (−1)ᵖ a(db) for a ∈ Aᵖ. Its cohomology H\*(A) is ker(d)/im(d).

**Problem.** For every differential graded algebra A, the product of A induces a product on H(A), and with it H(A) is a graded algebra. Two examples. The differential forms on a smooth manifold, with the wedge product and the exterior derivative, give the de Rham cohomology ring. The singular cochains of a space, the functions on maps of simplices into it, with the cup product, give the singular cohomology ring.

**How the definition helps.** The Leibniz rule is exactly what the proof needs. If da = 0 and db = 0, then d(ab) = (da)b ± a(db) = 0, so a product of cocycles is a cocycle. If also a = dc, then ab = (dc)b = d(cb), because the other term of d(cb) contains db = 0. So a coboundary times a cocycle is a coboundary, and the same holds on the other side. So the class of ab depends only on the classes of a and b (our own account). The rule also gives d(1) = 0, and the associative law passes to H(A). No step is hard. The work is to check the Leibniz rule in each example, for the cup product by the faces of a simplex. The cup product of cochains is not graded commutative, but the product on cohomology is, and that needs a separate proof.

**Wikipedia:** [Differential graded algebra](https://en.wikipedia.org/wiki/Differential_graded_algebra). It says: “In fact, the homology groups form a DGA with zero differential. Analogously, one can define the cohomology groups of a cochain complex, which also form a graded algebra with zero differential.”

**Paper or page:** [Differential Graded Algebra, Definition 22.3.1](https://stacks.math.columbia.edu/tag/061V). It says: “a cochain complex A<sup>•</sup> of R-modules endowed with R-bilinear maps A<sup>n</sup> × A<sup>m</sup> → A<sup>n+m</sup>, (a, b) ↦ ab such that d<sup>n+m</sup>(ab) = d<sup>n</sup>(a)b + (−1)<sup>n</sup> a d<sup>m</sup>(b) and such that ⨁ A<sup>n</sup> becomes an associative and unital R-algebra.”

**Sources:** none listed.

### Hochschild cohomology as bimodule Ext is a derived invariant

**Remember:** Defining HH\*(A) as derived endomorphisms of A in D(Aᵉ) makes it invariant under derived equivalence.

*True by definition. Confidence: medium.* Rank \#5208. MSC 16E40 ((Co)homology of rings and associative algebras (e.g., Hochschild, cyclic, dihedral, etc.)), 16E35, 18G80. arXiv math.RA, math.KT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Hochschild cohomology HHⁿ(A, A) is the group of maps from A to A\[n\] in the derived category of A-bimodules, with composition as product.

**Problem.** Let A and B be algebras over a field k with k-linearly equivalent derived categories of modules. Then HH\*(A, A) ≅ HH\*(B, B) as graded rings.

**How the definition helps.** An equivalence of bimodule derived categories that sends A to B preserves maps between shifts and their composition, so it carries HH\*(A, A) to HH\*(B, B) as a ring (our own). Rickard's derived Morita theorem gives a two-sided tilting complex for the two algebras. Tensoring with it and its inverse on both sides gives a bimodule derived equivalence that sends A to B (our own).

**nLab:** [derived Morita equivalence](https://ncatlab.org/nlab/show/derived+Morita+equivalence). It says: “The existence of a tilting complex is necessary and sufficient for an equivalence between the unbounded derived categories of two rings.”

**Sources:**

- [J. Rickard, Derived equivalences as derived functors, Journal of the London Mathematical Society 43 (1991)](https://doi.org/10.1112/jlms/s2-43.1.37)

### Smoothness in the HKR theorem excludes the dual numbers

**Remember:** Requiring maps to lift across square-zero ideals excludes k\[ε\]/(ε²) so Hochschild homology equals differential forms.

*Rules out counterexamples.* Rank \#5532. MSC 16E40 ((Co)homology of rings and associative algebras (e.g., Hochschild, cyclic, dihedral, etc.)), 13D03. arXiv math.KT, math.AC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A commutative k-algebra A is smooth when it is finitely presented and every k-algebra map A → C/J lifts to C, for every commutative k-algebra C and square-zero ideal J.

**Problem.** Let A be a smooth commutative algebra over a field, and let Ωⁿ be the nth exterior power over A of its module Ω¹ of Kähler differentials. Then the Hochschild homology HHₙ(A) is isomorphic to Ωⁿ.

**How the definition helps.** Smoothness makes the kernel of A ⊗ A → A locally generated by a regular sequence, so local Koszul resolutions give the n-forms (our own). The dual numbers k\[x\]/(x²) in characteristic 0 are not smooth, and there Ω² = 0 (our own). A periodic resolution over Aᵉ gives HHₙ(A) ≅ k for every n ≥ 1, so HH₂(A) ≠ Ω² (our own).

**nLab:** [Hochschild-Kostant-Rosenberg theorem](https://ncatlab.org/nlab/show/Hochschild-Kostant-Rosenberg+theorem). It says: “the A-module of Kähler differentials Ω¹ₖ(A) is a projective object”

**Sources:**

- [G. Hochschild, B. Kostant and A. Rosenberg, Differential forms on regular affine algebras, Transactions of the AMS 102 (1962)](https://doi.org/10.1090/s0002-9947-1962-0142598-8)

### Tor-defined weak dimension makes Noetherian global dimension two-sided

**Remember:** Defining weak dimension via symmetric Torₙ(M, N) forces left and right global dimensions of Noetherian rings equal.

*True by definition.* Rank \#3973. MSC 16E10 (Homological dimension in associative algebras). arXiv math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The weak global dimension of a nonzero ring R is the largest n, possibly infinite, with Torₙᴿ(M, N) ≠ 0 for some right module M and left module N.

**Problem.** If a ring R is Noetherian on both sides, then its left and right global dimensions are equal. Both equal the weak global dimension of R.

**How the definition helps.** Tor uses both sides, so weak global dimension is unchanged by passage to the opposite ring. Auslander's theorem identifies it with right global dimension for right Noetherian rings. Applying the theorem also to the opposite ring gives the left equality (our own deduction).

**Wikipedia:** [Global dimension](https://en.wikipedia.org/wiki/Global_dimension). It says: “if A is a Noetherian ring, both of these dimensions turn out to be equal to weak global dimension, whose definition is left-right symmetric.”

**Sources:**

- [M. Auslander, On the dimension of modules and algebras (III): global dimension, Nagoya Mathematical Journal (1955)](https://doi.org/10.1017/S0027763000023291)

### Bimodule resolutions of an algebra bound its global dimension

**Remember:** Tensoring a projective A-bimodule resolution with any module M bounds gldim(A) by Hochschild dimension.

*Makes the theorem clean to state or prove.* Rank \#9742. MSC 16E10 (Homological dimension in associative algebras), 16E40, 16H05. arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The projective dimension of a module is the shortest length of a resolution of it by projective modules. The Hochschild dimension of a nonzero unital algebra A over a field k is the projective dimension of A as an A-bimodule. A is separable when this dimension is 0.

**Problem.** The global dimension of an algebra A over a field k, the largest projective dimension of a left A-module, is at most its Hochschild dimension. In particular a separable algebra has global dimension 0, so it is semisimple.

**How the definition helps.** Tensoring a projective bimodule resolution of A with a left module M gives a projective resolution of M of the same length (our own proof). Exactness survives because the resolution splits as right modules, and summands of free bimodules give summands of free left modules. So M has projective dimension at most the Hochschild dimension.

**Wikipedia:** [Separable algebra](https://en.wikipedia.org/wiki/Separable_algebra). It says: “A K-algebra A is separable if and only if it is projective when considered as a left module of Aᵉ in the usual way.”

**Sources:** none listed.

### Square-zero Hochschild extensions of an algebra are classified by HH²

**Remember:** Recording failure of a k-linear section to multiply gives a 2-cocycle matching extensions to HH²(R, N).

*True by definition.* Rank \#6675. MSC 16E40 ((Co)homology of rings and associative algebras (e.g., Hochschild, cyclic, dihedral, etc.)). arXiv math.RA, math.KT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A Hochschild extension of a k-algebra R by an R-bimodule N is an algebra surjection E → R with a k-linear splitting and kernel N. The kernel has zero products, and E acts on it through R by the given bimodule actions. Equivalent extensions are isomorphic by a map that is the identity on R and N.

**Problem.** Equivalence classes of Hochschild extensions of R by N are in bijection with the Hochschild cohomology group HH²(R, N), which is 2-cocycles modulo coboundaries.

**How the definition helps.** The k-linear splitting writes E as R ⊕ N with product (a, m)(b, n) = (ab, an + mb + f(a, b)) (our own). Associativity of E is exactly the 2-cocycle condition on f, and changing the splitting changes f by a coboundary (our own).

**nLab:** [Hochschild cohomology](https://ncatlab.org/nlab/show/Hochschild+cohomology). It says: “For R a k-algebra and N an R-bimodule, equivalence classes of Hochschild extensions of R by N are in bijection with degree 2 Hochschild cohomology HH²(R,N).”

**Sources:**

- [G. Hochschild, On the cohomology groups of an associative algebra, Annals of Mathematics 46 (1945)](https://doi.org/10.2307/1969145)

### Derived categories of dg modules depend only on quasi-isomorphism class

**Remember:** Inverting cohomology isomorphisms turns every quasi-isomorphism of dg algebras into an equivalence on D(A).

*Makes the theorem clean to state or prove.* Rank \#7169. MSC 16E45 (Differential graded algebras and applications (associative algebraic aspects)), 18G80. arXiv math.KT, math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The derived category D(A) of a dg algebra A is made from dg A-modules by making every quasi-isomorphism invertible. A quasi-isomorphism is a map that is an isomorphism on cohomology.

**Problem.** Let A → B be a quasi-isomorphism of dg algebras over a ring R. Then the derived tensor product with B is an equivalence from D(A) to D(B), with inverse the restriction of scalars.

**How the definition helps.** In D(A), the quasi-isomorphism A → B is invertible, so the unit of the tensor–restriction adjunction is invertible at the generator A (our own argument). Both functors preserve sums and triangles, so the unit is invertible everywhere and the tensor functor is fully faithful. Its image contains the generator B and is closed under sums and triangles, so it is an equivalence.

**Paper or page:** [Lemma 22.37.1](https://stacks.math.columbia.edu/tag/09S6). It says: “gives an R-linear equivalence of triangulated categories with quasi-inverse the restriction functor N ↦ N<sub>A</sub>.”

**Sources:** none listed.

### Separability as Aᵉ-projectivity kills higher Hochschild cohomology

**Remember:** Being projective over Aᵉ = A ⊗ Aᵒᵖ forces Extⁿ<sub>Aᵉ</sub>(A, M) = HHⁿ(A, M) = 0 for all n ≥ 1 at once.

*True by definition.* Rank \#10837. MSC 16E40 ((Co)homology of rings and associative algebras (e.g., Hochschild, cyclic, dihedral, etc.)), 16H05. arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A k-algebra A over a field k is separable when A is projective as a module over Aᵉ = A ⊗ₖ Aᵒᵖ. Modules over Aᵉ are the same as A-bimodules, that is, modules with commuting left and right actions of A.

**Problem.** A separable algebra A has Hochschild cohomology HHⁿ(A, M) = 0 for every A-bimodule M and every n ≥ 1. In particular, every derivation of A into a bimodule M is inner, that is, of the form a ↦ am − ma.

**How the definition helps.** Hochschild cohomology is Ext over Aᵉ from A to M. Projectivity of A makes every positive Ext group vanish (our own argument). In degree one this group is derivations modulo inner derivations, so every derivation is inner.

**nLab:** [separable algebra](https://ncatlab.org/nlab/show/separable+algebra). It says: “Third, a k-algebra A is separable if and only if it is projective when considered as a left module of Aᵉ in the usual way.”

**Sources:** none listed.

### Weak dimension zero characterizes von Neumann regular rings

**Remember:** Asking every module to be flat (weak dim 0) captures von Neumann regular rings (a = axa) exactly.

*Makes the theorem clean to state or prove.* Rank \#10181. MSC 16E50 (von Neumann regular rings and generalizations (associative algebraic aspects)), 16E10. arXiv math.RA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A ring R is von Neumann regular when each a ∈ R has some x with axa = a. A module is flat when tensoring with it preserves injective maps. A ring has weak global dimension 0 when every left module is flat.

**Problem.** A ring is von Neumann regular exactly when its weak global dimension is 0, that is, when every module is flat. An infinite product of fields is such a ring, but its global dimension is not 0.

**How the definition helps.** If axa = a, then xa is idempotent and Ra = R·xa is a direct summand of R (our own explanation). So finitely generated left ideals are direct summands, which makes every module flat (our own explanation). Conversely, flatness of R/Ra gives aR ∩ Ra = aRa, so a = ara for some r (our own explanation). An infinite product of fields is regular coordinatewise, but its infinite descending chain of ideals makes it not semisimple, so its global dimension is not 0.

**Wikipedia:** [Weak dimension](https://en.wikipedia.org/wiki/Weak_dimension). It says: “A Von Neumann regular ring has weak global dimension 0. A product of infinitely many fields has weak global dimension 0 but its global dimension is nonzero.”

**Paper or page:** [Stacks Project, More Algebra, Lemma 15.105.5](https://stacks.math.columbia.edu/tag/092F). It says: “A has weak dimension ≤ 0, A is absolutely flat, A is reduced and every prime is maximal, and every local ring of A is a field.”

**Sources:** none listed.

### Hereditary global dimension one makes the Euler form depend only on dimensions

**Remember:** Vanishing Ext² in a hereditary ring cuts the Euler form to dim Hom − dim Ext¹, depending only on dimensions.

*Makes the theorem clean to state or prove.* Rank \#9520. MSC 16E60 (Semihereditary and hereditary rings, free ideal rings, Sylvester rings, etc.), 16G20. arXiv math.RT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A ring is hereditary when every module has a projective resolution of length at most 1. Equivalently, every submodule of a projective module is projective.

**Problem.** Let M and N be finite-dimensional representations over k of a finite acyclic quiver Q, with dimension vectors m and n. Then dim Hom(M,N) − dim Ext¹(M,N) = ∑ᵢ mᵢnᵢ − ∑ᵢ→ⱼ mᵢnⱼ, summed over the vertices i and over the arrows i → j.

**How the definition helps.** The path algebra kQ is hereditary, and its modules are the representations of Q. So Ext² and higher vanish, and Hom minus Ext¹ is the whole Euler characteristic, which a length-1 resolution computes. Apply Hom(−, N) to the standard resolution of M. Its two terms are the linear maps Mᵢ → Nᵢ over vertices and Mᵢ → Nⱼ over arrows (our own summary).

**Wikipedia:** [Hereditary ring](https://en.wikipedia.org/wiki/Hereditary_ring). It says: “An important example of a (left) hereditary ring is the path algebra of a quiver. This is a consequence of the existence of the standard resolution (which is of length 1) for modules over a path algebra.”

**Sources:** none listed.

### Semihereditary rings keep finitely generated submodules of projectives projective

**Remember:** Limiting heredity to finitely generated ideals keeps wdim ≤ 1 and captures Bézout and Prüfer rings.

*Makes the theorem clean to state or prove.* Rank \#10592. MSC 16E60 (Semihereditary and hereditary rings, free ideal rings, Sylvester rings, etc.), 16D40. arXiv math.RA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A ring R is left semihereditary if every finitely generated submodule of a projective left R-module is projective (equivalently, every finitely generated left ideal is projective).

**Problem.** Every finitely generated submodule of a projective module over a left semihereditary ring splits as a direct sum of finitely generated ideals, its weak dimension is at most 1, and commutative semihereditary domains are precisely Prüfer domains.

**How the definition helps.** Narrowing the quantifier from arbitrary ideals to finitely generated ideals preserves Kaplansky's splitting on finite pieces and weak dimension ≤ 1 without forcing Noetherianity or global dimension ≤ 1 (our own). The work lies in checking that projectivity of finitely generated ideals extends inductively to all finitely generated submodules of free modules (our own).

**Wikipedia:** [Hereditary ring](https://en.wikipedia.org/wiki/Hereditary_ring). It says: “a ring R is called hereditary if all submodules of projective modules over R are again projective. If this is required only for finitely generated submodules, it is called semihereditary.”

**Sources:**

- T. Y. Lam, Lectures on Modules and Rings (1999)

### Perfect complexes as compact objects survive derived equivalence

**Remember:** Characterizing bounded projective complexes as compact objects makes them invariant under derived equivalence.

*True by definition.* Rank \#9954. MSC 16E35 (Derived categories and associative algebras). arXiv math.RA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A perfect complex over a ring is one quasi-isomorphic to a bounded complex of summands of finite free modules. Equivalently, it is compact in the derived category: every map from it into a direct sum factors through a finite subsum.

**Problem.** An equivalence between the unbounded derived categories of two rings restricts to an equivalence between their perfect complexes.

**How the definition helps.** An equivalence preserves maps and direct sums, so it preserves compact objects, which are the perfect complexes (our own argument). That compact objects are the perfect complexes comes from the compact generator theorem applied to the ring in degree zero.

**Paper or page:** [Rickard's Derived Morita Theory: Review and Outlook](https://arxiv.org/abs/2509.06369v1). It says: “the full subcategory of T spanned by the compact objects coincides with its smallest idempotent complete triangulated subcategory which contains G.”

**Sources:**

- [Amnon Neeman, The Grothendieck duality theorem via Bousfield’s techniques and Brown representability](https://doi.org/10.1090/s0894-0347-96-00174-9)

### Finite global dimension makes the Cartan matrix invertible over ℤ

**Remember:** Resolving each simple by projectives writes basis vectors as integer combos of Cartan columns, giving det = ±1.

*True by definition.* Rank \#2227. MSC 16E10 (Homological dimension in associative algebras), 16G10, 16E20. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let S₁, …, Sₙ be the simple modules of a finite-dimensional algebra, and let Pⱼ be the indecomposable projective module that maps onto Sⱼ. The Cartan matrix has entry (i, j) equal to the number of times Sᵢ occurs in a composition series of Pⱼ.

**Problem.** Let a finite-dimensional algebra have finite global dimension, so that every simple module has a finite resolution by projective modules. Then the determinant of its Cartan matrix is 1 or −1 (Eilenberg).

**How the definition helps.** Column j of the Cartan matrix is the vector in ℤⁿ that counts the composition factors of Pⱼ. A finite projective resolution of Sᵢ writes its vector as an alternating sum of vectors of projectives, so the columns span ℤⁿ (our own summary). A square integer matrix whose columns span ℤⁿ has determinant ±1. For k\[x\]/(x²) the Cartan matrix is (2), so that algebra has infinite global dimension.

**Wikipedia:** [Cartan matrix](https://en.wikipedia.org/wiki/Cartan_matrix). It says: “a Cartan matrix is defined by considering a (finite) set of principal indecomposable modules and writing composition series for them in terms of irreducible modules, yielding a matrix of integers counting the number of occurrences of an irreducible module.”

**Sources:**

- [S. Eilenberg, Algebras of cohomologically finite dimension, Commentarii Mathematici Helvetici (1954)](https://doi.org/10.1007/BF02566937)

### Pseudo-inverses make commutative von Neumann regular rings a variety

**Remember:** Fixing unique ā with aāa = a and āaā = ā turns commutative von Neumann regular rings into an equational variety.

*Makes the theorem clean to state or prove.* Rank \#10547. MSC 16E50 (von Neumann regular rings and generalizations (associative algebraic aspects)), 08B05. arXiv math.AC, math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A pseudo-inverse of a is an element x that is a regular inverse of a and has a as its own regular inverse: axa = a and xax = x. A ring is von Neumann regular when every a has some x with axa = a.

**Problem.** Commutative von Neumann regular rings are exactly the commutative rings with an operation a ↦ ā such that aāa = a and āaā = ā. So they form a variety of algebras, and every ring map between them preserves ā.

**How the definition helps.** In a commutative von Neumann regular ring, each a has exactly one pseudo-inverse, so ā is an operation defined by equations (our own calculation). If axa = a, then xax is a pseudo-inverse of a. For two pseudo-inverses b and c of a, ab = ac, so b = ab² = abc = ac² = c. Uniqueness makes every ring map preserve ā.

**nLab:** [von Neumann regular ring](https://ncatlab.org/nlab/show/von+Neumann+regular+ring). It says: “commutative vN rings form a variety of algebras: they are the same as commutative rings equipped with a pseudo-inversion operation a ↦ ā satisfying a ā a = a and ā a ā = ā.”

**Sources:**

- [John von Neumann, On regular rings, Proc. Natl. Acad. Sci. USA 22 (1936) 707–713](https://doi.org/10.1073/pnas.22.12.707)

### Baer and Rickart rings turn annihilators into idempotent projections

**Remember:** Requiring every (principal) right annihilator to be eR for an idempotent e algebraicizes von Neumann projection lattices.

*True by definition.* Rank \#12385. MSC 16E50 (von Neumann regular rings and generalizations (associative algebraic aspects)), 16W10. arXiv math.RA, math.OA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A ring R is a Baer ring if the right annihilator of every subset is generated by an idempotent eR; R is a right Rickart (or right PP) ring if the right annihilator of every single element is generated by an idempotent (equivalently, every principal right ideal is projective).

**Problem.** Every von Neumann algebra is a Baer \*-ring whose projections form a complete lattice supporting Type I, II, III classification purely algebraically, and every von Neumann regular ring is Rickart.

**How the definition helps.** Witnessing each annihilator directly by an idempotent eR splits every principal right ideal aR ≅ R/r.ann(a) = R/eR ≅ (1 − e)R as a direct summand of R immediately (our own). The hard work moves to Kaplansky's lattice-theoretic type decomposition for Baer \*-rings without Hilbert spaces (our own).

**Wikipedia:** [Baer ring](https://en.wikipedia.org/wiki/Baer_ring). It says: “Any von Neumann algebra is a Baer \*-ring, and much of the theory of projections in von Neumann algebras can be extended to all Baer \*-rings, For example, Baer \*-rings can be divided into types I, II, and III in the same way as von Neumann algebras. In the literature, left Rickart rings have also been termed left PP-rings.”

**Sources:**

- I. Kaplansky, Rings of Operators (1968)

### The alternating Ext Euler form makes tilting an isometry

**Remember:** Pairing \[M\], \[N\] by ∑ (−1)ⁱ dim Extⁱ(M, N) is derived invariant, making every tilting functor an isometry.

*True by definition.* Rank \#12599. MSC 16E20 (Grothendieck groups, K-theory, etc.), 16E35, 16E10. arXiv math.RT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a finite-dimensional k-algebra of finite global dimension, the Euler form pairs Grothendieck group classes by ⟨\[M\], \[N\]⟩ = ∑ᵢ (−1)ⁱ dimₖ Extⁱ(M, N). This is the alternating sum of the dimensions of maps from M to the shifts of N in the derived category.

**Problem.** Let T be a classical tilting module of projective dimension at most one over a finite-dimensional k-algebra A of finite global dimension. Then B = End<sub>A</sub>(T) has finite global dimension, and \[M\] ↦ \[Hom(T, M)\] − \[Ext¹(T, M)\] is an isometry of Grothendieck groups with Euler forms.

**How the definition helps.** The Euler form is read off from Hom spaces in the derived category, so a k-linear derived equivalence preserves it (our own explanation). Happel's tilting theorem gives that equivalence and finite global dimension for B. Since T has projective dimension at most one, only Hom and Ext¹ contribute to the image of a module class.

**Wikipedia:** [Tilting theory](https://en.wikipedia.org/wiki/Tilting_theory). It says: “If A has finite global dimension, then B also has finite global dimension, and the difference of F and F′ induces an isometry between the Grothendieck groups K₀(A) and K₀(B).”

**Sources:**

- [D. Happel, Triangulated Categories in the Representation Theory of Finite Dimensional Algebras, Cambridge University Press (1988)](https://doi.org/10.1017/CBO9780511629228)

### Finite representation type makes Gabriel's ADE theorem statable

**Remember:** Counting indecomposable quiver representations up to isomorphism isolates exactly the Dynkin types A, D, E.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#1844. MSC 16G20 (Representations of quivers and partially ordered sets), 16G60. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A quiver has finite representation type when it has only finitely many indecomposable finite-dimensional representations up to isomorphism. A representation puts a vector space at each vertex and a linear map on each arrow, and it is indecomposable if it is nonzero and not a direct sum of two nonzero ones.

**Problem.** Over an algebraically closed field, a finite connected quiver has finite representation type exactly when its underlying graph is Aₙ, Dₙ, E₆, E₇ or E₈. Its indecomposables then correspond to positive roots, with the vertex dimensions as coefficients.

**How the definition helps.** Finite type turns the classification into a finite list, since by Krull–Schmidt every representation is a sum of indecomposables (our own explanation). Gabriel's theorem identifies the connected quivers with such a list and matches their dimension vectors with positive roots.

**Wikipedia:** [Gabriel's theorem](https://en.wikipedia.org/wiki/Gabriel%27s_theorem), [Quiver (mathematics)](https://en.wikipedia.org/wiki/Quiver_%28mathematics%29). It says: “A quiver is of finite type if it has only finitely many isomorphism classes of indecomposable representations.”

**Sources:**

- [Gabriel, P. (1972). Unzerlegbare Darstellungen I. manuscripta mathematica 6.](https://doi.org/10.1007/BF01298413)
- [Bernstein, I. N., Gel'fand, I. M., Ponomarev, V. A. (1973). Coxeter functors and Gabriel's theorem. Russian Mathematical Surveys 28, 17–32.](https://doi.org/10.1070/RM1973v028n02ABEH001526)

### Path algebras turn quiver representations into modules over one algebra

**Remember:** Multiplying directed paths by concatenation identifies quiver representations with modules over kQ.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#3320. MSC 16G20 (Representations of quivers and partially ordered sets), 16E60. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A quiver Γ is a directed graph. Over a field K, its path algebra KΓ has the directed paths of Γ as a basis, with one length-zero path eᵢ at each vertex. Paths multiply by joining end to start when they meet, and the product is zero otherwise.

**Problem.** A representation of a quiver Γ puts a K-vector space at each vertex and a linear map on each arrow. If Γ has finitely many vertices, then representations of Γ over K are the same as modules over KΓ.

**How the definition helps.** With finitely many vertices, the eᵢ are idempotents that sum to 1, so they split a module M into vertex spaces eᵢM. Each arrow maps its source space to its target space. Conversely, composing arrow maps defines how each path acts on the sum of the vertex spaces (our own argument).

**Wikipedia:** [Quiver (mathematics)](https://en.wikipedia.org/wiki/Quiver_%28mathematics%29). It says: “This algebra has a unit element if and only if the quiver has only finitely many vertices. In this case, the modules over K Γ are naturally identified with the representations of Γ.”

**Sources:**

- [Gabriel, P. (1972). Unzerlegbare Darstellungen I. manuscripta mathematica 6.](https://doi.org/10.1007/BF01298413)

### Tilting modules transfer torsion pairs between distinct algebras

**Remember:** Requiring pdim(T) ≤ 1, Ext¹(T, T) = 0, and generating A lets Hom(T, −) and Ext¹(T, −) swap torsion pairs with End(T).

*Makes the theorem clean to state or prove.* Rank \#6747. MSC 16G10 (Representations of associative Artinian rings), 16E35. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A finitely generated module T over a finite-dimensional algebra A is a tilting module if pdim(T) ≤ 1, Ext¹<sub>A</sub>(T, T) = 0, and there is a short exact sequence 0 → A → T₀ → T₁ → 0 with T₀, T₁ ∈ add(T).

**Problem.** Brenner–Butler tilting theorem: for B = End<sub>A</sub>(T), the tilting functors Hom<sub>A</sub>(T, −) and Ext¹<sub>A</sub>(T, −) induce equivalences between complementary torsion pairs in mod-A and mod-B (and an equivalence Dᵇ(A) ≃ Dᵇ(B)).

**How the definition helps.** The three axioms are calibrated precisely so that Hom<sub>A</sub>(T, −) is exact on the torsion class Gen(T) while Ext¹<sub>A</sub>(T, −) vanishes on it and acts faithfully on the torsion-free class, splitting mod-A cleanly (our own). The hard work lies in proving the tilting pairs align with − ⊗<sub>B</sub> T and Tor₁<sup>B</sup>(−, T) and lift to derived equivalences (our own).

**Wikipedia:** [Tilting theory](https://en.wikipedia.org/wiki/Tilting_theory). It says: “A finitely-generated right A-module T is called a tilting module if it has the following three properties: T has projective dimension at most 1... Ext1A(T,T ) = 0. The right A-module A is the kernel of a surjective morphism between finite direct sums of direct summands of T.”

**Sources:**

- S. Brenner &amp; M. C. R. Butler, Generalizations of the Bernstein–Gelfand–Ponomarev reflection functors (1980)

### Tame and wild definitions split all algebras by Drozd's dichotomy

**Remember:** Separating 1-parameter families (tame) from k⟨x,y⟩-embeddings (wild) splits every algebra cleanly.

*Makes the theorem clean to state or prove.* Rank \#4964. MSC 16G60 (Representation type (finite, tame, wild, etc.) of associative algebras), 16G10. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Over an algebraically closed field k, a finite-dimensional algebra A is tame if for each dimension d almost all d-dimensional indecomposables lie in finitely many 1-parameter families, and wild if mod-A embeds mod-k⟨x, y⟩ faithfully (preserving indecomposables and isomorphism).

**Problem.** Drozd's tame–wild dichotomy theorem: every finite-dimensional algebra over an algebraically closed field is either tame or wild, and never both.

**How the definition helps.** Calibrating 'tame' to allow finitely many k\[t\]-parametrized families per dimension and 'wild' to mean capturing the universal two-matrix problem leaves zero intermediate gap once translated to bocses (our own). The deep work is Drozd's inductive matrix-reduction algorithm on bocses proving mutual exclusivity and exhaustiveness (our own).

**Wikipedia:** [Yuriy Drozd](https://en.wikipedia.org/wiki/Yuriy_Drozd). It says: “the "Drozd Dichotomy Theorem"—often called the tame-wild theorem—which proves that every finite-dimensional algebra over an algebraically closed field has either finite, tame, or wild representation type.”

**Sources:**

- Y. A. Drozd, Tame and wild matrix problems, Springer LNM 832 (1980)

### Kac–Moody roots classify indecomposable dimensions for every quiver

**Remember:** Reading dimension vectors as Kac–Moody roots matches real roots to unique indecomposables and imaginary roots to families.

*Makes the theorem clean to state or prove.* Rank \#5006. MSC 16G20 (Representations of quivers and partially ordered sets), 17B67. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For any finite quiver Q, its dimension-vector lattice ℤ<sup>Q₀</sup> carries the symmetric Cartan matrix and Kac–Moody root system of the underlying graph of Q, splitting positive roots into real and imaginary roots.

**Problem.** Kac's theorem: over an algebraically closed field, a dimension vector α arises from an indecomposable representation of Q iff α is a positive root of the Kac–Moody algebra; the indecomposable is unique iff α is a real root.

**How the definition helps.** Embedding quiver dimensions into the Kac–Moody root system extends Gabriel's ADE bijection to every finite quiver regardless of orientation, separating rigid indecomposables (real roots) from continuous families (imaginary roots) (our own). The deep work uses counting over finite fields and reflection functors (our own).

**Wikipedia:** [Gabriel's theorem](https://en.wikipedia.org/wiki/Gabriel%27s_theorem), [Quiver (mathematics)](https://en.wikipedia.org/wiki/Quiver_%28mathematics%29). It says: “Victor Kac (Kac (1983)) extended these results to all quivers, not only of Dynkin type, relating their indecomposable representations to the roots of Kac–Moody algebras.”

**Sources:**

- V. G. Kac, Infinite root systems, representations of graphs and invariant theory, Invent. Math. 56 (1980)

### Highest-weight categories guarantee standard filtrations and finite global dimension

**Remember:** Filtering injectives by poset-ordered standards gives finite global dimension and BGG reciprocity.

*Makes the theorem clean to state or prove.* Rank \#11387. MSC 16G10 (Representations of associative Artinian rings), 16E10. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A highest-weight category is a k-linear locally Artinian category with simples {S(λ)} indexed by a poset Λ and intermediate objects A(λ) ⊇ S(λ) (with lower composition factors) that filter every injective envelope I(λ) in increasing weight order.

**Problem.** Cline–Parshall–Scott theorem: finite highest-weight categories are precisely the module categories of quasi-hereditary algebras, which always have finite global dimension and obey BGG reciprocity.

**How the definition helps.** Stratifying injectives and projectives strictly along the poset Λ lets induction on weight length resolve every simple in finitely many steps, killing infinite homological cycles (our own). The hard work goes into exhibiting standard filtrations in Category O, Schur algebras, and algebraic group representations (our own).

**Wikipedia:** [Highest-weight category](https://en.wikipedia.org/wiki/Highest-weight_category). It says: “The poset Λ indexes an exhaustive set of non-isomorphic simple objects {S(λ)} in C. Λ also indexes a collection of objects {A(λ)} of objects of C such that there exist embeddings S(λ) → A(λ) such that all composition factors S(μ) of A(λ)/S(λ) satisfy μ &lt; λ... Each S(λ) has an injective envelope I(λ) in C equipped with an increasing filtration”

**Sources:**

- E. Cline, B. Parshall &amp; L. Scott, Finite-dimensional algebras and highest weight categories, J. Reine Angew. Math. 391 (1988)

### Bounding indecomposable dimensions forces finite representation type

**Remember:** A uniform dimension bound on indecomposables forces finite representation type (Brauer–Thrall I).

*Rules out counterexamples.* Rank \#9643. MSC 16G60 (Representation type (finite, tame, wild, etc.) of associative algebras), 16G10. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An Artin algebra has bounded representation type if there is a single finite upper bound on the lengths (dimensions) of all its finitely generated indecomposable modules.

**Problem.** First Brauer–Thrall theorem (Roiter 1968, Auslander 1974): any Artin algebra of bounded representation type has finite representation type; conversely, infinite type forces indecomposables of arbitrarily large length.

**How the definition helps.** Bounding indecomposable lengths lets Roiter's measure (or Auslander–Reiten sequences) build a finite chain of irreducible maps exhausting every indecomposable before lengths can escape (our own). The hard work lies in Roiter's inductive divisibility/measure proof and Bautista–Bongartz's proof of Brauer–Thrall II (our own).

**Wikipedia:** [Andrei Roiter](https://en.wikipedia.org/wiki/Andrei_Roiter). It says: “In a famous 1968 paper, he proved the first Brauer-Thrall conjecture. Roiter proved the first Brauer-Thrall conjecture for finite-dimensional algebras; his paper never mentioned Artin algebras, but his techniques work for Artin algebras as well.”

**Sources:**

- A. V. Roiter, Unboundedness of the dimensions of the indecomposable representations of an algebra which has infinitely many indecomposable representations, Izv. Akad. Nauk SSSR 32 (1968)

### Cohen–Macaulay modules classify curve singularities by representation type

**Remember:** Requiring depth = dim selects maximal Cohen–Macaulay modules, classifying simple singularities.

*Makes the theorem clean to state or prove.* Rank \#6181. MSC 16G50 (Cohen-Macaulay modules in associative algebras), 13C14. arXiv math.RT, math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Over a local Cohen–Macaulay algebra R (finitely generated and free over a regular subring S), a maximal Cohen–Macaulay (MCM) module is a finitely generated R-module that is free as an S-module (equivalently depth M = dim R).

**Problem.** Knörrer–Drozd–Greuel theorem: a hypersurface or curve singularity has finite Cohen–Macaulay representation type precisely when it is a simple ADE singularity, and every curve singularity obeys a finite/tame/wild trichotomy.

**How the definition helps.** Requiring freeness over a regular Noether normalization S turns MCM modules into matrix-factorization lattices with no embedded torsion, making Auslander–Reiten theory apply to singularities (our own). The hard work lies in classifying simple singularities via matrix problems and Knörrer periodicity (our own).

**Wikipedia:** [Cohen–Macaulay ring](https://en.wikipedia.org/wiki/Cohen%E2%80%93Macaulay_ring), [Yuriy Drozd](https://en.wikipedia.org/wiki/Yuriy_Drozd). It says: “Under mild assumptions, a local ring is Cohen–Macaulay exactly when it is a finitely generated free module over a regular local subring... Drozd and collaborators advanced the theory of Cohen–Macaulay modules over surface and curve singularities, notably proving that simple curve singularities possess only finitely many indecomposable Cohen–Macaulay modules.”

**Sources:**

- Y. Yoshino, Cohen–Macaulay Modules over Cohen–Macaulay Rings (1990)

### Minimal almost split maps make Auslander–Reiten sequences unique

**Remember:** Requiring right minimality makes almost split maps onto an indecomposable unique up to isomorphism.

*Rules out counterexamples.* Rank \#9981. MSC 16G70 (Auslander-Reiten sequences (almost split sequences) and Auslander-Reiten quivers). arXiv math.RT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A map f: E → M to an indecomposable module is right almost split when f has no right inverse but every map to M without a right inverse factors through f. It is right minimal when every endomorphism g of E with fg = f is invertible.

**Problem.** Two minimal right almost split maps to the same finite-dimensional module differ only by an isomorphism of sources.

**How the definition helps.** The two maps factor through each other, and minimality makes both composites of the comparison maps invertible, so they are isomorphisms (our own proof). Without minimality, a spare source summand mapped to zero keeps the map almost split, and projection away from it is a noninvertible g with fg = f (our own example).

**Wikipedia:** [Auslander–Reiten theory](https://en.wikipedia.org/wiki/Auslander%E2%80%93Reiten_theory). It says: “there is an almost-split sequence as above, which is unique up to isomorphism.”

**Paper or page:** [Largest exact structures and almost split sequences on hearts of twin cotorsion pairs](https://arxiv.org/abs/2306.06616v3). It says: “x is minimal left almost split (resp. y is minimal right almost split).”

**Sources:**

- [Maurice Auslander, A functorial approach to representation theory](https://doi.org/10.1007/bfb0094058)

### Lattices over orders bring local-global completion to integral representations

**Remember:** Restricting Λ-modules to finite R-torsion-free lattices lets p-adic completions govern global structure.

*Makes the theorem clean to state or prove.* Rank \#11734. MSC 16G30 (Representations of orders, lattices, algebras over commutative rings), 16H20. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For an R-order Λ over a Dedekind domain R with fraction field K, a Λ-lattice is a finitely generated Λ-module that is torsion-free (hence projective) over R, canonically embedded in the K-space M ⊗<sub>R</sub> K.

**Problem.** Every Λ-lattice equals the intersection of its localizations M\_𝔭 over all primes 𝔭 of R, and over a number-ring order only finitely many isomorphism classes of lattices exist in each rank (Jordan–Zassenhaus).

**How the definition helps.** Forcing R-torsion-freeness embeds M faithfully into M ⊗<sub>R</sub> K so localizations M\_𝔭 sit inside one common ambient vector space and glue cleanly (our own). The hard work lies in bounding class numbers and classifying indecomposable p-adic lattices for group rings ℤ<sub>p</sub>\[G\] (our own).

**Wikipedia:** [Lattice (module)](https://en.wikipedia.org/wiki/Lattice_%28module%29), [Order (ring theory)](https://en.wikipedia.org/wiki/Order_%28ring_theory%29). It says: “Any finitely-generated torsion-free module M over R can be considered as a full R-lattice by taking as the ambient space M⊗RK... A lattice M is equal to the intersection of all the localizations M(𝔭) of M at 𝔭.”

**Sources:**

- C. W. Curtis &amp; I. Reiner, Methods of Representation Theory I (1981)

### Unique projective composition series classify all Nakayama algebra modules

**Remember:** Forcing each indecomposable projective and injective to be uniserial makes every indecomposable a quotient of a projective.

*Makes the theorem clean to state or prove.* Rank \#11456. MSC 16G10 (Representations of associative Artinian rings), 16D80. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A finite-dimensional algebra is a Nakayama (or generalized uniserial) algebra if every left and right indecomposable projective module has a unique composition series (is uniserial).

**Problem.** Every indecomposable module over a Nakayama algebra is uniserial and isomorphic to a quotient P/radᵏ(P) of an indecomposable projective P, so Nakayama algebras always have finite representation type.

**How the definition helps.** Requiring projectives to be uniserial eliminates branching in their submodule lattices, so any minimal projective cover of an indecomposable module must have a single-chain image (our own). The hard work goes into Kupisch's series classifying all Nakayama algebras by their Loewy-length sequences (our own).

**Wikipedia:** [Nakayama algebra](https://en.wikipedia.org/wiki/Nakayama_algebra). It says: “a Nakayama algebra or generalized uniserial algebra is an algebra such that each left or right indecomposable projective module has a unique composition series. They were studied by Tadasi Nakayama (1940) who called them "generalized uni-serial rings".”

**Sources:**

- I. Assem, D. Simson &amp; A. Skowroński, Elements of the Representation Theory of Associative Algebras I (2006)

### Dividing out projective maps makes Auslander–Reiten duality hold

**Remember:** Modding Hom by projective-factoring maps turns Ext¹(M, N) into the exact dual of stable Hom(τ⁻¹N, M).

*Rules out counterexamples.* Rank \#11070. MSC 16G70 (Auslander-Reiten sequences (almost split sequences) and Auslander-Reiten quivers), 18G65. arXiv math.RT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Stable Hom is Hom modulo the maps that factor through a projective module, and costable Hom is Hom modulo the maps that factor through an injective module. Over an Artin algebra, finitely generated over a commutative Artinian ring, D is the duality over the base ring and τ is the Auslander–Reiten translate.

**Problem.** For finitely generated modules M and N over an Artin algebra, Ext¹(M, N) ≅ D stable Hom(τ⁻¹N, M) ≅ D costable Hom(N, τM). The formula fails with ordinary Hom.

**How the definition helps.** Maps through projectives or injectives contribute zero extensions, so they must be removed before Ext¹ can be dual to a Hom space. Over k\[x\]/(x²), N = k\[x\]/(x²) is injective and M = k has τk = k, so Ext¹(k, N) = 0 but Hom(N, k) = k (our own example). Auslander and Reiten build the duality through the transpose.

**Paper or page:** [A geometric model for the non-τ-rigid modules of type D̃ₙ](https://arxiv.org/abs/2507.02218). It says: “Then there are isomorphisms Ext¹(M,N) ≅ D H̲o̲m̲(τ⁻¹N, M) ≅ D H̅o̅m̅(N, τM).”

**Sources:**

- [Maurice Auslander and Idun Reiten, Representation theory of Artin algebras III, Almost split sequences, Communications in Algebra 3 (1975) 239–294](https://doi.org/10.1080/00927877508822046)

### Global and dominant dimension two characterize Auslander algebras

**Remember:** Bounding gl.dim ≤ 2 ≤ dom.dim bijectively classifies End(M)ᵒᵖ of representation-finite algebras.

*Makes the theorem clean to state or prove.* Rank \#12040. MSC 16G10 (Representations of associative Artinian rings), 16E10, 16G60. arXiv math.RT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An Artin algebra Γ is an Auslander algebra when its global dimension is at most 2 and its dominant dimension is at least 2. The second bound means the first two terms I, J of a minimal injective resolution 0 → Γ → I → J of Γ are projective.

**Problem.** Let Λ be representation-finite, with finitely many indecomposable finitely generated modules up to isomorphism, and let M be the sum of one of each. Then Λ ↦ End(M) is a bijection from Morita classes of such Artin algebras to Morita classes of Auslander algebras.

**How the definition helps.** The two bounds are exactly what End(M) satisfies when M contains every indecomposable. Every kernel of a map between sums of summands of M is again such a sum, which gives global dimension at most 2 (our own explanation). The Morita–Tachikawa theorem uses the projective-injective modules to recover Λ.

**Wikipedia:** [Auslander algebra](https://en.wikipedia.org/wiki/Auslander_algebra). It says: “Γ is called an Auslander algebra if gl dim Γ ≤ 2 and if 0 → Γ → I → J → K → 0 is a minimal injective resolution of Γ then I and J are projective”

**Paper or page:** [Nakayama-type phenomena in higher Auslander--Reiten theory](https://arxiv.org/abs/2402.15889v1). It says: “There is a one-to-one correspondence between Morita equivalence classes of representation-finite algebras and Morita equivalence classes of Auslander algebras.”

**Sources:**

- [M. Auslander, Representation theory of Artin algebras II, Communications in Algebra (1974)](https://doi.org/10.1080/00927877409412807)

### Separable algebras stay semisimple under every field extension

**Remember:** Requiring separable centers on Wedderburn factors preserves semisimplicity under all base extensions.

*Rules out counterexamples.* Rank \#2450. MSC 16H05 (Separable algebras (e.g., quaternion algebras, Azumaya algebras, etc.)). arXiv math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A finite-dimensional algebra over k is separable when it is a product of matrix algebras over division algebras whose centers are separable extensions of k, meaning every minimal polynomial there has distinct roots.

**Problem.** A finite-dimensional separable algebra stays semisimple after every extension of the base field.

**How the definition helps.** Over a larger field, each separable center becomes a product of fields and each central simple factor stays central simple, so the result is semisimple. Without separability this fails: for k = 𝔽ₚ(t) and L = k(u) with uᵖ = t, u ⊗ 1 − 1 ⊗ u is nonzero in L ⊗ₖ L with pth power zero (our own counterexample).

**nLab:** [separable algebra](https://ncatlab.org/nlab/show/separable+algebra). It says: “separable algebras are the same as finite products of matrix algebras over finite-dimensional division algebras whose centers are finite-dimensional separable field extensions of the field k.”

**Paper or page:** [Stacks Project, Brauer, Lemma 11.4.9.](https://stacks.math.columbia.edu/tag/074H). It says: “Then A′ = A ⊗ₖ k′ is a finite central simple algebra over k′.”

**Sources:** none listed.

### A separability idempotent witnesses bimodule splitting in one element

**Remember:** Encoding bimodule splitting as e = ∑ aᵢ ⊗ bᵢ with ∑ aᵢbᵢ = 1 and ae = ea makes every derivation explicitly inner.

*True by definition.* Rank \#6172. MSC 16H05 (Separable algebras (e.g., quaternion algebras, Azumaya algebras, etc.)), 16E40. arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A separability idempotent for a K-algebra A is an element p = ∑ aᵢ ⊗ bᵢ ∈ A ⊗<sub>K</sub> Aᵒᵖ satisfying ∑ aᵢbᵢ = 1 and ∑ aaᵢ ⊗ bᵢ = ∑ aᵢ ⊗ bᵢa for all a ∈ A.

**Problem.** An algebra A is separable over K iff it possesses a separability idempotent p; given p, every K-derivation D: A → M into any bimodule M is explicitly inner via D(a) = a·m − m·a for m = ∑ D(aᵢ)bᵢ.

**How the definition helps.** Replacing the abstract existence of a bimodule section σ: A → A ⊗<sub>K</sub> A by the single element p = σ(1) lets one contract any derivation or 2-cocycle against ∑ aᵢ ⊗ bᵢ by a two-line algebraic calculation (our own). The work moves into constructing p explicitly, such as ∑ eᵢⱼ ⊗ eⱼᵢ for Mₙ(R) or Lagrange traces for separable field extensions (our own).

**Wikipedia:** [Separable algebra](https://en.wikipedia.org/wiki/Separable_algebra). It says: “The condition that σ is a section of μ is equivalent to ∑aibi=1 and the condition that σ is a homomorphism of A-A-bimodules is equivalent to the following requirement for any a in A: ∑aai⊗bi=∑ai⊗bia. Such an element p is called a separability idempotent”

**Sources:**

- F. DeMeyer &amp; E. Ingraham, Separable Algebras over Commutative Rings (1971)

### Maximal orders extend rings of integers to noncommutative separable algebras

**Remember:** Maximizing an R-order under inclusion in a separable algebra yields hereditary local structure even without uniqueness.

*Makes the theorem clean to state or prove.* Rank \#7988. MSC 16H10 (Orders in separable algebras), 11R52. arXiv math.RA, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An R-order 𝒪 in a finite-dimensional K-algebra A is a maximal order if it is not properly contained in any other R-order of A.

**Problem.** Every R-order in a separable K-algebra over a Dedekind domain is contained in a maximal order (which is hereditary and locally isomorphic to matrix rings over maximal orders of division rings), though noncommutative maximal orders need not be unique.

**How the definition helps.** Because every element of an R-order is integral and reduced-trace discriminants bound lattices tightly over a separable algebra, ascending chains of orders must terminate at a maximal order (our own). The hard work goes into classifying conjugacy classes of maximal orders and proving unique two-sided ideal factorization (Reiner) (our own).

**Wikipedia:** [Order (ring theory)](https://en.wikipedia.org/wiki/Order_%28ring_theory%29). It says: “When A is not a commutative ring, the idea of order is still important, but the phenomena are different. For example, the Hurwitz quaternions form a maximal order in the quaternions with rational co-ordinates... Maximal orders exist in general, but need not be unique: there is in general no largest order, but a number of maximal orders.”

**Sources:**

- I. Reiner, Maximal Orders (1975)

### Étale algebras are commutative separable algebras matching finite Galois sets

**Remember:** Closing finite separable field extensions under finite products makes étale algebras dual to finite continuous Galois sets.

*True by definition.* Rank \#6000. MSC 16H05 (Separable algebras (e.g., quaternion algebras, Azumaya algebras, etc.)), 12F10, 13B05. arXiv math.RA, math.NT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** An étale algebra over a field k is a finite-dimensional commutative k-algebra isomorphic to a finite direct product of finite separable field extensions of k (equivalently, A ⊗<sub>k</sub> k̄ ≅ k̄ⁿ).

**Problem.** Grothendieck's Galois equivalence: the functor A ↦ Hom<sub>k</sub>(A, kˢ) gives a contravariant equivalence between finite étale k-algebras and finite discrete sets with a continuous action of Gal(kˢ/k).

**How the definition helps.** Allowing finite products of separable extensions closes separable field theory under tensor products (since L₁ ⊗<sub>k</sub> L₂ may split into a product of fields), making Hom(−, kˢ) an exact antiequivalence (our own). The hard work goes into Galois descent rebuilding an étale algebra from its Galois set (our own).

**Wikipedia:** [Étale algebra](https://en.wikipedia.org/wiki/%C3%89tale_algebra). It says: “an étale algebra over a field is a special type of algebra, one that is isomorphic to a finite product of finite separable field extensions. An étale algebra is a special sort of commutative separable algebra.”

**Sources:**

- J. S. Milne, Étale Cohomology (1980)

### The conductor isolates the exact primes where a commutative order fails normality

**Remember:** Defining 𝔣 = {a ∈ A : aB ⊆ A} as Ann<sub>A</sub>(B/A) pinpoints the finite prime set where a non-maximal order differs from O<sub>K</sub>.

*Makes the theorem clean to state or prove.* Rank \#9319. MSC 16H15 (Commutative orders), 13B22, 11R29. arXiv math.RA, math.AC, math.NT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For an inclusion of commutative rings A ⊆ B (such as a non-maximal order A inside its integral closure B = 𝒪<sub>K</sub>), the conductor is the ideal 𝔣(B/A) = Ann<sub>A</sub>(B/A) = {a ∈ A : aB ⊆ A}, the largest ideal of B contained in A.

**Problem.** The conductor equals A iff A = B; localization at every prime not containing 𝔣 identifies A\_𝔭 = B\_𝔭, so ideals of A coprime to 𝔣 retain unique prime factorization and form the ring class group.

**How the definition helps.** Defining 𝔣 as the annihilator of the finite quotient B/A guarantees it is a common ideal of both A and B and vanishes on localization precisely at primes avoiding 𝔣 (our own). The work moves into relating the Picard group of A to that of B via the unit-group exact sequence modulo 𝔣 (our own).

**Wikipedia:** [Conductor (ring theory)](https://en.wikipedia.org/wiki/Conductor_%28ring_theory%29). It says: “The conductor of A in B is the ideal 𝔣(B/A)=AnnA(B/A)... More concretely, the conductor is the set 𝔣(B/A)={a∈A:aB⊆A}... One interpretation of the conductor is that it measures the failure of unique factorization into prime ideals.”

**Sources:**

- J. Neukirch, Algebraic Number Theory (1999)

### Azumaya algebras survive arbitrary commutative base change

**Remember:** Defining Azumaya by A ⊗<sub>R</sub> Aᵒᵖ ≅ End<sub>R</sub>(A) on finite projectives makes base change preserve it at once.

*True by definition.* Rank \#6923. MSC 16H05 (Separable algebras (e.g., quaternion algebras, Azumaya algebras, etc.)). arXiv math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** An algebra A over a commutative ring R is Azumaya when it is finitely generated projective of positive rank at every prime, and multiplication a ⊗ b ↦ (x ↦ axb) is an isomorphism A ⊗ᵣ Aᵒᵖ ≅ Endᵣ(A).

**Problem.** Any change of commutative base ring takes Azumaya algebras to Azumaya algebras.

**How the definition helps.** Each condition survives base change, so the result follows from the definition (our own argument). For finitely generated projective modules, End commutes with scalar extension, so the multiplication isomorphism tensors to the one over the new ring. The rank at a new prime equals the rank at the old prime below it.

**nLab:** [Azumaya algebra](https://ncatlab.org/nlab/show/Azumaya+algebra). It says: “As a left R-module, A finitely generated, faithful and projective”

**Sources:** none listed.

### Full lattices over Dedekind domains split locally and glue globally

**Remember:** Embedding a finite R-module M inside V = K·M makes M = ⋂ M\_𝔭 and turns local lattice choices into one global lattice.

*Makes the theorem clean to state or prove.* Rank \#9202. MSC 16H20 (Lattices over orders), 13F05. arXiv math.RA, math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Over an integral domain R with fraction field K and a finite-dimensional K-vector space V, a full R-lattice is a finitely generated R-submodule M ⊆ V satisfying K·M = V.

**Problem.** A full R-lattice M is uniquely determined by its prime localizations via M = ⋂\_𝔭 M\_𝔭, and over a Dedekind domain any family of local lattices agreeing with a reference lattice at almost all primes glues to a unique global lattice.

**How the definition helps.** Fixing the common ambient space V lets every localization M\_𝔭 live inside V so their intersection is well-defined and agrees with M locally everywhere (our own). The hard work is using the Steinitz structure theorem over Dedekind domains to decompose full lattices into direct sums of fractional ideals (our own).

**Wikipedia:** [Lattice (module)](https://en.wikipedia.org/wiki/Lattice_%28module%29). It says: “An R-submodule M of a V is called a lattice if M is finitely generated over R. It is called full if V = K · M, i.e. if M contains a K-basis of V... A lattice M is equal to the intersection of all the localizations M(𝔭) of M at 𝔭.”

**Sources:**

- I. Reiner, Maximal Orders (1975)

### DeMeyer's Galois-basis criterion makes Galois extensions separable and Frobenius

**Remember:** Witnessing a G-Galois extension A/B by ∑ aᵢ g(bᵢ) = δ<sub>g,1</sub> gives both its separability idempotent and Frobenius trace.

*True by definition.* Rank \#12719. MSC 16H05 (Separable algebras (e.g., quaternion algebras, Azumaya algebras, etc.)), 16L60. arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a finite group G acting by automorphisms on an algebra A with fixed subalgebra B = A<sup>G</sup>, A/B is G-Galois (DeMeyer's criterion) if there exist aᵢ, bᵢ ∈ A satisfying ∑ᵢ aᵢ g(bᵢ) = δ<sub>g,1</sub> for every g ∈ G.

**Problem.** Every G-Galois ring extension A/B is simultaneously a separable extension and a Frobenius extension with Frobenius homomorphism E(a) = ∑<sub>g ∈ G</sub> g(a).

**How the definition helps.** The single Galois-coordinate equation ∑ aᵢ g(bᵢ) = δ<sub>g,1</sub> simultaneously produces the separability element e = ∑ aᵢ ⊗<sub>B</sub> bᵢ (since ∑ aᵢbᵢ = 1) and the dual-basis identity ∑ E(xaᵢ)bᵢ = x for the trace E (our own). The work moves into proving that Galois extensions over commutative rings satisfy Chase–Harrison–Rosenberg Galois correspondence (our own).

**Wikipedia:** [Frobenius algebra](https://en.wikipedia.org/wiki/Frobenius_algebra). It says: “By DeMeyer's criterion A is G-Galois over B if there are elements {ai}i=1n,{bi}i=1n in A satisfying: ∀g∈G: ∑i=1naig(bi)=δg,1G1A... Then A is a Frobenius extension of B with E: A → B defined by E(a)=∑g∈Gg(a)... Furthermore, an example of a separable algebra extension since e=∑i=1nai⊗Bbi is a separability element”

**Sources:**

- S. U. Chase, D. K. Harrison &amp; A. Rosenberg, Galois theory and Galois cohomology of commutative rings, Mem. AMS 52 (1965)

### Grouping locally isomorphic lattices into a genus yields finite global classes

**Remember:** Grouping lattices isomorphic at every completion ℤ<sub>p</sub> and ℝ puts finitely many classes in each genus.

*Makes the theorem clean to state or prove.* Rank \#10883. MSC 16H20 (Lattices over orders), 11E12. arXiv math.RA, math.NT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Two lattices (or quadratic forms) over ℤ (or over an order Λ) belong to the same genus if their completions are isomorphic over ℤ<sub>p</sub> for every prime p and over ℝ.

**Problem.** Every genus of lattices has constant discriminant and contains only finitely many global isomorphism classes (Jordan–Zassenhaus / Siegel), whose automorphism-weighted count is computed exactly by the Smith–Minkowski–Siegel mass formula.

**How the definition helps.** Relaxing global isomorphism to local isomorphism at all places factors the classification into tractable local invariants plus a finite class-number obstruction measured by adelic double cosets (our own). The hard work goes into proving finiteness via reduction theory and evaluating the local densities in the mass formula (our own).

**Wikipedia:** [Genus of a quadratic form](https://en.wikipedia.org/wiki/Genus_of_a_quadratic_form). It says: “Two such forms are in the same genus if they are equivalent over the local rings Zp for each prime p and also equivalent over R... Forms in the same genus have equal discriminant and hence there are only finitely many equivalence classes in a genus.”

**Sources:**

- M. Kneser, Quadratische Formen (2002)

### Orders as full lattices make every element integral over the base

**Remember:** Defining an R-order as a subring that is a full finite R-lattice forces every element to be integral.

*True by definition.* Rank \#13048. MSC 16H10 (Orders in separable algebras), 16H20. arXiv math.RA, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Over an integral domain R with fraction field K, an R-order in a finite-dimensional K-algebra A is a subring 𝒪 ⊆ A that is a finitely generated R-module spanning A (so 𝒪 ⊗<sub>R</sub> K = A).

**Problem.** Every element of an R-order is integral over R, and in a separable K-algebra over a Dedekind domain every order is contained in a maximal order (generalizing rings of integers, such as Hurwitz quaternions).

**How the definition helps.** Left multiplication by x ∈ 𝒪 maps the finitely generated R-module 𝒪 into itself, so the Cayley–Hamilton determinant trick yields a monic polynomial over R killing x immediately (our own). Over Dedekind domains, discriminant bounds then guarantee maximal orders (our own).

**Wikipedia:** [Order (ring theory)](https://en.wikipedia.org/wiki/Order_%28ring_theory%29). It says: “if R an integral domain with fraction field K, an R-order in a finite-dimensional K-algebra A is a subring 𝒪 of A which is a full R-lattice; i.e. is a finite R-module with the property that 𝒪 ⊗<sub>R</sub> K = A.”

**Sources:**

- I. Reiner, Maximal Orders (1975; reprinted 2003)

### Brauer equivalence gives central simple algebras tensor inverses

**Remember:** Modding out matrix rings makes A ⊗ Aᵒᵖ ≅ End(A) trivial, turning central simple algebras into a group.

*Makes the theorem clean to state or prove.* Rank \#3677. MSC 16K50 (Brauer groups (algebraic aspects)), 11R52, 12E15. arXiv math.RA, math.NT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A central simple algebra over a field K is a finite-dimensional algebra with center K and no proper nonzero two-sided ideals. Two such algebras are Brauer equivalent when they are matrix algebras over the same division algebra.

**Problem.** Under tensor product over K, the Brauer equivalence classes form an abelian group. For a number field, a class is determined by its local invariants, one element of ℚ/ℤ for each completion of the field, and these sum to zero.

**How the definition helps.** Brauer equivalence forgets the matrix size, so A ⊗ Aᵒᵖ ≅ End<sub>K</sub>(A), a matrix algebra over K, is in the identity class and Aᵒᵖ inverts A (our own argument). The swap A ⊗ B ≅ B ⊗ A makes the group abelian (our own). For a number field, the Albert–Brauer–Hasse–Noether exact sequence gives the local determination and the zero sum of invariants.

**Wikipedia:** [Brauer group](https://en.wikipedia.org/wiki/Brauer_group). It says: “the Brauer classes are all invertible: the inverse of an algebra A is given by its opposite algebra”

**Sources:**

- [Richard Brauer, Helmut Hasse and Emmy Noether, Beweis eines Hauptsatzes in der Theorie der Algebren, Journal für die reine und angewandte Mathematik 167 (1932)](https://doi.org/10.1515/crll.1932.167.399)

### Central simplicity makes every automorphism inner (Skolem–Noether)

**Remember:** Centrality and simplicity turn two embeddings f, g: A → B into isomorphic modules on B ⊗ Bᵒᵖ, forcing g = bfb⁻¹.

*Makes the theorem clean to state or prove.* Rank \#4400. MSC 16K20 (Finite-dimensional division rings), 16K50. arXiv math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A central simple algebra (CSA) over a field k is a finite-dimensional simple k-algebra whose center is exactly k; an automorphism is inner if it has the form x ↦ bxb⁻¹ for a unit b.

**Problem.** Skolem–Noether theorem: any two k-algebra homomorphisms f, g: A → B from a simple k-algebra A into a central simple k-algebra B are conjugate by a unit b ∈ B; in particular, every k-automorphism of a CSA is inner.

**How the definition helps.** Tensoring with Bᵒᵖ converts B into a full matrix ring Mₙ(k) while keeping A ⊗<sub>k</sub> Bᵒᵖ simple, so f ⊗ 1 and g ⊗ 1 give two modules of equal dimension over a simple Artinian ring—automatically isomorphic by Wedderburn–Artin, producing the conjugating unit b (our own). The hard work is verifying that b commutes with 1 ⊗ Bᵒᵖ and hence lies in B (our own).

**Wikipedia:** [Skolem–Noether theorem](https://en.wikipedia.org/wiki/Skolem%E2%80%93Noether_theorem). It says: “If the dimension of B over k is finite, i.e. if B is a central simple algebra, and A is also a k-algebra, then given k-algebra homomorphisms f, g : A → B, there exists a unit b in B such that for all a in A g(a) = b · f(a) · b−1. In particular, every automorphism of a central simple k-algebra is an inner automorphism.”

**Sources:**

- P. Gille &amp; T. Szamuely, Central Simple Algebras and Galois Cohomology (2nd ed., 2017)

### Centrality makes simple algebras stay simple under field extension

**Remember:** Pinning the center to k makes central simple algebras stay simple under every base-field extension.

*Rules out counterexamples.* Rank \#2586. MSC 16K50 (Brauer groups (algebraic aspects)). arXiv math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A finite-dimensional algebra over a field k is central simple when its center is exactly k and it has no proper nonzero two-sided ideals.

**Problem.** A finite-dimensional central simple algebra stays central simple after any field extension.

**How the definition helps.** Take a nonzero element ∑ aᵢ ⊗ cᵢ of an ideal of A ⊗ₖ k′ with the fewest terms, and use simplicity of A to arrange a₁ = 1 (our own argument). Each commutator with b ⊗ 1 has fewer terms, so it is zero, and every aᵢ is central, hence in k (our own argument). So the element is a unit 1 ⊗ c, and the same commutator step shows that a central element lies in 1 ⊗ k′ (our own argument). Centrality is needed: ℂ is simple over ℝ, but ℂ ⊗ℝ ℂ ≅ ℂ × ℂ is not (our own example).

**Paper or page:** [Stacks Project, Brauer, Lemma 11.4.9.](https://stacks.math.columbia.edu/tag/074H), [Stacks Project, Brauer, Lemma 11.8.6.](https://stacks.math.columbia.edu/tag/0753). It says: “Then A′ = A ⊗ₖ k′ is a finite central simple algebra over k′.”

**Sources:** none listed.

### Local Hasse invariants give the local-global principle for Brauer groups

**Remember:** Assigning local CSAs a shift k/n ∈ ℚ/ℤ identifies Br(K<sub>v</sub>) ≅ ℚ/ℤ and forces local-global splitting.

*Makes the theorem clean to state or prove.* Rank \#5081. MSC 16K50 (Brauer groups (algebraic aspects)), 11R52, 11S20. arXiv math.RA, math.NT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a central division algebra D of degree n over a non-Archimedean local field K, choosing γ ∈ D inducing Frobenius on an unramified maximal subfield L defines the Hasse invariant inv(D) = v(γ) mod 1 ∈ ℚ/ℤ.

**Problem.** Albert–Brauer–Hasse–Noether theorem: the Hasse invariant gives an isomorphism Br(K<sub>v</sub>) ≅ ℚ/ℤ for every non-Archimedean local field, and a CSA over a number field K splits over K iff it splits over every completion K<sub>v</sub> (with ∑<sub>v</sub> inv<sub>v</sub>(A) = 0).

**How the definition helps.** Reading off the fractional valuation v(γ) = k/n of the Frobenius-conjugating element collapses local Brauer classification to a single additive rational number mod 1 (our own). The deep arithmetic work goes into global class field theory proving the reciprocity exact sequence 0 → Br(K) → ⊕<sub>v</sub> Br(K<sub>v</sub>) → ℚ/ℤ → 0 (our own).

**Wikipedia:** [Hasse invariant of an algebra](https://en.wikipedia.org/wiki/Hasse_invariant_of_an_algebra), [Albert–Brauer–Hasse–Noether theorem](https://en.wikipedia.org/wiki/Albert%E2%80%93Brauer%E2%80%93Hasse%E2%80%93Noether_theorem). It says: “the Albert–Brauer–Hasse–Noether theorem states that a central simple algebra over an algebraic number field K which splits over every completion Kv is a matrix algebra over K... For a non-Archimedean local field, the invariant map is a group isomorphism”

**Sources:**

- A. A. Albert &amp; H. Hasse, A determination of all normal division algebras over an algebraic number field, Trans. AMS 34 (1932)

### Brauer period divides Schur index, forcing the Brauer group to be torsion

**Remember:** Comparing a CSA's order in Br(K) (period) to its division degree (index) makes period divide index and Br(K) torsion.

*Makes the theorem clean to state or prove.* Rank \#2783. MSC 16K50 (Brauer groups (algebraic aspects)), 16K20. arXiv math.RA, math.NT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a central simple algebra A over K, its degree is √(dim<sub>K</sub> A), its index is the degree of the unique division algebra Brauer-equivalent to A, and its period (exponent) is the order of \[A\] in the Brauer group Br(K).

**Problem.** For every central simple algebra A over a field K, the period of A divides the index of A (and shares the same prime divisors), proving that Br(K) is always a torsion abelian group.

**How the definition helps.** Embedding A into Galois cohomology H²(G, L×) via a splitting field L of degree equal to the index makes corestriction-restriction kill \[A\] on multiplication by \[L : K\], immediately forcing period \| index (our own). The deep work lies in the period–index problem bounding the exact exponent e with index \| period<sup>e</sup> (our own).

**Wikipedia:** [Brauer group](https://en.wikipedia.org/wiki/Brauer_group). It says: “The Brauer group of any field is a torsion group. In more detail, define the period of a central simple algebra A over K to be its order as an element of the Brauer group. Define the index of A to be the degree of the division algebra that is Brauer equivalent to A. Then the period of A divides the index of A (and hence is finite).”

**Sources:**

- R. S. Pierce, Associative Algebras (1982)

### Cyclic algebras turn Brauer classes into explicit symbol relations uv = ζvu

**Remember:** Generating a CSA from a cyclic Galois extension by xⁿ = b and xa = σ(a)x turns Brauer classes into explicit symbols.

*Makes the theorem clean to state or prove.* Rank \#5861. MSC 16K20 (Finite-dimensional division rings), 16K50, 19C30. arXiv math.RA, math.NT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A central simple algebra A of degree n over F is cyclic if it contains a strictly maximal subfield E with E/F cyclic Galois; when F contains a primitive nth root of unity ζ, it is presented as (a, b)\_ζ = F⟨u, v⟩/(uⁿ = a, vⁿ = b, uv = ζvu).

**Problem.** Every central simple algebra over a local or global field is cyclic (Albert–Brauer–Hasse–Noether), and Merkurjev–Suslin proves every n-torsion Brauer class over any field with ζₙ is a tensor product of cyclic symbol algebras.

**How the definition helps.** Encoding a cyclic Galois automorphism σ directly as conjugation by one element x with xⁿ = b compresses the entire 2-cocycle of Br(E/F) into a single scalar b ∈ F× modulo norms N<sub>E/F</sub>(E×) (our own). The deep work lies in proving cyclicity over global fields and Amitsur's counterexample showing non-cyclic division algebras exist in general (our own).

**Wikipedia:** [Cyclic algebra](https://en.wikipedia.org/wiki/Cyclic_algebra), [Brauer group](https://en.wikipedia.org/wiki/Brauer_group). It says: “Let A be a finite-dimensional central simple algebra over a field F. Then A is said to be cyclic if it contains a strictly maximal subfield E such that E/F is a cyclic field extension... For nonzero elements a and b of K, the associated cyclic algebra is the central simple algebra of degree n over K defined by (a,b)ζ=K⟨u,v⟩/(un=a,vn=b,uv=ζvu).”

**Sources:**

- P. Gille &amp; T. Szamuely, Central Simple Algebras and Galois Cohomology (2nd ed., 2017)

### Conjugation-invariant division subrings are either central or the whole ring

**Remember:** Requiring xKx⁻¹ ⊆ K for all x ∈ D× traps any division subring K inside Z(D) unless K = D (Cartan–Brauer–Hua).

*Rules out counterexamples.* Rank \#9771. MSC 16K40 (Infinite-dimensional and general division rings), 16K20. arXiv math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A division subring K of a division ring D is normal (invariant under inner automorphisms) if xKx⁻¹ ⊆ K for every nonzero element x ∈ D×.

**Problem.** Cartan–Brauer–Hua theorem: if K is a normal division subring of a division ring D, then either K ⊆ Z(D) or K = D.

**How the definition helps.** Invariance under conjugation by both x and 1 + x forces the linear relation (1 + x)k(1 + x)⁻¹ ∈ K, which via Hua's identity splits elements of D into K unless k already commutes with every x (our own). Remarkably, the proof requires no finite-dimensionality at all, only field-like inversion inside D (our own).

**Wikipedia:** [Cartan–Brauer–Hua theorem](https://en.wikipedia.org/wiki/Cartan%E2%80%93Brauer%E2%80%93Hua_theorem). It says: “let D be a division ring and let K⊆D be a division subring containing the same multiplicative identity. Suppose that xKx−1⊆K for every x∈D×, where D×=D∖{0} denotes the multiplicative group of nonzero elements of D. Then either K⊆Z(D) or K=D, where Z(D) denotes the center of D.”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)

### Splitting makes reduced norms multiply like determinants

**Remember:** Defining Nrd(a) as det(a) after splitting A to Mₙ(L) makes Nrd(ab) = Nrd(a)Nrd(b) immediate.

*True by definition.* Rank \#8224. MSC 16K50 (Brauer groups (algebraic aspects)). arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a central simple algebra A over k, the reduced norm of a is the determinant of the matrix of a after a field extension that makes A a full matrix algebra.

**Problem.** The reduced norm of a product is the product of the reduced norms.

**How the definition helps.** Over a splitting field the reduced norm is a determinant, so it multiplies by det(xy) = det x · det y (our own argument). The work is showing that the value lies in k and does not depend on the splitting field or the matrix representation.

**Paper or page:** [Constructive basic theory of central simple algebras](https://arxiv.org/abs/2102.12775v2). It says: “The coefficient sᵣ, denoted by Nrd(a), is called the reduced norm of a (over F).”

**Sources:**

- [Constructive basic theory of central simple algebras, Proposition 4.9](https://arxiv.org/abs/2102.12775v2)

### Severi–Brauer varieties turn CSA splitting into existence of a rational point

**Remember:** Matching degree-n CSAs to twisted forms of ℙ<sup>n−1</sup> makes A split over L iff its Severi–Brauer variety has an L-point.

*Makes the theorem clean to state or prove.* Rank \#10799. MSC 16K50 (Brauer groups (algebraic aspects)), 14F22. arXiv math.RA, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Severi–Brauer variety of dimension n − 1 over a field K is a projective K-variety X that becomes isomorphic to ℙ<sup>n−1</sup> over an algebraic closure K̄.

**Problem.** Isomorphism classes of (n − 1)-dimensional Severi–Brauer varieties correspond bijectively to degree-n central simple algebras over K, and A ≅ Mₙ(K) if and only if the corresponding variety X has a K-rational point.

**How the definition helps.** Because Aut(ℙ<sup>n−1</sup>) = PGLₙ = Aut(Mₙ) by Skolem–Noether, both twisted projective spaces and degree-n CSAs are classified by the exact same Galois cohomology set H¹(K, PGLₙ) (our own). The hard work lies in Châtelet's theorem proving that a single K-rational point untwists X globally to ℙ<sup>n−1</sup> (our own).

**Wikipedia:** [Brauer group](https://en.wikipedia.org/wiki/Brauer_group). It says: “a Severi–Brauer variety, and there is a one-to-one correspondence between the isomorphism classes of Severi–Brauer varieties of dimension n−1 over K and the central simple algebras of degree n over K.”

**Sources:**

- P. Gille &amp; T. Szamuely, Central Simple Algebras and Galois Cohomology (2nd ed., 2017)

### Division representatives minimize splitting field degrees

**Remember:** The Schur index √(dim D) of Mₙ(D) is the minimal degree of a splitting field and divides every other.

*Makes the theorem clean to state or prove.* Rank \#10801. MSC 16K50 (Brauer groups (algebraic aspects)). arXiv math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The index of a central simple k-algebra A ≅ Mₙ(D), with D a division algebra, is the number d with d² = dimₖ D. It is the size of A with the matrix factor removed.

**Problem.** A splitting field is an extension over which the algebra becomes a full matrix algebra. The index is the least degree of a finite splitting field and divides every such degree.

**How the definition helps.** A and D have the same splitting fields, and a maximal subfield of D has degree d and splits it. For any finite splitting field L, D ⊗ L ≅ M<sub>d</sub>(L) acts on Lᵈ, a D-module of k-dimension d\[L:k\]. So d² divides d\[L:k\], and d divides \[L:k\] (our own argument).

**Paper or page:** [Stacks Project, Brauer, Lemma 11.5.1.](https://stacks.math.columbia.edu/tag/074K), [Stacks Project, Brauer, Lemma 11.8.3.](https://stacks.math.columbia.edu/tag/0750), [Stacks Project, Brauer, Lemma 11.8.4.](https://stacks.math.columbia.edu/tag/0751), [Stacks Project, Brauer, Proposition 11.8.5.](https://stacks.math.columbia.edu/tag/0752). It says: “For any finite splitting field k′ for K the degree \[k′ : k\] is divisible by d.”

**Sources:** none listed.

### An associative nondegenerate form turns Frobenius algebras into 2D TQFTs

**Remember:** A nondegenerate pairing σ(ab, c) = σ(a, bc) gives A ≅ A\* as modules and equates commutative Frobenius algebras to 2D TQFTs.

*True by definition.* Rank \#1670. MSC 16L60 (Quasi-Frobenius rings), 18M05, 57R56. arXiv math.RA, math.QA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A finite-dimensional unital k-algebra A is a Frobenius algebra if it carries a nondegenerate bilinear form σ: A × A → k satisfying associativity σ(ab, c) = σ(a, bc) (equivalently, a functional λ whose kernel contains no nonzero left ideal).

**Problem.** A finite-dimensional algebra is Frobenius iff A ≅ Hom<sub>k</sub>(A, k) as right A-modules (hence self-injective), and commutative Frobenius k-algebras are equivalent to (1+1)-dimensional topological quantum field theories (2-Cob → Vect<sub>k</sub>).

**How the definition helps.** Associativity σ(ab, c) = σ(a, bc) makes the linear isomorphism a ↦ σ(a, −) from A to A\* commute with the algebra action, identifying the regular module with its injective dual in one line (our own). The work lies in dualizing multiplication into a compatible coproduct to match the generators and relations of 2D cobordisms (our own).

**Wikipedia:** [Frobenius algebra](https://en.wikipedia.org/wiki/Frobenius_algebra). It says: “A finite-dimensional, unital, associative algebra A defined over a field k is said to be a Frobenius algebra if A is equipped with a nondegenerate bilinear form σ : A × A → k that satisfies the following equation: σ(a·b, c) = σ(a, b·c)... the category of commutative Frobenius K-algebras is equivalent to the category of symmetric strong monoidal functors from 2-𝐂𝐨𝐛... to 𝐕𝐞𝐜𝐭K.”

**Sources:**

- J. Kock, Frobenius Algebras and 2D Topological Quantum Field Theories (2004)

### Quasi-Frobenius rings make projective and injective modules coincide identically

**Remember:** One-sided Noetherianity plus self-injectivity makes projective ⇔ injective and restores two-sided Artinianity.

*Makes the theorem clean to state or prove.* Rank \#5335. MSC 16L60 (Quasi-Frobenius rings), 16D50. arXiv math.RA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A ring R is quasi-Frobenius (QF) if it is left (or right) Noetherian and left (or right) self-injective; equivalently, left Artinian and left self-injective.

**Problem.** Faith–Walker theorem: a ring R is quasi-Frobenius iff every projective module is injective, iff every injective module is projective, and any one-sided QF ring is automatically two-sided Artinian and two-sided self-injective.

**How the definition helps.** Over a Noetherian ring arbitrary direct sums of injectives stay injective, so self-injectivity of R immediately makes every free module—and hence every projective summand—injective (our own). The hard work lies in the converse (Faith–Walker) proving that projectivity of all injectives forces R to be Artinian (our own).

**Wikipedia:** [Quasi-Frobenius ring](https://en.wikipedia.org/wiki/Quasi-Frobenius_ring). It says: “A ring R is quasi-Frobenius if and only if R satisfies any of the following equivalent conditions: R is Noetherian on one side and self-injective on one side. R is Artinian on a side and self-injective on a side. All right (or all left) R modules which are projective are also injective. All right (or all left) R modules which are injective are also projective.”

**Sources:**

- T. Y. Lam, Lectures on Modules and Rings (1999)

### Left perfect rings equate projective covers with flat-equals-projective (Bass)

**Remember:** Requiring projective covers for all left modules equates DCC on principal right ideals with flat = projective.

*Makes the theorem clean to state or prove.* Rank \#4238. MSC 16L30 (Noncommutative local and semilocal rings, perfect rings), 16D40. arXiv math.RA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A ring R is left perfect if every left R-module (not only finitely generated ones) possesses a projective cover.

**Problem.** Bass's Theorem P: a ring R is left perfect iff every flat left R-module is projective, iff R satisfies DCC on principal right ideals, iff R/J(R) is semisimple and J(R) is left T-nilpotent.

**How the definition helps.** Requiring universal projective covers cuts out all non-projective flat limits (like ℚ over ℤ), forcing descending chains of principal right ideals to terminate by Bass's infinite-matrix construction (our own). The hard work lies in proving the chain of six equivalences and showing left perfection is strictly one-sided (our own).

**Wikipedia:** [Perfect ring](https://en.wikipedia.org/wiki/Perfect_ring). It says: “a left perfect ring is a type of ring over which all left modules have projective covers... The following equivalent definitions of a left perfect ring R... (Bass' Theorem P) R satisfies the descending chain condition on principal right ideals... Every flat left R-module is projective.”

**Sources:**

- H. Bass, Finitistic dimension and a homological generalization of semi-primary rings, Trans. AMS 95 (1960)

### Semiprimary rings equate Artinian, Noetherian, and finite-length modules

**Remember:** Requiring R/J(R) semisimple and J(R) nilpotent gives every module a finite semisimple filtration where ACC ⇔ DCC.

*Makes the theorem clean to state or prove.* Rank \#10429. MSC 16L30 (Noncommutative local and semilocal rings, perfect rings), 16P20. arXiv math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A unital ring R is semiprimary if R/J(R) is semisimple Artinian and its Jacobson radical J(R) is nilpotent (J(R)ⁿ = 0 for some n).

**Problem.** Akizuki–Hopkins–Levitzki theorem: over a semiprimary ring R, an R-module M is Noetherian if and only if it is Artinian, if and only if it has a finite composition series.

**How the definition helps.** Nilpotence of J(R) filters any module M in finitely many steps M ⊇ JM ⊇ ⋯ ⊇ JⁿM = 0 whose slices JⁱM/Jⁱ⁺¹M are modules over the semisimple ring R/J(R), where ACC, DCC, and finite length all mean finite direct sum of simples (our own). The work moves into showing every one-sided Artinian unital ring is semiprimary (our own).

**Wikipedia:** [Hopkins–Levitzki theorem](https://en.wikipedia.org/wiki/Hopkins%E2%80%93Levitzki_theorem). It says: “A ring R (with 1) is called semiprimary if R/J(R) is semisimple and J(R) is a nilpotent ideal, where J(R) denotes the Jacobson radical. The theorem states that if R is a semiprimary ring and M is an R-module, the three module conditions Noetherian, Artinian and "has a composition series" are equivalent.”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)

### T-nilpotence forces every nonzero module to have a maximal submodule

**Remember:** Requiring every sequence a₁, a₂, … in J to satisfy a₁⋯aₙ = 0 for some n makes J·M superfluous in every module M.

*Rules out counterexamples.* Rank \#12738. MSC 16L30 (Noncommutative local and semilocal rings, perfect rings), 16N40. arXiv math.RA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** An ideal I is left T-nilpotent if for every infinite sequence a₁, a₂, … of elements in I, there exists an index n such that the product a₁a₂⋯aₙ = 0.

**Problem.** For a semilocal ring R, J(R) is left T-nilpotent iff J(R)M is superfluous in every left R-module M (extending Nakayama's lemma to infinitely generated modules), iff every nonzero left R-module has a maximal submodule.

**How the definition helps.** Ordinary nilpotence Iᵏ = 0 is too strong and elementwise nilness is too weak to control infinite chains; requiring each individual sequence to terminate at some finite n is the exact condition stopping infinite descending chains (our own). The work moves into constructing Bass's upper-triangular counterexample showing left and right T-nilpotence differ (our own).

**Wikipedia:** [Perfect ring](https://en.wikipedia.org/wiki/Perfect_ring). It says: “R/J(R) is semisimple and J(R) is left T-nilpotent (that is, for every infinite sequence of elements of J(R) there is an n such that the product of first n terms are zero), where J(R) is the Jacobson radical of R... R/J(R) is semisimple and every non-zero left R-module contains a maximal submodule.”

**Sources:**

- F. W. Anderson &amp; K. R. Fuller, Rings and Categories of Modules (2nd ed., 1992)

### Self-injectivity makes syzygy invertible in the stable category

**Remember:** When projective equals injective, syzygy and cosyzygy invert each other modulo projective maps.

*Rules out counterexamples.* Rank \#10073. MSC 16L60 (Quasi-Frobenius rings). arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A finite-dimensional algebra is self-injective when it is injective as a module over itself. Its stable module category has the finite-dimensional modules as objects and identifies two maps whose difference factors through a projective module.

**Problem.** For a finite-dimensional self-injective algebra, taking the kernel of a projective surjection defines an equivalence of the stable module category with itself. This kernel is called a syzygy.

**How the definition helps.** Over a self-injective algebra the projective and injective modules coincide, so each module embeds in a projective module (our own explanation). The cokernel of that embedding inverts syzygy in the stable module category (our own explanation). Without self-injectivity it fails: for representations of 1 → 2, the nonprojective simple at 1 has a projective syzygy, so syzygy sends it to zero (our own example).

**nLab:** [Frobenius category](https://ncatlab.org/nlab/show/Frobenius+category). It says: “The stable category of a Frobenius category is canonically a triangulated category.”

**Sources:**

- [Dieter Happel, Triangulated Categories in the Representation Theory of Finite Dimensional Algebras](https://doi.org/10.1017/cbo9780511629228)

### Kasch rings embed every simple module into R to make annihilators dualize

**Remember:** Requiring every simple right module to embed in R guarantees every proper right ideal has a nonzero left annihilator.

*True by definition.* Rank \#11802. MSC 16L60 (Quasi-Frobenius rings), 16D60. arXiv math.RA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A ring R is right Kasch if every simple right R-module embeds into R (equivalently, is isomorphic to a minimal right ideal of R).

**Problem.** A ring R is right Kasch iff every proper right ideal T has nonzero left annihilator ℓ.ann(T) ≠ 0, iff every maximal right ideal satisfies r.ann(ℓ.ann(T)) = T; a right self-injective ring is pseudo-Frobenius iff it is right Kasch.

**How the definition helps.** Embedding each simple quotient R/T into R maps 1 + T to a nonzero element x ∈ R with xT = 0, immediately witnessing ℓ.ann(T) ≠ 0 (our own). The hard work lies in characterizing when both-sided annihilator Galois duality holds (pseudo-Frobenius and quasi-Frobenius rings) (our own).

**Wikipedia:** [Kasch ring](https://en.wikipedia.org/wiki/Kasch_ring). It says: “a right Kasch ring is a ring R for which every simple right R-module is isomorphic to a right ideal of R... For any proper right ideal T of R, ℓ.ann(T)≠{0}. For any maximal right ideal T of R, r.ann(ℓ.ann(T))=T.”

**Sources:**

- T. Y. Lam, Lectures on Modules and Rings (1999)

### Semiperfect rings lift idempotents to give projective covers

**Remember:** Semisimple R/J plus lifting idempotents gives every finitely generated module a unique projective cover.

*Rules out counterexamples.* Rank \#8446. MSC 16L30 (Noncommutative local and semilocal rings, perfect rings), 16D40. arXiv math.RA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A unital ring R with Jacobson radical J is semiperfect when R/J is semisimple Artinian and every idempotent of R/J lifts to an idempotent of R.

**Problem.** Every finitely generated left module over a semiperfect ring has a projective cover. This is a surjection from a direct summand of a free module such that no proper submodule still maps onto the target.

**How the definition helps.** Lifted idempotents split R into projective pieces that map onto the simple modules, and these give projective covers (our own explanation). Without lifting it fails: ℤ localized at the integers coprime to 6 has R/J = 𝔽₂ × 𝔽₃, but (1,0) cannot lift in a domain. The simple module 𝔽₂ then has no projective cover (our own example).

**Wikipedia:** [Perfect ring](https://en.wikipedia.org/wiki/Perfect_ring). It says: “A semiperfect ring is a ring over which every finitely generated left module has a projective cover.”

**Sources:**

- [Hyman Bass, Finitistic dimension and a homological generalization of semi-primary rings (1960).](https://doi.org/10.1090/s0002-9947-1960-0157984-8)

### Splitting multiplication makes special Frobenius algebras separable

**Remember:** Requiring m ∘ Δ = λ·id turns λ⁻¹Δ into a bimodule section of multiplication, giving separability at once.

*True by definition.* Rank \#8830. MSC 16L60 (Quasi-Frobenius rings), 16D20. arXiv math.RA, math.QA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Let A be a Frobenius algebra over a field, with multiplication m and bimodule coproduct Δ. It is special if m ∘ Δ = λ id for some nonzero scalar λ. It is separable if m has an A-bimodule section.

**Problem.** Over a field, every special Frobenius algebra is separable.

**How the definition helps.** Multiplying Δ by λ⁻¹ gives a bimodule map whose composite with m is the identity (our own). This is the required section.

**nLab:** [Frobenius algebra](https://ncatlab.org/nlab/show/Frobenius+algebra). It says: “the main point is to require that the product is the left inverse to the coproduct”

**Sources:** none listed.

### Kurosh–Amitsur radical axioms unify every ring radical under one calculus

**Remember:** Requiring homomorphic closure, a largest r-ideal r(A), and r(A/r(A)) = 0 unifies Jacobson, Baer, Levitzki, and Brown–McCoy.

*Makes the theorem clean to state or prove.* Rank \#7337. MSC 16N80 (General radicals and associative rings), 17A65. arXiv math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A property r of (possibly non-unital) rings is a Kurosh–Amitsur radical property if r-rings are closed under homomorphic images, every ring A has a unique largest r-ideal r(A), and r(A/r(A)) = 0.

**Problem.** Every Kurosh–Amitsur radical class determines a dual semisimple class {A : r(A) = 0} (closed under subdirect products and extensions), unifying Jacobson, Baer, Köthe, Levitzki, Brown–McCoy, and von Neumann regular radicals.

**How the definition helps.** Pinning down the exact three closure laws guarantees that quotienting out the 'bad part' r(A) always leaves a clean r-semisimple ring in one step with no transfinite residue (our own). The work lies in classifying hereditary and special radicals via their semisimple classes of prime rings (Andrunakievich–Ryabukhin) (our own).

**Wikipedia:** [Radical of a ring](https://en.wikipedia.org/wiki/Radical_of_a_ring). It says: “r is said to be a radical property if: the class of r-rings is closed under homomorphic images; For every ring A∈𝔄 there exists an associated r-ideal r(A), which is maximal — r(A) contains all the r-ideals of A... r(A/r(A))=0, which is true iff the quotient ring A/r(A) is r-semi-simple.”

**Sources:**

- B. J. Gardner &amp; R. Wiegandt, Radical Theory of Rings (2004)

### The Baer–McCoy prime radical is the smallest semiprime ideal of any ring

**Remember:** Intersecting all prime ideals yields the smallest semiprime ideal and the lower radical generated by all nilpotent rings.

*True by definition.* Rank \#9888. MSC 16N40 (Nil and nilpotent radicals, sets, ideals, associative rings), 16N60. arXiv math.RA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Baer–McCoy radical (or prime radical, lower nilradical Nil\_\*(R)) of a ring R is the intersection of all prime ideals of R.

**Problem.** Nil\_\*(R) is the smallest semiprime ideal of R, equals the set of all strongly nilpotent elements, is the lower Kurosh–Amitsur radical of nilpotent rings, and reduces to the ordinary nilradical in commutative rings.

**How the definition helps.** Intersecting all prime ideals forces R/Nil\_\*(R) to be a subdirect product of prime rings and therefore semiprime, while every semiprime ideal is an intersection of primes (our own). The hard work is using m-systems and Zorn's lemma to show that every element outside Nil\_\*(R) avoids being strongly nilpotent (our own).

**Wikipedia:** [Radical of a ring](https://en.wikipedia.org/wiki/Radical_of_a_ring). It says: “The Baer radical of a ring is the intersection of the prime ideals of the ring R. Equivalently it is the smallest semiprime ideal in R. The Baer radical is the lower radical of the class of nilpotent rings, and is also called the "lower nilradical" (and denoted Nil∗R), the "prime radical", and the "Baer-McCoy radical". Every element of the Baer radical is nilpotent, so it is a nil ideal.”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)

### The upper nilradical separates two-sided nil ideals from one-sided nil ideals

**Remember:** Summing all two-sided nil ideals builds the largest nil ideal Nil\*(R), cleanly framing Köthe's problem.

*Makes the theorem clean to state or prove.* Rank \#6397. MSC 16N40 (Nil and nilpotent radicals, sets, ideals, associative rings), 16N80. arXiv math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** The upper nilradical (or Köthe radical) Nil\*(R) of a ring R is the sum of all two-sided nil ideals of R.

**Problem.** Nil\*(R) is the unique largest two-sided nil ideal of R (since sums of two-sided nil ideals stay nil); Köthe's problem asks whether Nil\*(R) also contains every one-sided nil ideal, which holds for Noetherian and PI rings (while general counterexamples were recently proposed).

**How the definition helps.** Summing two-sided nil ideals I + J preserves nilness because (a + b)ⁿ lies in I modulo the nil ideal J, making Nil\*(R) well-defined and radical automatically (our own). The hard work is controlling sums of one-sided nil ideals, which fail to multiply into each other cleanly (our own).

**Wikipedia:** [Radical of a ring](https://en.wikipedia.org/wiki/Radical_of_a_ring), [Köthe conjecture](https://en.wikipedia.org/wiki/K%C3%B6the_conjecture). It says: “The sum of the nil ideals of a ring R is the upper nilradical Nil\*R or Köthe radical and is the unique largest nil ideal of R... One way to state the conjecture is that if R has no nil ideal, other than {0}, then it has no nil one-sided ideal, other than {0}.”

**Sources:**

- G. Köthe, Die Struktur der Ringe, deren Restklassenring nach dem Radikal vollständig reduzibel ist, Math. Z. 32 (1930)

### Locally nilpotent ideals define the Levitzki radical, nilpotent in Noetherian rings

**Remember:** Requiring every finite subset to generate a nilpotent subring gives the Levitzki radical, collapsing to nilpotent under ACC.

*Makes the theorem clean to state or prove.* Rank \#4149. MSC 16N40 (Nil and nilpotent radicals, sets, ideals, associative rings), 16P40. arXiv math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A ring or ideal is locally nilpotent if every finitely generated subring is nilpotent; the Levitzki radical L(R) is the unique largest locally nilpotent ideal of R.

**Problem.** Locally nilpotent rings form a radical class sitting between the Baer and Köthe radicals, and Levitzki's theorem proves that in any right Noetherian ring every nil one-sided ideal is nilpotent (so all nilradicals coincide).

**How the definition helps.** Testing nilpotence on every finitely generated subring is strong enough to close under extensions and sums (forming a radical) while weak enough to include non-nilpotent ideals in infinite-dimensional algebras (our own). The hard work in Levitzki's theorem uses ACC on annihilators to upgrade nilness to uniform nilpotence (our own).

**Wikipedia:** [Locally nilpotent](https://en.wikipedia.org/wiki/Locally_nilpotent), [Levitzky's theorem](https://en.wikipedia.org/wiki/Levitzky%27s_theorem), [Radical of a ring](https://en.wikipedia.org/wiki/Radical_of_a_ring). It says: “A locally nilpotent ring is one in which every finitely generated subring is nilpotent: locally nilpotent rings form a radical class, giving rise to the Levitzki radical... Levitzky's theorem... states that in a right Noetherian ring, every nil one-sided ideal is necessarily nilpotent.”

**Sources:**

- J. Levitzki, On multiplicative systems, Compositio Math. 8 (1950)

### Elements annihilating essential ideals form the noncommutative singular radical

**Remember:** Collecting elements with essential annihilator gives the singular ideal Z(R), generalizing torsion beyond domains.

*Makes the theorem clean to state or prove.* Rank \#12512. MSC 16N60 (Prime and semiprime associative rings), 16P60, 16D80. arXiv math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** In a right R-module M, the singular submodule is Z(M) = {m ∈ M : ann<sub>R</sub>(m) is an essential right ideal of R}; Z(R<sub>R</sub>) is the right singular ideal, and iterating Z₂(R)/Z(R) = Z(R/Z(R)) yields the Goldie singular radical.

**Problem.** For a commutative domain Z(M) coincides with the torsion submodule, for any semiprime right Goldie ring Z(R<sub>R</sub>) = 0, and for any Noetherian ring the singular radical Z₂(R) is nilpotent.

**How the definition helps.** Replacing nonzero annihilators (which fail to form a submodule when zero divisors exist) by essential annihilators preserves closure under finite intersections, making Z(M) a submodule and Z(R<sub>R</sub>) a two-sided ideal (our own). The hard work lies in showing Z(R<sub>R</sub>) = 0 characterizes nonsingular rings whose maximal quotient ring is von Neumann regular (Johnson–Utumi) (our own).

**Wikipedia:** [Singular submodule](https://en.wikipedia.org/wiki/Singular_submodule), [Radical of a ring](https://en.wikipedia.org/wiki/Radical_of_a_ring). It says: “each right (resp. left) R-module M has a singular submodule consisting of elements whose annihilators are essential right (resp. left) ideals in R... For general rings, 𝒵(M) is a good generalization of the torsion submodule tors(M)... the singular radical of a Noetherian ring is always nilpotent.”

**Sources:**

- K. R. Goodearl, Ring Theory: Nonsingular Rings and Modules (1976)

### The Brown–McCoy radical intersects maximal modular two-sided ideals

**Remember:** Taking the upper radical of all simple unital rings recovers the intersection of maximal two-sided ideals in any unital ring.

*True by definition.* Rank \#12778. MSC 16N80 (General radicals and associative rings), 16N20. arXiv math.RA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Brown–McCoy radical of a ring R is the intersection of all maximal modular two-sided ideals of R (for a unital ring, simply the intersection of all maximal two-sided ideals), equivalently the upper radical of simple unital rings.

**Problem.** A unital ring is Brown–McCoy semisimple iff it is a subdirect product of simple unital rings; the Brown–McCoy radical always contains the Jacobson radical and coincides with it for commutative and finite-dimensional algebras.

**How the definition helps.** Defining the radical via maximal two-sided quotients (simple unital rings) directly generalizes commutative maximal ideals while keeping the subdirect-product decomposition automatic (our own). The work lies in comparing it with J(R) on infinite-dimensional rings such as endomorphism rings of infinite-dimensional vector spaces (our own).

**Wikipedia:** [Radical of a ring](https://en.wikipedia.org/wiki/Radical_of_a_ring). It says: “The Brown–McCoy radical (called the strong radical in the theory of Banach algebras) can be defined in any of the following ways: the intersection of the maximal two-sided ideals; the intersection of all maximal modular ideals; the upper radical of the class of all simple rings with multiplicative identity”

**Sources:**

- B. Brown &amp; N. H. McCoy, Radicals and subdirect sums, Amer. J. Math. 69 (1947)

### Hereditary radicals pass to ideals and arise from upper and lower radical operators

**Remember:** Requiring r(I) = r(A) ∩ I makes radicality hereditary on ideals, while upper/lower operators build radicals from any class.

*Makes the theorem clean to state or prove.* Rank \#12976. MSC 16N80 (General radicals and associative rings). arXiv math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A radical property r is hereditary if r(I) = r(A) ∩ I for every ideal I of every ring A (equivalently, ideals of r-rings are r-rings); for any class δ, Lδ is the smallest radical containing δ, and for a regular class δ, Uδ is the largest radical disjoint from δ.

**Problem.** Every classical ring radical (Baer, Levitzki, Köthe, Jacobson, Brown–McCoy) is hereditary, and every hereditary radical containing all nilpotent rings arises as the upper radical of a class of prime rings (Andrunakievich).

**How the definition helps.** Requiring ideals of radical rings to stay radical ensures that cutting down to an ideal I never loses radicality, giving r(I) = r(A) ∩ I cleanly (our own). The hard work goes into Andrunakievich's lemma controlling ideals of ideals ((I/K)³ = 0) to prove lower-radical constructions terminate in finitely many steps (our own).

**Wikipedia:** [Radical of a ring](https://en.wikipedia.org/wiki/Radical_of_a_ring). It says: “For any class of rings δ∈𝔄, there is a smallest radical class Lδ containing it, called the lower radical of δ... For every regular class δ of rings, there is a largest radical class Uδ, called the upper radical of δ, having zero intersection with δ... A radical property r is said to be hereditary if for any ring A∈𝔄 and any ideal I of ring A, r(I)=r(A)∩I.”

**Sources:**

- B. J. Gardner &amp; R. Wiegandt, Radical Theory of Rings (2004)

### Banning square-zero ideals makes semiprime rings subdirect products of primes

**Remember:** Forbidding nonzero ideals with I² = 0 ensures prime ideals intersect to 0, splitting semiprime rings.

*Rules out counterexamples.* Rank \#10516. MSC 16N60 (Prime and semiprime associative rings), 16N40. arXiv math.RA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A ring R is semiprime if it has no nonzero nilpotent ideals—equivalently, no nonzero ideal I with I² = 0, or aRa = 0 forces a = 0.

**Problem.** A ring is semiprime if and only if its prime radical (the intersection of all prime ideals) is zero, equivalently if and only if it is a subdirect product of prime rings.

**How the definition helps.** If a ≠ 0, then aRa ≠ 0 lets one build an m-system of nonzero elements starting at a; a maximal ideal disjoint from it is prime and misses a (our own). Thus excluding square-zero ideals replaces commutative reducedness with noncommutative subdirect prime decomposition (our own).

**Wikipedia:** [Semiprime ring](https://en.wikipedia.org/wiki/Semiprime_ring). It says: “In ring theory, a branch of mathematics, semiprime ideals and semiprime rings are generalizations of prime ideals and prime rings. In commutative algebra, semiprime ideals are also called radical ideals and semiprime rings are the same as reduced rings.”

**Sources:**

- T. Y. Lam, A First Course in Noncommutative Rings (2nd ed., 2001)
- J. C. McConnell &amp; J. C. Robson, Noncommutative Noetherian Rings (1987)

### With a 1, every Artinian ring is automatically Noetherian

**Remember:** Unitality makes J(R) nilpotent in a right Artinian ring, forcing every descending chain ring Noetherian.

*Rules out counterexamples.* Rank \#1556. MSC 16P20 (Artinian rings and modules (associative rings and algebras)), 16P40, 13E10. arXiv math.RA, math.AC. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A ring with identity is right Artinian when every descending chain of right ideals stabilizes, and right Noetherian when every ascending chain does.

**Problem.** Every right Artinian ring with identity is right Noetherian. A unital right module over such a ring is Artinian exactly when it is Noetherian, equivalently when it has finite length.

**How the definition helps.** With an identity, a right Artinian ring has nilpotent radical J and semisimple R/J, so each module M has finitely many semisimple layers MJⁱ/MJⁱ⁺¹ (our own). Either chain condition makes each layer of finite length, so M has finite length and satisfies both (our own). Without an identity this fails: the Prüfer p-group with zero multiplication is Artinian but not Noetherian (our own).

**Wikipedia:** [Hopkins–Levitzki theorem](https://en.wikipedia.org/wiki/Hopkins%E2%80%93Levitzki_theorem), [Artinian ring](https://en.wikipedia.org/wiki/Artinian_ring), [Rng (algebra)](https://en.wikipedia.org/wiki/Rng_%28algebra%29). It says: “Since it is known that right Artinian rings are semiprimary, a direct corollary of the theorem is: a right Artinian ring is also right Noetherian.”

**Sources:**

- [C. Hopkins, Rings with minimal condition for left ideals, Annals of Mathematics 40 (1939) 712–730](https://doi.org/10.2307/1968951)
- [J. Levitzki, On rings which satisfy the minimum condition for the right-hand ideals, Compositio Mathematica 7 (1940) 214–222](https://www.numdam.org/item/CM_1940__7__214_0/)

### Semiprime Goldie rings have semisimple Artinian rings of fractions

**Remember:** Finite uniform dimension plus annihilator ACC satisfy the Ore condition, giving semisimple fractions.

*Rules out counterexamples.* Rank \#7652. MSC 16P60 (Chain conditions on annihilators and summands: Goldie-type conditions), 16N60. arXiv math.RA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A ring is semiprime when it has no nonzero ideal of square zero. It is right Goldie when it has no infinite direct sum of nonzero right ideals and its right annihilators {r : Sr = 0} satisfy the ascending chain condition.

**Problem.** A semiprime right Goldie ring has a semisimple Artinian right ring of fractions. Such a ring of fractions is a finite product of matrix rings over division rings.

**How the definition helps.** Semiprimeness removes square-zero ideals, which would survive in a ring of fractions and block semisimplicity. The dual numbers ℚ\[ε\]/(ε²) are right Goldie but not semiprime, and their regular elements are already units, so the fraction ring keeps (ε) (our own). Under both hypotheses Goldie's theorem gives the fraction ring, and Artin–Wedderburn gives the matrix decomposition (our own explanation).

**Wikipedia:** [Goldie's theorem](https://en.wikipedia.org/wiki/Goldie%27s_theorem). It says: “the semiprime right Goldie rings are precisely those that have a semisimple Artinian right classical ring of quotients”

**Paper or page:** [Pointed Hopf algebras, the Dixmier-Moeglin Equivalence and Noetherian group algebras](https://arxiv.org/abs/2507.23730v2). It says: “R is semiprime right Goldie.”

**Sources:**

- [Alfred Goldie, Semi-Prime Rings with Maximum Condition (1960).](https://doi.org/10.1112/plms/s3-10.1.201)

### Coherent rings make arbitrary direct products of flat modules stay flat

**Remember:** Requiring finitely generated left ideals to be finitely presented makes direct products of flat right modules flat (Chase).

*Makes the theorem clean to state or prove.* Rank \#7604. MSC 16P70 (Chain conditions on other classes of submodules, ideals, subrings, etc.; coherence (associative rings and algebras)), 16D40. arXiv math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A ring R is left coherent if every finitely generated left ideal of R is finitely presented (equivalently, finitely presented left R-modules form an abelian category).

**Problem.** Chase's theorem: a ring R is left coherent if and only if every arbitrary direct product of flat right R-modules is flat (dual to Bass–Papp: left Noetherian iff direct sums of injectives are injective).

**How the definition helps.** Ensuring kernels of maps between finitely generated free left modules stay finitely generated lets tensoring with a finitely generated ideal commute with infinite direct products, preserving flatness immediately (our own). The hard work lies in the converse constructing a non-flat product R<sup>I</sup> whenever a finitely generated left ideal is not finitely presented (our own).

**Wikipedia:** [Coherent ring](https://en.wikipedia.org/wiki/Coherent_ring). It says: “a (left) coherent ring is a ring in which every finitely generated left ideal is finitely presented... A ring is left coherent if and only if every direct product of flat right modules is flat (Chase 1960)... Compare this to: A ring is left Noetherian if and only if every direct sum of injective left modules is injective.”

**Sources:**

- S. U. Chase, Direct products of modules, Trans. AMS 97 (1960)

### Separable quotients split finite-dimensional algebras as S ⊕ J(A)

**Remember:** Requiring A/J(A) to be separable splits A = S ⊕ J(A) with subalgebra S unique up to conjugation by 1 + J(A).

*Rules out counterexamples.* Rank \#6474. MSC 16P10 (Finite rings and finite-dimensional associative algebras), 16H05, 16N20. arXiv math.RA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Wedderburn–Malcev decomposition of a finite-dimensional k-algebra A is a vector-space splitting A = S ⊕ J(A) where S is a subalgebra isomorphic to A/J(A).

**Problem.** Wedderburn–Malcev principal theorem: if A/J(A) is a separable k-algebra, then A admits a Wedderburn subalgebra S with A = S ⊕ J(A), and any two such subalgebras are conjugate by an element of 1 + J(A).

**How the definition helps.** Requiring separability of A/J(A) kills Hochschild cohomology HH²(A/J, M) and HH¹(A/J, M), which eliminates both the extension obstruction to lifting S and the derivation ambiguity between two lifts (our own). Without separability, inseparable field extensions over imperfect fields produce non-splitting counterexamples (our own).

**Wikipedia:** [Levi decomposition](https://en.wikipedia.org/wiki/Levi_decomposition), [Separable algebra](https://en.wikipedia.org/wiki/Separable_algebra). It says: “Moreover, Malcev (1942) showed that any two Levi subalgebras are conjugate by an (inner) automorphism... An analogous result is valid for associative algebras and is called the Wedderburn principal theorem.”

**Sources:**

- R. S. Pierce, Associative Algebras (1982)

### Uniform modules give noncommutative modules an invariant Goldie dimension

**Remember:** Requiring nonzero submodules to meet nontrivially makes maximal sums of uniform submodules an invariant rank.

*Makes the theorem clean to state or prove.* Rank \#8867. MSC 16P60 (Chain conditions on annihilators and summands: Goldie-type conditions), 16D70. arXiv math.RA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A nonzero module U is uniform if every two nonzero submodules of U have nonzero intersection (equivalently, every nonzero submodule is essential); the uniform (or Goldie) dimension of M is the maximum number of uniform submodules in a direct sum inside M.

**Problem.** Any two essential direct sums of uniform submodules in a finite-rank module M have the exact same number of summands (Goldie dimension), generalizing vector-space dimension to Artinian, Noetherian, and Goldie modules.

**How the definition helps.** Because uniform modules cannot split further into nonzero direct sums and have essential nonzero submodules, they play the exact atomic role of 1-dimensional subspaces in Steinitz exchange (our own). The hard work lies in proving the exchange lemma for essential direct sums of uniform submodules (our own).

**Wikipedia:** [Uniform module](https://en.wikipedia.org/wiki/Uniform_module). It says: “a module is called a uniform module if the intersection of any two nonzero submodules is nonzero. This is equivalent to saying that every nonzero submodule of M is an essential submodule... Alfred Goldie used the notion of uniform modules to construct a measure of dimension for modules, now known as the uniform dimension (or Goldie dimension) of a module.”

**Sources:**

- T. Y. Lam, Lectures on Modules and Rings (1999)

### Golod–Shafarevich proves sparse relations yield infinite-dimensional algebras

**Remember:** Lower-bounding b<sub>j</sub> ≥ nb<sub>j−1</sub> − ∑ b<sub>j−i</sub>rᵢ proves rᵢ ≤ d²/4 forces infinite dimension, refuting Kurosh.

*Makes the theorem clean to state or prove.* Rank \#4491. MSC 16P90 (Growth rate, Gelfand-Kirillov dimension), 16S15, 11R37. arXiv math.RA, math.NT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a graded quotient B = K⟨x₁, …, xₙ⟩/J with rᵢ homogeneous relations of degree i ≥ 2 and graded dimensions b<sub>j</sub> = dim B<sub>j</sub>, the Golod–Shafarevich series compares H<sub>B</sub>(t) = ∑ b<sub>j</sub> t<sup>j</sup> against (1 − nt + ∑ rᵢ tⁱ)⁻¹.

**Problem.** Golod–Shafarevich theorem: b<sub>j</sub> ≥ nb<sub>j−1</sub> − ∑<sub>i=2</sub><sup>j</sup> b<sub>j−i</sub>rᵢ for all j, so if rᵢ ≤ (n − 1)²/4 for all i ≥ 2 then B is infinite-dimensional—yielding infinite nil algebras (refuting Kurosh), infinite Burnside p-groups, and infinite class field towers.

**How the definition helps.** Packaging graded dimensions and relation counts into formal power series turns noncommutative syzygy bounds into coefficientwise dominance H<sub>B</sub>(t) ≥ (1 − nt + ∑ rᵢ tⁱ)⁻¹, so positivity of the right-hand coefficients forces b<sub>j</sub> &gt; 0 forever (our own). The hard work lies in constructing the sparse homogeneous nil-forcing relations of Golod and applying the p-group bound r &gt; d²/4 to class field towers (our own).

**Wikipedia:** [Golod–Shafarevich theorem](https://en.wikipedia.org/wiki/Golod%E2%80%93Shafarevich_theorem). It says: “The fundamental inequality of Golod and Shafarevich states that bj≥nbj−1−∑i=2jbj−iri. for all j. As a consequence, B is infinite-dimensional if ri≤d2/4 for all i≥2.”

**Sources:**

- E. S. Golod &amp; I. R. Shafarevich, On the class field tower, Izv. Akad. Nauk SSSR 28 (1964)

### Artin algebras guarantee exact module duality over a commutative Artinian center

**Remember:** Being finitely generated over a commutative Artinian center R equips mod-Λ with an exact duality D = Hom<sub>R</sub>(−, E).

*Makes the theorem clean to state or prove.* Rank \#7346. MSC 16P20 (Artinian rings and modules (associative rings and algebras)), 16G10. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An Artin algebra is an associative algebra Λ over a commutative Artinian ring R such that Λ is finitely generated as an R-module.

**Problem.** Every Artin algebra is two-sided Artinian and admits an exact contravariant duality D = Hom<sub>R</sub>(−, E) between finitely generated left and right Λ-modules (where E is the minimal injective cogenerator of R), enabling Auslander–Reiten theory.

**How the definition helps.** Anchoring Λ finitely over a commutative Artinian ring R supplies a canonical injective cogenerator E over R (generalizing the base field k), making Hom<sub>R</sub>(−, E) exact and reflexive on all finitely generated modules (our own). The work moves into building almost split sequences and Auslander–Reiten quivers via D Tr (our own).

**Wikipedia:** [Artin algebra](https://en.wikipedia.org/wiki/Artin_algebra). It says: “an Artin algebra is an algebra Λ over a commutative Artin ring R that is a finitely generated R-module. They are named after Emil Artin. Every Artin algebra is an Artin ring.”

**Sources:**

- M. Auslander, I. Reiten &amp; S. O. Smalø, Representation Theory of Artin Algebras (1995)

### Submodule-poset deviation extends Krull dimension to noncommutative rings

**Remember:** Measuring transfinite deviation of the submodule poset extends Krull dimension cleanly to noncommutative Noetherian rings.

*Makes the theorem clean to state or prove.* Rank \#1220. MSC 16P40 (Noetherian rings and modules (associative rings and algebras)), 16P60. arXiv math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Gabriel–Rentschler Krull dimension of a module M is the ordinal deviation of its submodule poset: −1 for M = 0, 0 for nonzero Artinian M, and ≤ α when every descending chain has all but finitely many factors of dimension &lt; α.

**Problem.** Every Noetherian module has a well-defined ordinal Krull dimension, modules with Krull dimension have finite uniform dimension, and for commutative Noetherian rings it agrees with classical prime-chain Krull dimension.

**How the definition helps.** Replacing chains of prime ideals (which can be too sparse in simple noncommutative rings like Weyl algebras!) by the transfinite depth of descending submodule chains assigns a sharp dimension to every Noetherian module (our own). The work moves into proving exactness in short exact sequences and Stafford's theorems on minimal numbers of generators (our own).

**Wikipedia:** [Krull dimension](https://en.wikipedia.org/wiki/Krull_dimension). It says: “More generally the Krull dimension can be defined for modules over possibly non-commutative rings as the deviation of the poset of submodules.”

**Sources:**

- J. C. McConnell &amp; J. C. Robson, Noncommutative Noetherian Rings (2001)

### Hilbert–Poincaré series match polynomial growth to Bernstein's holonomic bound

**Remember:** Encoding filtered dimensions in a Hilbert polynomial matches GKdim on Weyl algebras and yields Bernstein's bound dim M ≥ n.

*Makes the theorem clean to state or prove.* Rank \#9452. MSC 16P90 (Growth rate, Gelfand-Kirillov dimension), 16S32, 16W50. arXiv math.RA, math.AG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Hilbert–Poincaré series of a graded algebra or module M = ⊕ M<sub>k</sub> is ∑ (dim M<sub>k</sub>) t<sup>k</sup>; for a good filtration on a module M over the nth Weyl algebra Aₙ, its growth is governed by the Hilbert polynomial of gr(M).

**Problem.** Over the nth Weyl algebra Aₙ, the Gelfand–Kirillov dimension of M equals the degree of its Hilbert polynomial, is additive on short exact sequences, and satisfies Bernstein's inequality dim(M) ≥ n (defining holonomic D-modules at minimal dimension n).

**How the definition helps.** Passing to the associated graded commutative polynomial ring gr(Aₙ) = k\[x₁, …, xₙ, ξ₁, …, ξₙ\] translates noncommutative growth directly into commutative Hilbert polynomials and symplectic involution bounds (our own). The deep work goes into Bernstein's proof of dim(M) ≥ n and the theory of holonomic D-modules (our own).

**Wikipedia:** [Hilbert series and Hilbert polynomial](https://en.wikipedia.org/wiki/Hilbert_series_and_Hilbert_polynomial), [Gelfand–Kirillov dimension](https://en.wikipedia.org/wiki/Gelfand%E2%80%93Kirillov_dimension). It says: “Given a right module M over the Weyl algebra An, the Gelfand–Kirillov dimension of M over the Weyl algebra coincides with the dimension of M, which is by definition the degree of the Hilbert polynomial of M. This enables to prove additivity in short exact sequences for the Gelfand–Kirillov dimension and finally to prove Bernstein's inequality, which states that the dimension of M must be at least n.”

**Sources:**

- S. C. Coutinho, A Primer of Algebraic D-Modules (1995)

### Denominator sets at a prime isolate local structure in Noetherian rings

**Remember:** Inverting elements regular mod P (when Ore) isolates a Noetherian ring with simple Artinian R<sub>P</sub>/J(R<sub>P</sub>).

*Makes the theorem clean to state or prove.* Rank \#9487. MSC 16P50 (Localization and associative Noetherian rings), 16P40. arXiv math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a prime ideal P of a right Noetherian ring R, the set C(P) of elements regular modulo P (images in R/P are non-zero-divisors) is a multiplicative set; P is right localizable when C(P) satisfies the right Ore condition.

**Problem.** Whenever C(P) is right Ore (always true in commutative rings, where C(P) = R ∖ P, and over link-closed cliques of primes in FBN/PI Noetherian rings), the localization R<sub>P</sub> = R\[C(P)⁻¹\] is a right Noetherian ring whose factor by J(R<sub>P</sub>) is simple Artinian.

**How the definition helps.** Replacing the commutative complement R ∖ P by elements regular modulo P matches Goldie's regular elements in the prime quotient R/P, so inverting C(P) turns R/P into its simple Artinian quotient ring Q(R/P) directly (our own). The deep noncommutative work (Jategaonkar–Müller) is grouping primes into cliques when a single prime fails the Ore condition (our own).

**Wikipedia:** [Localization (commutative algebra)](https://en.wikipedia.org/wiki/Localization_%28commutative_algebra%29), [Ore condition](https://en.wikipedia.org/wiki/Ore_condition). It says: “The right Ore condition for a multiplicatively closed subset S of a ring R is that for r ∈ R and s ∈ S, the intersection rS ∩ sR ≠ ∅... if S=R∖𝔭 is the complement of a prime ideal 𝔭, then S−1R is a local ring and is denoted R𝔭.”

**Sources:**

- K. R. Goodearl &amp; R. B. Warfield, An Introduction to Noncommutative Noetherian Rings (2nd ed., 2004)

### Essential ideals in semiprime Goldie rings are those with a regular element

**Remember:** Meeting every nonzero right ideal defines essential ideals, which in semiprime Goldie rings hold regular elements.

*Makes the theorem clean to state or prove.* Rank \#9594. MSC 16P60 (Chain conditions on annihilators and summands: Goldie-type conditions), 16N60. arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A right ideal I of a ring R is essential (written I ⊆<sub>e</sub> R) if I ∩ H ≠ 0 for every nonzero right ideal H of R.

**Problem.** Goldie's regular-element theorem: in a semiprime right Goldie ring, a right ideal is essential if and only if it contains a regular element (non-zero-divisor), which immediately proves the right Ore condition.

**How the definition helps.** Once every essential right ideal yields a regular witness, for any a ∈ R and regular s ∈ R the pullback {r ∈ R : ar ∈ sR} is essential (since sR is essential) and therefore contains a regular t with at = su—proving the right Ore condition in two lines (our own). The hard work goes into constructing a regular element inside every essential right ideal using annihilator ACC (our own).

**Wikipedia:** [Essential extension](https://en.wikipedia.org/wiki/Essential_extension), [Goldie's theorem](https://en.wikipedia.org/wiki/Goldie%27s_theorem). It says: “an essential right ideal is exactly an essential submodule of the right R module RR... If R is a semiprime right Goldie ring, then it is a right order in a semisimple ring: Essential right ideals of R are exactly those containing a regular element”

**Sources:**

- A. W. Goldie, Semi-prime rings with maximum condition, Proc. LMS 10 (1960)

### Locally finite algebras sharpen algebraicity to frame Kurosh's Burnside problem

**Remember:** Requiring finite subsets to span finite-dimensional subalgebras separates algebraic rings from PI-algebras.

*Makes the theorem clean to state or prove.* Rank \#11163. MSC 16P10 (Finite rings and finite-dimensional associative algebras), 16P90, 16R10. arXiv math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An algebra A over a field k is algebraic if every element satisfies a nonzero polynomial over k, and locally finite if every finitely generated subalgebra of A is finite-dimensional over k.

**Problem.** Kurosh problem: every algebraic PI-algebra is locally finite (Kaplansky–Shirshov), whereas Golod's construction using Golod–Shafarevich yields finitely generated infinite-dimensional nil (hence algebraic) algebras.

**How the definition helps.** Replacing elementwise finiteness (algebraicity) by finite-subset finiteness (local finiteness) captures the exact ring-theoretic analogue of Burnside's torsion-group problem (our own). The hard work goes into Shirshov's height theorem proving bounded-degree PI-algebras are locally finite and Golod's counterexamples (our own).

**Wikipedia:** [Kurosh problem](https://en.wikipedia.org/wiki/Kurosh_problem). It says: “Kurosh asked whether there can be a finitely-generated infinite-dimensional algebraic algebra (the problem being to show this cannot happen)... For PI-algebras the Kurosh problem has a positive solution. Golod showed a counterexample to that case, as an application of the Golod–Shafarevich theorem.”

**Sources:**

- I. N. Herstein, Noncommutative Rings (1968)

### Semi-Artinian rings equip every module with a transfinite Loewy filtration

**Remember:** Requiring every nonzero module to contain a simple submodule equips every module with a transfinite Loewy filtration.

*Makes the theorem clean to state or prove.* Rank \#11781. MSC 16P20 (Artinian rings and modules (associative rings and algebras)), 16D60. arXiv math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A ring R is left semi-Artinian (or a left Loewy ring) if every nonzero left R-module has a nonzero socle (contains a simple submodule).

**Problem.** A ring R is left semi-Artinian iff every left R-module has a well-defined transfinite ascending Loewy series (iterated socles reaching the whole module), strictly generalizing left Artinian and right perfect rings.

**How the definition helps.** Guaranteeing a nonzero socle in every nonzero quotient M/S\_α lets transfinite induction keep climbing until M is exhausted, defining Loewy length for every module without needing finite chains (our own). The work lies in characterizing Loewy rings via J(R) being left T-nilpotent and R/J(R) semi-Artinian (our own).

**Wikipedia:** [Loewy ring](https://en.wikipedia.org/wiki/Loewy_ring). It says: “a left (right) Loewy ring or left (right) semi-Artinian ring is a ring in which every non-zero left (right) module has a non-zero socle, or equivalently if the Loewy length of every left (right) module is defined.”

**Sources:**

- B. Stenström, Rings of Quotients (1975)

### Gelfand–Kirillov dimension gives a generator-independent growth rate

**Remember:** Taking lim sup log<sub>n</sub> dim(Vⁿ) over all finite subspaces V measures algebra growth independently of generators.

*Makes the theorem clean to state or prove.* Rank \#12021. MSC 16P90 (Growth rate, Gelfand-Kirillov dimension), 16S30. arXiv math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Gelfand–Kirillov dimension of a k-algebra A is GKdim(A) = sup<sub>V</sub> lim sup<sub>n→∞</sub> log<sub>n</sub> dim<sub>k</sub>(Vⁿ), where V ranges over all finite-dimensional subspaces containing 1.

**Problem.** GKdim(A) is independent of the choice of finite generating subspace, equals Krull dimension for finitely generated commutative algebras, and by Bergman's gap theorem never lies strictly between 1 and 2.

**How the definition helps.** Taking the supremum over all finite-dimensional subspaces makes the definition visibly invariant under isomorphisms, while any two generating subspaces contain powers of each other so their log growth rates match (our own). The deep work goes into Bergman's gap theorem and computing GKdim on Weyl and enveloping algebras (our own).

**Wikipedia:** [Gelfand–Kirillov dimension](https://en.wikipedia.org/wiki/Gelfand%E2%80%93Kirillov_dimension). It says: “In algebra, the Gelfand–Kirillov dimension (or GK dimension) of a right module M over a k-algebra A is: GKdim = sup<sub>V, M₀</sub> lim sup<sub>n→∞</sub> log<sub>n</sub> dim<sub>k</sub>(M₀ Vⁿ) where the supremum is taken over all finite-dimensional subspaces V ⊂ A and M₀ ⊂ M. An algebra is said to have polynomial growth if its Gelfand–Kirillov dimension is finite.”

**Sources:**

- I. M. Gelfand &amp; A. A. Kirillov, Sur les corps liés aux algèbres enveloppantes des algèbres de Lie, Publ. Math. IHÉS 31 (1966)
- G. R. Krause &amp; T. H. Lenagan, Growth of Algebras and Gelfand–Kirillov Dimension (2000)

### Requiring a monic polynomial identity excludes trivial characteristic-p laws

**Remember:** Requiring a top coefficient of 1 rules out pX = 0 in char p, keeping PI-rings genuine noncommutative generalizations.

*Rules out counterexamples.* Rank \#7791. MSC 16R10 (T-ideals, identities, varieties of associative rings and algebras). arXiv math.RA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A ring R is a polynomial identity (PI) ring if some nonzero monic polynomial P ∈ ℤ⟨X₁, …, X<sub>N</sub>⟩ (having at least one highest-degree monomial with coefficient 1) satisfies P(r₁, …, r<sub>N</sub>) = 0 for all rᵢ ∈ R.

**Problem.** With the monic requirement, PI-rings exclude arbitrary characteristic-p free algebras (which satisfy pX = 0) while preserving closure under subrings, quotients, finite products, and matrix rings Mₙ(R).

**How the definition helps.** Without coefficient 1 on a leading term, every 𝔽<sub>p</sub>-algebra—even the non-PI free algebra 𝔽<sub>p</sub>⟨x, y⟩—would satisfy pX = 0; fixing a monic term guarantees the identity stays nontrivial modulo every prime p (our own). The hard work lies in Kaplansky's and Amitsur's structure theorems deduced from a single monic identity (our own).

**Wikipedia:** [Polynomial identity ring](https://en.wikipedia.org/wiki/Polynomial_identity_ring). It says: “If the degree of the polynomial P is defined in the usual way, the polynomial P is called monic if at least one of its terms of highest degree has coefficient equal to 1... If the ring has characteristic p different from zero then it satisfies the polynomial identity pX = 0. To exclude such examples, sometimes it is defined that PI-rings must satisfy a monic polynomial identity.”

**Sources:**

- L. H. Rowen, Polynomial Identities in Ring Theory (1980)

### Endomorphism-invariant T-ideals match varieties of PI-rings bijectively

**Remember:** Requiring an ideal I ⊆ ℤ⟨X⟩ to satisfy f(I) ⊆ I for all endomorphisms makes T-ideals match PI-varieties bijectively.

*True by definition.* Rank \#10279. MSC 16R10 (T-ideals, identities, varieties of associative rings and algebras). arXiv math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A T-ideal of the free associative algebra F = k⟨X₁, X₂, …⟩ is a two-sided ideal I invariant under every algebra endomorphism f: F → F (substitution of arbitrary polynomials for variables).

**Problem.** The set Id(R) of all polynomial identities satisfied by any ring R is a T-ideal, conversely every T-ideal I = Id(F/I) is the full identity ideal of the relatively free ring F/I, and in characteristic 0 every T-ideal is finitely generated as a T-ideal (Kemer's solution of Specht's problem).

**How the definition helps.** Closure under all substitutions f(I) ⊆ I captures precisely the logical consequence rule of polynomial identities, making the quotient F/I universal for all rings satisfying I (our own). The deep work is Kemer's theorem proving ACC on T-ideals in characteristic 0 (our own).

**Wikipedia:** [Polynomial identity ring](https://en.wikipedia.org/wiki/Polynomial_identity_ring). It says: “An ideal I of F is called T-ideal if f(I)⊂I for every endomorphism f of F. Given a PI-ring, R, the set of all polynomial identities it satisfies is an ideal but even more it is a T-ideal. Conversely, if I is a T-ideal of F then F/I is a PI-ring satisfying all identities in I.”

**Sources:**

- V. Drensky &amp; E. Formanek, Polynomial Identity Rings (2004)

### Symmetric-group cocharacters bound PI codimensions and prove Regev's tensor theorem

**Remember:** Viewing multilinear identities modulo Id(A) as Sₙ-representations bounds codimensions exponentially, proving A ⊗ B is PI.

*Makes the theorem clean to state or prove.* Rank \#7623. MSC 16R10 (T-ideals, identities, varieties of associative rings and algebras), 20C30. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The nth codimension cₙ(A) of a PI-algebra A is the dimension of the space of multilinear degree-n polynomials modulo Id(A), carrying a natural Sₙ-action whose character χₙ(A) is the nth cocharacter of A.

**Problem.** Regev's theorem: for any PI-algebra, cₙ(A) grows at most exponentially (cₙ(A) ≤ Cⁿ, far below n!), which proves that the tensor product A ⊗<sub>k</sub> B of any two PI-algebras is again a PI-algebra.

**How the definition helps.** Because multilinear maps on A ⊗ B factor into pairs of multilinear evaluations on A and B, cₙ(A ⊗ B) ≤ cₙ(A)cₙ(B) ≤ (C₁C₂)ⁿ &lt; n! for large n, immediately forcing a nontrivial multilinear identity in the kernel (our own). The deep work is Regev's combinatorial proof of the exponential codimension bound and hook-shaped Young diagram restriction (our own).

**Wikipedia:** [Regev's theorem](https://en.wikipedia.org/wiki/Regev%27s_theorem), [Amitai Regev](https://en.wikipedia.org/wiki/Amitai_Regev). It says: “Regev's theorem, proved by Amitai Regev, states that the tensor product of two PI algebras is a PI algebra... He developed so-called "Regev theory" that connects PI rings to representations of the symmetric group, and hence to Young tableaux.”

**Sources:**

- A. Giambruno &amp; M. Zaicev, Polynomial Identities and Asymptotic Methods (2005)

### Cayley–Hamilton generates all trace identities of n × n matrices

**Remember:** Writing characteristic coefficients as traces makes every matrix trace identity follow from Cayley–Hamilton.

*Makes the theorem clean to state or prove.* Rank \#2560. MSC 16R30 (Trace rings and invariant theory (associative rings and algebras)), 15A72. arXiv math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A trace polynomial is a noncommutative polynomial augmented by formal traces tr(w) of words, and a trace identity of Mₙ(k) is a trace polynomial vanishing on all n × n matrices; the trace ring is generated by generic matrices and their traces.

**Problem.** Razmyslov–Procesi theorem: in characteristic 0, every conjugation-invariant polynomial of n × n matrices is a polynomial in traces of words, and every trace identity of Mₙ(k) is a consequence of the Cayley–Hamilton identity.

**How the definition helps.** Using Newton's identities to express every coefficient of the characteristic polynomial det(λI − A) in terms of tr(Aᵏ) makes Cayley–Hamilton a pure trace identity, so all higher matrix-invariant relations collapse to multilinearizing one equation (our own). The deep work uses Weyl's first and second fundamental theorems of invariant theory for GLₙ (our own).

**Wikipedia:** [Cayley–Hamilton theorem](https://en.wikipedia.org/wiki/Cayley%E2%80%93Hamilton_theorem), [Trace (linear algebra)](https://en.wikipedia.org/wiki/Trace_%28linear_algebra%29). It says: “the Cayley–Hamilton theorem... states that every square matrix over a commutative ring... satisfies its own characteristic equation... the trace of a square matrix A, denoted tr(A), is defined as a sum of the elements on its main diagonal... tr(AB) = tr(BA)”

**Sources:**

- C. Procesi, The invariant theory of n × n matrices, Adv. Math. 19 (1976)

### Multilinearization makes every polynomial identity survive arbitrary scalar extension

**Remember:** Linearizing variables via P(x + y) − P(x) − P(y) replaces any PI by a multilinear one, which passes automatically to A ⊗<sub>k</sub> K.

*Makes the theorem clean to state or prove.* Rank \#11486. MSC 16R10 (T-ideals, identities, varieties of associative rings and algebras), 16R20. arXiv math.RA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A noncommutative polynomial P(X₁, …, X<sub>d</sub>) is multilinear if every variable Xᵢ appears with exact degree 1 in every monomial, i.e., P = ∑<sub>σ ∈ S<sub>d</sub></sub> c\_σ X<sub>σ(1)</sub>⋯X<sub>σ(d)</sub>.

**Problem.** Every PI-ring satisfying an identity of degree d also satisfies a nonzero multilinear identity of degree ≤ d, so a PI-algebra remains PI with the exact same multilinear identities after any commutative scalar extension A ⊗<sub>k</sub> K.

**How the definition helps.** Because a multilinear polynomial depends linearly on each argument, vanishing on a k-spanning set of A immediately forces vanishing on all of A ⊗<sub>k</sub> K, letting one extend scalars to an algebraically closed field freely (our own). The work lies in iterating the polarization difference to drop degrees without making the polynomial vanish identically (our own).

**Wikipedia:** [Polynomial identity ring](https://en.wikipedia.org/wiki/Polynomial_identity_ring). It says: “It can always be assumed that the identity that the PI-ring satisfies is multilinear.”

**Sources:**

- V. Drensky &amp; E. Formanek, Polynomial Identity Rings (2004)

### The ring of generic matrices makes the T-ideal of Mₙ prime

**Remember:** Quotienting F by Id(Mₙ) yields the algebra of generic n × n matrices, a domain whose fraction skew field is universal.

*Makes the theorem clean to state or prove.* Rank \#6807. MSC 16R20 (Semiprime p.i. rings, rings embeddable in matrices over commutative rings), 16K20. arXiv math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The algebra of generic n × n matrices over k is the subalgebra of Mₙ(k\[xᵢⱼ<sup>(r)</sup>\]) generated by matrices X<sub>r</sub> = (xᵢⱼ<sup>(r)</sup>) with independent commuting variable entries, canonically isomorphic to F/Id(Mₙ(k)).

**Problem.** Amitsur's theorem: the algebra of generic n × n matrices is a domain (hence Id(Mₙ) is a prime T-ideal), its central localization is Amitsur's universal division algebra UD(k, n), and for suitable n it is not a crossed product.

**How the definition helps.** Embedding F/Id(Mₙ) into a division algebra of degree n over a rational function field proves immediately that it has no zero divisors, making Id(Mₙ) prime and producing a universal division algebra that specializes to every degree-n division algebra (our own). The deep work is Amitsur's 1972 proof constructing two non-isomorphic maximal subfields with incompatible Galois groups to rule out crossed products (our own).

**Wikipedia:** [Shimshon Amitsur](https://en.wikipedia.org/wiki/Shimshon_Amitsur). It says: “he established the primeness of the T-ideal of polynomial identities of matrix algebras... Among Amitsur's most celebrated results is his 1972 proof of the existence of a division algebra that is not a crossed product... Amitsur's construction used universal (generic) division algebras”

**Sources:**

- S. A. Amitsur, On central division algebras, Israel J. Math. 12 (1972)

### The infinite Grassmann algebra satisfies \[\[x, y\], z\] = 0 yet no standard identity

**Remember:** Anticommuting basis eᵢeⱼ = −eⱼeᵢ gives \[\[x, y\], z\] = 0 while s<sub>N</sub>(e₁, …, e<sub>N</sub>) = N!e₁⋯e<sub>N</sub> ≠ 0 blocks matrices.

*Rules out counterexamples.* Rank \#7668. MSC 16R40 (Identities other than those of matrices over commutative rings), 16R10. arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The infinite-dimensional Grassmann (exterior) algebra E over a field k of characteristic 0 is generated by e₁, e₂, … subject to eᵢeⱼ = −eⱼeᵢ and eᵢ² = 0.

**Problem.** E is a PI-algebra satisfying the Lie-nilpotent identity \[\[x, y\], z\] = 0, yet fails every standard identity s<sub>N</sub> = 0 and therefore cannot be embedded into any matrix ring Mₙ(C) over a commutative ring C.

**How the definition helps.** Even-degree monomials in E are central while commutators of odd monomials have even degree, making \[\[x, y\], z\] = 0 checkable in two lines; yet s<sub>N</sub>(e₁, …, e<sub>N</sub>) = N!e₁⋯e<sub>N</sub> ≠ 0 rules out every matrix embedding (our own). In Kemer's structure theory, tensoring with E becomes the key building block generating every PI-variety in characteristic 0 (our own).

**Wikipedia:** [Polynomial identity ring](https://en.wikipedia.org/wiki/Polynomial_identity_ring), [Exterior algebra](https://en.wikipedia.org/wiki/Exterior_algebra). It says: “take R to be the exterior algebra over a countably infinite-dimensional vector space with basis e1, e2, e3, ... This ring does not satisfy sN for any N and therefore can not be embedded in any matrix ring. In fact sN(e1,e2,...,eN) = N!e1e2...eN ≠ 0. On the other hand it is a PI-ring since it satisfies \[\[x, y\], z\] := xyz − yxz − zxy + zyx = 0.”

**Sources:**

- A. R. Kemer, Ideals of Identities of Associative Algebras (1991)

### Powers of standard identities capture every PI-algebra modulo nilpotents

**Remember:** Raising the standard polynomial s<sub>2n</sub> to a power k captures every PI-algebra's identities via s<sub>m</sub><sup>k</sup> = 0.

*Makes the theorem clean to state or prove.* Rank \#9101. MSC 16R10 (T-ideals, identities, varieties of associative rings and algebras), 16R20. arXiv math.RA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Amitsur's power-of-standard identity is s<sub>m</sub>(X₁, …, X<sub>m</sub>)<sup>k</sup> = 0, obtained by raising the alternating standard polynomial s<sub>m</sub> to an integer power k ≥ 1.

**Problem.** Amitsur's theorem: every PI-algebra satisfies s<sub>m</sub><sup>k</sup> = 0 for some integers m, k ≥ 1; in particular, every semiprime PI-ring embeds into matrices over a commutative ring and satisfies some standard identity s<sub>2n</sub> = 0.

**How the definition helps.** In any semiprime PI-ring, Posner's theorem embeds each prime quotient into matrices satisfying s<sub>2n</sub> = 0, so s<sub>2n</sub>(A) lands inside the nilpotent prime radical of the relatively free PI-algebra, where some finite power kills it (our own). The hard work lies in proving the prime radical of a finitely generated relatively free PI-algebra is nilpotent (Braun–Razmyslov–Kemer) (our own).

**Wikipedia:** [Shimshon Amitsur](https://en.wikipedia.org/wiki/Shimshon_Amitsur). It says: “Amitsur subsequently proved that every PI-algebra satisfies a power of the standard identity, and he established the primeness of the T-ideal of polynomial identities of matrix algebras.”

**Sources:**

- S. A. Amitsur, The T-ideals of the free ring, J. London Math. Soc. 30 (1955)

### PI-rings preserve lying-over, going-up, and Nullstellensatz over central subrings

**Remember:** Satisfying a polynomial identity forces integral central extensions to obey lying-over, going-up, and Nullstellensatz.

*Makes the theorem clean to state or prove.* Rank \#12598. MSC 16R20 (Semiprime p.i. rings, rings embeddable in matrices over commutative rings), 16P40. arXiv math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A PI-ring R is integral over a central subring K ⊆ Z(R) if every element of R satisfies a monic polynomial with coefficients in K.

**Problem.** For a PI-ring R integral over K ⊆ Z(R), prime ideals satisfy lying-over, going-up, going-down, and incomparability; moreover, affine PI-algebras over a field satisfy Hilbert's Nullstellensatz, catenarity, and the Köthe conjecture.

**How the definition helps.** Because every primitive quotient of a PI-ring is finite-dimensional simple over its center (Kaplansky), prime-ideal chains in R stay tightly tethered to prime ideals of the commutative center K (our own). The hard work goes into Schelter's proof of catenarity and Amitsur–Procesi's PI Nullstellensatz (our own).

**Wikipedia:** [Polynomial identity ring](https://en.wikipedia.org/wiki/Polynomial_identity_ring). It says: “Among non-commutative rings, PI-rings satisfy the Köthe conjecture. Affine PI-algebras over a field satisfy the Kurosh conjecture, the Nullstellensatz and the catenary property for prime ideals. If R is a PI-ring and K is a subring of its center such that R is integral over K then the going up and going down properties for prime ideals of R and K are satisfied.”

**Sources:**

- J. C. McConnell &amp; J. C. Robson, Noncommutative Noetherian Rings (2001)

### The alternating standard polynomial s<sub>2n</sub> makes matrix PI checks combinatorial

**Remember:** Multilinear alternating s<sub>2n</sub> vanishes on repeated inputs, reducing Amitsur–Levitzki to matrix units.

*Makes the theorem clean to state or prove.* Rank \#10220. MSC 16R10 (T-ideals, identities, varieties of associative rings and algebras), 16R20. arXiv math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A ring R is a polynomial identity (PI) ring if some nonzero monic noncommutative polynomial vanishes identically on R; the standard polynomial is s<sub>m</sub>(x₁, …, x<sub>m</sub>) = ∑<sub>σ ∈ S<sub>m</sub></sub> sgn(σ) x<sub>σ(1)</sub>⋯x<sub>σ(m)</sub>.

**Problem.** Amitsur–Levitzki theorem: the matrix algebra Mₙ(R) over any commutative ring satisfies the standard identity s<sub>2n</sub> = 0, and satisfies no nontrivial polynomial identity of degree less than 2n.

**How the definition helps.** Because s<sub>2n</sub> is multilinear and alternating, checking it on all matrices reduces immediately to distinct matrix units E<sub>ij</sub>, which translate into Eulerian trails on an n-vertex graph (our own). The cancellation of signed trails in Swan's graph proof then settles the identity combinatorially (our own).

**Wikipedia:** [Amitsur–Levitzki theorem](https://en.wikipedia.org/wiki/Amitsur%E2%80%93Levitzki_theorem), [Polynomial identity ring](https://en.wikipedia.org/wiki/Polynomial_identity_ring). It says: “In algebra, the Amitsur–Levitzki theorem states that the algebra of n × n matrices over a commutative ring satisfies a certain identity of degree 2n. In particular matrix rings are polynomial identity rings such that the smallest identity they satisfy has degree exactly 2n.”

**Sources:**

- S. A. Amitsur &amp; J. Levitzki, Minimal identities for algebras, Proc. AMS 1 (1950), 449–463
- R. G. Swan, An application of graph theory to algebra, Proc. AMS 14 (1963), 367–373

### Involutions let identities on symmetric or skew elements force ordinary PI structure

**Remember:** Equipping a ring with (xy)\* = y\*x\* lets identities on symmetric elements force an ordinary PI (Amitsur).

*Makes the theorem clean to state or prove.* Rank \#9274. MSC 16R50 (Other kinds of identities (generalized polynomial, rational, involution)), 16W10. arXiv math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A \*-ring (ring with involution) is a ring A equipped with an additive anti-automorphism \* satisfying (xy)\* = y\*x\* and (x\*)\* = x; a \*-polynomial identity is a polynomial in variables xᵢ and xᵢ\* vanishing on A.

**Problem.** Amitsur–Herstein theorem: if a ring with involution satisfies a nontrivial \*-polynomial identity (for instance, if its symmetric elements x\* = x satisfy a polynomial identity), then the entire ring satisfies an ordinary polynomial identity.

**How the definition helps.** Packaging the symmetry x ↦ x\* directly into the algebra language lets one test identities solely on Hermitian (x\* = x) or skew (x\* = −x) subspaces while controlling the ambient ring (our own). The hard work lies in Amitsur's proof reducing prime \*-PI rings to matrices with transpose or symplectic involutions (our own).

**Wikipedia:** [\*-algebra](https://en.wikipedia.org/wiki/%2A-algebra), [Israel Nathan Herstein](https://en.wikipedia.org/wiki/Israel_Nathan_Herstein). It says: “a \*-ring is a ring A with a map \* : A → A that is an antiautomorphism and an involution. More precisely, \* is required to satisfy the following properties: (x + y)\* = x\* + y\*, (x y)\* = y\* x\*, 1\* = 1, (x\*)\* = x... Elements such that x\* = x are called self-adjoint.”

**Sources:**

- I. N. Herstein, Rings with Involution (1976)

### Capelli alternating polynomials detect exact matrix rank in PI invariant theory

**Remember:** Alternating m variables separated by spacer variables yields Capelli polynomials, pinning down exact matrix dimensions.

*Makes the theorem clean to state or prove.* Rank \#11695. MSC 16R30 (Trace rings and invariant theory (associative rings and algebras)), 16R10. arXiv math.RA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The mth Capelli polynomial c<sub>m</sub>(x₁, …, x<sub>m</sub>; y₁, …, y<sub>m−1</sub>) = ∑<sub>σ ∈ S<sub>m</sub></sub> sgn(σ) x<sub>σ(1)</sub> y₁ x<sub>σ(2)</sub> y₂ ⋯ y<sub>m−1</sub> x<sub>σ(m)</sub> alternates in the x-variables while interleaving free spacer variables yᵢ.

**Problem.** Mₙ(k) satisfies the Capelli identity c<sub>n²+1</sub> = 0 but not c<sub>n²</sub> = 0, and every finitely generated PI-algebra in characteristic 0 satisfies some Capelli identity (Kemer–Razmyslov), controlling trace-ring invariants.

**How the definition helps.** Inserting arbitrary spacers yᵢ between alternating slots xᵢ prevents trivial cancellations while keeping linear dependence over the center fatal once m &gt; n², turning dimension counting into a single polynomial test (our own). The hard work goes into Razmyslov's and Kemer's use of Capelli identities to prove nilpotence of radicals and Specht's problem (our own).

**Wikipedia:** [Capelli's identity](https://en.wikipedia.org/wiki/Capelli%27s_identity), [Shimshon Amitsur](https://en.wikipedia.org/wiki/Shimshon_Amitsur). It says: “Amitsur made important contributions to the combinatorial aspects of PI-theory, including results on Capelli's identity, the construction of central polynomials for matrix algebras, and the study of sequences of codimensions and cocharacters of PI-algebras.”

**Sources:**

- V. Drensky &amp; E. Formanek, Polynomial Identity Rings (2004)

### The Hall–Wagner identity captures 2 × 2 matrices via a central commutator square

**Remember:** Since tr(\[x, y\]) = 0, Cayley–Hamilton makes \[x, y\]² scalar, giving the Hall identity \[\[x, y\]², z\] = 0 for M₂.

*True by definition.* Rank \#12908. MSC 16R30 (Trace rings and invariant theory (associative rings and algebras)), 16R20. arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Hall–Wagner identity is \[(xy − yx)², z\] = 0 (equivalently (xy − yx)²z = z(xy − yx)²), stating that the square of every commutator is central.

**Problem.** Every 2 × 2 matrix ring over a commutative ring satisfies the Hall–Wagner identity, making (xy − yx)² the simplest nonconstant central polynomial and separating M₂ from higher matrix rings.

**How the definition helps.** Every commutator A = xy − yx has trace zero, so the 2 × 2 Cayley–Hamilton equation A² − tr(A)A + det(A)I = 0 immediately simplifies to A² = −det(A)I, which commutes with every matrix z in one line (our own). The hard work lies in generalizing this 2 × 2 miracle to Formanek's and Razmyslov's central polynomials for arbitrary n × n matrices (our own).

**Wikipedia:** [Polynomial identity ring](https://en.wikipedia.org/wiki/Polynomial_identity_ring), [Central polynomial](https://en.wikipedia.org/wiki/Central_polynomial). It says: “The ring of 2 × 2 matrices over a commutative ring satisfies the Hall identity (xy−yx)2z=z(xy−yx)2... (xy−yx)2 is a central polynomial for 2-by-2-matrices. Indeed, by the Cayley–Hamilton theorem, one has that (xy−yx)2=−det (xy−yx)I for any 2-by-2-matrices x and y.”

**Sources:**

- E. Formanek, The Polynomial Identities and Invariants of n × n Matrices (1991)

### Universal enveloping algebras turn Lie representations into modules

**Remember:** Quotienting T(𝔤) by xy − yx − \[x, y\] makes Lie representations exactly modules over one associative ring.

*True by definition.* Rank \#306. MSC 16S30 (Universal enveloping algebras of Lie algebras), 17B35. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The universal enveloping algebra U(𝔤) of a Lie algebra 𝔤 is the quotient of the tensor algebra T(𝔤) by the two-sided ideal generated by x ⊗ y − y ⊗ x − \[x, y\]; every Lie map 𝔤 → A into an associative algebra factors uniquely through U(𝔤).

**Problem.** Representations of a Lie algebra 𝔤 correspond identically to left modules over U(𝔤), and the Poincaré–Birkhoff–Witt theorem identifies gr(U(𝔤)) with the symmetric algebra S(𝔤).

**How the definition helps.** The universal property makes the equivalence between 𝔤-representations and U(𝔤)-modules immediate, importing associative tools like Casimir elements and Verma modules at once (our own). The hard work moves into proving PBW, which shows 𝔤 embeds in U(𝔤) and makes U(𝔤) a Noetherian domain (our own).

**Wikipedia:** [Universal enveloping algebra](https://en.wikipedia.org/wiki/Universal_enveloping_algebra). It says: “In mathematics, the universal enveloping algebra of a Lie algebra is the unital associative algebra whose representations correspond precisely to the representations of that Lie algebra.”

**Sources:**

- J. Dixmier, Enveloping Algebras (1974)
- J. E. Humphreys, Introduction to Lie Algebras and Representation Theory (1972)

### PBW filtration identifies gr U(𝔤) with Sym(𝔤) and gives a monomial basis

**Remember:** Filtering U(𝔤) by word length turns commutators into lower-order terms, making gr U(𝔤) ≅ Sym(𝔤) and U(𝔤) a Noetherian domain.

*Makes the theorem clean to state or prove.* Rank \#2623. MSC 16S30 (Universal enveloping algebras of Lie algebras), 17B35, 16W70. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The canonical filtration on the universal enveloping algebra U(𝔤) sets F<sub>n</sub> U(𝔤) to the span of products of at most n elements of the Lie algebra 𝔤.

**Problem.** The associated graded algebra gr U(𝔤) is isomorphic to the symmetric algebra Sym(𝔤); hence ordered monomials in a basis of 𝔤 form a basis of U(𝔤), and U(𝔤) is a Noetherian domain for finite-dimensional 𝔤.

**How the definition helps.** Because xy − yx = \[x, y\] lies in F<sub>1</sub> rather than F<sub>2</sub>, the associated graded algebra is commutative, giving a natural surjection Sym(𝔤) → gr U(𝔤) (our own). Proving injectivity (Poincaré–Birkhoff–Witt) uses the Jacobi identity via the diamond lemma or a representation on Sym(𝔤); once gr U(𝔤) ≅ Sym(𝔤) holds, Noetherianity and absence of zero divisors lift immediately from polynomials.

**Wikipedia:** [Poincaré–Birkhoff–Witt theorem](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Birkhoff%E2%80%93Witt_theorem). It says: “the Poincaré–Birkhoff–Witt theorem (or PBW theorem) is a result giving an explicit description of the universal enveloping algebra of a Lie algebra.”

**Sources:**

- J. E. Humphreys, Introduction to Lie Algebras and Representation Theory (1972)

### The Ore condition makes every noncommutative fraction a single ratio

**Remember:** Matching every r, s by tr = us lets denominators cross numerators, making S⁻¹R consist of single s⁻¹r.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2508. MSC 16S85 (Associative rings of fractions and localizations). arXiv math.RA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A multiplicative subset S of a ring R is left Ore when a right fraction can be rewritten as a left one, and cancellation can be moved to the left. Precisely, for r ∈ R and s ∈ S some t ∈ S and u ∈ R give tr = us, and if ns = ms with s ∈ S then tn = tm for some t ∈ S.

**Problem.** For every left Ore set S in a ring R, the left localization S⁻¹R exists. Every element has the form s⁻¹r with s ∈ S and r ∈ R.

**How the definition helps.** The first condition rewrites r s⁻¹ as t⁻¹u, so sums and products of left fractions are again single left fractions (our own). The second makes the equivalence of pairs (s, r) respect equality after right multiplication by a denominator. The Ore localization theorem then builds S⁻¹R from these pairs.

**nLab:** [Ore set](https://ncatlab.org/nlab/show/Ore+set), [Ore localization](https://ncatlab.org/nlab/show/Ore+localization). It says: “For every left Ore set S⊂R in a monoid or ring R, the left Ore localization exists and it can be defined as follows. As a set, S⁻¹R := S×R/∼”

**Sources:**

- [Øystein Ore, Linear equations in non-commutative fields, Annals of Mathematics 32 (1931) 463–477](https://doi.org/10.2307/1968245)

### The relation ∂x − x∂ = 1 makes the Weyl algebra simple and infinite-dimensional

**Remember:** Imposing \[∂, x\] = 1 makes commutator differentiation kill degrees, forcing Aₙ simple with no finite modules.

*True by definition.* Rank \#2310. MSC 16S32 (Rings of differential operators (associative algebraic aspects)), 16D30. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The first Weyl algebra A₁(k) is the quotient of k⟨x, ∂⟩ by ∂x − x∂ = 1, realized as polynomial differential operators on k\[x\]; the n-th Weyl algebra Aₙ(k) takes n commuting variables and partials.

**Problem.** In characteristic zero, Aₙ(k) is a simple Noetherian domain with no nonzero finite-dimensional modules, providing the canonical algebraic model for D-modules and canonical commutation relations.

**How the definition helps.** Taking commutators with ∂ and x differentiates any element of a nonzero ideal until a nonzero scalar drops out, proving simplicity in a few lines (our own). Taking traces of ∂x − x∂ = 1 immediately rules out finite-dimensional representations since tr(∂x − x∂) = 0 ≠ tr(1) (our own).

**Wikipedia:** [Weyl algebra](https://en.wikipedia.org/wiki/Weyl_algebra). It says: “Alternatively, A₁ can be constructed as the quotient of the free algebra on two generators, q and p, by the ideal generated by (\[p, q\] − 1).”

**Sources:**

- S. C. Coutinho, A Primer of Algebraic D-Modules (1995)
- J. C. McConnell &amp; J. C. Robson, Noncommutative Noetherian Rings (1987)

### Central Casimir elements split representations of semisimple Lie algebras

**Remember:** Summing dual-basis products ∑ x<sub>i</sub> x<sup>i</sup> inside U(𝔤) yields a central operator whose eigenspaces split representations.

*True by definition.* Rank \#1975. MSC 16S30 (Universal enveloping algebras of Lie algebras), 17B10. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a finite-dimensional semisimple Lie algebra 𝔤 with dual bases {x<sub>i</sub>} and {x<sup>i}</sup> under an invariant nondegenerate bilinear form, the Casimir element is Ω = ∑ x<sub>i</sub> x<sup>i</sup> in the universal enveloping algebra U(𝔤).

**Problem.** The Casimir element lies in the center of U(𝔤), acts as a nonzero scalar on every nontrivial irreducible representation, and proves Weyl's theorem on complete reducibility.

**How the definition helps.** Invariance of the bilinear form makes the dual-basis sum independent of the basis and commutes with every ad<sub>y</sub>, so Ω is central by construction (our own). On a short exact sequence with a trivial quotient, the kernel of Ω provides an invariant complementary subspace whenever Ω acts invertibly on the irreducible subrepresentation. Nondegeneracy of the Killing form supplies the dual basis.

**Wikipedia:** [Casimir element](https://en.wikipedia.org/wiki/Casimir_element). It says: “a Casimir element (also known as a Casimir invariant or Casimir operator) is a distinguished element of the center of the universal enveloping algebra of a Lie algebra.”

**Sources:**

- J. E. Humphreys, Introduction to Lie Algebras and Representation Theory (1972)

### Sheaves of rings glue local algebraic sections into global ringed spaces

**Remember:** Equipping open sets with rings and compatible restriction homomorphisms lets compatible local sections glue uniquely.

*Makes the theorem clean to state or prove.* Rank \#871. MSC 16S60 (Associative rings of functions, subdirect products, sheaves of rings), 14A15. arXiv math.AG, math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A ringed space is a topological space X equipped with a sheaf of rings 𝒪<sub>X</sub> (a structure sheaf) assigning a ring 𝒪<sub>X</sub>(U) to each open set U with restriction homomorphisms satisfying locality and gluing.

**Problem.** Global rings of functions and Pierce sheaves over spectra of central idempotents recover global ring structure from stalks, turning algebraic properties into local statements.

**How the definition helps.** The sheaf axioms guarantee that sections agreeing on an open cover glue uniquely to a global section, so equations in 𝒪<sub>X</sub>(X) can be checked stalk by stalk (our own). Noncommutative structure sheaves (such as Pierce sheaves over Boolean spectra of central idempotents) transfer local ring results globally. Constructing exact stalks and verifying gluing carries the geometric work.

**Wikipedia:** [Ringed space](https://en.wikipedia.org/wiki/Ringed_space). It says: “Precisely, it is a topological space equipped with a sheaf of rings called a structure sheaf.”

**Sources:**

- R. S. Pierce, Modules over Commutative Regular Rings, Mem. AMS 70 (1967)

### Associative nondegenerate bilinear forms make Frobenius algebras self-dual

**Remember:** Equipping a finite-dimensional algebra with a nondegenerate bilinear form σ(ab, c) = σ(a, bc) forces A ≅ A\* as right modules.

*True by definition.* Rank \#4262. MSC 16S20 (Centralizing and normalizing extensions), 16L60. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Frobenius algebra over a field k is a finite-dimensional unital associative algebra A equipped with a nondegenerate bilinear form σ: A × A → k satisfying σ(ab, c) = σ(a, bc) for all a, b, c ∈ A.

**Problem.** Every Frobenius algebra is isomorphic to its linear dual A\* as a right (and left) A-module, making projective and injective A-modules coincide.

**How the definition helps.** Sending a to σ(a, −) gives a linear bijection A → A\* by nondegeneracy, and associativity σ(ab, c) = σ(a, bc) makes it a right A-module isomorphism in one line (our own). Since A\* is always injective, A itself is self-injective. The work moves to constructing the form (such as the trace on group algebras or top-degree evaluation on cohomology rings).

**Wikipedia:** [Frobenius algebra](https://en.wikipedia.org/wiki/Frobenius_algebra). It says: “a Frobenius algebra is a finite-dimensional unital associative algebra with a special kind of bilinear form which gives the algebras particularly nice duality theories.”

**Sources:**

- T. Y. Lam, Lectures on Modules and Rings (1999)

### The double centralizer theorem recovers simple subalgebras from their commutants

**Remember:** Taking the centralizer twice inside a central simple algebra A recovers any simple subalgebra B: C<sub>A</sub>(C<sub>A</sub>(B)) = B.

*Makes the theorem clean to state or prove.* Rank \#6545. MSC 16S50 (Endomorphism rings; matrix rings), 16K20. arXiv math.RA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a subring S of a ring R, the centralizer C<sub>R</sub>(S) is the subring of all elements commuting with every element of S; always S ⊆ C<sub>R</sub>(C<sub>R</sub>(S)).

**Problem.** If B is a simple subalgebra of a finite-dimensional central simple k-algebra A, then C<sub>A</sub>(B) is simple, dim B · dim C<sub>A</sub>(B) = dim A, and C<sub>A</sub>(C<sub>A</sub>(B)) = B.

**How the definition helps.** Viewing A as a module over B ⊗<sub>k</sub> Aᵒᵖ turns C<sub>A</sub>(B) into End<sub>B⊗Aᵒᵖ</sub>(A), where semisimplicity makes dimension counting exact (our own). Since S ⊆ C<sub>A</sub>(C<sub>A</sub>(S)) always holds, matching dimensions forces equality C<sub>A</sub>(C<sub>A</sub>(B)) = B. This yields Wedderburn's structure theory and Skolem–Noether as swift corollaries.

**Wikipedia:** [Double centralizer theorem](https://en.wikipedia.org/wiki/Double_centralizer_theorem). It says: “It is always the case that CR(CR(S)) contains S, and a double centralizer theorem gives conditions on R and S that guarantee that CR(CR(S)) is equal to S.”

**Sources:**

- I. N. Herstein, Noncommutative Rings (1968)

### Universal properties make free rings into monoid rings of words

**Remember:** Defining free rings by unique extension from generators identifies them with monoid rings of finite words.

*True by definition.* Rank \#4088. MSC 16S10 (Associative rings determined by universal properties (free algebras, coproducts, adjunction of inverses, etc.)), 20M25. arXiv math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The free unital ring on a set X is a ring with a map from X such that every function from X into a unital ring extends uniquely to a unital ring map. The monoid ring ℤ\[M\] has finite integer combinations of elements of a monoid M, multiplied by extending the product of M.

**Problem.** The free ring on X is the monoid ring of all finite words in X, with multiplication given by joining words.

**How the definition helps.** Words with linear extension give the required unique map, so the monoid ring of words has the universal property (our own). Send each word to the ordered product of its letters' images and the empty word to 1, then extend linearly. This preserves products and leaves no other choice.

**Wikipedia:** [Free algebra](https://en.wikipedia.org/wiki/Free_algebra). It says: “The non-commutative polynomial ring may be identified with the monoid ring over R of the free monoid of all finite words in the Xᵢ.”

**Sources:** none listed.

### Defining the symmetric algebra as free commutative gives its tensor presentation

**Remember:** Defining Sym(M) as the free commutative algebra forces it to be T(M) modulo all commutators ab − ba.

*True by definition. Confidence: medium.* Rank \#5795. MSC 16S10 (Associative rings determined by universal properties (free algebras, coproducts, adjunction of inverses, etc.)), 15A72. arXiv math.RA, math.AC. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The symmetric algebra of a module M is the free commutative algebra on M: every linear map from M into a commutative algebra extends uniquely to an algebra map. The tensor algebra is the free associative algebra on M in the same sense.

**Problem.** Over any commutative ring, the symmetric algebra is the quotient of the tensor algebra by the ideal generated by all commutators ab − ba.

**How the definition helps.** The quotient has the same universal property, so it is the symmetric algebra (our own). A linear map from M into a commutative algebra extends uniquely to the tensor algebra, and that extension kills every commutator, so it factors uniquely through the quotient.

**nLab:** [symmetric algebra](https://ncatlab.org/nlab/show/symmetric+algebra). It says: “The symmetric algebra S V of a vector space is the free commutative algebra over V.”

**Sources:** none listed.

### Galois 2-cocycle factor systems build crossed product central simple algebras

**Remember:** Twisting a Galois group action by a 2-cocycle u<sub>g</sub> u<sub>h</sub> = c(g, h) u<sub>gh</sub> identifies Brauer classes split by L with H²(G, L×).

*True by definition.* Rank \#10277. MSC 16S35 (Twisted and skew group rings, crossed products), 16K50. arXiv math.RA, math.NT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a finite Galois extension L/K with group G, a factor system is a 2-cocycle c: G × G → L×; the crossed product algebra (L, G, c) is the free L-module on {u<sub>g</sub> : g ∈ G} with u<sub>g</sub> λ = g(λ) u<sub>g</sub> and u<sub>g</sub> u<sub>h</sub> = c(g, h) u<sub>gh</sub>.

**Problem.** Every crossed product (L, G, c) is a central simple K-algebra split by L, and every Brauer class split by L arises this way, giving Br(L/K) ≅ H²(G, L×).

**How the definition helps.** The 2-cocycle equation on c is literally the associativity law (u<sub>g</sub> u<sub>h</sub>) u<sub>k</sub> = u<sub>g</sub> (u<sub>h</sub> u<sub>k</sub>), while changing basis by scalars u<sub>g</sub> ↦ a<sub>g</sub> u<sub>g</sub> shifts c by a 2-coboundary (our own). Tensoring crossed products multiplies their cocycles. The hard work is using Skolem–Noether to lift Galois automorphisms to inner automorphisms in an arbitrary central simple algebra split by L.

**Wikipedia:** [Factor system](https://en.wikipedia.org/wiki/Factor_system). It says: “The crossed product algebra A is a central simple algebra (CSA) of degree equal to \[L : K\]. The converse holds: every central simple algebra over K that splits over L and such that deg A = \[L : K\] arises in this way.”

**Sources:**

- I. Reiner, Maximal Orders (1975)

### Ore extensions unify twisted polynomials and preserve Noetherianity

**Remember:** Imposing xr = σ(r)x + δ(r) builds skew polynomials, Weyl algebras, and quantum planes in one Noetherian step.

*Makes the theorem clean to state or prove.* Rank \#10464. MSC 16S36 (Ordinary and skew polynomial rings and semigroup rings), 16P40. arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given a ring R, an endomorphism σ, and a σ-derivation δ satisfying δ(ab) = σ(a)δ(b) + δ(a)b, the Ore extension R\[x; σ, δ\] is the free left R-module on 1, x, x², … with commutation rule xr = σ(r)x + δ(r).

**Problem.** If R is a left Noetherian ring (or domain) and σ is an automorphism, then the Ore extension R\[x; σ, δ\] is again left Noetherian (or a domain), generalizing Hilbert's basis theorem to Weyl algebras and quantum planes.

**How the definition helps.** The single commutation law pushes every coefficient to the left while preserving degree, so the leading-coefficient proof of Hilbert's basis theorem carries over verbatim (our own). Iterating Ore extensions constructs solvable enveloping algebras and quantized coordinate rings uniformly (our own).

**Wikipedia:** [Ore extension](https://en.wikipedia.org/wiki/Ore_extension). It says: “Ore extensions appear in several natural contexts, including skew and differential polynomial rings, group algebras of polycyclic groups, universal enveloping algebras of solvable Lie algebras, and coordinate rings of quantum groups.”

**Sources:**

- Ø. Ore, Theory of non-commutative polynomials, Ann. of Math. 34 (1933)
- K. R. Goodearl &amp; R. B. Warfield, An Introduction to Noncommutative Noetherian Rings (2nd ed., 2004)

### Twisted group algebras turn projective representations into ordinary modules

**Remember:** Encoding ρ(g)ρ(h) = c(g, h)ρ(gh) into a twisted group algebra F<sup>c</sup>\[G\] converts projective group actions into ring modules.

*True by definition.* Rank \#2913. MSC 16S35 (Twisted and skew group rings, crossed products), 20C25. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given a 2-cocycle c: G × G → F×, the twisted group algebra F<sup>c</sup>\[G\] has basis {u<sub>g</sub> : g ∈ G} with multiplication u<sub>g</sub> u<sub>h</sub> = c(g, h) u<sub>gh</sub>. A projective representation with cocycle c satisfies ρ(g)ρ(h) = c(g, h)ρ(gh).

**Problem.** Projective representations of G with factor set c correspond bijectively to ordinary modules over the associative algebra F<sup>c</sup>\[G\], so Maschke and Wedderburn theory apply directly.

**How the definition helps.** Defining the ring product by the exact cocycle law u<sub>g</sub> u<sub>h</sub> = c(g, h) u<sub>gh</sub> turns every projective representation into a linear algebra homomorphism F<sup>c</sup>\[G\] → End<sub>F</sub>(V) by definition (our own). Associativity of F<sup>c</sup>\[G\] is equivalent to the 2-cocycle condition on c. Classifying all projective representations then reduces to computing the Schur multiplier H²(G, F×).

**Wikipedia:** [Projective representation](https://en.wikipedia.org/wiki/Projective_representation). It says: “a projective representation of G can be represented as a collection of operators ρ(g)∈GL(V),g∈G satisfying the homomorphism property up to a constant: ρ(g)ρ(h)=c(g,h)ρ(gh), for some constant c(g,h)∈F.”

**Sources:**

- G. Karpilovsky, Projective Representations of Finite Groups (1985)

### The Frobenius dual makes every finite group algebra self-injective

**Remember:** Evaluating at the identity gives k\[G\] ≅ k\[G\]\*, making finite group algebras Frobenius and self-injective.

*True by definition.* Rank \#12153. MSC 16S34 (Group rings), 16D50, 16L60. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A finite-dimensional algebra A over a field k is Frobenius when A is isomorphic, as a right A-module, to its dual Homₖ(A, k). The action on the dual is (f·a)(b) = f(ab).

**Problem.** For a finite group G and any field k, the group algebra k\[G\] is injective as a right module over itself. So every finitely generated projective right k\[G\]-module is injective.

**How the definition helps.** The dual is injective because linear functionals extend from subspaces (our own), so a Frobenius algebra is injective over itself. For k\[G\], the identity coefficient of ab pairs each basis element g with g⁻¹, which gives the isomorphism with the dual (our own). Finitely generated projectives are summands of finite free modules, so they are injective too (our own).

**Wikipedia:** [Frobenius algebra](https://en.wikipedia.org/wiki/Frobenius_algebra). It says: “a finite-dimensional, unital, associative algebra is Frobenius if and only if the injective right A-module Homₖ(A,k) is isomorphic to the right regular representation of A.”

**Sources:** none listed.

### Free products give associative algebras a universal coproduct

**Remember:** Defining A ∗ B as the coproduct of associative R-algebras lets any pair of algebra maps into C glue uniquely.

*True by definition.* Rank \#11543. MSC 16S10 (Associative rings determined by universal properties (free algebras, coproducts, adjunction of inverses, etc.)), 18A30. arXiv math.RA, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The free product A ∗ B of associative R-algebras A and B is their coproduct: an R-algebra with maps from A and B such that any pair of R-algebra homomorphisms from A and B to an algebra C extends uniquely to A ∗ B.

**Problem.** Every pair of algebra representations of A and B on the same module combines uniquely into a representation of A ∗ B, without forcing A and B to commute.

**How the definition helps.** By the universal property, maps A → End<sub>R</sub>(M) and B → End<sub>R</sub>(M) induce a unique algebra map A ∗ B → End<sub>R</sub>(M) (our own). Unlike the tensor product A ⊗<sub>R</sub> B, which is the coproduct only among commutative algebras, A ∗ B imposes no cross-commutation relations. The hard work is constructing an explicit normal-form basis of alternating products over a field or projective base (Cohn).

**Wikipedia:** [Free product of associative algebras](https://en.wikipedia.org/wiki/Free_product_of_associative_algebras). It says: “In algebra, the free product (coproduct) of a family of associative algebras Ai,i∈I over a commutative ring R is the associative algebra over R that is, roughly, defined by the generators and the relations of the Ai's.”

**Sources:**

- P. M. Cohn, Free Ideal Rings and Localization in General Rings (2006)

### The Gerstenhaber bracket puts deformation obstructions in HH³

**Remember:** Associativity becomes \[μ, μ\] = 0 in the Gerstenhaber bracket, putting formal deformation obstructions in HH³.

*Makes the theorem clean to state or prove.* Rank \#8841. MSC 16S80 (Deformations of associative rings), 16E40, 53D55. arXiv math.QA, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Gerstenhaber bracket of bilinear maps f, g on a vector space A is \[f, g\] = f∘g + g∘f. Here (f∘g)(a,b,c) = f(g(a,b),c) − f(a,g(b,c)).

**Problem.** Let A be an associative algebra over a field with product μ, whose third Hochschild cohomology HH³(A, A) is zero. Then every Hochschild 2-cocycle B₁ is the first term of an associative formal deformation μ + ħB₁ + ħ²B₂ + ⋯ of μ.

**How the definition helps.** For f = g = μ, the map μ∘μ is the associator, so a product μ is associative exactly when μ∘μ = 0. In this equation for μ + ħB₁ + ħ²B₂ + ⋯, the order-n term is the Hochschild coboundary of Bₙ, up to sign, plus a known sum from lower terms (our own). Gerstenhaber's obstruction theorem shows that this sum is a Hochschild 3-cocycle. Since HH³ vanishes it is a coboundary, so some Bₙ cancels it and the deformation extends one order.

**nLab:** [formal deformation quantization](https://ncatlab.org/nlab/show/formal+deformation+quantization). It says: “Note that μ is associative iff μ ∘ μ = 0 iff \[μ, μ\] = 0.”

**Sources:**

- [Murray Gerstenhaber, On the deformation of rings and algebras, Annals of Mathematics 79 (1964) 59–103](https://doi.org/10.2307/1970484)

### Unique products give group rings no zero divisors

**Remember:** Requiring some product in AB to be unique makes a nonzero term survive in group-ring products, ruling out zero divisors.

*True by definition.* Rank \#2857. MSC 16S34 (Group rings), 20C07, 20F60. arXiv math.RA, math.GR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A group G has unique products when, for any two finite nonempty subsets A and B of G, some element of the product set AB can be written as ab with a in A and b in B in only one way.

**Problem.** If G has unique products and K is a field, the group ring K\[G\] has no zero divisors. So Kaplansky's zero-divisor conjecture holds for free groups and for every left-orderable group.

**How the definition helps.** Take nonzero elements α and β of K\[G\] with supports A and B; if g = ab is a uniquely written product, then the coefficient of g in αβ is the single product α(a)β(b), which is nonzero (our own). So αβ ≠ 0 in one line. The work moves into showing that groups have unique products: in a left-ordered group the largest element ab of the product set AB is written in only one way, because a second way a'b' would have b ≠ b', say b &lt; b', and then ab &lt; ab' is a larger element of AB (our own). Free groups are orderable, so they are covered.

**Wikipedia:** [Group ring](https://en.wikipedia.org/wiki/Group_ring), [Kaplansky's conjectures](https://en.wikipedia.org/wiki/Kaplansky%27s_conjectures). It says: “Unique product groups (e.g. orderable groups, in particular free groups)”

**Sources:**

- [Walter Rudin and Hans Schneider, Idempotents in group rings, Duke Mathematical Journal 31 (1964).](https://doi.org/10.1215/s0012-7094-64-03157-6)

### Hopf smash products pack a Hopf action on an algebra into one ring

**Remember:** Multiplying (a \# h)(b \# k) = ∑ a(h₁·b) \# h₂k packs an H-module algebra into one ring A \# H.

*True by definition.* Rank \#11045. MSC 16S40 (Smash products of general Hopf actions), 16T05. arXiv math.RA, math.QA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let H be a Hopf algebra and A a left H-module algebra (so h·(ab) = ∑ (h₁·a)(h₂·b)). The smash product A \# H is A ⊗ H with multiplication (a \# h)(b \# k) = ∑ a(h₁·b) \# h₂k.

**Problem.** Modules over A \# H are precisely H-equivariant A-modules, and A \# H unifies skew group rings A \# kG and differential operator rings A \# U(𝔤).

**How the definition helps.** Using the coproduct Δ(h) = ∑ h₁ ⊗ h₂ to pass h across b builds the module-algebra compatibility directly into ring associativity (our own). An A-module with a compatible H-action then becomes an ordinary (A \# H)-module immediately. The hard work is Cohen–Montgomery duality, showing (A \# H) \# H\* ≅ M<sub>n</sub>(A) for finite-dimensional H.

**Wikipedia:** [Group Hopf algebra](https://en.wikipedia.org/wiki/Group_Hopf_algebra). It says: “Let H be a Hopf algebra and A a left Hopf H-module algebra. The smash product algebra A\#H is the vector space A⊗H with the product”

**Sources:**

- S. Montgomery, Hopf Algebras and Their Actions on Rings (1993)

### Free ideal rings generalize PIDs and embed in universal skew fields

**Remember:** Requiring all (finitely generated) right ideals to be free of unique rank makes semifirs embeddable in skew fields.

*Makes the theorem clean to state or prove.* Rank \#11279. MSC 16S10 (Associative rings determined by universal properties (free algebras, coproducts, adjunction of inverses, etc.)), 16S85, 16E60. arXiv math.RA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A right free ideal ring (fir) is a ring in which every right ideal is a free right module of unique rank. A semifir satisfies the same condition for all finitely generated right ideals.

**Problem.** Every semifir (including every free associative algebra k⟨X⟩) has a universal field of fractions into which it embeds, even when it fails the Ore condition.

**How the definition helps.** Unique rank on finitely generated free ideals rules out pathological matrix factorizations, making Sylvester rank functions well-behaved (our own). Cohn's theorem uses the semifir property to invert all full matrices universally, constructing a skew field of fractions where Ore localization fails. Proving that free algebras and coproducts of skew fields are firs uses the weak algorithm.

**Wikipedia:** [Free ideal ring](https://en.wikipedia.org/wiki/Free_ideal_ring). It says: “A semifir is a ring in which all finitely generated right ideals are free modules of unique rank.”

**Sources:**

- P. M. Cohn, Free Rings and Their Relations (1985)

### Group algebras as left adjoints send free products to coproducts

**Remember:** Defining R\[G\] left adjoint to the unit group forces R\[G \* H\] to be the algebra coproduct of R\[G\] and R\[H\].

*True by definition.* Rank \#9704. MSC 16S34 (Group rings), 16S10. arXiv math.RA, math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The group algebra R\[G\] makes the elements of G into units freely: every group map from G to the units of a unital associative R-algebra B extends uniquely to an algebra map R\[G\] → B.

**Problem.** Among unital associative R-algebras, the group algebra of a free product of groups is the coproduct of their group algebras.

**How the definition helps.** Taking the group algebra is a left adjoint, so it sends coproducts to coproducts (our own). Algebra maps from R\[G ∗ H\] correspond to pairs of group maps from G and H into units, hence to pairs of algebra maps from R\[G\] and R\[H\].

**nLab:** [group of units](https://ncatlab.org/nlab/show/group+of+units). It says: “where R\[−\] forms the group algebra over R”

**Sources:** none listed.

### Linear resolutions invert Koszul Hilbert series

**Remember:** Concentrating the n-th syzygy of k in degree n forces H<sub>A</sub>(t)·H<sub>A!</sub>(−t) = 1 for the quadratic dual.

*True by definition.* Rank \#9727. MSC 16S37 (Quadratic and Koszul algebras). arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A graded algebra A = k ⊕ A₁ ⊕ A₂ ⊕ ⋯ over a field k is Koszul when k has a linear free resolution, one whose n-th term is generated in degree n.

**Problem.** Let A be a Koszul algebra with finite-dimensional graded pieces, and let B be its quadratic dual. Then their Hilbert series, which record dimensions by degree, satisfy Hₐ(t)Hᵦ(−t) = 1.

**How the definition helps.** By the Koszul complex, the n-th term has dim Bₙ generators in degree n, so its Hilbert series is Hₐ(t)·dim Bₙ·tⁿ (our own). The alternating sum over n equals the Hilbert series of k, which is 1, giving Hₐ(t)Hᵦ(−t) = 1 (our own).

**nLab:** [Koszul algebra](https://ncatlab.org/nlab/show/Koszul+algebra). It says: “has a projective resolution where the ith term is generated in grade i.”

**Sources:**

- [Stewart Priddy, Koszul resolutions](https://doi.org/10.1090/s0002-9947-1970-0265437-8)

### Split square-zero algebra extensions turn derivations into ring sections

**Remember:** An extension 0 → I → E → R → 0 with I² = 0 turns bimodule derivations R → I into ring homomorphic sections R → R ⋉ I.

*True by definition.* Rank \#7429. MSC 16S70 (Extensions of associative rings by ideals), 16E40. arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An algebra extension of R by an ideal I is a short exact sequence 0 → I → E → R → 0 with ϕ: E → R a surjective ring homomorphism; it splits if ϕ admits a ring-homomorphism section. When I² = 0, I is an R-bimodule.

**Problem.** Equivalence classes of square-zero extensions of an algebra R by an R-bimodule I are classified by Hochschild cohomology HH²(R, I), while sections of the trivial extension R ⋉ I are exactly derivations R → I.

**How the definition helps.** In the trivial extension R ⋉ I with (r, m)(s, n) = (rs, rn + ms), a map r ↦ (r, d(r)) preserves products precisely when d(rs) = r d(s) + d(r) s, the Leibniz rule (our own). For general square-zero extensions, measuring how a linear section fails to be multiplicative yields a Hochschild 2-cocycle. Proving well-definedness up to coboundaries checks five-lemma equivalences.

**Wikipedia:** [Algebra extension](https://en.wikipedia.org/wiki/Algebra_extension). It says: “a ring extension of a ring R by an abelian group I is a pair (E, ϕ) consisting of a ring E and a ring homomorphism ϕ that fits into the short exact sequence of abelian groups: 0→I→E→ϕR→0.”

**Sources:**

- C. A. Weibel, An Introduction to Homological Algebra (1994)

### Amitsur–Kurosh radical classes split every ring into radical and semisimple parts

**Remember:** Closing a class under images, extensions, and chain unions gives every ring a unique maximal radical ideal.

*Makes the theorem clean to state or prove.* Rank \#13022. MSC 16S90 (Torsion theories; radicals on module categories (associative algebraic aspects)), 16N80. arXiv math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** An Amitsur–Kurosh radical class ℛ of rings is closed under homomorphic images, extensions (if I and R/I lie in ℛ then R ∈ ℛ), and unions of ascending chains of ideals in ℛ.

**Problem.** Every ring R contains a unique largest ℛ-ideal ℛ(R) such that the quotient R/ℛ(R) has zero ℛ-radical, unifying the nilradical, Jacobson radical, and Brown–McCoy radical.

**How the definition helps.** Closure under ascending chains gives a maximal ℛ-ideal by Zorn's lemma, closure under images makes sums of ℛ-ideals stay in ℛ, and closure under extensions forces ℛ(R/ℛ(R)) = 0 (our own). Showing that concrete radicals (such as the Köthe nilradical) satisfy these axioms shifts the work to ideal-theoretic properties.

**Wikipedia:** [Radical of a ring](https://en.wikipedia.org/wiki/Radical_of_a_ring). It says: “The general theory of radicals was defined independently by (Amitsur 1952, 1954, 1954b) and Kurosh (1953). The study of radicals is called torsion theory.”

**Sources:**

- B. J. Gardner and R. Wiegandt, Radical Theory of Rings (2004)

### Dense submodules build the Utumi maximal ring of quotients without Ore

**Remember:** Taking homomorphisms from dense left ideals constructs a unique maximal ring of quotients Q<sub>max</sub>(R) even without Ore.

*Makes the theorem clean to state or prove.* Rank \#8824. MSC 16S85 (Associative rings of fractions and localizations), 16D50. arXiv math.RA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A submodule N ⊆ M is dense (a rational extension) if for every x ∈ M and nonzero y ∈ M, there exists r ∈ R with rx ∈ N and ry ≠ 0.

**Problem.** Every associative ring R embeds into a unique maximal left ring of quotients Q<sub>max</sub>(R) = lim<sub>D dense</sub> Hom<sub>R</sub>(D, R), which is von Neumann regular and self-injective when R is nonsingular.

**How the definition helps.** The density condition guarantees that the preimage of a dense ideal under any map D → R stays dense and that two maps agreeing on a dense ideal agree everywhere, making composition well-defined (our own). Unlike Ore localization, this works for every ring regardless of zero divisors. Proving Q<sub>max</sub>(R) is von Neumann regular for nonsingular rings uses the injective hull of R.

**Wikipedia:** [Dense submodule](https://en.wikipedia.org/wiki/Dense_submodule). It says: “If N is a dense submodule of M, it may alternatively be said that "N ⊆ M is a rational extension". Dense submodules are connected with rings of quotients in noncommutative ring theory.”

**Sources:**

- Y. Utumi, On quotient rings, Osaka Math. J. 8 (1956)

### Tensor algebras defined as free algebras commute with localization

**Remember:** Defining T(M) as the free associative algebra on M makes S⁻¹T(M) ≅ T(S⁻¹M) a one-line adjunction.

*True by definition.* Rank \#10362. MSC 16S10 (Associative rings determined by universal properties (free algebras, coproducts, adjunction of inverses, etc.)), 13B30. arXiv math.RA, math.AC. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The tensor algebra T(M) of a module M is the free associative algebra on M: every linear map from M into an algebra extends uniquely to an algebra map.

**Problem.** Let S be a multiplicative subset of a commutative ring R. Then S⁻¹T(M) is the tensor algebra of S⁻¹M over S⁻¹R.

**How the definition helps.** Both algebras have the same universal property, so they agree (our own). For an S⁻¹R-algebra B, algebra maps S⁻¹T(M) → B correspond to R-linear maps M → B. These extend uniquely to S⁻¹R-linear maps S⁻¹M → B, which classify algebra maps from T(S⁻¹M).

**Paper or page:** [Stacks Project, Algebra, Lemma 10.13.6](https://stacks.math.columbia.edu/tag/0C6F). It says: “Then S⁻¹T<sub>R</sub>(M) = T<sub>S⁻¹R</sub>(S⁻¹M) for any R-module M.”

**Sources:**

- [Stacks Project, Algebra, Lemma 10.13.6](https://stacks.math.columbia.edu/tag/0C6F)

### Cuntz–Krieger relations make Leavitt path algebra injectivity testable on vertices

**Remember:** Universal Cuntz–Krieger graph relations force L<sub>K</sub>(E) maps to be injective whenever vertex projections survive.

*Makes the theorem clean to state or prove.* Rank \#11873. MSC 16S88 (Leavitt path algebras), 16W50. arXiv math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a directed graph E, the Leavitt path algebra L<sub>K</sub>(E) is the universal K-algebra generated by orthogonal vertex idempotents p<sub>v</sub>, edges s<sub>e</sub>, and ghost edges s<sub>e</sub>\* satisfying the Cuntz–Krieger relations s<sub>e</sub>\* s<sub>f</sub> = δ<sub>ef</sub> p<sub>r(e)</sub> and p<sub>v</sub> = ∑<sub>s(e)=v</sub> s<sub>e</sub> s<sub>e</sub>\*.

**Problem.** When every cycle in E has an exit (Condition (L)), any algebra homomorphism ϕ: L<sub>K</sub>(E) → A is injective if and only if ϕ(p<sub>v</sub>) ≠ 0 for every vertex v (Cuntz–Krieger uniqueness theorem).

**How the definition helps.** The Cuntz–Krieger relations collapse every word into a linear combination of s\_α s\_β\* and induce a canonical ℤ-grading (our own). Under Condition (L), any nonzero ideal intersects the vertex projections p<sub>v</sub> by pushing elements along cycle exits, so nonvanishing on vertices alone forces zero kernel. Constructing Leavitt algebras without invariant basis number follows from the rose graph.

**Wikipedia:** [Leavitt path algebra](https://en.wikipedia.org/wiki/Leavitt_path_algebra). It says: “The Cuntz-Krieger Uniqueness Theorem: Fix a field K. Let E be a graph satisfying Condition (L), and let LK(E) be the associated Leavitt path algebra. If A is a K-algebra and ϕ:LK(E)→A is an algebra homomorphism with ϕ(pv)≠0 for all v∈E0, then ϕ is injective.”

**Sources:**

- G. Abrams, P. Ara, and M. Siles Molina, Leavitt Path Algebras (2017)

### Closure under quotients and extensions makes torsion classes a lattice

**Remember:** Closing module classes under quotients and extensions makes arbitrary intersections torsion classes too.

*True by definition.* Rank \#11904. MSC 16S90 (Torsion theories; radicals on module categories (associative algebraic aspects)). arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A torsion class of finite-dimensional modules over a finite-dimensional algebra is a class that contains zero and is closed under quotients and extensions. Closed under extensions means a module is in the class when a submodule and the quotient by it are.

**Problem.** Ordered by inclusion, the torsion classes form a complete lattice. Every family has a greatest lower bound and a least upper bound.

**How the definition helps.** Both closure rules survive arbitrary intersections, so intersections give greatest lower bounds. The least upper bound of a family is the intersection of all torsion classes containing it (our own argument).

**Paper or page:** [τ-tilting theory -- An introduction](https://arxiv.org/abs/2106.00426v3), [τ-tilting theory -- An introduction](https://arxiv.org/abs/2106.00426v3). It says: “Then the intersection of arbitrarily many torsion classes is a torsion class.”

**Sources:** none listed.

### Quantum groups deform enveloping algebras into braided quasitriangular Hopf algebras

**Remember:** Deforming U(𝔤) by a parameter q breaks cocommutativity while keeping a universal R-matrix, braiding representations.

*Makes the theorem clean to state or prove.* Rank \#520. MSC 16T20 (Ring-theoretic aspects of quantum groups), 17B37, 16T05. arXiv math.QA, math.RT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A Drinfeld–Jimbo quantum group is a one-parameter family of noncommutative, non-cocommutative quasitriangular Hopf algebras depending on q (or ℏ) that specializes to a universal enveloping algebra U(𝔤) at q = 1 (or ℏ = 0).

**Problem.** Quantum groups produce systematic solutions of the quantum Yang–Baxter equation and yield quantum knot and 3-manifold invariants from their braided module categories.

**How the definition helps.** Retaining a universal R-matrix while deforming Δ away from cocommutativity replaces the trivial symmetric flip on tensor products by a nontrivial braid-group representation (our own). Specializing q → 1 recovers classical Lie theory. Proving the PBW basis, semisimplicity at generic q, and Reshetikhin–Turaev invariants carries the deep work.

**Wikipedia:** [Quantum group](https://en.wikipedia.org/wiki/Quantum_group). It says: “In Drinfeld's approach, quantum groups arise as Hopf algebras depending on an auxiliary parameter q or h, which become universal enveloping algebras of a certain Lie algebra, frequently semisimple or affine, when q = 1 or h = 0.”

**Sources:**

- C. Kassel, Quantum Groups (1995)

### Hopf algebra axioms make finite-dimensional modules rigid monoidal

**Remember:** Coproduct tensors modules, counit gives the unit, and antipode supplies duals, making mod(H) rigid monoidal.

*Makes the theorem clean to state or prove.* Rank \#1105. MSC 16T05 (Hopf algebras and their applications), 18M05. arXiv math.QA, math.RA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Hopf algebra H is a bialgebra with an antipode S. The antipode is a two-sided inverse of the identity map under convolution f ⋆ g = m ∘ (f ⊗ g) ∘ Δ. The unit of convolution is the counit followed by the unit.

**Problem.** The finite-dimensional modules of a finite-dimensional Hopf algebra H over a field form a rigid monoidal category, one with tensor products and duals, and the forgetful functor is monoidal. Conversely, such a structure on the finite-dimensional modules of a finite-dimensional algebra, with strong monoidal forgetful functor, reconstructs a Hopf structure up to isomorphism.

**How the definition helps.** The coproduct lets H act on tensor products of modules, the counit on the trivial module, and S on duals (our own). These three actions make finite-dimensional modules a monoidal category with duals, with monoidal forgetful functor (our own). Finite dimensionality makes S bijective, giving both left and right duals. Tannaka reconstruction recovers the Hopf operations from the monoidal structure and the forgetful functor.

**nLab:** [Hopf algebra](https://ncatlab.org/nlab/show/Hopf+algebra), [Tannaka duality](https://ncatlab.org/nlab/show/Tannaka+duality). It says: “a Hopf algebra structure on an associative algebra is precisely the structure such as to make its category of modules into a rigid monoidal category equipped with a fiber functor”

**Sources:**

- [K.-H. Ulbrich, On Hopf algebras and rigid monoidal categories, Israel J. Math. 72 (1990) 252–256](https://doi.org/10.1007/BF02764622)

### Bialgebra compatibility makes tensor products of modules into modules

**Remember:** Requiring Δ and ε to be algebra homomorphisms makes M ⊗ N a B-module and k the monoidal unit automatically.

*True by definition.* Rank \#3750. MSC 16T10 (Bialgebras), 18M05. arXiv math.QA, math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A bialgebra B over a field k is both a unital associative algebra and a counital coassociative coalgebra whose comultiplication Δ: B → B ⊗ B and counit ε: B → k are unital algebra homomorphisms.

**Problem.** The category of left B-modules is a monoidal category under tensor product over k, and the linear dual of any finite-dimensional bialgebra is automatically a bialgebra.

**How the definition helps.** Because Δ is an algebra map, letting b act on M ⊗ N via Δ(b) is immediately associative and unital, while coassociativity of Δ makes (L ⊗ M) ⊗ N ≅ L ⊗ (M ⊗ N) B-linear (our own). Self-duality of the commutative diagrams makes finite-dimensional duality automatic. Adding an antipode upgrades this monoidal category to rigid duals.

**Wikipedia:** [Bialgebra](https://en.wikipedia.org/wiki/Bialgebra). It says: “Specifically, the comultiplication and the counit are both unital algebra homomorphisms, or equivalently, the multiplication and the unit of the algebra both are coalgebra morphisms.”

**Sources:**

- M. E. Sweedler, Hopf Algebras (1969)

### Symmetric functions form a self-dual Hopf algebra encoding S<sub>n</sub> representations

**Remember:** Symmetric functions with Hall pairing form a self-dual Hopf algebra matching S<sub>n</sub> induction and restriction.

*Makes the theorem clean to state or prove.* Rank \#5389. MSC 16T30 (Connections of Hopf algebras with combinatorics), 05E05. arXiv math.CO, math.QA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The ring of symmetric functions Λ is the graded inverse limit of symmetric polynomials in n variables, equipped with the Hall inner product (making Schur functions orthonormal) and coproduct Δ(p<sub>k</sub>) = p<sub>k</sub> ⊗ 1 + 1 ⊗ p<sub>k</sub>.

**Problem.** Λ is a positive self-adjoint graded Hopf algebra, and the Frobenius characteristic identifies it with ⊕<sub>n</sub> R(S<sub>n</sub>) so induction matches product and restriction matches coproduct.

**How the definition helps.** Passing to infinitely many variables removes all degree-n dependence, while self-duality under the Hall pairing automatically equates structure constants of product and coproduct (Littlewood–Richardson coefficients) (our own). Proving that Schur functions correspond to irreducible S<sub>n</sub>-characters and stay positive under multiplication is the deep combinatorial core.

**Wikipedia:** [Ring of symmetric functions](https://en.wikipedia.org/wiki/Ring_of_symmetric_functions). It says: “The ring of symmetric functions can be given a coproduct and a bilinear form making it into a positive selfadjoint graded Hopf algebra that is both commutative and cocommutative.”

**Sources:**

- I. G. Macdonald, Symmetric Functions and Hall Polynomials (1995)

### The Yang–Baxter equation factorizes multi-body scattering into two-body swaps

**Remember:** Imposing (Ř ⊗ 1)(1 ⊗ Ř)(Ř ⊗ 1) = (1 ⊗ Ř)(Ř ⊗ 1)(1 ⊗ Ř) guarantees commuting transfer matrices and exact integrability.

*True by definition.* Rank \#3603. MSC 16T25 (Yang-Baxter equations), 81R50, 37J70. arXiv math.QA, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An invertible operator Ř on V ⊗ V solves the (braided) Yang–Baxter equation if (Ř ⊗ 1)(1 ⊗ Ř)(Ř ⊗ 1) = (1 ⊗ Ř)(Ř ⊗ 1)(1 ⊗ Ř) on V ⊗ V ⊗ V.

**Problem.** Solutions with spectral parameters generate commuting transfer matrices in integrable lattice models and define coquasitriangular bialgebras via the FRT relations RT₁T₂ = T₂T₁R.

**How the definition helps.** The cubic identity says that the two orders of moving three strands or particles past one another agree identically, so any n-body scattering amplitude factors unambiguously into pairwise swaps (our own). In the FRT construction, imposing RT₁T₂ = T₂T₁R builds a matrix bialgebra whose comodules carry this R-matrix. Finding parametric solutions R(u) is where the hard work lives.

**Wikipedia:** [Yang–Baxter equation](https://en.wikipedia.org/wiki/Yang%E2%80%93Baxter_equation). It says: “In quantum integrable models, the Yang–Baxter equation ensures that multi-particle scattering processes can be factorized into a sequence of two-body interactions, preserving exact solvability.”

**Sources:**

- R. J. Baxter, Exactly Solved Models in Statistical Mechanics (1982)

### Reversing algebra arrows makes finite-dimensional coalgebra duality exact

**Remember:** Defining coalgebras by reversing all algebra diagram arrows makes finite-dimensional duality an exact anti-equivalence.

*True by definition.* Rank \#3724. MSC 16T15 (Coalgebras and comodules; corings), 16T05. arXiv math.QA, math.RA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A coalgebra over a field k is a vector space C with a coassociative comultiplication Δ: C → C ⊗ C and a counit ε: C → k obtained by reversing every arrow in the axioms of a unital associative algebra.

**Problem.** Every coalgebra C has a dual algebra C\*, and in finite dimensions the dual of an algebra is a coalgebra; moreover, every element of any coalgebra lies in a finite-dimensional subcoalgebra.

**How the definition helps.** Dualizing Δ: C → C ⊗ C always gives a multiplication C\* ⊗ C\* → (C ⊗ C)\* → C\*, while in finite dimensions (A ⊗ A)\* ≅ A\* ⊗ A\* reverses the direction cleanly (our own). Finiteness of each coproduct sum Δ(c) = ∑ c<sub>i</sub> ⊗ d<sub>i</sub> bounds the subspace generated by iterated coproducts, yielding the Fundamental Theorem of Coalgebras.

**Wikipedia:** [Coalgebra](https://en.wikipedia.org/wiki/Coalgebra). It says: “In finite dimensions, the duality between algebras and coalgebras is closer: the dual of a finite-dimensional (unital associative) algebra is a coalgebra, while the dual of a finite-dimensional coalgebra is a (unital associative) algebra.”

**Sources:**

- S. Dăscălescu, C. Năstăsescu, and Ş. Raianu, Hopf Algebras: An Introduction (2001)

### Writing Hopf axioms as maps makes the finite dual automatically Hopf

**Remember:** Expressing Hopf axioms as self-dual arrow diagrams makes transposing all maps turn any finite-dimensional dual H\* Hopf.

*True by definition.* Rank \#3031. MSC 16T05 (Hopf algebras and their applications). arXiv math.QA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Hopf algebra is a vector space with multiplication m, unit η, coproduct Δ, counit ε and antipode S, whose axioms are all equations between composites of these maps. They say m is associative and unital, Δ is coassociative and counital, Δ and ε are algebra maps, and m(S ⊗ id)Δ = ηε = m(id ⊗ S)Δ.

**Problem.** Let H be a finite-dimensional Hopf algebra. Its linear dual H\* is a Hopf algebra whose operations are the transposes of the operations of H.

**How the definition helps.** Transposing reverses every composite, and the list of axioms is unchanged when m, η swap roles with Δ, ε (our own). Finite dimensionality identifies the dual of H ⊗ H with H\* ⊗ H\*, so the transposes are maps of the right form.

**Wikipedia:** [Hopf algebra](https://en.wikipedia.org/wiki/Hopf_algebra). It says: “The definition of Hopf algebra is self-dual”

**Sources:** none listed.

### The Yang–Baxter equation gives braid group representations at once

**Remember:** Multiplying an R-matrix by the swap P turns R₁₂R₁₃R₂₃ = R₂₃R₁₃R₁₂ straight into the braid relation.

*True by definition.* Rank \#6475. MSC 16T25 (Yang-Baxter equations), 20F36, 17B37. arXiv math.QA, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An R-matrix on a vector space V is an invertible map R: V ⊗ V → V ⊗ V satisfying the Yang–Baxter equation R₁₂R₁₃R₂₃ = R₂₃R₁₃R₁₂ on V⊗V⊗V, where Rᵢⱼ acts on factors i and j.

**Problem.** If Ř is the braiding of an R-matrix, then sending the i-th generator of the braid group on n strands to Ř on factors i and i + 1 of V<sup>⊗n</sup> gives a representation of the braid group. For the quantum group of 𝔰𝔩₂ on V with basis e<sub>1</sub>, e<sub>2</sub>, one braiding multiplies e<sub>1</sub> ⊗ e<sub>1</sub> and e<sub>2</sub> ⊗ e<sub>2</sub> by q, sends e<sub>1</sub> ⊗ e<sub>2</sub> to (q − q<sup>−1</sup>)e<sub>1</sub> ⊗ e<sub>2</sub> + e<sub>2</sub> ⊗ e<sub>1</sub>, and sends e<sub>2</sub> ⊗ e<sub>1</sub> to e<sub>1</sub> ⊗ e<sub>2</sub>. It satisfies (Ř − q)(Ř + q<sup>−1</sup>) = 0, so it gives a representation of the Hecke algebra of the symmetric group, and at q = 1 it is the symmetric group permuting the factors.

**How the definition helps.** The braid group has generators σ<sub>1</sub>, …, σ<sub>n−1</sub> with two kinds of relations. The relation σ<sub>i</sub>σ<sub>i+1</sub>σ<sub>i</sub> = σ<sub>i+1</sub>σ<sub>i</sub>σ<sub>i+1</sub> is the Yang–Baxter equation for Ř, and σ<sub>i</sub>σ<sub>j</sub> = σ<sub>j</sub>σ<sub>i</sub> for i and j far apart holds because the two maps act on different factors (our own). The quadratic equation is a check on a 4 × 4 matrix (our own). The work is Artin's theorem that these relations present the braid group (our own).

**Wikipedia:** [Yang–Baxter equation](https://en.wikipedia.org/wiki/Yang%E2%80%93Baxter_equation). It says: “a representation of the braid group, B<sub>n</sub>, can be constructed on V<sup>⊗n</sup>”

**Sources:**

- [M. Jimbo, A q-analogue of U(𝔤𝔩(N+1)), Hecke algebra, and the Yang–Baxter equation, Lett. Math. Phys. 11 (1986)](https://doi.org/10.1007/BF00400222)

### Connected graded bialgebras get antipodes by geometric series

**Remember:** Writing id = u − π in a connected graded bialgebra lets the locally finite geometric series ∑ π⋆ⁿ build the antipode.

*True by definition.* Rank \#9189. MSC 16T05 (Hopf algebras and their applications), 57T05. arXiv math.QA, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An antipode of a bialgebra is a two-sided inverse of the identity map under convolution f ⋆ g = m ∘ (f ⊗ g) ∘ Δ. The unit of convolution is u, the counit followed by the algebra unit.

**Problem.** Let H be a bialgebra over a field, graded by the nonnegative integers, whose degree-zero part is the field. Then H has an antipode, so H is a Hopf algebra.

**How the definition helps.** Write id = u − π. Then S = u + π + π ⋆ π + ⋯ is a convolution inverse of id whenever the sum is finite in each degree (our own). In degree n, each term of a k-fold coproduct with k &gt; n has a degree-zero factor, which π kills. So the sum is finite in each degree and gives the antipode.

**nLab:** [Hopf algebra](https://ncatlab.org/nlab/show/Hopf+algebra). It says: “it is common to define Hopf algebras without mentioning the antipode, since in many topological cases of interest it exists automatically.”

**Sources:** none listed.

### Defining the antipode as a convolution inverse makes it unique

**Remember:** An antipode inverts id in the convolution monoid Hom(H, H), forcing uniqueness like any group inverse.

*True by definition.* Rank \#10856. MSC 16T05 (Hopf algebras and their applications). arXiv math.QA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For linear endomorphisms of a bialgebra with product m and coproduct Δ, define f ⋆ g = m ∘ (f ⊗ g) ∘ Δ. The convolution unit u is the counit followed by the algebra unit. An antipode S satisfies S ⋆ id = id ⋆ S = u.

**Problem.** A bialgebra has at most one antipode.

**How the definition helps.** The antipode is an inverse in the convolution monoid, so it is unique. For two antipodes S and T, associativity gives S = S ⋆ (id ⋆ T) = (S ⋆ id) ⋆ T = T (our own).

**nLab:** [Hopf algebra](https://ncatlab.org/nlab/show/Hopf+algebra). It says: “If an antipode exists then it is unique, just the way that if inverses exist in a monoid then they are unique.”

**Sources:** none listed.

### Comodules dualize module actions to make every corepresentation locally finite

**Remember:** Dualizing module actions to coactions ρ: M → M ⊗ C forces every element of a comodule into a finite-dimensional subcomodule.

*True by definition.* Rank \#11399. MSC 16T15 (Coalgebras and comodules; corings), 16T05. arXiv math.QA, math.RA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A right comodule over a coalgebra C is a vector space M with a linear coaction ρ: M → M ⊗ C satisfying (ρ ⊗ id) ∘ ρ = (id ⊗ Δ) ∘ ρ and (id ⊗ ε) ∘ ρ = id.

**Problem.** Every right C-comodule is the union of its finite-dimensional subcomodules, and right C-comodules are equivalent to rational left modules over the dual algebra C\*.

**How the definition helps.** Because ρ(m) = ∑ m<sub>i</sub> ⊗ c<sub>i</sub> is a finite tensor sum, the finite span of the coefficients m<sub>i</sub> already contains a subcomodule holding m (our own). Pairing the C factor with f ∈ C\* turns ρ into a left C\*-action immediately. Characterizing which C\*-modules arise this way (rational modules) transfers coalgebra questions to algebra.

**Wikipedia:** [Comodule](https://en.wikipedia.org/wiki/Comodule). It says: “The definition of a comodule over a coalgebra is formed by dualizing the definition of a module over an associative algebra.”

**Sources:**

- M. E. Sweedler, Hopf Algebras (1969)

### Shuffle algebras dualize free Lie enveloping algebras via Lyndon words

**Remember:** Riffle-shuffle word products give the graded dual of T(V), isomorphic to polynomials in Lyndon words.

*True by definition.* Rank \#10437. MSC 16T30 (Connections of Hopf algebras with combinatorics), 16T05, 17B01. arXiv math.QA, math.CO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The shuffle algebra Sh(A) on an alphabet A has words as a basis, with the shuffle product u ⧢ v summing all order-preserving interlacings of u and v, and deconcatenation as coproduct.

**Problem.** Over a field of characteristic zero, the shuffle algebra is the graded dual Hopf algebra of the tensor algebra T(kA) = U(Lie(A)), and is isomorphic to the polynomial algebra on Lyndon words (Radford's theorem).

**How the definition helps.** Dualizing the diagonal coproduct Δ(a) = a ⊗ 1 + 1 ⊗ a on T(kA) automatically sums over all partitions of a word into two subsequences, which is literally the shuffle product (our own). Iterated integrals obey the shuffle identity by Fubini's theorem. Proving algebraic independence of Lyndon words uses triangularity in lexicographic order.

**Wikipedia:** [Shuffle algebra](https://en.wikipedia.org/wiki/Shuffle_algebra). It says: “The shuffle algebra on a finite set is the graded dual of the universal enveloping algebra of the free Lie algebra on the set. Over the rational numbers, the shuffle algebra is isomorphic to the polynomial algebra in the Lyndon words.”

**Sources:**

- C. Reutenauer, Free Lie Algebras (1993)

### Hopf ideals let all Hopf algebra operations descend to quotients

**Remember:** Requiring an ideal to satisfy ε(I) = 0, S(I) ⊆ I, and Δ(I) ⊆ I⊗H + H⊗I makes every Hopf operation descend to H/I.

*Rules out counterexamples.* Rank \#10225. MSC 16T05 (Hopf algebras and their applications). arXiv math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Hopf ideal of a Hopf algebra H, with counit ε, antipode S and coproduct Δ, is a two-sided ideal I that these maps respect. That is, ε(I) = 0, S(I) ⊆ I, and Δ(I) ⊆ I ⊗ H + H ⊗ I.

**Problem.** Quotienting a Hopf algebra by a Hopf ideal gives a Hopf algebra with the induced operations.

**How the definition helps.** Each condition lets one operation descend to H/I, and the Hopf identities descend with them (our own explanation). Without the counit condition this fails: in the rational group algebra of an infinite cyclic group, the ideal generated by g − 2 is not killed by ε, since ε(g) = 1 (our own counterexample).

**nLab:** [quotient bialgebra](https://ncatlab.org/nlab/show/quotient+bialgebra). It says: “A Hopf ideal is a bialgebra ideal which is invariant under the antipode map.”

**Sources:** none listed.

### The Drinfeld double is built so its modules form the Drinfeld center

**Remember:** Combining H and H\* into D(H) makes D(H)-modules exactly H-modules with a compatible half-braiding.

*True by definition.* Rank \#6105. MSC 16T05 (Hopf algebras and their applications), 18M15. arXiv math.QA, math.RT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let H be a finite-dimensional Hopf algebra. Its Drinfeld double D(H) is H\* ⊗ H with a product in which H and H\* act on each other. A D(H)-module is an H-module with a compatible H-coaction, called a Yetter–Drinfeld module.

**Problem.** The braided category of D(H)-modules is equivalent to the Drinfeld centre of the category of H-modules. Its objects are H-modules V with a half-braiding, a natural isomorphism V ⊗ X → X ⊗ V for all X that respects tensor products.

**How the definition helps.** A half-braiding on V is fixed by its value on X = H (our own). That value is an H-coaction on V. The product rule of D(H) is exactly the condition that this coaction is compatible with the action. The element R = Σᵢ eᵢ ⊗ eⁱ from dual bases gives the braiding, and the work moves into checking that D(H) is a Hopf algebra.

**nLab:** [Drinfeld center](https://ncatlab.org/nlab/show/Drinfeld+center). It says: “Under Tannaka duality, forming the Drinfeld center of a category of modules of some Hopf algebra corresponds to forming the category of modules over the corresponding Drinfeld double algebra”

**Sources:**

- [C. Kassel, Quantum Groups, Graduate Texts in Mathematics 155, Springer (1995), Chapter XIII](https://doi.org/10.1007/978-1-4612-0783-2)

### Building the finite dual from finite quotients makes it a coalgebra

**Remember:** Restricting A\* to functionals killing finite-codimension ideals lets multiplication transpose to Δ.

*True by definition.* Rank \#10876. MSC 16T15 (Coalgebras and comodules; corings), 16T05. arXiv math.QA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The finite dual A° of an algebra A over a field is the union of the duals (A/I)\* over all two-sided ideals I of finite codimension. These are the functionals that vanish on some such ideal.

**Problem.** For an associative unital algebra A over a field, the finite dual A° is a coalgebra. Its comultiplication and counit are the transposes of the multiplication and the unit.

**How the definition helps.** Each finite-dimensional quotient A/I has a coalgebra dual, with the transposed product and unit, so A° is a union of coalgebras (our own). Two such ideals meet in a third, whose quotient dual contains both, so the union is directed and the operations agree.

**nLab:** [dual bialgebra](https://ncatlab.org/nlab/show/dual+bialgebra). It says: “This subspace is consequently a coalgebra”

**Sources:** none listed.

### Hopf–Galois extensions generalize affine group-scheme torsors

**Remember:** Requiring E ⊗<sub>U</sub> E ≅ E ⊗ H dualizes the shear map G × X → X ×<sub>Y</sub> X of an affine G-torsor.

*True by definition.* Rank \#8937. MSC 16T05 (Hopf algebras and their applications), 58B32, 14L30. arXiv math.QA, math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let a Hopf algebra H coact on an algebra E by an algebra map ρ: E → E ⊗ H. Let U be the subalgebra of coinvariants, the elements x with ρ(x) = x ⊗ 1. The extension U ⊂ E is H-Galois when the map E ⊗ᵤ E → E ⊗ H, x ⊗ y ↦ (x ⊗ 1)ρ(y), is bijective.

**Problem.** Let the affine group scheme G = Spec H act on X = Spec E with affine quotient Y = Spec U. Then X → Y is a G-torsor exactly when U ⊂ E is H-Galois and E is faithfully flat over U.

**How the definition helps.** On coordinate rings, the torsor map X × G → X ×<sub>Y</sub> X, (x, g) ↦ (x, xg), is exactly the Galois map (our own). So one is an isomorphism exactly when the other is. Faithful flatness, which means that tensoring with E preserves and detects exact sequences, supplies the covering condition in the torsor definition.

**nLab:** [Hopf-Galois extension](https://ncatlab.org/nlab/show/Hopf-Galois+extension). It says: “the algebra E of regular functions over the total scheme X of an affine G-torsor X→Y, whose base Y also happens to be affine, is a commutative H-Hopf–Galois extension of the algebra of regular functions U on the base”

**Paper or page:** [Some interactions between Hopf Galois extensions and noncommutative rings](https://arxiv.org/abs/2103.12860). It says: “is bijective if and only if α: X×G → X×<sub>X/G</sub> X is bijective, and this holds if and only if the G-action is free.”

**Sources:**

- [H.-J. Schneider, Principal homogeneous spaces for arbitrary Hopf algebras, Israel Journal of Mathematics 72 (1990) 167–195](https://doi.org/10.1007/BF02764619)

### Right Ore domains embed cleanly into a unique skew field of fractions

**Remember:** Requiring aR ∩ bR ≠ 0 for nonzero a, b gives common right multiples, embedding any right Ore domain into a division ring.

*Rules out counterexamples.* Rank \#6169. MSC 16U20 (Ore rings, multiplicative sets, Ore localization), 16S85. arXiv math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A domain R is a right Ore domain if its nonzero elements satisfy the right Ore condition: for all nonzero a, b ∈ R, the right ideals aR and bR have nonzero intersection (aR ∩ bR ≠ 0).

**Problem.** A domain R embeds into a division ring D whose elements are all right fractions ab⁻¹ if and only if R is a right Ore domain (Ore's theorem), which holds for every right Noetherian domain.

**How the definition helps.** Common right multiples let one add and multiply fractions ab⁻¹ by bringing two denominators to a shared right multiple and swapping b⁻¹c = c'b'⁻¹ (our own). In a right Noetherian domain, the sum ∑ aⁿbR cannot be direct, producing a nontrivial common right multiple automatically. Free algebras k⟨x, y⟩ fail Ore since xR ∩ yR = 0, blocking single-fraction embeddings.

**Wikipedia:** [Ore condition](https://en.wikipedia.org/wiki/Ore_condition). It says: “The right Ore condition for a multiplicatively closed subset S of a ring R is that for r ∈ R and s ∈ S, the intersection rS ∩ sR ≠ ∅. A (non-commutative) domain for which the set of non-zero elements satisfies the right Ore condition is called a right Ore domain.”

**Sources:**

- Ø. Ore, Linear equations in non-commutative fields, Ann. Math. 32 (1931)

### Polynomial identity rings generalize commutativity via universal noncommutative laws

**Remember:** Relaxing xy − yx = 0 to any monic noncommutative polynomial identity P(x<sub>1</sub>, …, x<sub>N</sub>) = 0 brings Kaplansky's structure theorem.

*Makes the theorem clean to state or prove.* Rank \#11838. MSC 16U80 (Generalizations of commutativity (associative rings and algebras)), 16R10. arXiv math.RA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A ring R is a polynomial identity (PI) ring if there exists a nonzero monic polynomial P ∈ ℤ⟨X<sub>1</sub>, …, X<sub>N</sub>⟩ in noncommuting variables such that P(r<sub>1</sub>, …, r<sub>N</sub>) = 0 for all r<sub>1</sub>, …, r<sub>N</sub> ∈ R.

**Problem.** Every primitive PI ring is a finite-dimensional central simple algebra over its center (Kaplansky's theorem), and matrix rings M<sub>n</sub>(A) over commutative rings satisfy the standard identity S<sub>2n</sub> = 0 (Amitsur–Levitzki).

**How the definition helps.** Requiring P to be monic excludes trivial characteristic-p identities like pX = 0 and lets multilinearization pass identities to quotients and subrings (our own). Once a primitive ring satisfies a multilinear identity of degree d, Jacobson density bounds its matrix size by ⌊d/2⌋. Constructing central polynomials (Formanek, Razmyslov) upgrades this to prime PI rings.

**Wikipedia:** [Polynomial identity ring](https://en.wikipedia.org/wiki/Polynomial_identity_ring). It says: “Every commutative ring is a PI-ring, satisfying the polynomial identity XY − YX = 0. Therefore, PI-rings are usually taken as close generalizations of commutative rings.”

**Sources:**

- L. H. Rowen, Polynomial Identities in Ring Theory (1980)

### Bass's stable range reduces unimodular rows and gives projective cancellation

**Remember:** Reducing unimodular rows via v<sub>i</sub> − v<sub>0</sub> t<sub>i</sub> stabilizes K<sub>1</sub>(R) and cancels projective module summands.

*Makes the theorem clean to state or prove.* Rank \#10708. MSC 16U60 (Units, groups of units (associative rings and algebras)), 19B10. arXiv math.RA, math.KT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A ring R has (left) stable range at most n if whenever v<sub>0</sub>, v<sub>1</sub>, …, v<sub>n</sub> generate R as a left ideal, there exist t<sub>1</sub>, …, t<sub>n</sub> ∈ R such that v<sub>1</sub> − v<sub>0</sub> t<sub>1</sub>, …, v<sub>n</sub> − v<sub>0</sub> t<sub>n</sub> still generate R.

**Problem.** If R has stable range at most n, then GL<sub>m</sub>(R) stabilizes onto K<sub>1</sub>(R) for m ≥ n + 1 and projective modules of rank ≥ n cancel from direct sums (Bass's cancellation theorem); commutative Noetherian rings of Krull dimension d have stable range ≤ d + 1.

**How the definition helps.** The stable-range move is literally an elementary matrix operation that clears the first entry of a unimodular column without breaking unimodularity, reducing matrix rank inductively (our own). For n = 1, every surjection onto a projective module lifts to a unit, giving full cancellation of finitely generated projectives. Proving Bass's dimension bound d + 1 uses prime avoidance.

**Wikipedia:** [Stable range condition](https://en.wikipedia.org/wiki/Stable_range_condition). It says: “the stable range of a ring R is the smallest integer n such that whenever v0,v1,...,vn in R generate the unit ideal (they form a unimodular row), there exist some t1,...,tnin R such that the elements vi−v0ti for 1≤i≤n also generate the unit ideal.”

**Sources:**

- H. Bass, K-theory and stable algebra, Publ. Math. IHÉS 22 (1964)

### Quasiregularity characterizes the Jacobson radical even without a unity element

**Remember:** Replacing ab = 1 by circle inversion a + b − ab = 0 defines the Jacobson radical as the unique largest quasiregular ideal.

*Makes the theorem clean to state or prove.* Rank \#11089. MSC 16U60 (Units, groups of units (associative rings and algebras)), 16N20. arXiv math.RA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** An element r of a ring (possibly without 1) is right quasiregular if there exists s with r + s − rs = 0 (equivalent to 1 − r having a right inverse when 1 exists).

**Problem.** The Jacobson radical J(R) is the unique largest right ideal consisting entirely of right quasiregular elements; in particular, J(R) contains every nil ideal and no nonzero idempotent.

**How the definition helps.** Because (1 − r)(1 − s) = 1 − (r + s − rs), circle composition shifts invertibility from 1 to 0 without ever mentioning 1 (our own). A nonzero idempotent e cannot satisfy e + s − es = 0 because multiplying on the left by e gives e = 0, immediately excluding idempotents from J(R). Proving that the maximal right quasiregular ideal is two-sided and equals the intersection of primitive ideals connects elements to simple modules.

**Wikipedia:** [Quasiregular element](https://en.wikipedia.org/wiki/Quasiregular_element). It says: “the Jacobson radical of a ring can be characterized as the unique right ideal of the ring, maximal with respect to the property that every element is right quasiregular.”

**Sources:**

- N. Jacobson, Structure of Rings (1956)

### The Drazin inverse splits finite-index elements into invertible and nilpotent parts

**Remember:** Requiring a<sup>k+1</sup>b = a<sup>k</sup>, bab = b, and ab = ba uniquely inverts the invertible block and kills the nilpotent part.

*True by definition.* Rank \#10033. MSC 16U90 (Generalized inverses (associative rings and algebras)), 15A09. arXiv math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An element a in an associative ring has Drazin inverse a<sup>D</sup> of index k ≥ 0 if a<sup>k+1</sup> a<sup>D</sup> = a<sup>k</sup>, a<sup>D</sup> a a<sup>D</sup> = a<sup>D</sup>, and a a<sup>D</sup> = a<sup>D</sup> a; when k ≤ 1, a<sup>D</sup> is the group inverse a<sup>\#</sup>.

**Problem.** When a Drazin inverse exists, it is unique, commutes with everything commuting with a, and splits a = a<sub>1</sub> + a<sub>2</sub> into a group-invertible part a<sub>1</sub> = a²a<sup>D</sup> and a nilpotent part a<sub>2</sub> = a(1 − aa<sup>D</sup>).

**How the definition helps.** Commutation aa<sup>D</sup> = a<sup>Da</sup> makes e = aa<sup>D</sup> a commuting idempotent separating the ring into a corner where a is invertible with inverse a<sup>D</sup> and a complementary corner where a<sup>k</sup>(1 − e) = 0 is nilpotent (our own). Uniqueness follows because any second Drazin inverse commutes with a and collapses onto the same idempotent. Over square matrices, existence follows from the Fitting decomposition.

**Wikipedia:** [Drazin inverse](https://en.wikipedia.org/wiki/Drazin_inverse). It says: “The Drazin inverse of A is the unique matrix AD that satisfies Ak+1AD=Ak,ADAAD=AD,AAD=ADA. ... If A is a block diagonal matrix A=\[B00N\] where B is invertible with inverse B−1 and N is a nilpotent matrix, then AD=\[B−1000\]”

**Sources:**

- M. P. Drazin, Pseudo-inverses in associative rings and semigroups, Amer. Math. Monthly 65 (1958)

### Clean rings unify local and Boolean rings via unit-plus-idempotent sums

**Remember:** Writing every element as unit plus idempotent passes to M<sub>n</sub>(R) and detects local rings by trivial idempotents.

*Makes the theorem clean to state or prove.* Rank \#13023. MSC 16U40 (Idempotent elements (associative rings and algebras)), 16U60. arXiv math.RA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A ring R is clean if every element r ∈ R can be written as r = u + e for a unit u ∈ R× and an idempotent e² = e in R.

**Problem.** A ring is local if and only if it is clean with no idempotents other than 0 and 1; every clean ring is an exchange ring, and matrix rings over clean rings remain clean.

**How the definition helps.** With only trivial idempotents 0 and 1, every non-unit r in a clean ring must have r = u + 1 so 1 − r = −u is a unit, characterizing local rings in one line (our own). In general, clean decompositions provide exchange idempotents automatically, giving cancellation properties. Nicholson and Han proved closure under matrix rings using row-column reduction.

**Wikipedia:** [Clean ring](https://en.wikipedia.org/wiki/Clean_ring). It says: “a clean ring is a ring in which every element can be written as the sum of a unit and an idempotent. A ring is a local ring if and only if it is clean and has no idempotents other than 0 and 1.”

**Sources:**

- W. K. Nicholson, Lifting idempotents and exchange rings, Trans. AMS 229 (1977)

### Every algebra automorphism of a central simple algebra is inner (Skolem–Noether)

**Remember:** Viewing two embeddings B → A as module structures over the simple ring B ⊗ Aᵒᵖ forces them to be conjugate by a unit.

*Makes the theorem clean to state or prove.* Rank \#3372. MSC 16W20 (Automorphisms and endomorphisms), 16K20. arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A central simple algebra A over a field k is a finite-dimensional simple associative k-algebra whose center equals k.

**Problem.** Every k-algebra isomorphism between two simple subalgebras of a finite-dimensional central simple k-algebra A extends to an inner automorphism of A; in particular, every k-algebra automorphism of A is inner.

**How the definition helps.** Because A is central simple, B ⊗<sub>k</sub> Aᵒᵖ is simple Artinian, so all its modules of equal k-dimension are isomorphic (our own). Twisting the B-action on A by an embedding gives an isomorphic (B ⊗<sub>k</sub> Aᵒᵖ)-module, and an Aᵒᵖ-linear isomorphism A → A is right multiplication by a unit u ∈ A×, conjugating one embedding to the other. The work rests on simplicity of B ⊗<sub>k</sub> Aᵒᵖ.

**Wikipedia:** [Skolem–Noether theorem](https://en.wikipedia.org/wiki/Skolem%E2%80%93Noether_theorem). It says: “the Skolem–Noether theorem characterizes the automorphisms of simple rings. It is a fundamental result in the theory of central simple algebras.”

**Sources:**

- I. N. Herstein, Noncommutative Rings (1968)

### Clifford superalgebras turn orthogonal direct sums into graded tensor products

**Remember:** Quotienting T(V) by v² = Q(v) gives a superalgebra with Cl(V ⊕ W) ≅ Cl(V) ⊗̂ Cl(W) and Bott periodicity.

*True by definition.* Rank \#186. MSC 16W55 (\`\`Super'' (or \`\`skew'') structure), 15A66, 16S10. arXiv math.RA, math.DG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The Clifford algebra Cl(V, Q) of a quadratic space (V, Q) is the universal associative algebra with a linear map V → Cl(V, Q) satisfying v² = Q(v)·1; since the relation is even, Cl(V, Q) inherits a ℤ/2-grading.

**Problem.** For orthogonal direct sums, Cl(V ⊕ W) is isomorphic to the graded tensor product Cl(V) ⊗̂ Cl(W), classifying all real and complex Clifford algebras with period 8 and 2 respectively.

**How the definition helps.** In the graded tensor product, odd vectors v ⊗ 1 and 1 ⊗ w anticommute automatically, so (v ⊗ 1 + 1 ⊗ w)² = Q(v) + Q(w) satisfies the universal property of Cl(V ⊕ W) in one line (our own). Computing Cl(ℝ) and Cl(ℝ<sup>0,1</sup>) then builds every Cl(p, q) inductively. Passing to the Pin and Spin unit subgroups yields double covers of orthogonal groups.

**Wikipedia:** [Clifford algebra](https://en.wikipedia.org/wiki/Clifford_algebra). It says: “a Clifford algebra is an algebra generated by a vector space with a quadratic form, and is a unital associative algebra with the additional structure of a distinguished subspace.”

**Sources:**

- H. B. Lawson and M.-L. Michelsohn, Spin Geometry (1989)

### I-adic completion constructs formal neighborhoods where Cauchy series converge

**Remember:** Taking the inverse limit R̂ = lim← R/Iⁿ adjoins all I-adic limits, turning formal power series into convergent sums.

*True by definition.* Rank \#2133. MSC 16W60 (Valuations, completions, formal power series and related constructions (associative rings and algebras)), 13J10. arXiv math.AC, math.RA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The I-adic completion of a ring R at a two-sided ideal I is the inverse limit R̂ = lim← R/Iⁿ of compatible sequences (r<sub>n</sub> + Iⁿ) with r<sub>n+1</sub> ≡ r<sub>n</sub> (mod Iⁿ).

**Problem.** R̂ is a complete topological ring in which every series ∑ a<sub>n</sub> with a<sub>n</sub> ∈ Iⁿ converges; over a Noetherian ring, completion is an exact flat functor on finitely generated modules.

**How the definition helps.** Defining elements directly as compatible residue towers modulo every Iⁿ makes every Cauchy sequence converge to the tower of its stabilizing residues by construction (our own). In particular, 1 − x is invertible in R̂ for every x ∈ Î via ∑ xⁿ. Proving exactness of completion on finitely generated modules over a Noetherian ring is the payoff of the Artin–Rees lemma.

**Wikipedia:** [Completion of a ring](https://en.wikipedia.org/wiki/Completion_of_a_ring). It says: “In algebraic geometry, a completion of a ring of functions R on a space X concentrates on a formal neighborhood of a point of X: heuristically, this is a neighborhood so small that all Taylor series centered at the point are convergent.”

**Sources:**

- M. F. Atiyah and I. G. Macdonald, Introduction to Commutative Algebra (1969)

### Kähler differentials represent every derivation into a module as a linear map

**Remember:** Defining Ω¹<sub>A/k</sub> by a universal derivation d: A → Ω¹ turns Der<sub>k</sub>(A, M) into Hom<sub>A</sub>(Ω¹<sub>A/k</sub>, M) functorially.

*True by definition.* Rank \#1504. MSC 16W25 (Derivations, actions of Lie algebras), 13N05. arXiv math.AC, math.RA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a commutative k-algebra A, the module of Kähler differentials Ω¹<sub>A/k</sub> is an A-module with a k-derivation d: A → Ω¹<sub>A/k</sub> such that every k-derivation D: A → M factors uniquely as f ∘ d for an A-linear map f: Ω¹<sub>A/k</sub> → M.

**Problem.** Kähler differentials satisfy the first and second fundamental exact sequences under base change and quotients, detect smoothness via local freeness, and build algebraic de Rham cohomology.

**How the definition helps.** Because Hom<sub>A</sub>(Ω¹<sub>A/k</sub>, −) represents Der<sub>k</sub>(A, −), exact sequences of derivation spaces translate directly by Yoneda's lemma into exact sequences for Ω¹<sub>A/k</sub> (our own). Explicitly, Ω¹<sub>A/k</sub> ≅ I/I² where I = ker(A ⊗<sub>k</sub> A → A) (and I itself represents noncommutative bimodule derivations). Relating freeness of Ω¹ to Jacobian rank proves the smoothness criterion.

**Wikipedia:** [Kähler differential](https://en.wikipedia.org/wiki/K%C3%A4hler_differential). It says: “Kähler differentials provide an adaptation of differential forms to arbitrary commutative rings or schemes. ... Algebraic de Rham cohomology is defined by both Kähler differentials and hypercohomology.”

**Sources:**

- D. Eisenbud, Commutative Algebra with a View Toward Algebraic Geometry (1995)

### The Artin–Rees lemma equates subspace and I-adic topologies over Noetherian rings

**Remember:** Proving IⁿM ∩ N = I<sup>n−k</sup>(I<sup>k</sup> M ∩ N) matches subspace and I-adic topologies, making completion exact.

*Makes the theorem clean to state or prove.* Rank \#1659. MSC 16W70 (Filtered associative rings; filtrational and graded techniques), 13E05, 16P40. arXiv math.AC, math.RA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An ideal I in a ring R has the Artin–Rees property if for every finitely generated module M and submodule N ⊆ M, there exists k ≥ 0 such that IⁿM ∩ N = I<sup>n−k</sup>(I<sup>k</sup> M ∩ N) for all n ≥ k.

**Problem.** Every ideal in a commutative Noetherian ring (and every polycentral ideal in a noncommutative Noetherian ring) satisfies the Artin–Rees lemma, forcing I-adic completion to be exact and yielding Krull's intersection theorem.

**How the definition helps.** The formula states that the subspace filtration {IⁿM ∩ N} lags behind the intrinsic filtration {IⁿN} by at most a fixed shift k, so the two topologies coincide (our own). Passing to the Rees module ⨁ (IⁿM ∩ N)tⁿ inside the Noetherian Rees module ⨁ IⁿMtⁿ proves the bound k in one stroke from finite generation of the graded submodule.

**Wikipedia:** [Artin–Rees lemma](https://en.wikipedia.org/wiki/Artin%E2%80%93Rees_lemma). It says: “a submodule N of a module M over some ring A with specified ideal I holds a priori two topologies: one induced by the topology on M, and the other when considered with the I-adic topology over A. Then Artin-Rees dictates that these topologies actually coincide, at least when A is Noetherian and M finitely-generated.”

**Sources:**

- M. F. Atiyah and I. G. Macdonald, Introduction to Commutative Algebra (1969)

### Associated graded rings lift domain and Noetherianity to filtered rings

**Remember:** Passing from F₀ ⊆ F₁ ⊆ ⋯ to gr(A) = ⊕ Fₙ/Fₙ₋₁ lifts being a domain or Noetherian back to A.

*Makes the theorem clean to state or prove.* Rank \#5787. MSC 16W70 (Filtered associative rings; filtrational and graded techniques), 16P40, 13A30. arXiv math.RA, math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A filtered algebra has subspaces F₀ ⊆ F₁ ⊆ ⋯ exhausting A with FₘFₙ ⊆ Fₘ₊ₙ; its associated graded algebra is gr(A) = ⊕ₙ Fₙ/Fₙ₋₁ with multiplication induced on leading symbols.

**Problem.** If gr(A) is a domain (respectively, left Noetherian), then the filtered algebra A itself is a domain (respectively, left Noetherian), proving these properties at once for Weyl and enveloping algebras.

**How the definition helps.** Nonzero elements of A have nonzero leading symbols in gr(A), so if gr(A) has no zero divisors then products in A keep nonzero leading symbols (our own). Likewise, finite generators of gr(I) lift to finite generators of any ideal I by induction on filtration degree (our own).

**Wikipedia:** [Filtered algebra](https://en.wikipedia.org/wiki/Filtered_algebra), [Associated graded ring](https://en.wikipedia.org/wiki/Associated_graded_ring). It says: “A filtered algebra over the field k is an algebra (A, ·) over k that has an increasing sequence {0} ⊆ F₀ ⊆ F₁ ⊆ ⋯ ⊆ Fᵢ ⊆ ⋯ ⊆ A of subspaces of A such that A = ⋃<sub>i∈ℕ</sub> Fᵢ and that is compatible with the multiplication in the following sense: ∀ m, n ∈ ℕ, Fₘ · Fₙ ⊆ Fₙ₊ₘ.”

**Sources:**

- J. C. McConnell &amp; J. C. Robson, Noncommutative Noetherian Rings (1987)
- C. Năstăsescu &amp; F. Van Oystaeyen, Graded Ring Theory (1982)

### Hilbert series turn graded exact sequences into rational dimension identities

**Remember:** Encoding dim(M<sub>n</sub>) in ∑ dim(M<sub>n</sub>) tⁿ makes short exact sequences additive and reads Krull dimension from the pole at t = 1.

*Makes the theorem clean to state or prove.* Rank \#2667. MSC 16W50 (Graded rings and modules (associative rings and algebras)), 13D40. arXiv math.RA, math.AC. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Hilbert series of a locally finite ℕ-graded vector space or module M = ⨁ M<sub>n</sub> is the formal power series H<sub>M</sub>(t) = ∑<sub>n≥0</sub> dim<sub>k</sub>(M<sub>n</sub>) tⁿ.

**Problem.** For every finitely generated graded module over a standard polynomial ring, H<sub>M</sub>(t) is a rational function P(t)/(1 − t)ᵈ whose pole order d is the Krull dimension and P(1) is the degree (Hilbert–Serre theorem).

**How the definition helps.** Additivity of dimension on every degree makes H<sub>M</sub>(t) additive on short exact sequences, and multiplying by a non-zero-divisor of degree 1 simply multiplies H<sub>M</sub>(t) by (1 − t) (our own). Induction on the number of variables immediately yields the rational form P(t)/(1 − t)ᵈ. Over noncommutative algebras, the pole order generalizes to Gelfand–Kirillov dimension.

**Wikipedia:** [Hilbert series and Hilbert polynomial](https://en.wikipedia.org/wiki/Hilbert_series_and_Hilbert_polynomial). It says: “The Hilbert polynomial and Hilbert series are important in computational algebraic geometry, as they are the easiest known way for computing the dimension and the degree of an algebraic variety defined by explicit polynomial equation”

**Sources:**

- M. F. Atiyah and I. G. Macdonald, Introduction to Commutative Algebra (1969)

### Reynolds operators split invariant subrings as direct summands

**Remember:** Averaging (1/\|G\|) ∑ g·x projects R onto R<sup>G</sup> as an R<sup>G-summand</sup>, splitting ideals and proving finite generation.

*True by definition.* Rank \#6433. MSC 16W22 (Actions of groups and semigroups; invariant theory (associative rings and algebras)), 13A50. arXiv math.RA, math.AC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a group G acting by automorphisms on a ring R, a Reynolds operator is a G-invariant R<sup>G-module</sup> projection ρ: R → R<sup>G</sup> (for finite G with \|G\| invertible, ρ(x) = (1/\|G\|) ∑<sub>g∈G</sub> g·x).

**Problem.** When a Reynolds operator exists, IR ∩ R<sup>G</sup> = I for every ideal I of R<sup>G</sup>, so Noetherianity and finite generation of polynomial invariants pass directly from R to R<sup>G</sup> (Hilbert–Noether).

**How the definition helps.** If x = ∑ a<sub>i</sub> r<sub>i</sub> ∈ IR ∩ R<sup>G</sup> with a<sub>i</sub> ∈ I ⊆ R<sup>G</sup>, applying ρ gives x = ρ(x) = ∑ a<sub>i</sub> ρ(r<sub>i</sub>) ∈ I in one line (our own). Thus every ascending chain of ideals in R<sup>G</sup> extends strictly to R, preserving Noetherianity and yielding Hilbert's finite-generation proof for linearly reductive groups. When \|G\| is not invertible (modular invariant theory), Reynolds operators fail and Nagata counterexamples appear.

**Wikipedia:** [Reynolds operator](https://en.wikipedia.org/wiki/Reynolds_operator). It says: “a Reynolds operator is a mathematical operator given by averaging something over a group action, satisfying a set of properties called Reynolds rules.”

**Sources:**

- S. Montgomery, Fixed Rings of Finite Automorphism Groups of Associative Rings (1980)

### Rees algebras turn filtered rings into graded rings unifying R and gr(R)

**Remember:** Packing a filtration into R̃ = ⨁ F<sub>n</sub> tⁿ gives a graded ring whose quotient by (t) is gr(R) and by (t − 1) is R.

*True by definition.* Rank \#5177. MSC 16W70 (Filtered associative rings; filtrational and graded techniques), 13A30. arXiv math.RA, math.AC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Rees algebra of an ideal I (or filtration F<sub>n</sub>) in a ring R is the graded subring R\[It\] = ⨁<sub>n≥0</sub> Iⁿ tⁿ of R\[t\]; the extended Rees algebra is R\[It, t⁻¹\] = ⨁<sub>n∈ℤ</sub> Iⁿ tⁿ.

**Problem.** Setting t = 0 in the extended Rees algebra recovers the associated graded ring gr<sub>I</sub>(R) while setting t = 1 recovers R, turning filtered ring problems into graded algebra (and geometric blowups).

**How the definition helps.** Introducing the central bookkeeping variable t puts both R and gr<sub>I</sub>(R) as fibers of a single one-parameter graded family R̃ over k\[t\] (our own). Because R̃ is finitely generated over R when I is finitely generated, Hilbert's basis theorem makes R̃ Noetherian, which gives a three-line proof of the Artin–Rees lemma.

**Wikipedia:** [Rees algebra](https://en.wikipedia.org/wiki/Rees_algebra). It says: “the Rees algebra or Rees ring of an ideal I in a commutative ring R is defined to be R\[It\]=⨁n=0∞Intn⊆R\[t\].”

**Sources:**

- J. C. McConnell and J. C. Robson, Noncommutative Noetherian Rings (2001)

### Molien's formula averages det(1 − tg)⁻¹ to count ring invariants in every degree

**Remember:** Taking traces of the Reynolds projection turns invariant Hilbert series into (1/\|G\|) ∑ det(1 − tg)⁻¹.

*Makes the theorem clean to state or prove.* Rank \#9223. MSC 16W22 (Actions of groups and semigroups; invariant theory (associative rings and algebras)), 13A50. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a finite group G acting linearly on a finite-dimensional complex vector space V, the Molien series is the Hilbert series ∑ dim(Symⁿ(V\*)<sup>G</sup>) tⁿ of the invariant ring ℂ\[V\]<sup>G</sup>.

**Problem.** The Hilbert series of the invariant ring ℂ\[V\]<sup>G</sup> equals (1/\|G\|) ∑<sub>g∈G</sub> det(1 − t g\|<sub>V\*</sub>)⁻¹ (Molien's formula), directly detecting polynomiality and degrees of fundamental invariants.

**How the definition helps.** Because the Reynolds operator ρ is an idempotent projection onto Symⁿ(V\*)<sup>G</sup>, its dimension equals tr(ρ) = (1/\|G\|) ∑ tr(g\|<sub>Symⁿ(V\*)</sub>) (our own). Diagonalizing each finite-order g into eigenvalues λ<sub>i</sub> makes the generating series of traces on Symⁿ equal ∏ (1 − λ<sub>i</sub> t)⁻¹ = det(1 − tg)⁻¹ in one step. Extracting generators and syzygies from the rational function carries the remaining work.

**Wikipedia:** [Molien's formula](https://en.wikipedia.org/wiki/Molien%27s_formula). It says: “Molien's formula computes the generating function attached to a linear representation of a group G on a finite-dimensional vector space, that counts the homogeneous polynomials of a given total degree that are invariants for G.”

**Sources:**

- B. Sturmfels, Algorithms in Invariant Theory (2008)

### Well-ordered supports make Hahn–Malcev–Neumann series into a division ring

**Remember:** Restricting ordered-group series to well-ordered supports keeps products finite and makes k((G)) a skew field.

*Rules out counterexamples.* Rank \#10599. MSC 16W60 (Valuations, completions, formal power series and related constructions (associative rings and algebras)), 16K40, 16S34. arXiv math.RA, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a division ring k and a totally ordered group G, the Hahn–Malcev–Neumann series ring k((G)) consists of all formal sums ∑<sub>g∈G</sub> c<sub>g</sub> g whose support {g : c<sub>g</sub> ≠ 0} is a well-ordered subset of G.

**Problem.** k((G)) is a division ring containing the group ring k\[G\]; hence every orderable group (including every free group) has a group ring embeddable in a division ring (Malcev–Neumann theorem).

**How the definition helps.** Well-ordering guarantees that every nonzero series has a least support element g<sub>0</sub> and that only finitely many pairs in two well-ordered sets multiply to any fixed h (our own). Factoring out c<sub>g<sub>0</sub></sub> g<sub>0</sub> reduces any nonzero element to 1 − ε with strictly positive well-ordered support, whose geometric series ∑ εⁿ stays well-ordered (Neumann's lemma) and gives an explicit inverse.

**Wikipedia:** [Hahn series](https://en.wikipedia.org/wiki/Hahn_series). It says: “They allow for arbitrary exponents of the indeterminate so long as the set supporting them forms a well-ordered subset of the value group ... They were further generalized by Anatoly Maltsev and Bernhard Neumann to a non-commutative setting.”

**Sources:**

- B. H. Neumann, On ordered division rings, Trans. AMS 66 (1949)

### Superalgebras encode ℤ/2 signs seamlessly in the Koszul braiding

**Remember:** Splitting A = A₀ ⊕ A₁ with parity swap (−1)<sup>\|a\|\|b\|</sup> makes exterior and Clifford algebras supercommutative.

*True by definition.* Rank \#12518. MSC 16W55 (\`\`Super'' (or \`\`skew'') structure), 16S10. arXiv math.RA, math.QA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A superalgebra is a ℤ/2-graded algebra A = A₀ ⊕ A₁ with AᵢAⱼ ⊆ A<sub>i+j</sub>, where tensor products and commutators insert the Koszul sign (−1)<sup>\|a\|\|b\|</sup> whenever two odd elements pass each other.

**Problem.** With the Koszul sign rule, exterior algebras are supercommutative and super-tensor products of supercommutative algebras stay supercommutative, unifying commutative and Grassmann algebra.

**How the definition helps.** Absorbing (−1)<sup>\|a\|\|b\|</sup> into the symmetry isomorphism a ⊗ b ↦ (−1)<sup>\|a\|\|b\|</sup> b ⊗ a turns graded sign-chasing into ordinary commutative-algebra diagrams (our own). Exterior algebras, de Rham forms, and Clifford algebras then obey one uniform calculus (our own).

**Wikipedia:** [Superalgebra](https://en.wikipedia.org/wiki/Superalgebra). It says: “In mathematics and theoretical physics, a superalgebra is a ℤ₂-graded algebra. That is, it is an algebra over a commutative ring or field with a decomposition into "even" and "odd" pieces and a multiplication operator that respects the grading.”

**Sources:**

- V. S. Varadarajan, Supersymmetry for Mathematicians: An Introduction (2004)
- P. Deligne &amp; J. W. Morgan, Notes on Supersymmetry (1999)

### Strong group gradings recover modules from the identity piece

**Remember:** Requiring R<sub>g</sub> R<sub>h</sub> = R<sub>gh</sub> makes taking the identity piece an equivalence on graded modules (Dade).

*Rules out counterexamples.* Rank \#11742. MSC 16W50 (Graded rings and modules (associative rings and algebras)). arXiv math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A group grading splits a ring into additive pieces R<sub>g</sub> with R<sub>g</sub> R<sub>h</sub> ⊆ R<sub>gh</sub>. It is strong when R<sub>g</sub> R<sub>h</sub> equals R<sub>gh</sub>, meaning finite sums of such products fill the piece.

**Problem.** For a strongly graded unital ring, taking the identity-degree part gives an equivalence from graded right modules to modules over the identity-degree subring. Tensoring with the whole ring gives the inverse.

**How the definition helps.** Strong grading writes 1 as a sum of products from R<sub>g</sub> and R<sub>g</sub>⁻¹ for every g, and these sums invert the map m ⊗ r ↦ mr in Dade's theorem (our own explanation). Without it this fails: grade k\[x\] by degree and put the module k\[x\]/(x) in degree one. Its degree-zero part is zero, so the module is lost (our own counterexample).

**Paper or page:** [Classification conjectures for Leavitt path algebras](https://arxiv.org/abs/2401.04262v3). It says: “The following are equivalent. (1) R is strongly graded”

**Sources:**

- [Everett Dade, Group-graded rings and modules](https://doi.org/10.1007/bf01161413)

### Near-fields classify all finite sharply 2-transitive permutation groups

**Remember:** Dropping one distributive law from a division ring yields near-fields, classifying sharply 2-transitive groups.

*Makes the theorem clean to state or prove.* Rank \#5011. MSC 16Y30 (Near-rings), 20B22, 51J20. arXiv math.RA, math.GR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A near-field is a near-ring with multiplicative identity in which every nonzero element has a multiplicative inverse (satisfying only one of the two distributive laws).

**Problem.** Finite sharply 2-transitive permutation groups correspond bijectively to finite near-fields, and every finite near-field is either a Dickson twist of a finite field or one of seven sporadic exceptions (Zassenhaus).

**How the definition helps.** One distributive law is exactly what affine maps x ↦ mx + b need to form a group acting sharply 2-transitively on the additive group, because multiplication distributes over addition from one side (our own). Conversely, a subgroup M ⊆ Aut(A) acting freely and transitively on A \\ {0} reconstructs the near-field product directly. Zassenhaus's classification requires finite group theory on Frobenius complements.

**Wikipedia:** [Near-field (mathematics)](https://en.wikipedia.org/wiki/Near-field_%28mathematics%29). It says: “if A is an abelian group and M is a subgroup of Aut(A) which acts freely and transitively on the nonzero elements of A, then we can define a near field with additive group A and multiplicative group M.”

**Sources:**

- H. Zassenhaus, Über endliche Fastkörper, Abh. Math. Sem. Univ. Hamburg 11 (1936)

### Ring completion as a left adjoint preserves pushouts of semirings

**Remember:** Defining ring completion by unique factoring of maps to rings makes it a left adjoint, preserving all semiring pushouts.

*True by definition. Confidence: medium.* Rank \#10478. MSC 16Y60 (Semirings), 18A30. arXiv math.RA, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The ring completion of a semiring S adds negatives freely: it is a ring C with a semiring map S → C through which every semiring map from S to a ring factors uniquely.

**Problem.** Ring completion sends a pushout of semirings to the pushout of their ring completions.

**How the definition helps.** This universal property makes ring completion a left adjoint, and left adjoints preserve pushouts (our own application). Concretely, ring maps from the completed pushout correspond to pairs of semiring maps agreeing on the common source, hence to pairs of ring maps from the two completions.

**nLab:** [rig](https://ncatlab.org/nlab/show/rig). It says: “this gives the left adjoint F: Rig → Ring to the forgetful functor U: Ring → Rig.”

**Sources:** none listed.

### Multi-valued hyperoperations with reproduction generalize groups and rings

**Remember:** Allowing x ⋆ y to be a nonempty subset with a ⋆ H = H = H ⋆ a turns quotients R/G by multiplicative groups into hyperrings.

*Makes the theorem clean to state or prove.* Rank \#13024. MSC 16Y20 (Hyperrings), 20N20. arXiv math.RA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A hyperoperation on a set H is a map ⋆: H × H → P\*(H) into nonempty subsets; (H, ⋆) is a hypergroup if ⋆ is associative and satisfies the reproduction axiom a ⋆ H = H ⋆ a = H for all a ∈ H.

**Problem.** Equipping a commutative hypergroup (with 0) with a distributive multiplication defines a Krasner hyperring, so every quotient R/G of a ring by a normal subgroup of units becomes a hyperring.

**How the definition helps.** Allowing sums to be multi-valued absorbs the ambiguity of adding cosets xG + yG inside R/G without collapsing the quotient, while the reproduction axiom replaces subtraction (our own). In this setting, the Krasner hyperfield, sign hyperfield, and tropical hyperfield all become genuine algebraic objects. Proving structure theorems adapts ideal theory to set-valued sums.

**Wikipedia:** [Hyperstructure](https://en.wikipedia.org/wiki/Hyperstructure). It says: “A hyperoperation (⋆) on a nonempty set H is a mapping from H×H to the nonempty power set P∗(H) ... a hypergroup is a semihypergroup (H,⋆), where the reproduction axiom is valid, i.e. a⋆H=H⋆a=H for all a∈H.”

**Sources:**

- B. Davvaz and V. Leoreanu-Fotea, Hyperring Theory and Applications (2007)

### Triangular norms generalize minimum to define T-fuzzy subrings and ideals

**Remember:** Replacing min(a, b) by an associative monotone t-norm T(a, b) defines T-fuzzy ideals closed under algebraic operations.

*Makes the theorem clean to state or prove.* Rank \#12576. MSC 16Y80 (Γ and fuzzy structures), 08A72. arXiv math.RA, math.LO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A triangular norm (t-norm) is a commutative, associative, monotone operation T: \[0, 1\]² → \[0, 1\] with identity 1; a T-fuzzy ideal requires μ(x − y) ≥ T(μ(x), μ(y)) and μ(xy) ≥ max(μ(x), μ(y)).

**Problem.** T-fuzzy subrings and ideals stay closed under arbitrary intersections and homomorphic preimages, interpolating continuously between classical min-fuzzy ideals and probabilistic product-fuzzy structures.

**How the definition helps.** Monotonicity and associativity of T guarantee that taking infima of membership grades preserves the T-ideal inequalities across arbitrary intersections and finite sums (our own). Choosing T = min recovers Liu's α-cut characterization, whereas choosing product or Łukasiewicz t-norms models non-idempotent graded constraints. Proving direct-image preservation requires sup-continuity of T.

**Wikipedia:** [T-norm](https://en.wikipedia.org/wiki/T-norm). It says: “A t-norm generalizes intersection in a lattice and conjunction in logic.”

**Sources:**

- J. N. Mordeson and D. S. Malik, Fuzzy Commutative Algebra (1998)

### Buchberger's S-polynomial criterion computes Gröbner bases in finitely many steps

**Remember:** Canceling pairwise leading terms in S(g<sub>i</sub>, g<sub>j</sub>) detects every syzygy drop, unifying Euclid and Gauss.

*Makes the theorem clean to state or prove.* Rank \#2284. MSC 16Z10 (Gröbner-Shirshov bases), 13P10. arXiv math.AC, cs.SC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** The S-polynomial of two polynomials f, g cancels their leading terms via their least common multiple: S(f, g) = (lcm(LM(f), LM(g))/LT(f))f − (lcm(LM(f), LM(g))/LT(g))g.

**Problem.** A generating set G is a Gröbner basis if and only if every pairwise S-polynomial S(g<sub>i</sub>, g<sub>j</sub>) reduces to 0 modulo G, and adjoining nonzero remainders terminates in a Gröbner basis (Buchberger's algorithm).

**How the definition helps.** Any syzygy canceling leading terms among generators decomposes into pairwise S-polynomial cancellations, so reducing all S(g<sub>i</sub>, g<sub>j</sub>) to 0 guarantees no new leading term can ever appear (our own). Every nonzero remainder strictly enlarges the leading-monomial ideal, so Dickson's lemma forces termination. Controlling worst-case doubly exponential degree growth is the algorithmic frontier.

**Wikipedia:** [Buchberger's algorithm](https://en.wikipedia.org/wiki/Buchberger%27s_algorithm). It says: “Buchberger's algorithm is a method for transforming a given set of polynomials into a Gröbner basis ... The Euclidean algorithm for computing the polynomial greatest common divisor is a special case ... Gaussian elimination of a system of linear equations is another special case”

**Sources:**

- B. Buchberger, Ein Algorithmus zum Auffinden der Basiselemente des Restklassenringes nach einem nulldimensionalen Polynomideal (1965)

### Knuth–Bendix completion turns finite presentations into word-problem solvers

**Remember:** Iteratively orienting critical-pair overlaps builds a confluent rewrite system deciding the word problem.

*Makes the theorem clean to state or prove.* Rank \#5923. MSC 16Z05 (Computational aspects of associative rings (general theory)), 16S15, 68Q42. arXiv math.RA, cs.SC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** The Knuth–Bendix completion algorithm takes a finite set of equations and a well-founded reduction order, computes critical pairs from overlapping left-hand sides, reduces them, and adjoins any unequal remainders as new oriented rules.

**Problem.** Whenever Knuth–Bendix completion terminates without failure, the resulting rewrite system is terminating and confluent, giving an algorithm that decides the word problem for the presented algebra.

**How the definition helps.** By Newman's lemma and the critical-pair lemma, resolving every overlap between rule left-hand sides ensures local confluence, so terminating completion guarantees unique normal forms (our own). Equality of two expressions then reduces to checking whether their normal forms match. Because the general word problem is undecidable, the procedure is a semi-decision algorithm that may run forever.

**Wikipedia:** [Knuth–Bendix completion algorithm](https://en.wikipedia.org/wiki/Knuth%E2%80%93Bendix_completion_algorithm). It says: “The Knuth–Bendix completion algorithm (named after Donald Knuth and Peter Bendix) is a semi-decision algorithm for transforming a set of equations (over terms) into a confluent term rewriting system. When the algorithm succeeds, it effectively solves the word problem for the specified algebra.”

**Sources:**

- D. E. Knuth and P. B. Bendix, Simple word problems in universal algebras (1970)

### Lyndon words give canonical Shirshov bases for free Lie and associative algebras

**Remember:** Words strictly smaller than all rotations factor every word uniquely, yielding Hall and Shirshov bases.

*True by definition.* Rank \#7707. MSC 16Z10 (Gröbner-Shirshov bases), 17B01, 68R15. arXiv math.CO, math.RA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Lyndon (or Lyndon–Shirshov) word over a totally ordered alphabet is a nonempty word that is strictly smaller in lexicographic order than all of its nontrivial cyclic rotations.

**Problem.** Every word factors uniquely as a non-increasing product of Lyndon words (Chen–Fox–Lyndon theorem), and standard bracketing of Lyndon words forms a Hall basis for the free Lie algebra (used in Gröbner–Shirshov bases).

**How the definition helps.** Splitting each Lyndon word w = uv at its longest proper Lyndon suffix v produces a recursive bracketing \[w\] = \[\[u\], \[v\]\] whose leading associative word is w itself (our own). Because every word factors uniquely into Lyndon words, their bracketings are linearly independent and span the free Lie algebra, letting Lie Gröbner–Shirshov bases operate directly on Lyndon–Shirshov words.

**Wikipedia:** [Lyndon word](https://en.wikipedia.org/wiki/Lyndon_word). It says: “a Lyndon word is a nonempty string that is strictly smaller in lexicographic order than all of its rotations. ... Anatoly Shirshov introduced Lyndon words in 1953 calling them regular words.”

**Sources:**

- M. Lothaire, Combinatorics on Words (1983)

### Bergman's diamond lemma turns resolved overlaps into an explicit algebra basis

**Remember:** Checking that every overlap ambiguity reduces to one form certifies irreducible words as a k-basis.

*Makes the theorem clean to state or prove.* Rank \#12459. MSC 16Z10 (Gröbner-Shirshov bases), 16S15. arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Given a terminating monomial reduction system S on a free algebra k⟨X⟩ with a compatible semigroup well-order, an overlap ambiguity arises when two leading words overlap (AB and BC) or nest; S is confluent if every ambiguity reduces to a common expression.

**Problem.** Bergman's diamond lemma: if all overlap and inclusion ambiguities are resolvable, then every element has a unique normal form and the S-irreducible monomials form a k-basis of k⟨X⟩/I(S) (proving PBW and noncommutative Gröbner basis theorems).

**How the definition helps.** Reducing all local overlaps resolves every ambiguity globally by well-founded induction, turning the basis problem into a finite explicit check of overlap reductions (our own). Unlike commutative Buchberger's algorithm, noncommutative completion need not terminate, which is where computational subtlety moves (our own).

**Wikipedia:** [Bergman's diamond lemma](https://en.wikipedia.org/wiki/Bergman%27s_diamond_lemma). It says: “Bergman's Diamond Lemma (after George Bergman) is a method for confirming whether a given set of monomials of an algebra forms a k-basis. It is an extension of Gröbner bases to non-commutative rings.”

**Sources:**

- G. M. Bergman, The diamond lemma for ring theory, Adv. Math. 29 (1978), 178–218
- L. A. Bokut &amp; P. S. Kolesnikov, Gröbner–Shirshov bases: from their incipiency to the present, J. Math. Sci. 116 (2003)

### A∞-morphisms as bar-coalgebra maps compose and invert easily

**Remember:** Encoding A∞-morphisms as dg coalgebra maps on Tᶜ(A\[1\]) makes composition automatic and f₁ invertible suffice.

*True by definition.* Rank \#11969. MSC 16E45 (Differential graded algebras and applications (associative algebraic aspects)), 18N40. arXiv math.KT, math.RA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** An A∞-morphism from A to A′ is a degree-zero map of differential graded coalgebras between their bar constructions, the tensor coalgebras of A\[1\] and A′\[1\] with the A∞ coderivations. Its first component f₁ is its part from words of length one to words of length one.

**Problem.** A∞-algebras and A∞-morphisms form a category. An A∞-morphism is an isomorphism if and only if its first component f₁ is a linear isomorphism.

**How the definition helps.** Coalgebra maps compose associatively, so the category axioms need no work (our own). A coalgebra map between tensor coalgebras is invertible once its length-one part is, by solving for the inverse one word length at a time (our own). In components, by contrast, a composite is a sum over trees (our own).

**Wikipedia:** [Homotopy associative algebra](https://en.wikipedia.org/wiki/Homotopy_associative_algebra). It says: “For instance, a morphism f: A → A′ of A∞-algebras is equivalently a morphism of differential graded coalgebras Bf: BA → BA′”

**Paper or page:** [Ainfinity-algebra Structure in Cohomology and its Applications](https://arxiv.org/abs/2307.10300). It says: “A morphism of A∞-algebras is an isomorphism if and only if its first component f₁:(M,m₁)→(M′,m′₁) is an isomorphism of dg modules.”

**Sources:**

- [B. Keller, Introduction to A-infinity algebras and modules, Homology, Homotopy and Applications 3 (2001)](https://doi.org/10.4310/hha.2001.v3.n1.a1)

### Dominant dimension two characterizes generator-cogenerator endomorphisms

**Remember:** Counting leading projective terms in the minimal injective resolution pins down Morita–Tachikawa algebras.

*Makes the theorem clean to state or prove.* Rank \#12821. MSC 16E10 (Homological dimension in associative algebras), 16G10, 16D90. arXiv math.RT, math.RA. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The dominant dimension of a finite-dimensional algebra Γ counts how many leading terms of the minimal injective resolution of Γ are also projective. A generator-cogenerator is a module that has every indecomposable projective and every indecomposable injective as a direct summand.

**Problem.** Up to Morita equivalence, the finite-dimensional algebras of dominant dimension at least two are exactly the opposite endomorphism algebras of finite-dimensional generator-cogenerators. Conversely, the opposite endomorphism algebra of the injective hull of Γ recovers the base algebra up to Morita equivalence.

**How the definition helps.** Two projective-injective terms at the start make Γ the double centralizer of its injective hull I, that is, the ring of endomorphisms of I that commute with End(I) (our own summary). Then I is the generator-cogenerator over the base algebra. The Auslander correspondence is the special case where the module contains every indecomposable module.

**Paper or page:** [Nakayama-type phenomena in higher Auslander--Reiten theory](https://arxiv.org/abs/2402.15889v1). It says: “There is a one-to-one correspondence between equivalence classes of Morita–Tachikawa pairs and Morita equivalence classes of finite dimensional algebras Γ such that domdim Γ ≥ 2.”

**Sources:** none listed.

### Finitistic dimension of a Gorenstein algebra equals its self-injective dimension

**Remember:** Ignoring infinite projective dimensions makes Iwanaga–Gorenstein algebras match finite proj and inj dimensions at d.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13473. MSC 16E65 (Homological conditions on associative rings (generalizations of regular, Gorenstein, Cohen-Macaulay rings, etc.)), 16E10. arXiv math.RA, math.RT. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A two-sided Noetherian ring is Iwanaga–Gorenstein if it has finite injective dimension as a left and as a right module over itself. Its finitistic dimension is the largest projective dimension among modules of finite projective dimension, so modules of infinite projective dimension are ignored.

**Problem.** Over an Iwanaga–Gorenstein ring of self-injective dimension d, a module has finite projective dimension exactly when it has finite injective dimension, and then both are at most d (Iwanaga). For a finite-dimensional such algebra the finitistic dimension is d, even when the global dimension is infinite.

**How the definition helps.** Ignoring modules of infinite projective dimension removes what makes the global dimension infinite, and Iwanaga's theorem bounds the rest by d. For a finite-dimensional algebra A, the dual module Homₖ(A, k) has projective dimension d, which gives the lower bound (our own summary). For a self-injective algebra such as k\[x\]/(x²), d = 0, so every module of finite projective dimension is projective.

**Wikipedia:** [Gorenstein ring](https://en.wikipedia.org/wiki/Gorenstein_ring). It says: “A (not necessarily commutative) ring R is called Gorenstein if R has finite injective dimension both as a left R-module and as a right R-module.”

**Sources:**

- [Y. Iwanaga, On rings with finite self-injective dimension II, Tsukuba Journal of Mathematics (1980)](https://doi.org/10.21099/tkbjm/1496158797)

### Minimal A∞-algebras transfer full dg homotopy data onto cohomology

**Remember:** Keeping coherent higher multiplications mₙ lets every dg algebra be A∞-equivalent to its cohomology.

*Makes the theorem clean to state or prove.* Rank \#12336. MSC 16E45 (Differential graded algebras and applications (associative algebraic aspects)), 55P62. arXiv math.KT, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An A∞-algebra is a complex with operations mₙ of degree 2 − n for n ≥ 1, where m₁ is the differential and m₂ is a product. The higher mₙ record how associativity of m₂ holds up to coherent homotopy. It is minimal when m₁ = 0.

**Problem.** Over a field, every A∞-algebra A is A∞-quasi-isomorphic to a minimal A∞-algebra on its cohomology H(A). Its product m₂ is the product that H(A) inherits from A.

**How the definition helps.** Higher products let H(A) carry the information that a dg algebra would need extra generators to hold. Without them the statement fails, because many dg algebras are not quasi-isomorphic to their cohomology as dg algebras (our own). The operations mₙ come from a choice of homotopy and sums over trees (our own).

**nLab:** [Kadeishvili's theorem](https://ncatlab.org/nlab/show/Kadeishvili%27s+theorem). It says: “Kadeishvili's theorem says that every A-∞-algebra (in chain complexes) is equivalent, as an A∞-algebra, to its cohomology ring.”

**Sources:**

- [T. Kadeishvili, On the homology theory of fibre spaces, Russian Mathematical Surveys 35 (1980)](https://doi.org/10.1070/rm1980v035n03abeh001842)

### Calabi–Yau bimodule duality turns Hochschild cohomology into homology

**Remember:** Self-duality RHom<sub>Aᵉ</sub>(A, Aᵉ) ≅ A\[−d\] turns HHⁱ(A, M) directly into HH<sub>d−i</sub>(A, M) (Van den Bergh).

*True by definition.* Rank \#12789. MSC 16E40 ((Co)homology of rings and associative algebras (e.g., Hochschild, cyclic, dihedral, etc.)), 16E65. arXiv math.RA, math.KT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A homologically smooth algebra A (perfect as an Aᵉ-module) is d-Calabi–Yau if there is a bimodule quasi-isomorphism A ≃ RHom<sub>Aᵉ</sub>(A, Aᵉ)\[d\] compatible with duality.

**Problem.** Let A be homologically smooth and Calabi–Yau of dimension d. Then for every A-bimodule M, Hochschild cohomology HHⁱ(A, M) is isomorphic to Hochschild homology of A with coefficients in M in degree d − i.

**How the definition helps.** For homologically smooth A, RHom over Aᵉ from A to M is A! ⊗ M, derived over Aᵉ (our own). Substituting A\[−d\] for A! turns the complex for Hochschild cohomology into the shifted complex for Hochschild homology (our own). Taking cohomology in degree i gives homology in degree d − i (our own).

**nLab:** [Calabi-Yau algebra](https://ncatlab.org/nlab/show/Calabi-Yau+algebra). It says: “A homologically smooth dg-algebra A is a Calabi-Yau algebra of dimension d if there is a quasi-isomorphism of A-bimodules f : A → A<sup>!</sup>\[d\] such that f ≃ f<sup>!</sup>\[d\].”

**Sources:**

- [M. Van den Bergh, A relation between Hochschild homology and cohomology for Gorenstein rings, Proceedings of the AMS 126 (1998)](https://doi.org/10.1090/s0002-9939-98-04210-5)

### Gorenstein projectives model the singularity category (Buchweitz)

**Remember:** Cycles of doubly infinite exact projective complexes stably match Dᵇ(mod R) modulo perfect complexes.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12590. MSC 16E65 (Homological conditions on associative rings (generalizations of regular, Gorenstein, Cohen-Macaulay rings, etc.)), 18G80, 16G50. arXiv math.RT, math.RA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A Gorenstein projective module is a cycle in an acyclic doubly infinite complex of projectives that remains exact after applying Hom(−, R). The singularity category is Dᵇ(mod R) modulo bounded complexes of projectives.

**Problem.** Over an Iwanaga–Gorenstein ring, the stable category of finitely generated Gorenstein projectives is triangulated equivalent to the singularity category. For a finite-dimensional self-injective algebra, every finitely generated module is Gorenstein projective, giving its stable module category.

**How the definition helps.** Gorenstein projectives form a Frobenius category, where projectives and injectives coincide, so their stable category is triangulated (our own summary). Every d-th syzygy is Gorenstein projective and is a shift of the module in the singularity category, so the functor reaches every object (our own summary). Buchweitz proves the functor full and faithful using complete resolutions (our own summary).

**nLab:** [triangulated category of singularities](https://ncatlab.org/nlab/show/triangulated+category+of+singularities). It says: “The quotient Dᵇ(X)/Perf(X) hence serves as the derived category of the singularities themselves.”

**Sources:**

- [R.-O. Buchweitz, Maximal Cohen–Macaulay Modules and Tate Cohomology, Mathematical Surveys and Monographs 262, American Mathematical Society (2021)](https://doi.org/10.1090/surv/262)

### Hyperkähler quotients give Nakajima quiver variety dimensions by counting

**Remember:** Taking μ⁻¹(ζ)/G<sub>v</sub> on framed doubled quivers turns the variety's complex dimension into 2v·w − v·Cv.

*True by definition. Confidence: medium.* Rank \#11282. MSC 16G20 (Representations of quivers and partially ordered sets), 53C26, 14D21. arXiv math.AG, math.RT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Fix a quiver with vertex set I, a dimension vector v and a framing vector w. A Nakajima quiver variety is μ⁻¹(ζ)/G<sub>v</sub>, where μ is the hyperkähler moment map on framed representations of the doubled quiver and G<sub>v</sub> = ∏ U(v<sub>i</sub>). The Cartan matrix of the quiver is C = 2·1 − A, where A<sub>ij</sub> counts the edges between i and j in either direction and a loop counts twice.

**Problem.** For generic ζ, a nonempty Nakajima quiver variety is a smooth holomorphic symplectic manifold of complex dimension 2v·w − v·Cv.

**How the definition helps.** The space of framed representations of the doubled quiver has complex dimension 2(Σ<sub>edges</sub> v<sub>i</sub> v<sub>j</sub> + Σ v<sub>i</sub> w<sub>i</sub>). A free quotient of a level set of the moment map removes 2 dim G<sub>v</sub> = 2Σ v<sub>i</sub>², and the result is 2v·w − v·Cv (our own). For the Jordan quiver with v = n and w = 1 this gives 2n, the dimension of the Hilbert scheme of n points in ℂ² (our own). The work moves into showing that generic ζ makes the action free, and into deciding when the variety is nonempty.

**nLab:** [quiver variety](https://ncatlab.org/nlab/show/quiver+variety). It says: “The most important are the Nakajima quiver varieties (Nakajima 98), which give the moduli of stable representations of preprojective algebras.”

**Sources:**

- [H. Nakajima, Instantons on ALE spaces, quiver varieties, and Kac–Moody algebras, Duke Mathematical Journal 76 (1994) 365–416](https://doi.org/10.1215/S0012-7094-94-07613-8)

### Cellular structure lets one Cartan determinant decide finite global dimension

**Remember:** A poset-filtered basis with swapping involution makes det(C) = 1 equivalent to finite global dimension.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13308. MSC 16G10 (Representations of associative Artinian rings), 16E10, 20C08. arXiv math.RT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A cellular algebra has a basis Cλ(s,t), with λ in a finite poset and s, t in a finite set for λ, and an anti-involution that swaps s and t. Modulo lower cells, left multiplication by a changes only the first index, with coefficients that do not depend on t.

**Problem.** For a cellular algebra over a field, three conditions are equivalent: finite global dimension, being quasi-hereditary, and Cartan determinant 1. The Cartan matrix counts how often each simple module occurs in each indecomposable projective module.

**How the definition helps.** The cellular structure makes the Cartan matrix factor as C = DᵀD, with D the decomposition matrix, so the Cartan determinant is a positive integer (our own). Finite global dimension makes it ±1 by Eilenberg's theorem, hence 1 (our own summary). König and Xi show that determinant 1 forces quasi-heredity, and quasi-hereditary algebras have finite global dimension.

**Wikipedia:** [Cellular algebra](https://en.wikipedia.org/wiki/Cellular_algebra). It says: “A is quasi-hereditary (i.e. its module category is a highest-weight category).”

**Sources:**

- [S. König and C. C. Xi, Cellular algebras and quasi-hereditary algebras: a comparison, Electronic Research Announcements of the American Mathematical Society (1999)](https://doi.org/10.1090/S1079-6762-99-00063-3)

### Sylow-p cyclic bounds classify finite integral representation type

**Remember:** Localizing ℤ\[G\]-lattices to ℤ<sub>p</sub>\[G\] pins down finite integral representation type as Sylow p-subgroups cyclic of order ≤ p².

*Makes the theorem clean to state or prove.* Rank \#11460. MSC 16G30 (Representations of orders, lattices, algebras over commutative rings), 16G60, 20C10. arXiv math.RT, math.RA. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** An order Λ (such as an integral group ring ℤ\[G\]) has finite lattice representation type if there are only finitely many isomorphism classes of indecomposable Λ-lattices.

**Problem.** Jones–Heller–Reiner–Roiter theorem: ℤ\[G\] has finitely many non-isomorphic indecomposable integral representations iff for every prime p the Sylow p-subgroup of G is cyclic of order dividing p²; for commutative orders, Drozd–Roiter give an explicit ideal-generator criterion.

**How the definition helps.** Passing to p-adic completions reduces global finiteness of lattices to each Sylow p-subgroup separately, where cyclic groups of order p³ already generate infinitely many indecomposable extensions (our own). The hard work goes into classifying the indecomposable lattices over ℤ<sub>p</sub>\[C<sub>p²</sub>\] and proving the Drozd–Roiter criterion (our own).

**Wikipedia:** [Andrei Roiter](https://en.wikipedia.org/wiki/Andrei_Roiter), [Yuriy Drozd](https://en.wikipedia.org/wiki/Yuriy_Drozd). It says: “a finite group G has finitely many non-isomorphic indecomposable integral representations if and only if, for each prime p, its Sylow p-subgroup is cyclic of order at most p2... Drozd-Roiter criterion for a commutative order to have finitely many non-isomorphic indecomposable representations.”

**Sources:**

- Y. A. Drozd &amp; A. V. Roiter, Commutative rings with a finite number of indecomposable integral representations, Izv. Akad. Nauk SSSR 31 (1967)

### Higher Auslander algebras match d-cluster tilting modules one to one

**Remember:** Bounding global and dominant dimensions at d + 1 matches End(M)ᵒᵖ bijectively to d-cluster tilting modules.

*Makes the theorem clean to state or prove.* Rank \#13515. MSC 16G10 (Representations of associative Artinian rings), 16E10, 16G70. arXiv math.RT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A d-Auslander algebra is a finite-dimensional algebra with global dimension at most d + 1 and dominant dimension at least d + 1. A finite-dimensional module M is d-cluster tilting if two classes of modules both equal the summands of finite sums of copies of M. These are the modules X with Extⁱ(X, M) = 0 for 0 &lt; i &lt; d, and the modules X with Extⁱ(M, X) = 0 for 0 &lt; i &lt; d.

**Problem.** Iyama's correspondence sends a d-cluster tilting module M over an algebra Λ to End(M)ᵒᵖ. It gives a bijection from equivalence classes of such pairs (Λ, M) to Morita classes of d-Auslander algebras, and at d = 1 it is Auslander's correspondence.

**How the definition helps.** Replacing the bound 2 by d + 1 in both inequalities is all it takes to state the higher correspondence. For d = 1 the Ext condition is empty, so M must contain every indecomposable module, as in Auslander's case. The work goes into Iyama's higher Auslander–Reiten theory (our own summary).

**Paper or page:** [Nakayama-type phenomena in higher Auslander--Reiten theory](https://arxiv.org/abs/2402.15889v1). It says: “There is a one-to-one correspondence between equivalence classes of d-Auslander–Iyama pairs and Morita equivalence classes of d-Auslander algebras.”

**Sources:**

- [O. Iyama, Auslander correspondence, Advances in Mathematics (2007)](https://doi.org/10.1016/j.aim.2006.06.003)

### Semibricks give the exact simple objects of wide subcategories

**Remember:** Sets of mutually Hom-orthogonal bricks match wide subcategories bijectively via filtration closures.

*Makes the theorem clean to state or prove.* Rank \#13198. MSC 16G10 (Representations of associative Artinian rings). arXiv math.RT, math.RA. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A brick is a nonzero finite-dimensional module whose nonzero endomorphisms are invertible. A semibrick is a set of bricks with no nonzero maps between distinct members, so they behave like simple modules under Schur's lemma. A wide subcategory is a full additive subcategory closed under isomorphisms, kernels, cokernels and extensions.

**Problem.** Sending each wide subcategory to its simple objects, up to isomorphism, gives a bijection with semibricks. The inverse takes all modules having a finite chain of submodules whose successive quotients belong to the semibrick.

**How the definition helps.** No maps between distinct bricks is what Schur's lemma gives for simple objects, so a semibrick can be the set of simples of a wide subcategory (our own explanation). For a single arrow, the two indecomposable projectives are bricks with a nonzero map between them, so they cannot both be simple there (our own). The theorem proves that the modules filtered by a semibrick form a wide subcategory with exactly those simples.

**Paper or page:** [τ-tilting theory -- An introduction](https://arxiv.org/abs/2106.00426v3). It says: “The map S(−): wide-A → sbrick-A is a bijection with inverse Filt(−): sbrick-A → wide-A.”

**Sources:** none listed.

### Orbit-category cluster categories are automatically 2-Calabi–Yau

**Remember:** Modding Dᵇ(kQ) by τ⁻¹\[1\] forces Serre functor τ\[1\] ≃ \[2\], making Ext¹(X, Y) symmetric in X and Y.

*True by definition.* Rank \#12315. MSC 16G20 (Representations of quivers and partially ordered sets), 13F60, 18G80. arXiv math.RT, math.CT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** For a finite acyclic quiver Q over a field k, the cluster category C<sub>Q</sub> is the orbit category of Dᵇ(mod kQ) by F = τ⁻¹\[1\]. Here τ is the Auslander–Reiten translation. Morphisms X → Y are the direct sum of Hom(X, FⁿY) over all integers n, which forces F ≅ id.

**Problem.** The cluster category is 2-Calabi–Yau: Ext¹(X, Y) is naturally dual to Ext¹(Y, X) for all objects X and Y. So Ext¹(X, Y) = 0 exactly when Ext¹(Y, X) = 0, the symmetry behind cluster-tilting objects and their mutation.

**How the definition helps.** The derived category Dᵇ(mod kQ) has Serre functor τ\[1\] (our own). In the orbit category τ⁻¹\[1\] ≅ id, so τ ≅ \[1\] and the Serre functor becomes \[2\] (our own). The work moves into Keller's theorem that this orbit category is triangulated, and into Happel's description of the Serre functor.

**nLab:** [Timeline of category theory and related mathematics](https://ncatlab.org/nlab/show/Timeline+of+category+theory+and+related+mathematics). It says: “Cluster categories: Cluster categories are a special case of triangulated Calabi-Yau categories of Calabi-Yau dimension 2 and a generalization of cluster algebras”

**Sources:**

- [Aslak Bakke Buan, Robert Marsh, Markus Reineke, Idun Reiten and Gordana Todorov, Tilting theory and cluster combinatorics, Advances in Mathematics 204 (2006) 572–618](https://doi.org/10.1016/j.aim.2005.06.003)

### τ-tilting pairs classify functorially finite torsion classes

**Remember:** Pairing a τ-rigid module M with projective support P completes tilting mutation to match all torsion classes.

*Makes the theorem clean to state or prove.* Rank \#13350. MSC 16G70 (Auslander-Reiten sequences (almost split sequences) and Auslander-Reiten quivers). arXiv math.RT, math.RA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A τ-tilting pair (M, P) over a finite-dimensional algebra is a finite-dimensional module M with Hom(M, τM) = 0 and a finitely generated projective P with Hom(P, M) = 0. Here τ is the Auslander–Reiten translate. The numbers of distinct indecomposable summands of M and of P must add up to the number of simple modules.

**Problem.** Basic τ-tilting pairs, with no repeated indecomposable summands, correspond one to one with functorially finite torsion classes. The class of a pair (M, P) consists of the quotients of finite direct sums of copies of M.

**How the definition helps.** P only completes the count and adds no quotients to the torsion class, so M may be small or zero (our own). For example, M = 0 with P the sum of one copy of each indecomposable projective gives the zero class (our own). The correspondence theorem proves that the class determines the basic pair.

**Paper or page:** [τ-tilting theory -- An introduction](https://arxiv.org/abs/2106.00426v3), [τ-tilting theory -- An introduction](https://arxiv.org/abs/2106.00426v3). It says: “There are bijections between the sets τ-tp-A, ftors-A, fwide-A and fsbrick-A.”

**Sources:**

- [Takashi Adachi, Osamu Iyama and Idun Reiten, τ-tilting theory](https://doi.org/10.1112/s0010437x13007422)

### Bimodule projectivity makes separable algebras fully dualizable

**Remember:** A-bimodule projectivity gives evaluation A its adjoints, making finite separable algebras fully dualizable.

*True by definition.* Rank \#11660. MSC 16H05 (Separable algebras (e.g., quaternion algebras, Azumaya algebras, etc.)), 57R56, 18N10. arXiv math.QA, math.CT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** In the Morita bicategory, objects are algebras and morphisms are bimodules. Every algebra A has dual A<sup>op</sup>, with evaluation and coevaluation both given by A as a bimodule. A is separable if A is projective as a module over A ⊗ A<sup>op</sup>.

**Problem.** Over a field k, an algebra is fully dualizable in the Morita bicategory exactly when it is finite-dimensional and separable. Here fully dualizable means that the evaluation and coevaluation bimodules have left and right adjoints.

**How the definition helps.** A bimodule has an adjoint exactly when it is finitely generated projective on the correct side (our own explanation). The evaluation bimodule A over A ⊗ A<sup>op</sup> has its adjoints when A is projective there, which is separability. Coevaluation has its adjoints when A is finite projective over k (our own). The work moves into the 2D cobordism hypothesis, which turns these objects into theories.

**nLab:** [fully dualizable object](https://ncatlab.org/nlab/show/fully+dualizable+object). It says: “In the 2-category of associative algebras with bimodules between them as morphisms, over a commutative ring, fully dualizable objects are separable algebras which are projective modules over the base ring”

**Sources:**

- [J. Lurie, On the classification of topological field theories, Current Developments in Mathematics 2008 (2009), 129–280](https://doi.org/10.4310/CDM.2008.v2008.n1.a3)
- [C. Schommer-Pries, The classification of two-dimensional extended topological field theories, arXiv:1112.1000](https://arxiv.org/abs/1112.1000)

### Nakayama automorphisms are unique up to inner automorphisms

**Remember:** Defining ν by twisting A(ν) ≅ A\* as bimodules forces any two twists to differ by conjugating with a unit.

*True by definition.* Rank \#13062. MSC 16L60 (Quasi-Frobenius rings), 16D20. arXiv math.RA, math.QA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a finite-dimensional Frobenius algebra A and automorphism ν, give A(ν) the usual left action and right action x · b = xν(b). A Nakayama automorphism is an automorphism ν for which A(ν) is isomorphic to the dual bimodule A\*.

**Problem.** For a finite-dimensional Frobenius algebra, two Nakayama automorphisms ν and ν′ satisfy ν′(b) = u⁻¹ν(b)u for a unit u, that is, an invertible element.

**How the definition helps.** Both twists are isomorphic to the dual, so a bimodule isomorphism φ connects them. Left linearity makes φ right multiplication by the unit u = φ(1) (our own). Right linearity gives ν(b)u = uν′(b) for every b, which yields the stated conjugation (our own).

**Paper or page:** [Picard groups of quasi-Frobenius algebras and a question on Frobenius strongly graded algebras](https://arxiv.org/abs/2309.10169v2). It says: “Moreover, any such ν is the Nakayama automorphism of R associated with a Frobenius form.”

**Sources:**

- [Picard groups of quasi-Frobenius algebras and a question on Frobenius strongly graded algebras (arXiv 2309.10169v2)](https://arxiv.org/abs/2309.10169v2)

### Bimodule Frobenius extensions make induction equal coinduction

**Remember:** An (A, B)-bimodule isomorphism A ≅ Hom<sub>B</sub>(A, B) turns A ⊗<sub>B</sub> − into Hom<sub>B</sub>(A, −) by tensor-Hom adjunction.

*True by definition.* Rank \#13509. MSC 16L60 (Quasi-Frobenius rings), 16D20. arXiv math.RA, math.QA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Let B ⊆ A be unital rings with A finitely generated projective as a left B-module. The extension is Frobenius if A is isomorphic, as an (A, B)-bimodule, to its B-dual Homᵦ(A, B) of left B-linear maps, with actions (a·f·b)(x) = f(xa)b.

**Problem.** Let B ⊆ A be a Frobenius extension and M a left B-module. Induction A ⊗ M and coinduction Hom(A, M), both over B, are naturally isomorphic left A-modules.

**How the definition helps.** Finite projectivity identifies Homᵦ(A,M) naturally with Homᵦ(A,B) ⊗ᵦ M (our own). Substituting the Frobenius bimodule isomorphism gives A ⊗ᵦ M and respects the left A-action.

**Wikipedia:** [Frobenius algebra](https://en.wikipedia.org/wiki/Frobenius_algebra). It says: “are naturally isomorphic as A-modules”

**Sources:** none listed.

### Generalized polynomial identities reduce prime rings via the Martindale quotient ring

**Remember:** Allowing ring coefficients between variables defines GPIs, reducing prime rings to primitive rings with socle.

*Makes the theorem clean to state or prove.* Rank \#13146. MSC 16R50 (Other kinds of identities (generalized polynomial, rational, involution)), 16N60. arXiv math.RA. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A generalized polynomial identity (GPI) over a prime ring R allows fixed elements of R to sit between noncommuting variables; the Martindale ring of quotients Q<sub>mr</sub>(R) is the direct limit of Hom<sub>R</sub>(I, R) over nonzero two-sided ideals I, with extended centroid C = Z(Q<sub>mr</sub>(R)).

**Problem.** Martindale's theorem (1969): a prime ring R satisfies a nontrivial GPI iff its central closure RC is a primitive ring with nonzero socle whose associated division ring is finite-dimensional over the extended centroid C—unifying Posner's and Amitsur's theorems.

**How the definition helps.** Replacing the ordinary center Z(R) (which may be trivial in a prime ring!) by the extended centroid C = Z(Q<sub>mr</sub>(R)) supplies a field of scalars over which a single GPI produces finite-rank linear transformations in the socle (our own). The hard work goes into constructing Q<sub>mr</sub>(R) and proving that nontrivial GPIs yield nonzero socle elements (our own).

**Wikipedia:** [Wallace Smith Martindale](https://en.wikipedia.org/wiki/Wallace_Smith_Martindale). It says: “Wallace Smith Martindale III... is an American mathematician, known for Martindale's Theorem (1969) and the Martindale ring of quotients introduced in the proof of the theorem. His 1969 paper generalizes Posner's theorem and a theorem of Amitsur and gives an independent, unified proof of the two theorems.”

**Sources:**

- K. I. Beidar, W. S. Martindale &amp; A. V. Mikhalev, Rings with Generalized Identities (1996)

### Functional identities unify commuting maps and solve Herstein's Lie-map conjectures

**Remember:** Treating unknown maps f(x) in identities like \[f(x), x\] = 0 as variables forces standard central forms in d-free prime rings.

*Makes the theorem clean to state or prove.* Rank \#13393. MSC 16R60 (Functional identities (associative rings and algebras)), 16N60, 16W25. arXiv math.RA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A functional identity on a ring R is an identical relation involving elements of R and unknown functions (such as centralizing maps \[f(x), x\] ∈ Z(R) or Lie homomorphisms); a solution is standard if the unknown maps reduce to scalar/central-valued expressions over the extended centroid.

**Problem.** Beidar–Brešar–Chebotar–Martindale theory: in prime rings of sufficiently high degree (d-free rings), every functional identity admits only standard solutions, resolving Herstein's conjectures on Lie isomorphisms and Lie derivations of prime rings.

**How the definition helps.** Abstracting specific map equations (commuting maps, Jordan/Lie homomorphisms, power-preserving maps) into one uniform notion of functional identity lets one inductive d-freeness engine force all unknown functions into standard central forms (our own). The deep work lies in verifying d-freeness for prime rings of high PI-degree and rings with involution (our own).

**Wikipedia:** [Wallace Smith Martindale](https://en.wikipedia.org/wiki/Wallace_Smith_Martindale). It says: “Brešar, Matej; Chebotar, Mikhail A.; Martindale, Wallace S. (8 August 2007). Functional Identities... Beidar, K. I.; Brešar, M.; Chebotar, M. A.; Martindale, W. S. (2001). "On Herstein's Lie map conjectures, I".”

**Sources:**

- M. Brešar, M. A. Chebotar &amp; W. S. Martindale, Functional Identities (2007)

### Central polynomials let Posner localize prime PI rings at their center

**Remember:** A non-identity taking only central values produces nonzero central elements in every ideal of a prime PI ring.

*Makes the theorem clean to state or prove.* Rank \#13455. MSC 16R20 (Semiprime p.i. rings, rings embeddable in matrices over commutative rings), 16R30. arXiv math.RA. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A central polynomial for Mₙ is a nonconstant noncommutative polynomial whose evaluations on n × n matrices over any commutative ring all lie in the center (scalar matrices), while not vanishing identically.

**Problem.** Posner's theorem: if A is a prime PI ring with center Z, then localizing at Z \\ {0} yields a central simple algebra A ⊗<sub>Z</sub> Frac(Z) over the fraction field of Z.

**How the definition helps.** Evaluating a Formanek–Razmyslov central polynomial on a nonzero ideal of a prime PI ring immediately produces a nonzero central element (our own). That guarantees enough central denominators to clear all noncommutative fractions at once, turning Posner's theorem into a clean localization (our own).

**Wikipedia:** [Central polynomial](https://en.wikipedia.org/wiki/Central_polynomial), [Posner's theorem](https://en.wikipedia.org/wiki/Posner%27s_theorem). It says: “In algebra, a central polynomial for n-by-n matrices is a polynomial in non-commuting variables that is non-constant but yields a scalar matrix whenever it is evaluated at n-by-n matrices. Posner's theorem states that given a prime polynomial identity algebra A with center Z, the ring A ⊗<sub>Z</sub> Z(0) is a central simple algebra over Z(0), the field of fractions of Z.”

**Sources:**

- E. Formanek, Central polynomials for matrix rings, J. Algebra 23 (1972), 129–132
- L. H. Rowen, Polynomial Identities in Ring Theory (1980)

### Koszul algebras have formal Ext algebras by a grading argument

**Remember:** Placing Extⁱ(k, k) solely in internal weight i forces every higher A∞ product off the diagonal to zero.

*True by definition.* Rank \#13270. MSC 16S37 (Quadratic and Koszul algebras), 16E45. arXiv math.RA, math.KT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A connected graded algebra A over a field k is Koszul when Ext(k, k) lies on the diagonal: Extⁱ(k, k) sits only in internal weight i, for every i, with duals of generators given positive weight.

**Problem.** For Koszul A, the differential graded algebra of derived endomorphisms of k is formal. In a minimal model respecting internal weights, every operation mₙ on Ext(k,k) vanishes for n ≥ 3.

**How the definition helps.** Each higher product mₙ keeps internal weight but shifts cohomological degree by 2 − n, so for n ≥ 3 it sends diagonal classes off the diagonal, where Ext is zero (our own). This uses a minimal model that respects the internal weight, which can be chosen (our own). The work goes into proving that algebras of interest, such as polynomial rings, are Koszul.

**nLab:** [Koszul duality](https://ncatlab.org/nlab/show/Koszul+duality). It says: “In this case, B=Ext(L,L) is forced to be formal (if it had any interesting A∞ operations, they would break the grading)”

**Sources:**

- [S. Priddy, Koszul resolutions, Transactions of the AMS 152 (1970)](https://doi.org/10.1090/s0002-9947-1970-0265437-8)

### Gabriel filters of ideals classify hereditary torsion classes of modules

**Remember:** Closing a left-ideal filter under quotients and extensions puts Gabriel filters in bijection with hereditary torsion classes.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9973. MSC 16S90 (Torsion theories; radicals on module categories (associative algebraic aspects)), 18E10, 18E40. arXiv math.RA, math.CT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A Gabriel filter on a ring R is a nonempty family F of left ideals, closed under larger ideals and finite intersections, with two more rules. For I in F and r in R, the ideal (I : r) = {s ∈ R : sr ∈ I} is in F. A left ideal J is in F when some I in F has (J : r) in F for every r in I.

**Problem.** The hereditary torsion classes of left R-modules, the classes closed under submodules, quotients, direct sums and extensions, correspond one-to-one to the Gabriel filters on R. The class 𝒯 goes to the filter of left ideals I with R/I in 𝒯.

**How the definition helps.** Every module is a sum of cyclic submodules, so a hereditary torsion class is fixed by which R/I it contains (our own). Closure under submodules and quotients gives the first rules, and closure under extensions gives the last rule (our own). The work goes into checking that the torsion modules of a Gabriel filter are closed under extensions.

**nLab:** [Gabriel filter](https://ncatlab.org/nlab/show/Gabriel+filter). It says: “Given a Gabriel filter G, the class of all G-torsion modules (see uniform filter) is a hereditary torsion class.”

**Paper or page:** [Classes of Preradicals Induced by Relative Injectivity, Corollary 3](https://arxiv.org/abs/1511.01222). It says: “Let σ be a preradical over R-Mod. Then 𝕋\_σ is an hereditary torsion class if and only if 𝕀\_σ is a Gabriel filter.”

**Sources:**

- [P. Gabriel, Des catégories abéliennes, Bull. Soc. Math. France 90 (1962) 323–448](https://doi.org/10.24033/bsmf.1583)
- [Classes of preradicals induced by relative injectivity, arXiv:1511.01222](https://arxiv.org/abs/1511.01222)

### Zhang twists keep the graded module category, so they keep regularity

**Remember:** Twisting multiplication by a∗b = aσᵐ(b) preserves graded modules up to equivalence, carrying Noetherianity and regularity.

*True by definition.* Rank \#13268. MSC 16S38 (Rings arising from noncommutative algebraic geometry), 16W50. arXiv math.RA. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The Zhang twist of a graded algebra A by a graded automorphism σ is the same graded vector space with a new product. The new product is a ∗ b = aσᵐ(b) for a of degree m. A graded module twists the same way, v ∗ a = vσⁿ(a) for v of degree n (our own).

**Problem.** For a connected nonnegatively graded algebra A, a Zhang twist by a graded automorphism has an equivalent graded module category. The twist is Noetherian exactly when A is, and Artin–Schelter regular (a homological analogue of a polynomial ring) exactly when A is.

**How the definition helps.** The module twist is a functor, and twisting back by σ⁻¹ inverts it, so the graded module categories are equivalent (our own). Zhang's theorem transfers Noetherianity and Artin–Schelter regularity through this equivalence for connected nonnegatively graded algebras.

**Wikipedia:** [Sklyanin algebra](https://en.wikipedia.org/wiki/Sklyanin_algebra). It says: “These two cases are Zhang twists of each other and therefore have many properties in common.”

**Paper or page:** [Automorphism groupoids in noncommutative projective geometry](https://arxiv.org/abs/1807.06383). It says: “The following are equivalent: A and B are twist-equivalent. Gr A is isomorphic to Gr B.”

**Sources:**

- [J. J. Zhang, Twisted graded algebras and equivalences of graded categories, Proceedings of the London Mathematical Society s3-72 (1996) 281–311](https://doi.org/10.1112/plms/s3-72.2.281)
- [N. Cooney and J. E. Grabowski, Automorphism groupoids in noncommutative projective geometry, arXiv:1807.06383](https://arxiv.org/abs/1807.06383)

### The Nakayama automorphism restores Poincaré duality for twisted CY algebras

**Remember:** Twisting the dualizing bimodule by the Nakayama automorphism extends Van den Bergh Poincaré duality beyond Calabi–Yau.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12931. MSC 16S38 (Rings arising from noncommutative algebraic geometry), 16E40, 16E65. arXiv math.RA. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** An algebra A is twisted Calabi–Yau of dimension d if two conditions hold. It has a finite resolution by finitely generated projective bimodules, and bimodule Extⁱ(A, A ⊗ Aᵒᵖ) is zero for i ≠ d and is Aν for i = d. Here Aν is A with the right action twisted by an automorphism ν, the Nakayama automorphism, and A is Calabi–Yau when ν can be taken inner (our own).

**Problem.** For h ∈ k\[x\], the algebra Aₕ generated by x, y with yx − xy = h(x) is twisted Calabi–Yau of dimension two, with ν(x) = x and ν(y) = y + h′. In characteristic zero it is Calabi–Yau only for constant h.

**How the definition helps.** Allowing the twist ν lets one duality statement cover every Aₕ. Van den Bergh's duality theorem turns the Ext condition into twisted Poincaré duality between Hochschild cohomology and homology. The units of Aₕ are scalars, so ν is not inner when h′ ≠ 0, and then Aₕ is not Calabi–Yau (our own).

**Paper or page:** [Noncommutative Algebra and Representation Theory: Symmetry, Structure &amp; Invariants](https://arxiv.org/abs/2307.16808). It says: “The algebra 𝖠<sub>h</sub> is ν-twisted Calabi-Yau with Nakayama automorphism satisfying ν(x)= x and ν(y)=y+h′. Thus, the twisted Poincaré duality holds for 𝖠<sub>h</sub>.”

**Sources:**

- [M. Van den Bergh, A relation between Hochschild homology and cohomology for Gorenstein rings, Proceedings of the American Mathematical Society 126 (1998) 1345–1348](https://doi.org/10.1090/s0002-9939-98-04210-5)
- [S. A. Lopes, Noncommutative Algebra and Representation Theory: Symmetry, Structure &amp; Invariants, Communications in Mathematics 32 (2024); arXiv:2307.16808](https://arxiv.org/abs/2307.16808)

### Excluding twelve parameter points makes Sklyanin algebras regular domains

**Remember:** Excising 12 degenerate points in ℙ² removes zero divisors and makes every 3-dimensional Sklyanin algebra AS-regular.

*Rules out counterexamples.* Rank \#13493. MSC 16S38 (Rings arising from noncommutative algebraic geometry), 14A22, 14H52. arXiv math.RA, math.AG. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Let \[a:b:c\] be a point of ℙ² over a field k with a primitive cube root of unity. The Sklyanin algebra is k⟨x,y,z⟩ modulo ayz + bzy + cx², azx + bxz + cy² and axy + byx + cz². It is non-degenerate when \[a:b:c\] avoids a set 𝔇 of 12 points: the three coordinate points and the points with a³ = b³ = c³.

**Problem.** Every non-degenerate Sklyanin algebra is a noetherian domain. It is Artin–Schelter regular of global dimension 3, a noncommutative analogue of k\[x,y,z\], with the same dimension as k\[x,y,z\] in each degree.

**How the definition helps.** The definition removes exactly the parameters where these properties fail. At \[0:0:1\] the algebra is k⟨x,y,z⟩/(x², y², z²), so x is a zero divisor. Walton showed that every degenerate Sklyanin algebra has zero divisors and is not noetherian on either side. The non-degenerate case rests on Artin, Tate and Van den Bergh's study of point modules on an elliptic curve.

**Wikipedia:** [Sklyanin algebra](https://en.wikipedia.org/wiki/Sklyanin_algebra). It says: “Whenever \[a:b:c\] ∈ 𝔇 we call S<sub>a,b,c</sub> a degenerate Sklyanin algebra and whenever \[a:b:c\] ∈ P² ∖ 𝔇 we say the algebra is non-degenerate.”

**Sources:**

- [M. Artin, J. Tate and M. Van den Bergh, Some algebras associated to automorphisms of elliptic curves, The Grothendieck Festschrift, Vol. I, Progress in Mathematics 86 (1990); Birkhäuser reprint 2007](https://doi.org/10.1007/978-0-8176-4574-8_3)
- [J. Tate and M. Van den Bergh, Homological properties of Sklyanin algebras, Inventiones Mathematicae 124 (1996) 619–648](https://doi.org/10.1007/s002220050065)
- [S. P. Smith, “Degenerate” 3-dimensional Sklyanin algebras are monomial algebras, Journal of Algebra 358 (2012) 74–86](https://doi.org/10.1016/j.jalgebra.2012.01.039)
- [C. Walton, Degenerate Sklyanin algebras and generalized twisted homogeneous coordinate rings, Journal of Algebra 322 (2009) 2508–2527](https://doi.org/10.1016/j.jalgebra.2009.02.024)

### Artin–Zhang's χ condition is what balanced dualizing complexes need

**Remember:** Requiring finite-dimensional shifted Extʲ(k, M) makes local cohomology dualizable into a balanced dualizing complex.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12909. MSC 16S38 (Rings arising from noncommutative algebraic geometry), 16E65, 14A22. arXiv math.RA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Noetherian connected graded algebra A satisfies χ if graded Extʲ(k, M), summed over all internal shifts, is finite-dimensional for every finitely generated graded module M and every j ≥ 0.

**Problem.** A Noetherian connected graded algebra A has a balanced dualizing complex exactly when A and its opposite satisfy χ and have finite local cohomological dimension. The dualizing complex is then the graded dual of the local cohomology of A.

**How the definition helps.** Under χ the pieces of local cohomology are finite-dimensional, so its graded dual is a candidate dualizing complex (our own summary). Local cohomology is the derived functor of taking elements killed by a power of A≥1 (our own gloss). Van den Bergh proves that this candidate dualizes.

**Paper or page:** [Existence of balanced dualizing dg-modules](https://arxiv.org/abs/2506.02398). It says: “admits a balanced dualizing dg-module if and only if the graded k-algebra H⁰(A) and its opposite algebra H⁰(A)<sup>op</sup> satisfy Artin-Zhang's condition χ and have finite local cohomological dimension”

**Sources:**

- [M. Van den Bergh, Existence theorems for dualizing complexes over non-commutative graded and filtered rings, Journal of Algebra 195 (1997) 662–679](https://doi.org/10.1006/jabr.1997.7052)
- [M. Artin and J. J. Zhang, Noncommutative projective schemes, Advances in Mathematics 109 (1994) 228–287](https://doi.org/10.1006/aima.1994.1087)

### Exits and connectivity characterize simple Leavitt path algebras

**Remember:** Requiring every cycle to have an exit and every vertex to reach all sinks and cycles characterizes simple Leavitt algebras.

*Rules out counterexamples. Confidence: medium.* Rank \#13088. MSC 16S88 (Leavitt path algebras), 16D30, 05C20. arXiv math.RA. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A cycle in a directed graph has an exit when some vertex on it emits an edge other than the next edge of the cycle. Condition (L) asks every cycle to have an exit.

**Problem.** Let E be a nonempty finite directed graph, and L its Leavitt path algebra over a field K, generated by vertices, edges and reversed edges. Then L is simple exactly when every vertex reaches every cycle and every sink, and every cycle has an exit.

**How the definition helps.** Each condition removes one obstruction to simplicity. Without an exit, a single loop gives K\[x, x⁻¹\], which is not simple (our own). Without reachability, two vertices and no edges give K × K, which is not simple (our own). Abrams and Aranda Pino prove the converse by reducing nonzero ideals to vertices or cycles (our own reading).

**Paper or page:** [Monoids, dynamics and Leavitt path algebras](https://arxiv.org/abs/2409.00289v1). It says: “The Leavitt path algebra Lₖ(E) is a simple ring if and only if (1) Every vertex in E connects to every cycle and every sink of E, and (2) Every cycle in E has an exit.”

**Sources:**

- [Gene Abrams, Roozbeh Hazrat, Monoids, dynamics and Leavitt path algebras, arXiv:2409.00289 (2024)](https://arxiv.org/abs/2409.00289v1)
- [Gene Abrams, Gonzalo Aranda Pino, The Leavitt path algebra of a graph, J. Algebra 293 (2005), 319-334](https://doi.org/10.1016/j.jalgebra.2005.07.028)

### Homological determinant gives Watanabe's theorem for noncommutative invariants

**Remember:** Measuring an automorphism's scalar action on the top local cohomology socle detects when invariant rings stay Gorenstein.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13300. MSC 16S38 (Rings arising from noncommutative algebraic geometry), 16W22, 16E65. arXiv math.RA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let A be a Noetherian connected graded Artin–Schelter Gorenstein algebra of injective dimension d, with positive-degree ideal 𝔪. The top local cohomology Hᵈ𝔪(A) has a one-dimensional socle, and a graded automorphism acts on it by a scalar; the homological determinant is the inverse of that scalar.

**Problem.** Let a finite group H, with \|H\| invertible in k, act by graded automorphisms of homological determinant one on a Noetherian Artin–Schelter Gorenstein k-algebra. Then the invariant ring is Artin–Schelter Gorenstein, generalizing Watanabe's theorem.

**How the definition helps.** Trivial homological determinant makes the induced action on the local cohomology socle trivial (our own). Jørgensen and Zhang’s invariant ring theorem then gives the Gorenstein property. For a polynomial ring this determinant is the ordinary determinant (our own).

**Paper or page:** [Invariants of Unimodular Quadratic Polynomial Poisson Algebras of Dimension 3](https://arxiv.org/abs/2302.13588), [Invariants of Unimodular Quadratic Polynomial Poisson Algebras of Dimension 3](https://arxiv.org/abs/2302.13588). It says: “Let A be a Noetherian Artin-Schelter Gorenstein 𝕜-algebra and let H be a finite subgroup of the graded automorphism group of A. If hdet h = 1 for all h ∈ H, then A<sup>H</sup> is Artin-Schelter Gorenstein.”

**Sources:**

- [P. Jørgensen and J. J. Zhang, Gourmet's guide to Gorensteinness, Advances in Mathematics 151 (2000) 313–345](https://doi.org/10.1006/aima.1999.1897)

### Condition (K) makes all Leavitt path algebra ideals graded

**Remember:** Forbidding vertices with exactly one return path blocks Laurent corners and forces every Leavitt path ideal to be graded.

*Rules out counterexamples. Confidence: medium.* Rank \#13365. MSC 16S88 (Leavitt path algebras), 16W50, 16D25. arXiv math.RA. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A return path at a vertex v is a nonempty directed path from v back to v that does not pass through v in between. Condition (K) asks that no vertex has exactly one return path, so every cycle has a second way round.

**Problem.** For a finite directed graph E, the Leavitt path algebra over a field is generated by vertices, edges (degree 1) and reversed edges (degree −1). All its ideals are graded, that is, generated by homogeneous elements, exactly when E satisfies Condition (K).

**How the definition helps.** Condition (K) says that neither E nor any quotient graph of E has a cycle that no edge leaves (our own). Such a cycle c based at v gives a corner isomorphic to the Laurent polynomials, and the ideal generated by v + c is not graded. The graded ideal theorem shows that this is the only obstruction (our own).

**Paper or page:** [Classification and Ideal Lattices of Leavitt Path Algebras](https://arxiv.org/abs/2509.25464v1), [Classification and Ideal Lattices of Leavitt Path Algebras](https://arxiv.org/abs/2509.25464v1). It says: “Let E be a finite directed graph and L(E) its associated Leavitt path algebra over a field K. All ideals of L(E) are graded if and only if E satisfies Condition (K).”

**Sources:**

- [Yvan Grinspan, Seth Yoo, Classification and Ideal Lattices of Leavitt Path Algebras, arXiv:2509.25464 (2025)](https://arxiv.org/abs/2509.25464v1)

### Artin–Schelter regularity makes noncommutative Hilbert series palindromic

**Remember:** The graded Gorenstein condition Extᵈ(k, A) ≅ k(l) forces the minimal resolution of k to be self-dual.

*True by definition.* Rank \#13147. MSC 16S38 (Rings arising from noncommutative algebraic geometry), 16E65. arXiv math.RA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A connected graded algebra A is Artin–Schelter regular of dimension d if it has global dimension d, polynomial growth (dim Aₙ bounded by a polynomial in n) and the Gorenstein property. The Gorenstein property says that Extⁱ(k, A) is zero for i ≠ d and is k shifted by some degree l for i = d.

**Problem.** Let A be Artin–Schelter regular of dimension d, and let H(t) be its Hilbert series, whose n-th coefficient is the dimension of Aₙ. Then H(t) = 1/p(t) for a polynomial p with tˡ p(1/t) = (−1)ᵈ p(t).

**How the definition helps.** By the Gorenstein property, dualizing the minimal resolution of k gives a resolution of k again, read backwards (our own). Both resolutions give p(t) as an alternating sum of tʲ over generator degrees j, and reversal exchanges j with l − j and adds sign (−1)ᵈ. This gives tˡ p(1/t) = (−1)ᵈ p(t). For three generators and three quadratic relations in dimension 3, the degrees give p(t) = 1 − 3t + 3t² − t³ = (1 − t)³ (our own).

**nLab:** [Artin-Schelter regular algebra](https://ncatlab.org/nlab/show/Artin-Schelter+regular+algebra). It says: “is Gorenstein: Ext<sub>A</sub><sup>i</sup>(\_A k,A) = 0 for i≠d and Ext<sub>A</sub><sup>d</sup>(\_A k,A) = k<sub>A</sub>.”

**Sources:**

- [M. Artin and W. F. Schelter, Graded algebras of global dimension 3, Advances in Mathematics 66 (1987) 171–216](https://doi.org/10.1016/0001-8708(87)90034-X)

### Depth-two ring extensions generate Hopf algebroids for Galois theory

**Remember:** Requiring A ⊗<sub>B</sub> A to be a direct summand of Aⁿ as a bimodule makes End(A<sub>B</sub>) a Hopf algebroid governing Galois extensions.

*Makes the theorem clean to state or prove.* Rank \#13457. MSC 16S20 (Centralizing and normalizing extensions), 16T05. arXiv math.RA, math.QA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A unital subring B ⊆ A has depth two if A ⊗<sub>B</sub> A is isomorphic to a direct summand of a finite direct sum of copies of A as an A–B-bimodule and as a B–A-bimodule.

**Problem.** For every depth-two Frobenius or balanced ring extension B ⊆ A, the endomorphism ring End(A<sub>B</sub>) carries a bialgebroid (and in the Frobenius case, Hopf algebroid) structure acting on A with invariants B.

**How the definition helps.** The bimodule direct-summand condition provides finite dual bases that build a coproduct and pairing on End(A<sub>B</sub>) without needing a group or Hopf algebra in advance (our own). This generalizes Galois theory of fields and Hopf–Galois extensions to arbitrary noncommutative subrings. Computing exact depth in iterated endomorphism towers carries the structural work.

**Wikipedia:** [Depth of noncommutative subrings](https://en.wikipedia.org/wiki/Depth_of_noncommutative_subrings). It says: “The notion of depth two is important in a certain noncommutative Galois theory, which generates Hopf algebroids in place of the more classical Galois groups”

**Sources:**

- L. Kadison and K. Szlachányi, Bialgebroid actions on depth two extensions and duality, Adv. Math. 179 (2003)

### Point modules turn noncommutative graded rings into projective schemes

**Remember:** Defining points as cyclic graded modules with 1-dimensional pieces parameterizes them by a projective scheme.

*Makes the theorem clean to state or prove.* Rank \#12993. MSC 16S38 (Rings arising from noncommutative algebraic geometry), 14A22. arXiv math.RA, math.AG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Let A be a graded algebra generated in degree one by a finite-dimensional space V. A point module is a graded module M₀ ⊕ M₁ ⊕ ⋯ generated by M₀ with every Mₙ one-dimensional.

**Problem.** Truncated point modules of length d + 1, which stop at degree d, form a closed subscheme of the product of d copies of ℙ(V\*). For a quadratic Artin–Schelter regular algebra of dimension 3, the point modules form ℙ² or a cubic curve in ℙ², possibly singular or reducible.

**How the definition helps.** Each step from the line Mₙ to the line Mₙ₊₁ is given by the action of V, so it picks a point of ℙ(V\*) (our own). So a truncated point module is a list of d points (our own summary). A relation of degree d acts as zero exactly when its multilinear form vanishes at that list, which is a closed condition (our own summary). The hard part is the Artin–Tate–Van den Bergh theorem that, for these regular algebras, the schemes stabilize to the graph of an automorphism.

**Wikipedia:** [Sklyanin algebra](https://en.wikipedia.org/wiki/Sklyanin_algebra). It says: “Point modules are a way of finding projective geometry in the underlying structure of noncommutative graded rings.”

**Paper or page:** [Algebras Associated to Inverse Systems of Projective Schemes](https://arxiv.org/abs/2406.17139). It says: “the set of isomorphism classes of truncated right point modules for T(V) of length d + 1, and the d-fold cartesian product (of sets) ℙ(V\*)<sup>×d</sup>”

**Sources:**

- [M. Artin, J. Tate and M. Van den Bergh, Some algebras associated to automorphisms of elliptic curves, The Grothendieck Festschrift, Vol. I, Progress in Mathematics 86 (1990); Birkhäuser reprint 2007](https://doi.org/10.1007/978-0-8176-4574-8_3)

### Quantized enveloping algebras U<sub>q</sub>(𝔤) reveal crystal bases as q → 0

**Remember:** Replacing binomials in U(𝔤) by q-deformed Serre relations builds U<sub>q</sub>(𝔤), whose q → 0 limit crystallizes modules into graphs.

*Makes the theorem clean to state or prove.* Rank \#9028. MSC 16T20 (Ring-theoretic aspects of quantum groups), 17B37. arXiv math.QA, math.RT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a symmetrizable Kac–Moody Lie algebra 𝔤, the quantized enveloping algebra U<sub>q</sub>(𝔤) is generated by K<sub>i</sub><sup>±1</sup>, E<sub>i</sub>, F<sub>i</sub> subject to q-commutators and quantum Serre relations using q-binomial coefficients.

**Problem.** Integrable highest-weight U<sub>q</sub>(𝔤)-modules admit canonical and crystal bases that survive the q → 0 limit, turning tensor-product multiplicities into combinatorial crystal-graph paths.

**How the definition helps.** Introducing the parameter q lets one take a crystal lattice over ℚ\[q\]<sub>(q)</sub> and set q = 0, where modified raising and lowering operators send basis vectors to basis vectors or zero rather than linear combinations (our own). Kashiwara and Lusztig's hard work proves existence, uniqueness, and tensor-product rules for crystal bases.

**Wikipedia:** [Quantized enveloping algebra](https://en.wikipedia.org/wiki/Quantized_enveloping_algebra). It says: “a quantum or quantized enveloping algebra is a q-analog of a universal enveloping algebra. Given a Lie algebra 𝔤, the quantum enveloping algebra is typically denoted as Uq(𝔤). ... Among the applications, studying the q→0 limit led to the discovery of crystal bases.”

**Sources:**

- J. C. Jantzen, Lectures on Quantum Groups (1996)

### A central ribbon element makes quasitriangular module categories pivotal and ribbon

**Remember:** Adjoining a central square root ν of uS(u) with Δ(ν) = (R₂₁R₁₂)⁻¹(ν ⊗ ν) supplies framing twists and quantum traces.

*True by definition.* Rank \#12741. MSC 16T20 (Ring-theoretic aspects of quantum groups), 16T05, 18M15. arXiv math.QA, math.GT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** A ribbon Hopf algebra is a quasitriangular Hopf algebra H with an invertible central ribbon element ν satisfying ν² = uS(u), S(ν) = ν, ε(ν) = 1, and Δ(ν) = (R₂₁R₁₂)⁻¹(ν ⊗ ν), where u = m(S ⊗ id)(R₂₁).

**Problem.** A finite-dimensional quasitriangular Hopf algebra is ribbon if and only if its category of left modules is a ribbon category, giving framed link invariants via quantum traces.

**How the definition helps.** Action by the central element ν defines a natural twist isomorphism θ<sub>V</sub> on every module, and the coproduct axiom Δ(ν) = (R₂₁R₁₂)⁻¹(ν ⊗ ν) is literally the ribbon balancing identity θ<sub>V⊗W</sub> = c<sub>W,V</sub> c<sub>V,W</sub> (θ<sub>V</sub> ⊗ θ<sub>W</sub>) (our own). Setting g = u⁻¹ν gives a pivotal group-like element identifying double duals. Constructing ν in quantum groups uses the central element from ρ.

**Wikipedia:** [Ribbon Hopf algebra](https://en.wikipedia.org/wiki/Ribbon_Hopf_algebra). It says: “If A is finite-dimensional, one could equivalently call it ribbon Hopf if and only if its category of (say, left) modules is ribbon; if A is finite-dimensional and quasi-triangular, then it is ribbon if and only if its category of (say, left) modules is pivotal.”

**Sources:**

- N. Reshetikhin and V. Turaev, Ribbon graphs and their invariants derived from quantum groups, Comm. Math. Phys. 127 (1990)

### Quasi-Hopf algebras model monoidal categories with nontrivial associators

**Remember:** Relaxing coassociativity up to an invertible 3-tensor φ lets Tannaka reconstruction capture non-strict monoidal categories.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10127. MSC 16T05 (Hopf algebras and their applications), 16T10, 18M15. arXiv math.QA, math.RA. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A quasi-Hopf algebra H is like a Hopf algebra, but its coproduct is coassociative only up to conjugation by an invertible φ in H⊗H⊗H. A quasi-fiber functor is a faithful exact linear functor F from a finite tensor category to finite-dimensional vector spaces. It has natural isomorphisms F(X)⊗F(Y) ≅ F(X⊗Y) and a unit isomorphism, which need not respect associativity.

**Problem.** The modules over a quasi-Hopf algebra form a monoidal category whose associativity isomorphisms are given by φ, so they need not be trivial. Conversely, a finite tensor category with a quasi-fiber functor is the module category of a quasi-Hopf algebra.

**How the definition helps.** The pentagon condition on φ makes its action a coherent associator on modules (our own). Conversely, the tensor comparisons of a quasi-fiber functor reconstruct the coproduct, and their associativity defect reconstructs φ. Quasi-Hopf Tannaka reconstruction uses rigidity to produce the quasi-antipode (our own).

**nLab:** [quasi-Hopf algebra](https://ncatlab.org/nlab/show/quasi-Hopf+algebra), [Drinfeld-Kohno theorem](https://ncatlab.org/nlab/show/Drinfeld-Kohno+theorem). It says: “In RCFT, the monoidal categories appearing can be, by Tannaka reconstruction considered as categories of modules of Hopf algebra-like objects where the flexibility of associativity coherence in building a theory were natural thus leading to quasi-Hopf algebras.”

**Sources:**

- [Vladimir Drinfeld, Quasi-Hopf algebras, Algebra i Analiz 1:6 (1989) 114–148 (English: Leningrad Math. J. 1 (1990) 1419–1457)](http://www.mathnet.ru/php/getFT.phtml?jrnid=aa&paperid=53&what=fullt&option_lang=rus) (link not checked)
- [Toshitake Kohno, Monodromy representations of braid groups and Yang-Baxter equations, Ann. Inst. Fourier 37 (1987) 139–160](http://www.numdam.org/item?id=AIF_1987__37_4_139_0)

### Faithfully flat Hopf–Galois extensions give descent for Hopf modules

**Remember:** Making E ⊗<sub>U</sub> E → H ⊗ E bijective turns relative Hopf modules into faithfully flat descent data recovering U-modules.

*Makes the theorem clean to state or prove.* Rank \#11434. MSC 16T05 (Hopf algebras and their applications), 58B32. arXiv math.QA, math.RA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A left H-comodule algebra E has an algebra map ρ: E → H ⊗ E as coaction, and coinvariants U, the e with ρ(e) = 1 ⊗ e. It is H-Galois if x ⊗ y ↦ ρ(x)(1 ⊗ y) is a bijection from E ⊗ᵤ E to H ⊗ E. A relative Hopf module is a left E-module with a left H-coaction δ satisfying δ(em) = ρ(e)δ(m).

**Problem.** Let U ⊂ E be H-Galois, with E faithfully flat as a right U-module, meaning that E ⊗ᵤ − preserves and detects exact sequences. Then M ↦ E ⊗ᵤ M is an equivalence from left U-modules to relative Hopf modules, with inverse given by taking coinvariants.

**How the definition helps.** The Galois bijection identifies the relative Hopf module compatibility law with descent data for U → E (our own). Faithfully flat descent therefore identifies these objects with left U-modules. Extension of scalars and coinvariants give the two functors.

**nLab:** [Schneider's theorem](https://ncatlab.org/nlab/show/Schneider%27s+theorem). It says: “Hence the categories of comodules are equivalent and the theorem hence boils down to the standard faithfully flat descent (for noncommutative rings) or comonadicity criterium in comonadic version.”

**Sources:**

- [H.-J. Schneider, Principal homogeneous spaces for arbitrary Hopf algebras, Israel Journal of Mathematics 72 (1990) 167–195](https://doi.org/10.1007/BF02764619)

### Nichols algebras forbid primitive elements above degree one

**Remember:** Quotienting T(V) by the largest braided Hopf ideal in degrees ≥ 2 kills all higher primitives by maximality.

*True by definition.* Rank \#12245. MSC 16T05 (Hopf algebras and their applications), 17B37. arXiv math.QA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let V be a Yetter–Drinfeld module, a vector space with a compatible action and coaction of a Hopf algebra. Its tensor algebra T(V) is a braided Hopf algebra in which each v in V is primitive, meaning Δ(v) = 1 ⊗ v + v ⊗ 1. The Nichols algebra of V is T(V) modulo the largest graded braided Hopf ideal in degrees two and higher.

**Problem.** The primitive elements of the Nichols algebra of V are exactly the elements of V.

**How the definition helps.** The primitive elements of degree two or higher span a Yetter–Drinfeld submodule, so if nonzero they generate a graded braided Hopf ideal in those degrees (our own). Its preimage in T(V) would be larger than the largest such ideal (our own). The coproduct respects the grading, so homogeneous elements span the primitive elements (our own). Degree-one elements stay primitive, and degree zero has no nonzero primitive element (our own).

**Paper or page:** [Eight classes of new Hopf algebras of dimension 128 without the Chevalley property](https://arxiv.org/abs/1701.01991v1). It says: “R(0) = k, R(1) = V, R(1) generates the algebra R, P(R) = V.”

**Sources:** none listed.

### Quasitriangular Hopf algebras automatically solve the Yang–Baxter equation

**Remember:** The axioms Δᵒᵖ = RΔR⁻¹ and (Δ ⊗ id)R = R₁₃R₂₃ force R₁₂R₁₃R₂₃ = R₂₃R₁₃R₁₂ in two lines.

*True by definition.* Rank \#11784. MSC 16T10 (Bialgebras), 16T25, 18M15. arXiv math.QA, math.RA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A bialgebra H is quasitriangular if it has an invertible R in H ⊗ H with two properties. It swaps the coproduct: Δᵒᵖ(h) = R Δ(h) R⁻¹ for all h, where Δᵒᵖ is Δ with its two factors exchanged. It splits under the coproduct: (Δ ⊗ id)(R) = R₁₃R₂₃ and (id ⊗ Δ)(R) = R₁₃R₁₂, where Rᵢⱼ puts R in factors i and j.

**Problem.** In a quasitriangular bialgebra, R satisfies the quantum Yang–Baxter equation R₁₂R₁₃R₂₃ = R₂₃R₁₃R₁₂. So every H-module gives a solution of this equation, and hence representations of the braid groups.

**How the definition helps.** Apply the swap rule to the first two legs of R, giving R₁₂(Δ⊗id)(R) = (Δᵒᵖ⊗id)(R)R₁₂ (our own). The splitting rule turns the left side into R₁₂R₁₃R₂₃ and the right side into R₂₃R₁₃R₁₂. On tensor powers of a module, the action of R followed by the flip gives invertible braid generators (our own).

**nLab:** [quasitriangular bialgebra](https://ncatlab.org/nlab/show/quasitriangular+bialgebra), [quantum group](https://ncatlab.org/nlab/show/quantum+group). It says: “equipped with just the right structure such as to make its category of modules into a braided monoidal category/symmetric monoidal category.”

**Sources:**

- [Vladimir Drinfeld, Quantum groups, Proc. ICM 1986, Vol. 1 (1987) 798–820; expanded version J. Soviet Math. 41 (1988) 898–915](https://doi.org/10.1007/BF01247086)
- [Shahn Majid, Quasitriangular Hopf algebras and Yang–Baxter equations, Int. J. Mod. Phys. A 5 (1990) 1–91](https://doi.org/10.1142/S0217751X90000027)

### Cleft extensions are crossed products in Hopf–Galois theory

**Remember:** A convolution-invertible comodule map H → A produces a cocycle and action identifying any cleft extension with B \#\_σ H.

*Makes the theorem clean to state or prove.* Rank \#12365. MSC 16T05 (Hopf algebras and their applications), 58B32, 16S35. arXiv math.QA, math.RA. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** An H-comodule algebra is an algebra A with a coaction ρ: A → A ⊗ H of a Hopf algebra H that is an algebra map. Its coinvariants are the subalgebra B of all a with ρ(a) = a ⊗ 1. Then A is cleft if it has a cleaving map, a comodule map γ: H → A that is invertible under convolution.

**Problem.** A right H-comodule algebra A over a field is cleft exactly when it is a crossed product of its coinvariants B with H. A crossed product is B ⊗ H with a product twisted by an action of H on B and an invertible cocycle.

**How the definition helps.** The cleaving map γ, normalized so that γ(1) = 1, gives a twisted action and a cocycle by convolution (our own). The map b ⊗ h ↦ bγ(h) identifies the resulting crossed product with A. The cleft extension theorem of Doi–Takeuchi and Blattner–Cohen–Montgomery gives the converse. It also shows that cleft means H-Galois with A ≅ B ⊗ H as left B-modules and right H-comodules.

**Paper or page:** [Some interactions between Hopf Galois extensions and noncommutative rings](https://arxiv.org/abs/2103.12860), [Differential Calculi on Quantum Principal Bundles over Projective Bases](https://arxiv.org/abs/2110.03481). It says: “(i) There exists an invertible 2-cocycle and an action of H on A<sup>co H</sup> such that A≅A<sup>co H</sup> \#\_σ H. (ii) The extension A<sup>co H</sup> ⊂ A is H-cleft. (iii) A<sup>co H</sup> ⊂ A is a H-Galois extension and has the normal basis property.”

**Sources:**

- [Y. Doi and M. Takeuchi, Cleft comodule algebras for a bialgebra, Communications in Algebra 14 (1986) 801–817](https://doi.org/10.1080/00927878608823337)

### The Brauer–Wall group classifies central simple superalgebras and Clifford algebras

**Remember:** Modding out graded matrix superalgebras under graded tensor product forms BW(F), yielding 8-fold periodicity over ℝ.

*Makes the theorem clean to state or prove.* Rank \#13477. MSC 16W55 (\`\`Super'' (or \`\`skew'') structure), 16K50. arXiv math.RA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The Brauer–Wall group BW(F) of a field F is the abelian group of graded Morita equivalence classes of finite-dimensional ℤ/2-graded central simple F-algebras under the graded tensor product ⊗̂.

**Problem.** Every Clifford algebra Cl(V, Q) represents a class in BW(F), sending orthogonal sums to products in BW(F); over ℝ, BW(ℝ) ≅ ℤ/8ℤ directly explains real Bott periodicity.

**How the definition helps.** Using the graded tensor product makes graded opposite algebras inverses and turns Cl(V ⊕ W) ≅ Cl(V) ⊗̂ Cl(W) into a group homomorphism from the Witt ring to BW(F) (our own). Identifying the 8 classes over ℝ via Wall's structure theorem for graded central simple algebras gives the 8-fold periodicity cleanly.

**Wikipedia:** [Brauer–Wall group](https://en.wikipedia.org/wiki/Brauer%E2%80%93Wall_group). It says: “the Brauer–Wall group or super Brauer group or graded Brauer group for a field F is a group BW(F) classifying finite-dimensional graded central division algebras over the field.”

**Sources:**

- C. T. C. Wall, Graded Brauer groups, J. Reine Angew. Math. 213 (1964)

### Totally nonnegative integers turn the narrow class group into a Picard group

**Remember:** Restricting to algebraic integers nonnegative at all real places limits generators to totally positive ones, giving Cl⁺(K).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12877. MSC 16Y60 (Semirings), 11R29. arXiv math.AG, math.RA. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The totally nonnegative integers of a number field K are the algebraic integers a of K with σ(a) ≥ 0 for every real embedding σ. They form a semiring S, closed under sums and products but not under subtraction. An S-module is reflexive when the evaluation map to its S-linear double dual is an isomorphism.

**Problem.** The reflexive Picard group of S, a group of classes of reflexive S-modules, is the narrow class group of K. The narrow class group is the group of fractional ideals modulo the principal ideals with a totally positive generator.

**How the definition helps.** Every nonzero element of the semiring is positive at every real embedding, so only totally positive generators are available (our own). The quoted reflexive Picard group theorem identifies the module classes with fractional ideals modulo principal ideals with totally positive generators. That quotient is the narrow class group.

**Paper or page:** [Facets of module theory over semirings](https://arxiv.org/abs/2405.18645v3). It says: “We also show that the narrow class group of a number field can be recovered as a reflexive Picard group of its subsemiring of totally nonnegative algebraic integers.”

**Sources:**

- [James Borger, Jaiung Jun, Facets of module theory over semirings, arXiv:2405.18645v3 (2025)](https://arxiv.org/abs/2405.18645v3)

### Maps to Krasner and sign hyperfields classify prime ideals and orderings

**Remember:** Allowing set-valued addition lets rings map to {0, 1} for prime ideals and to {−1, 0, 1} for orderings.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12658. MSC 16Y20 (Hyperrings), 12K99, 14A15. arXiv math.AG, math.AC. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A hyperfield replaces addition by a reversible set-valued hyperoperation ⊞; in Krasner's 𝕂 = {0, 1}, 1 ⊞ 1 = {0, 1}, and in the sign hyperfield 𝕊 = {−1, 0, 1}, 1 ⊞ (−1) = 𝕊. A homomorphism preserves 0, 1, products, and satisfies f(x + y) ∈ f(x) ⊞ f(y).

**Problem.** Let R be a commutative ring. Sending f to the set where f is 0 is a bijection from the homomorphisms R → 𝕂 to the prime ideals of R. Let K be a field. Sending f to the set where f is 1 is a bijection from the homomorphisms K → 𝕊 to the orderings of K, each given by its set of positive elements.

**How the definition helps.** The definition makes prime ideals and orderings into points with values in a hyperfield, as Jun's theorem in the quote does for schemes. Both bijections are direct checks (our own). In 𝕂, 0 ⊞ 0 = {0} makes the zero set of f an ideal, products make its complement closed under multiplication, and 1 ⊞ 1 = {0, 1} puts no condition on other sums. In 𝕊, 0 = f(1 + (−1)) forces f(−1) = −1, and 1 ⊞ 1 = {1} says that sums of positive elements are positive. The work is in checking the axioms; 𝕊 is Krasner's quotient of ℝ by the positive numbers (our own).

**Paper or page:** [Geometry of hyperfields](https://arxiv.org/abs/1707.09348). It says: “We then prove that; (1) when H is the Krasner hyperfield, X(H) is homeomorphic to the underlying space of X, (2) when H is the tropical hyperfield and X is of finite type over a complete non-Archimedean valued field k, X(H) is homeomorphic to the underlying space of the Berkovich analytificaiton X<sup>an</sup> of X, and (3) when H is the hyperfield of signs, X(H) is homeomorphic to the underlying space of the real scheme X<sub>r</sub> associated with X.”

**Sources:**

- [A. Connes and C. Consani, The hyperring of adèle classes, J. Number Theory 131 (2011), 159–194](https://doi.org/10.1016/j.jnt.2010.09.001)
- [M. Baker and N. Bowler, Matroids over partial hyperstructures, Adv. Math. 343 (2019), 821–863](https://doi.org/10.1016/j.aim.2018.12.004)
