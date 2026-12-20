### Unique left and right quotients define nonassociative division algebras

**Remember:** Unique solvability of bx = a and yb = a defines division without associativity, limiting real dims to 1, 2, 4, 8.

*True by definition.* Rank \#624. MSC 17A35 (Nonassociative division algebras). arXiv math.RA. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A nonzero (not necessarily associative or unital) algebra D over a field is a division algebra if for every a ∈ D and nonzero b ∈ D there exist unique x, y ∈ D solving bx = a and yb = a.

**Problem.** By the Bott–Milnor–Kervaire theorem, every finite-dimensional real division algebra has dimension 1, 2, 4, or 8, and every commutative finite-dimensional real division algebra has dimension 1 or 2.

**How the definition helps.** Formulating division via bijectivity of L<sub>b</sub> and R<sub>b</sub> avoids needing multiplicative inverses or a unit, and immediately yields n − 1 linearly independent tangent vector fields on S<sup>n−1</sup> (parallelizability) (our own). The deep topological work is Adams's Hopf invariant one theorem showing S<sup>n−1</sup> is parallelizable only for n = 1, 2, 4, 8 (our own).

**Wikipedia:** [Division algebra](https://en.wikipedia.org/wiki/Division_algebra). It says: “Formally, suppose that D is a non-zero algebra over a field. Then D is a division algebra if, for every element a in D and every non-zero element b in D, there exists precisely one element x in D with a = bx and precisely one element y in D such that a = yb. In fact, every finite-dimensional real commutative division algebra is either 1- or 2-dimensional.”

**Sources:**

- R. Bott and J. Milnor, On the parallelizability of the spheres, Bull. AMS (1958)

### The associator and Teichmüller identity organize all nonassociative laws

**Remember:** Defining \[x,y,z\] = (xy)z − x(yz) yields the five-term Teichmüller identity, unifying nucleus and alternative laws.

*True by definition.* Rank \#5397. MSC 17A01 (General theory of nonassociative rings and algebras). arXiv math.RA. Level 1: early undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a nonassociative ring or algebra R, the associator is the trilinear map \[x, y, z\] = (xy)z − x(yz). It vanishes identically if and only if R is associative.

**Problem.** In any nonassociative ring, the associator obeys Teichmüller's identity w\[x,y,z\] + \[w,x,y\]z = \[wx,y,z\] − \[w,xy,z\] + \[w,x,yz\], from which the nucleus is an associative subring.

**How the definition helps.** Expanding both sides of Teichmüller's identity cancels all ten parenthesized four-factor terms directly (our own). Once packaged as a trilinear error map, vanishing conditions on \[x,y,z\] immediately classify associative, alternative, flexible, and pre-Lie algebras; the hard work lies in deriving higher-degree consequences of those associator symmetries.

**Wikipedia:** [Associator](https://en.wikipedia.org/wiki/Associator). It says: “For a non-associative ring or algebra R, the associator is the multilinear map \[⋅,⋅,⋅\]:R×R×R→R given by \[x,y,z\]=(xy)z−x(yz). Just as the commutator \[x,y\]=xy−yx measures the degree of non-commutativity, the associator measures the degree of non-associativity of R. For an associative ring or algebra the associator is identically zero. The associator in any ring obeys the identity w\[x,y,z\]+\[w,x,y\]z=\[wx,y,z\]−\[w,xy,z\]+\[w,x,yz\].”

**Sources:**

- R. D. Schafer, An Introduction to Nonassociative Algebras (1966)

### Gradings work without associativity, bringing degree induction to every algebra

**Remember:** Decomposing A = ⨁ A<sub>i</sub> with A<sub>i</sub> A<sub>j</sub> ⊆ A<sub>i+j</sub> needs no associativity, stratifying every algebra by degree.

*True by definition.* Rank \#8230. MSC 17A60 (Structure theory for nonassociative algebras), 17B70. arXiv math.RA. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A grading of a (possibly nonassociative) ring or algebra A by a monoid Γ is a direct-sum decomposition A = ⨁<sub>i ∈ Γ</sub> A<sub>i</sub> such that A<sub>i</sub> A<sub>j</sub> ⊆ A<sub>i+j</sub> for all i, j ∈ Γ.

**Problem.** Because associativity is never used in defining a grading, root-space decompositions, Peirce decompositions, superalgebras, and free-algebra degree filtrations all operate uniformly in nonassociative algebra.

**How the definition helps.** Tracking homogeneous degrees separates products into graded slices without ever re-parenthesizing factors (our own). Homogeneous ideals, derivations, and finite-dimensional weight-space arguments then work directly; the hard work lies in proving that a given algebra admits a fine grading (such as a Cartan or Peirce grading) (our own).

**Wikipedia:** [Graded ring](https://en.wikipedia.org/wiki/Graded_ring). It says: “In mathematics, in particular abstract algebra, a graded ring is a ring such that the underlying additive group is a direct sum of abelian groups Ri such that RiRj⊆Ri+j. The associativity is not important (in fact not used at all) in the definition of a graded ring; hence, the notion applies to non-associative algebras as well; e.g., one can consider a graded Lie algebra.”

**Sources:**

- A. Elduque and M. Kochetov, Gradings on Simple Lie Algebras (2013)

### Full binary trees realize the free magma counted by Catalan numbers

**Remember:** Modeling parenthesizations as full binary trees makes root-joining the free magma counted by Catalan numbers.

*True by definition.* Rank \#2309. MSC 17A50 (Free nonassociative algebras), 05C05. arXiv math.RA, math.CO. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The free magma M<sub>X</sub> on a set X is the set of full binary trees whose leaves are labeled by elements of X, with binary product given by joining two trees at a new root.

**Problem.** Every map f: X → N into any magma extends uniquely to a magma homomorphism M<sub>X</sub> → N, and the number of distinct degree-n parenthesizations on one generator is the (n − 1)-th Catalan number.

**How the definition helps.** A full binary tree uniquely records the exact binary split at the root into left and right subtrees, so defining a homomorphism recursively on tree height is completely unobstructed (our own). Counting full binary trees with n leaves immediately gives the Catalan recurrence C<sub>n−1</sub> (our own).

**Wikipedia:** [Magma (algebra)](https://en.wikipedia.org/wiki/Magma_%28algebra%29). It says: “MX is essentially the set of non-associative words on X with parentheses retained. It can also be viewed as the magma of full binary trees with leaves labelled by elements of X. The operation is that of joining trees at the root. A free magma MX on a set X has the universal property that if f:X→N is a function from X to any magma N, then there is a unique extension of f to a morphism of magmas f′:MX→N.”

**Sources:**

- N. Bourbaki, Algebra I, Ch. 1 (1974)

### Intersecting commutant and nucleus makes the center associative and commutative

**Remember:** Defining the center as commutant intersected with nucleus forces it to be a commutative associative subalgebra.

*True by definition.* Rank \#8591. MSC 17A01 (General theory of nonassociative rings and algebras). arXiv math.RA. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The center Z(A) of a nonassociative algebra A is the set of elements that both commute and associate with every element of A, namely the intersection of the commutant C(A) = {n ∈ A : nr = rn} with the nucleus N(A).

**Problem.** The center of any nonassociative algebra is a commutative associative subalgebra, and for elements of C(A) vanishing of two of \[n,A,A\], \[A,n,A\], \[A,A,n\] forces the third to vanish.

**How the definition helps.** Because the nucleus is already an associative subalgebra and elements of Z(A) commute with all of A, products of central elements automatically associate and commute (our own). Commuting n past products permutes the slots of \[n,a,b\], so two zero associators imply the third (our own); checking that Z(A) is a field when A is simple takes a short ideal argument.

**Wikipedia:** [Non-associative algebra](https://en.wikipedia.org/wiki/Non-associative_algebra). It says: “The center of A is the set of elements that commute and associate with everything in A, that is the intersection of C(A)={n∈A \| nr=rn∀r∈A} with the nucleus. It turns out that for elements of C(A) it is enough that two of the sets (\[n,A,A\],\[A,n,A\],\[A,A,n\]) are {0} for the third to also be the zero set.”

**Sources:**

- R. D. Schafer, An Introduction to Nonassociative Algebras (1966)

### Power associativity gives unambiguous exponent laws

**Remember:** An algebra is power-associative when each single element generates an associative subalgebra, giving xᵐxⁿ = xᵐ⁺ⁿ.

*Rules out counterexamples.* Rank \#8287. MSC 17A05 (Power-associative rings). arXiv math.RA. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** An algebra, not assumed associative, is power-associative if each single element generates an associative subalgebra. So every way to bracket a product of n copies of x gives the same element, written xⁿ.

**Problem.** In a power-associative algebra, xᵐxⁿ = xᵐ⁺ⁿ for all positive integers m and n.

**How the definition helps.** All powers of x lie in an associative subalgebra, where regrouping gives xᵐxⁿ = xᵐ⁺ⁿ (our own). The third-power test alone fails in the commutative algebra with basis e,f,g, ee = f, ff = g and all other basis products zero. Commutativity gives (xx)x = x(xx), but (ee)(ee) = g while e(e(ee)) = 0 (our own).

**nLab:** [power-associative algebra](https://ncatlab.org/nlab/show/power-associative+algebra). It says: “it may be that all possible ways of parenthesizing the expression for xⁿ are equal.”

**Sources:** none listed.

### The nucleus of a nonassociative algebra is an associative subalgebra

**Remember:** Elements whose associators (n,x,y), (x,n,y), (x,y,n) vanish automatically form an associative subalgebra.

*True by definition.* Rank \#8203. MSC 17A01 (General theory of nonassociative rings and algebras). arXiv math.RA. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In a nonassociative algebra A, the associator is (x, y, z) = (xy)z − x(yz). The nucleus N(A) consists of all elements n in A with (n, x, y) = (x, n, y) = (x, y, n) = 0 for all x, y in A.

**Problem.** For every nonassociative algebra A, the nucleus N(A) is closed under multiplication and hence forms an associative subalgebra of A.

**How the definition helps.** By the Teichmüller identity a(b,c,d) + (a,b,c)d = (ab,c,d) − (a,bc,d) + (a,b,cd), setting any two arguments in N(A) kills four of the five terms and forces the remaining associator with a product mn to vanish (our own). Associativity on N(A) holds by definition (our own).

**Wikipedia:** [Associator](https://en.wikipedia.org/wiki/Associator). It says: “The nucleus is the set of elements that associate with all others ... The nucleus is an associative subring of R.”

**Sources:**

- Richard D. Schafer, An Introduction to Nonassociative Algebras (1966)

### Jacobi as a derivation rule makes the adjoint map a homomorphism

**Remember:** Writing Jacobi as \[x,\[a,b\]\] = \[\[x,a\],b\] + \[a,\[x,b\]\] makes ad<sub>x</sub> = \[x,−\] a derivation and a Lie map.

*True by definition.* Rank \#346. MSC 17B01 (Identities, free Lie (super)algebras), 17B10. arXiv math.RA, math.RT. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Lie bracket is bilinear and alternating and obeys the product rule \[x,\[a,b\]\] = \[\[x,a\],b\] + \[a,\[x,b\]\], so each adₓ = \[x,−\] is a derivation.

**Problem.** The map x ↦ adₓ preserves brackets, using the commutator AB − BA as the bracket of operators.

**How the definition helps.** Move the last term left: \[x,\[a,b\]\] − \[a,\[x,b\]\] = \[\[x,a\],b\], which reads (adₓ adₐ − adₐ adₓ)(b) = ad\_\[x,a\](b) (our own). That is exactly the claim (our own). For an alternating bracket this product rule is equivalent to the cyclic Jacobi identity (our own).

**nLab:** [Jacobi identity](https://ncatlab.org/nlab/show/Jacobi+identity). It says: “If the bracket \[−,−\] is skew-symmetric the Jacobi identity for all triples is equivalent to the Leibniz identity that for all x,a,b, the linear map adₓ = \[x,−\] : 𝔤 → 𝔤 is a derivation”

**Wikipedia:** [Adjoint representation](https://en.wikipedia.org/wiki/Adjoint_representation). It says: “This last identity says that ad is a Lie algebra homomorphism; i.e., a linear mapping that takes brackets to brackets.”

**Sources:** none listed.

### Commutators turn every associative algebra into a Lie algebra left-adjoint to U(𝔤)

**Remember:** Setting \[x, y\] = xy − yx turns any associative algebra into a Lie algebra A⁻ right-adjoint to universal enveloping U(𝔤).

*True by definition.* Rank \#80. MSC 17B60 (Lie (super)algebras associated with other structures (associative, Jordan, etc.)), 17B35. arXiv math.RA. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given any associative algebra A over a field F, its associated commutator Lie algebra A⁻ has the same underlying vector space with bracket \[x, y\] = xy − yx.

**Problem.** Associativity makes \[x, y\] = xy − yx automatically satisfy the Jacobi identity, the functor A ↦ A⁻ has the universal enveloping algebra U(𝔤) as its left adjoint, and for simple associative A (char ≠ 2) Herstein's theorem shows \[A, A\]/Z is simple as a Lie algebra.

**How the definition helps.** Expanding \[\[x, y\], z\] + cyclic produces twelve terms that cancel in six pairs purely from associativity (our own). Making A ↦ A⁻ a functor directly defines U(𝔤) as its left adjoint; Herstein's theorem transfers associative simplicity to \[A, A\] via commutator identities (our own).

**Wikipedia:** [Lie algebra](https://en.wikipedia.org/wiki/Lie_algebra). It says: “However, every associative algebra gives rise to a Lie algebra, consisting of the same vector space with the commutator Lie bracket, \[x,y\]=xy−yx. The functor that takes an associative algebra A over a field F to A as a Lie algebra (by \[X,Y\]:=XY−YX) has a left adjoint 𝔤↦U(𝔤), called the universal enveloping algebra.”

**Sources:**

- I. N. Herstein, Topics in Ring Theory (1969)

### Alternating brackets exclude a characteristic-two counterexample

**Remember:** Requiring \[x,x\] = 0 instead of \[x,y\] = −\[y,x\] keeps Lie brackets alternating even in characteristic 2.

*Rules out counterexamples. Confidence: medium.* Rank \#6311. MSC 17B01 (Identities, free Lie (super)algebras), 17B50. arXiv math.RA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A Lie bracket on a vector space is a bilinear operation \[x,y\] that is alternating and satisfies the Jacobi identity. Alternating means \[x,x\] = 0 for every x. The Jacobi identity is \[x,\[y,z\]\] + \[y,\[z,x\]\] + \[z,\[x,y\]\] = 0.

**Problem.** Every Lie bracket is anticommutative, that is, \[x,y\] = −\[y,x\]. In characteristic two, anticommutativity and the Jacobi identity do not make a bilinear bracket a Lie bracket.

**How the definition helps.** Expanding \[x+y,x+y\] = 0 gives \[x,y\] = −\[y,x\] (our own). The converse fails in characteristic two: over the two-element field with basis e,f, set \[e,e\] = f and all other basis brackets zero. This bracket is symmetric, hence anticommutative, and all nested brackets vanish, so Jacobi holds, but \[e,e\] ≠ 0 (our own).

**Wikipedia:** [Lie algebra](https://en.wikipedia.org/wiki/Lie_algebra). It says: “If the field does not have characteristic 2, then anticommutativity implies the alternating property, since it implies \[x,x\]=−\[x,x\].”

**Paper or page:** [Lie Algebra is Anticommutative](https://proofwiki.org/wiki/Lie_Algebra_is_Anticommutative). It says: “Let L be a Lie algebra. Then L is anticommutative:”

**Sources:** none listed.

### Hurwitz's composition norm restricts real unital algebras to dimensions 1, 2, 4, 8

**Remember:** A multiplicative positive-definite norm N(xy) = N(x)N(y) on a unital real algebra leaves only ℝ, ℂ, ℍ, and 𝕆.

*Rules out counterexamples.* Rank \#2106. MSC 17A75 (Composition algebras), 11E25. arXiv math.RA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real Hurwitz (normed composition) algebra is a finite-dimensional unital nonassociative real algebra equipped with a positive-definite quadratic form N obeying N(xy) = N(x)N(y) for all x, y.

**Problem.** Hurwitz's theorem (1923) proves that every real Hurwitz algebra is isomorphic to ℝ, ℂ, ℍ, or 𝕆, proving that bilinear sum-of-squares identities exist only in dimensions 1, 2, 4, and 8.

**How the definition helps.** Polarizing N(xy) = N(x)N(y) builds orthogonal Cayley–Dickson doubling steps starting from ℝ; after dimension 8, the nonassociativity of 𝕆 breaks the orthogonality required to double again without null vectors (our own). Framing the sums-of-squares identity as a composition algebra turns Hurwitz's algebraic problem into clean Euclidean induction (our own).

**Wikipedia:** [Hurwitz's theorem (composition algebras)](https://en.wikipedia.org/wiki/Hurwitz%27s_theorem_%28composition_algebras%29). It says: “The theorem states that if the quadratic form defines a homomorphism into the positive real numbers on the non-zero part of the algebra, then the algebra must be isomorphic to the real numbers, the complex numbers, the quaternions, or the octonions, and that there are no other possibilities. Hurwitz's theorem implies that multiplicative formulas for sums of squares can only occur in 1, 2, 4 and 8 dimensions.”

**Sources:**

- A. Hurwitz, Über die Komposition der quadratischen Formen, Math. Ann. (1923)

### Derivations of any nonassociative algebra always form a Lie algebra under commutator

**Remember:** Maps obeying D(xy) = D(x)y + xD(y) close under commutator without associativity, yielding Der(A).

*True by definition.* Rank \#240. MSC 17A36 (Automorphisms, derivations, other operators (nonassociative rings and algebras)), 17B40. arXiv math.RA. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A K-derivation of a possibly nonassociative K-algebra A is a K-linear map D: A → A obeying the Leibniz rule D(xy) = D(x)y + xD(y) for all x, y ∈ A.

**Problem.** For every nonassociative algebra A, the space Der<sub>K</sub>(A) of all derivations is a Lie algebra under the commutator \[D<sub>1</sub>, D<sub>2</sub>\] = D<sub>1</sub> D<sub>2</sub> − D<sub>2</sub> D<sub>1</sub>, and represents the tangent space of Aut(A) via dual numbers 1 + εD.

**How the definition helps.** Expanding \[D<sub>1</sub>, D<sub>2</sub>\](xy) cancels the cross terms D<sub>1</sub>(x)D<sub>2</sub>(y) and D<sub>2</sub>(x)D<sub>1</sub>(y) using only bilinearity of multiplication, never touching associativity (our own). Similarly, (1 + εD)(xy) ≡ (1 + εD)(x)(1 + εD)(y) mod ε² equates derivations with infinitesimal automorphisms; computing Der<sub>K</sub>(A) explicitly (such as Der(𝕆) = 𝔤<sub>2</sub>) carries the remaining work (our own).

**Wikipedia:** [Lie algebra](https://en.wikipedia.org/wiki/Lie_algebra). It says: “For an algebra A over a field F, a derivation of A over F is a linear map D:A→A that satisfies the Leibniz rule D(xy)=D(x)y+xD(y) for all x,y∈A. (The definition makes sense for a possibly non-associative algebra.) Given two derivations D1 and D2, their commutator \[D1,D2\]:=D1D2−D2D1 is again a derivation. This operation makes the space DerF(A) of all derivations of A over F into a Lie algebra.”

**Sources:**

- R. D. Schafer, An Introduction to Nonassociative Algebras (1966)

### Cayley–Dickson doubling predicts which algebra law breaks at each step

**Remember:** Doubling via (a,b)(c,d) = (ac − d\*b, da + bc\*) builds ℝ, ℂ, ℍ, 𝕆, 𝕊 and tracks each lost identity.

*Makes the theorem clean to state or prove.* Rank \#2121. MSC 17A75 (Composition algebras), 17A35. arXiv math.RA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Given a real algebra A with involution x ↦ x\*, the Cayley–Dickson double A ⊕ A has multiplication (a, b)(c, d) = (ac − d\*b, da + bc\*) and conjugation (a, b)\* = (a\*, −b).

**Problem.** Iterating Cayley–Dickson doubling from ℝ produces ℂ, ℍ, 𝕆, and the sedenions 𝕊, systematically losing ordering, commutativity, associativity, and alternativity one step at a time.

**How the definition helps.** Each algebraic law of the double reduces directly to a weaker law on A via the product formula: commutativity requires trivial involution on A, associativity requires A commutative and associative, and alternativity requires A associative (our own). Thus the exact threshold where division fails at dimension 16 becomes a short calculation (our own).

**Wikipedia:** [Cayley–Dickson construction](https://en.wikipedia.org/wiki/Cayley%E2%80%93Dickson_construction). It says: “The symmetries of the real field disappear as the Cayley–Dickson construction is repeatedly applied: first losing order, then commutativity of multiplication, associativity of multiplication, and finally alternativity.”

**Sources:**

- Leonard E. Dickson, On quaternions and their generalization and the history of the eight square theorem, Ann. of Math. 20 (1919)
- John C. Baez, The octonions, Bull. Amer. Math. Soc. 39 (2002)

### Supercommutativity pairs even and odd elements via the Koszul parity sign

**Remember:** Grading A = A<sub>0</sub> ⊕ A<sub>1</sub> with yx = (−1)<sup>\|x\|\|y\|</sup>xy unites polynomial and exterior algebras in one supercommutative framework.

*True by definition.* Rank \#4753. MSC 17A70 (Superalgebras). arXiv math.RA, math.QA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A superalgebra over K is a ℤ<sub>2</sub>-graded algebra A = A<sub>0</sub> ⊕ A<sub>1</sub> with A<sub>i</sub> A<sub>j</sub> ⊆ A<sub>i+j mod 2</sub>. It is supercommutative if yx = (−1)<sup>\|x\|\|y\|</sup> xy for all homogeneous elements x, y.

**Problem.** Both symmetric polynomial algebras and exterior Grassmann algebras become commutative objects in the monoidal category of supermodules, allowing supergeometry and Grassmann envelopes to reduce super-identities to ordinary ones.

**How the definition helps.** Absorbing the sign (−1)<sup>\|x\|\|y\|</sup> into the symmetry isomorphism of super vector spaces makes every commutative-algebra construction (such as derivations, tensor products, and supercenters) transfer mechanically to odd variables (our own). Careful tracking of sign conventions and characteristic 2 edge cases carries the remaining work (our own).

**Wikipedia:** [Superalgebra](https://en.wikipedia.org/wiki/Superalgebra). It says: “A superalgebra over K is a K-module A with a direct sum decomposition A=A0⊕A1 together with a bilinear multiplication A×A→A such that AiAj⊆Ai+j where the subscripts are read modulo 2. yx=(−1)\|x\|\|y\|xy for all homogeneous elements x and y of A. For this reason, commutative superalgebras are often called supercommutative in order to avoid confusion.”

**Sources:**

- P. Deligne and J. W. Morgan, Notes on Supersymmetry, Quantum Fields and Strings (1999)

### Parenthesized monomials build the free algebra whose subalgebras are all free

**Remember:** Taking all parenthesized words as a basis creates the free nonassociative algebra, whose subalgebras are all free (Kurosh).

*True by definition.* Rank \#3022. MSC 17A50 (Free nonassociative algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The free nonassociative algebra K{X} on a set X has as basis all nonassociative monomials—finite formal products of elements of X keeping full parenthesization—with product (u)(v).

**Problem.** Kurosh's subalgebra theorem (1947) states that every subalgebra of a free nonassociative algebra over a field is itself a free nonassociative algebra.

**How the definition helps.** Because no associative or commutative rewritings ever identify distinct parenthesizations, degrees add strictly without cancellation on top-degree terms (our own). Kurosh's proof uses this clean degree grading to extract an inductively minimal free generating set of any subalgebra, analogous to Nielsen–Schreier for free groups (our own).

**Wikipedia:** [Non-associative algebra](https://en.wikipedia.org/wiki/Non-associative_algebra). It says: “The free non-associative algebra on a set X over a field K is defined as the algebra with basis consisting of all non-associative monomials, finite formal products of elements of X retaining parentheses. The product of monomials u, v is just (u)(v). Kurosh proved that every subalgebra of a free non-associative algebra is free.”

**Sources:**

- A. G. Kurosh, Non-associative free algebras and free products of algebras, Mat. Sb. (1947)

### The multiplication algebra turns nonassociative ideals into associative submodules

**Remember:** Generating M(A) ⊆ End<sub>K</sub>(A) by all L(a) and R(a) turns two-sided ideals of A into ordinary associative M(A)-submodules.

*True by definition.* Rank \#4391. MSC 17A01 (General theory of nonassociative rings and algebras), 17A60. arXiv math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a nonassociative K-algebra A, let L(a)(x) = ax and R(a)(x) = xa in End<sub>K</sub>(A). The multiplication algebra (or associative enveloping algebra) M(A) is the associative subalgebra of End<sub>K</sub>(A) generated by all L(a) and R(a).

**Problem.** Two-sided ideals of any nonassociative algebra A are precisely the M(A)-submodules of A, so A is simple (with A² ≠ 0) if and only if A is an irreducible M(A)-module.

**How the definition helps.** Invariance under all left and right multiplications L(a), R(a) is literally the definition of a two-sided ideal, and it extends by linearity and composition to the associative algebra M(A) they generate (our own). The hard work moves into analyzing M(A) using associative representation theory such as Schur's lemma and Jacobson density (our own).

**Wikipedia:** [Non-associative algebra](https://en.wikipedia.org/wiki/Non-associative_algebra). It says: “There are linear maps L and R attached to each element a of an algebra A: L(a):x↦ax; R(a):x↦xa . Here each element L(a),R(a) is regarded as an element of EndK(A). The associative enveloping algebra or multiplication algebra of A is the sub-associative algebra of EndK(A) generated by the left and right linear maps L(a),R(a).”

**Sources:**

- A. A. Albert, Structure of Algebras (1939)
- R. D. Schafer, An Introduction to Nonassociative Algebras (1966)

### Sub-multiplicative norms make products continuous and drive Banach division theorems

**Remember:** Imposing ‖xy‖ ≤ ‖x‖‖y‖ makes resolvents analytic, forcing complex Banach division algebras to equal ℂ.

*True by definition.* Rank \#5053. MSC 17A80 (Valued algebras), 46H70. arXiv math.RA, math.FA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A normed algebra is a (possibly nonassociative) algebra A over ℝ or ℂ with a vector-space norm obeying ‖xy‖ ≤ ‖x‖‖y‖ (and typically ‖1‖ = 1); if complete, it is a Banach algebra (and if ‖xy‖ = ‖x‖‖y‖, an absolute-valued algebra).

**Problem.** By the Gelfand–Mazur theorem, the only complex associative Banach division algebra is ℂ and the only real ones are ℝ, ℂ, and ℍ (while Urbanik–Wright shows unital real absolute-valued nonassociative algebras are ℝ, ℂ, ℍ, 𝕆).

**How the definition helps.** Sub-multiplicativity guarantees joint continuity of multiplication and analyticity of the resolvent (λ1 − a)⁻¹ (our own). If every nonzero element is invertible, Liouville's theorem forces some λ1 − a to be singular, hence zero, giving a = λ1 immediately; the nonassociative absolute-valued case uses power-associativity and Hurwitz's theorem (our own).

**Wikipedia:** [Gelfand–Mazur theorem](https://en.wikipedia.org/wiki/Gelfand%E2%80%93Mazur_theorem). It says: “The theorem follows from the fact that the spectrum of any element of a complex Banach algebra is nonempty: for every element a of a complex Banach algebra A there is some complex number λ such that λ1−a is not invertible. This is a consequence of the complex-analyticity of the resolvent function. By assumption, λ1−a=0. So a=λ⋅1. This gives an isomorphism from A to ℂ.”

**Sources:**

- K. Urbanik and F. B. Wright, Absolute-valued algebras, Proc. AMS (1960)

### The centroid turns every simple algebra into a central simple algebra over a field

**Remember:** Defining the centroid Γ(A) as the centralizer of M(A) in End<sub>K</sub>(A) makes Γ(A) a field for every simple algebra.

*True by definition.* Rank \#6935. MSC 17A01 (General theory of nonassociative rings and algebras), 17A60. arXiv math.RA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The centroid Γ(A) of a nonassociative K-algebra A is the centralizer of its multiplication algebra M(A) inside End<sub>K</sub>(A), i.e., linear maps commuting with every L(a) and R(a). An algebra A is central if Γ(A) = K·id.

**Problem.** The centroid of a simple nonassociative algebra (with A² ≠ 0) is a field, and A becomes a central simple algebra over Γ(A) that stays simple after any scalar extension of Γ(A).

**How the definition helps.** Because Γ(A) = End<sub>M(A)</sub>(A) and simplicity of A means A is an irreducible M(A)-module, Schur's lemma immediately makes Γ(A) a division ring (our own). Commutativity of Γ(A) follows from A² = A via γ(δ(ab)) = γ(a)δ(b) = δ(γ(a)b) = δ(γ(ab)) (our own); the remaining work is checking scalar-extension stability via density.

**Wikipedia:** [Non-associative algebra](https://en.wikipedia.org/wiki/Non-associative_algebra). It says: “The centroid of A is the centraliser of the enveloping algebra in the endomorphism algebra EndK(A). An algebra is central if its centroid consists of the K-scalar multiples of the identity.”

**Sources:**

- N. Jacobson, Lie Algebras (1962)
- R. D. Schafer, An Introduction to Nonassociative Algebras (1966)

### Anisotropic composition norms force finite-dimensional division

**Remember:** A multiplicative norm N(xy) = N(x)N(y) vanishing only at 0 rules out zero divisors, forcing division.

*Rules out counterexamples.* Rank \#5524. MSC 17A75 (Composition algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A unital composition algebra over a field has an identity and a nondegenerate quadratic norm N with N(xy) = N(x)N(y). The norm is anisotropic if only zero has norm zero.

**Problem.** In a finite-dimensional composition algebra with anisotropic norm, multiplication by any nonzero element is invertible on both sides.

**How the definition helps.** If x and y are nonzero, then N(xy) = N(x)N(y) ≠ 0, so xy ≠ 0 (our own). Left and right multiplication by a nonzero element are therefore injective, hence invertible in finite dimension. Without anisotropy this fails: in 2×2 matrices with the determinant as norm, the diagonal matrices diag(1,0) and diag(0,1) multiply to zero (our own).

**nLab:** [composition algebra](https://ncatlab.org/nlab/show/composition+algebra). It says: “A fundamental dichotomy is whether or not the composition algebra has zero divisors, i.e., elements v such that N(v) = 0.”

**Sources:** none listed.

### Simple rings have a field center, reducing simplicity to central simple algebras

**Remember:** Having no nontrivial two-sided ideals forces the center of a simple algebra to be a field over which it is central simple.

*True by definition.* Rank \#1171. MSC 17A60 (Structure theory for nonassociative algebras), 16K20. arXiv math.RA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A nonzero ring or algebra A (with A² ≠ 0) is simple if its only two-sided ideals are {0} and A.

**Problem.** The center of a simple unital ring (and the centroid of any simple nonassociative algebra) is a field, making every simple algebra an algebra over a field.

**How the definition helps.** For any nonzero central element z, the principal ideal zA is nonzero and two-sided, so simplicity forces zA = A and hence produces a multiplicative inverse of z inside the center (our own). The harder classification work is then classifying central simple algebras over a fixed field (our own).

**Wikipedia:** [Simple ring](https://en.wikipedia.org/wiki/Simple_ring). It says: “In mathematics, a simple ring is a non-zero ring that has no two-sided ideals besides the zero ideal and itself. In particular, a commutative ring is a simple ring if and only if it is a field. The center of a simple ring is necessarily a field. It follows that a simple ring is an associative algebra over this field. It is then called a simple algebra over this field.”

**Sources:**

- R. D. Schafer, An Introduction to Nonassociative Algebras (1966)

### Isotropic composition norms yield one unique split algebra in dimensions 2, 4, 8

**Remember:** Allowing a null vector N(v) = 0 splits composition algebras into unique forms K⊕K, M<sub>2</sub>(K), and split octonions.

*True by definition.* Rank \#4095. MSC 17A75 (Composition algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A composition algebra (A, N) over a field K is called split if its multiplicative quadratic norm N is isotropic (admits a nonzero null vector v with N(v) = 0); otherwise it is a composition division algebra.

**Problem.** Over any field K, there is a unique split composition algebra in each of dimensions 2, 4, and 8 (K ⊕ K, M<sub>2</sub>(K), and the split octonions), and over ℝ the octonions and split-octonions are the only two 8-dimensional composition algebras.

**How the definition helps.** An isotropic norm forces hyperbolic planes in the Cayley–Dickson doubling, fixing the doubling scalar to +1 and erasing all arithmetic dependence on K (our own). Over algebraically closed fields every norm of dimension ≥ 2 is isotropic, leaving just four composition algebras total (our own).

**Wikipedia:** [Composition algebra](https://en.wikipedia.org/wiki/Composition_algebra). It says: “A composition algebra (A, ∗, N) is either a division algebra or a split algebra, depending on the existence of a non-zero v in A such that N(v) = 0, called a null vector. When there is a non-zero null vector, N is an isotropic quadratic form, and "the algebra splits".”

**Sources:**

- T. A. Springer and F. D. Veldkamp, Octonions, Jordan Algebras and Exceptional Groups (2000)

### The flexible identity (xy)x = x(yx) survives every step of Cayley–Dickson doubling

**Remember:** Demanding a(ba) = (ab)a makes outer associator swaps negate \[x,y,z\] and survives every Cayley–Dickson doubling.

*True by definition.* Rank \#7428. MSC 17A20 (Flexible algebras), 17A75. arXiv math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A nonassociative algebra is flexible if it obeys a(ba) = (ab)a for all a, b, equivalently \[a, b, a\] = 0 or L(a)R(a) = R(a)L(a).

**Problem.** Every commutative, associative, alternative, Lie, Jordan, and Cayley–Dickson algebra (including sedenions and all higher doublings) is flexible, and in characteristic ≠ 2 flexibility is equivalent to \[x, y, z\] = −\[z, y, x\].

**How the definition helps.** Linearizing \[x + z, y, x + z\] = 0 immediately gives \[x, y, z\] + \[z, y, x\] = 0, unifying commutative and alternative laws under one left–right symmetry (our own). Schafer's induction checks that Cayley–Dickson doubling preserves flexibility even after alternativity fails at dimension 16 (our own).

**Wikipedia:** [Flexible algebra](https://en.wikipedia.org/wiki/Flexible_algebra). It says: “In mathematics, particularly abstract algebra, a binary operation • on a set is flexible if it satisfies the flexible identity: a∙(b∙a)=(a∙b)∙a for any two elements a and b of the set. Every commutative or associative operation is flexible, so flexibility becomes important for binary operations that are neither commutative nor associative, e.g. for the multiplication of sedenions, which are not even alternative. In 1954, Richard D. Schafer examined the algebras generated by the Cayley–Dickson process over a field and showed that they satisfy the flexible identity.”

**Sources:**

- R. D. Schafer, On the algebras formed by the Cayley–Dickson process, Amer. J. Math. (1954)

### Two low-degree associator laws force full power-associativity in characteristic zero

**Remember:** Checking just \[x,x,x\] = 0 and \[x²,x,x\] = 0 in characteristic zero guarantees every power xⁿ is parenthesization-free.

*True by definition.* Rank \#4505. MSC 17A05 (Power-associative rings). arXiv math.RA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An algebra is power-associative if every single element generates an associative subalgebra, so xᵐxⁿ = xᵐ⁺ⁿ for all positive integers m, n regardless of parenthesization.

**Problem.** Albert's theorem (1948) states that over a field of characteristic zero, an algebra is power-associative if and only if it satisfies the two degree-3 and degree-4 identities \[x, x, x\] = 0 and \[x², x, x\] = 0.

**How the definition helps.** Power-associativity visibly implies \[x,x,x\] = 0 and \[x²,x,x\] = 0 as special cases of degrees 3 and 4 (our own). Albert's theorem moves all the work into linearizing \[x²,x,x\] = 0 (requiring division by 2, 3, and 5) and inducting on m + n to show xᵐxⁿ = xᵐ⁺ⁿ (our own).

**Wikipedia:** [Power associativity](https://en.wikipedia.org/wiki/Power_associativity). It says: “Over a field of characteristic 0, an algebra is power-associative if and only if it satisfies \[x,x,x\]=0 and \[x2,x,x\]=0, where \[x,y,z\]:=(xy)z−x(yz) is the associator (Albert 1948).”

**Sources:**

- A. A. Albert, Power-associative rings, Trans. AMS (1948)

### Orthogonal binary cross products exist only in dimensions 3 and 7 via ℍ and 𝕆

**Remember:** Requiring a × b to be orthogonal to a, b with area norm restricts binary cross products to ℝ³ and ℝ⁷ via ℍ and 𝕆.

*Rules out counterexamples.* Rank \#6858. MSC 17A42 (Other n-ary compositions (n ≥ 3)), 17A75. arXiv math.RA, math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A binary vector cross product on ℝⁿ is an alternating bilinear map a × b that is orthogonal to both a and b and satisfies ‖a × b‖² = ‖a‖²‖b‖² − (a · b)²; k-fold cross products generalize this to k-ary alternating volume-preserving maps.

**Problem.** Nonzero binary vector cross products exist only on ℝ³ (from imaginary quaternions, obeying Jacobi) and ℝ⁷ (from imaginary octonions, non-Jacobi), while ternary cross products exist on ℝ⁴ and ℝ⁸.

**How the definition helps.** Adjoining a scalar unit e<sub>0</sub> to ℝⁿ with multiplication (α, a)(β, b) = (αβ − a·b, αb + βa + a × b) converts any binary cross product into a composition algebra on ℝ<sup>n+1</sup> (our own). Hurwitz's theorem then immediately restricts n + 1 to 4 or 8, so n ∈ {3, 7} (our own).

**Wikipedia:** [Seven-dimensional cross product](https://en.wikipedia.org/wiki/Seven-dimensional_cross_product). It says: “The seven-dimensional cross product has the same relationship to the octonions as the three-dimensional product does to the quaternions. The seven-dimensional cross product is one way of generalizing the cross product to dimensions other than three dimensions, and it is the only other bilinear product of two vectors that is vector-valued, orthogonal, and has the same magnitude as in the 3D case.”

**Sources:**

- R. B. Brown and A. Gray, Vector cross products, Comment. Math. Helv. (1967)

### The Leibniz identity keeps right multiplication a derivation without skew-symmetry

**Remember:** Keeping \[\[a,b\],c\] = \[a,\[b,c\]\] + \[\[a,c\],b\] while dropping skew-symmetry preserves Engel's theorem and lifts Lie homology.

*True by definition.* Rank \#7199. MSC 17A32 (Leibniz algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A (right) Leibniz (or Loday) algebra over a commutative ring R is an R-module L with a bilinear bracket satisfying \[\[a, b\], c\] = \[a, \[b, c\]\] + \[\[a, c\], b\], i.e., every right multiplication \[−, c\] is a derivation.

**Problem.** Every Lie algebra is a Leibniz algebra, and dropping skew-symmetry preserves Engel's nilpotency theorem and a Levi–Malcev decomposition while lifting Chevalley–Eilenberg homology to non-alternating tensor chains.

**How the definition helps.** Writing the Jacobi identity as the derivation law for right multiplication isolates the exact algebraic property needed for adjoint nilpotency and boundary operators d² = 0 without requiring \[a, a\] = 0 (our own). The extra work lies in controlling the Leibniz kernel spanned by squares \[a, a\] (our own).

**Wikipedia:** [Leibniz algebra](https://en.wikipedia.org/wiki/Leibniz_algebra). It says: “In mathematics, a (right) Leibniz algebra, named after Gottfried Wilhelm Leibniz, sometimes called a Loday algebra, after Jean-Louis Loday, is a module L over a commutative ring R with a bilinear product \[ \_ , \_ \] satisfying the Leibniz identity \[\[a,b\],c\]=\[a,\[b,c\]\]+\[\[a,c\],b\]. In other words, right multiplication by any element c is a derivation. For instance, it has been shown that Engel's theorem still holds for Leibniz algebras and that a weaker version of the Levi–Malcev theorem also holds.”

**Sources:**

- J.-L. Loday, Une version non commutative des algèbres de Lie: les algèbres de Leibniz, Enseign. Math. (1993)

### Semifields drop associativity from division rings to build non-Desarguesian planes

**Remember:** A unital nonassociative division ring (semifield) has a loop of nonzero elements and coordinatizes non-Desarguesian planes.

*True by definition.* Rank \#8332. MSC 17A35 (Nonassociative division algebras), 51A40. arXiv math.RA, math.CO. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** In nonassociative algebra and projective geometry, a semifield is a unital nonassociative ring with both distributive laws whose nonzero elements form a loop under multiplication; for finite rings, having no zero divisors suffices.

**Problem.** Unlike finite associative division rings (which are fields by Wedderburn's theorem), proper finite nonassociative semifields exist starting at order 16 and coordinatize finite non-Desarguesian projective planes.

**How the definition helps.** In a finite ring with no zero divisors, left and right multiplications by nonzero elements are injective and hence bijective by pigeonhole, making division automatic (our own). Isotopy of semifields then corresponds exactly to isomorphism of their projective planes, shifting classification to autotopism groups (our own).

**Wikipedia:** [Semifield](https://en.wikipedia.org/wiki/Semifield). It says: “In projective geometry and finite geometry (MSC 51A, 51E, 12K10), a semifield is a nonassociative division ring with multiplicative identity element. More precisely, it is a nonassociative ring whose nonzero elements form a loop under multiplication. If S is finite, the last axiom in the definition above can be replaced with the assumption that there are no zero divisors, so that a⋅b = 0 implies that a = 0 or b = 0.”

**Sources:**

- D. E. Knuth, Finite semifields and projective planes, J. Algebra (1965)

### Sedenion zero divisors break division past dimension 8 and form the group G₂

**Remember:** Doubling the octonions gives the 16D sedenions, breaking alternativity and creating zero-divisor pairs forming G₂.

*Rules out counterexamples.* Rank \#5919. MSC 17A35 (Nonassociative division algebras), 17A75. arXiv math.RA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The sedenions 𝕊 form the 16-dimensional real algebra obtained by applying the Cayley–Dickson construction to the octonions 𝕆. They remain flexible and power-associative but lose alternativity and the composition norm.

**Problem.** Unlike 𝕆, the sedenions contain nonzero zero divisors, and Moreno's theorem identifies the manifold of pairs of norm-one sedenions multiplying to zero with the compact exceptional Lie group G₂.

**How the definition helps.** Nonassociativity of 𝕆 feeds directly into the Cayley–Dickson product formula for pairs of octonions, creating explicit null products such as (e<sub>1</sub> + e<sub>10</sub>)(e<sub>5</sub> + e<sub>14</sub>) = 0 (our own). Computing the action of Aut(𝕆) = G₂ on annihilator subspaces identifies the zero-divisor manifold with G₂ (our own).

**Wikipedia:** [Sedenion](https://en.wikipedia.org/wiki/Sedenion). It says: “The sedenions are obtained by applying the Cayley–Dickson construction to the octonions, which can be mathematically expressed as 𝕊=𝒞𝒟(𝕆,1). Unlike the octonions, the sedenions are not an alternative algebra. Moreno (1998) showed that the space of pairs of norm-one sedenions that multiply to zero is homeomorphic to the compact form of the exceptional Lie group G2.”

**Sources:**

- G. Moreno, The zero divisors of the Cayley–Dickson algebras over the real numbers, Bol. Soc. Mat. Mex. (1998)

### Left and right multiplications encode nonassociative laws as operator identities

**Remember:** Rewriting algebra axioms via L(a) and R(a) turns associativity, flexibility, and Jordan laws into operator commutations.

*True by definition.* Rank \#9927. MSC 17A01 (General theory of nonassociative rings and algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Assigning to each element a of an algebra A the linear operators L(a)x = ax and R(a)x = xa translates multiplication laws into equations in End<sub>K</sub>(A): associative means \[L(a), R(b)\] = 0, flexible means \[L(a), R(a)\] = 0, Jordan means \[L(a), R(a²)\] = 0, and alternative means L(a)² = L(a²) and R(a)² = R(a²).

**Problem.** Expressing identities in terms of L(a) and R(a) reduces eigenvalue, trace, and Peirce decompositions of nonassociative algebras to linear algebra inside End<sub>K</sub>(A).

**How the definition helps.** Evaluating each operator equation on an arbitrary element x immediately reproduces the defining polynomial identity (our own). Once written as commuting operators in End<sub>K</sub>(A), simultaneous eigenspace decompositions and spectral arguments apply directly; the real work is proving that the linearized operator relations close into finite-dimensional Lie or associative envelopes (our own).

**Wikipedia:** [Non-associative algebra](https://en.wikipedia.org/wiki/Non-associative_algebra). It says: “Some of the possible identities satisfied by non-associative algebras may be conveniently expressed in terms of the linear maps: Commutative: each L(a) is equal to the corresponding R(a); Associative: any L commutes with any R; Flexible: every L(a) commutes with the corresponding R(a); Jordan: every L(a) commutes with R(a2); Alternative: every L(a)2 = L(a2) and similarly for the right.”

**Sources:**

- R. D. Schafer, An Introduction to Nonassociative Algebras (1966)

### Monic quadratic extensions carry an intrinsic involution, trace, and norm

**Remember:** Quotienting R\[X\]/(X² − aX − b) gives an involution σ(z) = a − z, classifying 2D real algebras into three types.

*True by definition.* Rank \#7734. MSC 17A45 (Quadratic algebras (but not quadratic Jordan algebras)). arXiv math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A free quadratic algebra over a commutative ring R has the form S = R\[X\]/(X² − aX − b), equivalently S = R ⊕ Rz with z² = az + b, carrying the canonical involution σ(z) = a − z, trace tr(x) = x + σ(x), and norm N(x) = xσ(x).

**Problem.** Over ℝ, the discriminant a² + 4b classifies all free quadratic algebras into exactly three isomorphism types: complex numbers (&lt; 0), dual numbers (= 0), and split-complex numbers (&gt; 0).

**How the definition helps.** Completing the square shifts z to a traceless generator whose square is a real scalar, so the sign of a² + 4b immediately determines the isomorphism class (our own). More generally, any unital nonassociative quadratic (degree-2) algebra splits as K·1 ⊕ V via its trace linear form and quadratic norm (our own).

**Wikipedia:** [Quadratic algebra](https://en.wikipedia.org/wiki/Quadratic_algebra). It says: “An R-algebra of the form R\[X\]/(X2 − a X − b) where X2 − a X − b is a monic quadratic polynomial in R\[X\] and (X2 − a X − b) Is the ideal it generates, is a free quadratic algebra over R. If R is taken as the field of real numbers, then there are three isomorphism classes of ℝ\[X\]/(X2−aX−b): if a2 + 4 b = 0, the dual numbers if a2 + 4 b &gt; 0, the split-complex numbers if a2 + 4 b &lt; 0, the complex numbers.”

**Sources:**

- J. M. Osborn, Quadratic division algebras, Trans. AMS (1962)

### Killing squares gives every Leibniz algebra a universal Lie quotient

**Remember:** A Leibniz bracket obeys \[x,\[y,z\]\] = \[\[x,y\],z\] + \[y,\[x,z\]\]; modding out \[x,x\] gives its maximal Lie quotient.

*True by definition.* Rank \#9184. MSC 17A32 (Leibniz algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A left Leibniz algebra has a bilinear bracket for which each \[x,−\] obeys the product rule \[x,\[y,z\]\] = \[\[x,y\],z\] + \[y,\[x,z\]\]. Its Lie quotient divides out the span of all squares \[x,x\], so the bracket becomes alternating.

**Problem.** Every bracket-preserving linear map from a left Leibniz algebra to a Lie algebra factors uniquely through its Lie quotient.

**How the definition helps.** A map to a Lie algebra sends every square to zero, so it kills their span and factors uniquely through the quotient (our own). The span is an ideal: the rule gives \[\[x,x\],y\] = 0, and \[y,\[x,x\]\] = \[u,x\] + \[x,u\] with u = \[y,x\], a combination of squares. In the quotient the bracket alternates, so the product rule becomes Jacobi.

**nLab:** [Leibniz algebra](https://ncatlab.org/nlab/show/Leibniz+algebra). It says: “the maximal Lie algebra quotient”

**Sources:**

- [Jean-Louis Loday and Teimuraz Pirashvili. Universal enveloping algebras of Leibniz algebras and (co)homology (1993).](https://doi.org/10.1007/BF01445099)

### The Killing form turns solvability and semisimplicity into linear algebra

**Remember:** The trace pairing B(x,y) = tr(ad<sub>x</sub> ad<sub>y</sub>) is canonically invariant, detecting semisimplicity by nondegeneracy.

*Makes the theorem clean to state or prove.* Rank \#372. MSC 17B05 (Structure theory for Lie algebras and superalgebras), 17B20. arXiv math.RT, math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a finite-dimensional Lie algebra 𝔤, the Killing form is the symmetric bilinear form B(x, y) = tr(ad<sub>x</sub> ∘ ad<sub>y</sub>), where ad<sub>x</sub>(z) = \[x, z\].

**Problem.** Cartan's criteria (characteristic zero): 𝔤 is solvable if and only if B(𝔤, \[𝔤, 𝔤\]) = 0, and 𝔤 is semisimple if and only if B is nondegenerate.

**How the definition helps.** Cyclicity of trace makes B invariant—B(\[x,y\], z) = B(x, \[y,z\])—so the orthogonal complement of any ideal is again an ideal (our own). When B is nondegenerate, every ideal splits off by orthogonal complementation, reducing semisimplicity and direct-sum decomposition to linear algebra (our own).

**Wikipedia:** [Killing form](https://en.wikipedia.org/wiki/Killing_form). It says: “the trace of the composition of two such endomorphisms defines a symmetric bilinear form B(x,y) = trace(ad(x) ∘ ad(y)) ... The Cartan criterion states that a Lie algebra is semisimple if and only if the Killing form is non-degenerate.”

**Sources:**

- Élie Cartan, Sur la structure des groupes de transformations finis et continus (1894)
- James E. Humphreys, Introduction to Lie Algebras and Representation Theory (1972)

### Excluding abelian algebras from simple makes semisimple mean no abelian ideals

**Remember:** Requiring simple Lie algebras to be non-abelian makes semisimple mean both a direct sum of simples and rad(𝔤) = 0.

*Rules out counterexamples.* Rank \#210. MSC 17B20 (Simple, semisimple, reductive (super)algebras), 17B05. arXiv math.RA, math.RT. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A simple Lie algebra is a non-abelian Lie algebra whose only ideals are 0 and itself. A semisimple Lie algebra is a direct sum of simple ones, so no summand is the abelian line.

**Problem.** A finite-dimensional Lie algebra over a field of characteristic zero is a direct sum of simple algebras exactly when it has no nonzero abelian ideal. Equivalently, its Killing form (x,y) ↦ tr(adₓ adᵧ) is nondegenerate.

**How the definition helps.** Requiring nonabelian factors removes the one-dimensional algebra, which has no proper nonzero ideal but is an abelian ideal with zero Killing form (our own). The structure theorem equates direct sums of simples with having no nonzero solvable ideal, and a nonzero solvable ideal ends its derived series in a nonzero abelian ideal. Cartan’s criterion gives the Killing form equivalence (our own).

**Wikipedia:** [Simple Lie algebra](https://en.wikipedia.org/wiki/Simple_Lie_algebra), [Semisimple Lie algebra](https://en.wikipedia.org/wiki/Semisimple_Lie_algebra). It says: “In algebra, a simple Lie algebra is a Lie algebra that is non-abelian and contains no nonzero proper ideals.”

**Sources:** none listed.

### Terminating lower central series drives Engel's theorem for nilpotent Lie algebras

**Remember:** A Lie algebra is nilpotent when its iterated brackets 𝔤ᵏ = \[𝔤, 𝔤ᵏ⁻¹\] hit 0, matching Engel's nilpotent ad<sub>x</sub> test.

*Makes the theorem clean to state or prove.* Rank \#2432. MSC 17B30 (Solvable, nilpotent (super)algebras). arXiv math.RA, math.RT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The lower central series of a Lie algebra 𝔤 is 𝔤⁰ = 𝔤 and 𝔤ⁿ = \[𝔤, 𝔤ⁿ⁻¹\]. A Lie algebra 𝔤 is nilpotent if 𝔤ⁿ = 0 for some n.

**Problem.** Engel's theorem: a finite-dimensional Lie algebra 𝔤 is nilpotent if and only if ad<sub>x</sub> is a nilpotent linear operator for every x in 𝔤; equivalently, every representation by nilpotent operators has a common zero eigenvector and can be strictly upper-triangularized.

**How the definition helps.** The last nonzero term 𝔤ⁿ⁻¹ sits inside the center Z(𝔤), so nilpotent algebras are built by iterated central extensions (our own). Going the other way, Engel's induction uses a maximal proper subalgebra acting nilpotently on the quotient to produce a common eigenvector and drop the dimension (our own).

**Wikipedia:** [Nilpotent Lie algebra](https://en.wikipedia.org/wiki/Nilpotent_Lie_algebra). It says: “a Lie algebra 𝔤 is nilpotent if its lower central series terminates in the zero subalgebra. ... The nilpotent Lie algebras are precisely those that can be obtained from abelian Lie algebras, by successive central extensions.”

**Sources:**

- James E. Humphreys, Introduction to Lie Algebras and Representation Theory (1972)

### The Heisenberg Lie algebra forces quantum representations to be infinite-dimensional

**Remember:** Encoding \[x̂, p̂\] = iℏI as \[X, Y\] = Z rules out finite-dimensional irreps by trace and drives Stone–von Neumann.

*Rules out counterexamples.* Rank \#1795. MSC 17B81 (Applications of Lie (super)algebras to physics, etc.), 17B30, 81R05. arXiv math.RT, math-ph. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The (3-dimensional) Heisenberg Lie algebra 𝔥<sub>3</sub> has basis X, Y, Z with \[X, Y\] = Z and \[X, Z\] = \[Y, Z\] = 0, realizing the canonical commutation relations \[x̂, p̂\] = iℏI of quantum mechanics.

**Problem.** In characteristic zero, the Heisenberg algebra admits no finite-dimensional representation where Z acts by a nonzero scalar, and by the Stone–von Neumann theorem all irreducible unitary representations of the Heisenberg group with fixed nonzero Planck constant ℏ are unitarily equivalent to the Schrödinger representation.

**How the definition helps.** Taking the trace of \[ρ(X), ρ(Y)\] = c·I on a finite-dimensional space gives 0 = c · dim V, immediately forcing c = 0 (our own). Thus the simple central bracket \[X, Y\] = Z forces quantum mechanics onto infinite-dimensional Hilbert spaces, where Stone–von Neumann handles the analytic uniqueness (our own).

**Wikipedia:** [Heisenberg group](https://en.wikipedia.org/wiki/Heisenberg_group). It says: “These basis elements satisfy the commutation relations \[X,Y\]=Z,\[X,Z\]=0,\[Y,Z\]=0. The name "Heisenberg group" is motivated by the preceding relations, which have the same form as the canonical commutation relations in quantum mechanics: \[x̂,p̂\]=iℏI,\[x̂,iℏI\]=0,\[p̂,iℏI\]=0, where x̂ is the position operator, p̂ is the momentum operator, and ℏ is the Planck constant.”

**Sources:**

- B. C. Hall, Quantum Theory for Mathematicians (2013)

### Terminating derived series reduces Lie's theorem to codimension-one induction

**Remember:** A Lie algebra is solvable when repeated derived ideals 𝔤⁽ᵏ⁾ = \[𝔤⁽ᵏ⁻¹⁾,𝔤⁽ᵏ⁻¹⁾\] hit 0, giving codimension-1 ideals.

*Makes the theorem clean to state or prove.* Rank \#2385. MSC 17B30 (Solvable, nilpotent (super)algebras). arXiv math.RA, math.RT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The derived series of a Lie algebra 𝔤 is 𝔤⁽⁰⁾ = 𝔤 and 𝔤⁽ᵏ⁾ = \[𝔤⁽ᵏ⁻¹⁾, 𝔤⁽ᵏ⁻¹⁾\]. A Lie algebra is solvable if 𝔤⁽ᵏ⁾ = 0 for some k.

**Problem.** Lie's theorem: every finite-dimensional representation of a solvable Lie algebra over an algebraically closed field of characteristic zero has a common eigenvector, hence admits a basis of upper-triangular matrices.

**How the definition helps.** Because \[𝔤, 𝔤\] ≠ 𝔤 for any nonzero solvable 𝔤, any codimension-1 subspace containing \[𝔤, 𝔤\] is a solvable ideal (our own). Inducting on dimension yields a weight space for that ideal, which characteristic zero forces 𝔤 to preserve, giving a common eigenvector for all of 𝔤 (our own).

**Wikipedia:** [Solvable Lie algebra](https://en.wikipedia.org/wiki/Solvable_Lie_algebra). It says: “a Lie algebra 𝔤 is solvable if its derived series terminates in the zero subalgebra. ... The solvable Lie algebras are precisely those that can be obtained from semidirect products, starting from 0 and adding one dimension at a time.”

**Sources:**

- James E. Humphreys, Introduction to Lie Algebras and Representation Theory (1972)

### Poisson algebras couple product and bracket so every element generates a derivation

**Remember:** Linking a commutative product and Lie bracket by {a,bc} = {a,b}c + b{a,c} makes each {a,−} a derivation.

*True by definition.* Rank \#1064. MSC 17B63 (Poisson algebras). arXiv math.SG, math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Poisson algebra is a commutative associative algebra A equipped with a Lie bracket {·, ·} obeying the Leibniz rule {a, bc} = {a, b}c + b{a, c} for all a, b, c in A.

**Problem.** Every element H of a Poisson algebra defines a Hamiltonian derivation X<sub>H</sub> = {H, −}, and the map H ↦ X<sub>H</sub> is a Lie algebra homomorphism into Der(A).

**How the definition helps.** The Leibniz axiom says literally that X<sub>H</sub> = {H, −} is a derivation of the commutative product (our own). The Jacobi identity for {·, ·} then rearranges directly into \[X<sub>F</sub>, X<sub>G</sub>\] = X<sub>F,G</sub>, turning classical Hamiltonian mechanics into pure algebra (our own).

**Wikipedia:** [Poisson algebra](https://en.wikipedia.org/wiki/Poisson_algebra). It says: “a Poisson algebra is an associative algebra together with a Lie bracket that also satisfies Leibniz's law; that is, the bracket is also a derivation.”

**Sources:**

- Camille Laurent-Gengoux, Anne Pichereau, Pol Vanhaecke, Poisson Structures (2013)

### The solvable radical quotients every Lie algebra onto a semisimple one

**Remember:** Summing all solvable ideals gives a unique largest radical rad(𝔤) whose quotient 𝔤/rad(𝔤) is semisimple.

*True by definition.* Rank \#2947. MSC 17B05 (Structure theory for Lie algebras and superalgebras), 17B30. arXiv math.RA, math.RT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The radical rad(𝔤) of a finite-dimensional Lie algebra 𝔤 is the unique largest solvable ideal of 𝔤, formed as the sum of all solvable ideals.

**Problem.** For every finite-dimensional Lie algebra 𝔤, the quotient 𝔤/rad(𝔤) has zero radical and is therefore semisimple.

**How the definition helps.** The sum of two solvable ideals is solvable because its quotient by one embeds into the other, so a finite-dimensional 𝔤 has a unique largest solvable ideal rad(𝔤) (our own). Any solvable ideal of 𝔤/rad(𝔤) pulls back to a solvable ideal of 𝔤 containing rad(𝔤), forcing it to be zero (our own).

**Wikipedia:** [Radical of a Lie algebra](https://en.wikipedia.org/wiki/Radical_of_a_Lie_algebra). It says: “the radical of a Lie algebra 𝔤 is the largest solvable ideal of 𝔤. The radical, denoted by rad(𝔤), fits into the exact sequence 0 → rad(𝔤) → 𝔤 → 𝔤/rad(𝔤) → 0, where 𝔤/rad(𝔤) is semisimple.”

**Sources:**

- James E. Humphreys, Introduction to Lie Algebras and Representation Theory (1972)

### Reductive Lie algebras split into center plus semisimple derived ideal

**Remember:** Calling 𝔤 reductive when its adjoint action is completely reducible yields 𝔤 = Z(𝔤) ⊕ \[𝔤,𝔤\] with \[𝔤,𝔤\] semisimple.

*True by definition.* Rank \#5778. MSC 17B20 (Simple, semisimple, reductive (super)algebras), 17B05. arXiv math.RT, math.RA. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A finite-dimensional Lie algebra 𝔤 over a characteristic-zero field is reductive if its adjoint representation is completely reducible—every ideal has a complementary ideal.

**Problem.** A Lie algebra 𝔤 is reductive if and only if 𝔤 = Z(𝔤) ⊕ \[𝔤, 𝔤\] with \[𝔤, 𝔤\] semisimple; this class includes 𝔤𝔩ₙ and is closed under Levi subalgebras.

**How the definition helps.** Complete reducibility decomposes 𝔤 into a direct sum of minimal ideals, which are either 1-dimensional (contributing to the center Z(𝔤)) or non-abelian simple (summing to the semisimple ideal \[𝔤, 𝔤\]) (our own). Conversely, any sum of a center and simple ideals has completely reducible adjoint action (our own).

**Wikipedia:** [Reductive Lie algebra](https://en.wikipedia.org/wiki/Reductive_Lie_algebra). It says: “a Lie algebra is reductive if its adjoint representation is completely reducible, hence the name. More concretely, a Lie algebra is reductive if it is a direct sum of a semisimple Lie algebra and an abelian Lie algebra: 𝔤 = 𝔰 ⊕ 𝔞”

**Sources:**

- Nicolas Bourbaki, Lie Groups and Lie Algebras, Ch. I (1960)

### Inner derivations form an ideal in Der(𝔤) whose quotient vanishes for semisimple 𝔤

**Remember:** Defining Inn(𝔤) = ad(𝔤) inside Der(𝔤) isolates outer derivations Out(𝔤) = Der(𝔤)/Inn(𝔤), which vanish when 𝔤 is semisimple.

*True by definition.* Rank \#831. MSC 17B40 (Automorphisms, derivations, other operators for Lie algebras and super algebras), 17B20. arXiv math.RA, math.RT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a Lie algebra 𝔤, the adjoint maps ad<sub>x</sub>(y) = \[x, y\] form the ideal Inn(𝔤) of inner derivations inside the derivation Lie algebra Der(𝔤), and the quotient Out(𝔤) = Der(𝔤)/Inn(𝔤) is the Lie algebra of outer derivations.

**Problem.** For every finite-dimensional semisimple Lie algebra 𝔤 in characteristic zero, Out(𝔤) = 0—every derivation is inner—so Der(𝔤) ≅ 𝔤.

**How the definition helps.** Because \[D, ad<sub>x</sub>\] = ad<sub>D(x)</sub> for any derivation D, Inn(𝔤) is automatically an ideal in Der(𝔤) (our own). On a semisimple 𝔤, nondegeneracy of the Killing form splits Inn(𝔤) off from its orthogonal complement in Der(𝔤), which commutes with ad(𝔤) and must vanish because 𝔤 has trivial center (our own).

**Wikipedia:** [Lie algebra](https://en.wikipedia.org/wiki/Lie_algebra). It says: “The inner derivation associated to any x∈𝔤 is the adjoint mapping adx defined by adx(y):=\[x,y\]. (This is a derivation as a consequence of the Jacobi identity.) That gives a homomorphism of Lie algebras, ad:𝔤→DerF(𝔤). The image InnF(𝔤) is an ideal in DerF(𝔤), and the Lie algebra of outer derivations is defined as the quotient Lie algebra OutF(𝔤):=DerF(𝔤)/InnF(𝔤).”

**Sources:**

- J. E. Humphreys, Introduction to Lie Algebras and Representation Theory (1972)

### Universal properties make U(L(X)) equal the tensor algebra T(X)

**Remember:** Composing the left adjoints L (free Lie) and U (enveloping) immediately yields the free associative algebra T(X).

*True by definition.* Rank \#4887. MSC 17B01 (Identities, free Lie (super)algebras), 17B35. arXiv math.RA. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The free Lie algebra L(X) is the Lie algebra on which each map from a set X to a Lie algebra extends uniquely to a Lie map. The enveloping algebra U(𝔤) is the associative algebra on which each Lie map from 𝔤 to an associative algebra extends uniquely to an algebra map. Here associative algebras are unital, and each is a Lie algebra with bracket ab − ba.

**Problem.** The enveloping algebra of the free Lie algebra on a set is the free unital associative algebra on that set.

**How the definition helps.** Composing the two rules, every map from X to an associative algebra extends uniquely to an algebra map on U(L(X)) (our own). That is the defining property of the free associative algebra on X.

**Wikipedia:** [Free Lie algebra](https://en.wikipedia.org/wiki/Free_Lie_algebra). It says: “The universal enveloping algebra of a free Lie algebra on a set X is the free associative algebra generated by X.”

**Sources:** none listed.

### The Jordan identity makes symmetrized associative products power-associative

**Remember:** Commutativity plus (x²y)x = x²(yx) captures symmetrized products ½(xy+yx) and forces power associativity.

*True by definition.* Rank \#425. MSC 17C05 (Identities and free Jordan structures), 17C90, 16W10. arXiv math.RA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Jordan algebra over a field (of characteristic not 2) is a commutative algebra satisfying the Jordan identity (x²y)x = x²(yx) for all x, y.

**Problem.** Every associative algebra becomes a Jordan algebra under x ∘ y = ½(xy + yx), and every Jordan algebra is power-associative with commuting power-multiplication operators L(xᵐ) and L(xⁿ).

**How the definition helps.** In any associative algebra, L(x) and L(x²) commute under x ∘ y = ½(xy + yx) by direct expansion (our own). Conversely, the Jordan identity says \[L(x), L(x²)\] = 0, which lets an induction linearize into \[L(xᵐ), L(xⁿ)\] = 0 and hence power associativity (our own).

**Wikipedia:** [Jordan algebra](https://en.wikipedia.org/wiki/Jordan_algebra). It says: “a Jordan algebra is a nonassociative algebra (with unit) over a field whose multiplication satisfies the following axioms: xy = yx (commutative law), (xx)(xy) = x((xx)y) (Jordan identity). The axioms imply that a Jordan algebra is power-associative”

**Sources:**

- Nathan Jacobson, Structure and Representations of Jordan Algebras (1968)

### Spectral decomposition expands Euclidean Jordan elements into real eigenvalues

**Remember:** Self-adjoint L(a) on ℝ\[a\] splits each element as a = ∑ λ<sub>i</sub> e<sub>i</sub>, giving intrinsic eigenvalues and determinant.

*True by definition.* Rank \#4607. MSC 17C55 (Finite-dimensional structures of Jordan algebras), 17C27. arXiv math.RA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** In a Euclidean Jordan algebra E, the spectral decomposition of an element a is its unique expression a = ∑ λ<sub>i</sub> e<sub>i</sub> with distinct real eigenvalues λ<sub>i</sub> and nonzero orthogonal idempotents e<sub>i</sub> summing to 1.

**Problem.** Every element of a Euclidean Jordan algebra admits a unique spectral decomposition, making functional calculus f(a) = ∑ f(λ<sub>i</sub>) e<sub>i</sub>, positivity (λ<sub>i</sub> &gt; 0), trace, and determinant completely intrinsic.

**How the definition helps.** By power-associativity, ℝ\[a\] is an associative commutative subalgebra on which the restriction of L(a) is a self-adjoint linear operator with cyclic vector 1 (our own). The ordinary finite-dimensional spectral theorem on ℝ\[a\] immediately yields the orthogonal spectral projections e<sub>i</sub> ∈ ℝ\[a\] and real eigenvalues λ<sub>i</sub> (our own).

**Wikipedia:** [Symmetric cone](https://en.wikipedia.org/wiki/Symmetric_cone). It says: “The spectral theorem states that any element a can be uniquely written as a=∑λiei, where the idempotents ei's are a partition of 1 and the λi, the eigenvalues of a, are real and distinct. In fact let E0 = R\[a\] and let T be the restriction of L(a) to E0. T is self-adjoint and has 1 as a cyclic vector.”

**Sources:**

- J. Faraut and A. Korányi, Analysis on Symmetric Cones (1994)

### Special Jordan embeddings restrict exceptionality to three or more generators

**Remember:** Defining J special when J ↪︎ A⁺ lets Shirshov–Cohn prove every 2-generator Jordan algebra is special.

*True by definition.* Rank \#1148. MSC 17C05 (Identities and free Jordan structures). arXiv math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Jordan algebra (char ≠ 2) is special if it embeds into A⁺ (an associative algebra under x ∘ y = ½(xy + yx)); otherwise it is exceptional.

**Problem.** The Shirshov–Cohn theorem states that every Jordan algebra generated by two elements (and 1) is special, so no exceptional Jordan algebra—such as the 27-dimensional Albert algebra—can be 2-generated.

**How the definition helps.** Special Jordan algebras inherit associative calculus directly inside A⁺, turning two-variable Jordan identities into routine associative expansions (our own). The hard work is Shirshov–Cohn's proof constructing a faithful associative representation for the free 2-generator Jordan algebra (and Albert's proof that H<sub>3</sub>(𝕆) cannot embed in any A⁺) (our own).

**Wikipedia:** [Jordan algebra](https://en.wikipedia.org/wiki/Jordan_algebra). It says: “Given any associative algebra A (not of characteristic 2), one can construct a Jordan algebra A+ using the same underlying addition and a new multiplication, the Jordan product defined by: x∘y=(xy+yx)/2. These Jordan algebras and their subalgebras are called special Jordan algebras, while all others are exceptional Jordan algebras. The Shirshov–Cohn theorem states that any Jordan algebra with two generators is special.”

**Sources:**

- A. I. Shirshov, On special J-rings, Mat. Sb. (1956)
- N. Jacobson, Structure and Representations of Jordan Algebras (1968)

### Self-adjoint multiplication L(a) defines Euclidean Jordan algebras geometrically

**Remember:** Requiring ⟨ab, c⟩ = ⟨b, ac⟩ makes L(a) self-adjoint, equating Euclidean and formally real Jordan algebras.

*True by definition.* Rank \#6869. MSC 17C55 (Finite-dimensional structures of Jordan algebras). arXiv math.RA, math.FA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Euclidean Jordan algebra is a finite-dimensional real unital Jordan algebra E with an inner product ⟨⋅, ⋅⟩ such that every multiplication operator L(a)b = ab is self-adjoint, i.e., ⟨ab, c⟩ = ⟨b, ac⟩.

**Problem.** A finite-dimensional real Jordan algebra is Euclidean if and only if it is formally real (sums of squares vanish only trivially), ensuring every L(a) has real spectrum and making ideals orthogonally complemented.

**How the definition helps.** Self-adjointness of L(a) turns algebraic positivity into Hilbert-space geometry: ⟨a², a²⟩ = 0 forces a² = 0, and ⟨a² + b², 1⟩ = ‖a‖² + ‖b‖² makes formal reality immediate (our own). Conversely, on a formally real algebra, the trace form τ(a, b) = Tr L(ab) is proved positive definite via Peirce eigenvalues (our own).

**Wikipedia:** [Symmetric cone](https://en.wikipedia.org/wiki/Symmetric_cone). It says: “Let E be a finite-dimensional real vector space with a symmetric bilinear product operation E×E→E, a,b↦ab=ba, with an identity element 1 such that a1 = a for a in A and a real inner product (a,b) for which the multiplication operators L(a) defined by L(a)b = ab on E are self-adjoint and satisfy the Jordan relation L(a)L(a2)=L(a2)L(a).”

**Sources:**

- J. Faraut and A. Korányi, Analysis on Symmetric Cones (1994)

### Fixed points of an associative involution form the Hermitian Jordan algebras H(A, σ)

**Remember:** Elements fixed by an anti-automorphism σ close under ½(xy + yx), supplying all classical simple matrix Jordan families.

*True by definition.* Rank \#2670. MSC 17C20 (Simple, semisimple Jordan algebras), 17C05. arXiv math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Given an associative algebra A with involution σ (a linear anti-automorphism of order 2), the Hermitian elements H(A, σ) = {x ∈ A : σ(x) = x} form a subalgebra of A⁺ under x ∘ y = ½(xy + yx).

**Problem.** H(A, σ) is always a special Jordan algebra, and taking A = M<sub>n</sub>(D) with conjugate transpose over D = ℝ, ℂ, ℍ yields three of the four infinite families of simple finite-dimensional Jordan algebras.

**How the definition helps.** Although σ reverses ordinary products (σ(xy) = σ(y)σ(x) = yx), symmetrizing gives σ(xy + yx) = yx + xy, so H(A, σ) is closed under ∘ in one line (our own). Showing conversely that every simple special Jordan algebra of rank ≥ 4 arises as A⁺ or H(A, σ) is Jacobson's coordinatization theorem (our own).

**Wikipedia:** [Jordan algebra](https://en.wikipedia.org/wiki/Jordan_algebra). It says: “If (A, σ) is an associative algebra with an involution σ, then if σ(x) = x and σ(y) = y it follows that σ(xy+yx)=xy+yx. Thus the set of all elements fixed by the involution (sometimes called the hermitian elements) form a subalgebra of A+, which is sometimes denoted H(A,σ).”

**Sources:**

- N. Jacobson, Structure and Representations of Jordan Algebras (1968)

### Trace-form orthogonality splits Euclidean Jordan algebras into simple ideals

**Remember:** Self-adjoint L(a) makes each ideal's orthogonal complement an ideal, splitting Euclidean Jordan algebras.

*True by definition.* Rank \#9128. MSC 17C20 (Simple, semisimple Jordan algebras), 17C55. arXiv math.RA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In a Euclidean Jordan algebra E, an ideal F is a subspace invariant under all self-adjoint multiplication operators L(a), and F<sup>⊥</sup> is its orthogonal complement under the associative inner product (or trace form τ(a, b) = Tr L(ab)).

**Problem.** Every finite-dimensional Euclidean Jordan algebra decomposes uniquely as an orthogonal direct sum of simple Euclidean Jordan ideals.

**How the definition helps.** Because each L(a) is self-adjoint, invariance of F immediately implies invariance of F<sup>⊥</sup>, so E = F ⊕ F<sup>⊥</sup> splits orthogonally without any cohomology or radical arguments (our own). Induction on dimension immediately yields the unique decomposition into simple ideals (our own).

**Wikipedia:** [Symmetric cone](https://en.wikipedia.org/wiki/Symmetric_cone). It says: “If E is a Euclidean Jordan algebra an ideal F in E is a linear subspace closed under multiplication by elements of E, i.e. F is invariant under the operators L(a) for a in E. If P is the orthogonal projection onto F it commutes with the operators L(a), In particular F⊥ = (I − P)E is also an ideal and E = F ⊕ F⊥.”

**Sources:**

- J. Faraut and A. Korányi, Analysis on Symmetric Cones (1994)

### Spin factors turn any inner-product space into a rank-two simple Jordan algebra

**Remember:** Setting (u⊕λ) ∘ (v⊕μ) = (μu + λv) ⊕ (⟨u,v⟩ + λμ) makes V ⊕ ℝ a rank-2 simple Jordan algebra embedded in Clifford(V).

*True by definition.* Rank \#8357. MSC 17C05 (Identities and free Jordan structures), 17C20. arXiv math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given a real inner product space V (dim V ≥ 2), its spin factor is J = V ⊕ ℝ with identity 1 = 0 ⊕ 1 and Jordan product (u ⊕ λ) ∘ (v ⊕ μ) = (μu + λv) ⊕ (⟨u, v⟩ + λμ).

**Problem.** Every spin factor is a simple special Euclidean Jordan algebra of rank 2 (whose universal special envelope is the Clifford algebra Cl(V)), and every simple Euclidean Jordan algebra of rank 2 is a spin factor.

**How the definition helps.** Because u ∘ v = ⟨u, v⟩1 inside Cl(V)⁺ where u² = ⟨u, u⟩, embedding V into the Clifford algebra immediately proves the Jordan identity and speciality (our own). In the Jordan–von Neumann–Wigner classification, Peirce decomposition of rank-2 simple algebras forces x² − t(x)x + n(x)1 = 0, recovering spin factors cleanly (our own).

**Wikipedia:** [Jordan operator algebra](https://en.wikipedia.org/wiki/Jordan_operator_algebra). It says: “The JBW factors of Type I2 are the spin factors. Let H be a real Hilbert space of dimension greater than 1. Set M = H ⊕ R with inner product (u⊕λ,v⊕μ) =(u,v) + λμ and product (u⊕λ)∘(v⊕μ)=( μu + λv) ⊕ \[(u,v) + λμ\].”

**Sources:**

- P. Jordan, J. von Neumann, and E. Wigner, On an algebraic generalization of the quantum mechanical formalism, Ann. of Math. (1934)

### Formally real algebras order elements by sums of squares

**Remember:** Forbidding nonzero sums of squares ∑xᵢ² = 0 forces antisymmetry, making y − x = ∑zᵢ² a partial order.

*True by definition. Confidence: medium.* Rank \#8965. MSC 17C55 (Finite-dimensional structures of Jordan algebras), 17C90, 13J25. arXiv math.RA, math.OA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An algebra is formally real if, for every finite list x₁,…,xₙ, the equality ∑ᵢ xᵢ² = 0 implies xᵢ = 0 for every i.

**Problem.** In a formally real algebra, the relation x ≤ y, meaning that y − x is a sum of squares, is a partial order.

**How the definition helps.** Formal reality forces antisymmetry. If both differences are sums of squares, their sum is zero, so every squared element vanishes (our own). The zero square gives reflexivity, and concatenating sums gives transitivity (our own).

**nLab:** [formally real algebra](https://ncatlab.org/nlab/show/formally+real+algebra), [Jordan algebra](https://ncatlab.org/nlab/show/Jordan+algebra). It says: “The last condition (as in any formally real algebra) gives J a partial ordering: if we write x ≤ y when the element y − x is a sum of squares”

**Sources:**

- [Pascual Jordan, John von Neumann, Eugene Wigner, On an algebraic generalization of the quantum mechanical formalism, Annals of Mathematics 35 (1934) 29–64](https://doi.org/10.2307/1968117)

### Moufang identities make the units of every alternative algebra a Moufang loop

**Remember:** Alternative algebras obey the Moufang identities (zx)(yz) = z(xy)z, making their units a Moufang loop where (xy)⁻¹ = y⁻¹x⁻¹.

*True by definition.* Rank \#5160. MSC 17D05 (Alternative rings), 20N05. arXiv math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Moufang loop is a loop satisfying the four equivalent Moufang identities, such as z(x(zy)) = ((zx)z)y and (zx)(yz) = z((xy)z). Every alternative algebra obeys all four Moufang identities.

**Problem.** The invertible elements of any alternative algebra (such as nonzero octonions and unit octonions S⁷) form a Moufang loop obeying the inverse property (xy)⁻¹ = y⁻¹x⁻¹, and Moufang's theorem shows any three associating elements generate a group.

**How the definition helps.** From the alternating associator, elementary linearizations derive the Moufang identities, which immediately show Q(z)x = zxz acts as an autotopy (L<sub>z</sub>, R<sub>z</sub>, B<sub>z</sub>) preserving invertibility (our own). Setting one variable to 1 recovers left, right, and flexible alternativity, while Moufang's theorem upgrades 2-generator associativity to three elements satisfying (xy)z = x(yz) (our own).

**Wikipedia:** [Moufang loop](https://en.wikipedia.org/wiki/Moufang_loop). It says: “A Moufang loop is a loop Q that satisfies the four following equivalent identities for all x, y, z in Q: z(x(zy))=((zx)z)y, x(z(yz))=((xz)y)z, (zx)(yz)=(z(xy))z, (zx)(yz)=z((xy)z). Multiplication in an alternative ring or alternative algebra R obey the Moufang identities, so the set of invertible elements in R form a Moufang loop called the loop of units of R. Moufang's theorem states that when three elements x, y, and z in a Moufang loop obey the associative law: (xy)z = x(yz) then they generate an associative subloop; that is, a group.”

**Sources:**

- R. Moufang, Zur Struktur von Alternativkörpern, Math. Ann. (1935)

### Alternating associators make alternative algebras flexible

**Remember:** Requiring (x,y,z) to vanish whenever two inputs match immediately forces flexibility (xy)x = x(yx).

*Rules out counterexamples.* Rank \#6904. MSC 17D05 (Alternative rings). arXiv math.RA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** An algebra is alternative if its associator (x,y,z) = (xy)z − x(yz) is alternating, meaning it vanishes whenever two of its three inputs are equal. The usual left and right laws, (x,x,y) = 0 and (y,x,x) = 0, already give this.

**Problem.** Every alternative algebra satisfies (xy)x = x(yx), even in characteristic two.

**How the definition helps.** Flexibility (xy)x = x(yx) is the case (x,y,x) = 0 of equal first and third inputs. From the two laws, linearizing the right law gives (x,y,x) = −(x,x,y), which the left law makes zero, with no division by 2 (our own).

**Wikipedia:** [Alternative algebra](https://en.wikipedia.org/wiki/Alternative_algebra). It says: “By definition, a multilinear map is alternating if it vanishes whenever two of its arguments are equal.”

**Sources:** none listed.

### Lie-admissible algebras isolate products whose commutator obeys the Jacobi law

**Remember:** Requiring only \[a, b\] = ab − ba to be a Lie bracket defines Lie-admissible algebras, uniting associative, pre-Lie, and Okubo.

*True by definition.* Rank \#10461. MSC 17D25 (Lie-admissible algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Lie-admissible algebra (Albert 1948) is a possibly nonassociative algebra A whose commutator bracket \[a, b\] = ab − ba satisfies the Jacobi identity, making A⁻ a Lie algebra.

**Problem.** Associative algebras, Lie algebras, pre-Lie algebras, (−1, 1)-algebras, and Okubo algebras are all Lie-admissible, and adding flexibility forces every ad<sub>x</sub> = \[x, −\] to be a derivation of the symmetrized algebra A⁺.

**How the definition helps.** Asking directly that A⁻ be a Lie algebra is equivalent to the skew-symmetrized associator sum ∑<sub>σ ∈ S<sub>3</sub></sub> sgn(σ) \[x<sub>σ(1)</sub>, x<sub>σ(2)</sub>, x<sub>σ(3)</sub>\] = 0, stripping away every stronger associativity condition not needed for Lie symmetry (our own). The classification of flexible Lie-admissible algebras with simple A⁻ then uses Lie representation theory (Benkart–Osborn) (our own).

**Wikipedia:** [Lie-admissible algebra](https://en.wikipedia.org/wiki/Lie-admissible_algebra). It says: “In algebra, a Lie-admissible algebra, introduced by A. Adrian Albert (1948), is a (possibly non-associative) algebra that becomes a Lie algebra under the bracket \[a, b\] = ab − ba. Examples include associative algebras, Lie algebras, and Okubo algebras.”

**Sources:**

- A. A. Albert, Power-associative rings, Trans. AMS (1948)
- G. M. Benkart and J. M. Osborn, Flexible Lie-admissible algebras, J. Algebra (1981)

### Right alternativity combines with flexibility to recover full two-sided alternativity

**Remember:** Requiring only (yx)x = y(xx) defines right-alternative algebras; adding flexibility (xy)x = x(yx) forces full alternativity.

*True by definition.* Rank \#8171. MSC 17D15 (Right alternative rings), 17D05. arXiv math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An algebra is right alternative if it satisfies (yx)x = y(xx), equivalently \[y, x, x\] = 0 for all x, y (and left alternative if \[x, x, y\] = 0).

**Problem.** Any algebra satisfying any two of left alternativity, right alternativity, and flexibility automatically satisfies all three and is alternative; moreover, in characteristic ≠ 2 every right-alternative division ring (Skornyakov–San Soucie) and every simple finite-dimensional right-alternative algebra (Albert) is alternative.

**How the definition helps.** Linearizing \[y, x, x\] = 0 gives \[y, x, z\] = −\[y, z, x\], and combining with the flexible symmetry \[x, y, z\] = −\[z, y, x\] generates the whole symmetric group S<sub>3</sub> on the associator, forcing \[x, x, y\] = 0 immediately (our own). Dropping flexibility requires Albert's and Kleinfeld's deep associator identities to prove division or simple right-alternative rings are alternative (our own).

**Wikipedia:** [Alternative algebra](https://en.wikipedia.org/wiki/Alternative_algebra). It says: “By symmetry, any algebra which satisfies any two of: left alternative identity: x(xy)=(xx)y right alternative identity: (yx)x=y(xx) flexible identity: (xy)x=x(yx). is alternative and therefore satisfies all three identities.”

**Sources:**

- A. A. Albert, On right alternative algebras, Ann. of Math. (1948)
- E. Kleinfeld, Right alternative rings, Proc. AMS (1953)

### Train polynomials encode asymptotic allele equilibria purely via the baric weight

**Remember:** Requiring principal powers to obey a weight-only polynomial equation fixes allele convergence via train roots.

*True by definition.* Rank \#9792. MSC 17D92 (Genetic algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A baric algebra (B, w) is a train algebra of rank n if its principal powers (x<sup>k+1</sup> = x<sup>k</sup> x) satisfy a universal polynomial equation xⁿ + c<sub>1</sub> w(x) x<sup>n−1</sup> + ⋯ + c<sub>n</sub> w(x)ⁿ = 0 with constants c<sub>i</sub> ∈ K obeying 1 + c<sub>1</sub> + ⋯ + c<sub>n</sub> = 0.

**Problem.** Because the rank equation depends on x solely through its weight w(x) = 1 on population states, its roots (the train roots) dictate the exact linear recurrence and convergence rate of allele frequencies over successive generations.

**How the definition helps.** Normalizing probability distributions to weight w(x) = 1 collapses the nonlinear mating iteration x ↦ x² into a constant-coefficient linear recurrence on principal powers (our own). Factoring the train polynomial then yields the explicit eigenvalues governing genetic equilibrium; the work lies in showing concrete inheritance models (like special train algebras) satisfy a train equation (our own).

**Wikipedia:** [Genetic algebra](https://en.wikipedia.org/wiki/Genetic_algebra). It says: “Train algebras were introduced by Etherington (1939, section 4) as special cases of baric algebras. Let c1,…,cn be elements of the field K with 1+c1+⋯+cn=0. The formal polynomial xn+c1w(x)xn−1+⋯+cnw(x)n is a train polynomial.”

**Sources:**

- I. M. H. Etherington, Genetic algebras, Proc. Roy. Soc. Edinburgh (1939)

### Baric weight homomorphisms turn Mendelian inheritance into a codimension-one ideal

**Remember:** A weight homomorphism ω: A → k makes ker(ω) a codimension-1 ideal and keeps weight-1 populations closed.

*True by definition.* Rank \#11162. MSC 17D92 (Genetic algebras). arXiv math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A baric algebra over a field k is a (generally nonassociative) algebra A equipped with a nonzero algebra homomorphism ω: A → k, called the weight function.

**Problem.** In a baric algebra modeling population genetics, the affine hyperplane of weight-1 population distributions is closed under mating products, and ker(ω) is a canonical ideal of codimension 1.

**How the definition helps.** Because ω(xy) = ω(x)ω(y), the product of two weight-1 elements automatically has weight 1 (our own). Likewise ker(ω) is an ideal of codimension 1, letting Etherington's train polynomial track generational convergence on the weight-1 slice (our own).

**Wikipedia:** [Genetic algebra](https://en.wikipedia.org/wiki/Genetic_algebra). It says: “a genetic algebra is a (possibly non-associative) algebra used to model inheritance in genetics. Some variations of these algebras are called train algebras, special train algebras, gametic algebras, Bernstein algebras, copular algebras, zygotic algebras, and baric algebras (also called weighted algebra).”

**Sources:**

- Ivor M. H. Etherington, Genetic algebras, Proc. Roy. Soc. Edinburgh 59 (1939)
- Angelika Wörz-Busekros, Algebras in Genetics (1980)

### Operads package multilinear identities into one monoid of n-ary operations

**Remember:** Encoding all n-ary operations and compositions as an operad turns any algebra variety into representations of one object.

*Makes the theorem clean to state or prove.* Rank \#690. MSC 17A30 (Nonassociative algebras satisfying other identities), 18M70. arXiv math.RA, math.QA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An operad P consists of spaces P(n) of abstract n-ary operations with symmetric-group actions, an identity 1 ∈ P(1), and associative composition maps P(n) × P(k<sub>1</sub>) × ⋯ × P(k<sub>n</sub>) → P(k<sub>1</sub> + ⋯ + k<sub>n</sub>). A P-algebra is a space V with an operad morphism P → End<sub>V</sub>.

**Problem.** Operads unify associative, Lie, Jordan, Leibniz, pre-Lie, and dendriform algebras under one framework where free algebras are Schur functors P(V) = ⨁ P(n) ⊗<sub>S<sub>n</sub></sub> V<sup>⊗n</sup> and Koszul duality computes algebra homology.

**How the definition helps.** Separating the abstract syntax of multilinear identities (P) from concrete realizations (V) makes an operad act on its algebras just as a group acts on representations (our own). Free algebras and cohomology follow functorially from P; the hard work shifts to computing Koszul duals and resolutions of specific operads (our own).

**Wikipedia:** [Operad](https://en.wikipedia.org/wiki/Operad). It says: “In mathematics, an operad is a structure that consists of abstract operations, each one having a fixed finite number of inputs (arguments) and one output, as well as a specification of how to compose these operations. Given an operad O, one defines an algebra over O to be a set together with concrete operations on this set that behave just like the abstract operations of O. For instance, there is a Lie operad L such that the algebras over L are precisely the Lie algebras; in a sense L abstractly encodes the operations that are common to all Lie algebras. An operad is to its algebras as a group is to its group actions.”

**Sources:**

- J.-L. Loday and B. Vallette, Algebraic Operads (2012)

### Resolving overlap and inclusion ambiguities builds a Gröbner–Shirshov basis

**Remember:** Closing defining relations so all overlap and inclusion ambiguities reduce to zero makes irreducible monomials a basis.

*True by definition.* Rank \#8003. MSC 17A61 (Gröbner-Shirshov bases in nonassociative algebras), 16S15. arXiv math.RA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Given an admissible monomial ordering on a free algebra and a set of defining relations g\_σ = w\_σ − f\_σ with leading monomials w\_σ, the set is a Gröbner–Shirshov basis if every overlap ambiguity (w\_σ = tv, w\_τ = vu) and inclusion ambiguity resolves to a common reduced form.

**Problem.** The Composition–Diamond lemma (Shirshov 1962; Bergman 1978) states that all ambiguities resolve if and only if every element has a unique normal form, and the reduced monomials form a linear basis of the quotient algebra.

**How the definition helps.** Newman's diamond lemma turns local confluence of overlapping rewrites into global uniqueness of normal forms, immediately solving the word problem and proving PBW-type basis theorems in associative, Lie, and nonassociative algebras (our own). The hard work is choosing a good monomial order and completing infinite ambiguity chains (our own).

**Wikipedia:** [Bergman's diamond lemma](https://en.wikipedia.org/wiki/Bergman%27s_diamond_lemma). It says: “All overlap and inclusion ambiguities among the gσ are resolvable. All elements of k⟨X⟩ are reduction-unique. The images of the reduced words in k⟨X⟩/I form a k-basis. When any of the above hold we say that {gσ}σ∈S is a Gröbner basis for I.”

**Sources:**

- A. I. Shirshov, Some algorithmic problems for Lie algebras, Sib. Math. J. (1962)
- G. M. Bergman, The diamond lemma for ring theory, Adv. Math. (1978)

### Octonion multiplication manifests Spin(8) triality permuting vectors and both spinors

**Remember:** Octonion multiplication realizes Spin(8) triality, permuting its 8D vector and two chiral spinor spaces.

*Makes the theorem clean to state or prove.* Rank \#8046. MSC 17A75 (Composition algebras), 17B25. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Triality is the outer automorphism group S<sub>3</sub> of the Dynkin diagram D<sub>4</sub> and Spin(8), permuting three inequivalent 8-dimensional irreducible representations (vectors V and chiral spinors S\_+, S\_−) linked by a Spin(8)-invariant trilinear form V × S\_+ × S\_− → ℝ.

**Problem.** Identifying V, S\_+, and S\_− with the octonions 𝕆 makes the triality trilinear form Re((xy)z) manifestly symmetric under cyclic permutation, explaining why Spin(8) has a unique order-3 outer symmetry.

**How the definition helps.** In 𝕆, the norm-preserving octonion product x · y gives a single nondegenerate pairing between three 8-dimensional spaces whose isotopy triples (g<sub>1</sub>, g<sub>2</sub>, g<sub>3</sub>) ∈ SO(8)³ obeying g<sub>1</sub>(xy) = g<sub>2</sub>(x)g<sub>3</sub>(y) form Spin(8) (our own). Cyclic permutation of the three slots is visibly an automorphism of order 3, while the remaining work verifies the exact isomorphism with Aut(D<sub>4</sub>) (our own).

**Wikipedia:** [Triality](https://en.wikipedia.org/wiki/Triality). It says: “Of all simple Lie groups, Spin(8) has the most symmetrical Dynkin diagram, D4. The diagram has four nodes with one node located at the center, and the other three attached symmetrically. The symmetry group of the diagram is the symmetric group S3 which acts by permuting the three legs. This gives rise to an S3 group of outer automorphisms of Spin(8). This automorphism group permutes the three 8-dimensional irreducible representations of Spin(8); these being the vector representation and two chiral spin representations.”

**Sources:**

- J. C. Baez, The Octonions, Bull. AMS (2002)

### Jordan triple systems generalize Jordan algebras without a unit for R-spaces

**Remember:** A symmetric triple {u,v,w} whose operators L<sub>u,v</sub> close into a Lie algebra embeds V into a 3-graded Lie algebra.

*True by definition.* Rank \#3792. MSC 17A40 (Ternary compositions), 17C50. arXiv math.RA, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Jordan triple system is a vector space V with a trilinear product {u, v, w} symmetric in (u, w) whose left multiplication operators L<sub>u,v</sub>(w) = {u, v, w} obey \[L<sub>u,v</sub>, L<sub>w,x</sub>\] = L\_{w,{u,v,x}} − L\_{{v,u,w},x}.

**Problem.** The span 𝔤<sub>0</sub> = span{L<sub>u,v</sub>} closes into a Lie algebra, embedding V into a 3-graded Lie algebra V ⊕ 𝔤<sub>0</sub> ⊕ V\* whose positive-definite case corresponds bijectively to symmetric R-spaces and noncompact Hermitian symmetric spaces.

**How the definition helps.** The defining commutator identity for L<sub>u,v</sub> is literally the Jacobi identity needed for 𝔤<sub>0</sub> to be a Lie algebra acting by derivations on V (our own). This removes the need for a multiplicative unit (unlike Jordan algebras) and accommodates rectangular matrices and Siegel domains of the second kind (our own).

**Wikipedia:** [Triple system](https://en.wikipedia.org/wiki/Triple_system). It says: “\[Lu,v,Lw,x\]:=Lu,v∘Lw,x−Lw,x∘Lu,v=Lw,{u,v,x}−L{v,u,w},x so that the space of linear maps span {Lu,v:u,v ∈ V} is closed under commutator bracket, and hence is a Lie algebra 𝔤0. The corresponding symmetric space is a symmetric R-space.”

**Sources:**

- O. Loos, Jordan Pairs (1975)
- W. Bertram, The Geometry of Jordan and Lie Structures (2000)

### Graded quadratic algebras admit an orthogonal dual organizing Koszul duality

**Remember:** Presenting A = T(V)/⟨S⟩ by degree-2 relations S ⊂ V⊗V yields a dual A<sup>!</sup> = T(V\*)/⟨S<sup>⊥⟩</sup> powering Koszul duality.

*True by definition.* Rank \#6369. MSC 17A45 (Quadratic algebras (but not quadratic Jordan algebras)), 16S37. arXiv math.RA, math.QA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A graded quadratic algebra is a quotient A = T(V)/⟨S⟩ of the tensor algebra on V = A<sub>1</sub> by an ideal generated by homogeneous degree-two relations S ⊂ V ⊗ V. Its quadratic dual is A<sup>!</sup> = T(V\*)/⟨S<sup>⊥⟩</sup> where S<sup>⊥</sup> annihilates S.

**Problem.** Quadratic duality pairs symmetric algebras S(V) with exterior algebras Λ(V\*), and for Koszul quadratic algebras A<sup>!</sup> computes the entire Yoneda Ext-algebra Ext<sub>A</sub>\*(k, k).

**How the definition helps.** Restricting defining relations to degree 2 makes the annihilator S<sup>⊥</sup> inside V\* ⊗ V\* completely determine another quadratic algebra with (A<sup>!</sup>)<sup>!</sup> ≅ A (our own). The hard homological work is proving the Koszul criterion ensuring the quadratic dual complex is exact (our own).

**Wikipedia:** [Quadratic algebra](https://en.wikipedia.org/wiki/Quadratic_algebra). It says: “A graded quadratic algebra A is determined by a vector space of generators V = A1 and a subspace of homogeneous quadratic relations S ⊂ V ⊗ V. Thus A=T(V)/⟨S⟩ and inherits its grading from the tensor algebra T(V). A graded quadratic algebra A as above admits a quadratic dual: the quadratic algebra generated by V\* and with quadratic relations S⊥ ⊂ V\* ⊗ V\*.”

**Sources:**

- A. Polishchuk and L. Positselski, Quadratic Algebras (2005)

### The super tensor product closes superalgebras and builds Grassmann envelopes

**Remember:** Twisting (a<sub>1</sub>⊗b<sub>1</sub>)(a<sub>2</sub>⊗b<sub>2</sub>) by (−1)<sup>\|b<sub>1</sub>\|\|a<sub>2</sub>\|</sup> makes superalgebras monoidal and powers Grassmann envelopes.

*True by definition.* Rank \#9675. MSC 17A70 (Superalgebras). arXiv math.RA, math.QA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The super tensor product A ⊗ B of two superalgebras is their graded tensor product with multiplication (a<sub>1</sub> ⊗ b<sub>1</sub>)(a<sub>2</sub> ⊗ b<sub>2</sub>) = (−1)<sup>\|b<sub>1</sub>\|\|a<sub>2</sub>\|</sup> (a<sub>1</sub> a<sub>2</sub> ⊗ b<sub>1</sub> b<sub>2</sub>) on homogeneous elements.

**Problem.** Under this graded product, Clifford algebras tensor cleanly as C(V ⊕ W) ≅ C(V) ⊗̂ C(W), and tensoring a superalgebra A with the Grassmann algebra G gives the even subalgebra G(A) = (A ⊗ G)<sub>0</sub> obeying ordinary (ungraded) identities.

**How the definition helps.** Inserting (−1)<sup>\|b<sub>1</sub>\|\|a<sub>2</sub>\|</sup> whenever b<sub>1</sub> moves past a<sub>2</sub> makes supercommutativity and super-identities survive tensoring (our own). In particular, Kemer's and Zelmanov's Grassmann envelope G(A) converts a Lie, Jordan, or alternative superalgebra into an ordinary algebra in the same variety, transferring ordinary structure theorems straight to superalgebras (our own).

**Wikipedia:** [Superalgebra](https://en.wikipedia.org/wiki/Superalgebra). It says: “The graded tensor product of two superalgebras A and B may be regarded as a superalgebra A⊗B with a multiplication rule determined by: (a1⊗b1)(a2⊗b2)=(−1)\|b1\|\|a2\|(a1a2⊗b1b2). The category of all R-supermodules forms a monoidal category under the super tensor product with R serving as the unit object.”

**Sources:**

- V. G. Kac, C. Martinez, and E. Zelmanov, Graded simple Jordan superalgebras of growth one, Mem. AMS (2001)

### Zorn's vector-matrix algebra turns the split-octonion norm into a 2×2 determinant

**Remember:** Realizing split octonions as 2×2 vector-matrices turns their norm into the multiplicative determinant ab − v·w.

*True by definition.* Rank \#9724. MSC 17A75 (Composition algebras), 17D05. arXiv math.RA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Zorn's vector-matrix algebra consists of 2×2 matrices \[a, v; w, b\] with scalars a, b ∈ K and vectors v, w ∈ K³, multiplied using the 3-vector dot and cross products, and equipped with determinant det = ab − v · w.

**Problem.** Zorn's vector-matrix algebra is isomorphic to the split octonions, and its modified determinant satisfies the exact composition law det(AB) = det(A)det(B).

**How the definition helps.** Encoding the 8-dimensional split octonions in 2×2 block form exposes idempotents, zero divisors, and the SL<sub>3</sub>(K) ⊂ G<sub>2</sub> subgroup visually (our own). Verifying det(AB) = det(A)det(B) reduces to the elementary 3D vector triple-product identity (v × v')·(w × w') (our own).

**Wikipedia:** [Split-octonion](https://en.wikipedia.org/wiki/Split-octonion). It says: “Define the "determinant" of a vector-matrix by the rule det \[a v; w b\] = ab − v⋅w. This determinant is a quadratic form on Zorn's algebra which satisfies the composition rule: det(AB)=det(A)det(B). Zorn's vector-matrix algebra is, in fact, isomorphic to the algebra of split-octonions.”

**Sources:**

- M. Zorn, Theorie der alternativen Ringe, Abh. Math. Sem. Univ. Hamburg (1930)

### Triple systems capture symmetric-space brackets where binary products fail to close

**Remember:** Replacing binary multiplication with a trilinear map (⋅,⋅,⋅): V³ → V models symmetric-space curvature directly.

*Makes the theorem clean to state or prove.* Rank \#4826. MSC 17A40 (Ternary compositions), 53C35. arXiv math.RA, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A triple system (or ternar) over a field F is a vector space V equipped with an F-trilinear map (⋅, ⋅, ⋅): V × V × V → V. Its two primary classes are Lie triple systems and Jordan triple systems.

**Problem.** Every Lie algebra yields a Lie triple system via \[\[u, v\], w\] and every Jordan algebra yields a Jordan triple system, providing the algebraic backbone classifying symmetric spaces, Hermitian symmetric spaces, and symmetric R-spaces.

**How the definition helps.** In a ℤ<sub>2</sub>-graded Lie algebra 𝔤 = 𝔥 ⊕ 𝔭 of a symmetric space, the odd tangent space 𝔭 is not closed under \[u, v\] ∈ 𝔥, but IS closed under the triple bracket \[\[u, v\], w\] ∈ 𝔭 (our own). Abstracting the ternary operation makes curvature-preserving symmetries purely algebraic; the hard work lies in classifying simple triple systems (our own).

**Wikipedia:** [Triple system](https://en.wikipedia.org/wiki/Triple_system). It says: “In algebra, a triple system (or ternar) is a vector space V over a field F together with a F-trilinear map (⋅,⋅,⋅):V×V×V→V. The most important examples are Lie triple systems and Jordan triple systems. They were introduced by Nathan Jacobson in 1949. They are important in the theories of symmetric spaces, particularly Hermitian symmetric spaces and their generalizations (symmetric R-spaces and their noncompact duals).”

**Sources:**

- N. Jacobson, Lie and Jordan triple systems, Amer. J. Math. (1949)

### The Nambu–Filippov fundamental identity extends Lie derivations to n-ary brackets

**Remember:** Making an alternating n-ary bracket act as a derivation defines n-Lie algebras and volume-preserving flows.

*True by definition.* Rank \#8820. MSC 17A42 (Other n-ary compositions (n ≥ 3)), 53D17. arXiv math.RA, math.SG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** An n-Lie (Filippov) or Nambu–Poisson bracket is a completely antisymmetric n-linear map {⋅,…,⋅} satisfying the Filippov Fundamental Identity, stating that fixing the first n − 1 slots gives a derivation of the n-ary bracket (and of the commutative product in the Nambu–Poisson case).

**Problem.** For N − 1 Hamiltonians H<sub>1</sub>, …, H<sub>N−1</sub>, the Nambu flow df/dt = {f, H<sub>1</sub>, …, H<sub>N−1</sub>} preserves the Nambu bracket and phase-space volume (Liouville's theorem), reducing at N = 2 to ordinary Poisson mechanics.

**How the definition helps.** Imposing the Fundamental Identity builds time-invariance of the n-ary bracket directly into the axiom, just as the Jacobi identity makes Hamiltonian flows Poisson maps (our own). In finite-dimensional n-Lie algebras (n ≥ 3), the rigidity of the Fundamental Identity forces every simple n-Lie algebra to be the unique (n + 1)-dimensional cross-product algebra (our own).

**Wikipedia:** [Nambu mechanics](https://en.wikipedia.org/wiki/Nambu_mechanics). It says: “whence the Filippov Identities (FI) (evocative of the Jacobi identities, but unlike them, not antisymmetrized in all arguments, for N ≥ 2 ): {f1,⋯, fN−1, {g1,⋯, gN}}={{f1,⋯, fN−1, g1}, g2,⋯, gN}+{g1,{f1,⋯,fN−1, g2},⋯,gN}+… +{g1,⋯,gN−1,{f1,⋯,fN−1, gN}}, so that {f1, ..., fN−1, •} acts as a generalized derivation over the N-fold product {. ,..., .}.”

**Sources:**

- V. T. Filippov, n-Lie algebras, Sib. Math. J. (1985)
- L. Takhtajan, On foundation of the generalized Nambu mechanics, Comm. Math. Phys. (1994)

### Graded derivations with Koszul signs stay closed under the graded commutator

**Remember:** Inserting the sign (−1)<sup>\|a\|\|D\|</sup> into the graded Leibniz rule keeps derivations closed under the graded commutator.

*True by definition.* Rank \#11289. MSC 17A36 (Automorphisms, derivations, other operators (nonassociative rings and algebras)), 17A70. arXiv math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a graded (possibly nonassociative) algebra A, a homogeneous linear map D of degree \|D\| is a graded derivation (with sign ε = −1) if D(ab) = D(a)b + (−1)<sup>\|a\|\|D\|</sup> a D(b) for homogeneous a and any b.

**Problem.** Graded derivations of any graded algebra form a graded Lie superalgebra under the graded commutator \[D<sub>1</sub>, D<sub>2</sub>\] = D<sub>1</sub> D<sub>2</sub> − (−1)<sup>\|D<sub>1</sub>\|\|D<sub>2</sub>\|</sup> D<sub>2</sub> D<sub>1</sub>, unifying exterior derivatives, interior contractions, and superalgebra symmetries.

**How the definition helps.** The Koszul sign (−1)<sup>\|a\|\|D\|</sup> matches the sign picked up when D<sub>1</sub> and D<sub>2</sub> swap past a, making all cross terms cancel in \[D<sub>1</sub>, D<sub>2</sub>\](ab) without assuming associativity (our own). Verifying graded Jacobi then follows automatically from the associative endomorphism superalgebra End(A) (our own).

**Wikipedia:** [Derivation (differential algebra)](https://en.wikipedia.org/wiki/Derivation_%28differential_algebra%29). It says: “Given a graded algebra A and a homogeneous linear map D of grade \|D\| on A, D is a homogeneous derivation if D(ab)=D(a)b+ε\|a\|\|D\|aD(b) for every homogeneous element A and every element b of A for a commutator factor ε=±1.”

**Sources:**

- V. G. Kac, Lie superalgebras, Adv. Math. (1977)

### Noncommutative Jordan algebras equate operator commutations with Jordan-admissibility

**Remember:** Requiring L<sub>x</sub>, R<sub>x</sub>, L<sub>x²</sub>, R<sub>x²</sub> to commute makes an algebra flexible and Jordan-admissible, transferring Jordan theory.

*True by definition.* Rank \#12716. MSC 17A15 (Noncommutative Jordan algebras), 17A20. arXiv math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A noncommutative Jordan algebra (in characteristic ≠ 2) is an algebra in which the four multiplication operators L<sub>x</sub>, R<sub>x</sub>, L<sub>x²</sub>, and R<sub>x²</sub> all commute with one another.

**Problem.** Over any field of characteristic not 2, noncommutative Jordan algebras coincide exactly with flexible Jordan-admissible algebras, so their symmetrized product a ∘ b = ab + ba is a Jordan algebra.

**How the definition helps.** Commutation of L<sub>x</sub> with R<sub>x</sub> is literally flexibility (xy)x = x(yx), while commuting with L<sub>x²</sub> and R<sub>x²</sub> yields the Jordan identity for a ∘ b = ab + ba (our own). That equivalence lets Peirce decompositions and Jordan structure theory govern noncommutative algebras such as quasi-associative and quadratic flexible algebras (our own).

**Wikipedia:** [Noncommutative Jordan algebra](https://en.wikipedia.org/wiki/Noncommutative_Jordan_algebra). It says: “In algebra, a noncommutative Jordan algebra is an algebra, usually over a field of characteristic not 2, such that the four operations of left and right multiplication by x and x2 all commute with each other. Over fields of characteristic not 2, noncommutative Jordan algebras are the same as flexible Jordan-admissible algebras, where a Jordan-admissible algebra – introduced by Albert (1948) and named after Pascual Jordan – is a (possibly non-associative) algebra that becomes a Jordan algebra under the product a ∘ b = ab + ba.”

**Sources:**

- R. D. Schafer, Noncommutative Jordan algebras of characteristic 0, Proc. AMS (1955)

### Okubo algebras show non-unital composition algebras exist outside Hurwitz's list

**Remember:** Deforming traceless 3×3 matrices gives an 8D flexible non-unital composition division algebra outside Hurwitz's unital list.

*Rules out counterexamples.* Rank \#12032. MSC 17A20 (Flexible algebras), 17A75. arXiv math.RA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An Okubo (or pseudo-octonion) algebra is the 8-dimensional algebra of trace-zero 3×3 matrices with product X ∗ Y = aXY + bYX − (1/3)Tr(XY)I where a + b = 3ab = 1; its Hermitian subspace forms an 8-dimensional real algebra.

**Problem.** Okubo algebras are 8-dimensional flexible, power-associative, Lie-admissible composition algebras (and real division algebras in the Hermitian case) that are neither unital nor alternative.

**How the definition helps.** Dropping the requirement of a multiplicative unit removes the hypothesis forcing composition algebras to be alternative Hurwitz algebras (our own). The deformed trace-zero matrix product preserves the quadratic norm N(X) = Tr(X²)/2 directly by Cayley–Hamilton for 3×3 matrices, while flexibility holds because a + b = 1 symmetrizes X ∗ (Y ∗ X) (our own).

**Wikipedia:** [Okubo algebra](https://en.wikipedia.org/wiki/Okubo_algebra). It says: “Okubo algebras are composition algebras, flexible algebras A(BA) = (AB)A, Lie admissible algebras, and power associative, but are not associative, not alternative algebras, and do not have an identity element. Okubo's example was the algebra of 3-by-3 complex matrices with zero trace, with the product of X and Y given by aXY + bYX − Tr(XY)I/3, where I is the identity matrix and a and b satisfy a + b = 3ab = 1. The Hermitian elements form an 8-dimensional real non-associative division algebra.”

**Sources:**

- S. Okubo, Pseudo-quaternion and pseudo-octonion algebras, Hadronic J. (1978)

### Algebra mutation twists products into quasi-associative and Lie-admissible algebras

**Remember:** Mutating multiplication via (xa)y − (yb)x yields noncommutative Jordan and Lie-admissible algebras.

*True by definition.* Rank \#12929. MSC 17A15 (Noncommutative Jordan algebras), 17A01. arXiv math.RA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given an algebra A and elements a, b ∈ A, the left (a, b)-mutation A<sup>(a,b)</sup> has the same underlying vector space with product x ∗ y = (xa)y − (yb)x; when b = 0 it is the a-homotope, and for invertible a in unital A it is an isotope.

**Problem.** Every homotope of an associative (or alternative) algebra remains associative (or alternative), every (a, b)-mutation of an associative algebra is Lie-admissible, and scalar mutations λxy + (1 − λ)yx supply the simple quasi-associative noncommutative Jordan algebras.

**How the definition helps.** Associativity of (xa)y follows in one line from re-parenthesizing ((xa)y)a)z = (xa)((ya)z), and the commutator of a mutation reduces to a sandwich commutator obeying Jacobi (our own). The deeper work is Albert's classification showing that simple finite-dimensional noncommutative Jordan algebras are Jordan, quasi-associative, or quadratic (our own).

**Wikipedia:** [Mutation (algebra)](https://en.wikipedia.org/wiki/Mutation_%28algebra%29). It says: “For an element a of A, define the left a-homotope A(a) to be the algebra with multiplication x∗y=(xa)y. Similarly define the left (a,b) mutation A(a,b) x∗y=(xa)y−(yb)x. If A is associative then so is any homotope of A, and any mutation of A is Lie-admissible. If A is alternative then so is any homotope of A, and any mutation of A is Malcev-admissible.”

**Sources:**

- A. Elduque and H. C. Myung, Mutations of Alternative Algebras (1994)

### The reduced tensor module realizes the free Leibniz algebra without Hall bases

**Remember:** Setting \[a<sub>1</sub> ⊗ ⋯ ⊗ a<sub>n</sub>, x\] = a<sub>1</sub> ⊗ ⋯ ⊗ a<sub>n</sub> ⊗ x makes the tensor module itself the free Leibniz algebra on V.

*True by definition.* Rank \#12577. MSC 17A32 (Leibniz algebras), 17A50. arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** On the reduced tensor module T⁺(V) = ⨁<sub>i≥1</sub> V<sup>⊗i</sup>, define a right Leibniz bracket recursively by \[a<sub>1</sub> ⊗ ⋯ ⊗ a<sub>n</sub>, x\] = a<sub>1</sub> ⊗ ⋯ ⊗ a<sub>n</sub> ⊗ x for x ∈ V and extending to right arguments via the Leibniz derivation rule.

**Problem.** T⁺(V) with this explicit tensor-concatenation bracket is the free Leibniz algebra on V, giving an immediate monomial basis of dimension (dim V)ⁿ in degree n.

**How the definition helps.** Because the Leibniz identity rewrites every right-nested bracket into left-nested brackets, left-normed words a<sub>1</sub> ⊗ ⋯ ⊗ a<sub>n</sub> suffer no relations at all—unlike free Lie algebras, where skew-symmetry and Jacobi force Hall or Lyndon bases (our own). Checking the universal property is a direct induction on tensor length (our own).

**Wikipedia:** [Leibniz algebra](https://en.wikipedia.org/wiki/Leibniz_algebra). It says: “The tensor module, T(V)=⨁i=1∞V⊗i, of any vector space V can be turned into a Loday algebra such that \[a1⊗⋯⊗an,x\]=a1⊗⋯⊗an⊗x for a1,…,an,x∈V. This is the free Loday algebra over V.”

**Sources:**

- J.-L. Loday and T. Pirashvili, Universal enveloping algebras of Leibniz algebras and (co)homology, Math. Ann. (1993)

### The kernel of a quasifield forces every finite quasifield to have prime-power order

**Remember:** Isolating the associative right-distributive kernel K of a quasifield makes Q a vector space over a division ring.

*True by definition.* Rank \#11442. MSC 17A35 (Nonassociative division algebras), 51A40. arXiv math.RA, math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A left quasifield is a structure (Q, +, ·) where (Q, +) is a group, (Q \\ {0}, ·) is a loop, left distributivity holds, and ax = bx + c has a unique solution for a ≠ b. Its kernel K consists of elements c obeying a(bc) = (ab)c and (a + b)c = ac + bc.

**Problem.** The kernel K of any quasifield Q is a division ring over which Q is a vector space, so every finite quasifield (and every finite semifield) has prime-power order pⁿ.

**How the definition helps.** Restricting to elements that both associate and distribute on the right turns K into a division ring and makes right multiplication by K satisfy all vector-space axioms on Q (our own). For finite Q, Wedderburn's theorem forces K to be a finite field GF(q), so \|Q\| = qᵈ is a prime power (our own).

**Wikipedia:** [Quasifield](https://en.wikipedia.org/wiki/Quasifield). It says: “The kernel K of a quasifield Q is the set of all elements c such that: a⋅(b⋅c)=(a⋅b)⋅c ∀a,b∈Q (a+b)⋅c=(a⋅c)+(b⋅c) ∀a,b∈Q Restricting the binary operations + and ⋅ to K, one can shown that (K,+,⋅) is a division ring. One can now make a vector space of Q over K, with the following scalar multiplication : v⊗l=v⋅l ∀v∈Q,l∈K.”

**Sources:**

- D. R. Hughes and F. C. Piper, Projective Planes (1973)

### Lie triple systems reconstruct ℤ₂-graded Lie algebras from their odd parts

**Remember:** An odd subspace with T(x,y,z) = \[\[x,y\],z\] rebuilds its ℤ₂-graded Lie algebra when odd brackets act faithfully.

*Rules out counterexamples. Confidence: medium.* Rank \#9320. MSC 17A40 (Ternary compositions). arXiv math.RA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Take a Lie algebra split into even and odd parts, with brackets adding degrees modulo two. Its Lie triple system is the odd part with the triple product T(x,y,z) = \[\[x,y\],z\]. The standard embedding rebuilds a graded Lie algebra from it, with even part the span of the operators T(x,y,−).

**Problem.** The standard embedding recovers the original graded Lie algebra if brackets of odd elements span the even part, which acts faithfully on the odd part. Faithfully means that only zero acts by the zero operator.

**How the definition helps.** When brackets of odd elements span the even part, every even element acts on the odd part as a sum of operators T(x,y,−) (our own). Faithfulness then identifies the even part with the span of these operators (our own). Jacobi then matches the brackets (our own). An abelian graded Lie algebra with nonzero even part fails, since every T vanishes and the rebuilt even part is zero.

**nLab:** [Lie triple system](https://ncatlab.org/nlab/show/Lie+triple+system). It says: “any abelian ℤ/2-graded Lie algebra (hence with vanishing Lie bracket) converted into a Lie triple system and back into a ℤ/2-graded Lie algebra has a zero-dimensional space of even elements.”

**Sources:**

- [Oleg Smirnov, Imbedding of Lie triple systems into Lie algebras (2011)](https://doi.org/10.1016/j.jalgebra.2011.06.011)

### Dynkin diagrams reduce simple Lie algebra classification to positive-definite graphs

**Remember:** Encoding simple-root angles as 0, 1, 2, or 3 directed edges reduces Lie classification to graph geometry.

*Makes the theorem clean to state or prove.* Rank \#332. MSC 17B22 (Root systems), 17B20. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Dynkin diagram of a crystallographic root system has one vertex per simple root, with 4 cos²θ = 0, 1, 2, or 3 edges between vertices (an arrow pointing from longer to shorter root when unequal).

**Problem.** Connected Dynkin diagrams correspond bijectively to complex simple Lie algebras and consist solely of the four infinite families Aₙ, Bₙ, Cₙ, Dₙ and five exceptional graphs E₆, E₇, E₈, F₄, G₂.

**How the definition helps.** Positive definiteness of the Euclidean inner product forbids cycles, high-degree vertices, and long branches in the diagram (our own). Elementary graph pruning eliminates every candidate outside A–G in a few pages (our own).

**Wikipedia:** [Dynkin diagram](https://en.wikipedia.org/wiki/Dynkin_diagram). It says: “a Dynkin diagram, named for Eugene Dynkin, is a type of graph with some edges doubled or tripled (drawn as a double or triple line). Dynkin diagrams arise in the classification of semisimple Lie algebras over algebraically closed fields”

**Sources:**

- Eugene B. Dynkin, Classification of simple Lie groups, Mat. Sb. 18 (1946)

### The PBW filtration identifies gr U(𝔤) with the symmetric algebra S(𝔤)

**Remember:** Filtering U(𝔤) by generator degree makes gr U(𝔤) ≅ S(𝔤), giving ordered monomial bases and 𝔤 ↪︎ U(𝔤).

*Makes the theorem clean to state or prove.* Rank \#3464. MSC 17B35 (Universal enveloping (super)algebras). arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Equip the universal enveloping algebra U(𝔤) with the filtration where U<sub>n</sub>(𝔤) is spanned by products of at most n elements of 𝔤; its associated graded algebra is gr U(𝔤) = ⨁ U<sub>n</sub>(𝔤)/U<sub>n−1</sub>(𝔤).

**Problem.** Poincaré–Birkhoff–Witt theorem: the canonical map S(𝔤) → gr U(𝔤) is an algebra isomorphism. Consequently, ordered monomials in any basis of 𝔤 form a basis of U(𝔤), and 𝔤 embeds into U(𝔤).

**How the definition helps.** In U(𝔤), swapping adjacent factors produces a commutator of strictly lower degree, so gr U(𝔤) is automatically commutative and receives a surjection from S(𝔤) (our own). The Jacobi identity is the exact compatibility needed to show no extra relations collapse S(𝔤) (our own).

**Wikipedia:** [Poincaré–Birkhoff–Witt theorem](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Birkhoff%E2%80%93Witt_theorem). It says: “one can consider U(L) as a filtered algebra, equipped with the filtration given by specifying that v₁v₂⋯vₙ lies in filtered degree ≤ n. ... Corollary. If L is a Lie algebra over a field, the canonical map L → U(L) is injective.”

**Sources:**

- Ernst Witt, Treue Darstellung Liescher Ringe, J. Reine Angew. Math. 177 (1937)

### Reduced crystallographic root systems are exactly what Dynkin diagrams classify

**Remember:** Requiring 2(α,β)/(α,α) ∈ ℤ and only ±α parallel to α isolates the exact root systems of simple Lie algebras.

*Rules out counterexamples.* Rank \#116. MSC 17B22 (Root systems), 17B20. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A root system is a finite spanning set of nonzero Euclidean vectors, closed under the reflection perpendicular to each root. It is crystallographic if every 2(α,β)/(α,α) is an integer, and reduced if the only roots proportional to a root α are ±α.

**Problem.** Every irreducible reduced crystallographic root system has type Aₙ, Bₙ, Cₙ, Dₙ, E₆, E₇, E₈, F₄ or G₂. These are exactly the root systems of finite-dimensional complex simple Lie algebras.

**How the definition helps.** Integrality excludes systems such as the decagonal I₂(5), and reducedness excludes BCₙ, which contains both e₁ and 2e₁ (our own). Dynkin diagram classification gives the list, and the complex simple Lie algebras realize every type (our own).

**Wikipedia:** [Root system](https://en.wikipedia.org/wiki/Root_system). It says: “Other authors omit condition 2; then they call root systems satisfying condition 2 reduced. In this article, all root systems are assumed to be reduced and crystallographic.”

**Sources:**

- [Killing, W. (1888). Die Zusammensetzung der stetigen endlichen Transformationsgruppen. Mathematische Annalen 33, 1–48.](https://doi.org/10.1007/BF01444109)

### Highest-weight vectors classify all finite-dimensional irreducible representations

**Remember:** A Cartan weight-λ vector killed by 𝔫⁺ uniquely indexes each finite-dimensional irrep by dominant integral λ.

*Makes the theorem clean to state or prove.* Rank \#3747. MSC 17B10 (Representations of Lie algebras and Lie superalgebras, algebraic theory (weights)). arXiv math.RT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a representation V of a complex semisimple Lie algebra 𝔤 = 𝔫⁻ ⊕ 𝔥 ⊕ 𝔫⁺, a weight space V\_μ consists of simultaneous 𝔥-eigenvectors with eigenvalue μ ∈ 𝔥\*, and a highest-weight vector is a nonzero v ∈ V\_λ killed by 𝔫⁺.

**Problem.** Theorem of the Highest Weight: finite-dimensional irreducible 𝔤-modules correspond bijectively to dominant integral weights λ via their unique (up to scalar) highest-weight vector.

**How the definition helps.** Any finite-dimensional representation has a maximal weight killed by 𝔫⁺, and applying 𝔫⁻ generates the whole irreducible module from that single vector (our own). Restricting to each simple root 𝔰𝔩₂-triple forces λ(hᵢ) ∈ ℤ<sub>≥0</sub>, characterizing finite-dimensionality purely by dominant integrality (our own).

**Wikipedia:** [Theorem of the highest weight](https://en.wikipedia.org/wiki/Theorem_of_the_highest_weight). It says: “The theorem states that there is a bijection λ ↦ \[V\_λ\] from the set of 'dominant integral elements' to the set of equivalence classes of irreducible representations of 𝔤 or K.”

**Sources:**

- Élie Cartan, Les groupes projectifs qui ne laissent invariante aucune multiplicité plane, Bull. Soc. Math. France 41 (1913)

### Simple roots split every root system into nonnegative and nonpositive integer sums

**Remember:** Indecomposable positive roots form a basis with all-nonnegative or all-nonpositive coordinates per chamber.

*Makes the theorem clean to state or prove.* Rank \#284. MSC 17B22 (Root systems). arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Given a hyperplane splitting a root system Φ into positive roots Φ⁺ and negative roots Φ⁻, a simple root is a positive root that cannot be written as a sum of two positive roots.

**Problem.** The simple roots form a basis of the ambient space in which every root has either all nonnegative or all nonpositive integer coefficients, and the Weyl group acts simply transitively on bases (Weyl chambers).

**How the definition helps.** Because two distinct simple roots form an obtuse angle (α, β) ≤ 0, they are automatically linearly independent (our own). Every positive root decomposes by height induction into simple roots, and simple reflections generate the Weyl group cleanly (our own).

**Wikipedia:** [Root system](https://en.wikipedia.org/wiki/Root_system). It says: “a root system is a configuration of vectors in a Euclidean space satisfying certain geometrical properties. The concept is fundamental in the theory of Lie groups and Lie algebras, especially the classification and representation theory of semisimple Lie algebras.”

**Sources:**

- Nicolas Bourbaki, Lie Groups and Lie Algebras, Ch. IV–VI (1968)

### The Casimir tensor gives a basis-free central element in U(𝔤)

**Remember:** Multiplying the invariant-form dual of id\_𝔤 in U(𝔤) produces a basis-free central element ∑xᵢxⁱ.

*True by definition. Confidence: medium.* Rank \#4374. MSC 17B35 (Universal enveloping (super)algebras), 17B10. arXiv math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let B be an invariant nondegenerate symmetric bilinear form on a finite-dimensional complex Lie algebra 𝔤. Then B turns the identity map of 𝔤 into a tensor in 𝔤 ⊗ 𝔤, and the Casimir element is its image under multiplication in U(𝔤) (our own). In a basis xᵢ with B-dual basis xⁱ, it is ∑ xᵢxⁱ.

**Problem.** The resulting Casimir element is independent of the basis and commutes with every element of U(𝔤).

**How the definition helps.** The identity map involves no basis and commutes with every adjoint operator (our own). Invariance of B carries this to the tensor, and multiplication turns the adjoint action into commutators (our own). So the element commutes with each generator of U(𝔤), hence with all of U(𝔤) (our own).

**Wikipedia:** [Casimir element](https://en.wikipedia.org/wiki/Casimir_element). It says: “Although the definition relies on a choice of basis for the Lie algebra, it is easy to show that Ω is independent of this choice.”

**Sources:**

- [H. Casimir and B. L. van der Waerden, Algebraischer Beweis der vollständigen Reduzibilität der Darstellungen halbeinfacher Liescher Gruppen, Mathematische Annalen 111 (1935) 1–12](https://doi.org/10.1007/bf01472196)

### Induced Verma modules build a unique irreducible of every highest weight

**Remember:** Inducing M(λ) = U(𝔤) ⊗<sub>U(𝔟)</sub> ℂ\_λ gives a universal highest-weight module with a unique simple quotient L(λ).

*Makes the theorem clean to state or prove.* Rank \#3851. MSC 17B10 (Representations of Lie algebras and Lie superalgebras, algebraic theory (weights)), 22E47, 81R10. arXiv math.RT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let 𝔤 be a complex semisimple Lie algebra with Cartan subalgebra 𝔥 and Borel subalgebra 𝔟, which is 𝔥 plus the positive root spaces. For a linear form λ on 𝔥, let 𝔟 act on a line ℂλ by λ on 𝔥 and by zero on its root spaces. The Verma module is M(λ) = U(𝔤) ⊗ ℂλ, with the tensor product over U(𝔟).

**Problem.** For every linear form λ on 𝔥, the Verma module M(λ) has a unique irreducible quotient. So, up to isomorphism, exactly one irreducible module has highest weight λ, that is, a generating vector of weight λ killed by the positive root spaces.

**How the definition helps.** Every module of highest weight λ is a quotient of M(λ), and by the Poincaré–Birkhoff–Witt theorem the λ-weight space of M(λ) is one line (our own). A submodule is proper exactly when it misses that line, so the sum of all proper submodules is still proper (our own). This sum is the unique maximal submodule, so the irreducible quotient is unique (our own).

**Wikipedia:** [Verma module](https://en.wikipedia.org/wiki/Verma_module), [Theorem of the highest weight](https://en.wikipedia.org/wiki/Theorem_of_the_highest_weight). It says: “In any case, the Verma module gives—for any λ, not necessarily dominant or integral—a representation with highest weight λ. The price we pay for this relatively simple construction is that Wλ is always infinite dimensional.”

**Sources:**

- [Verma, D.-N. (1968). Structure of certain induced representations of complex semisimple Lie algebras. Bulletin of the AMS 74, 160–167.](https://doi.org/10.1090/S0002-9904-1968-11921-4)
- [Bernshtein, I. N., Gel'fand, I. M., Gel'fand, S. I. (1971). Structure of representations generated by vectors of highest weight. Functional Analysis and Its Applications 5, 1–8.](https://doi.org/10.1007/BF01075841)

### The Harish-Chandra homomorphism identifies Z(U(𝔤)) with Weyl-invariant polynomials

**Remember:** Projecting Z(U(𝔤)) → U(𝔥) along 𝔫⁻U(𝔤) + U(𝔤)𝔫⁺ and shifting by ρ turns the center into S(𝔥)<sup>W</sup>.

*Makes the theorem clean to state or prove.* Rank \#5026. MSC 17B35 (Universal enveloping (super)algebras), 17B10, 16S30. arXiv math.RT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** By PBW, U(𝔤) = U(𝔥) ⊕ (𝔫⁻U(𝔤) + U(𝔤)𝔫⁺). The Harish-Chandra homomorphism projects a central element z ∈ Z(U(𝔤)) onto U(𝔥) = S(𝔥\*) and shifts λ ↦ λ − ρ, where ρ is half the positive root sum.

**Problem.** Harish-Chandra isomorphism: this map is an algebra isomorphism from the center Z(U(𝔤)) of a complex reductive Lie algebra onto the Weyl-invariant polynomials S(𝔥)<sup>W</sup>.

**How the definition helps.** A central element acts on the Verma module M(λ) by evaluating its projection at λ (our own). Shifting by ρ turns the Weyl-group linkage of Verma modules into ordinary W-invariance, identifying the entire center as a polynomial ring (our own).

**Wikipedia:** [Harish-Chandra isomorphism](https://en.wikipedia.org/wiki/Harish-Chandra_isomorphism). It says: “The isomorphism maps the center Z(U(𝔤)) of the universal enveloping algebra U(𝔤) of a reductive Lie algebra 𝔤 to the elements S(𝔥)<sup>W</sup> of the symmetric algebra S(𝔥) of a Cartan subalgebra 𝔥 that are invariant under the Weyl group W.”

**Sources:**

- Harish-Chandra, On some applications of the universal enveloping algebra of a semisimple Lie algebra, Trans. AMS 70 (1951)

### Nilpotent self-normalizing Cartan subalgebras make the rank an invariant

**Remember:** A Cartan subalgebra is nilpotent and self-normalizing; over ℂ all are conjugate, making rank well defined.

*Rules out counterexamples.* Rank \#1216. MSC 17B05 (Structure theory for Lie algebras and superalgebras), 17B20. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Cartan subalgebra of a finite-dimensional Lie algebra is a nilpotent subalgebra C that equals its own normalizer, the set of x with \[x,C\] ⊆ C.

**Problem.** Over an algebraically closed field of characteristic 0, all Cartan subalgebras of a finite-dimensional Lie algebra are conjugate under automorphisms. So their common dimension, the rank, is an invariant.

**How the definition helps.** The Cartan conjugacy theorem applies to exactly these subalgebras over an algebraically closed field of characteristic zero, and conjugate subalgebras have equal dimension (our own). Maximal abelian subalgebras would not work. In sl₂ₙ(ℂ) for n ≥ 2, the matrices supported in the upper right n×n block commute and span dimension n², more than the rank 2n − 1 (our own).

**Wikipedia:** [Cartan subalgebra](https://en.wikipedia.org/wiki/Cartan_subalgebra). It says: “The dimension of a Cartan subalgebra is not in general the maximal dimension of an abelian subalgebra, even for complex simple Lie algebras.”

**Sources:** none listed.

### Chevalley's integral basis builds the finite groups of Lie type uniformly

**Remember:** Choosing root vectors with integer structure constants \[e\_α,e\_β\] = ±(p+1)e<sub>α+β</sub> reduces 𝔤 cleanly mod any prime.

*Makes the theorem clean to state or prove.* Rank \#4233. MSC 17B20 (Simple, semisimple, reductive (super)algebras), 20G40. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Chevalley basis of a complex simple Lie algebra consists of the simple coroots hᵢ and one root vector eα for each root α. It satisfies \[eα,e₋α\] = hα, and \[eα,eβ\] = ±(p+1)eα₊β when α+β is a root. Here p is the largest j ≥ 0 with β − jα a root, so all structure constants are integers.

**Problem.** For each complex simple Lie algebra and finite field, the adjoint Chevalley construction gives a finite group, simple apart from the small-field exceptions. This construction includes the classical untwisted types and the exceptional types E₆, E₇, E₈, F₄ and G₂.

**How the definition helps.** Integer structure constants make the divided powers eαⁿ/n! act integrally, so the root group elements exp(t eα) make sense over every finite field (our own). They generate the finite adjoint Chevalley group. Chevalley’s simplicity theorem gives simplicity apart from the small-field exceptions (our own).

**Wikipedia:** [Group of Lie type](https://en.wikipedia.org/wiki/Group_of_Lie_type). It says: “Chevalley constructed a Chevalley basis (a sort of integral form but over finite fields) for all the complex simple Lie algebras”

**Sources:**

- [C. Chevalley, Sur certains groupes simples, Tôhoku Mathematical Journal 7 (1955) 14–66](https://doi.org/10.2748/tmj/1178245104)

### Defining cohomology as Ext lets the Casimir kill cohomology of nontrivial irreps

**Remember:** Viewing Hⁿ(𝔤,M) as Extⁿ<sub>U(𝔤)</sub>(k,M) lets the Casimir act as both 0 and an invertible scalar, forcing Hⁿ = 0.

*True by definition.* Rank \#5328. MSC 17B56 (Cohomology of Lie (super)algebras), 17B10. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a Lie algebra 𝔤 over k and a module M, Hⁿ(𝔤,M) is Extⁿ over U(𝔤) from the trivial module k to M. So a central element of U(𝔤) acts on it through either argument, with the same result (our own).

**Problem.** Let 𝔤 be a finite-dimensional semisimple Lie algebra over a field of characteristic zero. If V is a finite-dimensional irreducible module on which 𝔤 acts nontrivially, then Hⁿ(𝔤,V) = 0 for every n.

**How the definition helps.** The Killing-form Casimir is central, acts by zero on k, and acts invertibly on a nontrivial irreducible V under these hypotheses (our own). Acting through k and through V gives the same map on Ext, which is both zero and invertible. So Ext vanishes (our own).

**Wikipedia:** [Whitehead's lemma (Lie algebra)](https://en.wikipedia.org/wiki/Whitehead%27s_lemma_%28Lie_algebra%29), [Lie algebra cohomology](https://en.wikipedia.org/wiki/Lie_algebra_cohomology). It says: “further let V be irreducible under the 𝔤-action and let 𝔤 act nontrivially, so 𝔤 · V ≠ 0. Then H<sup>q</sup>(𝔤,V) = 0 for all q ≥ 0.”

**Sources:** none listed.

### Locality and translation in a vertex algebra immediately imply skew symmetry

**Remember:** Clearing poles with (z−w)ᴺ\[Y(u,z),Y(v,w)\] = 0 plus translation covariance directly yields Y(u,z)v = e<sup>zT</sup>Y(v,−z)u.

*True by definition.* Rank \#3736. MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A vertex algebra is a space with a vacuum vector 1, an operator T, and for each state u a series Y(u,z) of operators, with three axioms. Locality: (z − w)ᴺ\[Y(u,z),Y(v,w)\] = 0 for some N ≥ 0. Translation and creation: \[T,Y(u,z)\] = ∂Y(u,z)/∂z, T1 = 0, and Y(u,z)1 has no negative powers and constant term u.

**Problem.** For all states u,v in a complex vertex algebra, skew symmetry gives Y(u,z)v = exp(zT)Y(v,−z)u.

**How the definition helps.** Apply locality to the vacuum and use Y(a,w)1 = exp(wT)a (our own). Translation covariance rewrites the reversed product as exp(zT)Y(v,w − z)u (our own). After clearing poles, set w = 0 and cancel the common power of z (our own).

**Wikipedia:** [Vertex operator algebra](https://en.wikipedia.org/wiki/Vertex_operator_algebra). It says: “(skew-symmetry) Y(u,z)v=eᶻᵀY(v,−z)u”

**Sources:**

- [Frenkel and Ben-Zvi, Vertex Algebras and Algebraic Curves](https://doi.org/10.1090/surv/088)

### Polynomial Jordan–Chevalley splitting lifts operator normal form into semisimple 𝔤

**Remember:** Writing T = T<sub>s</sub> + T<sub>n</sub> as polynomials in T preserves derivations and lifts to abstract x = x<sub>s</sub> + x<sub>n</sub> in semisimple 𝔤.

*True by definition.* Rank \#2576. MSC 17B40 (Automorphisms, derivations, other operators for Lie algebras and super algebras), 17B05. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Jordan–Chevalley decomposition writes any linear operator T on a finite-dimensional space (over a perfect field) uniquely as T = T<sub>s</sub> + T<sub>n</sub> with T<sub>s</sub> semisimple, T<sub>n</sub> nilpotent, \[T<sub>s</sub>, T<sub>n</sub>\] = 0, and both T<sub>s</sub>, T<sub>n</sub> polynomials in T without constant term.

**Problem.** In any finite-dimensional semisimple Lie algebra 𝔤 in characteristic zero, every element x decomposes uniquely as x = x<sub>s</sub> + x<sub>n</sub> with \[x<sub>s</sub>, x<sub>n</sub>\] = 0, ad(x<sub>s</sub>) semisimple, and ad(x<sub>n</sub>) nilpotent, matching the matrix decomposition in every representation.

**How the definition helps.** Because T<sub>s</sub> and T<sub>n</sub> are polynomials in T, if T = ad(x) is a derivation of 𝔤 then both ad(x)<sub>s</sub> and ad(x)<sub>n</sub> are automatically derivations of 𝔤 (our own). Since every derivation of semisimple 𝔤 is inner, they lift uniquely to x<sub>s</sub>, x<sub>n</sub> ∈ 𝔤, and preservation under all representations follows from Weyl's complete reducibility (our own).

**Wikipedia:** [Jordan–Chevalley decomposition](https://en.wikipedia.org/wiki/Jordan%E2%80%93Chevalley_decomposition). It says: “Specifically, one part is potentially diagonalisable and the other is nilpotent. The two parts are polynomials in the operator, which makes them behave nicely in algebraic manipulations. It is closely related to the Wedderburn principal theorem about associative algebras, which also leads to several analogues in Lie algebras.”

**Sources:**

- J. E. Humphreys, Introduction to Lie Algebras and Representation Theory (1972)

### Lax pairs rewrite nonlinear flows as Lie commutators so eigenvalues stay constant

**Remember:** Putting a flow in Lax form dL/dt = \[P, L\] forces similarity evolution, making all eigenvalues and Tr(Lⁿ) conserved.

*True by definition.* Rank \#1538. MSC 17B80 (Applications of Lie algebras and superalgebras to integrable systems), 37K10, 34L25. arXiv math.SG, nlin.SI. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Lax pair for a dynamical system or PDE is a pair of time-dependent operators or Lie-algebra elements (L(t), P(t)) obeying the commutator equation dL/dt = \[P, L\] = PL − LP.

**Problem.** Whenever a system admits a Lax pair, L(t) evolves isospectrally (L(t) = U(t)L(0)U(t)⁻¹), so every eigenvalue and every trace invariant Tr(L(t)ⁿ) is automatically conserved in time.

**How the definition helps.** Differentiating Tr(Lⁿ) gives n Tr(Lⁿ⁻¹\[P, L\]) = 0 in one line by cyclicity of trace, and integrating dU/dt = PU conjugates L(0) directly to L(t) (our own). All the ingenuity moves into finding a Lax pair (often inside a loop algebra with spectral parameter z) for a given integrable PDE such as KdV or Toda (our own).

**Wikipedia:** [Lax pair](https://en.wikipedia.org/wiki/Lax_pair). It says: “A Lax pair is a pair of matrices or operators L(t),P(t) dependent on time, acting on a fixed Hilbert space, and satisfying Lax's equation: dL/dt=\[P,L\], where \[P,L\]=PL−LP is the commutator. The result can also be shown using the invariants tr(Ln) for any n. These satisfy d/dt tr(Ln)=0 due to the Lax equation, and since the characteristic polynomial can be written in terms of these traces, the spectrum is preserved by the flow.”

**Sources:**

- P. D. Lax, Integrals of nonlinear equations of evolution and solitary waves, Comm. Pure Appl. Math. (1968)

### Maximal solvable Borel subalgebras give the triangular decomposition

**Remember:** A Borel subalgebra is a maximal solvable subalgebra; over ℂ all are conjugate and split 𝔤 = 𝔫⁻ ⊕ 𝔥 ⊕ 𝔫⁺.

*Makes the theorem clean to state or prove.* Rank \#4494. MSC 17B05 (Structure theory for Lie algebras and superalgebras), 17B20. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Borel subalgebra of a finite-dimensional complex Lie algebra 𝔤 is a maximal solvable subalgebra.

**Problem.** All Borel subalgebras of a complex semisimple Lie algebra 𝔤 are conjugate under inner automorphisms, and each takes the form 𝔟 = 𝔥 ⊕ 𝔫⁺ for a Cartan subalgebra 𝔥 and positive root spaces 𝔫⁺.

**How the definition helps.** Maximality forces a Borel subalgebra to contain a Cartan subalgebra and one root space from every opposite pair ±α, generalizing upper-triangular matrices (our own). Conjugacy makes highest-weight theory and Verma modules independent of the chosen Borel (our own).

**Wikipedia:** [Borel subalgebra](https://en.wikipedia.org/wiki/Borel_subalgebra). It says: “a Borel subalgebra of a Lie algebra 𝔤 is a maximal solvable subalgebra.”

**Sources:**

- James E. Humphreys, Introduction to Lie Algebras and Representation Theory (1972)

### Cartan involutions split real semisimple algebras into compact and symmetric parts

**Remember:** An involution θ with −B(x,θy) &gt; 0 splits 𝔤 = 𝔨 ⊕ 𝔭 into compact subalgebra and symmetric complement.

*Makes the theorem clean to state or prove.* Rank \#3738. MSC 17B20 (Simple, semisimple, reductive (super)algebras), 17B05. arXiv math.RT, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Cartan involution on a real semisimple Lie algebra 𝔤 is an automorphism θ with θ² = id such that B\_θ(x, y) = −B(x, θy) is positive definite, where B is the Killing form. Its +1 and −1 eigenspaces give the Cartan decomposition 𝔤 = 𝔨 ⊕ 𝔭.

**Problem.** Every real semisimple Lie algebra has a Cartan involution, unique up to inner automorphism; the Killing form is negative definite on 𝔨 and positive definite on 𝔭, and 𝔨 ⊕ i𝔭 is a compact real form of 𝔤\_ℂ.

**How the definition helps.** Because θ is an automorphism of order 2, the eigenspaces satisfy \[𝔨,𝔨\] ⊆ 𝔨, \[𝔨,𝔭\] ⊆ 𝔭, and \[𝔭,𝔭\] ⊆ 𝔨 immediately (our own). Positivity of −B(x,θy) forces opposite Killing signs on 𝔨 and 𝔭, turning real structure theory into compact Lie theory plus involutions (our own).

**Wikipedia:** [Cartan decomposition](https://en.wikipedia.org/wiki/Cartan_decomposition). It says: “Such an involution is called a Cartan involution on 𝔤 if B\_θ(X,Y) := −B(X,θY) is a positive definite bilinear form. ... The special feature of a Cartan decomposition is that the Killing form is negative definite on 𝔨 and positive definite on 𝔭.”

**Sources:**

- Anthony W. Knapp, Lie Groups Beyond an Introduction (2002)

### H² classifying abelian extensions turns Levi decomposition into vanishing

**Remember:** H²(𝔰,M) classifies abelian extensions with 0 = split, turning Levi's theorem into Whitehead's H² = 0.

*True by definition.* Rank \#7489. MSC 17B56 (Cohomology of Lie (super)algebras), 17B05. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a Lie algebra 𝔰 and module M, H²(𝔰,M) classifies, up to equivalence, extensions of 𝔰 by an abelian ideal M with the given action. The zero class is exactly the split extensions, those with a Lie algebra section of the quotient map (our own).

**Problem.** Let 𝔤 be a finite-dimensional Lie algebra over a field of characteristic zero, with radical 𝔯 (its largest solvable ideal). Then 𝔤 = 𝔰 ⋉ 𝔯 for a semisimple subalgebra 𝔰, so 𝔤 = 𝔰 ⊕ 𝔯 as vector spaces (Levi).

**How the definition helps.** Induct on the dimension of the radical, and take the last nonzero term I of its derived series, an abelian ideal of 𝔤 (our own). The preimage in 𝔤 of a Levi factor of 𝔤/I is an extension of a semisimple algebra by I (our own). Whitehead’s second lemma makes its class zero, so it splits and gives a Levi factor of 𝔤 (our own).

**Wikipedia:** [Lie algebra cohomology](https://en.wikipedia.org/wiki/Lie_algebra_cohomology), [Whitehead's lemma (Lie algebra)](https://en.wikipedia.org/wiki/Whitehead%27s_lemma_%28Lie_algebra%29). It says: “Similarly, Whitehead's second lemma states that under the conditions of the first lemma, also H²(𝔤,V) = 0.”

**Sources:** none listed.

### The Freudenthal–Tits magic square builds 𝔣<sub>4</sub>, 𝔢<sub>6</sub>, 𝔢<sub>7</sub>, 𝔢<sub>8</sub> from composition algebras

**Remember:** Pairing any two composition algebras A, B builds a symmetric 4×4 table whose octonion row yields 𝔣<sub>4</sub>, 𝔢<sub>6</sub>, 𝔢<sub>7</sub>, and 𝔢<sub>8</sub>.

*True by definition.* Rank \#6144. MSC 17B25 (Exceptional (super)algebras), 17C40. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Freudenthal–Tits magic square associates a Lie algebra M(A, B) to every pair of composition algebras A, B ∈ {ℝ, ℂ, ℍ, 𝕆}, via Tits's formula Der(A) ⊕ Der(J<sub>3</sub>(B)) ⊕ (A<sub>0</sub> ⊗ J<sub>3</sub>(B)<sub>0</sub>) or Vinberg's manifestly symmetric triality formula.

**Problem.** The resulting 4×4 square is symmetric in A and B and constructs all four exceptional Lie algebras 𝔣<sub>4</sub>, 𝔢<sub>6</sub>, 𝔢<sub>7</sub>, 𝔢<sub>8</sub> uniformly along the octonion row and column.

**How the definition helps.** Packaging traceless composition elements together with derivations and traceless 3×3 Hermitian Jordan matrices reduces the bracket of 𝔢<sub>8</sub> to octonion and Albert-algebra identities (our own). Vinberg's symmetric reformulation using triality makes the symmetry M(A, B) ≅ M(B, A) transparent, while checking the Jacobi identity carries the algebraic labor (our own).

**Wikipedia:** [Freudenthal magic square](https://en.wikipedia.org/wiki/Freudenthal_magic_square). It says: “It associates a Lie algebra to a pair of division algebras A, B. The "magic" of the Freudenthal magic square is that the constructed Lie algebra is symmetric in A and B, despite the original construction not being symmetric, though Vinberg's symmetric method gives a symmetric construction. The Freudenthal magic square includes all of the exceptional Lie groups apart from G2.”

**Sources:**

- J. Tits, Algèbres alternatives, algèbres de Jordan et algèbres de Lie exceptionnelles, Indag. Math. (1966)
- J. C. Baez, The Octonions, Bull. AMS (2002)

### Codifferentials turn all higher L∞ Jacobi identities into D² = 0

**Remember:** Packaging all n-ary brackets as a degree −1 coderivation D on S<sup>c</sup>(𝔤\[1\]) turns every higher Jacobi law into D² = 0.

*Makes the theorem clean to state or prove.* Rank \#3275. MSC 17B55 (Homological methods in Lie (super)algebras), 18M70. arXiv math.QA, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An uncurved L∞ structure on a graded vector space 𝔤 in characteristic zero is one map D of degree −1 with D² = 0. The map D is a coderivation, the dual of a derivation, on the reduced symmetric coalgebra on the suspension of 𝔤, which is cofree. Its component with n inputs and one output is the n-ary bracket.

**Problem.** A family of graded skew brackets of the prescribed degrees satisfies the higher Jacobi identities exactly when its associated coderivation squares to zero. L∞ morphisms are differential graded coalgebra maps between the corresponding coalgebras.

**How the definition helps.** By cofreeness, the suspended brackets determine a unique coderivation D (our own). Its square D² is again a coderivation, so its projections to the cogenerators determine it (our own). In each arity that projection is the corresponding higher Jacobi identity (our own).

**nLab:** [L-infinity-algebra](https://ncatlab.org/nlab/show/L-infinity-algebra). It says: “The higher Jacobi identity is equivalently the condition that D² = 0.”

**Sources:**

- [Tom Lada, Jim Stasheff, Introduction to sh Lie algebras for physicists, Int. J. Theor. Phys. 32 (1993), arXiv:hep-th/9209099](https://arxiv.org/abs/hep-th/9209099)
- [Tom Lada, Martin Markl, Strongly homotopy Lie algebras, Comm. Algebra 23 (1995), arXiv:hep-th/9406095](https://arxiv.org/abs/hep-th/9406095)

### Loop algebras with degree derivation and 2-cocycle build affine Kac–Moody algebras

**Remember:** Extending 𝔤 ⊗ K\[t, t⁻¹\] by a central charge k̂ and d = t d/dt builds every untwisted affine Lie algebra.

*True by definition.* Rank \#3494. MSC 17B65 (Infinite-dimensional Lie (super)algebras), 17B67. arXiv math.RT, math.QA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The loop algebra of a Lie algebra 𝔤 is the ℤ-graded infinite-dimensional Lie algebra L𝔤 = 𝔤 ⊗ K\[t, t⁻¹\] with bracket \[X ⊗ tᵐ, Y ⊗ tⁿ\] = \[X, Y\] ⊗ tᵐ⁺ⁿ and degree derivation d(X ⊗ tⁿ) = n X ⊗ tⁿ.

**Problem.** For simple 𝔤 with invariant form B, adjoining the central element k̂ via the 2-cocycle φ(X ⊗ tᵐ, Y ⊗ tⁿ) = m B(X, Y) δ<sub>m+n,0</sub> and the derivation d produces the affine Lie algebra 𝔤̂ = L𝔤 ⊕ ℂk̂ ⊕ ℂd with a nondegenerate invariant form and root system.

**How the definition helps.** Tensoring with Laurent polynomials replaces abstract Chevalley–Serre generators by explicit polynomial loops where the residue 2-cocycle is visibly invariant (our own). Adjoining d pairs nondegenerately with k̂, restoring a symmetric Cartan subalgebra and root-space decomposition in infinite dimensions (our own).

**Wikipedia:** [Loop algebra](https://en.wikipedia.org/wiki/Loop_algebra). It says: “For a Lie algebra 𝔤 over a field K, if K\[t,t−1\] is the space of Laurent polynomials, then L𝔤:=𝔤⊗K\[t,t−1\], with the inherited bracket \[X⊗tm,Y⊗tn\]=\[X,Y\]⊗tm+n. In mathematics, this is insufficient, and the full affine Lie algebra is the vector space 𝔤̂=L𝔤⊕ℂk̂⊕ℂd where d is the derivation defined above. On this space, the Killing form can be extended to a non-degenerate form, and so allows a root system.”

**Sources:**

- V. G. Kac, Infinite-Dimensional Lie Algebras (1990)

### Root reflections make the Weyl group visibly finite

**Remember:** Generating W by reflections permuting a finite spanning root set Φ embeds W into the finite group Sym(Φ).

*True by definition.* Rank \#634. MSC 17B22 (Root systems), 20F55. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Weyl group of a root system Φ is the group generated by the reflections perpendicular to the roots. Each such reflection permutes the finite set Φ, which spans the space.

**Problem.** The Weyl group of a root system is finite.

**How the definition helps.** Every element of the Weyl group permutes Φ, and an element fixing every root fixes their span, so it is the identity (our own). The Weyl group therefore embeds in the finite group of permutations of Φ (our own).

**Wikipedia:** [Weyl group](https://en.wikipedia.org/wiki/Weyl_group). It says: “By the definition of a root system, each s\_\\alpha preserves Φ, from which it follows that W is a finite group.”

**Sources:** none listed.

### The Virasoro Shapovalov form detects reducible Verma modules via Kac singular vectors

**Remember:** Equipping Virasoro Verma modules with the canonical Shapovalov form isolates singular vectors at Kac weights h<sub>r,s</sub>(c).

*True by definition.* Rank \#5880. MSC 17B68 (Virasoro and related algebras), 17B10. arXiv math.RT, math.QA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Virasoro algebra is the unique nontrivial central extension of the Witt algebra by a central charge c, with involution L<sub>n</sub>\* = L<sub>−n</sub>. On a Verma module 𝒱<sub>c,h</sub> generated by a primary vector v (L<sub>0</sub> v = h v, L<sub>n&gt;0</sub> v = 0), the Shapovalov form pairs ⟨Lv, L'v⟩ by the scalar part of L\* L' v.

**Problem.** The radical of the Shapovalov form is the maximal proper submodule of 𝒱<sub>c,h</sub>, and Kac's determinant formula locates its vanishing precisely at the conformal weights h = h<sub>r,s</sub>(c), classifying unitary minimal models.

**How the definition helps.** Any proper submodule misses the primary vector v and is therefore orthogonal to all of 𝒱<sub>c,h</sub> under the contravariant Shapovalov form (our own). Reducibility and unitarity of 𝒱<sub>c,h</sub> thus reduce to vanishing and positivity of finite Gram matrices at each level, though computing the Kac determinant factorization itself is substantial work (our own).

**Wikipedia:** [Virasoro algebra](https://en.wikipedia.org/wiki/Virasoro_algebra). It says: “For any c,h∈ℂ, the involution Ln↦L∗=L−n defines an automorphism of the Virasoro algebra and of its universal enveloping algebra. Then the Shapovalov form is the symmetric bilinear form on the Verma module 𝒱c,h such that (Lv,L′v)=SL,L′(c,h). A singular vector or null vector of a highest weight representation is a state that is both descendant and primary.”

**Sources:**

- V. G. Kac and A. K. Raina, Bombay Lectures on Highest Weight Representations of Infinite Dimensional Lie Algebras (1987)

### Chevalley–Serre presentations lift Dynkin diagram symmetries to automorphisms

**Remember:** Presenting 𝔤 by generators eᵢ,fᵢ,hᵢ and Cartan-matrix relations turns diagram symmetries into Lie automorphisms.

*True by definition.* Rank \#1178. MSC 17B20 (Simple, semisimple, reductive (super)algebras). arXiv math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Lie algebra of a finite-type Cartan matrix A has generators eᵢ, fᵢ, hᵢ and Chevalley–Serre relations that use the indices only through the entries Aᵢⱼ (our own). A diagram automorphism is a permutation π of the indices with A\_π(i)π(j) = Aᵢⱼ for every pair i,j.

**Problem.** Every permutation of the indices that preserves the Cartan matrix gives an automorphism of the Lie algebra. The automorphism permutes the generators eᵢ, fᵢ and hᵢ in the same way.

**How the definition helps.** Such a permutation sends every relation to a relation, so it induces a homomorphism of the Lie algebra (our own). The inverse permutation induces its inverse.

**nLab:** [Cartan matrix](https://ncatlab.org/nlab/show/Cartan+matrix). It says: “In fact, 𝔤 is presented by generators eᵢ, fᵢ, hᵢ and the relations”

**Sources:** none listed.

### The Chevalley–Eilenberg resolution forces cohomology to vanish above dim 𝔤

**Remember:** Resolving k by U(𝔤) ⊗ Λⁿ𝔤 stops at n = dim 𝔤, immediately killing Hⁿ(𝔤,M) for all n &gt; dim 𝔤.

*True by definition.* Rank \#9691. MSC 17B56 (Cohomology of Lie (super)algebras), 17B35. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The degree-n Chevalley–Eilenberg cochains of 𝔤 with values in M are the alternating n-linear maps from 𝔤 to M, that is, maps from Λⁿ𝔤. They come from a resolution of k by the modules U(𝔤) ⊗ Λⁿ𝔤, which stops at n = dim 𝔤.

**Problem.** For a Lie algebra 𝔤 of finite dimension d over a field, Hⁿ(𝔤,M) = 0 for every module M and every n &gt; d. Hence Ext over U(𝔤) between any two modules vanishes above degree d, so U(𝔤) has global dimension at most d.

**How the definition helps.** Λⁿ𝔤 = 0 for n &gt; d, so there are no cochains, hence no cohomology, above d (our own). For modules N and M, Ext from N to M over U(𝔤) is Lie cohomology with coefficients in Homₖ(N,M), so the same bound holds (our own).

**nLab:** [Lie algebra cohomology](https://ncatlab.org/nlab/show/Lie+algebra+cohomology). It says: “Lie algebra cohomology and homology were defined by Chevalley-Eilenberg with a help of concrete Koszul-type resolution”

**Sources:**

- [C. Chevalley and S. Eilenberg, Cohomology theory of Lie groups and Lie algebras, Trans. Amer. Math. Soc. 63 (1948) 85–124](https://doi.org/10.1090/s0002-9947-1948-0024908-8)

### Realizations of singular Cartan matrices keep Kac–Moody simple roots independent

**Remember:** Enlarging 𝔥 to dim 2n − rank(C) keeps simple roots and coroots independent for singular Cartan matrices.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#5163. MSC 17B67 (Kac-Moody (super)algebras; extended affine Lie algebras; toroidal Lie algebras), 17B22. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A realization of an n×n generalized Cartan matrix C of rank r is a complex space 𝔥 of dimension 2n − r with extra data. The data are independent vectors h₁,…,hₙ in 𝔥 and independent linear forms α₁,…,αₙ on 𝔥 with αⱼ(hᵢ) = cᵢⱼ. The extra n − r dimensions keep the simple roots αⱼ independent even when C is singular.

**Problem.** Every generalized Cartan matrix has a realization, unique up to isomorphism. The Kac–Moody algebra it defines splits into 𝔥 and root spaces, and every root is an integer combination of simple roots with coefficients all of one sign.

**How the definition helps.** Dimension 2n − r is enough for n independent coroots and n independent roots with these pairings, and extending bases gives existence and uniqueness (our own). Independent simple roots give every root a well-defined degree. The Kac–Moody triangular decomposition then gives the root spaces and the sign rule (our own).

**Wikipedia:** [Kac–Moody algebra](https://en.wikipedia.org/wiki/Kac%E2%80%93Moody_algebra). It says: “The vector space 𝔥 has dimension 2n − r … The sets {αᵢ} and {αᵢ∨} are linearly independent”

**Sources:**

- [Moody, R. V. (1967). Lie algebras associated with generalized Cartan matrices. Bulletin of the AMS 73, 217–222.](https://doi.org/10.1090/S0002-9904-1967-11688-4)
- [Kac, V. G. (1968). Simple irreducible graded Lie algebras of finite growth. Mathematics of the USSR-Izvestiya 2.](https://doi.org/10.1070/IM1968v002n06ABEH000729)

### Enveloping universality extends the diagonal into a Hopf coproduct

**Remember:** Extending the diagonal Lie map x ↦ x⊗1 + 1⊗x via U(𝔤)'s universal property makes U(𝔤) a Hopf algebra.

*True by definition.* Rank \#5119. MSC 17B35 (Universal enveloping (super)algebras), 16T05. arXiv math.RA, math.QA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The enveloping algebra U(𝔤) of a Lie algebra 𝔤 is the universal unital associative algebra with a Lie map from 𝔤. Every Lie map from 𝔤 to an associative algebra A, with bracket ab − ba, extends uniquely to a unital algebra map U(𝔤) → A. The map x ↦ x ⊗ 1 + 1 ⊗ x into U(𝔤) ⊗ U(𝔤) is such a Lie map (our own).

**Problem.** U(𝔤) is a Hopf algebra with coproduct x ↦ x ⊗ 1 + 1 ⊗ x, counit x ↦ 0 and antipode x ↦ −x for x in 𝔤.

**How the definition helps.** The three maps are Lie maps on 𝔤, with x ↦ −x taken into the opposite algebra, so they extend uniquely to algebra maps on U(𝔤) (our own). Coassociativity and the counit laws hold on generators, so they hold everywhere by uniqueness (our own). The antipode identities extend from generators to products because the antipode reverses multiplication (our own).

**nLab:** [universal enveloping algebra](https://ncatlab.org/nlab/show/universal+enveloping+algebra). It says: “The coproduct Δ: U(L) → U(L × L) ≅ U(L) ⊗ U(L) is induced by the diagonal map L → L × L”

**Sources:**

- [J. W. Milnor and J. C. Moore, On the structure of Hopf algebras, Annals of Mathematics 81 (1965) 211–264](https://doi.org/10.2307/1970615)

### Universal central extensions exist exactly for perfect Lie algebras, with kernel H₂

**Remember:** A Lie algebra admits a universal central extension iff \[𝔤,𝔤\] = 𝔤, and its kernel is canonically H₂(𝔤).

*Rules out counterexamples.* Rank \#1619. MSC 17B56 (Cohomology of Lie (super)algebras), 17B55. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A central extension of 𝔤 is a surjection 𝔢 → 𝔤 whose kernel lies in the center of 𝔢. A universal central extension is one with a unique map to every other central extension of 𝔤, and 𝔤 is perfect when \[𝔤,𝔤\] = 𝔤.

**Problem.** A Lie algebra 𝔤 over a field has a universal central extension if and only if 𝔤 is perfect. Then the extension is unique up to unique isomorphism, and its kernel is the homology H₂(𝔤).

**How the definition helps.** If 𝔤 is not perfect, a nonzero linear form vanishing on \[𝔤,𝔤\] gives two different maps into a split central extension, so none is universal (our own). If 𝔤 is perfect, Λ²𝔤 modulo boundaries from Λ³𝔤, mapped to 𝔤 by the bracket, is universal: it is perfect, and bracketing lifts gives the maps (our own). Its kernel is cycles modulo boundaries, H₂(𝔤), and initiality gives uniqueness up to unique isomorphism (our own).

**nLab:** [universal central extension](https://ncatlab.org/nlab/show/universal+central+extension). It says: “the universal central extension is, if it exists, the initial object in the category of central extensions of that object.”

**Wikipedia:** [Lie algebra extension](https://en.wikipedia.org/wiki/Lie_algebra_extension). It says: “By universality, it is easy to conclude that such universal central extensions are unique up to isomorphism.”

**Sources:** none listed.

### Borcherds' identity packages vertex commutator and associativity into one axiom

**Remember:** Setting q = 0 or m = 0 in Borcherds' three-index identity specializes directly to commutator and associativity.

*True by definition.* Rank \#8218. MSC 17B69 (Vertex operators; vertex operator algebras and related structures). arXiv math.QA, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Write u(k) for the coefficient of z⁻ᵏ⁻¹ in the field Y(u,z) of a vertex algebra, and C(m,i) for binomial coefficients. Borcherds' identity says Σᵢ C(m,i) (u(q+i)v)(m+n−i)w = Σᵢ (−1)ⁱ C(q,i) \[u(m+q−i)v(n+i)w − (−1)<sup>q</sup> v(n+q−i)u(m+i)w\] for all integers m, n, q. This one identity can serve as the main axiom.

**Problem.** In every vertex algebra the modes satisfy the commutator formula \[u(m), v(n)\] = Σᵢ≥₀ C(m,i) (u(i)v)(m+n−i). They also satisfy the associativity formula (u(q)v)(n) = Σᵢ≥₀ (−1)ⁱ C(q,i) \[u(q−i)v(n+i) − (−1)<sup>q</sup> v(n+q−i)u(i)\].

**How the definition helps.** Put q = 0: C(0,i) vanishes unless i = 0, so the right side becomes u(m)v(n)w − v(n)u(m)w, which is the commutator formula (our own). Put m = 0 instead: the left side becomes the single term (u(q)v)(n)w, which is the associativity formula (our own). The work moves into the theorem that Borcherds' identity is equivalent to the usual axioms with locality (our own summary).

**Wikipedia:** [Vertex operator algebra](https://en.wikipedia.org/wiki/Vertex_operator_algebra). It says: “He later gave a more expansive version that is equivalent but easier to use: for any u,v,w∈V and integers m,n,q we have”

**Sources:**

- [Richard Borcherds, Vertex algebras, Kac-Moody algebras, and the Monster, PNAS 83 (1986)](https://doi.org/10.1073/pnas.83.10.3068)
- [Victor Kac, Vertex algebras for beginners, AMS University Lecture Series 10 (1998)](https://doi.org/10.1090/ulect/010)

### Fundamental weights make integral weights the integer lattice of a basis

**Remember:** Fundamental weights dual to simple coroots turn integral and dominant weights into ℤ and ℤ<sub>≥0</sub> lattices.

*True by definition.* Rank \#7048. MSC 17B10 (Representations of Lie algebras and Lie superalgebras, algebraic theory (weights)), 17B22. arXiv math.RT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A weight λ is algebraically integral if its pairing (λ,α∨) with every coroot α∨ = 2α/(α,α) is an integer. The fundamental weights are the basis dual to the simple coroots, so the i-th coefficient of λ is (λ,αᵢ∨).

**Problem.** A weight is algebraically integral if and only if it is an integer combination of the fundamental weights. It is dominant integral, with (λ,α∨) ≥ 0 for every positive root α, exactly when these integers are all nonnegative.

**How the definition helps.** By duality, the coefficients of λ are its pairings with the simple coroots. Every positive coroot is a nonnegative integer combination of simple coroots, so integral and nonnegative simple pairings give the same for all coroots (our own).

**Wikipedia:** [Weight (representation theory)](https://en.wikipedia.org/wiki/Weight_%28representation_theory%29), [Root system](https://en.wikipedia.org/wiki/Root_system). It says: “An element λ is then algebraically integral if and only if it is an integral combination of the fundamental weights.”

**Sources:** none listed.

### H¹ as derivations modulo inner derivations makes Levi factors conjugate

**Remember:** Identifying H¹(𝔰,M) with outer derivations turns Whitehead's H¹ = 0 into Malcev conjugacy of Levi factors.

*True by definition.* Rank \#10351. MSC 17B56 (Cohomology of Lie (super)algebras), 17B05. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a Lie algebra 𝔰 and an 𝔰-module M, a derivation into M is a linear map f: 𝔰 → M with f(\[x,y\]) = x·f(y) − y·f(x). The inner derivations are the maps x ↦ x·m for m in M. H¹(𝔰,M) is the space of derivations modulo the inner ones.

**Problem.** In a finite-dimensional Lie algebra over a field of characteristic zero, any two Levi subalgebras, the semisimple complements of the radical, are conjugate (Malcev). The conjugating automorphism has the form exp(ad z), with z in the nilradical.

**How the definition helps.** Two Levi sections agree modulo the nilradical, and at each lower central layer of the nilradical their difference is a derivation into that abelian layer (our own). Whitehead’s first lemma makes it inner, so conjugating by an exponential from that layer removes it (our own). Nilpotence ends the process, and the Baker–Campbell–Hausdorff formula combines the steps into one exp(ad z) (our own).

**Wikipedia:** [Levi decomposition](https://en.wikipedia.org/wiki/Levi_decomposition), [Lie algebra cohomology](https://en.wikipedia.org/wiki/Lie_algebra_cohomology). It says: “Moreover, Malcev (1942) showed that any two Levi subalgebras are conjugate by an (inner) automorphism of the form exp(ad(z)) where z is in the nilradical (Levi–Malcev theorem).”

**Sources:** none listed.

### The Sugawara construction turns conformal weights into Casimir eigenvalues

**Remember:** Normal-ordered quadratic currents Lₙ = ∑:JᵃₘJᵃₙ₋ₘ:/2(k+h∨) act on lowest states by the Casimir eigenvalue.

*True by definition.* Rank \#6996. MSC 17B67 (Kac-Moody (super)algebras; extended affine Lie algebras; toroidal Lie algebras), 17B68, 81R10. arXiv math.RT, math-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let 𝔤 be a simple Lie algebra with dual Coxeter number h∨ and an orthonormal basis Jᵃ for the normalized invariant form. At level k ≠ −h∨ the Sugawara operators are Lₙ = (1/(2(k+h∨))) Σₐ Σₘ :Jᵃₘ Jᵃₙ₋ₘ:, where Jᵃₘ = Jᵃ ⊗ tᵐ acts through the affine Lie algebra. Normal ordering :…: moves modes of positive index to the right.

**Problem.** On the lowest space of a level k highest-weight module with highest weight λ, L₀ acts by the scalar (λ, λ + 2ρ)/(2(k + h∨)). Here ρ is half the sum of the positive roots, and this scalar is the conformal weight of the primary field.

**How the definition helps.** The Sugawara L₀ is quadratic in the currents, not an abstract Virasoro generator, so its value on the lowest space is a direct computation (our own). Every mode Jᵃₘ with m &gt; 0 kills the lowest space, so only (1/(2(k+h∨))) Σₐ Jᵃ₀Jᵃ₀ survives (our own). That sum is the Casimir element divided by 2(k+h∨), and the Casimir acts by (λ, λ + 2ρ). The work moves into proving that the Lₙ satisfy the Virasoro relations, which needs k ≠ −h∨.

**Wikipedia:** [Wess–Zumino–Witten model](https://en.wikipedia.org/wiki/Wess%E2%80%93Zumino%E2%80%93Witten_model). It says: “An affine primary field is also a primary field for the Virasoro algebra that results from the Sugawara construction.”

**Sources:**

- [Victor Kac, Vertex algebras for beginners, AMS University Lecture Series 10 (1998)](https://doi.org/10.1090/ulect/010)

### Defining 𝔤₂ as octonion derivations constructs the smallest exceptional Lie algebra

**Remember:** Defining 𝔤₂ = Der(𝕆) immediately builds the 14-dimensional exceptional Lie algebra and its 7-dim module.

*Makes the theorem clean to state or prove.* Rank \#9634. MSC 17B25 (Exceptional (super)algebras), 17A75. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The compact exceptional Lie algebra 𝔤₂ is the Lie algebra Der(𝕆) of derivations of the 8-dimensional octonion algebra 𝕆.

**Problem.** Der(𝕆) is a 14-dimensional compact simple Lie algebra of type G₂ that acts faithfully on the 7-dimensional imaginary octonions as a subalgebra of 𝔰𝔬(7).

**How the definition helps.** Every derivation kills 1 and preserves the octonion norm, so Der(𝕆) automatically sits inside 𝔰𝔬(Im 𝕆) = 𝔰𝔬(7) (our own). Choosing any orthonormal triple of imaginary octonions with the third orthogonal to the product of the first two parametrizes G₂ directly, giving dimension 6 + 5 + 3 = 14 (our own).

**Wikipedia:** [G2 (mathematics)](https://en.wikipedia.org/wiki/G2_%28mathematics%29). It says: “The compact form of G2 can be described as the automorphism group of the octonion algebra or, equivalently, as the subgroup of SO(7) that preserves any chosen particular vector in its 8-dimensional real spinor representation”

**Sources:**

- John C. Baez, The octonions, Bull. Amer. Math. Soc. 39 (2002)

### sl₂-triples classify nilpotent orbits through sl₂ representation theory

**Remember:** Completing any nilpotent e to \[h,e\]=2e, \[h,f\]=−2f, \[e,f\]=h reduces nilpotent orbits to 𝔰𝔩₂ weights.

*Makes the theorem clean to state or prove.* Rank \#8019. MSC 17B08 (Coadjoint orbits; nilpotent varieties), 17B20. arXiv math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An 𝔰𝔩₂-triple in a Lie algebra 𝔤 is a triple (e, h, f) satisfying \[h, e\] = 2e, \[h, f\] = −2f, and \[e, f\] = h, spanning a subalgebra isomorphic to 𝔰𝔩₂.

**Problem.** Jacobson–Morozov and Kostant's theorem: in a complex semisimple Lie algebra, every nonzero nilpotent element e embeds in an 𝔰𝔩₂-triple, unique up to conjugacy; hence nilpotent orbits correspond to weighted Dynkin diagrams.

**How the definition helps.** Once e sits in an 𝔰𝔩₂-triple, 𝔤 decomposes into finite-dimensional irreducible 𝔰𝔩₂-modules under ad (our own). The eigenvalues of h are integers determined up to conjugacy, immediately proving there are only finitely many nilpotent orbits (our own).

**Wikipedia:** [Jacobson–Morozov theorem](https://en.wikipedia.org/wiki/Jacobson%E2%80%93Morozov_theorem), [Sl2-triple](https://en.wikipedia.org/wiki/Sl2-triple). It says: “the Jacobson–Morozov theorem is the assertion that nilpotent elements in a semi-simple Lie algebra can be extended to 𝔰𝔩₂-triples.”

**Sources:**

- Nathan Jacobson, Completely reducible Lie algebras of linear transformations, Proc. AMS 2 (1951)
- David H. Collingwood and William M. McGovern, Nilpotent Orbits in Semisimple Lie Algebras (1993)

### Dual-number points make Lie(G) commute with scheme kernels

**Remember:** Defining Lie(G) as k\[t\]/(t²)-points reducing to 1 mod t makes Lie(ker f) = ker Lie(f) exact by definition.

*True by definition.* Rank \#7575. MSC 17B45 (Lie algebras of linear algebraic groups), 14L15. arXiv math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The dual numbers over a field k are k\[t\]/(t²). For a group scheme G over k, Lie(G) is the set of dual-number points of G that reduce to the identity modulo t.

**Problem.** For a map f: G → H of affine group schemes over a field, Lie(ker f) is the kernel of Lie(G) → Lie(H). Here ker f is the scheme kernel, which may have nilpotent functions.

**How the definition helps.** A point of the Lie algebra of the kernel is a point of G(k\[t\]/(t²)) that reduces to the identity and maps to the identity of H. These are exactly the points of Lie(G) that map to zero in Lie(H) (our own).

**nLab:** [affine group scheme](https://ncatlab.org/nlab/show/affine+group+scheme). It says: “This Lie algebra is also isomorphic to the Lie algebra of k-linear k-valued derivations of 𝒪(X).”

**Sources:**

- [J. S. Milne, Algebraic Groups, version 2.00 (2015), §12c, 12.12, and §12e](https://www.jmilne.org/math/CourseNotes/iAG200.pdf)

### Coset Virasoro operators inherit unitarity to build the discrete series

**Remember:** Subtracting diagonal Sugawara operators L<sub>n</sub> = L<sub>n</sub><sup>(k)</sup> + L<sub>n</sub><sup>(1)</sup> − L<sub>n</sub><sup>(k+1)</sup> yields unitary discrete-series modules.

*True by definition.* Rank \#10113. MSC 17B68 (Virasoro and related algebras), 81R10, 17B67. arXiv math-ph, math.RT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Take unitary highest-weight representations of affine sl₂ at levels k and 1. Their tensor product carries the diagonal action at level k + 1. The coset Virasoro operators are Lₙ = Lₙ⁽ᵏ⁾ + Lₙ⁽¹⁾ − Lₙ⁽ᵏ⁺¹⁾, differences of Sugawara operators.

**Problem.** For every positive integer k, the Virasoro algebra has unitary highest-weight representations with central charge c = 1 − 6/((k+2)(k+3)). Every lowest weight h allowed by the Friedan–Qiu–Shenker conditions occurs.

**How the definition helps.** The coset operators commute with the diagonal currents, so they act on the multiplicity spaces of the diagonal decomposition (our own). They inherit from the Sugawara operators the property that Lₙ is adjoint to L₋ₙ for a positive definite inner product, which is unitarity. The central charges subtract to 3k/(k+2) + 1 − 3(k+1)/(k+3) = 1 − 6/((k+2)(k+3)) (our own). The work moves into the commutation with diagonal currents and into branching rules that show which h occur.

**Wikipedia:** [Vertex operator algebra](https://en.wikipedia.org/wiki/Vertex_operator_algebra). It says: “the embedding of SU(2) at level k+1 into the tensor product of two SU(2) algebras at levels k and 1 yields the Virasoro discrete series with p=k+2, q=k+3, and this was used to prove their existence in the 1980s.”

**Sources:**

- [Peter Goddard, Adrian Kent, David Olive, Unitary representations of the Virasoro and super-Virasoro algebras, Communications in Mathematical Physics 103 (1986)](https://doi.org/10.1007/BF01464283)

### Parity signs make the supercommutator satisfy the graded Jacobi identity

**Remember:** Setting \[x,y\] = xy − (−1)<sup>\|x\|\|y\|</sup>yx on a ℤ₂-graded associative algebra automatically yields a Lie superalgebra.

*Rules out counterexamples. Confidence: medium.* Rank \#9764. MSC 17B70 (Graded Lie (super)algebras), 17A70. arXiv math.RA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In an associative algebra graded modulo two, the supercommutator of homogeneous x and y of parities i and j is \[x,y\] = xy − (−1)ⁱʲyx, extended bilinearly. The sign makes the bracket of two odd elements the anticommutator xy + yx, which is symmetric, as a Lie superalgebra requires (our own).

**Problem.** Over a field of characteristic zero, the supercommutator defines a Lie superalgebra on any associative algebra graded by parity.

**How the definition helps.** Expanding the signed Jacobi identity with associativity, each product of three factors appears twice with opposite signs, so the sum is zero (our own). The ordinary commutator fails in 2×2 matrices with off-diagonal matrices odd (our own). There \[E₁₂,E₂₁\] = E₁₁ − E₂₂ is nonzero and changes sign under exchange, but odd inputs need a symmetric bracket (our own).

**Paper or page:** [Superalgebras with Homogeneous structures of Lie type](https://arxiv.org/abs/2407.00618). It says: “Any Super-associative superalgebra is a Super-Lie admissible superalgebra.”

**Sources:** none listed.

### Two-stage invariants yield the Hochschild–Serre spectral sequence

**Remember:** Factoring 𝔤-invariants as 𝔥-invariants followed by 𝔤/𝔥-invariants produces the Hochschild–Serre spectral sequence.

*True by definition.* Rank \#3786. MSC 17B56 (Cohomology of Lie (super)algebras), 18G40. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Hⁿ(𝔤,M) is the n-th right derived functor of taking 𝔤-invariants. For an ideal 𝔥 of 𝔤, taking 𝔤-invariants is the same as taking 𝔥-invariants and then 𝔤/𝔥-invariants.

**Problem.** For an ideal 𝔥 of a Lie algebra 𝔤 and a 𝔤-module M, there is a spectral sequence from H\*(𝔤/𝔥; H\*(𝔥;M)) to H\*(𝔤;M). Its low-degree terms give the five-term inflation-restriction exact sequence.

**How the definition helps.** Grothendieck’s spectral sequence for this composite of two functors gives the result (our own). It applies because 𝔥-invariants preserve injectives, being right adjoint to the exact inflation, and restriction to 𝔥 preserves injectives because U(𝔤) is free over U(𝔥) (our own). The five-term sequence comes from the low degrees.

**nLab:** [Hochschild-Serre spectral sequence](https://ncatlab.org/nlab/show/Hochschild-Serre+spectral+sequence). It says: “The invariants can be computed in two stages, hence as the composite of two functors”

**Paper or page:** [Kurosh theorem for certain Koszul Lie algebras](https://arxiv.org/abs/2201.03034). It says: “the inflation-restriction sequence (namely, the 5-term sequence induced by the Hochschild-Serre spectral sequence) associated with the exact sequence of ℕ-graded 𝔽-Lie algebras 0→I→ℱ→ℒ→0”

**Sources:**

- [G. Hochschild and J.-P. Serre, Cohomology of Lie algebras, Ann. of Math. 57 (1953) 591–603](https://doi.org/10.2307/1969740)

### Iterated derivations give modular Lie algebras a canonical p-th power map

**Remember:** In characteristic p &gt; 0, Leibniz binomial expansion kills middle terms, making D ↦ Dᵖ a restricted p-power.

*True by definition. Confidence: medium.* Rank \#11678. MSC 17B50 (Modular Lie (super)algebras), 14L15, 17B45. arXiv math.RA, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let G be an affine group scheme over a field k with coordinate algebra A and coproduct Δ. Then Lie(G) is the space of left-invariant derivations of A. These are the k-linear maps D on A with D(fg) = D(f)g + fD(g) and ΔD = (id ⊗ D)Δ.

**Problem.** Over a field of characteristic p &gt; 0, the map D ↦ Dᵖ makes the Lie algebra of an affine group scheme a restricted Lie algebra. That is, D ↦ Dᵖ is a pth power operation with the laws of pth powers in an associative algebra.

**How the definition helps.** By the product rule, Dᵖ(fg) is the sum over i of (p choose i)Dⁱ(f)Dᵖ⁻ⁱ(g), and the middle coefficients vanish in characteristic p, so Dᵖ is a derivation (our own). Dᵖ is still left-invariant, and the restricted identities hold because they hold for powers in the associative algebra Endₖ(A) (our own).

**Wikipedia:** [Restricted Lie algebra](https://en.wikipedia.org/wiki/Restricted_Lie_algebra). It says: “When k has characteristic p&gt;0, then iterating a derivation p times yields a derivation, and this makes Derₖ(A) into a restricted Lie algebra.”

**Sources:** none listed.

### Zero modes make V/TV a Lie algebra in every vertex algebra

**Remember:** Taking the residue bracket \[u,v\] = u(0)v modulo total derivatives TV turns every vertex algebra into a Lie algebra.

*True by definition.* Rank \#12285. MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 17B65. arXiv math.QA, math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let V be a vertex algebra with translation operator T, and write u(k) for the coefficient of z⁻ᵏ⁻¹ in Y(u,z). The zero mode of u is u(0), and the bracket is \[u,v\] = u(0)v, the residue of Y(u,z)v.

**Problem.** The bracket \[u,v\] = u(0)v is well defined on the quotient V/TV and makes it a Lie algebra. The map u ↦ u(0) is a representation of this Lie algebra on V.

**How the definition helps.** Borcherds' commutator formula with both indices zero reads \[u(0), v(0)\] = (u(0)v)(0). This is the Jacobi identity for the bracket, and it shows that u ↦ u(0) preserves brackets. Translation gives (Tu)(0) = 0 and u(0)Tv = T(u(0)v), so the bracket and the representation are defined on V/TV (our own). Skew symmetry of fields gives u(0)v + v(0)u ∈ TV, so the bracket is antisymmetric on V/TV (our own).

**Wikipedia:** [Vertex operator algebra](https://en.wikipedia.org/wiki/Vertex_operator_algebra). It says: “Borcherds formulated the notion of vertex algebra by axiomatizing the relations between the lattice vertex operators, producing an algebraic structure that allows one to construct new Lie algebras by following Frenkel's method.”

**Sources:**

- [Richard Borcherds, Vertex algebras, Kac-Moody algebras, and the Monster, PNAS 83 (1986)](https://doi.org/10.1073/pnas.83.10.3068)

### Group gradings with bicharacters unify Lie, super, and color Lie algebras

**Remember:** Replacing (−1)<sup>\|x\|\|y\|</sup> by a bicharacter ε(a,b) unifies Lie, super, and color Lie algebras cleanly.

*True by definition. Confidence: medium.* Rank \#8577. MSC 17B75 (Color Lie (super)algebras), 17B70. arXiv math.RA, math.QA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A color Lie (or ε-Lie) algebra is a Lie algebra graded by an abelian group Γ equipped with a skew-symmetric bicharacter ε: Γ × Γ → K\* (ε(a,b)ε(b,a) = 1), satisfying \[x, y\] = −ε(\|x\|, \|y\|)\[y, x\] and the ε-twisted graded Jacobi identity.

**Problem.** Choosing Γ = ℤ<sub>2</sub> and ε(i, j) = (−1)<sup>ij</sup> recovers Lie superalgebras, while general Γ-gradings (such as ℤ<sub>2</sub> × ℤ<sub>2</sub> quaternionic color algebras) retain PBW universal enveloping algebras and Scheunert's reduction to ordinary Lie superalgebras.

**How the definition helps.** Requiring ε to be a bicharacter makes it a symmetric braiding on Γ-graded vector spaces, so every derivation, commutator, and PBW argument goes through with ε replacing (−1)<sup>ij</sup> (our own). Scheunert's theorem further uses a 2-cocycle twist on Γ to show finite-group color Lie algebras reduce to ordinary Lie superalgebras (our own).

**Wikipedia:** [Graded Lie algebra](https://en.wikipedia.org/wiki/Graded_Lie_algebra). It says: “In mathematics, a graded Lie algebra is a Lie algebra endowed with a gradation which is compatible with the Lie bracket. Still greater generalizations are possible to Lie algebras over a class of braided monoidal categories equipped with a coproduct and some notion of a gradation compatible with the braiding in the category. If Γ is any commutative monoid, then the notion of a Γ-graded Lie algebra generalizes that of an ordinary (ℤ-) graded Lie algebra.”

**Sources:**

- M. Scheunert, Generalized Lie algebras, J. Math. Phys. (1979)

### Restricted enveloping algebras enforce p-powers by modding out xᵖ = P(x)

**Remember:** Quotienting U(𝔤) by xᵖ − P(x) in characteristic p makes u(𝔤)-modules coincide with restricted 𝔤-representations.

*Rules out counterexamples.* Rank \#13213. MSC 17B50 (Modular Lie (super)algebras), 17B35. arXiv math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A restricted Lie algebra in characteristic p &gt; 0 is a Lie algebra 𝔤 with a power map P, modeled on the pth power of matrices. Its restricted enveloping algebra is U(𝔤) modulo the relations xᵖ = P(x) for all x in 𝔤. A restricted representation is a representation ρ with ρ(P(x)) = ρ(x)ᵖ.

**Problem.** Modules over the restricted enveloping algebra are exactly the restricted representations.

**How the definition helps.** A Lie representation, that is a U(𝔤)-module, factors through the quotient exactly when each relation xᵖ − P(x) acts as zero, which is the restricted condition (our own). Ordinary representations can fail this. On a one-dimensional algebra with zero power map, let the basis element act as the identity, whose pth power is not zero (our own).

**Wikipedia:** [Restricted Lie algebra](https://en.wikipedia.org/wiki/Restricted_Lie_algebra). It says: “Restricted representations of 𝔤 are equivalent to modules over the restricted enveloping algebra.”

**Sources:** none listed.

### Jackson q-derivations twist the Leibniz rule and motivate Hom-Lie Jacobi identities

**Remember:** Replacing d/dx by the Jackson q-derivative twists the product rule by f(qx), motivating α-twisted Hom-Lie brackets.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6642. MSC 17B61 (Hom-Lie and related algebras), 17B68. arXiv math.QA, math.RA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Jackson q-derivative D<sub>q</sub> f(x) = (f(qx) − f(x))/(qx − x) obeys the σ-twisted Leibniz rule D<sub>q</sub>(fg) = g D<sub>q</sub>(f) + σ(f) D<sub>q</sub>(g) for the shift automorphism σ(f)(x) = f(qx). A Hom-Lie algebra abstracts the resulting commutator algebra as a skew-symmetric bracket with linear twist α obeying \[α(x), \[y, z\]\] + cyclic = 0.

**Problem.** Hartwig, Larsson, and Silvestrov proved that q-deformed Witt and Virasoro vector fields built from σ-derivations like D<sub>q</sub> fail the ordinary Jacobi identity yet automatically satisfy the α-twisted Hom-Lie Jacobi identity, returning to Witt/Virasoro as q → 1.

**How the definition helps.** Because σ-derivations twist multiplication by σ rather than the identity, their σ-twisted commutator picks up an extra factor of α = σ in the nested bracket, turning the failed ordinary Jacobi sum into zero (our own). Abstracting α yields a self-contained Hom-Lie theory; the hard work lies in central extensions and representations of q-Virasoro algebras (our own).

**Wikipedia:** [Q-derivative](https://en.wikipedia.org/wiki/Q-derivative). It says: “The q-derivative of a function f(x) is defined as (d/dx)<sub>q</sub> f(x) = (f(qx)−f(x))/(qx−x). It has a product rule analogous to the ordinary derivative product rule, with two equivalent forms Dq(f(x)g(x))=g(x)Dqf(x)+f(qx)Dqg(x)=g(qx)Dqf(x)+f(x)Dqg(x).”

**Sources:**

- J. T. Hartwig, D. Larsson, and S. D. Silvestrov, Deformations of Lie algebras using σ-derivations, J. Algebra (2006)

### The Witt algebra as derivations of ℂ\[z,z⁻¹\] inherits the Jacobi identity

**Remember:** Defining the Witt algebra as Der(ℂ\[z,z⁻¹\]) gives its bracket \[Lₘ,Lₙ\] = (m−n)Lₘ₊ₙ and Jacobi automatically.

*True by definition.* Rank \#6290. MSC 17B66 (Lie algebras of vector fields and related (super) algebras). arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The complex Witt algebra is the space of complex-linear derivations of ℂ\[z,z⁻¹\], the linear maps D with D(fg) = D(f)g + fD(g). Its bracket is the commutator DE − ED of operators.

**Problem.** The bracket on the complex Witt algebra obeys the Jacobi identity.

**How the definition helps.** For commutators in an associative algebra of operators, the Jacobi sum expands into terms that cancel in pairs (our own). It remains only to check that a commutator of derivations is again a derivation (our own).

**Wikipedia:** [Witt algebra](https://en.wikipedia.org/wiki/Witt_algebra). It says: “the Lie algebra of derivations of the ring C\[z,z⁻¹\].”

**Sources:** none listed.

### Starting each classical family at the right rank makes the list non-redundant

**Remember:** Taking Aₙ (n≥1), Bₙ (n≥2), Cₙ (n≥3), Dₙ (n≥4) avoids low-rank overlaps and non-simple D₂.

*Makes the theorem clean to state or prove.* Rank \#10891. MSC 17B20 (Simple, semisimple, reductive (super)algebras), 17B22. arXiv math.RT, math.RA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The classical families of complex simple Lie algebras are Aₙ = slₙ₊₁, Bₙ = so₂ₙ₊₁, Cₙ = sp₂ₙ and Dₙ = so₂ₙ, indexed by the rank n. They start at ranks 1, 2, 3 and 4, because lower ranks repeat another entry or are not simple.

**Problem.** Up to isomorphism, each finite-dimensional complex simple Lie algebra occurs exactly once among the four families in these ranges and the five exceptional algebras. Every entry is simple.

**How the definition helps.** Below the starting ranks the families overlap or fail to be simple: B₁ ≅ A₁, C₂ ≅ B₂, D₃ ≅ A₃, and D₂ splits into two simple factors (our own). The classification by Dynkin diagrams gives completeness and uniqueness (our own).

**Wikipedia:** [Semisimple Lie algebra](https://en.wikipedia.org/wiki/Semisimple_Lie_algebra). It says: “The enumeration of the four families is non-redundant and consists only of simple algebras if n ≥ 1 for Aₙ, n ≥ 2 for Bₙ, n ≥ 3 for Cₙ, and n ≥ 4 for Dₙ.”

**Sources:** none listed.

### Jordan–von Neumann–Wigner classifies simple Euclidean Jordan algebras into five types

**Remember:** Peirce decomposition over a Jordan frame reduces simple Euclidean Jordan algebras to Hurwitz algebras, leaving five families.

*True by definition.* Rank \#5843. MSC 17C10 (Structure theory for Jordan algebras), 17C55. arXiv math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A finite-dimensional real Jordan algebra is Euclidean (equivalently formally real) if it admits an inner product for which every multiplication operator L(a) is self-adjoint.

**Problem.** Jordan, von Neumann, and Wigner (1934) classified all simple Euclidean Jordan algebras into five types: H<sub>n</sub>(ℝ), H<sub>n</sub>(ℂ), H<sub>n</sub>(ℍ) (n ≥ 3), spin factors ℝ ⊕ ℝⁿ (rank 2), and the single exceptional algebra H<sub>3</sub>(𝕆).

**How the definition helps.** Peirce decomposition with respect to a maximal Jordan frame of rank r ≥ 3 equips the off-diagonal block E<sub>12</sub> with a Euclidean composition norm, reducing the classification directly to Hurwitz's theorem (ℝ, ℂ, ℍ, 𝕆) (our own). Nonassociativity of 𝕆 blocks rank r ≥ 4, isolating H<sub>3</sub>(𝕆) as the sole exception (our own).

**Wikipedia:** [Symmetric cone](https://en.wikipedia.org/wiki/Symmetric_cone). It says: “The classification of simple Euclidean Jordan algebras was accomplished by Jordan, von Neumann &amp; Wigner (1934), with details of the one exceptional algebra provided in the article immediately following theirs by Albert (1934). Using the Peirce decomposition, they reduced the problem to an algebraic problem involving multiplicative quadratic forms already solved by Hurwitz (1898).”

**Sources:**

- P. Jordan, J. von Neumann, and E. Wigner, On an algebraic generalization of the quantum mechanical formalism, Ann. of Math. (1934)

### Koecher–Vinberg equates symmetric cones with cones of squares in Jordan algebras

**Remember:** Homogeneous self-dual convex cones correspond bijectively to cones of squares in Euclidean Jordan algebras.

*True by definition.* Rank \#3318. MSC 17C36 (Associated manifolds of Jordan algebras), 17C55. arXiv math.DG, math.RA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A symmetric cone (domain of positivity) in a Euclidean space is an open convex cone C that is self-dual (C\* = C) and homogeneous (its linear automorphism group Aut(C) acts transitively on C).

**Problem.** The Koecher–Vinberg theorem gives a bijection between symmetric cones and finite-dimensional Euclidean Jordan algebras via C = int{x² : x ∈ E}, completely classifying symmetric cones through Jordan–von Neumann–Wigner.

**How the definition helps.** From a Euclidean Jordan algebra E, positivity of spectral eigenvalues makes C = {x² : x invertible} open, convex, self-dual, and homogeneous under Q(u) (our own). Conversely, differentiating the logarithmic barrier (characteristic function) of a symmetric cone at a basepoint e constructs the self-adjoint Jordan multiplication L(a) directly (our own).

**Wikipedia:** [Symmetric cone](https://en.wikipedia.org/wiki/Symmetric_cone). It says: “In mathematics, symmetric cones, sometimes called domains of positivity, are open convex self-dual cones in Euclidean space which have a transitive group of symmetries, i.e. invertible operators that take the cone onto itself. By the Koecher–Vinberg theorem these correspond to the cone of squares in finite-dimensional real Euclidean Jordan algebras, originally studied and classified by Jordan, von Neumann &amp; Wigner (1934).”

**Sources:**

- M. Koecher, Positivitätsbereiche im ℝⁿ, Amer. J. Math. (1957)
- E. B. Vinberg, Homogeneous cones, Dokl. Akad. Nauk SSSR (1960)

### Automorphisms of the 27-dimensional Albert algebra realize the exceptional group F<sub>4</sub>

**Remember:** Defining F<sub>4</sub> as Aut(H<sub>3</sub>(𝕆)) constructs the 52D exceptional Lie group and its 26D traceless representation directly.

*True by definition.* Rank \#5447. MSC 17C30 (Associated groups, automorphisms of Jordan algebras), 17C40, 17B25. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The compact exceptional Lie group F<sub>4</sub> is the automorphism group Aut(H<sub>3</sub>(𝕆)) of the 27-dimensional Euclidean Albert algebra of 3×3 Hermitian octonion matrices, equivalently the linear group preserving the three polynomial invariants Tr(M), Tr(M²), and Tr(M³).

**Problem.** The three real forms of the Albert algebra have as their automorphism groups the three real forms of F<sub>4</sub> (dimension 52), acting irreducibly on the 26-dimensional subspace of traceless Hermitian octonion matrices.

**How the definition helps.** Automorphisms preserve the identity 1 and the Jordan product, hence automatically preserve the trace inner product and cubic determinant Tr(M³) (our own). Conversely, the quadratic and cubic trace invariants determine the Jordan product uniquely via polarization, so preserving those three polynomials reconstructs Aut(H<sub>3</sub>(𝕆)) = F<sub>4</sub> (our own).

**Wikipedia:** [F4 (mathematics)](https://en.wikipedia.org/wiki/F4_%28mathematics%29). It says: “There are 3 real forms: a compact one, a split one, and a third one. They are the isometry groups of the three real Albert algebras. F4 is the group of automorphisms of the following set of 3 polynomials in 27 variables... Another way of writing these invariants is as (combinations of) Tr(M), Tr(M2) and Tr(M3) of the hermitian octonion matrix.”

**Sources:**

- C. Chevalley and R. D. Schafer, The exceptional simple Lie algebras F<sub>4</sub> and E<sub>6</sub>, Proc. Natl. Acad. Sci. USA (1950)

### Rank-one Albert idempotents build the octonionic Cayley plane F<sub>4</sub>/Spin(9)

**Remember:** Taking trace-one idempotents of H<sub>3</sub>(𝕆) as points and lines builds the unique 16D non-Desarguesian Cayley plane F<sub>4</sub>/Spin(9).

*True by definition.* Rank \#3345. MSC 17C37 (Associated geometries of Jordan algebras), 17C40, 51A35. arXiv math.DG, math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Cayley plane 𝕆P² is the 16-dimensional projective plane whose points and lines are the minimal (rank-one, trace-one) idempotents of the 27-dimensional Albert algebra H<sub>3</sub>(𝕆), with incidence given by orthogonality p ∘ l = 0.

**Problem.** The real Cayley plane is the compact symmetric space F<sub>4</sub>/Spin(9) with cells in dimensions 0, 8, and 16, forming a Moufang projective plane where Desargues's theorem fails.

**How the definition helps.** Because the octonions are nonassociative, ordinary homogeneous coordinates \[x : y : z\] fail to define a projective plane; replacing them by rank-one idempotents in H<sub>3</sub>(𝕆) avoids scalar multiplication entirely (our own). Transitivity of F<sub>4</sub> = Aut(H<sub>3</sub>(𝕆)) on primitive idempotents with stabilizer Spin(9) immediately gives 𝕆P² = F<sub>4</sub>/Spin(9) (our own).

**Wikipedia:** [Cayley plane](https://en.wikipedia.org/wiki/Cayley_plane). It says: “In mathematics, the Cayley plane (or octonionic projective plane) P2(O) is a projective plane over the octonions. It is a non-Desarguesian plane, where Desargues' theorem does not hold. The real Cayley plane is the symmetric space F4/Spin(9), where F4 is a compact form of an exceptional Lie group and Spin(9) is the spin group of nine-dimensional Euclidean space (realized in F4). It admits a cell decomposition into three cells, of dimensions 0, 8 and 16.”

**Sources:**

- H. Freudenthal, Oktaven, Ausnahmegruppen und Oktavengeometrie, Geom. Dedicata (1985/1951)

### Macdonald's theorem turns 3-variable Jordan identities into associative checks

**Remember:** Any 3-variable Jordan identity linear in one variable that holds in all special algebras holds in every Jordan algebra.

*True by definition.* Rank \#10133. MSC 17C05 (Identities and free Jordan structures). arXiv math.RA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Jordan polynomial identity in three variables x, y, z is linear in z if every monomial has degree at most 1 in z; it is a special identity if it vanishes in every associative algebra A⁺.

**Problem.** Macdonald's theorem (1960) states that any Jordan identity in three variables that is linear in one of them and holds in all special Jordan algebras holds in EVERY Jordan algebra, including exceptional ones.

**How the definition helps.** Because the fundamental quadratic identity Q(Q(a)b)c = Q(a)Q(b)Q(a)c and the commutation identity are linear in c, Macdonald's theorem lets one verify them in two lines using Q(a)c = aca in associative algebras instead of painful nonassociative expansions (our own). The deep work is Macdonald's basis theorem for the free Jordan algebra in two variables plus one linear variable (our own).

**Wikipedia:** [Symmetric cone](https://en.wikipedia.org/wiki/Symmetric_cone). It says: “These identities are easy to prove in a finite-dimensional (Euclidean) Jordan algebra (see below) or in a special Jordan algebra, i.e. the Jordan algebra defined by a unital associative algebra. They are valid in any Jordan algebra. This was conjectured by Jacobson and proved in Macdonald (1960): Macdonald showed that if a polynomial identity in three variables, linear in the third, is valid in every special Jordan algebra, then it is valid in every Jordan algebra.”

**Sources:**

- I. G. Macdonald, Jordan algebras with three generators, Proc. LMS (1960)

### The Albert algebra cubic determinant defines the 78D exceptional group E<sub>6</sub>

**Remember:** Linear transformations of H<sub>3</sub>(𝕆) preserving its cubic determinant form the 78D exceptional group E<sub>6</sub> acting on 27D.

*True by definition.* Rank \#5359. MSC 17C40 (Exceptional Jordan structures), 17B25. arXiv math.RA, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On the 27-dimensional Albert algebra H<sub>3</sub>(𝕆), the cubic determinant form is det(M) = xyz − x‖X‖² − y‖Y‖² − z‖Z‖² + 2 Re(XYZ) for diagonal scalars x, y, z and off-diagonal octonions X, Y, Z.

**Problem.** The group of linear transformations of H<sub>3</sub>(𝕆) preserving det(M) is a real form of the 78-dimensional exceptional Lie group E<sub>6</sub> (whose subgroup fixing the identity 1 is F<sub>4</sub>), realizing the minimal 27-dimensional representation of E<sub>6</sub>.

**How the definition helps.** While F<sub>4</sub> preserves both the quadratic trace and the cubic determinant, dropping the identity-fixing constraint releases the 26 traceless quadratic scalings L(a) inside Str(H<sub>3</sub>(𝕆)) (our own). Their determinant-preserving part adds 26 generators to the 52 of F<sub>4</sub>, yielding 52 + 26 = 78 = dim E<sub>6</sub> directly (our own).

**Wikipedia:** [E6 (mathematics)](https://en.wikipedia.org/wiki/E6_%28mathematics%29). It says: “The exceptional Jordan algebra A of dimension 27, known as the Albert algebra, can be viewed as the space of 3×3 self-adjoint matrices over the octonions. The algebraic group F4 is the automorphism group of this Jordan algebra; all such automorphisms preserve the determinant of the matrix. The Lie algebra E6 has an F4 subalgebra, which is the fixed subalgebra of an outer automorphism.”

**Sources:**

- T. A. Springer and F. D. Veldkamp, Octonions, Jordan Algebras and Exceptional Groups (2000)

### Jordan frames of primitive idempotents fix the rank and build matrix coordinates

**Remember:** Splitting 1 = e<sub>1</sub> + ⋯ + e<sub>r</sub> into orthogonal primitive idempotents makes rank invariant and gives matrix-unit coordinates.

*True by definition.* Rank \#10602. MSC 17C27 (Idempotents, Peirce decompositions), 17C55. arXiv math.RA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** In a Euclidean Jordan algebra E, an idempotent e (e² = e) is primitive (minimal) if it cannot be written as a sum of two nonzero orthogonal idempotents (ef = 0). A Jordan frame is a maximal set e<sub>1</sub>, …, e<sub>r</sub> of nonzero orthogonal primitive idempotents summing to 1.

**Problem.** Every Jordan frame in a simple Euclidean Jordan algebra has the same size r (the rank of E), any two frames are conjugate by Aut(E), and their simultaneous Peirce spaces yield matrix-unit coordinates for E.

**How the definition helps.** Minimality forces E<sub>1</sub>(e<sub>i</sub>) = ℝe<sub>i</sub> (1-dimensional), turning each diagonal block into a scalar slot while Peirce multiplication rules make off-diagonal blocks E<sub>ij</sub> mutually isometric (our own). Conjugacy of frames under period-2 automorphisms Q(1 − 2p) is the Jordan analogue of diagonalizing Hermitian matrices (our own).

**Wikipedia:** [Symmetric cone](https://en.wikipedia.org/wiki/Symmetric_cone). It says: “An element e in E is called an idempotent if e2 = e. Two idempotents are said to be orthogonal if ef = 0. An idempotent g is called primitive or minimal if it cannot be written as a sum of non-zero orthogonal idempotents. The proof that E has the above form rests on constructing an analogue of matrix units for a Jordan frame in E. An idempotent e is minimal in E if and only if E1(e) has dimension one (so equals Re).”

**Sources:**

- J. Faraut and A. Korányi, Analysis on Symmetric Cones (1994)

### Commutators \[L<sub>x</sub>, L<sub>y</sub>\] are derivations, closing L(J) ⊕ Der(J) into str(J)

**Remember:** The Jordan identity makes \[L<sub>x</sub>, L<sub>y</sub>\] a derivation, closing L(J) ⊕ Der(J) into the structure Lie algebra str(J).

*True by definition.* Rank \#4513. MSC 17C30 (Associated groups, automorphisms of Jordan algebras), 17B60. arXiv math.RA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** In a Jordan algebra J, the operator D<sub>x,y</sub>(z) = \[L<sub>x</sub>, L<sub>y</sub>\](z) = x(yz) − y(xz) is an inner derivation, and the direct sum str(J) = L(J) ⊕ Der(J) inside End(J) is the structure Lie algebra of J.

**Problem.** For every Jordan algebra J, \[L<sub>x</sub>, L<sub>y</sub>\] lies in Der(J), making str(J) a Lie subalgebra of 𝔤𝔩(J) that forms the degree-zero part of the Kantor–Koecher–Tits 3-graded Lie algebra.

**How the definition helps.** Linearizing the Jordan identity \[L(x), L(x²)\] = 0 directly proves that \[L<sub>x</sub>, L<sub>y</sub>\] obeys the Leibniz rule on J (our own). Because \[D, L<sub>x</sub>\] = L<sub>D(x)</sub> for any derivation D, the sum L(J) + Der(J) is automatically closed under commutator, turning Jordan symmetries into Lie theory (our own).

**Wikipedia:** [Jordan algebra](https://en.wikipedia.org/wiki/Jordan_algebra). It says: “A derivation of a Jordan algebra A is an endomorphism D of A such that D(xy) = D(x)y+xD(y). The derivations form a Lie algebra der(A). The Jordan identity implies that if x and y are elements of A, then the endomorphism sending z to x(yz)−y(xz) is a derivation. Thus the direct sum of A and der(A) can be made into a Lie algebra, called the structure algebra of A, str(A).”

**Sources:**

- M. Koecher, The Minnesota Notes on Jordan Algebras and Their Applications (1999)

### Hermitian 3×3 octonion matrices realize the unique exceptional Jordan algebra

**Remember:** 3×3 Hermitian octonion matrices under ½(XY+YX) give the 27-dim Albert algebra, the lone exceptional Euclidean one.

*Makes the theorem clean to state or prove.* Rank \#4008. MSC 17C40 (Exceptional Jordan structures), 17C20. arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The (compact) Albert algebra H₃(𝕆) is the 27-dimensional real space of 3×3 Hermitian matrices over the octonions 𝕆, with product X ∘ Y = ½(XY + YX).

**Problem.** Jordan–von Neumann–Wigner and Albert's theorem: H₃(𝕆) is a simple formally real Jordan algebra, cannot embed in any associative algebra under ½(XY + YX), and is the unique exceptional simple Euclidean Jordan algebra.

**How the definition helps.** Because 𝕆 is alternative rather than associative, 3×3 Hermitian matrices still obey the Jordan identity—whereas 4×4 octonion matrices fail it (our own). Its automorphism group is the compact exceptional Lie group F₄, linking exceptional Jordan and Lie theory (our own).

**Wikipedia:** [Albert algebra](https://en.wikipedia.org/wiki/Albert_algebra). It says: “an Albert algebra is a 27-dimensional exceptional Jordan algebra. ... the set of 3×3 self-adjoint matrices over the octonions, equipped with the binary operation x ∘ y = ½(x·y + y·x)”

**Sources:**

- Pascual Jordan, John von Neumann, Eugene Wigner, On an algebraic generalization of the quantum mechanical formalism, Ann. of Math. 35 (1934)
- A. Adrian Albert, On a certain algebra of quantum mechanics, Ann. of Math. 35 (1934)

### Hua's identity recovers the Jordan sandwich aba from addition and inversion

**Remember:** Writing aba = a − (a⁻¹ + (b⁻¹ − a)⁻¹)⁻¹ proves every additive map preserving inverses is a Jordan homomorphism.

*True by definition.* Rank \#6922. MSC 17C60 (Division algebras and Jordan algebras), 16K20. arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Hua's identity in any division ring (and any Jordan division algebra via Q(a)b) states that a − (a⁻¹ + (b⁻¹ − a)⁻¹)⁻¹ = aba whenever ab ≠ 0, 1.

**Problem.** Hua's theorem uses this identity to prove that every additive map between division rings preserving 1 and inverses (or squares) preserves the Jordan quadratic product aba, and is therefore either a homomorphism or an anti-homomorphism.

**How the definition helps.** Because the left side of Hua's identity uses ONLY addition, subtraction, and multiplicative inversion, any additive map respecting x ↦ x⁻¹ automatically preserves Q(a)b = aba (our own). The rest of Hua's theorem is a short check that a Jordan homomorphism between division rings must preserve or reverse ordinary multiplication (our own).

**Wikipedia:** [Hua's identity](https://en.wikipedia.org/wiki/Hua%27s_identity). It says: “In algebra, Hua's identity named after Hua Luogeng, states that for any elements a, b in a division ring, a−(a−1+(b−1−a)−1)−1=aba whenever ab≠0,1. Replacing b with −b−1 gives another equivalent form of the identity: (a+ab−1a)−1+(a+b)−1=a−1.”

**Sources:**

- L. K. Hua, On the automorphisms of a sfield, Proc. Natl. Acad. Sci. USA (1949)

### The Jordan structure group equals the linear symmetry group of its positive cone

**Remember:** Maps preserving Q(x) form Str(E), acting transitively on the positive cone with stabilizer Aut(E).

*True by definition.* Rank \#11342. MSC 17C30 (Associated groups, automorphisms of Jordan algebras), 17C36. arXiv math.RA, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The structure group Str(E) of a Euclidean Jordan algebra E consists of invertible linear maps g ∈ GL(E) obeying Q(gx) = g Q(x) g\* for all x ∈ E; its identity component coincides with Aut⁰(C), the linear symmetry group of the open positive cone C.

**Problem.** The positive quadratic operators Q(u) (u ∈ C) act transitively on the symmetric cone C, while the stabilizer of the identity 1 inside Str(E) is precisely the algebra automorphism group Aut(E), giving the polar decomposition g = h Q(u).

**How the definition helps.** Because Q(u)1 = u² and every element of the open cone C has a unique positive square root u, the maps Q(u) visibly carry 1 to any point of C (our own). Fixing 1 forces g(x²) = Q(gx)1 = g Q(x) g\*1 = g(x)² (for g\*1 = 1), identifying the stabilizer directly with Aut(E) (our own).

**Wikipedia:** [Symmetric cone](https://en.wikipedia.org/wiki/Symmetric_cone). It says: “To show that the positive cone C is homogeneous, i.e. has a transitive group of automorphisms, a generalization of the quadratic action of self-adjoint matrices on themselves given by X ↦ YXY has to be defined. If Y is invertible and self-adjoint, this map is invertible and carries positive operators onto positive operators. The stabilizer of 1 in Γu(EC) is Aut E. Every g in Γu(EC) has the form g = h Q(u) with h in Aut E.”

**Sources:**

- J. Faraut and A. Korányi, Analysis on Symmetric Cones (1994)

### Euclidean Jordan cones unify linear, second-order, and semidefinite programming

**Remember:** Viewing ℝ₊ⁿ, Lorentz, and PSD cones as Jordan square cones unifies LP, SOCP, and SDP under −log det(x).

*Makes the theorem clean to state or prove.* Rank \#4532. MSC 17C90 (Applications of Jordan algebras to physics, etc.), 90C22. arXiv math.OC, math.RA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Symmetric-cone programming optimizes a linear functional over the intersection of an affine subspace with the positive cone C = {x²} of a Euclidean Jordan algebra E, using the self-concordant barrier −log det(x) built from the Jordan determinant.

**Problem.** Interior-point primal-dual algorithms for linear programming (ℝ₊ⁿ), second-order cone programming (spin factors), and semidefinite programming (H<sub>n</sub>(ℝ)) all become special cases of one unified Euclidean Jordan algebra algorithm.

**How the definition helps.** Because the quadratic operator Q(x<sup>1/2</sup>) rescales any interior point x ∈ C to the identity 1 while preserving C (Nesterov–Todd scaling), primal-dual Newton steps work identically across every symmetric cone (our own). The hard work is proving polynomial iteration complexity bounds using the rank r as the barrier parameter (our own).

**Wikipedia:** [Semidefinite programming](https://en.wikipedia.org/wiki/Semidefinite_programming). It says: “Semidefinite programming (SDP) is a subfield of mathematical programming concerned with the optimization of a linear objective function over the intersection of the cone of positive semidefinite matrices with an affine space, i.e., a spectrahedron. SDPs are in fact a special case of cone programming and can be efficiently solved by interior point methods. All linear programs and (convex) quadratic programs can be expressed as SDPs.”

**Sources:**

- L. Faybusovich, Euclidean Jordan algebras and interior-point algorithms, Positivity (1997)

### Jordan homotopes and isotopes shift units via {a, y, b} within Jordan algebras

**Remember:** Defining a ∘<sub>y</sub> b = {a, y, b} makes every homotope J<sup>(y)</sup> a Jordan algebra, with invertible y shifting the unit to y⁻¹.

*True by definition.* Rank \#11976. MSC 17C10 (Structure theory for Jordan algebras), 17C05. arXiv math.RA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In a Jordan algebra J with triple product {a, b, c} = (ab)c + (cb)a − (ac)b, the homotope J<sup>(y)</sup> for any y ∈ J has product a ∘<sub>y</sub> b = {a, y, b}; when y is invertible, J<sup>(y)</sup> is called an isotope with unit y⁻¹.

**Problem.** Every homotope of a Jordan algebra is again a Jordan algebra, isotopy is an equivalence relation preserving the structure group Str(J), and every isotope by a nuclear element is isomorphic to J.

**How the definition helps.** In quadratic form, the isotope simply multiplies the quadratic operator on the right: Q<sup>(y)</sup>(a) = Q(a)Q(y), so the fundamental formula Q(Q(a)b) = Q(a)Q(b)Q(a) propagates in one line (our own). Isotopy thus absorbs non-isomorphic unit choices into one equivalence class governing symmetric cones (our own).

**Wikipedia:** [Mutation (algebra)](https://en.wikipedia.org/wiki/Mutation_%28algebra%29). It says: “The Jordan triple product is defined by {a,b,c}=(ab)c+(cb)a−(ac)b. For y in A the mutation or homotope Ay is defined as the vector space A with multiplication a∘b={a,y,b}. and if y is invertible this is referred to as an isotope. A homotope of a Jordan algebra is again a Jordan algebra: isotopy defines an equivalence relation.”

**Sources:**

- N. Jacobson, Structure and Representations of Jordan Algebras (1968)

### Invertibility via Q(a) defines Jordan division algebras in all characteristics

**Remember:** Defining a to be invertible when Q(a) is bijective with Q(a)b = a creates Jordan division algebras in every characteristic.

*True by definition.* Rank \#11024. MSC 17C60 (Division algebras and Jordan algebras), 17C05. arXiv math.RA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In a quadratic Jordan algebra J, an element a is invertible with inverse b if Q(a) is bijective, Q(b) = Q(a)⁻¹, and Q(a)b = a. A Jordan division algebra is a nonzero Jordan algebra in which every nonzero element is invertible.

**Problem.** By the fundamental identity Q(Q(a)b) = Q(a)Q(b)Q(a), invertibility is closed under Q(a)b with (Q(a)b)⁻¹ = Q(a⁻¹)b⁻¹, and every Jordan division algebra has no nontrivial inner ideals.

**How the definition helps.** Because binary multiplication a ∘ x = 1 fails to pin down inverses uniquely (or survive characteristic 2), defining inverses via the quadratic sandwich operator Q(a) makes the inverse unique and preserves Q(a⁻¹) = Q(a)⁻¹ by definition (our own). Any nonzero inner ideal B contains Q(b)J = J for nonzero b ∈ B, forcing simplicity immediately (our own).

**Wikipedia:** [Quadratic Jordan algebra](https://en.wikipedia.org/wiki/Quadratic_Jordan_algebra). It says: “An element a is invertible if Q(a) is invertible and there exists b such that Q(b) is the inverse of Q(a) and Q(a)b = a: such b is unique and we say that b is the inverse of a. A Jordan division algebra is one in which every non-zero element is invertible.”

**Sources:**

- K. McCrimmon, A Taste of Jordan Algebras (2004)

### The fundamental formula makes every quadratic image Q(a)J an inner ideal

**Remember:** Axiomatizing Q(Q(a)b) = Q(a)Q(b)Q(a) turns every principal image Q(a)J straight into an inner ideal.

*True by definition.* Rank \#11752. MSC 17C10 (Structure theory for Jordan algebras). arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A quadratic Jordan algebra J has an operator Q(a) for each element a, modeled on the sandwich c ↦ aca. Its axioms include the fundamental formula Q(Q(a)b) = Q(a)Q(b)Q(a). A subspace B is an inner ideal if Q(b)c lies in B for every b in B and c in J.

**Problem.** For every a in a quadratic Jordan algebra, the image of Q(a) is an inner ideal.

**How the definition helps.** For b′ = Q(a)b, the formula gives Q(b′)c = Q(a)(Q(b)Q(a)c), which lies in the image of Q(a) (our own). Starting from a binary Jordan product, one would first have to prove the fundamental formula (our own).

**Wikipedia:** [Quadratic Jordan algebra](https://en.wikipedia.org/wiki/Quadratic_Jordan_algebra). It says: “For given b, the image of Q(b) is an inner ideal”

**Sources:** none listed.

### Peirce decomposition splits a Jordan algebra into three idempotent eigenspaces

**Remember:** An idempotent e² = e forces L(e) to satisfy 2L³ − 3L² + L = 0, splitting J into eigenspaces J₀ ⊕ J<sub>1/2</sub> ⊕ J₁.

*Makes the theorem clean to state or prove.* Rank \#12818. MSC 17C27 (Idempotents, Peirce decompositions), 17C10. arXiv math.RA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an idempotent e (e² = e) in a Jordan algebra J (characteristic not 2), the Peirce decomposition splits J = J₀ ⊕ J<sub>1/2</sub> ⊕ J₁ into the 0, ½, and 1 eigenspaces of multiplication by e.

**Problem.** Every Jordan idempotent e diagonalizes L(e) with eigenvalues in {0, ½, 1}, and the eigenspaces satisfy J₁·J₀ = 0, J<sub>1/2</sub>·J<sub>1/2</sub> ⊆ J₀ + J₁, and Jᵢ·Jᵢ ⊆ Jᵢ (i = 0, 1).

**How the definition helps.** Linearizing the Jordan identity at e² = e yields the cubic polynomial 2L(e)³ − 3L(e)² + L(e) = 0 with distinct roots 0, ½, 1, so L(e) diagonalizes immediately (our own). For orthogonal primitive idempotents this turns simple Jordan algebras into generalized Hermitian matrix blocks (our own).

**Wikipedia:** [Peirce decomposition](https://en.wikipedia.org/wiki/Peirce_decomposition). It says: “a Peirce decomposition is a decomposition of an algebra as a sum of eigenspaces of commuting idempotent elements. ... A Peirce decomposition for Jordan algebras (which are non-associative) was introduced by Albert (1947).”

**Sources:**

- A. Adrian Albert, A structure theory for Jordan algebras, Ann. of Math. 48 (1947)

### Quasi-invertibility defines the Jordan Jacobson radical without one-sided ideals

**Remember:** Defining quasi-regularity via invertibility of 1 − x (i.e. Q(1 − x)) builds the Jordan Jacobson radical without left ideals.

*True by definition.* Rank \#12912. MSC 17C17 (Radicals in Jordan algebras). arXiv math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An element x of a Jordan algebra is quasi-invertible if 1 − x is invertible in the unital hull (equivalently Q(1 − x) is invertible). The Jacobson radical Rad<sub>J</sub>(A) is the largest ideal consisting of quasi-invertible elements (generalizing the associative Jacobson radical).

**Problem.** For finite-dimensional Jordan algebras, the Jacobson radical equals the maximal nil ideal and A/Rad<sub>J</sub>(A) splits into a finite direct sum of simple Jordan algebras (Albert–McCrimmon theorem).

**How the definition helps.** Commutative Jordan algebras have no distinction between left and right ideals, so the internal quasi-invertibility characterization of the associative Jacobson radical transfers directly via the quadratic operator Q(1 − x) (our own). McCrimmon proved this radical coincides with the intersection of primitive ideals built from maximal inner ideals (our own).

**Wikipedia:** [Radical of a ring](https://en.wikipedia.org/wiki/Radical_of_a_ring). It says: “There are several equivalent characterizations of the Jacobson radical, such as: J(R) is the maximal right (or left) quasi-regular right (resp. left) ideal of R. As with the nilradical, one can extend this definition to arbitrary two-sided ideals I by defining J(I) to be the preimage of J(R/I).”

**Sources:**

- K. McCrimmon, A characterization of the radical of a Jordan algebra, J. Algebra (1971)

### The commutative Jacobi identity forces x³ = 0 away from characteristics 2 and 3

**Remember:** Setting (xy)z + (yz)x + (zx)y = 0 in a commutative algebra equates Jacobi–Jordan algebras with x³ = 0.

*True by definition.* Rank \#12547. MSC 17C05 (Identities and free Jordan structures). arXiv math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A commutative algebra, not assumed associative, is Jacobi–Jordan if (xy)z + (yz)x + (zx)y = 0 for all x,y,z. The left side is its Jacobi sum, and the cube of x is x³ = (xx)x.

**Problem.** A commutative algebra over a field of characteristic other than two or three is Jacobi–Jordan exactly when x³ = 0 for every x.

**How the definition helps.** Setting all inputs equal gives 3x³ = 0, and 3 is invertible (our own). Conversely, (x+y+z)³ − (x+y)³ − (y+z)³ − (z+x)³ + x³ + y³ + z³ equals twice the Jacobi sum, and 2 is invertible (our own).

**Paper or page:** [Cohomology and deformations of Jacobi-Jordan algebras](https://arxiv.org/abs/2109.12364v1). It says: “such that x³ = 0, ∀ x ∈ J.”

**Sources:**

- [Amir Baklouti, Said Benayadi, Abdenacer Makhlouf, Sabeur Mansour. Cohomology and deformations of Jacobi-Jordan algebras, Proposition 2.](https://arxiv.org/abs/2109.12364v1)
- [Dietrich Burde and Alice Fialowski. Jacobi–Jordan algebras (2014).](https://doi.org/10.1016/j.laa.2014.07.034)

### The Artin–Zorn theorem forces every finite alternative division ring to be a field

**Remember:** Finiteness collapses every alternative division ring to a finite field, forcing all finite Moufang planes to be Desarguesian.

*Rules out counterexamples.* Rank \#7946. MSC 17D05 (Alternative rings), 51A35. arXiv math.RA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An alternative division ring is a nonzero alternative ring in which every nonzero element has a multiplicative inverse (equivalently left and right division is uniquely solvable).

**Problem.** The Artin–Zorn theorem (1930) proves that every finite alternative division ring is associative and commutative—hence a finite field—generalizing Wedderburn's little theorem and forcing every finite Moufang plane to be Desarguesian.

**How the definition helps.** By Artin's theorem, every two-element subring of a finite alternative division ring is associative, hence a finite division ring, hence a finite field by Wedderburn's theorem (our own). Using the Bruck–Kleinfeld structure of nonassociative alternative division rings (octonion algebras), finiteness forces the 8-dimensional norm form to be isotropic by Chevalley–Warning, ruling out finite octonion division rings (our own).

**Wikipedia:** [Artin–Zorn theorem](https://en.wikipedia.org/wiki/Artin%E2%80%93Zorn_theorem). It says: “In mathematics, the Artin–Zorn theorem, named after Emil Artin and Max Zorn, states that any finite alternative division ring is necessarily a finite field. The Artin–Zorn theorem is a generalization of Wedderburn's little theorem, which states that finite associative division rings are fields. As a geometric consequence, every finite Moufang plane is the classical projective plane over a finite field.”

**Sources:**

- M. Zorn, Theorie der alternativen Ringe, Abh. Math. Sem. Univ. Hamburg (1930)

### Rooted-tree grafting explicitly builds the free pre-Lie algebra on one generator

**Remember:** Defining τ<sub>1</sub> ↶ τ<sub>2</sub> as summing all graftings of τ<sub>2</sub> onto vertices of τ<sub>1</sub> makes rooted trees the free pre-Lie algebra.

*True by definition.* Rank \#6653. MSC 17D25 (Lie-admissible algebras), 05C05, 60L70. arXiv math.RA, math.CO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** On the vector space 𝕋 spanned by rooted trees, the grafting product τ<sub>1</sub> ↶ τ<sub>2</sub> sums over all vertices s of τ<sub>1</sub> the tree obtained by attaching the root of τ<sub>2</sub> as a child of s.

**Problem.** Chapoton and Livernet (2001) proved that (𝕋, ↶) is the free pre-Lie algebra on one generator (and labeled rooted trees give the free pre-Lie algebra on any set).

**How the definition helps.** In (τ<sub>1</sub> ↶ τ<sub>2</sub>) ↶ τ<sub>3</sub> − τ<sub>1</sub> ↶ (τ<sub>2</sub> ↶ τ<sub>3</sub>), the terms where τ<sub>3</sub> grafts onto τ<sub>2</sub> cancel out, leaving only graftings of both τ<sub>2</sub> and τ<sub>3</sub> independently onto τ<sub>1</sub>—which is manifestly symmetric in τ<sub>2</sub> and τ<sub>3</sub> (our own). Freeness then follows by verifying that any pre-Lie map from the single-vertex tree extends uniquely by induction on tree size (our own).

**Wikipedia:** [Pre-Lie algebra](https://en.wikipedia.org/wiki/Pre-Lie_algebra). It says: “Let 𝕋 be the free vector space spanned by all rooted trees. One can introduce a bilinear product ↶ on 𝕋 as follows. τ1↶τ2=∑s∈Vertices(τ1) τ1∘sτ2 where τ1∘sτ2 is the rooted tree obtained by adding to the disjoint union of τ1 and τ2 an edge going from the vertex s of τ1 to the root vertex of τ2. Then (𝕋,↶) is a free pre-Lie algebra on one generator.”

**Sources:**

- F. Chapoton and M. Livernet, Pre-Lie algebras and the rooted trees operad, IMRN (2001)

### Malcev algebras serve as the exact tangent algebras of smooth Moufang loops

**Remember:** Differentiating a smooth Moufang loop yields a Malcev algebra that uniquely determines simply connected loops.

*Makes the theorem clean to state or prove.* Rank \#8000. MSC 17D10 (Mal'tsev rings and algebras), 22A30. arXiv math.RA, math.DG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A Malcev (Moufang–Lie) algebra is an anticommutative algebra obeying the degree-4 Malcev identity (xy)(xz) = ((xy)z)x + ((yz)x)x + ((zx)x)y.

**Problem.** The tangent space at the identity of any smooth Moufang loop is a Malcev algebra, and conversely every finite-dimensional real Malcev algebra integrates to a unique connected simply connected real-analytic Moufang loop (Kuzmin–Kerdman).

**How the definition helps.** Taking the third-order Taylor expansion of the Moufang identities replaces the Jacobi identity of Lie groups by the exact fourth-order Malcev identity (our own). Integrating a Malcev algebra back to a global analytic Moufang loop uses the local Campbell–Hausdorff series for alternative loops and forms the main technical work (our own).

**Wikipedia:** [Malcev algebra](https://en.wikipedia.org/wiki/Malcev_algebra). It says: “Malcev algebras play a role in the theory of Moufang loops that generalizes the role of Lie algebras in the theory of groups. Namely, just as the tangent space of the identity element of a Lie group forms a Lie algebra, the tangent space of the identity of a smooth Moufang loop forms a Malcev algebra. Moreover, just as a Lie group can be recovered from its Lie algebra under certain supplementary conditions, a smooth Moufang loop can be recovered from its Malcev algebra if certain supplementary conditions hold.”

**Sources:**

- A. I. Malcev, Analytic loops, Mat. Sb. (1955)

### Artin's theorem lets two-generator associativity reverse unit products

**Remember:** Any two elements of an alternative algebra generate an associative subalgebra, so (uv)⁻¹ = v⁻¹u⁻¹.

*True by definition.* Rank \#10963. MSC 17D05 (Alternative rings). arXiv math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A unital algebra is alternative if any two elements generate an associative subalgebra. By Artin’s theorem, this is equivalent to x(xy) = (xx)y and (yx)x = y(xx) for all x,y (our own). A unit is an element with a two-sided inverse.

**Problem.** In a finite-dimensional unital alternative algebra over a field, a product of two units is a unit. Its inverse is the product of their inverses in reverse order.

**How the definition helps.** Inside the associative subalgebra generated by units u, v and 1, the inverse of uv is v⁻¹u⁻¹, provided u⁻¹ and v⁻¹ lie there (our own). Finite dimension gives this (our own). Left multiplication by u is injective on the subalgebra generated by u and 1, hence onto. So some w there has uw = 1, and w equals u⁻¹ (our own).

**Wikipedia:** [Alternative algebra](https://en.wikipedia.org/wiki/Alternative_algebra). It says: “If x and y are invertible then xy is also invertible with inverse (xy)⁻¹ = y⁻¹x⁻¹.”

**Sources:** none listed.

### Imaginary octonions tangent to S⁷ realize the unique simple non-Lie Malcev algebra

**Remember:** Commutators on 7D imaginary octonions tangent to S⁷ give the unique central simple non-Lie Malcev algebra.

*True by definition.* Rank \#10661. MSC 17D10 (Mal'tsev rings and algebras), 17A75. arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The unit octonions S⁷ form a smooth nonassociative Moufang loop whose tangent space at 1 is the 7-dimensional space Im(𝕆) of imaginary octonions equipped with the commutator bracket \[x, y\] = xy − yx.

**Problem.** Im(𝕆) is a 7-dimensional simple non-Lie Malcev algebra (with derivation algebra 𝔤<sub>2</sub>), and Kuzmin–Sagle–Filippov proved every central simple non-Lie Malcev algebra (char ≠ 2, 3) is of this 7-dimensional octonion type.

**How the definition helps.** Because the octonions are alternative, their commutator algebra automatically satisfies the Malcev identity, and projecting onto the 7-dimensional traceless complement of ℝ·1 stays closed under commutators (our own). Proving no other simple non-Lie Malcev algebra exists requires analyzing the Lie-nucleus and J-nucleus of simple Malcev algebras (our own).

**Wikipedia:** [Malcev algebra](https://en.wikipedia.org/wiki/Malcev_algebra). It says: “The 7-sphere may be given the structure of a smooth Moufang loop by identifying it with the unit octonions. The tangent space of the identity of this Moufang loop may be identified with the 7-dimensional space of imaginary octonions. The imaginary octonions form a Malcev algebra with the Malcev product xy − yx.”

**Sources:**

- A. A. Sagle, Malcev algebras, Trans. AMS (1961)
- E. N. Kuzmin, Malcev algebras and their representations, Algebra and Logic (1968)

### Bernstein's equilibrium law (x²)² = w(x)² x² forces an invariant Peirce decomposition

**Remember:** Imposing (x²)² = w(x)² x² for one-step Hardy–Weinberg equilibrium yields idempotents e = a² and invariant Peirce type.

*True by definition.* Rank \#12837. MSC 17D92 (Genetic algebras). arXiv math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Bernstein algebra is a commutative baric algebra (B, w) over K (char ≠ 2) with weight homomorphism w: B → K satisfying the stationary identity (x²)² = w(x)² x².

**Problem.** Every Bernstein algebra possesses idempotents e = a² (for w(a) = 1) and decomposes as B = Ke ⊕ U<sub>e</sub> ⊕ Z<sub>e</sub> where L<sub>e</sub> acts as ½ on U<sub>e</sub> and 0 on Z<sub>e</sub>; although U<sub>e</sub> and Z<sub>e</sub> depend on e, the pair of dimensions (1 + dim U<sub>e</sub>, dim Z<sub>e</sub>) is an isomorphism invariant called the type of B.

**How the definition helps.** Setting w(a) = 1 in (a²)² = w(a)² a² immediately makes e = a² an idempotent, and linearizing the quartic law gives the polynomial 2L<sub>e</sub>² − L<sub>e</sub> = 0 on ker w, pinning eigenvalues to ½ and 0 (our own). Proving invariance of dim U<sub>e</sub> across all idempotents uses the explicit quadratic map parameterizing all idempotents of B (our own).

**Wikipedia:** [Genetic algebra](https://en.wikipedia.org/wiki/Genetic_algebra). It says: “A Bernstein algebra, based on the work of Sergei Natanovich Bernstein (1923) on the Hardy–Weinberg law in genetics, is a (possibly non-associative) baric algebra B over a field K with a weight homomorphism w from B to K satisfying (x2)2=w(x)2x2. Every such algebra has idempotents e of the form e=a2 with w(a)=1. The Peirce decomposition of B corresponding to e is B=Ke⊕Ue⊕Ze where Ue={a∈ker w:ea=a/2} and Ze={a∈ker w:ea=0}. Although these subspaces depend on e, their dimensions are invariant and constitute the type of B.”

**Sources:**

- A. Wörz-Busekros, Algebras in Genetics (1980)

### Associative and alternative (a, b)-mutations yield Lie- and Malcev-admissible rings

**Remember:** Deforming products to (xa)y − (yb)x makes associative rings Lie-admissible and alternative rings Malcev-admissible.

*True by definition.* Rank \#13316. MSC 17D25 (Lie-admissible algebras), 17D10. arXiv math.RA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For elements a, b of an algebra A, the (a, b)-mutation A<sup>(a,b)</sup> carries the deformed product x ∗ y = (xa)y − (yb)x.

**Problem.** Every (a, b)-mutation of an associative algebra is Lie-admissible, and every (a, b)-mutation of an alternative algebra is Malcev-admissible (its commutator satisfies the Malcev identity).

**How the definition helps.** Under x ∗ y = (xa)y − (yb)x, the commutator simplifies to \[x, y\]\_\* = x(a + b)y − y(a + b)x, which is the commutator of the (a + b)-homotope A<sup>(a+b)</sup> (our own). Since homotopes preserve associativity and alternativity, the commutator automatically inherits Jacobi or Malcev symmetry (our own).

**Wikipedia:** [Mutation (algebra)](https://en.wikipedia.org/wiki/Mutation_%28algebra%29). It says: “Similarly define the left (a,b) mutation A(a,b) x∗y=(xa)y−(yb)x. If A is associative then so is any homotope of A, and any mutation of A is Lie-admissible. If A is alternative then so is any homotope of A, and any mutation of A is Malcev-admissible.”

**Sources:**

- A. Elduque and H. C. Myung, Mutations of Alternative Algebras (1994)

### Zorn rings lift non-nilpotent elements to idempotents in alternative rings

**Remember:** Requiring every non-nilpotent x to yield a nonzero idempotent xy extends Artinian theory to alternative rings.

*True by definition.* Rank \#11316. MSC 17D05 (Alternative rings), 16N40. arXiv math.RA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Zorn ring is an alternative ring in which for every non-nilpotent element x there exists an element y such that xy is a nonzero idempotent.

**Problem.** In associative rings, Zorn rings coincide with rings whose Jacobson radical J(R) is nil and every one-sided ideal outside J(R) contains a nonzero idempotent (covering Artinian, perfect, semiprimary, and von Neumann regular rings), extending idempotent-lifting structure theory to alternative rings.

**How the definition helps.** Building idempotent production straight into the definition ensures that non-nil ideals always contain Peirce-decomposable idempotents even without finite descending chain conditions (our own). Zorn introduced this condition to classify alternative rings without assuming finite dimension over a field (our own).

**Wikipedia:** [Zorn ring](https://en.wikipedia.org/wiki/Zorn_ring). It says: “In mathematics, specifically algebra, a Zorn ring is an alternative ring in which for every non-nilpotent x there exists an element y such that xy is a non-zero idempotent. For associative rings, an equivalent definition is that the Jacobson radical J(R) is a nil ideal and every right ideal of R which is not contained in J(R) contains a nonzero idempotent.”

**Sources:**

- M. Zorn, Alternative rings and related questions I, Ann. of Math. (1941)

### Associator symmetries define (γ, δ)-rings and (−1, 1) right-alternative rings

**Remember:** Linear associator symmetries define (γ, δ)-rings, with (−1, 1) uniting right alternativity and Lie-admissibility.

*True by definition. Confidence: medium.* Rank \#12413. MSC 17D20 ((γ, δ)-rings, including (1,-1)-rings), 17D15. arXiv math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A (γ, δ)-ring (Albert–Kokoris) obeys linear associator-permutation identities controlled by scalars γ, δ with γ² − δ² + δ = 1; in particular, a (−1, 1)-ring is a right-alternative ring (\[y, x, x\] = 0) obeying \[x, y, z\] + \[y, z, x\] + \[z, x, y\] = 0, while right-symmetric (pre-Lie) rings obey \[x, y, z\] = \[x, z, y\].

**Problem.** Because cycling \[x, y, z\] + \[y, z, x\] + \[z, x, y\] = 0 forces the commutator \[x, y\] = xy − yx to obey Jacobi, every (−1, 1)-ring is simultaneously right-alternative and Lie-admissible, and Kleinfeld–Hentzel showed simple (−1, 1)-rings (char ≠ 2, 3) are associative.

**How the definition helps.** Encoding the Jacobi defect of a commutator directly as a cyclic sum of associators makes Lie-admissibility an immediate algebraic consequence of associator symmetry (our own). In the (−1, 1) case, combining right-alternativity with the cyclic associator sum kills all nonassociative simple models via Hentzel's ideal identities (our own).

**Wikipedia:** [Pre-Lie algebra](https://en.wikipedia.org/wiki/Pre-Lie_algebra). It says: “This identity can be seen as the invariance of the associator (x,y,z)=(x◃y)◃z−x◃(y◃z) under the exchange of the two variables y and z. Although weaker than associativity, the defining relation of a pre-Lie algebra still implies that the commutator x◃y−y◃x is a Lie bracket. In particular, the Jacobi identity for the commutator follows from cycling the x,y,z terms in the defining relation.”

**Sources:**

- L. A. Kokoris, On a class of almost alternative algebras, Canad. J. Math. (1956)
- I. R. Hentzel, The characterization of (−1, 1) rings, J. Algebra (1974)

### Nilpotent weight kernels make special train algebras automatically genetic

**Remember:** Demanding N = ker w be nilpotent with all principal powers Nᵏ ideals guarantees a baric algebra is a genetic train algebra.

*True by definition.* Rank \#13327. MSC 17D92 (Genetic algebras). arXiv math.RA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A special train algebra (Etherington 1939) is a baric algebra (B, w) whose weight kernel N = ker w is nilpotent and whose principal powers Nᵏ (defined by N¹ = N, N<sup>k+1</sup> = Nᵏ N) are all ideals of B.

**Problem.** Every special train algebra is a genetic algebra (Schafer 1949) and hence a train algebra (Etherington 1941), with train roots read off directly as the eigenvalues of multiplication on the successive quotients Nᵏ / N<sup>k+1</sup>.

**How the definition helps.** Because the chain B ⊃ N ⊃ N² ⊃ ⋯ ⊃ Nᵐ = 0 consists of ideals, right multiplication by any weight-1 element becomes block-triangular, and its diagonal eigenvalues depend only on the weight (our own). Multiplying the linear factors (x − λ<sub>i</sub> w(x)) across the nilpotent filtration produces the train polynomial constructively (our own).

**Wikipedia:** [Genetic algebra](https://en.wikipedia.org/wiki/Genetic_algebra). It says: “A special train algebra is a baric algebra in which the kernel N of the weight function is nilpotent and the principal powers of N are ideals. Etherington (1941) showed that special train algebras are train algebras. Genetic algebras were introduced by Schafer (1949) who showed that special train algebras are genetic algebras and genetic algebras are train algebras.”

**Sources:**

- R. D. Schafer, Structure of genetic algebras, Amer. J. Math. (1949)

### Malcev algebras capture the commutator algebra of every alternative algebra

**Remember:** Anticommutativity plus J(x,y,xz) = J(x,y,z)x captures every alternative commutator and Moufang loop tangent.

*Makes the theorem clean to state or prove.* Rank \#13007. MSC 17D10 (Mal'tsev rings and algebras), 17D05. arXiv math.RA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Malcev algebra over a field (characteristic not 2) is an anticommutative algebra satisfying the Malcev identity J(x, y, xz) = J(x, y, z)x, where J(x, y, z) = (xy)z + (yz)x + (zx)y.

**Problem.** Every alternative algebra (notably the octonions 𝕆) becomes a Malcev algebra under the commutator \[x, y\] = xy − yx, and the tangent space at the identity of any analytic Moufang loop is a Malcev algebra.

**How the definition helps.** When associativity relaxes to alternativity, the commutator Jacobiator J(x,y,z) no longer vanishes, but equals 6(x,y,z) and satisfies the exact Malcev identity (our own). Thus Malcev algebras generalize Lie algebras to nonassociative Moufang loops cleanly, with imaginary octonions as the unique 7-dimensional non-Lie simple example (our own).

**Wikipedia:** [Malcev algebra](https://en.wikipedia.org/wiki/Malcev_algebra). It says: “a Malcev algebra (or Maltsev algebra or Moufang–Lie algebra) over a field is a nonassociative algebra that is antisymmetric, so that xy = −yx and satisfies the Malcev identity (xy)(xz) = ((xy)z)x + ((yz)x)x + ((zx)x)y.”

**Sources:**

- Anatoly I. Malcev, Analytic loops, Mat. Sb. 36 (1955)

### Pre-Lie left multiplication turns the commutator into a Lie algebra

**Remember:** Requiring \[L(x),L(y)\] = L(xy−yx) makes left multiplication represent the commutator bracket as a Lie algebra.

*True by definition.* Rank \#12554. MSC 17D25 (Lie-admissible algebras). arXiv math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a bilinear product on a vector space, let L(x) be left multiplication z ↦ xz. The product is left pre-Lie if \[L(x),L(y)\] = L(xy − yx) for all x,y, so left multiplication turns the commutator bracket into the operator commutator.

**Problem.** In a left pre-Lie algebra, the bracket \[x,y\] = xy − yx makes the algebra a Lie algebra. Left multiplication represents it by linear operators whose commutator equals L(\[x,y\]).

**How the definition helps.** The defining equation is exactly the claim that L preserves brackets. Applied to z, it says (x,y,z) = (y,x,z) for the associator (a,b,c) = (ab)c − a(bc) (our own). Expanding the Jacobi sum of xy − yx gives associators that this symmetry cancels in pairs.

**Paper or page:** [Cohomology and Deformations of left-symmetric Rinehart Algebras](https://arxiv.org/abs/2010.00335v5). It says: “Furthermore, the map adᴸ: L → gl(L) with x ↦ Lₓ gives a representation of the Lie algebra (L,\[·,·\]).”

**Sources:**

- [A. Ben Hassine, T. Chtioui, M. Elhamdadi, S. Mabrouk. Cohomology and Deformations of left-symmetric Rinehart Algebras, Lemma 2.2.](https://arxiv.org/abs/2010.00335v5)

### Commutative alternative algebras become associative without 3-torsion

**Remember:** Alternating associators plus commutativity force 3(x,y,z) = 0, so no 3-torsion implies associativity.

*Rules out counterexamples.* Rank \#12787. MSC 17D05 (Alternative rings). arXiv math.RA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An algebra is alternative if its associator (x,y,z) = (xy)z − x(yz) vanishes whenever two inputs agree, so it changes sign under any swap of two inputs. Its additive group has no three-torsion if 3a = 0 forces a = 0.

**Problem.** A commutative alternative algebra without additive three-torsion is associative.

**How the definition helps.** Commutativity makes the cyclic sum (x,y,z) + (y,z,x) + (z,x,y) vanish, and alternation makes its three terms equal, so 3(x,y,z) = 0 (our own). Without three-torsion every associator then vanishes (our own). In characteristic three, take the commutative algebra with basis x,y,z,u,v,w,t and nonzero products xy = u, yz = v, zx = w, uz = t, wy = −t (our own). It is alternative, yet (x,y,z) = t (our own).

**Paper or page:** [Cubic norm pairs and hermitian cubic norm structures](https://arxiv.org/abs/2501.10426). It says: “For each a,b,c ∈ K, we have 3((ab)c − a(bc)) = 0. Hence, K is associative if K has no 3-torsion.”

**Sources:**

- [Cubic norm pairs and hermitian cubic norm structures](https://arxiv.org/abs/2501.10426)

### The identity (x∗y)∗x = ⟨x,x⟩y classifies para-Hurwitz and Okubo algebras

**Remember:** Requiring (x ∗ y) ∗ x = ⟨x, x⟩ y defines symmetric composition algebras, classifying them into para-Hurwitz and Okubo.

*True by definition.* Rank \#13418. MSC 17A20 (Flexible algebras), 17A75. arXiv math.RA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A para-Hurwitz algebra replaces the product of a Hurwitz composition algebra by x ∗ y = x̄ȳ using its conjugation involution. More generally, a symmetric composition algebra has a nondegenerate symmetric bilinear form obeying (x ∗ y) ∗ x = x ∗ (y ∗ x) = ⟨x, x⟩ y.

**Problem.** Okubo and Osborn proved that every composition algebra with an associative nondegenerate symmetric form—equivalently obeying (x ∗ y) ∗ x = x ∗ (y ∗ x) = ⟨x, x⟩ y—is either a para-Hurwitz algebra or an 8-dimensional Okubo algebra.

**How the definition helps.** The identity (x ∗ y) ∗ x = ⟨x, x⟩ y encodes both flexibility and invariance of the norm form ⟨x ∗ y, z⟩ = ⟨x, y ∗ z⟩ in one equation (our own). If the algebra has an idempotent fixing the involution it reduces to a para-Hurwitz algebra; the hard classification work isolates the remaining 8-dimensional Okubo family (our own).

**Wikipedia:** [Okubo algebra](https://en.wikipedia.org/wiki/Okubo_algebra). It says: “The algebra (A, ∗) is a composition algebra not generally unital, known as a para-Hurwitz algebra. In dimensions 4 and 8 these are para-quaternion and para-octonion algebras. A para-Hurwitz algebra satisfies (x \* y) \* x = x \* (y \* x) = ⟨x \| x⟩ y. Conversely, an algebra with a non-degenerate symmetric bilinear form satisfying this equation is either a para-Hurwitz algebra or an eight-dimensional pseudo-octonion algebra.”

**Sources:**

- S. Okubo and J. M. Osborn, Algebras with nondegenerate associative symmetric bilinear forms permitting composition, Comm. Algebra (1981)

### Dendriform axioms split multiplication so the sum product is associative

**Remember:** Splitting x ∗ y = x ≺ y + x ≻ y by three dendriform laws makes the sum associative immediately.

*True by definition.* Rank \#13033. MSC 17A30 (Nonassociative algebras satisfying other identities). arXiv math.RA. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A dendriform dialgebra is a vector space with two bilinear products ≺ and ≻, whose sum is written x ∗ y = x ≺ y + x ≻ y. They obey three laws: (x≺y)≺z = x≺(y∗z), (x≻y)≺z = x≻(y≺z) and (x∗y)≻z = x≻(y≻z).

**Problem.** The sum of the two dendriform operations is associative.

**How the definition helps.** The three left sides add up to (x∗y)∗z, and the three right sides add up to x∗(y∗z) (our own). So adding the three laws gives (x∗y)∗z = x∗(y∗z) (our own).

**nLab:** [dendriform algebra](https://ncatlab.org/nlab/show/dendriform+algebra). It says: “The sum of the two binary operations is an associative operation.”

**Sources:**

- [Jean-Louis Loday. Dialgebras (2001).](https://doi.org/10.1007/3-540-45328-8_2)

### Zinbiel axioms make the symmetrized product associative and commutative

**Remember:** Requiring (xy)z = x(yz + zy) forces the symmetrized product xy + yx to be associative and commutative.

*Rules out counterexamples.* Rank \#12753. MSC 17A30 (Nonassociative algebras satisfying other identities). arXiv math.RA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Zinbiel algebra has a bilinear product with (xy)z = x(yz + zy), so a product grouped on the left becomes a sum over both orders on the right. Its symmetrized product is x∗y = xy + yx.

**Problem.** The symmetrized product of a Zinbiel algebra is commutative and associative.

**How the definition helps.** With the Zinbiel rule, both (x∗y)∗z and x∗(y∗z) expand to x(yz+zy) + y(zx+xz) + z(xy+yx), and ∗ is commutative by construction (our own). The original product need not be associative (our own). Over ℚ, take basis a,b,c with nonzero products aa = b, ab = c, ba = 2c. Then the rule holds, but (aa)a = 2c and a(aa) = c (our own).

**nLab:** [Zinbiel algebra](https://ncatlab.org/nlab/show/Zinbiel+algebra). It says: “A Zinbiel algebra or dual Leibniz algebra (in Vec) is a nonassociative algebra with a product satisfying (xy)z = x(zy + yz),”

**Paper or page:** [On Ternary F-manifold Algebras and their Representations](https://arxiv.org/abs/2212.13600). It says: “Then (A,·) is a commutative associative algebra, where x·y = x⋄y + y⋄x.”

**Sources:** none listed.

### Octonions become associative inside a 3-cocycle-twisted graded category

**Remember:** Absorbing octonion sign defects into a ℤ₂³ 3-cocycle associator turns 𝕆 into a genuinely associative monoid object.

*True by definition. Confidence: medium.* Rank \#12622. MSC 17A75 (Composition algebras), 18M05, 18A50. arXiv math.RA, math.QA. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The octonions have a basis e<sub>a</sub> indexed by a in ℤ₂³, with e<sub>a</sub> e<sub>b</sub> = ω(a,b) e\_(a+b) for signs ω (our own). Put φ(a,b,c) = ω(a,b)ω(a+b,c)/(ω(b,c)ω(a,b+c)), which measures their failure of associativity (our own). The twisted category is ℤ₂³-graded real vector spaces, where rebracketing pieces of degrees a,b,c multiplies by φ(a,b,c).

**Problem.** In the category of ℤ₂³-graded real vector spaces with associator φ, the octonions are an associative algebra (a monoid object).

**How the definition helps.** On basis elements, (e<sub>a</sub> e<sub>b</sub>)e<sub>c</sub> = φ(a,b,c) e<sub>a</sub>(e<sub>b</sub> e<sub>c</sub>), so the twisted associativity law holds on the basis by the choice of φ (our own). Bilinearity extends it to all inputs (our own).

**nLab:** [Cayley-Dickson construction](https://ncatlab.org/nlab/show/Cayley-Dickson+construction). It says: “In the case of the octonions, these are better regarded as associative up to a nontrivial cocycle.”

**Sources:**

- [H. Albuquerque, S. Majid, Quasialgebra structure of the octonions, J. Algebra 220 (1999) 188–224](https://doi.org/10.1006/jabr.1998.7850)

### Dendriform axioms give the free algebra on one generator a binary tree basis

**Remember:** Splitting associativity into two dendriform products ≺, ≻ makes planar binary trees the basis of the free algebra.

*Makes the theorem clean to state or prove.* Rank \#12641. MSC 17A30 (Nonassociative algebras satisfying other identities), 18M70, 05C05. arXiv math.RA, math.QA. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A dendriform algebra is a vector space with two bilinear products ≺ and ≻ such that, with x ∗ y = x ≺ y + x ≻ y, (x ≺ y) ≺ z = x ≺ (y ∗ z), (x ≻ y) ≺ z = x ≻ (y ≺ z) and (x ∗ y) ≻ z = x ≻ (y ≻ z). The three relations add up to the associativity of ∗. Example: with I(f) the integral of f from 0 to x, put f ≺ g = f·I(g) and f ≻ g = I(f)·g on continuous functions. A planar binary tree is a rooted tree drawn in the plane in which each inner vertex has two branches above it.

**Problem.** Loday's theorem: the free dendriform algebra on one generator has a basis indexed by the planar binary trees with at least one inner vertex. Its part of degree n, which the products of n copies of the generator span, has dimension the Catalan number (2n)!/(n!(n+1)!). The first values are 1, 2, 5, 14. The free associative algebra on one generator has dimension 1 in each degree.

**How the definition helps.** The relations bring every product to a normal form, and the normal forms are the trees (our own account). Call the generator a. A tree with left part l and right part r stands for l ≻ a ≺ r, with empty parts left out; the second relation says that this needs no brackets, and the other two rewrite every other product. In degree 3 there are 8 products and 3 independent relations, which leaves 5 (our own count). The work is to show that the trees are independent. Loday defines ≺ and ≻ on trees by grafting and checks the relations.

**Paper or page:** [Dialgebras](https://arxiv.org/abs/math/0102053). It says: “The sum of these two operations defines a new operation which is associative. The free dendriform algebra can be described in terms of planar binary trees.”

**Sources:**

- [J.-L. Loday, Dialgebras, in Dialgebras and Related Operads, Lecture Notes in Mathematics 1763, Springer, 2001, 7–66](https://doi.org/10.1007/3-540-45328-8_2)

### Quantized enveloping algebras deform Serre relations into braided Hopf algebras

**Remember:** Replacing integers by q-numbers \[n\]<sub>q</sub> in Serre relations deforms U(𝔤) into a non-cocommutative Hopf algebra U<sub>q</sub>(𝔤).

*Makes the theorem clean to state or prove.* Rank \#1412. MSC 17B37 (Quantum groups (quantized enveloping algebras) and related deformations), 16T20. arXiv math.QA, math.RT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** For a symmetrizable Cartan matrix and parameter q, the Drinfeld–Jimbo quantum group U<sub>q</sub>(𝔤) is generated by Eᵢ, Fᵢ, Kᵢ±¹ with q-deformed Chevalley–Serre relations and a twisted coproduct Δ(Eᵢ) = Eᵢ ⊗ 1 + Kᵢ ⊗ Eᵢ.

**Problem.** U<sub>q</sub>(𝔤) is a non-cocommutative Hopf algebra that specializes to U(𝔤) as q → 1, and for generic q its finite-dimensional representation theory deforms that of 𝔤 with the same character formulas.

**How the definition helps.** By keeping the Cartan matrix and replacing integers with quantum integers (qⁿ − q⁻ⁿ)/(q − q⁻¹), Lusztig and Rosso proved that highest-weight theory and PBW bases survive verbatim while tensor products gain nontrivial braiding (our own).

**Wikipedia:** [Quantum group](https://en.wikipedia.org/wiki/Quantum_group). It says: “In Drinfeld's approach, quantum groups arise as Hopf algebras depending on an auxiliary parameter q or h, which become universal enveloping algebras of a certain Lie algebra, frequently semisimple or affine, when q = 1 or h = 0.”

**Sources:**

- Vladimir G. Drinfeld, Quantum groups, Proc. ICM Berkeley (1986)
- Michio Jimbo, A q-difference analogue of U(𝔤) and the Yang–Baxter equation, Lett. Math. Phys. 10 (1985)

### A universal R-matrix braids Hopf representations and solves Yang–Baxter

**Remember:** Equipping a Hopf algebra with an R-matrix intertwining Δ and Δ<sup>op</sup> automatically solves Yang–Baxter and braids Rep(H).

*True by definition.* Rank \#5167. MSC 17B37 (Quantum groups (quantized enveloping algebras) and related deformations), 16T05, 81R50. arXiv math.QA, math.RT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A quasitriangular Hopf algebra is a Hopf algebra H with an invertible universal R-matrix R ∈ H ⊗ H satisfying Δ<sup>op</sup>(h) = R Δ(h) R⁻¹ together with (Δ ⊗ id)(R) = R<sub>13</sub> R<sub>23</sub> and (id ⊗ Δ)(R) = R<sub>13</sub> R<sub>12</sub>.

**Problem.** In any quasitriangular Hopf algebra, R automatically satisfies the quantum Yang–Baxter equation R<sub>12</sub> R<sub>13</sub> R<sub>23</sub> = R<sub>23</sub> R<sub>13</sub> R<sub>12</sub>, and composing R with the tensor swap equips Rep(H) with a braiding yielding knot invariants.

**How the definition helps.** Evaluating (Δ<sup>op</sup> ⊗ id)(R) in two ways—using the intertwining axiom on one side and (Δ ⊗ id)(R) = R<sub>13</sub> R<sub>23</sub> on the other—gives the Yang–Baxter equation in two lines (our own). The deep work is Drinfeld's quantum double construction producing explicit universal R-matrices for quantum groups U<sub>q</sub>(𝔤) (our own).

**Wikipedia:** [Quasitriangular Hopf algebra](https://en.wikipedia.org/wiki/Quasitriangular_Hopf_algebra). It says: “In mathematics, a quasitriangular Hopf algebra is a particular kind of Hopf algebra H, equipped with a special element R∈H⊗H, called the R-matrix. The R-matrix naturally provides the structure of a braiding on the rigid category of representations of H, which makes quasitriangular Hopf algebras useful in knot theory. The universal R-matrix of such an algebra induces solutions of the quantum Yang–Baxter equation on its representations, with the Drinfeld–Jimbo quantum groups as the main examples.”

**Sources:**

- V. G. Drinfeld, Quantum groups, Proc. ICM Berkeley (1986)

### Category O keeps Verma modules while staying abelian and Noetherian

**Remember:** Finite generation, 𝔥-weight splitting, and locally finite 𝔫⁺-action form a Noetherian abelian Verma category.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4285. MSC 17B10 (Representations of Lie algebras and Lie superalgebras, algebraic theory (weights)), 17B55. arXiv math.RT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** Fix a finite-dimensional complex semisimple Lie algebra 𝔤 with Cartan subalgebra 𝔥 and positive nilpotent subalgebra 𝔫. Category O consists of the finitely generated 𝔤-modules that are sums of 𝔥-weight spaces and on which 𝔫 acts locally finitely. Locally finitely means that every vector lies in a finite-dimensional 𝔫-submodule.

**Problem.** Category O is an abelian category with enough projectives, and it contains all Verma modules and all finite-dimensional modules. Every object is Noetherian and has finite-dimensional weight spaces.

**How the definition helps.** Each condition passes to submodules, quotients and finite sums, using that U(𝔤) is Noetherian, so the category is abelian and its objects are Noetherian (our own). Verma modules and finite-dimensional modules visibly satisfy all three conditions (our own). The Bernstein–Gelfand–Gelfand theory supplies finite-dimensional weight spaces and enough projectives (our own).

**Wikipedia:** [Category O](https://en.wikipedia.org/wiki/Category_O), [Verma module](https://en.wikipedia.org/wiki/Verma_module). It says: “Each module in category O has finite-dimensional weight spaces. … Each module in category O is a Noetherian module. … O is an abelian category.”

**Sources:**

- [Bernstein, I. N., Gelfand, I. M., Gelfand, S. I. (1976). Category of 𝔤-modules. Functional Analysis and Its Applications 10, 87–92.](https://doi.org/10.1007/BF01077933)
- [Humphreys, J. E. (2008). Representations of Semisimple Lie Algebras in the BGG Category 𝒪. Graduate Studies in Mathematics 94, AMS.](https://doi.org/10.1090/gsm/094)

### Affine sl₂ roots turn the Weyl–Kac denominator into the Jacobi triple product

**Remember:** Extending 𝔤\[t,t⁻¹\] by c and d = t∂<sub>t</sub> gives affine sl₂ roots ±α+nδ, nδ, turning Weyl–Kac into the triple product.

*Makes the theorem clean to state or prove.* Rank \#2541. MSC 17B67 (Kac-Moody (super)algebras; extended affine Lie algebras; toroidal Lie algebras), 11P84, 17B10. arXiv math.RT, math.QA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let 𝔤 be a simple complex Lie algebra, such as sl₂, the 2 × 2 complex matrices of trace 0. Its loop algebra is the space of Laurent polynomials in t with coefficients in 𝔤. The affine Lie algebra adds a central element c and the derivation d = t·d/dt, with \[a tᵐ, b tⁿ\] = \[a, b\] tᵐ⁺ⁿ plus m⟨a, b⟩c when m + n = 0, where ⟨a, b⟩ is the invariant form of 𝔤. Its roots are the nonzero joint eigenvalues of d and of the diagonal matrices. For sl₂ with roots ±α they are ±α + nδ for all integers n and nδ for n ≠ 0, where δ records the power of t.

**Problem.** The denominator formula of Weyl and Kac for the affine Lie algebra of sl₂ is the Jacobi triple product identity: the product over n ≥ 1 of (1 − qⁿ)(1 − zqⁿ⁻¹)(1 − z⁻¹qⁿ) equals the sum over all integers m of (−1)ᵐ zᵐ q<sup>m(m−1)/2</sup>. For 𝔤 of rank r it gives Macdonald's identities, where the roots nδ give the factor ∏(1 − qⁿ)ʳ.

**How the definition helps.** The denominator formula equates a product over the positive roots with an alternating sum over the Weyl group, and the affine algebra lets it apply to infinitely many roots. Put z = e<sup>−α</sup> and q = e<sup>−δ</sup>. The positive roots α + nδ (n ≥ 0), −α + nδ (n ≥ 1) and nδ (n ≥ 1) give the three factors. The Weyl group is infinite dihedral and gives one term for each m (our own check, also numerically). The derivation d tells the roots α + nδ apart. The work is Kac's proof of the character formula for these algebras.

**Wikipedia:** [Weyl character formula](https://en.wikipedia.org/wiki/Weyl_character_formula), [Affine Lie algebra](https://en.wikipedia.org/wiki/Affine_Lie_algebra), [Macdonald identities](https://en.wikipedia.org/wiki/Macdonald_identities). It says: “Similarly there is a denominator identity for Kac–Moody algebras, which in the case of the affine Lie algebras is equivalent to the Macdonald identities. In the simplest case of the affine Lie algebra of type A₁ this is the Jacobi triple product identity”

**Sources:**

- [V. G. Kac, Infinite-dimensional Lie algebras and Dedekind's η-function, Funct. Anal. Appl. 8 (1974), 68–70](https://doi.org/10.1007/BF02028313)
- [I. G. Macdonald, Affine root systems and Dedekind's η-function, Invent. Math. 15 (1972), 91–143](https://doi.org/10.1007/BF01418931)

### Zhu's algebra reduces VOA representations to associative algebra modules

**Remember:** Modding V by residues of (1+z)ʰY(a,z)b/z² yields an associative algebra A(V) whose modules match lowest VOA spaces.

*Makes the theorem clean to state or prove.* Rank \#8160. MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA, math.RA. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Zhu’s algebra of a vertex operator algebra V is V modulo the span of all residues of F(z)/z², with product the class of the residue of F(z)/z. Here F(z) = (1+z)ʰY(a,z)b for a state a of weight h and any state b. Zhu’s algebra acts on the degree-zero space of every graded module through the zero modes of the fields (our own).

**Problem.** Let M be a simple admissible module, graded by nonnegative integers compatibly with the field modes, with nonzero degree zero. Restriction identifies its module endomorphism ring with the endomorphism ring of its degree-zero space over Zhu’s algebra.

**How the definition helps.** A simple module is generated by its degree-zero space, so restriction to that space is injective (our own). Zhu’s induction builds a module from any module over Zhu’s algebra, and its simple quotient recovers M (our own). Induction is functorial, so every endomorphism of the bottom extends to M (our own).

**Paper or page:** [Endomorphism property of vertex operator algebras over arbitrary fields](https://arxiv.org/abs/2211.16573v2), [Endomorphism property of vertex operator algebras over arbitrary fields](https://arxiv.org/abs/2211.16573v2). It says: “End\[V\](M) ≅ End\[A(V)\](M(0)).”

**Sources:**

- [Chao Yang, Jianqi Liu, Endomorphism property of vertex operator algebras over arbitrary fields](https://arxiv.org/abs/2211.16573v2)
- [Yongchang Zhu, Modular invariance of characters of vertex operator algebras](https://doi.org/10.1090/s0894-0347-96-00182-8)

### Vanishing H¹ and H² identify the Virasoro algebra as the universal Witt extension

**Remember:** Central extensions of a perfect algebra are universal when H¹ = H² = 0, pinning down the Virasoro algebra.

*True by definition.* Rank \#9490. MSC 17B56 (Cohomology of Lie (super)algebras), 17B68. arXiv math.RT, math.RA. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A central extension of a Lie algebra 𝔤 is a surjection 𝔢 → 𝔤 of Lie algebras whose kernel lies in the centre of 𝔢. It is universal if it maps uniquely to every other central extension of 𝔤.

**Problem.** In characteristic zero, the Virasoro algebra is the universal central extension of the two-sided Witt algebra of polynomial vector fields on the circle. Its kernel is one-dimensional.

**How the definition helps.** A central extension 𝔢 → 𝔤 is universal when 𝔢 is perfect, meaning 𝔢 = \[𝔢,𝔢\], and H²(𝔢;k) = 0 (our own). The quoted theorem gives H¹ = H² = 0 for the Virasoro algebra, and H¹ = 0 means it is perfect (our own). Indeed, the pullback of any other central extension of the Witt algebra splits by H² = 0, and perfectness makes the splitting unique (our own). The Virasoro algebra adds one central generator, so the kernel is one-dimensional (our own).

**Wikipedia:** [Virasoro algebra](https://en.wikipedia.org/wiki/Virasoro_algebra). It says: “the Virasoro algebra is a complex Lie algebra and the unique nontrivial central extension of the Witt algebra.”

**Paper or page:** [Lie algebras whose derivation algebras are simple](https://arxiv.org/abs/2501.15560). It says: “Let 𝒱 denote the Virasoro algebra over a field 𝔽 of characteristic zero. Then H¹(𝒱,𝔽)=H²(𝒱,𝔽)=0. In particular, the Virasoro algebra 𝒱 is a universal central extension of the two-sided Witt algebra 𝒲.”

**Sources:**

- [I. M. Gel'fand and D. B. Fuks, The cohomologies of the Lie algebra of the vector fields in a circle, Funct. Anal. Appl. 2 (1968) 342–343](https://doi.org/10.1007/BF01075687)

### Manin triples make Lie bialgebra duality manifestly symmetric

**Remember:** Splitting a metric Lie algebra into two isotropic subalgebras (𝔤,𝔤\*) makes Lie bialgebra duality a trivial swap.

*True by definition.* Rank \#13267. MSC 17B62 (Lie bialgebras; Lie coalgebras). arXiv math.RA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Manin triple is a Lie algebra with a nondegenerate symmetric bilinear form B that is invariant, B(\[x,y\],z) = B(x,\[y,z\]), and two Lie subalgebras. The two subalgebras are complementary as vector spaces, and B vanishes on each of them.

**Problem.** A Lie bialgebra is a Lie algebra 𝔤 with a Lie bracket on the dual space 𝔤\*, subject to a compatibility condition that we omit. The dual 𝔤\* of a finite-dimensional Lie bialgebra 𝔤 is a Lie bialgebra.

**How the definition helps.** The definition of a Manin triple treats its two subalgebras alike, and the form makes each the dual space of the other (our own). A finite-dimensional Lie bialgebra 𝔤 gives a Manin triple on 𝔤 ⊕ 𝔤\* with 𝔤 as the first subalgebra (our own). Swapping the two subalgebras gives a Manin triple with 𝔤\* first, hence a Lie bialgebra structure on 𝔤\* (our own). The work lies in the equivalence between Manin triples and finite-dimensional Lie bialgebras (our own).

**Wikipedia:** [Manin triple](https://en.wikipedia.org/wiki/Manin_triple). It says: “There is an equivalence of categories between finite-dimensional Manin triples and finite-dimensional Lie bialgebras.”

**Sources:** none listed.

### H²(𝔤,𝔤) counting first-order deformations makes semisimple Lie algebras rigid

**Remember:** First-order bracket deformations μ + tφ mod basis change are H²(𝔤,𝔤), so Whitehead's H² = 0 forces rigidity.

*True by definition.* Rank \#11619. MSC 17B56 (Cohomology of Lie (super)algebras), 17B20. arXiv math.RA, math.RT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A first-order deformation of a Lie bracket μ on 𝔤 is a Lie bracket μ + tφ over k\[t\]/(t²). Jacobi for it says exactly that φ is a two-cocycle with adjoint coefficients. A basis change equal to the identity modulo t changes φ by a coboundary, so H²(𝔤,𝔤) classifies first-order deformations up to such changes (our own).

**Problem.** A finite-dimensional semisimple Lie algebra over an algebraically closed field of characteristic zero is rigid. That is, its orbit under change of basis is open in the variety of all Lie brackets of that dimension.

**How the definition helps.** Whitehead’s second lemma gives H²(𝔤,𝔤) = 0 for semisimple 𝔤 in characteristic zero, so every first-order deformation is trivial (our own). The Nijenhuis–Richardson criterion turns H² = 0 into an open orbit.

**Paper or page:** [Deformations and rigidity in varieties of Lie algebras](https://arxiv.org/abs/2101.09670). It says: “Let 𝕂 be an algebraically closed field of characteristic zero and let ℒₙ=Lₙ(𝕂), with the structure of affine algebraic variety. Given μ ∈ ℒₙ, if H²(μ,μ)=0, then μ is rigid in ℒₙ.”

**Sources:**

- [A. Nijenhuis and R. W. Richardson, Cohomology and deformations in graded Lie algebras, Bull. Amer. Math. Soc. 72 (1966) 1–29](https://doi.org/10.1090/s0002-9904-1966-11401-5)

### Cyclic homology expresses the stable Lie homology of matrix algebras gl(A)

**Remember:** Modding Hochschild chains by cyclic shifts matches trace symmetry, making HC<sub>n−1</sub>(A) primitive in H<sub>n</sub>(𝔤𝔩(A)).

*Makes the theorem clean to state or prove.* Rank \#10841. MSC 17B56 (Cohomology of Lie (super)algebras), 19D55. arXiv math.KT, math.RA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let A be a unital algebra over a field of characteristic zero. Its cyclic homology HC\*(A) is the homology of the Hochschild complex, with A⊗⁽ⁿ⁺¹⁾ in degree n, after identifying each tensor with its cyclic rotation times (−1)ⁿ (our own). Here 𝔤𝔩(A) is the union of the matrix Lie algebras 𝔤𝔩ₙ(A) under upper-left block inclusions (our own).

**Problem.** Let A be a unital associative algebra over a field k of characteristic zero. Then the Lie algebra homology of 𝔤𝔩(A) with coefficients in k is a Hopf algebra whose primitive part in degree n is HCₙ₋₁(A) (Loday–Quillen, Tsygan).

**How the definition helps.** By invariant theory for 𝔤𝔩ₙ, invariant Lie chains on matrices are built from traces of products, and the cyclic symmetry of a trace gives exactly the cyclic quotient (our own). The Loday–Quillen–Tsygan theorem makes this precise for the stable homology and identifies its primitive part in degree n with HCₙ₋₁(A) (our own).

**nLab:** [Loday-Quillen-Tsygan theorem](https://ncatlab.org/nlab/show/Loday-Quillen-Tsygan+theorem), [Lie algebra homology](https://ncatlab.org/nlab/show/Lie+algebra+homology). It says: “states that for any associative algebra, A in characteristic zero, the Lie algebra homology H•(𝔤𝔩(A)) of the infinite general linear Lie algebra 𝔤𝔩(A) with coefficients in A is, up to a degree shift, the exterior algebra”

**Sources:**

- [J.-L. Loday and D. Quillen, Cyclic homology and the Lie algebra homology of matrices, Comment. Math. Helv. 59 (1984) 565–591](https://doi.org/10.1007/BF02566367)

### Unimodularity gives Lie algebra cohomology Poincaré duality

**Remember:** Requiring tr(ad x) = 0 makes the top exterior power trivial, giving Lie cohomology Poincaré duality.

*Rules out counterexamples.* Rank \#12056. MSC 17B56 (Cohomology of Lie (super)algebras), 17B30. arXiv math.RA, math.RT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A finite-dimensional Lie algebra 𝔤 of dimension d is unimodular if tr(ad x) = 0 for every x, where ad x is the map y ↦ \[x,y\]. Equivalently, 𝔤 acts trivially on the top exterior power Λᵈ𝔤 (our own).

**Problem.** For a unimodular Lie algebra 𝔤 of dimension d over a field k, Hⁱ(𝔤;k) is dual to Hᵈ⁻ⁱ(𝔤;k), and the top cohomology is k. Without unimodularity this fails: for the two-dimensional algebra with \[x,y\] = y, H⁰ = k but H² = 0.

**How the definition helps.** Unimodularity says that 𝔤 acts trivially on the one-dimensional module Λᵈ𝔤\*, which is the dualizing module D of U(𝔤) in the quoted duality (our own). So the duality reads Hⁱ(𝔤;k) ≅ H\_(d−i)(𝔤;k), and this homology is the dual of Hᵈ⁻ⁱ(𝔤;k) (our own). In the example, tr(ad x) = 1 ≠ 0, and d(y\*) = −x\*∧y\* makes the top form exact, so H² = 0 (our own computation).

**Paper or page:** [Kurosh theorem for certain Koszul Lie algebras](https://arxiv.org/abs/2201.03034). It says: “Let D be the right A-module Hⁿ(A,A). Then for every left A-module M there holds the following homological duality Hⁱ(A,M)≃Torᴬₙ₋ᵢ(D,M).”

**Sources:** none listed.

### SL₂-opers describe the center of affine sl₂ at the critical level

**Remember:** A rank-2 flat bundle with ∇: L ≃ (E/L)⊗K becomes ∂² − q and describes the critical-level center of affine sl₂.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10935. MSC 17B67 (Kac-Moody (super)algebras; extended affine Lie algebras; toroidal Lie algebras), 14D24, 34M03. arXiv math.QA, math.AG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An SL₂-oper on a complex curve has three parts: a vector bundle E of rank 2 with a fixed trivialisation of its determinant; a connection ∇ on E, a rule for differentiating sections, that respects the trivialisation; and a line subbundle L that ∇ moves as far as it can. This means that the map from L to (E/L) ⊗ K that sends s to ∇s modulo L is an isomorphism, where K is the bundle of 1-forms. On a disc with coordinate t, write ∂ = d/dt.

**Problem.** On a disc, every SL₂-oper has a frame, unique up to sign, in which ∇ = ∂ + A with A the matrix with rows (0, q), (1, 0). So the opers on a disc are the operators ∂² − q. Feigin and Frenkel proved that for the affine Lie algebra of sl₂ (the central extension of the loops in sl₂) at the critical level, −2 for the trace form, the centre of the completed enveloping algebra is the algebra of functions on the operators ∂² − q with q a formal Laurent series., that is, on the PGL₂-opers on the punctured disc.

**How the definition helps.** The first statement is a short calculation from the definition (our own). Take a section s of L with s ∧ ∇s equal to the fixed generator of the determinant; it is unique up to sign. In the frame (s, ∇s) the matrix has the stated form, with ∇²s = q·s. Under t = φ(u), q becomes q(φ(u))φ′(u)² − ½S(φ), with S the Schwarzian derivative, so q is not a quadratic differential, and the oper is the object that does not depend on the coordinate. The work is the proof of Feigin and Frenkel, which uses Wakimoto modules.

**Paper or page:** [Lectures on Wakimoto modules, opers and the center at the critical level](https://arxiv.org/abs/math/0210029). It says: “We then use Wakimoto modules to identify the center of the completed universal enveloping algebra of an affine Kac-Moody algebra at the critical level with the algebra of functions on the space of opers for the Langlands dual group on the punctured disc. These results were originally obtained by B. Feigin and the author.”

**Sources:**

- [B. Feigin and E. Frenkel, Affine Kac–Moody algebras at the critical level and Gelfand–Dikii algebras, Int. J. Mod. Phys. A 7, Suppl. 1A (1992), 197–215](https://doi.org/10.1142/S0217751X92003781)
- [A. Beilinson and V. Drinfeld, Opers, arXiv:math/0501398](https://arxiv.org/abs/math/0501398)

### (𝔤,K)-modules algebraize real group representations and fix infinitesimal characters

**Remember:** Compatible 𝔤 and maximal compact K actions define (𝔤,K)-cohomology as Extⁿ(ℂ,V), enforcing Wigner's lemma.

*True by definition.* Rank \#11943. MSC 17B15 (Representations of Lie algebras and Lie superalgebras, analytic theory), 17B56, 22E47. arXiv math.RT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let G be a connected real reductive group with maximal compact subgroup K and complexified Lie algebra 𝔤. A (𝔤,K)-module is a vector space with compatible actions of 𝔤 and K. The (𝔤,K)-cohomology Hⁿ(𝔤,K;V) is Extⁿ from the trivial module to V in the category of (𝔤,K)-modules.

**Problem.** If an irreducible (𝔤,K)-module π has nonzero (𝔤,K)-cohomology, then π has the infinitesimal character of the trivial representation (Wigner's lemma). That is, the center of U(𝔤) acts on π by the same scalars as on the trivial module.

**How the definition helps.** Each element of the center of U(𝔤) acts on this Ext through the trivial module and through π, with the same result (our own). If π has a different infinitesimal character, some central element acts by different scalars a ≠ b on the two modules (our own). So multiplication by a − b on Ext is both zero and invertible, and Ext vanishes (our own).

**Paper or page:** [Limit Multiplicity For Unitary Groups and The Stable Trace Formula](https://arxiv.org/abs/2105.09834). It says: “The group G has finitely many cohomological representations π, and Hⁱ(𝔤, K; π) ≠ 0 if and only if: (i) π has the infinitesimal character of the trivial representation of G, and;”

**Sources:**

- [Limit Multiplicity For Unitary Groups and The Stable Trace Formula, arXiv:2105.09834](https://arxiv.org/abs/2105.09834)

### The Weyl dot action compresses Kostant's nilradical cohomology into one formula

**Remember:** Shifting Weyl action to w·λ = w(λ+ρ)−ρ writes every Levi weight in nilradical cohomology H<sup>q</sup>(𝔲,V(λ)) as w⁻¹·λ.

*Makes the theorem clean to state or prove.* Rank \#12692. MSC 17B56 (Cohomology of Lie (super)algebras), 17B10. arXiv math.RT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The dot action of the Weyl group W on weights is w·λ = w(λ+ρ) − ρ, where ρ is half the sum of the positive roots. Fix a parabolic subalgebra of a complex semisimple Lie algebra 𝔤 containing the positive root spaces, with Levi factor 𝔩 and nilradical 𝔲. Then Wᴾ is the set of minimal-length representatives of the cosets wWₗ, where Wₗ is the Weyl group of 𝔩.

**Problem.** Let V(λ) be the irreducible finite-dimensional 𝔤-module of highest weight λ. The degree-q cohomology of 𝔲 in V(λ) is the direct sum of the irreducible 𝔩-modules of highest weight w⁻¹·λ, over w in Wᴾ of length q.

**How the definition helps.** The dot action lists the answer by Weyl group elements of each length, with no case analysis. For a Borel subalgebra this gives one weight for each w of length q. Kostant proved it with a Laplacian on the Chevalley–Eilenberg complex of 𝔲, whose kernel the Casimir element computes.

**Paper or page:** [Uniform twisted homological stability](https://arxiv.org/abs/2402.00354). It says: “H<sup>q</sup>(𝔲;V(λ)) = ⊕<sub>w ∈ W<sup>P</sup>, ℓ(w)=q</sub> V\_𝔩(w⁻¹•λ), where V\_𝔩(μ) denotes the irreducible representation of 𝔩 of highest weight μ.”

**Sources:**

- [B. Kostant, Lie algebra cohomology and the generalized Borel–Weil theorem, Ann. of Math. 74 (1961) 329–387](https://doi.org/10.2307/1970237)

### Order-two operators Δ automatically generate Gerstenhaber antibrackets

**Remember:** A degree −1 operator Δ of order ≤ 2 makes its derivation defect a Leibniz antibracket (and BV when Δ² = 0).

*True by definition.* Rank \#12813. MSC 17B63 (Poisson algebras), 81T70. arXiv math.QA, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let A be a graded commutative algebra with an operator Δ of degree −1 and Δ(1) = 0, and write L<sub>a</sub> for multiplication by a. The antibracket (a,b) = (−1)<sup>\|a\|</sup>\[\[Δ,L<sub>a</sub>\],L<sub>b</sub>\](1), with graded commutators, measures how far Δ is from a derivation. Δ has order at most two when \[\[\[Δ,L<sub>a</sub>\],L<sub>b</sub>\],L<sub>c</sub>\] = 0 for all a, b, c.

**Problem.** The antibracket of Δ obeys the Leibniz rule (ab,c) = a(b,c) ± b(a,c) exactly when Δ has order at most two. If moreover Δ² = 0, the antibracket also obeys the graded Jacobi identity, so A is a Gerstenhaber algebra.

**How the definition helps.** The failure of (−,c) to obey the Leibniz rule is the third nested commutator. So the Leibniz rule is the order-two condition word for word (our own). The Jacobi identity comes from expanding \[Δ,Δ\] = 2Δ² = 0 into nested commutators, where only the ordinary Jacobi identity survives once higher commutators vanish (our own). The remaining work is sign bookkeeping.

**Wikipedia:** [Batalin–Vilkovisky formalism](https://en.wikipedia.org/wiki/Batalin%E2%80%93Vilkovisky_formalism). It says: “A Batalin–Vilkovisky algebra becomes a Gerstenhaber algebra if one defines the Gerstenhaber bracket by (a,b) := (−1)<sup>\|a\|</sup>Δ(ab) − (−1)<sup>\|a\|</sup>Δ(a)b − aΔ(b) + aΔ(1)b.”

**Sources:**

- [Jean-Louis Koszul, Crochet de Schouten-Nijenhuis et cohomologie, Astérisque S131 (1985) 257–271](http://www.numdam.org/item/?id=AST_1985__S131__257_0)

### L∞ quasi-isomorphisms admit direct quasi-inverses without zigzags

**Remember:** Allowing higher multilinear components Fₙ lets every L∞ quasi-isomorphism invert directly up to homotopy.

*Makes the theorem clean to state or prove.* Rank \#11397. MSC 17B55 (Homological methods in Lie (super)algebras), 53D55. arXiv math.QA. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An L∞ morphism in characteristic zero is a sequence of multilinear maps Fₙ with n inputs, n ≥ 1, compatible with all the brackets. Equivalently, it is one map of the symmetric coalgebras that commutes with the codifferentials. It is a quasi-isomorphism if its linear component F₁ induces an isomorphism on cohomology.

**Problem.** Over a field of characteristic zero, every L∞ quasi-isomorphism F has an L∞ quasi-inverse G, which induces the inverse map on cohomology. So being L∞ quasi-isomorphic is a symmetric relation that needs no zigzags.

**How the definition helps.** By homotopy transfer, each L∞ algebra splits into a minimal model, with zero differential, and a contractible part (our own). A quasi-isomorphism of minimal models has an invertible linear component, so it is invertible as an L∞ morphism (our own). The quasi-inverse theorem assembles this into one L∞ morphism G whose linear component inverts F on cohomology.

**nLab:** [formal deformation quantization](https://ncatlab.org/nlab/show/formal+deformation+quantization). It says: “L₁ and L₂ are quasi-isomorphic if there exists M with quasi-isomorphisms L₁ ← M → L₂.”

**Paper or page:** [Lectures on Symplectic Geometry, Poisson Geometry, Deformation Quantization and Quantum Field Theory](https://arxiv.org/abs/2012.14662). It says: “If F is a quasi-isomorphism it admits a quasi-inverse, i.e. there is an L∞-morphism G: (g̃,Q̃) → (g,Q) which induces the inverse isomorphism in the corresponding cohomologies.”

**Sources:**

- [Maxim Kontsevich, Deformation quantization of Poisson manifolds, Letters in Mathematical Physics 66 (2003) 157–216](https://doi.org/10.1023/B:MATH.0000027508.00421.bf)

### Associated varieties turn C₂-cofiniteness into a single-point variety

**Remember:** Taking X<sub>V</sub> = Spec<sub>red</sub>(V/C₂(V)) makes finite-dimensionality of R<sub>V</sub> equivalent to X<sub>V</sub> being a single point.

*True by definition.* Rank \#13291. MSC 17B69 (Vertex operators; vertex operator algebras and related structures), 81T40. arXiv math.QA, math.RT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** For a vertex operator algebra V, C₂(V) is spanned by all products a(−2)b, and R<sub>V</sub> = V/C₂(V) is a commutative algebra under a·b = a(−1)b. The associated variety X<sub>V</sub> is the reduced spectrum of R<sub>V</sub>. V is C₂-cofinite when R<sub>V</sub> is finite-dimensional.

**Problem.** Let V be graded by nonnegative integers with V₀ = ℂ𝟏, and let R<sub>V</sub> be finitely generated. Then V is C₂-cofinite exactly when its associated variety is a single point.

**How the definition helps.** A finitely generated commutative algebra is finite-dimensional exactly when its spectrum is finite (our own). The grading passes to R<sub>V</sub> with only constants in degree zero. So ℂ<sup>×</sup> acts on X<sub>V</sub> by scaling, and every orbit except the origin is infinite (our own). Thus a finite X<sub>V</sub> is the origin alone, and R<sub>V</sub> is finitely generated whenever V is strongly generated by finitely many fields.

**Wikipedia:** [Zhu algebra](https://en.wikipedia.org/wiki/Zhu_algebra). It says: “Because the C₂-algebra R<sub>V</sub> is a commutative algebra it may be studied using the language of algebraic geometry.”

**Sources:**

- [Tomoyuki Arakawa, A remark on the C2-cofiniteness condition on vertex algebras, Mathematische Zeitschrift 270 (2012)](https://doi.org/10.1007/s00209-010-0812-4)

### Defining Rota–Baxter operators by graphs makes differentiation immediate

**Remember:** Calling B: H → G Rota–Baxter when its graph is a subgroup of G ⋉ H differentiates straight to a Lie subalgebra.

*True by definition.* Rank \#13126. MSC 17B38 (Yang-Baxter equations and Rota-Baxter operators). arXiv math.RA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let a Lie group G act smoothly by automorphisms on a Lie group H. A smooth map B: H → G is a relative Rota–Baxter operator if its graph {(B(h),h)} is a Lie subgroup of G ⋉ H. A linear map 𝔥 → 𝔤 of their Lie algebras is such an operator if its graph is a Lie subalgebra of 𝔤 ⋉ 𝔥 (our own).

**Problem.** The derivative at the identity of a relative Rota–Baxter operator on Lie groups is a relative Rota–Baxter operator on their Lie algebras.

**How the definition helps.** The tangent space at the identity of the graph of B is the graph of the derivative of B (our own). The tangent space of a Lie subgroup is a Lie subalgebra, so the derivative passes the graph test (our own). That these graph tests agree with the usual operator equations is the source’s theorem (our own).

**Paper or page:** [On the integration of relative Rota-Baxter Lie algebras](https://arxiv.org/abs/2410.23547). It says: “Then a smooth map ℬ: H → G is a relative Rota-Baxter operator if and only if the graph Gr(ℬ) = {(ℬ(h), h) \| h ∈ H} is a Lie subgroup”

**Sources:**

- [On the integration of relative Rota-Baxter Lie algebras](https://arxiv.org/abs/2410.23547)

### Zelmanov's theorem rules out infinite-dimensional simple exceptional Jordan algebras

**Remember:** Prime nondegenerate Jordan algebras are Hermitian, Clifford, or 27D Albert—never infinite exceptional.

*Rules out counterexamples.* Rank \#3197. MSC 17C10 (Structure theory for Jordan algebras), 17C20. arXiv math.RA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Jordan algebra is prime if no two nonzero ideals have zero product (or quadratic product U<sub>I</sub>(K) = 0), and nondegenerate if it has no nonzero absolute zero divisors z with Q(z) = 0.

**Problem.** Zelmanov's classification theorem (1979–1983) proves every prime nondegenerate (and in particular every simple) Jordan algebra of ANY dimension is either special (Hermitian or Clifford type) or a 27-dimensional Albert algebra.

**How the definition helps.** Replacing finite-dimensionality with nondegeneracy (McCrimmon's semiprimeness) strips away nilpotent pathologies while preserving inner ideals (our own). Zelmanov's extraordinary insight builds special identities (i-special ideals) separating Hermitian/Clifford algebras from Albert algebras via central localization (our own).

**Wikipedia:** [Jordan algebra](https://en.wikipedia.org/wiki/Jordan_algebra). It says: “In 1979, Efim Zelmanov classified infinite-dimensional simple (and prime non-degenerate) Jordan algebras. They are either of Hermitian or Clifford type. In particular, the only exceptional simple Jordan algebras are finite-dimensional Albert algebras, which have dimension 27.”

**Sources:**

- E. I. Zelmanov, On prime Jordan algebras II, Sib. Math. J. (1983)
- K. McCrimmon, A Taste of Jordan Algebras (2004)

### JB-algebra norm axioms extend Gelfand–Naimark theory to Jordan observables

**Remember:** Imposing ‖a²‖ = ‖a‖² ≤ ‖a² + b²‖ on a real Jordan Banach algebra yields a spectral theorem and Gelfand–Naimark splitting.

*True by definition.* Rank \#5033. MSC 17C65 (Jordan structures on Banach spaces and algebras), 46H70. arXiv math.OA, math.FA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A JB-algebra (Alfsen–Shultz–Størmer 1978) is a real Jordan Banach algebra obeying ‖a ∘ b‖ ≤ ‖a‖‖b‖, ‖a²‖ = ‖a‖², and ‖a²‖ ≤ ‖a² + b²‖; a JC-algebra is a norm-closed Jordan algebra of self-adjoint Hilbert-space operators.

**Problem.** Every singly generated closed subalgebra of a JB-algebra is isomorphic to C<sub>0</sub>(X) (spectral theorem), and every JB-algebra has a unique purely exceptional ideal (a continuous bundle of Albert algebras H<sub>3</sub>(𝕆)) with JC-algebra quotient.

**How the definition helps.** The single inequality ‖a²‖ ≤ ‖a² + b²‖ acts as the infinite-dimensional replacement for formal reality, forcing positive order and commuting Gelfand theory on every ℝ\[a\] (our own). The hard work is Alfsen–Shultz–Størmer's classification of pure states splitting off the exceptional H<sub>3</sub>(𝕆) representations (our own).

**Wikipedia:** [Jordan algebra](https://en.wikipedia.org/wiki/Jordan_algebra). It says: “The counterparts of C\*-algebras are JB algebras, which in finite dimensions are called Euclidean Jordan algebras. The norm on the real Jordan algebra must be complete and satisfy the axioms: ‖a∘b‖≤‖a‖⋅‖b‖, ‖a2‖=‖a‖2, ‖a2‖≤‖a2+b2‖.”

**Sources:**

- E. M. Alfsen, F. W. Shultz, and E. Størmer, A Gelfand–Neumark theorem for Jordan algebras, Adv. Math. (1978)

### Jordan Cayley transforms equate tube domains E + iC with spectral-norm unit balls

**Remember:** The Jordan Cayley transform C(z) = i(1+z)(1−z)⁻¹ maps the spectral unit ball onto the tube domain E + iC.

*True by definition.* Rank \#9875. MSC 17C36 (Associated manifolds of Jordan algebras), 32M15. arXiv math.CV, math.DG. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** In the complexification E\_ℂ = E + iE of a Euclidean Jordan algebra E with symmetric cone C, the tube domain is T = E + iC and the bounded symmetric domain is the open unit ball D = {a ∈ E\_ℂ : ‖a‖ &lt; 1} for the spectral norm.

**Problem.** The Jordan Cayley transform C(z) = i(1 + z)(1 − z)⁻¹ maps D biholomorphically onto T, realizing every noncompact tube-type Hermitian symmetric space with biholomorphic symmetries given by Jordan Möbius transformations.

**How the definition helps.** Inside the associative subalgebra generated by a single element z, Jordan inversion obeys the exact scalar Cayley-transform algebra mapping the unit disk to the upper half-plane (our own). Spectral decomposition extends positivity of Im C(z) to the whole cone C in one stroke, turning Cartan's Lie-theoretic classification into elementary Jordan arithmetic (our own).

**Wikipedia:** [Symmetric cone](https://en.wikipedia.org/wiki/Symmetric_cone). It says: “According to the "elementary approach" to bounded symmetric space of Koecher, Hermitian symmetric spaces of noncompact type can be realized in the complexification of a Euclidean Jordan algebra E as either the open unit ball for the spectral norm, a bounded domain, or as the open tube domain T = E + iC, where C is the open positive cone in E. The Möbius transformation defined by C(z)=i(1+z)/(1−z) is called the Cayley transform.”

**Sources:**

- M. Koecher, An Elementary Approach to Bounded Symmetric Domains (1969)

### The triple norm ‖{a, a\*, a}‖ = ‖a‖³ defines JB\*-algebras and symmetric domains

**Remember:** Imposing ‖{a, a\*, a}‖ = ‖a‖³ defines JB\*-algebras and (via triples) classifies Banach bounded symmetric domains.

*True by definition.* Rank \#12312. MSC 17C65 (Jordan structures on Banach spaces and algebras), 32M15, 46K70. arXiv math.OA, math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A JB\*-algebra (Jordan C\*-algebra, Kaplansky 1976) is a complex Jordan Banach algebra with involution a ↦ a\* obeying ‖a ∘ b‖ ≤ ‖a‖‖b‖, ‖a\*‖ = ‖a‖, and the triple C\*-identity ‖{a, a\*, a}‖ = ‖a‖³.

**Problem.** Wright's theorem identifies JB\*-algebras exactly as complexifications of JB-algebras, and extending the axiom to JB\*-triples gives Kaup's Riemann mapping theorem classifying every complex Banach bounded symmetric domain by its open unit ball.

**How the definition helps.** Replacing the associative C\*-axiom ‖a\*a‖ = ‖a‖² by the symmetric cubic norm ‖{a, a\*, a}‖ = ‖a‖³ avoids associative products altogether while keeping the exact spectral norm on Hermitian elements (our own). Kaup's proof constructs the triple product from holomorphic vector fields at the origin of any bounded symmetric domain (our own).

**Wikipedia:** [Jordan operator algebra](https://en.wikipedia.org/wiki/Jordan_operator_algebra). It says: “A JB\* algebra or Jordan C\* algebra is a complex Jordan algebra with an involution a ↦ a\* and a norm making it a Banach space and satisfying \|\|a ∘ b \|\| ≤ \|\|a\|\|⋅\|\|b\|\|, \|\|a\*\|\| = \|\|a\|\|, \|\|{a,a\*,a}\|\| = \|\|a\|\|3 where the Jordan triple product is defined by {a,b,c} = (a ∘ b) ∘ c + (c ∘ b) ∘ a − (a ∘ c) ∘ b. Wright (1977) proved that conversely the complexification of every JB algebra is a JB\* algebra.”

**Sources:**

- J. D. M. Wright, Jordan C\*-algebras, Michigan Math. J. (1977)
- W. Kaup, A Riemann mapping theorem for bounded symmetric domains in complex Banach spaces, Math. Z. (1983)

### Absolute zero divisors define McCrimmon's radical for semiprime Jordan theory

**Remember:** Calling z an absolute zero divisor when Q(z) = 0 defines the McCrimmon radical, whose quotient is nondegenerate.

*Rules out counterexamples.* Rank \#13287. MSC 17C17 (Radicals in Jordan algebras), 17C10. arXiv math.RA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** In a quadratic Jordan algebra J, an element z is an absolute zero divisor if Q(z) = 0; J is nondegenerate if it has no nonzero absolute zero divisors. The McCrimmon radical Rad(J) is the smallest ideal with nondegenerate quotient.

**Problem.** Nondegeneracy plays the exact role of semiprimeness for Jordan algebras: the McCrimmon radical is a Kurosh–Amitsur nil radical that vanishes precisely when J is a subdirect product of prime nondegenerate Jordan algebras.

**How the definition helps.** Because the binary condition z² = 0 is too weak in Jordan algebras (matrix units e<sub>12</sub> square to zero in simple H<sub>2</sub>(ℝ) without being radical), replacing it by the quadratic sandwich Q(z) = 0 (which means zJz = 0 in special algebras) catches exact semiprime degeneracy (our own). Transfinite closure of ideals generated by absolute zero divisors constructs the radical (our own).

**Wikipedia:** [Quadratic Jordan algebra](https://en.wikipedia.org/wiki/Quadratic_Jordan_algebra). It says: “A quadratic Jordan algebra consists of a vector space A over a field K with a distinguished element 1 and a quadratic map of A into the K-endomorphisms of A, a ↦ Q(a), satisfying the conditions: Q(1) = id; Q(Q(a)b) = Q(a)Q(b)Q(a). Define B to be a quadratic ideal or an inner ideal if the image of Q(b) is contained in B for all b in B.”

**Sources:**

- K. McCrimmon, The radical of a Jordan algebra, Proc. Natl. Acad. Sci. USA (1969)

### Galois cohomology H¹(F, F<sub>4</sub>) classifies all Albert algebras over any field

**Remember:** Uniqueness of the split Albert algebra over F̄ makes Galois descent classify all Albert algebras over F by H¹(F, F<sub>4</sub>).

*Makes the theorem clean to state or prove.* Rank \#7318. MSC 17C40 (Exceptional Jordan structures), 20G10. arXiv math.RA, math.NT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** An Albert algebra over an arbitrary field F is a 27-dimensional exceptional central simple Jordan algebra whose scalar extension to an algebraic closure F̄ is isomorphic to the unique split Albert algebra H<sub>3</sub>(𝕆<sub>s</sub>).

**Problem.** Isomorphism classes of Albert algebras over F are in canonical bijection with the nonabelian Galois cohomology set H¹(F, F<sub>4</sub>), where F<sub>4</sub> = Aut(H<sub>3</sub>(𝕆<sub>s</sub>)), and over ℝ this yields exactly three isomorphism classes.

**How the definition helps.** Because every Albert algebra becomes isomorphic to the single split model over F̄, Galois descent matches twisted forms bijectively with 1-cocycles valued in its automorphism group G = F<sub>4</sub> (our own). Computing cohomological invariants (mod 2 and mod 3) in H¹(F, F<sub>4</sub>) then distinguishes division Albert algebras from reduced ones (our own).

**Wikipedia:** [Albert algebra](https://en.wikipedia.org/wiki/Albert_algebra). It says: “Over any algebraically closed field, there is just one Albert algebra, and its automorphism group G is the simple split group of type F4. Because of this, for a general field F, the Albert algebras are classified by the Galois cohomology group H1(F,G).”

**Sources:**

- S. Garibaldi, A. Merkurjev, and J.-P. Serre, Cohomological Invariants in Galois Cohomology (2003)

### Jordan superalgebras reduce their simple classification to Lie superalgebras via KKT

**Remember:** Supercommuting graded Jordan algebras feed into KKT to classify all finite-dimensional simple Jordan superalgebras (Kac).

*True by definition.* Rank \#7564. MSC 17C70 (Super structures), 17B70. arXiv math.RA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A Jordan superalgebra is a ℤ<sub>2</sub>-graded supercommutative algebra J = J<sub>0</sub> ⊕ J<sub>1</sub> obeying the super-Jordan identity; any associative superalgebra yields a special Jordan superalgebra under {x, y} = xy + (−1)<sup>\|x\|\|y\|</sup> yx.

**Problem.** Victor Kac (1977) classified all finite-dimensional simple complex Jordan superalgebras—including classical matrix/spin series plus exceptional Kac K<sub>10</sub> and Kaplansky K<sub>3</sub>—by applying the Kantor–Koecher–Tits construction to reduce them to 3-graded simple Lie superalgebras.

**How the definition helps.** Super-grading the Jordan identity ensures that J<sub>0</sub> is an ordinary Jordan algebra and that KKT builds a 3-graded Lie superalgebra 𝔤 = 𝔤<sub>−1</sub> ⊕ 𝔤<sub>0</sub> ⊕ 𝔤<sub>1</sub> from J (our own). Simple Jordan superalgebras then correspond directly to 3-gradings on Kac's already-classified list of simple Lie superalgebras (our own).

**Wikipedia:** [Jordan algebra](https://en.wikipedia.org/wiki/Jordan_algebra). It says: “Jordan superalgebras were introduced by Kac, Kantor and Kaplansky; these are ℤ/2-graded algebras J0⊕J1 where J0 is a Jordan algebra and J1 has a "Lie-like" product with values in J0. Any ℤ/2-graded associative algebra A0⊕A1 becomes a Jordan superalgebra with respect to the graded Jordan brace {xi,yj}=xiyj+(−1)ijyjxi.”

**Sources:**

- V. G. Kac, Classification of simple ℤ-graded Lie superalgebras and simple Jordan superalgebras, Comm. Algebra (1977)

### Having a Banach predual makes JBW-algebras the Jordan analogue of von Neumann rings

**Remember:** Demanding a predual on a JB-algebra gives JBW-algebras, whose factors are all JW-factors except H<sub>3</sub>(𝕆) and spin factors.

*True by definition.* Rank \#13407. MSC 17C65 (Jordan structures on Banach spaces and algebras), 46L10. arXiv math.OA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A JBW-algebra is a JB-algebra that is the Banach-space dual of a predual space (equivalently, every norm-bounded increasing net has a least upper bound and normal positive functionals separate points).

**Problem.** Every JBW-factor (trivial center) is isomorphic either to the 27-dimensional Albert algebra H<sub>3</sub>(𝕆), a spin factor (Type I<sub>2</sub>), or a weakly closed JW-factor coming from the self-adjoint part of a von Neumann factor or its fixed points under a period-2 \*-anti-automorphism.

**How the definition helps.** Having a predual supplies weak\*-compactness and abundant projections (just as Sakai's theorem characterizes von Neumann algebras), enabling projection comparison and Type I/II/III decomposition (our own). The hard work is showing that every Type I<sub>≥4</sub>, II, and III JBW-factor embeds reversibly into a von Neumann algebra (our own).

**Wikipedia:** [Jordan operator algebra](https://en.wikipedia.org/wiki/Jordan_operator_algebra). It says: “A JBW algebra is a JB algebra that, as a real Banach space, is the dual of a Banach space called its predual. The JBW algebras with trivial center, so-called JBW factors, are classified in terms of von Neumann factors: apart from the exceptional 27 dimensional Albert algebra and the spin factors, all other JBW factors are isomorphic either to the self-adjoint part of a von Neumann factor or to its fixed point algebra under a period two \*-anti-automorphism.”

**Sources:**

- H. Hanche-Olsen and E. Størmer, Jordan Operator Algebras (1984)

### Structurable involutive algebras generalize Jordan algebras and reach E<sub>8</sub> via KKT

**Remember:** Involutive algebras obeying Allison's triple law generalize Jordan algebras to build 5-graded Lie algebras.

*True by definition.* Rank \#12562. MSC 17C50 (Jordan structures associated with other structures), 17B25. arXiv math.RA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A structurable algebra is a unital nonassociative algebra A with an involution x ↦ x̄ whose triple operators V<sub>x,y</sub>z = (xȳ)z + (zȳ)x − (zx̄)y satisfy \[V<sub>x,y</sub>, V<sub>z,w</sub>\] = V\_{V<sub>x,y</sub>z, w} − V\_{z, V<sub>y,x</sub>w}.

**Problem.** Structurable algebras encompass all Jordan algebras (trivial involution), alternative algebras with involution, and Brown's 56-dimensional Freudenthal algebra, and Allison's generalized KKT construction produces a 5-graded Lie algebra that is central simple if and only if A is.

**How the definition helps.** The defining commutator identity for V<sub>x,y</sub> is calibrated precisely to make the 5-graded KKT Lie algebra satisfy the Jacobi identity (our own). Unlike 3-graded Jordan KKT (which reaches E<sub>7</sub>), the extra skew-elements of the involution provide grades ±2, constructing all isotropic simple Lie algebras including E<sub>8</sub> (our own).

**Wikipedia:** [Structurable algebra](https://en.wikipedia.org/wiki/Structurable_algebra). It says: “Assume A is a unital non-associative algebra over a field, and x↦x¯ is an involution. If we define Vx,yz:=(xy¯)z+(zy¯)x−(zx¯)y, and \[x,y\]=xy−yx, then we say A is a structurable algebra if: \[Vx,y,Vz,w\]=VVx,yz,w−Vz,Vy,xw. Moreover, Allison proved over fields of characteristic zero that a structurable algebra is central simple if and only if the corresponding Lie algebra is central simple.”

**Sources:**

- B. N. Allison, A class of nonassociative algebras with involution containing the class of Jordan algebras, Math. Ann. (1978)

### The Kantor–Koecher–Tits construction embeds Jordan algebras in 3-graded Lie algebras

**Remember:** Placing a Jordan algebra J into the 3-graded Lie algebra J ⊕ str(J) ⊕ J turns Jordan structure into Lie theory.

*Makes the theorem clean to state or prove.* Rank \#12276. MSC 17C50 (Jordan structures associated with other structures), 17B60. arXiv math.RA, math.RT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Given a Jordan algebra J, the Kantor–Koecher–Tits (TKK) construction equips the 3-graded vector space 𝔎(J) = J₋₁ ⊕ str(J) ⊕ J₊₁ (two copies of J plus its structure Lie algebra of multiplications and inner derivations) with a Lie bracket.

**Problem.** 𝔎(J) is a 3-graded Lie algebra that is simple whenever J is simple; applied to the 27-dimensional Albert algebra it constructs the 133-dimensional exceptional Lie algebra E₇.

**How the definition helps.** The Jordan identity translates directly into the Jacobi identity for brackets between J₋₁, str(J), and J₊₁ (our own). This functor lifts Jordan classification (and Kac's classification of simple Jordan superalgebras) directly into the theory of 3-graded Lie (super)algebras (our own).

**Wikipedia:** [Kantor–Koecher–Tits construction](https://en.wikipedia.org/wiki/Kantor%E2%80%93Koecher%E2%80%93Tits_construction). It says: “If J is a Jordan algebra, the Kantor–Koecher–Tits construction puts a Lie algebra structure on J + J + Inner(J), the sum of 2 copies of J and the Lie algebra of inner derivations of J. When applied to a 27-dimensional exceptional Jordan algebra it gives a Lie algebra of type E₇ of dimension 133.”

**Sources:**

- Jacques Tits, Une classe d'algèbres de Lie en relation avec les algèbres de Jordan, Indag. Math. 24 (1962)
- Max Koecher, Imbedding of Jordan algebras into Lie algebras I, Amer. J. Math. 89 (1967)

### Period-two reflections Q(1 − 2p) make projections comparable in Jordan factors

**Remember:** Generating inner automorphisms by symmetries Q(1 − 2p) makes any two projections in a JBW factor comparable.

*True by definition.* Rank \#13520. MSC 17C27 (Idempotents, Peirce decompositions), 17C65. arXiv math.OA, math.RA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a projection (idempotent) p in a Jordan operator algebra M, the reflection s = 1 − 2p satisfies s² = 1 and defines a period-2 automorphism Q(1 − 2p) of M. Inner automorphisms are generated by these symmetries.

**Problem.** In any JBW factor M, two projections are exchangeable when inner-conjugate, and for any two projections one is always equivalent via inner automorphisms to a subprojection of the other (comparison theorem).

**How the definition helps.** Because (1 − 2p)² = 1, the fundamental identity Q(Q(s)a) = Q(s)Q(a)Q(s) immediately makes Q(1 − 2p) an involutive Jordan automorphism acting as +1 on M<sub>1</sub>(p) ⊕ M<sub>0</sub>(p) and −1 on M<sub>1/2</sub>(p) (our own). Replacing unitary conjugation in von Neumann algebras by symmetries Q(1 − 2p) carries the Murray–von Neumann type I/II/III classification over to JBW factors (our own).

**Wikipedia:** [Jordan operator algebra](https://en.wikipedia.org/wiki/Jordan_operator_algebra). It says: “Let M be a JBW factor. The inner automorphisms of M are those generated by the period two automorphisms Q(1 – 2p) where p is a projection. Two projections are equivalent if there is an inner automorphism carrying one onto the other. Given two projections in a factor, one of them is always equivalent to a sub-projection of the other.”

**Sources:**

- H. Hanche-Olsen and E. Størmer, Jordan Operator Algebras (1984)

### The Kantor double turns any Poisson algebra into a Jordan superalgebra

**Remember:** Doubling a Poisson algebra into even and odd copies using its product and bracket builds a Jordan superalgebra.

*True by definition.* Rank \#13204. MSC 17C50 (Jordan structures associated with other structures), 17C70, 17B63. arXiv math.RA, math.QA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Given a Poisson algebra P with commutative product · and Poisson bracket {⋅, ⋅}, its Kantor double is the Jordan superalgebra J(P) = P ⊕ P̄ (even copy P, odd copy P̄) where even×even and even×odd use · while odd×odd uses {⋅, ⋅}.

**Problem.** The Kantor double of every Poisson algebra is a Jordan superalgebra, and applying it to a simple Poisson algebra yields an infinite-dimensional simple Jordan superalgebra (and in finite dimensions constructs exceptional super-families).

**How the definition helps.** The Poisson Leibniz rule and Jacobi identity translate directly into the graded Jordan identity on P ⊕ P̄ (our own). Doubling thus converts symplectic and Poisson geometry into Jordan superalgebra theory, providing one of the major classes in Kac–Martinez–Zelmanov's classification (our own).

**Wikipedia:** [Kantor double](https://en.wikipedia.org/wiki/Kantor_double). It says: “In mathematics, the Kantor double is a Jordan superalgebra structure on the sum of two copies of a Poisson algebra. It is named after Isaiah Kantor, who introduced it in 1990.”

**Sources:**

- I. L. Kantor, Jordan and Lie superalgebras determined by a Poisson algebra, Algebra and Analysis (1990)

### Quadratic Jordan operators preserve invertibility across all characteristics

**Remember:** Axiomatizing U(U(x)y) = U(x)U(y)U(x) works in char 2 and makes U(x)y invertible whenever U(x) and U(y) are.

*True by definition.* Rank \#13530. MSC 17C05 (Identities and free Jordan structures). arXiv math.RA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A unital quadratic Jordan algebra is a module with a linear operator U(x) for each element x, quadratic in x, with U(1) the identity. Its axioms include the fundamental identity U(U(x)y) = U(x)U(y)U(x). An element x is invertible when U(x) is an invertible linear map.

**Problem.** In a unital quadratic Jordan algebra, U(x)y is invertible whenever x and y are invertible.

**How the definition helps.** The fundamental identity writes U(U(x)y) as a product of three invertible operators, so U(x)y is invertible (our own). With the bilinear Jordan product and two invertible, this identity needs a long proof; here it is an axiom.

**nLab:** [quadratic Jordan algebra](https://ncatlab.org/nlab/show/quadratic+Jordan+algebra). It says: “the fundamental identity holds: U(U(v) w) = U(v) U(w) U(v) for all v,w ∈ V,”

**Sources:**

- [Kevin McCrimmon. A Taste of Jordan Algebras (2004).](https://doi.org/10.1007/B97489)

### Jordan pairs extend Jordan structure theory to rectangular matrices

**Remember:** Pairing opposite spaces via {abc} = abc + cba accommodates m×n and n×m matrices where binary squaring fails.

*Makes the theorem clean to state or prove.* Rank \#13307. MSC 17C50 (Jordan structures associated with other structures). arXiv math.RA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A Jordan pair is two vector spaces, each with a trilinear product {abc}. In each product, a, c and the output lie in one space, and the middle input b lies in the other. Each product is symmetric in a and c, and the operators D(a,b)c = {abc} satisfy \[D(a,b),D(x,y)\] = D({abx},y) − D(x,{bay}).

**Problem.** Over a field of characteristic zero, the spaces of m-by-n and n-by-m matrices form a Jordan pair with triple products abc + cba.

**How the definition helps.** With b of the opposite shape, abc + cba has the shape of a and c, as a Jordan pair needs. Our own check puts the m-by-n and n-by-m matrices in opposite off-diagonal blocks of square matrices, where the double bracket is abc + cba. The theorem that transfers the Lie bracket identities to Jordan pairs then gives the axioms.

**nLab:** [Jordan pair](https://ncatlab.org/nlab/show/Jordan+pair). It says: “it makes sense when a and c are m × n matrices and b is an n × m matrix, or vice versa.”

**Sources:**

- [Ottmar Loos. Jordan Pairs (1975).](https://doi.org/10.1007/BFb0080843)

### Affine vector fields carry a pre-Lie product dual to the Connes–Kreimer algebra

**Remember:** Affine vector fields u ◃ v = vʲ ∂<sub>j</sub> uⁱ ∂<sub>i</sub> form a pre-Lie algebra dual to the Connes–Kreimer Hopf algebra.

*True by definition.* Rank \#11196. MSC 17D25 (Lie-admissible algebras), 16T05, 65L06. arXiv math.RA, math.NA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** On an open subset of ℝⁿ (or a manifold with a flat torsion-free affine connection ∇), the product u ◃ v = ∇<sub>v</sub> u = vʲ (∂uⁱ/∂xʲ) ∂<sub>i</sub> defines a pre-Lie algebra on vector fields whose universal map from rooted trees evaluates Butcher's elementary differentials.

**Problem.** Connes and Kreimer (1999) identified the Butcher group of Runge–Kutta numerical integrators as the character group of the Hopf algebra of rooted trees, whose graded dual is the universal enveloping algebra of the pre-Lie Lie algebra of rooted trees.

**How the definition helps.** Symmetry of mixed partial derivatives ∂²uⁱ/(∂xʲ∂xᵏ) = ∂²uⁱ/(∂xᵏ∂xʲ) makes the associator of u ◃ v symmetric in v and w in one line (our own). By freeness of rooted trees, elementary differentials of ODE flows become a pre-Lie morphism, linking numerical B-series directly to Hopf-algebraic renormalization (our own).

**Wikipedia:** [Butcher group](https://en.wikipedia.org/wiki/Butcher_group). It says: “Connes &amp; Kreimer (1999) pointed out that the Butcher group is the group of characters of the Hopf algebra of rooted trees that had arisen independently in their own work on renormalization in quantum field theory. This Hopf algebra, often called the Connes–Kreimer algebra, is essentially equivalent to the Butcher group, since its dual can be identified with the universal enveloping algebra of the Lie algebra of the Butcher group.”

**Sources:**

- A. Connes and D. Kreimer, Hopf algebras, renormalization and noncommutative geometry, Comm. Math. Phys. (1998)

### Hom-associative twisting α(x)(yz) = (xy)α(z) lifts commutators into Hom-Lie algebras

**Remember:** Twisting associativity to α(x)(yz) = (xy)α(z) makes commutators Hom-Lie algebras, recovering classical ones as q → 1.

*True by definition. Confidence: medium.* Rank \#13266. MSC 17D30 ((non-Lie) Hom algebras and topics), 17B61. arXiv math.RA, math.QA. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** A Hom-associative algebra (Makhlouf–Silvestrov) is a space A with bilinear product and linear twisting map α satisfying α(x)(yz) = (xy)α(z); Yau twisting constructs one from any associative algebra and endomorphism α by setting x ∗\_α y = α(xy). Analogous α-twists define Hom-alternative and Hom-Jordan algebras as q-analogs returning to classical algebras when α = id.

**Problem.** The commutator \[x, y\] = xy − yx of any Hom-associative algebra automatically forms a Hom-Lie algebra, and Yau's twisting principle functorially lifts associative, alternative, and Jordan identities into Hom-algebras.

**How the definition helps.** Expanding \[α(x), \[y, z\]\] + cyclic cancels all twelve terms directly via α(x)(yz) = (xy)α(z), mirroring the classical associative-to-Lie proof (our own). Likewise, Yau's twisted product x ∗\_α y = α(xy) pulls α out of every product so classical identities transfer mechanically into Hom-varieties (our own).

**Wikipedia:** [Quantum calculus](https://en.wikipedia.org/wiki/Quantum_calculus). It says: “The goal of both types is to find "analogs" of mathematical objects, where, after taking a certain limit, the original object is returned. In q-calculus, the limit as q tends to 1 is taken of the q-analog.”

**Sources:**

- A. Makhlouf and S. D. Silvestrov, Hom-algebra structures, J. Gen. Lie Theory Appl. (2008)
- D. Yau, Hom-algebras and homology, J. Lie Theory (2009)
