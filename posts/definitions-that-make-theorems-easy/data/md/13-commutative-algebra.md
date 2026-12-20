### Ideal absorption makes multiplication well-defined on quotient rings

**Remember:** An ideal absorbs products by all ring scalars, making coset multiplication independent of choices.

*Rules out counterexamples.* Rank \#453. MSC 13A15 (Ideals and multiplicative ideal theory in commutative rings). arXiv math.AC. Level 1: early undergraduate. Mechanism: Close Under Key Operations.

**Definition.** An ideal I of a commutative ring R is an additive subgroup that absorbs multiplication. This means that rx lies in I for every x in I and r in R.

**Problem.** In a commutative ring, the ideals are exactly the kernels of ring maps. In particular, the quotient map by an ideal has that ideal as its kernel.

**How the definition helps.** By absorption, changing a factor by an element of I changes the product only by an element of I (our own). So multiplication of classes modulo I is well defined, and the quotient is a ring whose map has kernel exactly I (our own). Conversely, a ring map sends every multiple of a kernel element to zero (our own). For the subgroup ℤ of ℚ, 0 and 1 share a class, but their products with ½ do not (our own).

**Paper or page:** [Kernel of Ring Homomorphism is Ideal](https://proofwiki.org/wiki/Kernel_of_Ring_Homomorphism_is_Ideal), [Quotient Ring is Ring](https://proofwiki.org/wiki/Quotient_Ring_is_Ring). It says: “The kernel of φ is an ideal of R₁.”

**Sources:** none listed.

### The quotient universal property collapses successive ring quotients

**Remember:** Maps out of R/I match maps out of R killing I, making isomorphism theorems instant.

*True by definition.* Rank \#535. MSC 13A15 (Ideals and multiplicative ideal theory in commutative rings). arXiv math.AC, math.RA. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** The quotient R/I comes with a map from R that sends I to zero. Every ring map from R that sends I to zero factors through it in exactly one way.

**Problem.** Let J and K be ideals of R with J contained in K. Then first quotienting by J and then by the image of K gives a ring isomorphic to R/K.

**How the definition helps.** Maps out of (R/J)/(K/J) and maps out of R/K both correspond to ring maps from R that send K to zero (our own). Two objects with the same mapping property are isomorphic, by uniqueness of the factorizations (our own).

**Paper or page:** [Third Isomorphism Theorem/Rings](https://proofwiki.org/wiki/Third_Isomorphism_Theorem/Rings). It says: “(2): (R / J) / (K / J) ≅ R / K”

**Sources:** none listed.

### Prime characteristic makes the Frobenius map a ring homomorphism

**Remember:** When p·1 = 0 for prime p, binomial middle terms vanish, making x ↦ xᵖ additive and multiplicative.

*Rules out counterexamples.* Rank \#1792. MSC 13A35 (Characteristic p methods (Frobenius endomorphism) and reduction to characteristic p; tight closure). arXiv math.AC. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A ring has characteristic p when p copies of 1 add to zero and no fewer do, so p times any element is zero. The Frobenius map raises each element to the power p.

**Problem.** Raising to the power p is a ring homomorphism in every commutative ring of prime characteristic p.

**How the definition helps.** In the binomial expansion of (x + y)ᵖ, the middle coefficients are divisible by the prime p, so they vanish and (x + y)ᵖ = xᵖ + yᵖ. Commutativity gives (xy)ᵖ = xᵖyᵖ. Modulo 4, (1 + 1)⁴ = 0 but 1⁴ + 1⁴ = 2 (our own).

**Wikipedia:** [Frobenius endomorphism](https://en.wikipedia.org/wiki/Frobenius_endomorphism). It says: “This shows that F is a ring homomorphism.”

**Sources:** none listed.

### Cancellation in a domain makes every prime element irreducible

**Remember:** Dividing a product gives a factor; cancelling it in a domain forces the cofactor to be a unit.

*Rules out counterexamples.* Rank \#2278. MSC 13A05 (Divisibility and factorizations in commutative rings). arXiv math.AC. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Work in an integral domain, a nonzero commutative ring with 1 where nonzero factors can be cancelled from products. A nonzero nonunit p is prime if p dividing ab forces p to divide a or b. It is irreducible if every factorization p = ab has a unit factor.

**Problem.** In an integral domain, every prime element is irreducible.

**How the definition helps.** If p = ab, primality gives, say, a = pc, so p = pcb (our own). Cancelling p gives cb = 1, so b is a unit (our own). Modulo 6, the prime 2 equals 2·4 with neither factor a unit, because cancellation fails (our own).

**Wikipedia:** [Prime element](https://en.wikipedia.org/wiki/Prime_element). It says: “In an integral domain, every prime is irreducible”

**Paper or page:** [Prime Element of Integral Domain is Irreducible](https://proofwiki.org/wiki/Prime_Element_of_Integral_Domain_is_Irreducible). It says: “Then p is an irreducible element of ⟨D, +, ∘⟩.”

**Sources:** none listed.

### Fraction fields embed every integral domain canonically in a field

**Remember:** No zero divisors makes ad = bc transitive on pairs a/b (b ≠ 0), embedding the domain into a field.

*Rules out counterexamples.* Rank \#2256. MSC 13B30 (Rings of fractions and localization for commutative rings). arXiv math.AC. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An integral domain is a nonzero commutative ring with 1 in which a product of nonzero elements is never zero. Its fractions are a/b with b ≠ 0, where a/b = c/d when ad = bc.

**Problem.** A nonzero commutative ring with 1 embeds in a field exactly when it is an integral domain.

**How the definition helps.** The domain condition keeps products of denominators nonzero and makes this equality transitive, so the usual fraction rules give a field containing each a as a/1 (our own). Conversely, a field has no zero divisors, so no subring has them (our own). Thus 2 and 3 modulo 6, with product 0, block any embedding (our own).

**Wikipedia:** [Field of fractions](https://en.wikipedia.org/wiki/Field_of_fractions). It says: “the smallest field in which it can be embedded”

**Sources:** none listed.

### Integral domains bound polynomial root counts by degree

**Remember:** With no zero divisors, factoring out (x − r) for each root caps roots of f at deg(f).

*Rules out counterexamples.* Rank \#3519. MSC 13B25 (Polynomials over commutative rings). arXiv math.AC. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An integral domain is a nonzero commutative ring with 1 in which a product is zero only when a factor is zero.

**Problem.** A nonzero polynomial of degree n over an integral domain has at most n distinct roots.

**How the definition helps.** At a root a, write f = (X − a)g; any other root b gives (b − a)g(b) = 0, so g(b) = 0 (our own). Induction on degree then gives the bound (our own). Modulo 8, where 2·4 = 0, all four odd residues solve X² − 1 = 0 (our own).

**Wikipedia:** [Frobenius endomorphism](https://en.wikipedia.org/wiki/Frobenius_endomorphism). It says: “if R is not a domain, then Xᵖ − X may have more than p roots”

**Paper or page:** [Polynomial Factor Theorem](https://proofwiki.org/wiki/Polynomial_Factor_Theorem). It says: “ξ ∈ K: P(ξ) = 0 ⇔ P(x) = (x − ξ) Q(x)”

**Sources:** none listed.

### Monic divisors make polynomial long division work over any ring

**Remember:** A leading coefficient of 1 needs no division in the base ring, so Euclid's division algorithm still terminates.

*Rules out counterexamples.* Rank \#4230. MSC 13B25 (Polynomials over commutative rings). arXiv math.AC. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A polynomial is monic if its leading coefficient is 1.

**Problem.** Over a nonzero commutative ring with 1, division by a monic polynomial gives a unique quotient and a remainder of lower degree or zero.

**How the definition helps.** Subtracting a monomial multiple of a monic divisor cancels any leading term without dividing coefficients (our own). Each step lowers the degree, until the remainder is zero or of lower degree than the divisor (our own). Two answers would make the divisor times a nonzero quotient difference equal a remainder difference of lower degree, which is impossible (our own). Dividing x by 2x in ℤ\[x\] would need the coefficient 1/2 (our own).

**nLab:** [monic polynomial](https://ncatlab.org/nlab/show/monic+polynomial). It says: “whose highest order coefficient is 1.”

**Sources:** none listed.

### Giving zero degree −∞ makes polynomial degree rules exception-free

**Remember:** Setting deg(0) = −∞ makes deg(fg) = deg(f) + deg(g) and deg(f+g) ≤ max hold without special cases.

*Makes the theorem clean to state or prove.* Rank \#3156. MSC 13B25 (Polynomials over commutative rings). arXiv math.AC. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Give the zero polynomial degree −∞, below every integer, with −∞ + a = −∞ for every a, including a = −∞. Nonzero polynomials keep their usual degree, the largest exponent with a nonzero coefficient.

**Problem.** Over an integral domain, all polynomials f and g satisfy deg(fg) = deg f + deg g. They also satisfy deg(f + g) ≤ max(deg f, deg g).

**How the definition helps.** If f or g is zero, both sides of the product formula are −∞ (our own). Otherwise the leading coefficients have nonzero product in a domain, and a sum creates no higher term, with −∞ covering a sum that cancels completely (our own).

**Wikipedia:** [Degree of a polynomial](https://en.wikipedia.org/wiki/Degree_of_a_polynomial). It says: “The 0 polynomial is declared to have degree −∞ so that exceptions are not needed for various reasonable results.”

**Sources:**

- [S. Axler, Linear Algebra Done Right, Springer (1997), p. 64](https://doi.org/10.1007/b97662)

### Formal polynomial rings give evaluation maps by universal property

**Remember:** A polynomial ring R\[x\] is the free commutative R-algebra on x, turning values into ring maps.

*True by definition. Confidence: medium.* Rank \#994. MSC 13F20 (Polynomial rings and ideals; rings of integer-valued polynomials). arXiv math.AC. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** A formal polynomial over a commutative ring R in variables Xⱼ is a finite sum of coefficients in R times monomials in the Xⱼ. Two such sums are equal only when all their coefficients agree, and monomials multiply by adding exponents. Polynomials add termwise, and multiplication distributes over sums.

**Problem.** Let R and S be commutative rings with 1, let ψ be a ring map from R to S, and choose elements sⱼ of S. There is a unique ring homomorphism from the ring of formal polynomials over R to S that extends ψ and sends each Xⱼ to sⱼ.

**How the definition helps.** A ring map extending ψ with Xⱼ ↦ sⱼ must send rX₁<sup>a₁⋯</sup> to ψ(r)s₁<sup>a₁⋯</sup>, so it is unique (our own). Because a formal polynomial determines its coefficients and S is commutative, this rule is well defined and respects sums and products (our own).

**Paper or page:** [Universal Property of Polynomial Ring/Free Monoid on Set](https://proofwiki.org/wiki/Universal_Property_of_Polynomial_Ring/Free_Monoid_on_Set). It says: “Then there exists a unique evaluation homomorphism φ: R\[{Xⱼ: j ∈ J}\] → S at (sⱼ) extending ψ.”

**Sources:**

- [ProofWiki, Universal Property of Polynomial Ring/Free Monoid on Set](https://proofwiki.org/wiki/Universal_Property_of_Polynomial_Ring/Free_Monoid_on_Set)

### Excluding 0 = 1 makes integral domains match prime ideals

**Remember:** An integral domain has 1 ≠ 0 and no nonzero zero divisors, so R/P is a domain iff P is prime.

*Rules out counterexamples.* Rank \#30. MSC 13G05 (Integral domains), 13A15. arXiv math.AC. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An integral domain is a nonzero commutative ring with identity in which products of nonzero elements are nonzero. A prime ideal P is proper and satisfies ab ∈ P only if a ∈ P or b ∈ P, for all ring elements a,b.

**Problem.** For an ideal P of a commutative ring R with identity, R/P is an integral domain exactly when P is prime. For each positive integer n, ℤ/nℤ is an integral domain exactly when n is prime.

**How the definition helps.** A product vanishes in R/P exactly when ab ∈ P, so primality is the no-zero-divisor rule in R/P, and properness makes R/P nonzero (our own). For ℤ/nℤ, Euclid’s lemma makes (n) prime exactly when n is prime, and ℤ/1ℤ is excluded as the zero ring (our own).

**Wikipedia:** [Zero ring](https://en.wikipedia.org/wiki/Zero_ring), [Prime ideal](https://en.wikipedia.org/wiki/Prime_ideal). It says: “Second, this way, for a positive integer n, the ring Z/nZ is a domain if and only if n is prime, but 1 is not prime.”

**Sources:** none listed.

### Inverting nonzero elements universally embeds any domain in its fraction field

**Remember:** Quotienting R × (R \\ {0}) by ad = bc embeds any domain in its smallest field; no zero divisors ensures transitivity.

*True by definition.* Rank \#412. MSC 13G05 (Integral domains), 13B30. arXiv math.AC. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** For an integral domain R, the field of fractions Frac(R) consists of equivalence classes a/b of pairs (a, b) with b ≠ 0 under the relation (a, b) \~ (c, d) iff ad = bc, with componentwise fraction addition and multiplication.

**Problem.** Every integral domain R embeds injectively into a field Frac(R), and every injective ring homomorphism from R into a field F extends uniquely to Frac(R) → F.

**How the definition helps.** Because R has no zero divisors, cancellation makes (a, b) \~ (c, d) transitive and ensures b ≠ 0, d ≠ 0 implies bd ≠ 0 (our own). Sending a/b to φ(a)φ(b)⁻¹ is then forced and well-defined, proving the universal property immediately (our own).

**Wikipedia:** [Field of fractions](https://en.wikipedia.org/wiki/Field_of_fractions). It says: “In abstract algebra, the field of fractions of an integral domain is the smallest field in which it can be embedded. The construction of the field of fractions is modeled on the relationship between the integral domain of integers and the field of rational numbers. Intuitively, it consists of ratios between integral domain elements.”

**Sources:**

- Dummit &amp; Foote, Abstract Algebra (2004)

### Cancellation makes every finite integral domain a field

**Remember:** In an integral domain, multiplying by a ≠ 0 is injective, hence bijective on any finite set.

*True by definition.* Rank \#5303. MSC 13G05 (Integral domains). arXiv math.AC. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An integral domain is a nonzero commutative ring with 1 in which multiplication by a nonzero element is injective: ab = ac forces b = c. Equivalently, nonzero elements have nonzero products.

**Problem.** Every finite integral domain is a field.

**How the definition helps.** On a finite set an injective map is also surjective, so multiplication by a nonzero a reaches 1 (our own). The element sent to 1 is the inverse of a (our own).

**Paper or page:** [Finite Ring with No Proper Zero Divisors is Field](https://proofwiki.org/wiki/Finite_Ring_with_No_Proper_Zero_Divisors_is_Field). It says: “Then R is a field.”

**Sources:** none listed.

### No zero divisors force a domain's characteristic to be zero or prime

**Remember:** With ab = 0 forcing a = 0 or b = 0, composite n·1 = 0 splits into zero divisors, so characteristic is 0 or prime.

*Rules out counterexamples.* Rank \#5649. MSC 13G05 (Integral domains). arXiv math.AC. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An integral domain is a commutative ring with 1 ≠ 0 in which ab = 0 forces a = 0 or b = 0. Its characteristic is the least n &gt; 0 with n·1 = 0, or 0 if there is none.

**Problem.** Every integral domain, and so every field, has characteristic 0 or a prime number.

**How the definition helps.** If the characteristic were n = ab with 1 &lt; a, b &lt; n, then a·1 and b·1 are nonzero by minimality, yet their product is 0 (our own). Characteristic 1 would mean 1 = 0 (our own). In ℤ/6ℤ, 2·3 = 0 shows the failure (our own).

**Paper or page:** [Characteristic of Integral Domain is Zero or Prime](https://proofwiki.org/wiki/Characteristic_of_Integral_Domain_is_Zero_or_Prime), [Null Ring iff Characteristic is One](https://proofwiki.org/wiki/Null_Ring_iff_Characteristic_is_One), [Characteristic of Field is Zero or Prime](https://proofwiki.org/wiki/Characteristic_of_Field_is_Zero_or_Prime). It says: “Let D be an integral domain. Let Char D be the characteristic of D. Then Char D is either 0 or a prime number.”

**Sources:**

- [ProofWiki, Characteristic of Integral Domain is Zero or Prime](https://proofwiki.org/wiki/Characteristic_of_Integral_Domain_is_Zero_or_Prime)
- [ProofWiki, Null Ring iff Characteristic is One](https://proofwiki.org/wiki/Null_Ring_iff_Characteristic_is_One)
- [ProofWiki, Characteristic of Field is Zero or Prime](https://proofwiki.org/wiki/Characteristic_of_Field_is_Zero_or_Prime)

### Order-compatible ring operations force squares nonnegative and characteristic zero

**Remember:** Requiring a ≤ b ⇒ a + c ≤ b + c and a, b ≥ 0 ⇒ ab ≥ 0 forces x² ≥ 0 for every element and excludes finite characteristic.

*True by definition.* Rank \#1692. MSC 13J25 (Ordered rings), 06F25. arXiv math.AC, math.RA. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An ordered ring is a ring R equipped with a total order ≤ such that a ≤ b implies a + c ≤ b + c for all c, and 0 ≤ a, 0 ≤ b implies 0 ≤ ab.

**Problem.** In every nonzero ordered ring, every square satisfies x² ≥ 0, 1 &gt; 0, no sum of squares equals −1, and the ring has characteristic 0.

**How the definition helps.** If x ≥ 0 then x² ≥ 0 directly; if x ≤ 0 then −x ≥ 0 so x² = (−x)² ≥ 0 (our own). Thus 1 = 1² &gt; 0, and adding 1 repeatedly produces a strictly increasing chain 0 &lt; 1 &lt; 2 &lt; ⋯, ruling out positive characteristic immediately (our own).

**Wikipedia:** [Ordered ring](https://en.wikipedia.org/wiki/Ordered_ring). It says: “In abstract algebra, an ordered ring is a (usually commutative) ring R with a total order ≤ such that for all a, b, and c in R: if a ≤ b then a + c ≤ b + c. if 0 ≤ a and 0 ≤ b then 0 ≤ ab.”

**Sources:**

- Lam, Introduction to Quadratic Forms over Fields (2005)

### Maximal ideals are exactly the ideals whose quotient is a field

**Remember:** An ideal M ⊊ R is maximal iff R/M has no proper nonzero ideals, meaning R/M is a field.

*Rules out counterexamples. Confidence: medium.* Rank \#14. MSC 13A15 (Ideals and multiplicative ideal theory in commutative rings). arXiv math.AC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** An ideal M of a commutative ring R with identity is maximal if M ≠ R and no ideal lies strictly between M and R.

**Problem.** An ideal M of a commutative ring R with identity is maximal exactly when R/M is a field.

**How the definition helps.** For a outside M, maximality gives M + Ra = R, so some multiple ra is 1 modulo M (our own). So every nonzero class of R/M has an inverse (our own). Properness keeps R/M from being the zero ring, and the converse reverses these steps (our own).

**nLab:** [maximal ideal](https://ncatlab.org/nlab/show/maximal+ideal), [too simple to be simple](https://ncatlab.org/nlab/show/too+simple+to+be+simple), [field](https://ncatlab.org/nlab/show/field). It says: “The improper ideal is not a maximal ideal or even a prime ideal.”

**Sources:** none listed.

### Comaximal ideals give the Chinese remainder theorem in any ring

**Remember:** Ideals with I + J = R admit a + b = 1, directly building witnesses that split R/(I ∩ J) ≅ R/I × R/J.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#27. MSC 13A15 (Ideals and multiplicative ideal theory in commutative rings), 11A07. arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Two two-sided ideals I and J of a ring R with identity are comaximal if I + J = R. Equivalently, a + b = 1 for some a in I and b in J.

**Problem.** Let I₁, …, Iₖ be pairwise comaximal two-sided ideals in a ring R with identity. The residue map induces an isomorphism R/(I₁ ∩ … ∩ Iₖ) ≅ R/I₁ × … × R/Iₖ.

**How the definition helps.** If a + b = 1 with a in I and b in J, then b is 1 modulo I and 0 modulo J (our own). For each m, multiply such elements for Iₘ and each other ideal: the product is 1 modulo Iₘ and 0 modulo the others (our own). Sums of these products times chosen representatives give every tuple, and the kernel of the residue map is the intersection (our own).

**Wikipedia:** [Chinese remainder theorem](https://en.wikipedia.org/wiki/Chinese_remainder_theorem). It says: “This relation plays the role of Bézout's identity in the proofs related to this generalization, which otherwise are very similar.”

**Sources:**

- [M. F. Atiyah and I. G. Macdonald, Introduction to Commutative Algebra, Addison-Wesley (1969), Proposition 1.10; reissued by CRC Press (2018)](https://doi.org/10.1201/9780429493621)

### The nilradical equals the intersection of all prime ideals

**Remember:** Nilpotent elements lie in every prime, and non-nilpotents avoid some prime maximal off {xⁿ}.

*True by definition. Confidence: medium.* Rank \#2195. MSC 13A15 (Ideals and multiplicative ideal theory in commutative rings). arXiv math.AC. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The nilradical of a commutative ring is the intersection of all its prime ideals. An element is nilpotent if some positive power of it is zero.

**Problem.** A polynomial over a commutative ring is nilpotent exactly when every coefficient is nilpotent.

**How the definition helps.** Modulo any prime P, a nilpotent polynomial becomes a nilpotent polynomial over the domain R/P, hence zero, so every coefficient lies in P (our own). So each coefficient lies in the nilradical, which is exactly the set of nilpotent elements (our own). Conversely, a finite sum of commuting nilpotent terms is nilpotent (our own).

**Wikipedia:** [Nilradical of a ring](https://en.wikipedia.org/wiki/Nilradical_of_a_ring). It says: “The nilradical of a commutative ring is the intersection of all prime ideals.”

**Sources:** none listed.

### Adjoining an inverse reduces the strong Nullstellensatz to the weak one

**Remember:** Adding a variable t with tf = 1 turns vanishing of f on V(I) into an empty zero set, yielding fⁿ ∈ I.

*Makes the theorem clean to state or prove.* Rank \#1011. MSC 13A15 (Ideals and multiplicative ideal theory in commutative rings). arXiv math.AG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Adjoining an inverse of a polynomial f means adding a new variable t and the equation ft = 1.

**Problem.** Let I be an ideal in a polynomial ring in finitely many variables over an algebraically closed field. If f vanishes at every common zero of I, some positive power of f belongs to I.

**How the definition helps.** The equation ft = 1 has a solution at a point exactly when f is nonzero there (our own). So if f vanishes on the common zeros of I, then I together with ft − 1 has no common zero (our own). The weak Nullstellensatz puts 1 in the ideal they generate, and substituting t = 1/f and clearing denominators gives a power of f in I (our own). This needs f nonzero, and the zero polynomial already lies in I (our own).

**nLab:** [Nullstellensatz](https://ncatlab.org/nlab/show/Nullstellensatz). It says: “Typically the way that the strong Nullstellensatz is proved is by reduction to the so-called "weak Nullstellensatz" by means of the "Rabinowitsch trick".”

**Sources:**

- [J. L. Rabinowitsch, Zum Hilbertschen Nullstellensatz, Mathematische Annalen 102 (1930), p. 520.](https://link.springer.com/article/10.1007/BF01782361)

### Requiring a unity gives every nonzero ring a maximal ideal

**Remember:** In a ring with 1, proper ideals omit 1, so unions of chains stay proper and Zorn yields a maximal ideal.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#300. MSC 13A15 (Ideals and multiplicative ideal theory in commutative rings). arXiv math.AC. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An ideal of a ring is proper if it is not the whole ring. In a ring with identity 1, an ideal is proper exactly when it does not contain 1.

**Problem.** Every nonzero ring with identity has a maximal ideal, a proper ideal that no larger proper ideal contains (Krull, 1929).

**How the definition helps.** Properness is a condition on the one element 1, so the union of a chain of proper ideals is still proper. The zero ideal is proper in a nonzero ring, so Zorn's lemma gives a maximal proper ideal. Without 1, ℚ with zero multiplication has the additive subgroups as ideals, and none is maximal among proper ones (our own).

**Wikipedia:** [Krull's theorem](https://en.wikipedia.org/wiki/Krull%27s_theorem), [Ring (mathematics)](https://en.wikipedia.org/wiki/Ring_%28mathematics%29). It says: “a union of ideals not containing 1 does not contain 1, so J ∈ S. By Zorn's lemma, S has a maximal element M.”

**Sources:**

- [W. Krull, Idealtheorie in Ringen ohne Endlichkeitsbedingungen, Mathematische Annalen 101 (1929) 729–744](https://doi.org/10.1007/BF01454872)
- [W. Hodges, Krull implies Zorn, Journal of the London Mathematical Society (2) 19 (1979) 285–287](https://doi.org/10.1112/jlms/s2-19.2.285)

### Graded rings split ideals into homogeneous degree pieces

**Remember:** Decomposing R = ⊕ Rᵢ with RᵢRⱼ ⊆ Rᵢ₊ⱼ reduces ideals and modules to finite-dimensional degree pieces.

*Makes the theorem clean to state or prove.* Rank \#1355. MSC 13A02 (Graded rings). arXiv math.AC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A graded ring is a commutative ring decomposed as a direct sum R = ⊕ Rᵢ over a monoid (usually ℕ or ℤ) such that RᵢRⱼ ⊆ Rᵢ₊ⱼ. An ideal is homogeneous if it is generated by elements of pure degree.

**Problem.** An ideal of a graded ring is homogeneous if and only if whenever a sum lies in the ideal, each of its homogeneous degree components also lies in the ideal, so the quotient ring inherits the grading.

**How the definition helps.** Splitting elements into degree components turns ring equations into degree-by-degree equations (our own). When every generator is homogeneous, every combination decomposes into homogeneous parts still inside the ideal, so R/I splits as ⊕ Rᵢ/(I ∩ Rᵢ) (our own). This unlocks degree-wise counting via Hilbert functions and projective geometry (our own).

**Wikipedia:** [Graded ring](https://en.wikipedia.org/wiki/Graded_ring). It says: “a graded ring is a ring such that the underlying additive group is a direct sum of abelian groups Rᵢ such that RᵢRⱼ ⊆ Rᵢ₊ⱼ.”

**Sources:**

- M. F. Atiyah and I. G. Macdonald, Introduction to Commutative Algebra (1969)
- D. Eisenbud, Commutative Algebra with a View Toward Algebraic Geometry (1995)

### Nontrivial idempotents split a ring into direct product factors

**Remember:** An element with e² = e makes e and 1 − e orthogonal projections, splitting R into eR × (1 − e)R.

*Makes the theorem clean to state or prove.* Rank \#4570. MSC 13A15 (Ideals and multiplicative ideal theory in commutative rings). arXiv math.AC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** An idempotent of a ring is an element e with e² = e. It is nontrivial if it is neither 0 nor 1.

**Problem.** A commutative ring with 1 is a product of two nonzero rings exactly when it has a nontrivial idempotent.

**How the definition helps.** Both e and 1 − e are idempotents, and their product is 0 (our own). So r ↦ (er, (1 − e)r) is a ring isomorphism from R onto eR × (1 − e)R (our own). Nontriviality makes both factors nonzero (our own). Conversely, (1, 0) is a nontrivial idempotent in a product of two nonzero rings (our own).

**Paper or page:** [Direct Product iff Nontrivial Idempotent](https://proofwiki.org/wiki/Direct_Product_iff_Nontrivial_Idempotent). It says: “contains an idempotent element”

**Sources:** none listed.

### Rank-one valuations have Archimedean, hence real, value groups

**Remember:** Having no proper nonzero convex subgroup forces the value group to be Archimedean and embed in ℝ<sub>&gt;0</sub>.

*Makes the theorem clean to state or prove.* Rank \#7438. MSC 13A18 (Valuations and their generalizations for commutative rings), 06F20, 12J20. arXiv math.AC, math.AG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let Γ be the value group of a valuation: the totally ordered abelian group that its nonzero values generate, written as multiplication. A subgroup H of Γ is convex if each element of Γ that lies between two elements of H is in H. The rank of the valuation is the number of convex subgroups of Γ other than Γ itself. So rank 0 means that every nonzero value is 1, and rank 1 means that Γ ≠ 1 and the only convex subgroups are 1 and Γ.

**Problem.** A valuation has rank at most 1 exactly when its value group is isomorphic, as an ordered group, to a subgroup of the positive real numbers ℝ<sub>&gt;0</sub>. So a valuation of rank at most 1 on a ring A is equivalent to a map \|·\| from A to ℝ<sub>≥0</sub> with \|ab\| = \|a\|\|b\|, \|a + b\| ≤ max(\|a\|, \|b\|), \|1\| = 1 and \|0\| = 0. A Berkovich space records only such valuations.

**How the definition helps.** The rank lets one say in one line which valuations a Berkovich space sees: those of rank at most 1. Counting convex subgroups turns rank at most 1 into the Archimedean property: for each γ &lt; 1 and each δ in Γ, some power γ<sup>n</sup> is below δ. If the property holds, a convex subgroup that contains some γ &lt; 1 contains everything between γ<sup>n</sup> and γ<sup>−n</sup> for all n, so it is Γ. If the property fails for γ and δ, the elements that lie between two powers of γ form a convex subgroup that contains γ but not δ, so it is neither 1 nor Γ (our own steps). The work went into Hölder's theorem that every Archimedean ordered group embeds in the real numbers.

**Wikipedia:** [Archimedean group](https://en.wikipedia.org/wiki/Archimedean_group), [Valuation ring](https://en.wikipedia.org/wiki/Valuation_ring). It says: “every Archimedean group is isomorphic (as an ordered group) to a subgroup of the real numbers”

**Paper or page:** [Berkovich Motives, Section 1 (text before Definition 1.1)](https://arxiv.org/abs/2412.03382). It says: “as in Berkovich spaces one only records rank 1 valuations”

**Sources:**

- [V. G. Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields, Mathematical Surveys and Monographs 33, American Mathematical Society, 1990](https://doi.org/10.1090/surv/033)

### Zero-divisor graphs keep diameter at most 3 and girth at most 4

**Remember:** Joining nonzero zero divisors whenever xy = 0 yields a connected graph of diameter ≤ 3 and girth ≤ 4.

*Makes the theorem clean to state or prove.* Rank \#9942. MSC 13A70 (General commutative ring theory and combinatorics (zero-divisor graphs, annihilating-ideal graphs, etc.)), 05C25. arXiv math.AC, math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The zero-divisor graph Γ(R) of a commutative ring R has the nonzero zero divisors of R as its vertices, with an undirected edge between distinct vertices x and y whenever xy = 0.

**Problem.** For any commutative ring R that is not an integral domain, the zero-divisor graph Γ(R) is nonempty, connected, has diameter at most 3, and (if it contains a cycle) has girth at most 4 (Anderson–Livingston).

**How the definition helps.** Any two zero divisors x, y with xy ≠ 0 have witnesses a, b ≠ 0 killing them; if ab = 0 then x − a − b − y has length 3, and if ab ≠ 0 then x − ab − y has length 2 (our own). The harder work goes into classifying which finite graphs arise as zero-divisor graphs of rings and linking graph invariants to ideal structure (our own).

**Wikipedia:** [Zero-divisor graph](https://en.wikipedia.org/wiki/Zero-divisor_graph). It says: “The graph of all zero divisors is non-empty for every ring that is not an integral domain. It remains connected, has diameter at most three, and (if it contains a cycle) has girth at most four.”

**Sources:**

- D. F. Anderson &amp; P. S. Livingston, The zero-divisor graph of a commutative ring, J. Algebra 217 (1999)

### Universal localization makes rings of fractions canonical and composable

**Remember:** A → S⁻¹A universally inverts S, making successive localizations combine and domains embed in fraction fields.

*True by definition. Confidence: medium.* Rank \#594. MSC 13B30 (Rings of fractions and localization for commutative rings). arXiv math.AC. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Let S be a subset of a commutative ring A that contains 1 and is closed under products. A localization is a ring map A → S⁻¹A sending S to units, through which every ring map inverting S factors uniquely.

**Problem.** Let S and S′ be multiplicatively closed subsets of A. Localizing first at S′ and then at the image of S gives the localization at the products ss′.

**How the definition helps.** Ring maps out of either construction correspond to ring maps out of A that invert both S and S′ (our own). A ring map inverts every product ss′ exactly when it inverts both sets, since each contains 1 (our own). So the universal property gives a unique isomorphism compatible with the maps from A (our own).

**Paper or page:** [Algebra, Proposition 10.9.10.](https://stacks.math.columbia.edu/tag/02C6). It says: “Let S̄ be the image of S in S′⁻¹A, then (SS′)⁻¹A is isomorphic to S̄⁻¹(S′⁻¹A).”

**Sources:** none listed.

### Inverting outside a prime ideal leaves a single maximal ideal

**Remember:** Localizing R at S = R ∖ P makes every element outside P a unit, leaving P·R<sub>P</sub> the unique maximal ideal.

*Makes the theorem clean to state or prove.* Rank \#100. MSC 13B30 (Rings of fractions and localization for commutative rings), 13A15. arXiv math.AC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The localization of a commutative ring R with 1 at a prime ideal P is the ring of fractions a/s with a in R and s outside P.

**Problem.** The localization of a commutative ring at a prime ideal has exactly one maximal ideal. It consists of the fractions whose numerator lies in that prime ideal.

**How the definition helps.** Products of denominators stay outside P because P is prime, so the fractions form a ring (our own). A fraction a/s with a outside P has inverse s/a (our own). The fractions with numerator in P form a proper ideal, the kernel of the map to the fraction field of R/P (our own). This ideal contains every nonunit, so it is the only maximal ideal (our own).

**nLab:** [localization of a commutative ring](https://ncatlab.org/nlab/show/localization+of+a+commutative+ring), [prime ideal](https://ncatlab.org/nlab/show/prime+ideal). It says: “an ideal in a commutative ring is (classically) prime iff its complement is multiplicatively closed”

**Sources:** none listed.

### The finite-module test makes integral elements form a subring

**Remember:** Calling x integral over A when x lies in a finite A-module subring makes sums, products, and towers integral.

*True by definition.* Rank \#456. MSC 13B22 (Integral closure of commutative rings and ideals), 13B21. arXiv math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let A be a subring of a commutative ring B. An element x of B is integral over A if x lies in a subring of B that is finitely generated as an A-module. Equivalently, x is a root of a monic polynomial over A, one with leading coefficient 1.

**Problem.** The elements of a commutative ring B that are integral over a subring A form a subring of B.

**How the definition helps.** If x lies in such a subring C and y in such a subring D, the subring CD, spanned by products of their generators, is also finitely generated. It contains x + y, x − y and xy, so these are integral. The work moves to the equivalence of the two definitions, by the determinant trick (our own).

**Wikipedia:** [Integral element](https://en.wikipedia.org/wiki/Integral_element). It says: “there exists a subring C of B containing A\[b\] and which is a finitely generated A-module”

**Sources:** none listed.

### Zariski's lemma forces affine field algebras to be finite extensions

**Remember:** A field finitely generated as a k-algebra is finite over k, reducing the weak Nullstellensatz to maximal quotients.

*Makes the theorem clean to state or prove.* Rank \#2328. MSC 13B02 (Extension theory of commutative rings), 13A15. arXiv math.AC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An algebra K over a field k is finitely generated (affine) if K = k\[a₁, …, aₙ\] for finitely many elements, and finite over k if K is finite-dimensional as a k-vector space.

**Problem.** If a field K is finitely generated as an algebra over a field k, then K is a finite field extension of k (Zariski's lemma), which immediately implies Hilbert's weak Nullstellensatz over algebraically closed fields.

**How the definition helps.** Modding k\[x₁, …, xₙ\] out by a maximal ideal 𝔪 gives a finitely generated field algebra; Zariski's lemma collapses it to k when k is algebraically closed, directly outputting a common zero of 𝔪. Proving the lemma itself shifts the work to Noether normalization or the Artin–Tate lemma (our own).

**Wikipedia:** [Zariski's lemma](https://en.wikipedia.org/wiki/Zariski%27s_lemma). It says: “Zariski's lemma, proved by Oscar Zariski (1947), states that, if a field K is finitely generated as an associative algebra over another field k, then K is a finite field extension of k”

**Sources:**

- M. F. Atiyah &amp; I. G. Macdonald, Introduction to Commutative Algebra (1969), Ch. 5 &amp; 7

### Fraction localization makes S⁻¹(−) an exact functor on modules

**Remember:** Clearing a single denominator witness in S⁻¹M lifts exactness from M, making every localization flat.

*True by definition. Confidence: medium.* Rank \#2262. MSC 13B30 (Rings of fractions and localization for commutative rings), 13C11. arXiv math.AC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Let M be a module over a commutative ring R, and let S ⊆ R contain 1 and be closed under products. The localized module S⁻¹M consists of fractions m/s with m in M and s in S. Two fractions m/s and m′/s′ are equal when some t in S kills s′m − sm′.

**Problem.** Let u: L → M and v: M → N form an exact sequence of R-modules. Then the localized sequence S⁻¹L → S⁻¹M → S⁻¹N is exact.

**How the definition helps.** If m/s maps to zero in S⁻¹N, some t in S kills v(m), so tm lies in the kernel of v and equals u(l) for some l (our own). Then m/s is the image of l/(ts) (our own). The localized composite vanishes because vu = 0 (our own).

**Paper or page:** [Algebra, Proposition 10.9.12.](https://stacks.math.columbia.edu/tag/00CS). It says: “Let L → M → N be an exact sequence of R-modules. Then S⁻¹L → S⁻¹M → S⁻¹N is also exact.”

**Sources:** none listed.

### Finite-module integrality makes integral extensions compose

**Remember:** Defining integrality via finitely generated subalgebras turns towers of integral extensions into products of bases.

*True by definition. Confidence: medium.* Rank \#2912. MSC 13B21 (Integral dependence in commutative rings; going up, going down). arXiv math.AC. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** An element of a commutative ring B is integral over a subring A if it lies in a subring that is a finitely generated A-module. Equivalently, it is a root of a monic polynomial over A (our own). The ring B is integral over A when every element of B is.

**Problem.** If B is integral over A and C is integral over B, then C is integral over A.

**How the definition helps.** Each x in C satisfies a monic equation with finitely many coefficients in B, and these lie in a subring D of B finitely generated over A (our own). The monic equation makes D\[x\] finitely generated over D, and multiplying generators makes it finitely generated over A (our own).

**Paper or page:** [Algebra, Lemma 10.36.6.](https://stacks.math.columbia.edu/tag/00GN). It says: “Suppose that R → S and S → T are integral ring maps. Then R → T is integral.”

**Sources:** none listed.

### Eisenstein's prime-divisibility test certifies polynomial irreducibility

**Remember:** If prime p divides all lower coefficients, not the lead, and p² ∤ a₀, mod-p factoring rules out splits.

*True by definition.* Rank \#2645. MSC 13B25 (Polynomials over commutative rings), 13F15. arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A polynomial f(x) = aₙxⁿ + ⋯ + a₀ over a UFD R satisfies Eisenstein's criterion at a prime p if p ∤ aₙ, p \| aᵢ for all i &lt; n, and p² ∤ a₀.

**Problem.** Every primitive polynomial over a UFD (in particular over ℤ) satisfying Eisenstein's criterion at some prime p is irreducible over R and over its fraction field.

**How the definition helps.** Reducing modulo p collapses f(x) to aₙxⁿ, so any nontrivial factorization over R must have both constant terms divisible by p, contradicting p² ∤ a₀; Gauss's lemma then lifts irreducibility to the fraction field (our own). Applying the test to polynomials like cyclotomic Φ<sub>p</sub>(x) requires finding a clever substitution x ↦ x + 1 first (our own).

**Wikipedia:** [Eisenstein's criterion](https://en.wikipedia.org/wiki/Eisenstein%27s_criterion). It says: “Eisenstein's criterion gives a sufficient condition for a polynomial with integer coefficients to be irreducible over the rational numbers”

**Sources:**

- D. S. Dummit &amp; R. M. Foote, Abstract Algebra (2004), Ch. 9.4

### Sending 1 to 1 makes preimages of prime ideals prime

**Remember:** Unital ring maps pull proper ideals back to proper ideals, keeping prime preimages prime.

*Rules out counterexamples.* Rank \#225. MSC 13B10 (Morphisms of commutative rings), 13A15. arXiv math.AC. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A ring homomorphism is a map between rings that keeps addition and multiplication and also sends 1 to 1.

**Problem.** For a ring homomorphism f between commutative rings, the preimage of every prime ideal is a prime ideal. So every ring map gives a map between the sets of prime ideals, in the opposite direction.

**How the definition helps.** Since f(1) = 1, the preimage of a prime ideal misses 1, so it is proper, and the product condition pulls back directly. Without f(1) = 1, the zero map from R to a nonzero ring pulls every prime ideal back to all of R, which is not prime (our own).

**Wikipedia:** [Ring homomorphism](https://en.wikipedia.org/wiki/Ring_homomorphism). It says: “If R and S are commutative and P is a prime ideal of S then f⁻¹(P) is a prime ideal of R.”

**Sources:** none listed.

### Primitive polynomials make Gauss's lemma hold over UFDs

**Remember:** A polynomial is primitive when its coefficient gcd is 1; products stay primitive, so R\[x\] is a UFD.

*Rules out counterexamples.* Rank \#1541. MSC 13B25 (Polynomials over commutative rings), 13A05. arXiv math.AC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** An integer polynomial is primitive if the greatest common divisor of its coefficients is 1. Equivalently, no prime divides all its coefficients.

**Problem.** The product of two primitive polynomials is primitive. A primitive polynomial is irreducible over ℤ if and only if it is irreducible over ℚ.

**How the definition helps.** Modulo any prime p, two primitive polynomials are nonzero over the field ℤ/pℤ, so their product is nonzero too (our own). Clearing denominators in a rational factorization and taking primitive parts then gives an integer factorization (our own). Without primitivity, 2x + 2 = 2(x + 1) is reducible over ℤ but irreducible over ℚ (our own).

**Wikipedia:** [Gauss's lemma (polynomials)](https://en.wikipedia.org/wiki/Gauss%27s_lemma_%28polynomials%29). It says: “A non-constant polynomial in Z\[X\] is irreducible in Z\[X\] if and only if it is both irreducible in Q\[X\] and primitive in Z\[X\].”

**Sources:** none listed.

### A witness factor makes localization well-defined with zero divisors

**Remember:** Equating r₁/s₁ = r₂/s₂ when some t ∈ S kills s₁r₂ − s₂r₁ makes fraction equality transitive with zero divisors.

*Rules out counterexamples.* Rank \#4321. MSC 13B30 (Rings of fractions and localization for commutative rings). arXiv math.AC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Let S be a subset of a commutative ring R that contains 1 and is closed under products. The localization S⁻¹R consists of fractions r/s with r in R and s in S. Two fractions r₁/s₁ and r₂/s₂ are equal when some t in S has t(s₁r₂ − s₂r₁) = 0.

**Problem.** With this rule, S⁻¹R is a ring in which every element of S is invertible. Every ring map from R that sends S to units factors through it in exactly one way.

**How the definition helps.** The factor t makes a/1 = 0 whenever some s in S kills a, as it must once s is invertible, and it makes equality transitive (our own). Modulo 6 with S = {1, 2, 4}, plain cross multiplication relates 3/1 to 0/2 and 0/2 to 0/1, but not 3/1 to 0/1 (our own). A map f inverting S must send r/s to f(r)f(s)⁻¹, which respects equality because f(t) is invertible (our own).

**Wikipedia:** [Localization (commutative algebra)](https://en.wikipedia.org/wiki/Localization_%28commutative_algebra%29). It says: “The reason for the t is to handle cases such as the above a/1 = 0/1, where s₁r₂ − s₂r₁ is nonzero even though the fractions should be regarded as equal.”

**Sources:** none listed.

### Total rings of fractions invert every non-zero-divisor injectively

**Remember:** Inverting all non-zero-divisors builds the largest localization into which a ring embeds injectively.

*Rules out counterexamples.* Rank \#3690. MSC 13B30 (Rings of fractions and localization for commutative rings), 16P50, 16U20. arXiv math.AC, math.RA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The total ring of fractions Q(R) of a commutative ring R is the localization S⁻¹R where S is the set of all non-zero-divisors (regular elements) of R.

**Problem.** The canonical map R → Q(R) is injective, and Q(R) is the largest localization of R into which R embeds, generalizing the field of fractions to arbitrary commutative rings.

**How the definition helps.** Because an element r dies in S⁻¹R iff some s ∈ S satisfies sr = 0, taking S to be all non-zero-divisors gives trivial kernel automatically, while inverting any zero divisor would kill its annihilator (our own). Unlike fields of fractions of domains, Q(R) need not be a field—for reduced Noetherian rings it is a finite product of fields (our own).

**Wikipedia:** [Total ring of fractions](https://en.wikipedia.org/wiki/Total_ring_of_fractions). It says: “The construction embeds R in a larger ring, giving every non-zero-divisor of R an inverse in the larger ring. If the homomorphism from R to the new ring is to be injective, no further elements can be given an inverse.”

**Sources:**

- H. Matsumura, Commutative Ring Theory (1986), Ch. 2

### The unit test for the Jacobson radical yields Nakayama's lemma

**Remember:** Elements a in J(R) make 1 − ra a unit for all r, letting a minimal generator drop out whenever JM = M.

*Rules out counterexamples.* Rank \#731. MSC 13C05 (Structure, classification theorems for modules and ideals in commutative rings). arXiv math.AC. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** In a commutative ring R with identity, the Jacobson radical holds exactly the elements a for which 1 − ra is invertible for every r ∈ R.

**Problem.** If M is a finitely generated R-module and I is an ideal in the Jacobson radical, then IM = M implies M = 0. Also, any lifts of generators of M/IM generate M.

**How the definition helps.** This test makes every element of 1 + I invertible, and the determinant trick gives such an element that kills M, so M = 0. Applying this to M modulo the span of the lifts gives the generator statement. Without the hypothesis it fails: I = (3) and M = ℤ/2ℤ satisfy IM = M (our own).

**Paper or page:** [Lemma 10.20.1.](https://stacks.math.columbia.edu/tag/00DV). It says: “If IM = M, M is finite, and I ⊂ rad(R), then M = 0.”

**Sources:**

- [Gorô Azumaya, On maximally central algebras, Nagoya Mathematical Journal 2 (1951), Theorem 1.](https://doi.org/10.1017/S0027763000010114)

### Invariant factors classify finitely generated modules over a PID

**Remember:** Writing a finite PID module as ⊕ R/(dᵢ) with d₁ \| d₂ \| … makes isomorphism and generator counts visible.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#1404. MSC 13C05 (Structure, classification theorems for modules and ideals in commutative rings). arXiv math.AC. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Over a principal ideal domain R, the invariant factor decomposition writes a finitely generated module as a direct sum of nonzero cyclic modules R/(d). Each d divides the next, and d = 0 gives a free copy of R.

**Problem.** For a finitely generated module over a principal ideal domain, the minimum number of generators equals the number of summands in its invariant factor decomposition.

**How the definition helps.** Each d divides the next, so a prime p that divides the first d divides them all. Reducing modulo p turns each summand into one copy of R/(p), so at least one generator per summand is needed (our own). If the first d is 0, the module is free and the dimension over the fraction field gives the same bound (our own). One generator per summand attains the bound.

**Paper or page:** [Theorem 4.1. (Structure theorem, invariant form)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Let R be a PID and let M be any finitely generated R-module.”

**Sources:** none listed.

### Monomial ideals reduce ideal operations to exponent lattice combinatorics

**Remember:** Ideals generated by monomials turn ideal membership, sums, intersections, and colons into exponent lattice ops.

*True by definition.* Rank \#3644. MSC 13C70 (Theory of modules and ideals in commutative rings described by combinatorial properties), 13F55. arXiv math.AC, math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A monomial ideal in a polynomial ring k\[x₁, …, xₙ\] is an ideal generated by monomials x<sup>a</sup> = x₁<sup>a₁</sup>⋯xₙ<sup>aₙ</sup>; equivalently, it contains a polynomial iff it contains every monomial term of that polynomial.

**Problem.** Every monomial ideal in k\[x₁, …, xₙ\] is finitely generated (Dickson's lemma), and its intersection, colon ideal, and radical are computed termwise on monomial generators via lcm and coordinate floors.

**How the definition helps.** Checking membership term-by-term means every monomial ideal corresponds to an upper-order ideal in ℕⁿ, so algebraic ideal operations become elementary arithmetic on exponent vectors (our own). Dickson's lemma then proves finite generation by induction on n, anchoring Hilbert's basis theorem and Gröbner basis leading ideals (our own).

**Wikipedia:** [Monomial ideal](https://en.wikipedia.org/wiki/Monomial_ideal). It says: “In abstract algebra, a monomial ideal is an ideal generated by monomials in a multivariate polynomial ring over a field.”

**Sources:**

- J. Herzog &amp; T. Hibi, Monomial Ideals (2011), Ch. 1

### Annihilator ideals classify all cyclic modules up to isomorphism

**Remember:** Sending r ↦ rx maps R onto a cyclic module Rx with kernel Ann(x), identifying Rx with R/Ann(x).

*Makes the theorem clean to state or prove.* Rank \#4200. MSC 13C05 (Structure, classification theorems for modules and ideals in commutative rings). arXiv math.AC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A cyclic module over a commutative ring R consists of the multiples rx of one generator x. Its annihilator is the ideal of scalars r with rx = 0.

**Problem.** A cyclic module over a commutative ring R is isomorphic to R modulo its annihilator ideal. Two cyclic R-modules are isomorphic exactly when their annihilator ideals agree.

**How the definition helps.** Sending r to rx maps R onto the module with kernel the annihilator, so the first isomorphism theorem gives the quotient (our own). A scalar that kills x also kills every multiple of x, because R is commutative (our own). So isomorphic modules have equal annihilators, and equal annihilators give equal quotients (our own).

**Wikipedia:** [Cyclic module](https://en.wikipedia.org/wiki/Cyclic_module). It says: “is a module over a ring that is generated by one element.”

**Sources:** none listed.

### Polynomial scalar action makes surjective finite-module endomorphisms bijective

**Remember:** Letting x act as f turns M into a finite R\[x\]-module with xM = M, so Nakayama yields an inverse.

*True by definition.* Rank \#6013. MSC 13C05 (Structure, classification theorems for modules and ideals in commutative rings). arXiv math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let f be an endomorphism of a module M over a commutative ring R. The polynomial action of f makes M a module over the polynomial ring R\[x\]: x acts as f, and a polynomial p acts as p(f).

**Problem.** A surjective endomorphism of a finitely generated module over a commutative ring is an isomorphism.

**How the definition helps.** Surjectivity of f says exactly that xM = M (our own). Since M is finitely generated, the determinant trick gives a polynomial q with 1 − xq(x) killing M (our own). So q(f)f and fq(f) both equal the identity, and f is invertible (our own).

**Paper or page:** [Corollary 2.4. (Vasconcelos-Strooker Theorem)](https://math.uchicago.edu/~amathew/CRing.pdf). It says: “is onto, then it is injective.”

**Sources:** none listed.

### Quotienting by a maximal ideal gives finite free modules a unique rank

**Remember:** Reducing Rⁿ ≅ Rᵐ modulo a maximal ideal gives a vector-space isomorphism kⁿ ≅ kᵐ, forcing n = m.

*Rules out counterexamples.* Rank \#4988. MSC 13C10 (Projective and free modules and ideals in commutative rings). arXiv math.AC. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A ring R has invariant basis number if, for all nonnegative integers n,m, an R-module isomorphism Rⁿ ≅ Rᵐ implies n = m.

**Problem.** Every nonzero commutative ring has the invariant basis number property. The zero ring does not, because every Rⁿ is the zero module.

**How the definition helps.** A nonzero commutative ring has a maximal ideal 𝔪 (our own). Reduction of a free-module isomorphism modulo 𝔪 gives an isomorphism of vector spaces of dimensions n and m, forcing equality (our own). Over the zero ring all free modules coincide, regardless of the number of basis elements (our own).

**Wikipedia:** [Invariant basis number](https://en.wikipedia.org/wiki/Invariant_basis_number). It says: “any commutative ring (except the zero ring) satisfies IBN”

**Paper or page:** [Stacks Project, Algebra, Lemma 10.15.8](https://stacks.math.columbia.edu/tag/0FJ7), [Stacks Project, Modules, Lemma 17.14.4](https://stacks.math.columbia.edu/tag/01C9). It says: “Let R be a nonzero ring. Let n, m ≥ 0 be integers. If R⊕ⁿ is isomorphic to R⊕ᵐ as R-modules, then n = m.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 0FJ7 (Algebra, Lemma 10.15.8)](https://stacks.math.columbia.edu/tag/0FJ7)
- [The Stacks Project Authors, The Stacks Project, Tag 01C9 (Modules, Lemma 17.14.4)](https://stacks.math.columbia.edu/tag/01C9)

### Stabilizing ascending chains defines Noetherian rings and modules

**Remember:** Every ascending chain of ideals stabilizes iff all ideals are finitely generated, passing to extensions and R\[x\].

*True by definition.* Rank \#515. MSC 13E05 (Commutative Noetherian rings and modules), 16P40. arXiv math.AC, math.RA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A module is Noetherian if every increasing chain of submodules eventually stops growing.

**Problem.** For a submodule A of M, the module M is Noetherian exactly when A and M/A are both Noetherian.

**How the definition helps.** A chain in M stops once its intersections with A and its images in M/A stop, because nested submodules with equal intersection with A and equal image are equal (our own). Conversely, chains in A are chains in M, and chains in M/A lift to chains in M.

**Paper or page:** [Proposition 2.6.](https://math.uchicago.edu/~amathew/CRing.pdf). It says: “is an exact sequence of modules, then M is noetherian if and only if M′, M″ are.”

**Sources:** none listed.

### Hilbert's basis theorem passes Noetherianity from R to R\[x\]

**Remember:** Finite generation of all ideals in R lifts to R\[x\] by killing leading coefficients and inducting on degree.

*Makes the theorem clean to state or prove.* Rank \#55. MSC 13E05 (Commutative Noetherian rings and modules), 13B25, 16S36. arXiv math.AC, math.RA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A commutative ring R is Noetherian if every ideal of R is finitely generated (equivalently, every ascending chain of ideals stabilizes).

**Problem.** If R is a Noetherian commutative ring, then the polynomial ring R\[x\]—and by induction every finitely generated R-algebra—is Noetherian (Hilbert's basis theorem).

**How the definition helps.** Collecting the leading coefficients of polynomials in an ideal I ⊆ R\[x\] forms an ideal in R that is finitely generated by hypothesis; subtracting matching-degree combinations drops degree inductively until finite generation follows (our own). This immediately proves every affine algebraic set is cut out by finitely many polynomial equations (our own).

**Wikipedia:** [Hilbert's basis theorem](https://en.wikipedia.org/wiki/Hilbert%27s_basis_theorem). It says: “every polynomial ring over a Noetherian ring is also Noetherian. ... In particular, the basis theorem implies that every algebraic set is the intersection of a finite number of hypersurfaces.”

**Sources:**

- M. F. Atiyah &amp; I. G. Macdonald, Introduction to Commutative Algebra (1969), Ch. 7

### Descending chain conditions split commutative Artinian rings into local factors

**Remember:** Stopping descending ideal chains makes domains fields, primes maximal, and R a product of local factors.

*True by definition.* Rank \#610. MSC 13E10 (Commutative Artinian rings and modules, finite-dimensional algebras), 13A15. arXiv math.AC. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A commutative ring R is Artinian if every descending chain of ideals I₁ ⊇ I₂ ⊇ ⋯ stabilizes (equivalently, every nonempty set of ideals has a minimal element).

**Problem.** Every Artinian integral domain is a field, every prime ideal of an Artinian ring is maximal, and every commutative Artinian ring is uniquely a finite direct product of Artinian local rings.

**How the definition helps.** In an Artinian domain, the descending chain (a) ⊇ (a²) ⊇ ⋯ stabilizes so aⁿ = aⁿ⁺¹b, cancelling to ab = 1 immediately; hence every prime quotient R/𝔭 is a field and Chinese remainder splits R across its finitely many maximal ideals (our own). Showing the nilradical is nilpotent uses DCC on powers of the Jacobson radical (our own).

**Wikipedia:** [Artinian ring](https://en.wikipedia.org/wiki/Artinian_ring). It says: “an Artinian ring (sometimes Artin ring) is a ring that satisfies the descending chain condition on (one-sided) ideals; that is, there is no infinite descending sequence of ideals.”

**Sources:**

- M. F. Atiyah &amp; I. G. Macdonald, Introduction to Commutative Algebra (1969), Ch. 8

### Composition-series length generalizes vector-space dimension to Artinian modules

**Remember:** Composition-series length ℓ(M) is finite iff M is Noetherian and Artinian, and additive on exact sequences.

*True by definition.* Rank \#3629. MSC 13E10 (Commutative Artinian rings and modules, finite-dimensional algebras), 13C05. arXiv math.AC. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The length ℓ(M) of an R-module M is the length of a composition series 0 = M₀ ⊂ M₁ ⊂ ⋯ ⊂ M<sub>n</sub> = M with simple quotients M<sub>i</sub>/M<sub>i−1</sub> (or ∞ if none exists).

**Problem.** A module has finite length if and only if it is both Noetherian and Artinian; by Jordan–Hölder, ℓ(M) is independent of the chosen series and additive on every short exact sequence 0 → A → B → C → 0.

**How the definition helps.** Decomposing a module into simple atoms makes length behave just like vector-space dimension, turning intersection multiplicities and Hilbert–Samuel functions into exact integer counts (our own). Establishing uniqueness of the length across different series carries the work via the Jordan–Hölder–Schreier refinement theorem (our own).

**Wikipedia:** [Length of a module](https://en.wikipedia.org/wiki/Length_of_a_module). It says: “the length of a module over a ring R is a generalization of the dimension of a vector space which measures its size. ... It is defined to be the length of the longest chain of submodules.”

**Sources:**

- M. F. Atiyah &amp; I. G. Macdonald, Introduction to Commutative Algebra (1969), Ch. 6

### Maximal counterexamples power Noetherian induction on submodules

**Remember:** Every nonempty set of submodules having a maximal element turns failure into a maximal counterexample.

*True by definition. Confidence: medium.* Rank \#5100. MSC 13E05 (Commutative Noetherian rings and modules). arXiv math.AC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A module is Noetherian if every nonempty family of submodules has a maximal member, one that no other member strictly contains. Equivalently, every increasing chain of submodules eventually stops.

**Problem.** Suppose a property passes to each submodule whenever all strictly larger submodules have it. Then every submodule of a Noetherian module has the property.

**How the definition helps.** If the property fails, the family of failing submodules has a maximal member N (our own). Every submodule strictly larger than N has the property, so the induction step gives it to N, a contradiction (our own).

**Paper or page:** [Proposition 2.16. (Noetherian Induction Principle)](https://math.uchicago.edu/~amathew/CRing.pdf). It says: “Suppose the inductive step: if all ideals in F strictly larger than I ∈ F satisfy P, then I satisfies P.”

**Sources:** none listed.

### Dedekind domains make factorization of ideals into primes unique

**Remember:** Noetherian, integrally closed, dimension-1 domains factor every nonzero ideal uniquely into prime ideals.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#60. MSC 13F05 (Dedekind, Prüfer, Krull and Mori rings and their generalizations), 11R27. arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A Dedekind domain is an integral domain with three properties. Every ideal is finitely generated, and every nonzero prime ideal is maximal. Every element of the fraction field that is a root of a monic polynomial over the domain lies in the domain.

**Problem.** In a Dedekind domain, every nonzero proper ideal is a product of prime ideals in exactly one way, up to order. The ring of integers of every number field is a Dedekind domain.

**How the definition helps.** The three properties let one cancel a nonzero prime ideal from an equation between products of ideals, so two factorizations of one ideal agree (our own). For existence, a largest ideal without a factorization lies in a prime P, and dividing by P gives a larger ideal, which factors (our own). Rings of integers of number fields have the three properties (our own). So in ℤ\[√−5\], where 6 = 2·3 = (1 + √−5)(1 − √−5), ideals still factor uniquely (our own).

**nLab:** [Dedekind ring](https://ncatlab.org/nlab/show/Dedekind+ring), [Dedekind domain](https://ncatlab.org/nlab/show/Dedekind+domain), [Dedekind cut](https://ncatlab.org/nlab/show/Dedekind+cut), [ideal class group](https://ncatlab.org/nlab/show/ideal+class+group), [Picard group](https://ncatlab.org/nlab/show/Picard+group). It says: “every ideal can be uniquely factored into prime ideals and the non-zero fractional ideals form a group under multiplication of ideals.”

**Sources:**

- [Serge Lang, Algebraic number theory, Graduate Texts in Mathematics 110, Springer (1970, 1994)](https://doi.org/10.1007/978-1-4612-0853-2)

### Factoring up to units makes prime factorization unique in a UFD

**Remember:** A UFD factors every nonzero nonunit into irreducibles uniquely up to order and unit multiples.

*Makes the theorem clean to state or prove.* Rank \#216. MSC 13F15 (Commutative rings defined by factorization properties (e.g., atomic, factorial, half-factorial)), 13A05. arXiv math.AC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A unique factorization domain is an integral domain in which every nonzero nonunit is a product of irreducibles in exactly one way. An irreducible is a nonzero nonunit that is not a product of two nonunits. Two factorizations count as the same if reordering and multiplying factors by units, the invertible elements, turns one into the other.

**Problem.** The ring ℤ of integers is a unique factorization domain (our own).

**How the definition helps.** The rule counts 6 = 2·3 = (−3)·(−2) as one factorization, so the units 1 and −1 do not spoil uniqueness (our own). Euclid’s lemma then gives uniqueness: a prime that divides a product divides a factor, so two factorizations match prime by prime (our own). Existence follows by induction on the absolute value (our own).

**Wikipedia:** [Irreducible element](https://en.wikipedia.org/wiki/Irreducible_element), [Unique factorization domain](https://en.wikipedia.org/wiki/Unique_factorization_domain). It says: “If the irreducible factors of every non-zero non-unit element are uniquely defined, up to the multiplication by a unit, then the integral domain is called a unique factorization domain”

**Sources:** none listed.

### Principal ideals turn irreducible elements into primes

**Remember:** In a PID, an irreducible element generates a maximal ideal, making it prime and proving unique factorization.

*True by definition.* Rank \#3054. MSC 13F10 (Principal ideal rings), 13F15. arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A nonzero nonunit p of an integral domain is irreducible if p = ab forces a or b to be a unit. Equivalently, (p), the set of multiples of p, is maximal among proper principal ideals (our own).

**Problem.** Every irreducible element of a principal ideal domain is prime. That is, if it divides a product, it divides at least one factor.

**How the definition helps.** In a principal ideal domain every ideal is principal, so (p) is a maximal ideal and hence prime (our own). Membership in (p) means divisibility by p, so p divides a factor of any product it divides (our own).

**Paper or page:** [Principal Ideal of Principal Ideal Domain is of Irreducible Element iff Maximal/Forward Implication](https://proofwiki.org/wiki/Principal_Ideal_of_Principal_Ideal_Domain_is_of_Irreducible_Element_iff_Maximal/Forward_Implication). It says: “Then (p) is a maximal ideal of D.”

**Sources:** none listed.

### Polynomial content passes unique factorization from R to R\[x\]

**Remember:** Factoring out the coefficient gcd splits polynomial primes into base primes and primitive irreducibles.

*Makes the theorem clean to state or prove.* Rank \#1343. MSC 13F15 (Commutative rings defined by factorization properties (e.g., atomic, factorial, half-factorial)), 13F20. arXiv math.AC. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The content of a nonzero polynomial over a unique factorization domain is a greatest common divisor of its coefficients. The polynomial is its content times a primitive polynomial, one whose coefficients have no common nonunit factor.

**Problem.** Every nonzero polynomial over a unique factorization domain factors into its content and primitive irreducible polynomials. This gives unique factorization in the polynomial ring, up to order and invertible factors.

**How the definition helps.** Content splits each polynomial into a constant part, which factors uniquely in the base ring (our own). Gauss’s lemma, that products of primitive polynomials are primitive, matches factorization of the primitive part with unique factorization over the fraction field (our own).

**Wikipedia:** [Irreducible polynomial](https://en.wikipedia.org/wiki/Irreducible_polynomial). It says: “a non-zero constant and a finite number of non-constant irreducible primitive polynomials.”

**Paper or page:** [Polynomials in Integers is Unique Factorization Domain](https://proofwiki.org/wiki/Polynomials_in_Integers_is_Unique_Factorization_Domain). It says: “Then ℤ\[X\] is a unique factorization domain.”

**Sources:** none listed.

### Division with smaller remainder makes every Euclidean domain a PID

**Remember:** Minimizing the Euclidean size in a nonzero ideal forces every other element to leave remainder zero.

*Makes the theorem clean to state or prove.* Rank \#795. MSC 13F07 (Euclidean rings and generalizations), 13F10. arXiv math.AC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Euclidean domain is an integral domain with a size function f from its nonzero elements to the nonnegative integers. Division by any nonzero b leaves a smaller remainder. That is, for every a there are q,r with a = bq + r and either r = 0 or f(r) &lt; f(b).

**Problem.** Every Euclidean domain is a principal ideal domain, that is, a ring in which every ideal is generated by one element. So every Euclidean domain is also a unique factorization domain.

**How the definition helps.** A nonzero b of least size in a nonzero ideal generates it, since dividing any member by b leaves a remainder in the ideal that must be 0 (our own). Unique factorization then follows because principal ideal domains have it (our own).

**Wikipedia:** [Euclidean domain](https://en.wikipedia.org/wiki/Euclidean_domain). It says: “if I is a nonzero ideal of R then any element a of I \\ {0} with minimal value (on that set) of f(a) is a generator of I.”

**Sources:**

- [T. Motzkin, The Euclidean algorithm, Bulletin of the American Mathematical Society 55 (1949) 1142–1146](https://doi.org/10.1090/S0002-9904-1949-09344-8)

### Lowest-terms fractions prove every UFD is integrally closed

**Remember:** Clearing denominators in a monic equation forces any prime factor of the denominator to divide the numerator.

*True by definition.* Rank \#5636. MSC 13F15 (Commutative rings defined by factorization properties (e.g., atomic, factorial, half-factorial)), 13B22. arXiv math.AC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** An element of the fraction field of a domain R is integral over R if it is a root of a monic polynomial over R. A fraction a/b is in lowest terms if no prime element divides both a and b.

**Problem.** Every unique factorization domain is integrally closed. That means every fraction integral over the domain already belongs to the domain.

**How the definition helps.** In a unique factorization domain, cancelling common primes writes every fraction as a/b in lowest terms (our own). Multiplying the monic equation for a/b by a power of b shows that b divides a power of a (our own). A prime factor of b would then divide a, against lowest terms, so b is a unit and a/b lies in R (our own).

**Paper or page:** [Unique Factorization Domain is Integrally Closed](https://proofwiki.org/wiki/Unique_Factorization_Domain_is_Integrally_Closed). It says: “Then A is integrally closed.”

**Sources:** none listed.

### ACC on principal ideals guarantees atomic factorizations into irreducibles

**Remember:** Stopping strictly ascending principal ideal chains forces every nonzero nonunit to factor into irreducibles.

*Rules out counterexamples.* Rank \#3579. MSC 13F15 (Commutative rings defined by factorization properties (e.g., atomic, factorial, half-factorial)), 13E05, 16U30. arXiv math.AC, math.RA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A domain satisfies the ascending chain condition on principal ideals if every increasing chain (a₁) ⊆ (a₂) ⊆ … of principal ideals becomes constant.

**Problem.** In a domain with the ascending chain condition on principal ideals, every nonzero nonunit is a finite product of irreducible elements. Every Noetherian domain is such a domain.

**How the definition helps.** A nonzero nonunit a without such a factorization is a product of two nonunits, and one of them, b, has no factorization either (our own). Then (b) strictly contains (a), and repeating gives a strictly increasing chain of principal ideals, which the condition forbids (our own). In a Noetherian domain every increasing chain of ideals becomes constant, so the condition holds. In the ring of all algebraic integers every nonzero nonunit is a product of two square roots, so no factorization into irreducibles exists (our own).

**Wikipedia:** [Atomic domain](https://en.wikipedia.org/wiki/Atomic_domain), [Noetherian ring](https://en.wikipedia.org/wiki/Noetherian_ring). It says: “More generally, any integral domain satisfying the ascending chain condition on principal ideals (ACCP) is an atomic domain.”

**Sources:**

- [E. Noether, Idealtheorie in Ringbereichen, Mathematische Annalen 83 (1921) 24–66](https://doi.org/10.1007/BF01464225)
- [A. Grams, Atomic rings and the ascending chain condition for principal ideals, Mathematical Proceedings of the Cambridge Philosophical Society 75 (1974) 321–329](https://doi.org/10.1017/S0305004100048532)

### Integer-valued polynomials have a free ℤ-basis of binomial polynomials

**Remember:** Rational polynomials integer-valued on ℤ form Int(ℤ), freely spanned over ℤ by binomial C(x, k).

*Makes the theorem clean to state or prove.* Rank \#3459. MSC 13F20 (Polynomial rings and ideals; rings of integer-valued polynomials), 11C08. arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The ring of integer-valued polynomials Int(ℤ) consists of all polynomials f ∈ ℚ\[x\] such that f(n) ∈ ℤ for every integer n ∈ ℤ.

**Problem.** As a ℤ-module, Int(ℤ) is free with basis the binomial polynomials C(x, k) = x(x − 1)⋯(x − k + 1)/k! for k ≥ 0 (Pólya), and Int(ℤ) is a non-Noetherian Prüfer domain of Krull dimension 2.

**How the definition helps.** The forward difference operator Δf(x) = f(x + 1) − f(x) maps Int(ℤ) into itself and shifts C(x, k) to C(x, k − 1), so discrete Taylor expansion reads off the unique integer coefficients in the binomial basis immediately (our own). This simultaneously solves fixed-divisor problems and builds a rich non-Noetherian Prüfer ring (our own).

**Wikipedia:** [Integer-valued polynomial](https://en.wikipedia.org/wiki/Integer-valued_polynomial). It says: “Inside the polynomial ring ℚ\[t\] of polynomials with rational number coefficients, the subring of integer-valued polynomials is a free abelian group with basis the polynomials ... i.e., the binomial coefficients.”

**Sources:**

- P.-J. Cahen &amp; J.-L. Chabert, Integer-Valued Polynomials (1997), Ch. I

### GCD domains turn pairwise greatest common divisors into a non-Noetherian UFD test

**Remember:** Existence of a minimal principal ideal above (a, b) makes irreducibles prime, so GCD + ACCP equals UFD.

*True by definition.* Rank \#7103. MSC 13F15 (Commutative rings defined by factorization properties (e.g., atomic, factorial, half-factorial)), 13A05. arXiv math.AC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A GCD domain is an integral domain in which every pair of elements a, b has a greatest common divisor—equivalently, a smallest principal ideal containing both a and b.

**Problem.** In any GCD domain every irreducible element is prime, and an integral domain is a UFD if and only if it is a GCD domain satisfying ACC on principal ideals.

**How the definition helps.** Having a gcd immediately yields Euclid's lemma (if gcd(p, a) = 1 and p \| ab then p \| gcd(pb, ab) = b), separating uniqueness of factorization cleanly from the existence of factorizations (ACCP) (our own). Examples like the ring of entire functions show GCD domains strictly generalize UFDs (our own).

**Wikipedia:** [GCD domain](https://en.wikipedia.org/wiki/GCD_domain). It says: “an integral domain is a UFD if and only if it is a GCD domain satisfying the ascending chain condition on principal ideals (and in particular if it is Noetherian).”

**Sources:**

- I. Kaplansky, Commutative Rings (1970), Ch. 1

### A Dedekind–Hasse norm characterizes PIDs without Euclidean division

**Remember:** Shrinking a non-multiple via 0 &lt; v(pa − bq) &lt; v(b) makes minimal-norm ideal elements generate every ideal.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6683. MSC 13F10 (Principal ideal rings), 13A05. arXiv math.AC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Dedekind–Hasse norm on a domain R is a function v from R to the nonnegative integers that is zero exactly at 0. If a nonzero b does not divide a, then 0 &lt; v(pa − bq) &lt; v(b) for some p, q in R.

**Problem.** An integral domain is a principal ideal domain exactly when it has a Dedekind–Hasse norm.

**How the definition helps.** In a nonzero ideal, take a nonzero element b of least norm. It divides every member a, or else some pa − bq would be a nonzero member of smaller norm, so b generates the ideal. Conversely, in a principal ideal domain set v(0) = 0 and v(x) = 2ᵏ when x has k prime factors with multiplicity (our own). If b does not divide a, a generator of (a, b) is a proper divisor of b, so its norm is smaller (our own).

**nLab:** [Dedekind-Hasse norm](https://ncatlab.org/nlab/show/Dedekind-Hasse+norm). It says: “a pid is like an Euclidean domain but with a weaker notion of Euclidean division.”

**Sources:**

- [John Greene, Principal ideal domains are almost Euclidean, American Mathematical Monthly 104 (1997) 154–156](https://doi.org/10.1080/00029890.1997.11990615)

### Universal side divisors separate Euclidean domains from non-Euclidean PIDs

**Remember:** A minimal-norm nonunit gives a universal side divisor, proving PIDs like ℤ\[(1+√−19)/2\] are non-Euclidean.

*Rules out counterexamples.* Rank \#2672. MSC 13F07 (Euclidean rings and generalizations), 13F10. arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A universal side divisor in an integral domain R is a nonzero nonunit a such that every x ∈ R not divisible by a satisfies x = ay + u for some y ∈ R and unit u ∈ R×.

**Problem.** Every Euclidean domain that is not a field possesses a universal side divisor, proving that the PID ℤ\[(1 + √−19)/2\] is not a Euclidean domain for any Euclidean function whatsoever (Motzkin).

**How the definition helps.** Choosing a nonzero nonunit a of smallest Euclidean value forces every nonzero remainder modulo a to have even smaller value—hence be a unit—yielding a pure ring-theoretic test independent of any specific norm (our own). Checking that ℤ\[(1 + √−19)/2\] has only units ±1 and no small-norm divisor then finishes the non-Euclidean proof in a few lines (our own).

**Wikipedia:** [Euclidean domain](https://en.wikipedia.org/wiki/Euclidean_domain). It says: “If a Euclidean domain is not a field then it has a non-unit element a called a universal side divisor with the following property: any element x not divisible by a can be written as x = ay + u for some unit u and some element y.”

**Sources:**

- T. Motzkin, The Euclidean algorithm, Bull. AMS 55 (1949)

### Dual numbers define formal derivatives purely algebraically

**Remember:** Adjoining ε with ε² = 0 reads off the formal derivative f′(X) as the ε-coefficient of f(X + ε).

*True by definition. Confidence: medium.* Rank \#611. MSC 13F25 (Formal power series rings), 13N15. arXiv math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The formal derivative p′ of a power series p over a commutative ring R is defined by p(X + ε) = p(X) + p′(X)ε. Here ε is a new element with ε² = 0, as in the dual numbers R\[ε\].

**Problem.** The derivative satisfies (pq)′ = p′q + pq′. For formal composition with q(0) = 0, it satisfies (p ∘ q)′ = (p′ ∘ q)q′.

**How the definition helps.** Substitution is a ring map, so (pq)(X + ε) = (p + p′ε)(q + q′ε), and ε² = 0 leaves the coefficient p′q + pq′ (our own). Likewise p(q(X + ε)) = p(q + q′ε) = p(q) + p′(q)q′ε gives the chain rule (our own).

**nLab:** [power series](https://ncatlab.org/nlab/show/power+series). It says: “the restriction of p ↦ p′ to R\[X\] is by construction a derivation such that X′ = 1”

**Sources:** none listed.

### Closing against monic fraction-field roots makes UFDs integrally closed

**Remember:** An integrally closed domain holds every monic fraction-field root over it, a test every UFD passes immediately.

*True by definition.* Rank \#2019. MSC 13G05 (Integral domains), 13B22. arXiv math.AC. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** An integral domain A is integrally closed if every element x in its field of fractions Frac(A) that satisfies a monic polynomial xⁿ + a<sub>n−1</sub>x<sup>n−1</sup> + ⋯ + a<sub>0</sub> = 0 with coefficients a<sub>i</sub> ∈ A already lies in A.

**Problem.** Every unique factorization domain (and every GCD domain or valuation ring) is integrally closed in its field of fractions.

**How the definition helps.** Write x = r/s in lowest terms in a UFD and clear denominators to get rⁿ = −s(a<sub>n−1</sub>r<sup>n−1</sup> + ⋯ + a<sub>0</sub> s<sup>n−1</sup>) (our own). Any prime factor of s must divide rⁿ and hence r, contradicting coprimality, so s is a unit and x ∈ A (our own). The hard work in general is proving integral closure commutes with localization (our own).

**Wikipedia:** [Integrally closed domain](https://en.wikipedia.org/wiki/Integrally_closed_domain). It says: “In commutative algebra, an integrally closed domain A is an integral domain whose integral closure in its field of fractions is A itself. Spelled out, this means that if x is an element of the field of fractions of A that is a root of a monic polynomial with coefficients in A, then x is itself an element of A.”

**Sources:**

- Atiyah &amp; Macdonald, Introduction to Commutative Algebra (1969)

### Pairwise gcds make irreducibles prime and separate UFD axioms

**Remember:** Requiring every pair of elements to have a greatest common divisor makes irreducibles prime without needing Noetherianity.

*True by definition.* Rank \#8156. MSC 13G05 (Integral domains), 13A05. arXiv math.AC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A GCD domain is an integral domain R in which every two elements a, b have a greatest common divisor — equivalently, a smallest principal ideal containing both a and b.

**Problem.** In a GCD domain, every irreducible element is prime, and an integral domain is a UFD if and only if it is a GCD domain satisfying the ascending chain condition on principal ideals.

**How the definition helps.** If p is irreducible and divides ab with p not dividing a, then gcd(p, a) = 1, so gcd(pb, ab) = b·gcd(p, a) = b; since p divides both pb and ab, p divides b (our own). Thus Euclid's lemma drops out without prime factorization, while ACCP separately supplies existence of factorizations (our own).

**Wikipedia:** [GCD domain](https://en.wikipedia.org/wiki/GCD_domain). It says: “In mathematics, a GCD domain is an integral domain R with the property that any two elements have a greatest common divisor (GCD); i.e., there is a minimum principal ideal containing the ideal generated by two given elements. A GCD domain generalizes a unique factorization domain (UFD) to a non-Noetherian setting in the following sense: an integral domain is a UFD if and only if it is a GCD domain satisfying the ascending chain condition on principal ideals (and in particular if it is Noetherian).”

**Sources:**

- Kaplansky, Commutative Rings (1970)

### Stabilizing ascending principal ideal chains forces irreducible factorization

**Remember:** Stopping strictly ascending chains of principal ideals halts splitting, forcing every nonzero nonunit to factor into atoms.

*True by definition.* Rank \#9392. MSC 13G05 (Integral domains), 13A05. arXiv math.AC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An integral domain satisfies the ascending chain condition on principal ideals (ACCP) if every ascending chain of principal ideals (a<sub>1</sub>) ⊆ (a<sub>2</sub>) ⊆ (a<sub>3</sub>) ⊆ ⋯ eventually stabilizes.

**Problem.** Every integral domain satisfying ACCP is an atomic domain: every nonzero nonunit factors as a finite product of irreducible elements.

**How the definition helps.** If some nonzero nonunit x failed to factor into irreducibles, it would split as x = yz with one factor, say y, also non-factorizable and properly dividing x, giving (x) ⊊ (y) (our own). Iterating produces an infinite strictly ascending chain of principal ideals, contradicting ACCP (our own). Notice ACCP is strictly weaker than Noetherianity yet stronger than atomicity (our own).

**Wikipedia:** [Ascending chain condition on principal ideals](https://en.wikipedia.org/wiki/Ascending_chain_condition_on_principal_ideals). It says: “The ascending chain condition on principal ideals (abbreviated to ACCP) is satisfied if there is no infinite strictly ascending chain of principal ideals of the given type (left/right/two-sided) in the ring, or said another way, every ascending chain is eventually constant. Noetherian rings (e.g. principal ideal domains) are typical examples, but some important non-Noetherian rings also satisfy (ACCP), notably unique factorization domains”

**Sources:**

- Cohn, Bezout rings and their subrings (1968)

### Into an integral domain, every nonzero ring map sends 1 to 1

**Remember:** In an integral domain, e = φ(1) satisfies e(e − 1) = 0, forcing e = 1 for every nonzero ring homomorphism.

*Rules out counterexamples.* Rank \#9805. MSC 13G05 (Integral domains), 13B10. arXiv math.AC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An integral domain is a commutative ring with 1 ≠ 0 in which ab = 0 forces a = 0 or b = 0.

**Problem.** Let φ be a ring homomorphism from a ring with 1 to an integral domain. If φ is not the zero map, then φ sends 1 to 1.

**How the definition helps.** The element e = φ(1) satisfies e² = e, so e(e − 1) = 0 and e is 0 or 1. If e = 0, then φ(r) = φ(r)φ(1) = 0 for every r, so φ is the zero map. The rule excludes targets such as ℤ × ℤ, where n ↦ (n, 0) sends 1 to (1, 0) (our own).

**Paper or page:** [Ring Homomorphism from Ring with Unity to Integral Domain Preserves Unity](https://proofwiki.org/wiki/Ring_Homomorphism_from_Ring_with_Unity_to_Integral_Domain_Preserves_Unity). It says: “Let φ: R → D be a ring homomorphism such that ker φ ≠ R where ker φ denotes the kernel of φ.”

**Sources:**

- [ProofWiki, Ring Homomorphism from Ring with Unity to Integral Domain Preserves Unity](https://proofwiki.org/wiki/Ring_Homomorphism_from_Ring_with_Unity_to_Integral_Domain_Preserves_Unity)

### Excluding the zero ring makes local rings have one maximal ideal

**Remember:** A local ring has exactly one maximal ideal (excluding 0 = 1), so non-units form an ideal.

*Rules out counterexamples.* Rank \#1120. MSC 13H99 (Local rings and semilocal rings), 14A15. arXiv math.AC, math.AG. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A local ring is a ring with exactly one maximal ideal. The zero ring, where 0 = 1, has no maximal ideal, so it is not local.

**Problem.** A ring is local exactly when its spectrum has exactly one closed point. It is also local exactly when it is not the zero ring and, for each x, x or 1 − x is a unit.

**How the definition helps.** Closed points of the spectrum are the maximal ideals, and the zero ring has none, so it must be excluded from both tests (our own). With one maximal ideal, x and 1 − x cannot both lie in it, since their sum is 1 (our own). Two distinct maximal ideals sum to the whole ring, giving a nonunit x in one with 1 − x a nonunit in the other (our own).

**Paper or page:** [Stacks Project, Algebra, Lemma 10.18.3](https://stacks.math.columbia.edu/tag/00E9). It says: “The following are equivalent: (1) R is a local ring, (2) Spec(R) has exactly one closed point, … (4) R is not the zero ring and for every x ∈ R either x or 1 − x is invertible”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 00E9 (Algebra, Lemma 10.18.3)](https://stacks.math.columbia.edu/tag/00E9)

### Finitely many maximal ideals split R/J(R) into a finite product of fields

**Remember:** Having finitely many maximal ideals lets the Chinese remainder theorem split R/J(R) into a finite product of fields.

*True by definition.* Rank \#8729. MSC 13H99 (Local rings and semilocal rings), 13A15. arXiv math.AC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A commutative ring R is semilocal if it has only finitely many maximal ideals 𝔪<sub>1</sub>, …, 𝔪<sub>r</sub> (equivalently, R/J(R) is semisimple, where J(R) is the Jacobson radical).

**Problem.** For a commutative semilocal ring R with maximal ideals 𝔪<sub>1</sub>, …, 𝔪<sub>r</sub>, the quotient R/J(R) is isomorphic to the finite product of fields ∏ R/𝔪<sub>i</sub>, and every finitely generated projective module of constant local rank is free.

**How the definition helps.** Distinct maximal ideals are pairwise comaximal, so having finitely many lets the Chinese remainder theorem directly give R/(⋂ 𝔪<sub>i</sub>) ≅ ∏ R/𝔪<sub>i</sub> (our own). Lifting a basis from this finite product of fields via Nakayama's lemma over J(R) trivializes constant-rank projective modules (our own).

**Wikipedia:** [Semi-local ring](https://en.wikipedia.org/wiki/Semi-local_ring). It says: “In mathematics, a semi-local ring is a ring for which R/J(R) is a semisimple ring, where J(R) is the Jacobson radical of R. When R is a commutative ring, the converse implication is also true, and so the definition of semi-local for commutative rings is often taken to be "having finitely many maximal ideals".”

**Sources:**

- Matsumura, Commutative Ring Theory (1986)

### Compatible residue sequences construct p-adic integers with exact quotients

**Remember:** Defining ℤₚ as compatible sequences in ℤ/pᵏℤ makes ℤₚ/pⁿℤₚ ≅ ℤ/pⁿℤ and Hensel lifting immediate.

*True by definition. Confidence: medium.* Rank \#387. MSC 13J10 (Complete rings, completion), 11S99. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a prime p, a p-adic integer is a sequence of residues xₖ ∈ ℤ/pᵏℤ for k ≥ 1. Each xₖ₊₁ must reduce to xₖ modulo pᵏ, and ring operations act coordinatewise (our own).

**Problem.** Write ℤₚ for the ring of p-adic integers. For each n ≥ 1, the quotient ℤₚ/pⁿℤₚ is the ring ℤ/pⁿℤ of integers modulo pⁿ.

**How the definition helps.** Reduction modulo pⁿ reads the n-th term xₙ, and it is onto because any integer gives a compatible sequence (our own). If xₙ = 0, each xₙ₊ₖ is pⁿ times a well-defined residue modulo pᵏ, and these residues form a p-adic integer y with x = pⁿy (our own). So the kernel of reading xₙ is pⁿℤₚ (our own).

**nLab:** [p-adic integer](https://ncatlab.org/nlab/show/p-adic+integer). It says: “More abstractly, it is the limit lim ℤ/(pⁿ), in the category of (unital) rings”

**Sources:** none listed.

### Excluding infinitesimals embeds every Archimedean ordered field uniquely into ℝ

**Remember:** Requiring nx &gt; y for some n ∈ ℕ bans infinitesimals, embedding every Archimedean ordered field uniquely into ℝ.

*Rules out counterexamples.* Rank \#2889. MSC 13J25 (Ordered rings), 12J15. arXiv math.AC, math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An ordered ring or field is Archimedean if for every two positive elements x, y &gt; 0 there exists a positive integer n such that nx &gt; y.

**Problem.** Every Archimedean ordered field embeds as an ordered subfield of ℝ in a unique way (and ℝ is the unique Dedekind-complete ordered field up to unique isomorphism).

**How the definition helps.** The Archimedean axiom makes the rational subfield ℚ dense in the order topology: between any a &lt; b there is a rational p/q (our own). Sending each element x to the Dedekind cut {r ∈ ℚ : r &lt; x} then defines a unique order-preserving field embedding into ℝ, excluding nonstandard fields like ℝ(t) (our own).

**Wikipedia:** [Archimedean property](https://en.wikipedia.org/wiki/Archimedean_property). It says: “The property, as typically construed, states that given two positive numbers x and y, there is a positive integer n such that nx&gt;y. Roughly speaking, it is the property of having no infinitely large or infinitely small elements.”

**Sources:**

- Prestel, Lectures on Formally Real Fields (1984)

### Continuous ring operations make ideal closures ideals and completions rings

**Remember:** Requiring continuous addition and multiplication preserves identities under limits, so ideal closures remain ideals.

*True by definition.* Rank \#3966. MSC 13J20 (Global topological rings), 13J10. arXiv math.AC, math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A topological ring is a ring R endowed with a topology making addition (x, y) ↦ x + y, negation x ↦ −x, and multiplication (x, y) ↦ xy continuous maps.

**Problem.** In a topological ring, the closure of any ideal (or subring) is again an ideal (or subring), and the Cauchy completion of a ring with a linear ideal topology inherits a canonical topological ring structure.

**How the definition helps.** By continuity, the image of Ī × Ī under addition and R × Ī under multiplication stays inside the closure of I + I ⊆ I and RI ⊆ I (our own). Likewise, continuous operations extend uniquely from a dense subring to its completion (our own).

**Wikipedia:** [Topological ring](https://en.wikipedia.org/wiki/Topological_ring). It says: “In mathematics, a topological ring is a ring R that is also a topological space such that both the addition and the multiplication are continuous as maps R×R→R where R×R carries the product topology. This means R is an additive topological group and a multiplicative topological semigroup.”

**Sources:**

- Warner, Topological Rings (1993)

### Descending chains split every finite commutative ring into local rings

**Remember:** Descending chains on ideals hold in every finite commutative ring, splitting it uniquely into finite local rings.

*True by definition.* Rank \#3761. MSC 13M05 (Structure of finite commutative rings), 13E10. arXiv math.AC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A commutative ring is Artinian if it satisfies the descending chain condition on ideals: every descending chain I<sub>1</sub> ⊇ I<sub>2</sub> ⊇ ⋯ stabilizes. Every finite commutative ring is automatically Artinian.

**Problem.** Every commutative Artinian ring — and in particular every finite commutative ring — is uniquely a finite direct product of Artinian local rings.

**How the definition helps.** Descending chains force every prime ideal to be maximal, leave only finitely many maximal ideals 𝔪<sub>1</sub>, …, 𝔪<sub>r</sub>, and make their intersection nilpotent so (⋂ 𝔪<sub>i</sub>)ᵏ = 0 (our own). Since powers 𝔪<sub>i</sub>ᵏ are pairwise comaximal, the Chinese remainder theorem immediately splits R ≅ ∏ R/𝔪<sub>i</sub>ᵏ into finite local rings (our own).

**Wikipedia:** [Artinian ring](https://en.wikipedia.org/wiki/Artinian_ring). It says: “In mathematics, specifically abstract algebra, an Artinian ring (sometimes Artin ring) is a ring that satisfies the descending chain condition on (one-sided) ideals; that is, there is no infinite descending sequence of ideals. Artinian rings are named after Emil Artin, who first discovered that the descending chain condition for ideals simultaneously generalizes finite rings and rings that are finite-dimensional vector spaces over fields.”

**Sources:**

- McDonald, Finite Rings with Identity (1974)

### Primitive roots classify exactly when (ℤ/nℤ)× is cyclic

**Remember:** A primitive root mod n generates (ℤ/nℤ)×, classifying cyclic unit groups of ℤ/nℤ as n = 1, 2, 4, pᵏ, 2pᵏ.

*True by definition.* Rank \#3879. MSC 13M05 (Structure of finite commutative rings), 11A07. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A primitive root modulo n is an element g ∈ (ℤ/nℤ)× whose powers generate the entire multiplicative group of units modulo n.

**Problem.** Gauss's theorem: the unit group (ℤ/nℤ)× of the finite ring ℤ/nℤ is cyclic (admits a primitive root) if and only if n is 1, 2, 4, pᵏ, or 2pᵏ for an odd prime p.

**How the definition helps.** The Chinese remainder theorem splits (ℤ/nℤ)× into prime-power factors (ℤ/pᵏℤ)×, and a product of even-order groups cannot be cyclic when two factors have even order (our own). For odd prime powers, lifting a generator of 𝔽<sub>p</sub>× via binomial expansion gives a generator modulo pᵏ, whereas 2ᵏ for k ≥ 3 has noncyclic 2-torsion (our own).

**Wikipedia:** [Primitive root modulo n](https://en.wikipedia.org/wiki/Primitive_root_modulo_n). It says: “An equivalent characterization is that g is a primitive root modulo n if and only if g is a generator of the multiplicative group of integers modulo n. Specifically, a primitive root exists modulo n if and only if n is 4, pk or 2pk for some odd prime number p and some k ≥ 0.”

**Sources:**

- Ireland &amp; Rosen, A Classical Introduction to Modern Number Theory (1990)

### Nilpotence of the maximal ideal splits a finite local ring into units and nilpotents

**Remember:** Calling x nilpotent when xⁿ = 0 partitions every finite local ring cleanly into units and its nilpotent maximal ideal.

*True by definition.* Rank \#715. MSC 13M05 (Structure of finite commutative rings), 13A15. arXiv math.AC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An element x of a ring R is nilpotent if xⁿ = 0 for some positive integer n. In a finite commutative local ring (R, 𝔪), the maximal ideal 𝔪 is nilpotent (𝔪ᵏ = 0 for some k).

**Problem.** In a finite commutative local ring (R, 𝔪), every element is either a unit or nilpotent, the order \|R\| is a prime power pⁿ, and the group of units has order (\|R/𝔪\| − 1)\|𝔪\|.

**How the definition helps.** By finiteness, the descending chain 𝔪 ⊇ 𝔪² ⊇ ⋯ stabilizes at 𝔪ᵏ = 𝔪ᵏ⁺¹, and Nakayama's lemma forces 𝔪ᵏ = 0 (our own). Thus every nonunit in 𝔪 is nilpotent, while every element outside 𝔪 is a unit, giving exact cardinality and prime-power characteristic at once (our own).

**Wikipedia:** [Nilpotent](https://en.wikipedia.org/wiki/Nilpotent). It says: “In mathematics, an element x of a ring R is called nilpotent if there exists some positive integer n such that xn=0. The smallest such n is called the index of nilpotency or the degree of nilpotency of x.”

**Sources:**

- McDonald, Finite Rings with Identity (1974)

### Permutation polynomials characterize polynomial bijections on finite rings

**Remember:** A polynomial inducing a bijection x ↦ g(x) on a finite ring satisfies simple derivative and power-sum tests.

*Makes the theorem clean to state or prove.* Rank \#11975. MSC 13M10 (Polynomials and finite commutative rings). arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A permutation polynomial over a finite commutative ring R is a polynomial g ∈ R\[x\] such that the evaluation map x ↦ g(x) is a bijection from R to itself.

**Problem.** Over 𝔽<sub>q</sub>, every permutation is realized by a unique polynomial of degree &lt; q (characterized by Hermite's criterion), and over ℤ/pⁿℤ (n ≥ 2) a polynomial is a permutation polynomial iff it permutes 𝔽<sub>p</sub> and has nonvanishing derivative mod p.

**How the definition helps.** Focusing on the induced map rather than formal equality lets Hensel lifting reduce surjectivity and injectivity modulo pⁿ to the residue field 𝔽<sub>p</sub> plus the nonvanishing derivative condition g′(a) ≢ 0 mod p (our own). Over 𝔽<sub>q</sub>, Lagrange interpolation represents every function as a polynomial, linking finite permutations directly to polynomial algebra (our own).

**Wikipedia:** [Permutation polynomial](https://en.wikipedia.org/wiki/Permutation_polynomial). It says: “a permutation polynomial (for a given ring) is a polynomial that acts as a permutation of the elements of the ring, i.e. the map x ↦ g(x) is a bijection.”

**Sources:**

- R. Lidl and H. Niederreiter, Finite Fields (1983)
- W. Nöbauer, Über Permutationspolynome und Permutationsfunktionen für Primzahlpotenzen (1965)

### Equipping a ring with derivations makes ker(∂) a subring of constants

**Remember:** A differential ring pairs a ring with an additive Leibniz derivation ∂, automatically making ker(∂) a subring of constants.

*True by definition.* Rank \#1481. MSC 13N15 (Derivations and commutative rings), 12H05. arXiv math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A differential ring (R, ∂) is a commutative ring equipped with an additive map ∂: R → R obeying the Leibniz rule ∂(ab) = ∂(a)b + a∂(b). Its constants are the elements c ∈ R with ∂(c) = 0.

**Problem.** The constants of a differential ring form a subring (and a subfield if R is a differential field), and every derivation extends uniquely to any localization S⁻¹R by the quotient rule.

**How the definition helps.** If ∂(a) = ∂(b) = 0, additivity and the Leibniz rule immediately give ∂(a − b) = 0 and ∂(ab) = 0, while ∂(1) = ∂(1·1) = 2∂(1) forces ∂(1) = 0 (our own). Applying the product rule to s · (a/s) = a forces ∂(a/s) = (s∂(a) − a∂(s))/s², fixing localization uniquely (our own).

**Wikipedia:** [Differential algebra](https://en.wikipedia.org/wiki/Differential_algebra). It says: “More specifically, differential algebra refers to the theory introduced by Joseph Ritt in 1950, in which differential rings, differential fields, and differential algebras are rings, fields, and algebras equipped with finitely many derivations.”

**Sources:**

- Kaplansky, An Introduction to Differential Algebra (1957)

### Gröbner bases generate the leading ideal, making division remainders unique

**Remember:** When leading monomials of G generate the leading ideal of I, division by G leaves unique remainders.

*True by definition.* Rank \#293. MSC 13P10 (Gröbner bases; other bases for ideals and modules (e.g., Janet and border bases)), 13A15, 14Q20. arXiv math.AG, math.AC. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Fix a monomial order on polynomials over a field. A Gröbner basis of an ideal I is a finite subset G of I whose leading monomials control those of I. That is, the leading monomial of every nonzero member of I is divisible by the leading monomial of some member of G.

**Problem.** Division by a Gröbner basis gives the same remainder for every polynomial in a given class modulo I. The monomials not divisible by any basis leading monomial give a vector space basis of the quotient.

**How the definition helps.** Two remainders of the same class differ by a member of I. No monomial of that difference is divisible by a leading monomial of G, so the definition makes the difference 0 (our own). Division puts every class in the span of the surviving monomials, and this uniqueness makes them independent (our own).

**Wikipedia:** [Gröbner basis](https://en.wikipedia.org/wiki/Gr%C3%B6bner_basis). It says: “the monomials that are irreducible by G form a basis of the F-vector space R/I.”

**Sources:**

- [Bruno Buchberger, 1965 doctoral thesis, English translation in Journal of Symbolic Computation 41 (2006), pp. 475–511.](https://doi.org/10.1016/j.jsc.2005.09.007)

### Hensel lifting raises coprime factorizations mod p to arbitrary prime powers

**Remember:** Coprime factors f ≡ gh (mod p) with sg + th ≡ 1 lift uniquely mod pᵏ, reducing integer factoring to modular factoring.

*Makes the theorem clean to state or prove.* Rank \#3837. MSC 13P05 (Polynomials, factorization in commutative rings), 12D05. arXiv cs.SC, math.AC. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Hensel lifting starts from a factorization f ≡ g<sub>1</sub> h<sub>1</sub> (mod p) with Bézout cofactors s<sub>1</sub> g<sub>1</sub> + t<sub>1</sub> h<sub>1</sub> ≡ 1 (mod p) and iteratively updates (g<sub>k</sub>, h<sub>k</sub>) to satisfy f ≡ g<sub>k</sub> h<sub>k</sub> (mod pᵏ) (or quadratically mod p<sup>2ᵏ</sup>).

**Problem.** Every coprime factorization of a monic (or primitive) integer polynomial modulo a prime p lifts uniquely to a factorization modulo pᵏ for every k ≥ 1 (and in ℤ<sub>p</sub>\[x\]), powering the Berlekamp–Zassenhaus algorithm for factoring in ℤ\[x\].

**How the definition helps.** Bézout's identity s g + t h ≡ 1 solves the linearized correction equation g Δh + h Δg ≡ (f − gh)/pᵏ (mod p) uniquely at every step (our own). Once pᵏ exceeds twice the Mignotte coefficient bound, true integer factors are recovered directly from subsets of the lifted modular factors (our own).

**Wikipedia:** [Hensel's lemma](https://en.wikipedia.org/wiki/Hensel%27s_lemma). It says: “More generally, if a polynomial factors modulo p into two coprime polynomials, this factorization can be lifted to a factorization modulo any higher power of p (the case of roots corresponds to the case of degree 1 for one of the factors). By passing to the "limit" (in fact this is an inverse limit) when the power of p tends to infinity, it follows that a root or a factorization modulo p can be lifted to a root or a factorization over the p-adic integers.”

**Sources:**

- von zur Gathen &amp; Gerhard, Modern Computer Algebra (2013)

### S-polynomials cancel pairwise leading terms to give Buchberger's test

**Remember:** Canceling pairwise leading terms via S-polynomials tests whether a basis is Gröbner in finitely many checks.

*Makes the theorem clean to state or prove.* Rank \#6601. MSC 13P10 (Gröbner bases; other bases for ideals and modules (e.g., Janet and border bases)). arXiv math.AG. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The S-polynomial of two nonzero polynomials f and g is uf − vg. Here u and v are the terms, scalars times monomials, that turn both leading terms into the least common multiple of the two leading monomials.

**Problem.** A finite list of nonzero polynomials is a Gröbner basis of its ideal exactly when every pair’s S-polynomial reduces to zero by the list.

**How the definition helps.** A sum ∑ hᵢgᵢ whose greatest terms cancel splits into pairwise cancellations, each a multiple of an S-polynomial (our own). If every S-polynomial reduces to zero, such a sum can be rewritten until no cancellation occurs (our own). Then each leading monomial in the ideal is divisible by one from the list (our own). The converse holds because division by a Gröbner basis leaves remainder zero on its ideal (our own).

**Wikipedia:** [Gröbner basis](https://en.wikipedia.org/wiki/Gr%C3%B6bner_basis). It says: “This polynomial, called S-polynomial by Buchberger, is the difference of the one-step reductions of the least common multiple x²y of the leading monomials of g₁ and g₂”

**Sources:**

- [Bruno Buchberger, 1965 doctoral thesis, English translation in Journal of Symbolic Computation 41 (2006), pp. 475–511.](https://doi.org/10.1016/j.jsc.2005.09.007)

### The Berlekamp subalgebra turns finite-field factoring into linear algebra

**Remember:** The kernel of g ↦ g<sup>q</sup> − g in 𝔽<sub>q</sub>\[x\]/(f) counts irreducible factors by dimension and splits f via gcd(f, g − c).

*Makes the theorem clean to state or prove.* Rank \#4168. MSC 13P05 (Polynomials, factorization in commutative rings), 11T06. arXiv cs.SC, math.NT. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a square-free polynomial f ∈ 𝔽<sub>q</sub>\[x\] of degree n, the Berlekamp subalgebra of R = 𝔽<sub>q</sub>\[x\]/(f) consists of all g ∈ R satisfying g<sup>q</sup> ≡ g (mod f), i.e., the nullspace of 𝒬 − I where 𝒬 is the matrix of the Frobenius map g ↦ g<sup>q</sup>.

**Problem.** The dimension of the Berlekamp subalgebra equals the number r of distinct irreducible factors of f over 𝔽<sub>q</sub>, and every nonconstant g in it splits f nontrivially via f = ∏<sub>c ∈ 𝔽<sub>q</sub></sub> gcd(f, g − c).

**How the definition helps.** By the Chinese remainder theorem, R ≅ ∏ 𝔽<sub>q</sub>\[x\]/(f<sub>i</sub>) is a product of r finite fields, where solutions of z<sup>q</sup> = z are precisely the r-tuple of constants 𝔽<sub>q</sub>ʳ (our own). Gaussian elimination finds a basis of ker(𝒬 − I), and nonconstant basis vectors take different values in different factors, splitting f by gcds (our own).

**Wikipedia:** [Berlekamp's algorithm](https://en.wikipedia.org/wiki/Berlekamp%27s_algorithm). It says: “These polynomials form a subalgebra of R (which can be considered as an n-dimensional vector space over 𝔽q), called the Berlekamp subalgebra. Consequently, a polynomial g(x)∈R is in the Berlekamp subalgebra if and only if g(𝒬−I)=0 (where I is the n×n identity matrix), i.e. if and only if it is in the null space of 𝒬−I.”

**Sources:**

- Berlekamp, Factoring polynomials over finite fields (1967)

### Elimination orders let a Gröbner basis keep only the desired variables

**Remember:** Ranking monomials with eliminated variables above kept-variable ones restricts a Gröbner basis to the elimination ideal.

*Makes the theorem clean to state or prove.* Rank \#1431. MSC 13P10 (Gröbner bases; other bases for ideals and modules (e.g., Janet and border bases)), 13A15. arXiv math.AG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Split the variables into removed variables and kept variables. An elimination order is a monomial order that ranks every monomial containing a removed variable above every monomial in the kept variables alone.

**Problem.** Let G be a Gröbner basis over a field of an ideal I, for an elimination order. The members of G in the kept variables alone form a Gröbner basis of the polynomials in I that use only kept variables.

**How the definition helps.** Every nonzero f in I that uses only kept variables has its leading monomial divisible by that of some g ∈ G (our own). So the leading monomial of g uses only kept variables. Every other monomial of g is smaller, so by the elimination order it uses only kept variables too (our own).

**Wikipedia:** [Gröbner basis](https://en.wikipedia.org/wiki/Gr%C3%B6bner_basis). It says: “G ∩ K\[Y\] is a Gröbner basis of I ∩ K\[Y\]”

**Sources:** none listed.

### Taking gcd(f, f') strips repeated factors to reduce factoring to square-free parts

**Remember:** A polynomial is square-free iff gcd(f, f') = 1, letting Euclidean gcds separate repeated factors without factoring.

*True by definition.* Rank \#4259. MSC 13P05 (Polynomials, factorization in commutative rings), 12D05, 26C05. arXiv cs.SC, math.AC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A univariate polynomial f over a field is square-free if it has no repeated roots in an algebraic closure. Its square-free decomposition writes f = ∏<sub>k=1</sub>ⁿ a<sub>k</sub>ᵏ with pairwise coprime square-free factors a<sub>k</sub>.

**Problem.** In characteristic 0 (and over finite fields using p-th roots), f is square-free if and only if gcd(f, f') = 1, and repeated gcd computations with formal derivatives compute the full square-free decomposition in polynomial time without factoring.

**How the definition helps.** By the product rule, if pᵏ divides f then p<sup>k−1</sup> divides f', so dividing f by gcd(f, f') drops every multiplicity by 1 (our own). Iterating this gcd step isolates each multiplicity layer a<sub>k</sub> purely via Euclidean arithmetic before any irreducible factoring begins (our own).

**Wikipedia:** [Square-free polynomial](https://en.wikipedia.org/wiki/Square-free_polynomial). It says: “The product rule implies that, if p2 divides f, then p divides the formal derivative f ′ of f. The converse is also true and hence, f is square-free if and only if 1 is a greatest common divisor of the polynomial and its derivative. A square-free decomposition or square-free factorization of a polynomial is a factorization into powers of square-free polynomials”

**Sources:**

- von zur Gathen &amp; Gerhard, Modern Computer Algebra (2013)

### Making reduced Gröbner bases monic gives every ideal one canonical basis

**Remember:** Requiring monic leading terms and inter-reduced tails gives each ideal one unique reduced Gröbner basis per order.

*Rules out counterexamples.* Rank \#2613. MSC 13P10 (Gröbner bases; other bases for ideals and modules (e.g., Janet and border bases)). arXiv math.AC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A Gröbner basis of an ideal, for a fixed monomial order over a field k, is reduced if it meets two conditions. Each member has leading coefficient 1. No monomial of any member is divisible by the leading monomial of another member.

**Problem.** For a fixed monomial ordering, each ideal of k\[x₁, …, xₙ\] has exactly one reduced Gröbner basis. So two ideals are equal exactly when they have the same reduced Gröbner basis.

**How the definition helps.** The leading monomials of a reduced basis are the minimal generators of the leading monomial ideal, so they depend only on the ideal (our own). Each member is its leading monomial minus that monomial’s unique remainder, so it is fixed too (our own). Without leading coefficient 1, {x} and {2x} both qualify for (x) over ℚ (our own).

**Wikipedia:** [Gröbner basis](https://en.wikipedia.org/wiki/Gr%C3%B6bner_basis). It says: “All reduced Gröbner bases of an ideal (for a fixed monomial ordering) are equal. It follows that two ideals are equal if and only if they have the same reduced Gröbner basis.”

**Sources:**

- [B. Buchberger, Bruno Buchberger's PhD thesis 1965: An algorithm for finding the basis elements of the residue class ring of a zero dimensional polynomial ideal, Journal of Symbolic Computation (2006), English translation](https://doi.org/10.1016/j.jsc.2005.09.007)

### Standard monomials form a quotient basis and give the Hilbert function

**Remember:** Monomials outside the leading ideal of I give a vector-space basis of k\[x\]/I, directly counting its Hilbert function.

*Makes the theorem clean to state or prove.* Rank \#6035. MSC 13P10 (Gröbner bases; other bases for ideals and modules (e.g., Janet and border bases)), 14A10. arXiv math.AG. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Fix a monomial order, so that each nonzero polynomial has a leading monomial, its greatest one. The standard monomials of an ideal I are the monomials not divisible by the leading monomial of any nonzero polynomial in I.

**Problem.** Let I be a homogeneous ideal in a polynomial ring over a field. For any monomial order, the degree-d part of the quotient by I has dimension equal to the number of standard monomials of degree d.

**How the definition helps.** No nonzero combination of standard monomials lies in I, because its leading monomial is standard (our own). Division by a Gröbner basis rewrites every polynomial modulo I as such a combination, so the standard monomials give a basis of the quotient (our own). For a homogeneous ideal the quotient splits by degree, and the standard monomials of degree d give a basis of the degree-d part (our own).

**Wikipedia:** [Gröbner basis](https://en.wikipedia.org/wiki/Gr%C3%B6bner_basis). It says: “dᵢ is the number of monomials of degree i that are not multiple of any leading monomial in the Gröbner basis.”

**Sources:** none listed.

### Root differences make resultants detect common roots and multiply

**Remember:** Defining res(A, B) as aᵉbᵈ ∏(λ − μ) makes vanishing test common roots and res(A, BC) = res(A, B)res(A, C) immediate.

*True by definition.* Rank \#2157. MSC 13P15 (Solving polynomial systems; resultants), 12E05. arXiv math.AC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Let A and B be polynomials over a field, of positive degrees d and e, with leading coefficients a and b. Their resultant is aᵉbᵈ times the product of all differences λ − μ, for λ a root of A and μ a root of B. The roots are listed with multiplicity in a field where both polynomials split.

**Problem.** The resultant res(A, B) is zero exactly when A and B have a common root in a field where both split. For nonconstant C over the same base field, res(A, BC) = res(A, B) res(A, C).

**How the definition helps.** A product of differences is zero exactly when some root is shared. The roots of BC are those of B together with those of C, so the product for BC splits into the two products. The powers of the leading coefficients match, because degrees add and leading coefficients multiply. The work is showing this equals the Sylvester determinant; taking the product as the definition is our own framing.

**Wikipedia:** [Resultant](https://en.wikipedia.org/wiki/Resultant). It says: “The resultant of two polynomials with coefficients in an integral domain is zero if and only if they have a common root in an algebraically closed field containing the coefficients.”

**Sources:** none listed.

### The Sylvester determinant puts the resultant in the polynomial ideal

**Remember:** Viewing the Sylvester matrix as (U, V) ↦ AU + BV lets the adjugate write res(A, B) = AU + BV inside the ideal (A, B).

*True by definition.* Rank \#5885. MSC 13P15 (Solving polynomial systems; resultants). arXiv math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let A and B be polynomials of positive degrees d and e over a commutative ring with identity. Their Sylvester matrix is the matrix of the map (U, V) ↦ AU + BV in the monomial bases. Here U has degree below e and V has degree below d, and the resultant is the determinant.

**Problem.** The resultant equals AU + BV for some U of degree below e and V of degree below d, allowing zero polynomials.

**How the definition helps.** The adjugate satisfies S·adj(S) = det(S)·I, so det(S) times any coefficient vector lies in the image of S. Taking the vector of the constant 1 gives AU + BV = res(A, B) (our own).

**Wikipedia:** [Resultant](https://en.wikipedia.org/wiki/Resultant). It says: “the resultant of two polynomials belongs to the ideal generated by these polynomials.”

**Sources:** none listed.

### The resultant with the derivative gives the discriminant detecting multiple roots

**Remember:** Up to sign and leading power, the discriminant equals Res(f, f′), vanishing iff f has a repeated root.

*True by definition.* Rank \#6638. MSC 13P15 (Solving polynomial systems; resultants), 12D05. arXiv math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a monic complex polynomial f with roots r₁, …, rₙ listed with repetition, the discriminant is the product of (rᵢ − rⱼ)² over pairs i &lt; j. The resultant of f and g is the product of the values g(rᵢ).

**Problem.** Let f be monic of degree n ≥ 2 over the complex numbers. Its discriminant equals the resultant of f and f′ times (−1) raised to n(n − 1)/2.

**How the definition helps.** By the product rule, f′(rᵢ) is the product of rᵢ − rⱼ over all j ≠ i. So the product of all f′(rᵢ) uses each pair in both orders, giving the discriminant times one sign −1 for each of the n(n − 1)/2 pairs (our own).

**Wikipedia:** [Resultant](https://en.wikipedia.org/wiki/Resultant). It says: “a₀⁻¹ (−1)⁽ⁿ⁽ⁿ⁻¹⁾⁄²⁾ resₓ(f(x), f′(x))”

**Sources:** none listed.

### Irredundant primary decompositions have uniquely determined primes

**Remember:** A primary ideal Q forces xy ∈ Q, x ∉ Q ⇒ yⁿ ∈ Q; irredundant intersections fix their prime radicals uniquely.

*Rules out counterexamples.* Rank \#768. MSC 13A15 (Ideals and multiplicative ideal theory in commutative rings), 13E05. arXiv math.AC. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A primary ideal Q is a proper ideal in which xy ∈ Q and x ∉ Q force yⁿ ∈ Q for some n &gt; 0. A primary decomposition, a finite intersection of primary ideals, is irredundant if no component can be deleted and the component radicals are distinct.

**Problem.** In a commutative Noetherian ring every proper ideal has an irredundant primary decomposition. Its component radicals depend only on the ideal, as do the components corresponding to minimal primes.

**How the definition helps.** Irredundancy removes spare components such as (x, y) in (x) = (x) ∩ (x, y) over k\[x, y\], which would add the extra prime (x, y) (our own). Lasker–Noether gives existence, and the uniqueness theorems fix the radicals and the components at minimal primes (our own).

**Wikipedia:** [Primary decomposition](https://en.wikipedia.org/wiki/Primary_decomposition). It says: “Removing any of the Qᵢ changes the intersection”

**Sources:**

- [E. Lasker, Zur Theorie der Moduln und Ideale, Mathematische Annalen 60 (1905) 20–116](https://doi.org/10.1007/BF01447495)
- [E. Noether, Idealtheorie in Ringbereichen, Mathematische Annalen 83 (1921) 24–66](https://doi.org/10.1007/BF01464225)

### Fractional ideals turn Dedekind domain ideals into an abelian group

**Remember:** Allowing a single denominator turns nonzero ideals into invertible fractional ideals forming a group.

*Makes the theorem clean to state or prove.* Rank \#867. MSC 13A15 (Ideals and multiplicative ideal theory in commutative rings), 13F05, 13G05. arXiv math.AC, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A fractional ideal of a domain R is an R-submodule I of the fraction field with a common denominator. That is, rI ⊆ R for some nonzero r in R. It is invertible if IJ = R for some fractional ideal J.

**Problem.** A domain is Dedekind, meaning every nonzero proper ideal is a product of prime ideals, exactly when every nonzero fractional ideal is invertible. These nonzero fractional ideals then form a group whose quotient by the nonzero principal fractional ideals is the class group.

**How the definition helps.** Inverses of ideals need denominators, and fractional ideals allow them: the inverse of I is the set of fractions x with xI ⊆ R (our own). Once every nonzero fractional ideal is invertible, the group follows, since multiplication is associative and commutative with identity R (our own). The equivalence with Dedekind domains is a standard theorem, which this definition makes statable.

**Wikipedia:** [Fractional ideal](https://en.wikipedia.org/wiki/Fractional_ideal), [Ideal class group](https://en.wikipedia.org/wiki/Ideal_class_group). It says: “An integral domain is a Dedekind domain if and only if every non-zero fractional ideal is invertible.”

**Sources:** none listed.

### Associated graded rings linearize local filtrations into graded cones

**Remember:** Summing successive quotients gr<sub>I</sub>(R) = ⊕ Iⁿ/Iⁿ⁺¹ turns filtered local ideals into homogeneous graded rings.

*Makes the theorem clean to state or prove.* Rank \#6330. MSC 13A30 (Associated graded rings of ideals (Rees ring, form ring), analytic spread and related topics), 13A02. arXiv math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The associated graded ring of a commutative ring R with respect to a proper ideal I is the graded ring gr<sub>I</sub>(R) = ⊕<sub>n ≥ 0</sub> Iⁿ/Iⁿ⁺¹, with multiplication induced from products in R. For an R-module M, gr<sub>I</sub>(M) = ⊕<sub>n ≥ 0</sub> IⁿM/Iⁿ⁺¹M is a graded module over gr<sub>I</sub>(R).

**Problem.** A Noetherian local ring (R, 𝔪) is regular if and only if its associated graded ring gr\_𝔪(R) is a polynomial ring over the residue field R/𝔪, and Hilbert–Samuel multiplicity equals the degree of gr\_𝔪(R).

**How the definition helps.** Passing to successive quotients Iⁿ/Iⁿ⁺¹ discards higher-order terms so leading forms multiply purely homogeneously, turning local geometry into projective tangent cones (our own). Lifting properties like regularity, Cohen–Macaulayness, or integral-domain behavior from gr<sub>I</sub>(R) back to R requires separatedness (⋂ Iⁿ = 0) and Nakayama's lemma (our own).

**Wikipedia:** [Associated graded ring](https://en.wikipedia.org/wiki/Associated_graded_ring). It says: “In mathematics, the associated graded ring of a ring R with respect to a proper ideal I is the graded ring: grIR=⨁n=0∞In/In+1.”

**Sources:**

- M. F. Atiyah &amp; I. G. Macdonald, Introduction to Commutative Algebra (1969), Ch. 10

### Pseudoreflection groups make invariant rings polynomial algebras

**Remember:** Pseudoreflections (finite-order maps fixing a hyperplane) characterize finite groups with polynomial invariants.

*Rules out counterexamples.* Rank \#4460. MSC 13A50 (Actions of groups on commutative rings; invariant theory), 20F55. arXiv math.AC, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A pseudoreflection on a finite-dimensional complex vector space V is a linear transformation of finite order whose fixed-point subspace has codimension 1. A finite subgroup G ⊆ GL(V) acts on the polynomial ring S = Sym(V\*), with invariant subring S<sup>G</sup>.

**Problem.** For a finite group G acting linearly on a complex vector space V (or in the non-modular case where \|G\| is invertible), the invariant ring S<sup>G</sup> is a polynomial ring if and only if G is generated by pseudoreflections (Chevalley–Shephard–Todd theorem).

**How the definition helps.** Each pseudoreflection contributes a single linear factor dividing g(f) − f, forcing the ideal generated by positive-degree invariants to act cleanly on homogeneous generators so S is free over S<sup>G</sup> (our own). Non-reflection groups such as {±I} on ℂ² produce singular quotient rings like ℂ\[x², xy, y²\] that cannot be polynomial (our own).

**Wikipedia:** [Chevalley–Shephard–Todd theorem](https://en.wikipedia.org/wiki/Chevalley%E2%80%93Shephard%E2%80%93Todd_theorem). It says: “the Chevalley–Shephard–Todd theorem in invariant theory of finite groups states that the ring of invariants of a finite group acting on a complex vector space is a polynomial ring if and only if the group is generated by pseudoreflections.”

**Sources:**

- C. Chevalley, Invariants of finite groups generated by reflections, Amer. J. Math. 77 (1955)

### The Rees algebra turns the Artin–Rees lemma into Hilbert's basis theorem

**Remember:** Packing powers Iⁿ into R\[It\] = ⊕ Iⁿtⁿ makes R\[It\] Noetherian, turning Artin–Rees into finite generation.

*Makes the theorem clean to state or prove.* Rank \#6717. MSC 13A30 (Associated graded rings of ideals (Rees ring, form ring), analytic spread and related topics), 13E05. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Rees algebra of an ideal I in a commutative ring R is the graded subring R\[It\] = ⊕<sub>n ≥ 0</sub> Iⁿtⁿ ⊆ R\[t\]. For an R-module M, the Rees module is ⊕<sub>n ≥ 0</sub> IⁿMtⁿ.

**Problem.** If R is Noetherian and N ⊆ M are finitely generated R-modules, then there exists k such that IⁿM ∩ N = I<sup>n−k</sup>(IᵏM ∩ N) for all n ≥ k (Artin–Rees lemma), implying Krull's intersection theorem and exactness of I-adic completion.

**How the definition helps.** Because I is finitely generated, R\[It\] is a finitely generated R-algebra and hence Noetherian by Hilbert's basis theorem (our own). The submodule ⊕ (IⁿM ∩ N)tⁿ of the finite Rees module ⊕ IⁿMtⁿ is therefore finitely generated in degrees ≤ k, which translates degree by degree into the Artin–Rees formula (our own).

**Wikipedia:** [Rees algebra](https://en.wikipedia.org/wiki/Rees_algebra). It says: “the Rees algebra or Rees ring of an ideal I in a commutative ring R is defined to be R\[It\] = ⨁<sub>n=0</sub><sup>∞</sup> Iⁿtⁿ ⊆ R\[t\]. Assume R is Noetherian; then R\[It\] is also Noetherian.”

**Sources:**

- D. Rees, Two classical theorems of ideal theory (1956)
- M. F. Atiyah and I. G. Macdonald, Introduction to Commutative Algebra (1969)

### Jacobson rings extend the Nullstellensatz to all affine algebras

**Remember:** Requiring every prime to intersect maximal ideals passes to affine algebras and lifts maximal preimages.

*Makes the theorem clean to state or prove.* Rank \#7636. MSC 13A15 (Ideals and multiplicative ideal theory in commutative rings), 13B10. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A commutative ring is a Jacobson ring (or Hilbert ring) if every prime ideal is an intersection of maximal ideals.

**Problem.** Every finitely generated commutative algebra S over a Jacobson ring R is a Jacobson ring. The preimage in R of every maximal ideal of S is a maximal ideal of R.

**How the definition helps.** The definition is one property that both R and S can have, so the theorem can be proved one variable at a time (our own). The main step is that R\[x\] is a Jacobson ring when R is, and quotients of Jacobson rings are Jacobson rings (our own). When R is a field, this is Hilbert’s Nullstellensatz: every prime ideal of a finitely generated algebra is an intersection of maximal ideals.

**Wikipedia:** [Jacobson ring](https://en.wikipedia.org/wiki/Jacobson_ring). It says: “A general form of the Nullstellensatz states that if R is a Jacobson ring, then so is any finitely generated R-algebra S.”

**Sources:**

- [O. Goldman, Hilbert rings and the Hilbert Nullstellensatz, Mathematische Zeitschrift 54 (1951) 136–140](https://doi.org/10.1007/BF01179855)
- [W. Krull, Jacobsonsche Ringe, Hilbertscher Nullstellensatz, Dimensionstheorie, Mathematische Zeitschrift 54 (1951) 354–387](https://doi.org/10.1007/BF01238035)

### A Reynolds operator makes invariant rings of reductive groups finitely generated

**Remember:** An invariant projection obeying R(R(φ)ψ) = R(φ)R(ψ) pulls ideal generation back from A to A<sup>G</sup> (Hilbert finiteness).

*Makes the theorem clean to state or prove.* Rank \#7929. MSC 13A50 (Actions of groups on commutative rings; invariant theory). arXiv math.AC, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a group G acting on a commutative algebra A, a Reynolds operator is a G-equivariant linear projection R: A → A<sup>G</sup> onto the invariant subring satisfying R(1) = 1 and the A<sup>G-module</sup> rule R(f·g) = f·R(g) for all f ∈ A<sup>G</sup> and g ∈ A.

**Problem.** If a group G acts rationally on a finitely generated graded algebra A with a Reynolds operator (for instance any finite group in coprime characteristic or reductive group in char 0), then the invariant ring A<sup>G</sup> is finitely generated (Hilbert's finiteness theorem).

**How the definition helps.** By Hilbert's basis theorem, the ideal I = A·(A<sup>G</sup>)\_+ generated in A by positive-degree invariants is generated by finitely many homogeneous invariants f₁, …, f<sub>m</sub> (our own). Applying the Reynolds operator to any relation g = ∑ hᵢfᵢ pulls coefficients into A<sup>G</sup> via g = R(g) = ∑ R(hᵢ)fᵢ, so f₁, …, f<sub>m</sub> generate A<sup>G</sup> as an algebra (our own).

**Wikipedia:** [Reynolds operator](https://en.wikipedia.org/wiki/Reynolds_operator). It says: “In invariant theory a Reynolds operator R is usually a linear operator satisfying R(R(ϕ)ψ) = R(ϕ)R(ψ) for all ϕ, ψ and R(1) = 1”

**Sources:**

- D. Hilbert, Über die Theorie der algebraischen Formen (1890)
- B. Sturmfels, Algorithms in Invariant Theory (1993)

### Symmetric algebras as free commutative algebras turn sums into tensor products

**Remember:** Sym(M) universally receives linear maps from M into commutative algebras, forcing Sym(M ⊕ N) ≅ Sym(M) ⊗ Sym(N).

*True by definition. Confidence: medium.* Rank \#2749. MSC 13A02 (Graded rings), 15A69. arXiv math.AC. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a module M over a commutative ring R, the symmetric algebra Sym(M) is the free commutative R-algebra on M. That is, every R-linear map from M to a commutative R-algebra A extends uniquely to an algebra map Sym(M) → A.

**Problem.** For modules M and N, Sym(M ⊕ N) is isomorphic to Sym(M) ⊗ Sym(N).

**How the definition helps.** Algebra maps out of Sym(M ⊕ N) are linear maps from M ⊕ N, which are pairs of linear maps from M and N (our own). Algebra maps out of Sym(M) ⊗ Sym(N) into a commutative algebra are pairs of algebra maps, hence the same pairs (our own). Two objects with the same mapping property are isomorphic (our own).

**nLab:** [symmetric algebra](https://ncatlab.org/nlab/show/symmetric+algebra). It says: “The symmetric algebra S V of a vector space is the free commutative algebra over V.”

**Sources:** none listed.

### Chevalley restriction identifies matrix invariants with symmetric functions

**Remember:** Conjugation on diagonal matrices acts via the Weyl group Sₙ, making invariant polynomials symmetric.

*Makes the theorem clean to state or prove.* Rank \#11023. MSC 13A50 (Actions of groups on commutative rings; invariant theory), 20G05, 20G20. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let T be a maximal torus of a group G and N the group of elements g with gTg<sup>−1</sup> = T. The Weyl group is the quotient N/T. For GL<sub>n</sub> with T the diagonal matrices, N consists of the matrices with exactly one nonzero entry in each row and each column. So N/T is the group S<sub>n</sub> of permutations of the n coordinate directions, and it acts on a diagonal matrix by reordering its entries.

**Problem.** Restriction to the diagonal matrices is an isomorphism from the polynomial functions on n × n complex matrices that are invariant under conjugation to the symmetric polynomials in n variables. This is the Chevalley restriction theorem for GL<sub>n</sub>.

**How the definition helps.** The Weyl group names the exact symmetry that remains on the diagonal. Conjugation by a permutation matrix reorders the diagonal entries, so the restriction of an invariant polynomial is symmetric (our own). Restriction is injective because the diagonalizable matrices are dense and each is conjugate to a diagonal matrix (our own). It is surjective because the coefficients of the characteristic polynomial restrict to the elementary symmetric polynomials, which generate all symmetric polynomials (our own). This is why a set of Satake parameters has no order (our own).

**Wikipedia:** [Chevalley restriction theorem](https://en.wikipedia.org/wiki/Chevalley_restriction_theorem). It says: “the Weyl group can be identified with the symmetric group acting on diagonal matrices by permutations”

**Sources:** none listed.

### Ring valuations are prime ideals paired with residue valuation rings

**Remember:** Allowing \|a\| = 0 on a prime 𝔭 makes a valuation on A equivalent to 𝔭 plus a valuation ring of Frac(A/𝔭).

*True by definition.* Rank \#10214. MSC 13A18 (Valuations and their generalizations for commutative rings), 13F30, 12J20. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A valuation on a commutative ring A is a map \|·\| from A to Γ ∪ {0}. Here Γ is a totally ordered abelian group, written as multiplication, and 0 is an added element below every element of Γ. The map must satisfy \|ab\| = \|a\|\|b\|, \|a + b\| ≤ max(\|a\|, \|b\|), \|1\| = 1 and \|0\| = 0.

**Problem.** The valuations on A, up to equivalence, are the pairs (𝔭, R). Here 𝔭 is a prime ideal of A, and R is a valuation ring of the residue field at 𝔭, the fraction field of A/𝔭: a subring that contains f or f<sup>−1</sup> for each nonzero f. Two valuations are equivalent when \|a\| ≤ \|b\| holds for one exactly when it holds for the other.

**How the definition helps.** On a field, a valuation is usually defined so that only 0 has value 0, and then it is the same as its valuation ring. The ring definition lets nonzero elements have value 0. So it carries one more piece of data: the set 𝔭 of elements of value 0. This set is an ideal by the product rule and the rule \|a + b\| ≤ max(\|a\|, \|b\|). It is prime because Γ is a group, so a product of nonzero values is nonzero. The valuation then passes to A/𝔭 and to its fraction field by \|a/b\| = \|a\|/\|b\|, and the elements of value at most 1 form the ring R (our own steps; the text states the result for a field). The work went into the field case. A valuation ring R of a field K gives the valuation K → K<sup>×</sup>/R<sup>×</sup> ∪ {0}, and one must check that this quotient group is totally ordered.

**Wikipedia:** [Valuation (algebra)](https://en.wikipedia.org/wiki/Valuation_%28algebra%29). It says: “Two valuations of K are equivalent if and only if they have the same valuation ring.”

**Paper or page:** [Example 2.3.8](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “this induces a bijective correspondence between equivalence classes of valuations and valuation rings”

**Sources:**

- [R. Huber, Continuous valuations, Math. Z. 212 (1993)](https://doi.org/10.1007/BF02571668)

### Noether normalization makes every affine algebra finite over a polynomial ring

**Remember:** Choosing algebraically independent y₁,…,y<sub>d</sub> making A finite over k\[y₁,…,y<sub>d</sub>\] transfers dimension and Nullstellensatz.

*Makes the theorem clean to state or prove.* Rank \#3008. MSC 13B02 (Extension theory of commutative rings), 13B21. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Noether normalization of a finitely generated commutative k-algebra A is a polynomial subalgebra S = k\[y₁, …, y<sub>d</sub>\] ⊆ A such that A is finitely generated as an S-module (hence integral over S).

**Problem.** Every finitely generated commutative algebra A over a field k admits a Noether normalization S = k\[y₁, …, y<sub>d</sub>\], with d = dim A; consequently, every field finitely generated as a k-algebra is finite over k (Zariski's lemma) and Hilbert's Nullstellensatz follows.

**How the definition helps.** Changing variables to make a relation monic forces integral dependence on fewer variables, reducing A to a finite module over a polynomial ring S (our own). Going-up and incomparability then transfer Krull dimension and maximality directly from S to A, turning Zariski's lemma into the 0-dimensional case d = 0 (our own).

**Wikipedia:** [Noether normalization lemma](https://en.wikipedia.org/wiki/Noether_normalization_lemma). It says: “for any field k, and any finitely generated commutative k-algebra A, there exist elements y₁, y₂, …, y<sub>d</sub> in A that are algebraically independent over k and such that A is a finitely generated module over the polynomial ring S = k\[y₁, y₂, …, y<sub>d</sub>\].”

**Sources:**

- E. Noether, Der Endlichkeitssatz der Invarianten endlicher linearer Gruppen der Charakteristik p (1926)
- D. Eisenbud, Commutative Algebra with a View Toward Algebraic Geometry (1995)

### Cohen's structure theorem writes complete local rings as power series quotients

**Remember:** A coefficient field or Cohen ring inside a complete Noetherian local ring realizes it as a power series quotient.

*Makes the theorem clean to state or prove.* Rank \#5750. MSC 13B35 (Completion of commutative rings), 13J10. arXiv math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A coefficient ring of a complete Noetherian local ring (R, 𝔪, k) is a subring mapping onto k—a field when char(R) = char(k), or a complete DVR with maximal ideal p when mixed characteristic.

**Problem.** Every complete Noetherian local ring is a quotient of a formal power series ring over a field or complete DVR; every equicharacteristic complete regular local ring is isomorphic to k\[\[x₁, …, x<sub>d</sub>\]\] (Cohen structure theorem).

**How the definition helps.** Once a coefficient ring C exists inside complete R, sending indeterminates x₁, …, xₙ to generators of 𝔪 maps C\[\[x₁, …, xₙ\]\] continuously onto R by completeness, giving immediate power-series coordinates (our own). The hard work is constructing the coefficient ring via Hensel's lemma and separability in characteristic p (our own).

**Wikipedia:** [Cohen structure theorem](https://en.wikipedia.org/wiki/Cohen_structure_theorem). It says: “Any complete regular equicharacteristic Noetherian local ring is a ring of formal power series over a field. ... Any complete Noetherian local ring is the image of a complete regular Noetherian local ring.”

**Sources:**

- I. S. Cohen, On the structure and ideal theory of complete local rings, Trans. AMS 59 (1946)

### Integral extensions lift prime chains up, and normal bases lift them down

**Remember:** Integral equations lift prime chains upward (going-up) and, over normal domains, downward (going-down).

*Makes the theorem clean to state or prove.* Rank \#3124. MSC 13B21 (Integral dependence in commutative rings; going up, going down), 13C15. arXiv math.AC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An integral extension A ⊆ B has the going-up property if any inclusion 𝔭₁ ⊆ 𝔭₂ in A and prime 𝔮₁ lying over 𝔭₁ extend to 𝔮₁ ⊆ 𝔮₂ over 𝔭₂; going-down extends chains downward from 𝔮₂.

**Problem.** Every integral extension A ⊆ B satisfies lying over, incomparability, and going-up, so dim(A) = dim(B); if A and B are domains and A is integrally closed, going-down also holds (Cohen–Seidenberg theorems).

**How the definition helps.** Localizing and quotienting reduce lying over and going-up directly to Nakayama's lemma on integral quotients, forcing Krull dimension to be invariant under integral extensions (our own). Going-down needs the stronger normality hypothesis on A so coefficients of minimal polynomials stay in A and avoid spurious branches (our own).

**Wikipedia:** [Going up and going down](https://en.wikipedia.org/wiki/Going_up_and_going_down). It says: “The phrase going up refers to the case when a chain can be extended by "upward inclusion", while going down refers to the case when a chain can be extended by "downward inclusion". The major results are the Cohen–Seidenberg theorems”

**Sources:**

- I. S. Cohen &amp; A. Seidenberg, Prime ideals and integral dependence, Bull. AMS 52 (1946)

### Inverse-limit I-adic completion automatically lifts units from R/I

**Remember:** I-adic completion packs compatible residues in R/Iⁿ; modulo nilpotent I/Iⁿ, units lift uniquely at every level.

*True by definition. Confidence: medium.* Rank \#6975. MSC 13B35 (Completion of commutative rings), 13J10. arXiv math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The I-adic completion of R is the ring of compatible systems of residues: one aₙ in R/Iⁿ for each n ≥ 1, with aₙ₊₁ reducing to aₙ (our own). Operations act on each residue separately (our own).

**Problem.** Let I be an ideal of R. An element of the completion that maps to a unit of R/I is a unit.

**How the definition helps.** An inverse in the completion is a compatible system of inverses, one modulo each Iⁿ (our own). Modulo Iⁿ the ideal I is nilpotent, so a unit modulo I is still a unit modulo Iⁿ (our own). Inverses are unique, so reduction carries each one to the next and they are compatible (our own).

**Paper or page:** [Algebra, Lemma 10.96.6.](https://stacks.math.columbia.edu/tag/05GI). It says: “any element of R̂ which maps to a unit of R/I is a unit”

**Sources:** none listed.

### Serre's R₁ and S₂ conditions characterize normal Noetherian rings locally

**Remember:** A Noetherian ring is normal iff every height-1 local ring is regular (R₁) and depth ≥ min(2, ht 𝔭) (S₂).

*Makes the theorem clean to state or prove.* Rank \#10411. MSC 13B22 (Integral closure of commutative rings and ideals), 13C15. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a commutative Noetherian ring A, condition R<sub>k</sub> requires A\_𝔭 to be regular for every prime 𝔭 of height ≤ k, and condition S<sub>k</sub> requires depth(A\_𝔭) ≥ min(k, ht 𝔭) for every prime 𝔭.

**Problem.** A commutative Noetherian ring is reduced iff it satisfies R₀ and S₁, and it is normal (every localization is an integrally closed domain) iff it satisfies R₁ and S₂ (Serre's criterion).

**How the definition helps.** R₁ makes every codimension-1 localization a DVR (so integrals stay in A\_𝔭), while S₂ prevents embedded primes in principal ideals, forcing A = ⋂<sub>ht 𝔭 = 1</sub> A\_𝔭 (our own). Together they reduce global integral closure to checking regularity in codimension 1 and depth 2 at higher codimension (our own).

**Wikipedia:** [Serre's criterion for normality](https://en.wikipedia.org/wiki/Serre%27s_criterion_for_normality). It says: “A is a reduced ring ⇔ R₀, S₁ hold. A is a normal ring ⇔ R₁, S₂ hold.”

**Sources:**

- J.-P. Serre, Algèbre locale, multiplicités (1965)
- H. Matsumura, Commutative Ring Theory (1986)

### Infinitesimal lifting defines formally smooth maps without Jacobians

**Remember:** Lifting maps across nilpotent quotients C → C/N defines formal smoothness without coordinates or Jacobians.

*True by definition.* Rank \#8038. MSC 13B40 (Étale and flat extensions; Henselization; Artin approximation), 14B25. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A ring homomorphism A → B is formally smooth if for every A-algebra C and nilpotent ideal N ⊆ C, every A-algebra homomorphism B → C/N lifts to an A-algebra homomorphism B → C.

**Problem.** Formally smooth ring maps are closed under composition and arbitrary base change, and for finitely presented algebras formal smoothness is equivalent to the Jacobian smoothness criterion.

**How the definition helps.** Composition and base change follow in two lines by chasing the lifting square, without ever choosing generators or computing partial derivatives (our own). Connecting this categorical lifting criterion back to local regularity and the Jacobian matrix carries the main algebraic work via Kähler differentials (our own).

**Wikipedia:** [Formally smooth map](https://en.wikipedia.org/wiki/Formally_smooth_map). It says: “Given a commutative A-algebra, C, and a nilpotent ideal N⊆C, any A-algebra homomorphism B→C/N may be lifted to an A-algebra map B→C. ... For finitely presented morphisms, formal smoothness is equivalent to usual notion of smoothness.”

**Sources:**

- A. Grothendieck, Éléments de géométrie algébrique IV (1964)

### Unique infinitesimal lifts define formally étale algebras and cover localizations

**Remember:** An algebra is formally étale when maps lift uniquely modulo nilpotent ideals, which holds for every localization.

*True by definition.* Rank \#8558. MSC 13B40 (Étale and flat extensions; Henselization; Artin approximation), 13B30. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An R-algebra A is formally étale if its maps lift uniquely across nilpotent thickenings. In detail, let I be a nilpotent ideal of an R-algebra B. Then each R-algebra map A → B/I lifts to exactly one R-algebra map A → B (our own).

**Problem.** For a commutative ring R and a multiplicatively closed subset S, the localization map R → S⁻¹R is formally étale.

**How the definition helps.** A map out of S⁻¹R is a map that makes every element of S invertible, and there is at most one such extension (our own). An element that is a unit modulo a nilpotent ideal is a unit, by a finite geometric series (our own). So the universal property of localization gives exactly one lift (our own).

**Paper or page:** [Algebra, Lemma 10.150.5](https://stacks.math.columbia.edu/tag/04EG). It says: “Let R be a ring. Let S ⊂ R be any multiplicative subset. Then the ring map R → S⁻¹R is formally étale.”

**Sources:**

- [The Stacks Project, Lemma 10.150.5, Tag 04EG](https://stacks.math.columbia.edu/tag/04EG)
- [The Stacks Project, Lemma 10.150.3, Tag 00UR](https://stacks.math.columbia.edu/tag/00UR)

### The Rees algebra turns an ideal's integral closure into an ideal

**Remember:** Testing r·t for integrality over R\[It\] puts all integral-closure elements into a subring, hence an ideal.

*True by definition.* Rank \#12687. MSC 13B22 (Integral closure of commutative rings and ideals), 13A30. arXiv math.AC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Rees algebra R\[It\] of an ideal I of R is the subring of R\[t\] generated by R and all a·t with a in I. The integral closure of I is the set of r in R for which r·t is integral over R\[It\]. Integral over a ring means being a root of a monic polynomial over it.

**Problem.** The integral closure of an ideal is an ideal.

**How the definition helps.** Elements of R\[t\] integral over R\[It\] form a ring containing R, so its degree-one part is closed under subtraction and under multiplication by R (our own). Hence the r with r·t integral form an ideal (our own). The graded integral-closure criterion matches this with the usual equations whose coefficients lie in powers of I (our own).

**Wikipedia:** [Integral closure of an ideal](https://en.wikipedia.org/wiki/Integral_closure_of_an_ideal). It says: “In particular, Ī is an ideal”

**Sources:** none listed.

### The conductor ideal pinpoints where a ring fails to be integrally closed

**Remember:** The largest shared ideal 𝔣 = (R : R̃) inside a ring and its normalization isolates non-normal primes exactly.

*Makes the theorem clean to state or prove.* Rank \#12439. MSC 13B22 (Integral closure of commutative rings and ideals), 13F05. arXiv math.AC, math.NT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For an extension of commutative rings R ⊆ S (typically S = R̃, the integral closure of R), the conductor ideal is 𝔣 = {r ∈ R : rS ⊆ R}, the largest ideal of S contained in R.

**Problem.** A prime ideal 𝔭 of an order R inside its Dedekind normalization R̃ avoids the conductor 𝔣 if and only if R\_𝔭 = R̃\_𝔭 is integrally closed, so ideals coprime to 𝔣 factor uniquely into prime ideals.

**How the definition helps.** Inverting any element of 𝔣 forces R<sub>f</sub> = S<sub>f</sub>, so the conductor cuts out the exact closed locus where R differs from its normalization and reduces unique factorization away from 𝔣 to the Dedekind ring R̃ (our own). Computing 𝔣 explicitly for non-maximal orders or singular curves shifts the work to discriminant and dualizing-module calculations (our own).

**Wikipedia:** [Conductor (ring theory)](https://en.wikipedia.org/wiki/Conductor_%28ring_theory%29). It says: “Most often, the larger ring is a domain integrally closed in its field of fractions, and then the conductor measures the failure of the smaller ring to be integrally closed.”

**Sources:**

- J. Neukirch, Algebraic Number Theory (1999), Ch. I.12

### Prime chain lengths give rings an intrinsic Krull dimension

**Remember:** Krull dimension is the supremum of lengths n of prime chains 𝔭₀ ⊊ … ⊊ 𝔭ₙ, matching algebraic variety dimension.

*Makes the theorem clean to state or prove.* Rank \#115. MSC 13C15 (Dimension theory, depth, related commutative rings (catenary, etc.)). arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Krull dimension of a commutative ring R is the supremum of lengths n of strictly increasing chains of prime ideals 𝔭₀ ⊊ 𝔭₁ ⊊ … ⊊ 𝔭ₙ in R. The height of a prime 𝔭 is the Krull dimension of R\_𝔭.

**Problem.** In a commutative Noetherian ring, every minimal prime over an ideal generated by r elements has height at most r (Krull's height theorem), and dim k\[x₁, …, xₙ\] = n.

**How the definition helps.** Measuring dimension purely through chains of prime ideals avoids coordinates or fields and stays invariant under ring isomorphism (our own). Together with Noetherianity and Artinian quotients, prime-chain heights drop by at most one per equation, yielding Krull's principal ideal and height theorems (our own).

**Wikipedia:** [Krull dimension](https://en.wikipedia.org/wiki/Krull_dimension). It says: “the Krull dimension of a commutative ring R, named after Wolfgang Krull, is the supremum of the lengths of all chains of prime ideals.”

**Sources:**

- W. Krull, Primidealketten in allgemeinen Ringbereichen (1928)
- H. Matsumura, Commutative Ring Theory (1986)

### Faithful flatness detects exactness and vanishing after ring extension

**Remember:** Faithfully flat S preserves exactness and kills no nonzero module under ⊗<sub>R</sub> S, so exactness descends.

*True by definition. Confidence: medium.* Rank \#2314. MSC 13C11 (Injective and flat modules and ideals in commutative rings), 13B40. arXiv math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An R-module S is faithfully flat if tensoring with S preserves exact sequences and kills no nonzero module, so N ⊗ S ≠ 0 whenever N ≠ 0 (our own).

**Problem.** Let S be a faithfully flat R-algebra. A sequence of R-modules is exact, or a map is injective, exactly when this holds after tensoring with S.

**How the definition helps.** Flatness makes the homology of the tensored sequence equal to the old homology tensored with S, and faithfulness makes this zero only when the old homology is zero (our own). For injectivity, apply the same argument to the kernel (our own).

**Wikipedia:** [Flat module](https://en.wikipedia.org/wiki/Flat_module). It says: “A module is faithfully flat if taking the tensor product with a sequence produces an exact sequence if and only if the original sequence is exact.”

**Sources:**

- [J.-P. Serre, Géométrie algébrique et géométrie analytique, Annales de l'Institut Fourier 6 (1956) 1–42](https://doi.org/10.5802/aif.59)

### Krull's height theorem bounds minimal-prime height by generator count

**Remember:** Each extra generator increases codimension by at most 1, so minimal primes over n generators have height at most n.

*Makes the theorem clean to state or prove.* Rank \#2750. MSC 13C15 (Dimension theory, depth, related commutative rings (catenary, etc.)), 13E05. arXiv math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The height ht(𝔭) of a prime ideal 𝔭 is the supremum of lengths of strictly ascending prime chains ending at 𝔭; a prime 𝔭 is minimal over an ideal I if no strictly smaller prime contains I.

**Problem.** In a commutative Noetherian ring, every minimal prime over a proper ideal generated by n elements has height at most n, and conversely every prime of height n is minimal over some n-generated ideal (Krull's height theorem).

**How the definition helps.** Inducting on n from the principal ideal case (n = 1) turns geometric codimension counting into a pure generator bound and proves Noetherian local rings have finite Krull dimension (our own). The core proof for n = 1 uses symbolic powers and Artinian quotients modulo x to force descending chains of primes to terminate (our own).

**Wikipedia:** [Krull's principal ideal theorem](https://en.wikipedia.org/wiki/Krull%27s_principal_ideal_theorem). It says: “if R is a Noetherian ring and I is a proper ideal generated by n elements of R, then each minimal prime over I has height at most n. The converse is also true: if a prime ideal has height n, then it is a minimal prime ideal over an ideal generated by n elements.”

**Sources:**

- M. F. Atiyah &amp; I. G. Macdonald, Introduction to Commutative Algebra (1969), Ch. 11

### Associated primes list every zero divisor on a Noetherian module

**Remember:** Associated primes are prime annihilators of module elements; over Noetherian rings their union is all zero divisors.

*Makes the theorem clean to state or prove.* Rank \#4296. MSC 13C05 (Structure, classification theorems for modules and ideals in commutative rings), 13A15. arXiv math.AC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A prime ideal 𝔭 of a commutative ring R is an associated prime of an R-module M if 𝔭 = Ann(m) for some nonzero element m ∈ M (equivalently, R/𝔭 embeds in M).

**Problem.** Over a Noetherian ring, every nonzero finitely generated module has finitely many associated primes, their union is the exact set of zero divisors on M, and they equal the radicals of any irredundant primary decomposition.

**How the definition helps.** Maximal element annihilators among nonzero elements are automatically prime, so every zero divisor lies in an associated prime (our own). Filtering M by quotients R/𝔭ᵢ makes finiteness of Ass(M) and the uniqueness of primary-decomposition radicals immediate (our own).

**Wikipedia:** [Associated prime](https://en.wikipedia.org/wiki/Associated_prime). It says: “if an ideal J is decomposed as a finite intersection of primary ideals, the radicals of these primary ideals are prime ideals, and this set of prime ideals coincides with Ass<sub>R</sub>(R/J).”

**Sources:**

- N. Bourbaki, Commutative Algebra, Chapter IV (1961)
- H. Matsumura, Commutative Ring Theory (1986)

### Baer's ideal test makes direct sums of injectives injective over Noetherian rings

**Remember:** Testing injectivity only on ideals lets a map from a finite-gen ideal land in a finite subsum of injectives.

*True by definition.* Rank \#5300. MSC 13C11 (Injective and flat modules and ideals in commutative rings), 13E05. arXiv math.AC. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A module Q over a ring R is injective if every map into Q from a submodule of a module extends to the whole module. Baer's test says that it is enough to extend every map from an ideal of R to all of R.

**Problem.** Over a commutative Noetherian ring, one whose ideals are all finitely generated, any direct sum of injective modules is injective.

**How the definition helps.** A map from an ideal into the direct sum lands in a finite subsum, because the ideal has finitely many generators (our own). Injectivity extends each of those finitely many coordinate maps to R (our own). The extensions combine into one map to the direct sum, so Baer's test gives injectivity (our own).

**nLab:** [injective module](https://ncatlab.org/nlab/show/injective+module). It says: “Since R is Noetherian, I is finitely generated as an R-module”

**Sources:** none listed.

### Quillen–Suslin proves every finite projective module over k\[x₁,…,xₙ\] is free

**Remember:** Quillen patching reduces projective k\[x₁,…,xₙ\]-modules to local rings over monic steps, proving they are free.

*Makes the theorem clean to state or prove.* Rank \#5056. MSC 13C10 (Projective and free modules and ideals in commutative rings), 13B25, 19A15. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A module P over a ring R is projective if it is a direct summand of a free R-module; over k\[x₁, …, xₙ\] these correspond geometrically to algebraic vector bundles on affine space 𝔸ⁿ.

**Problem.** Every finitely generated projective module over a polynomial ring k\[x₁, …, xₙ\] over a field (or PID) is free (Quillen–Suslin theorem, resolving Serre's conjecture).

**How the definition helps.** Quillen's patching lemma reduces proving P is extended from R to checking localizations at maximal ideals of R, so induction on the number of variables collapses to inverting monic polynomials (our own). Over non-polynomial rings such as non-PID Dedekind domains, non-principal ideals provide non-free rank-1 projectives (our own).

**Wikipedia:** [Quillen–Suslin theorem](https://en.wikipedia.org/wiki/Quillen%E2%80%93Suslin_theorem). It says: “The theorem states that every finitely generated projective module over a polynomial ring is free.”

**Sources:**

- T. Y. Lam, Serre's Problem on Projective Modules (2006)

### Defining depth by Ext makes all maximal regular sequences equally long

**Remember:** Depth is the least i with Extⁱ(R/I, M) ≠ 0; each regular element shifts it by 1, making maximal lengths equal.

*True by definition.* Rank \#4154. MSC 13C15 (Dimension theory, depth, related commutative rings (catenary, etc.)), 13D07. arXiv math.AC. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let M be a finitely generated module over a Noetherian ring R, and I an ideal with IM ≠ M. The depth of M in I is the first degree i with Extⁱ(R/I, M) ≠ 0 (our own). A sequence in I is M-regular if each element acts injectively on M modulo the earlier ones.

**Problem.** Let R be a Noetherian ring, M a finitely generated R-module, and I an ideal with IM ≠ M. Then every maximal M-regular sequence in I has length equal to the depth of M in I (Rees's theorem).

**How the definition helps.** An M-regular element x of I lowers the depth by one when M is replaced by M/xM, by the long exact sequence of Ext (our own). At the end of a maximal sequence, every element of I is a zero divisor on the quotient, so prime avoidance puts I in an associated prime (our own). Then I kills a nonzero element, Ext⁰ is nonzero, and the remaining depth is zero, so the length equals the depth (our own).

**Wikipedia:** [Depth (ring theory)](https://en.wikipedia.org/wiki/Depth_%28ring_theory%29). It says: “Then all maximal regular sequences x₁, …, xₙ for M, where each xᵢ belongs to 𝔪, have the same length n equal to the 𝔪-depth of M.”

**Paper or page:** [Homological Local, Theorem 2.20](https://math.uchicago.edu/~amathew/CRing.pdf). It says: “Suppose M is an R-module and IM ≠ M. All maximal M-sequences in I have the same length. This length is the smallest value of r such that Extʳ(R/I, M) ≠ 0.”

**Sources:**

- [D. Rees, The grade of an ideal or module, Mathematical Proceedings of the Cambridge Philosophical Society 53 (1957), 28–42.](https://doi.org/10.1017/s0305004100031960)

### The ideal class group measures the exact failure of unique factorization

**Remember:** Quotienting fractional ideals by principal ideals gives Cl(R), which is trivial iff a Dedekind domain is a UFD.

*Makes the theorem clean to state or prove.* Rank \#2036. MSC 13C20 (Class groups), 13F05. arXiv math.AC, math.NT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a Dedekind domain R with fraction field K, the ideal class group Cl(R) is the quotient J(R)/P(R) of the abelian group of nonzero fractional ideals (R-submodules I ⊆ K with rI ⊆ R for some r ≠ 0) by the subgroup of nonzero principal fractional ideals.

**Problem.** A Dedekind domain is a unique factorization domain (and a principal ideal domain) if and only if its ideal class group is trivial.

**How the definition helps.** Because nonzero ideals of a Dedekind domain factor uniquely into primes and invert in K, J(R) is the free abelian group on nonzero prime ideals (our own). Modding out principal ideals kills exactly those ideals generated by a single element, so Cl(R) = 1 iff every ideal is principal, which for a Dedekind domain is equivalent to being a UFD (our own).

**Wikipedia:** [Ideal class group](https://en.wikipedia.org/wiki/Ideal_class_group). It says: “the class group of a Dedekind domain is trivial if and only if the ring is a unique factorization domain.”

**Sources:**

- R. Dedekind, Über die Theorie der ganzen algebraischen Zahlen (1871)
- J. Neukirch, Algebraic Number Theory (1999)

### Auslander–Buchsbaum makes Cohen–Macaulay rings free over regular subrings

**Remember:** Since pd + depth = depth R, a finite Cohen–Macaulay module over a regular subring has pd = 0, hence is free.

*True by definition.* Rank \#1858. MSC 13C14 (Cohen-Macaulay modules), 13D05, 13H05. arXiv math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Noetherian local ring is Cohen–Macaulay when its depth, the length of a maximal regular sequence in its maximal ideal (our own), equals its Krull dimension. A sequence is regular if each element is a non-zero-divisor modulo the earlier ones.

**Problem.** Let R be a local ring that is finitely generated as a module over a regular local subring A. Then R is Cohen–Macaulay if and only if R is a free A-module (Hironaka's criterion, also called miracle flatness).

**How the definition helps.** The Auslander–Buchsbaum formula gives pd<sub>A</sub>(R) = depth A − depth R, where pd is projective dimension (our own). Since depth A = dim A = dim R, this is 0 exactly when depth R = dim R, that is, when R is Cohen–Macaulay (our own). Finiteness over A makes depth and dimension the same over either ring, and regularity of A makes pd<sub>A</sub>(R) finite (our own). A finite module of projective dimension zero over a local ring is free (our own).

**Wikipedia:** [Cohen–Macaulay ring](https://en.wikipedia.org/wiki/Cohen%E2%80%93Macaulay_ring). It says: “Then R is Cohen–Macaulay if and only if it is flat as an A-module; it is also equivalent to say that R is free as an A-module.”

**Paper or page:** [Homological Local, Proposition 4.19](https://math.uchicago.edu/~amathew/CRing.pdf). It says: “Let φ: S′ → S be a local map of local noetherian rings such that S is a finitely generated S′-module. Then, for any finitely generated S-module M, depthS M = depthS′ M.”

**Sources:** none listed.

### Module support cuts out a closed Zariski locus for finite modules

**Remember:** Primes with M\_𝔭 ≠ 0 form Supp(M) = V(Ann(M)), closed for finite modules and additive on exact sequences.

*True by definition.* Rank \#6912. MSC 13C05 (Structure, classification theorems for modules and ideals in commutative rings), 13B30. arXiv math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The support Supp(M) of an R-module M is the set of prime ideals 𝔭 of R for which the localization M\_𝔭 is nonzero.

**Problem.** For every finitely generated R-module M, Supp(M) equals the Zariski-closed set V(Ann(M)), M = 0 iff Supp(M) is empty, and Supp(M) = Supp(N) ∪ Supp(M/N) for any short exact sequence.

**How the definition helps.** Because localization is exact and finite generators allow clearing finitely many annihilators into a single element of Ann(M), nonvanishing at 𝔭 becomes equivalent to Ann(M) ⊆ 𝔭 (our own). Without finite generation, Supp(M) need not be closed, as shown by ⊕<sub>p</sub> ℤ/pℤ over ℤ (our own).

**Wikipedia:** [Support of a module](https://en.wikipedia.org/wiki/Support_of_a_module). It says: “the support of a module M over a commutative ring R is the set of all prime ideals 𝔭 of R such that M𝔭≠0 (that is, the localization of M at 𝔭 is not equal to zero).”

**Sources:**

- M. F. Atiyah &amp; I. G. Macdonald, Introduction to Commutative Algebra (1969), Ch. 3

### The Picard group classifies invertible modules under tensor product

**Remember:** Rank-1 projective modules form an abelian group Pic(R) under ⊗<sub>R</sub> generalizing the ideal class group.

*True by definition.* Rank \#710. MSC 13C20 (Class groups), 13C10. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An R-module L is invertible (locally free of rank 1) if L ⊗<sub>R</sub> M ≅ R for some R-module M. The Picard group Pic(R) is the abelian group of isomorphism classes of invertible R-modules under tensor product over R.

**Problem.** For a Dedekind domain, Pic(R) coincides with the ideal class group; globally on a ringed space X, Pic(X) ≅ H¹(X, 𝒪<sub>X</sub>\*) classifies line bundles.

**How the definition helps.** Using invertible modules with tensor product extends the ideal class group functorially to arbitrary commutative rings—even rings with zero divisors—with inverses given simply by Hom<sub>R</sub>(L, R) (our own). Computing Pic(R) or comparing it to Pic(R\[t\]) shifts the work to seminormality, Mayer–Vietoris patching, and divisor class groups (our own).

**Wikipedia:** [Picard group](https://en.wikipedia.org/wiki/Picard_group). It says: “the Picard group of a ringed space X, denoted by Pic(X), is the group of isomorphism classes of invertible sheaves (or line bundles) on X, with the group operation being tensor product.”

**Sources:**

- D. Eisenbud, Commutative Algebra with a View Toward Algebraic Geometry (1995), Ch. 11

### Systems of parameters cut Noetherian local rings down to Artinian quotients

**Remember:** Exactly d = dim(R) elements cutting an 𝔪-primary ideal realize Krull dimension via Artinian quotients.

*True by definition.* Rank \#7355. MSC 13C15 (Dimension theory, depth, related commutative rings (catenary, etc.)), 13H99. arXiv math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a Noetherian local ring (R, 𝔪) of Krull dimension d, a system of parameters is a sequence x₁, …, x<sub>d</sub> ∈ 𝔪 such that (x₁, …, x<sub>d</sub>) is 𝔪-primary (equivalently, R/(x₁, …, x<sub>d</sub>) is Artinian).

**Problem.** Every d-dimensional Noetherian local ring admits a system of parameters of length d, and no fewer than d elements can generate an 𝔪-primary ideal.

**How the definition helps.** Krull's height theorem forbids fewer than d generators for an 𝔪-primary ideal, while prime avoidance inductively picks x₁, …, x<sub>d</sub> dropping the dimension by 1 at each step until dim = 0 (Artinian) (our own). Systems of parameters then serve as local coordinates testing regularity and Cohen–Macaulayness (our own).

**Wikipedia:** [System of parameters](https://en.wikipedia.org/wiki/System_of_parameters). It says: “Every local Noetherian ring admits a system of parameters. It is not possible for fewer than d elements to generate an ideal whose radical is m because then the dimension of R would be less than d.”

**Sources:**

- H. Matsumura, Commutative Ring Theory (1986), Ch. 5

### Lazard's criterion makes flat modules filtered colimits of finite free ones

**Remember:** Flat modules are exactly filtered colimits of finite free modules, making torsion-free PID modules flat.

*True by definition. Confidence: medium.* Rank \#6229. MSC 13C11 (Injective and flat modules and ideals in commutative rings), 13D07. arXiv math.AC. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A module is flat if tensoring with it keeps exact sequences exact. By Lazard's criterion, an R-module is flat exactly when it is a filtered colimit, such as a directed union, of finitely generated free R-modules.

**Problem.** Every torsion-free module over a principal ideal domain is flat.

**How the definition helps.** A torsion-free module is the directed union of its finitely generated submodules, and over a principal ideal domain each of these is free by the structure theorem (our own). Lazard's criterion then gives flatness (our own).

**nLab:** [Lazard's criterion](https://ncatlab.org/nlab/show/Lazard%27s+criterion). It says: “An left R-module is a flat module precisely if it is a filtered colimit of finitely generated free modules.”

**Sources:** none listed.

### Baer's ideal test makes every divisible module over a PID injective

**Remember:** Because every ideal of a PID is principal (a), extending maps from (a) reduces to dividing by a.

*True by definition.* Rank \#6286. MSC 13C11 (Injective and flat modules and ideals in commutative rings), 13F10. arXiv math.AC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A module Q over a ring R is injective if every map into Q from a submodule of a module extends to the whole module. Baer's test says that it is enough to extend every map from an ideal of R to all of R. A module is divisible if multiplication by each nonzero scalar is onto.

**Problem.** Every divisible module over a principal ideal domain is injective.

**How the definition helps.** Over a principal ideal domain every ideal is (a), so a map f from (a) extends once aq = f(a) for some q in Q (our own). Divisibility gives such a q, and sending 1 to q gives the extension (our own). The work is in Baer's test, which is proved with Zorn's lemma.

**nLab:** [Baer's criterion](https://ncatlab.org/nlab/show/Baer%27s+criterion). It says: “any morphism g : I → Q in C can be extended to all of R along the inclusion I ↪︎ R.”

**Sources:** none listed.

### Cohen–Macaulay modules exclude embedded associated primes

**Remember:** Equating local depth and dimension forces every associated prime to be minimal, ruling out embedded primes.

*Rules out counterexamples.* Rank \#7686. MSC 13C14 (Cohen-Macaulay modules). arXiv math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A finitely generated module M over a Noetherian ring is Cohen–Macaulay if depth equals dimension for its localization at each prime of its support. The support is the set of primes where the localization is nonzero. Depth is the length of a longest sequence in the maximal ideal whose elements act injectively modulo the earlier ones.

**Problem.** Let M be a finitely generated Cohen–Macaulay module over a Noetherian local ring. Every associated prime of M, that is, every prime that is the annihilator of an element, is minimal in the support of M.

**How the definition helps.** An associated prime P kills a nonzero element, so no element of P acts injectively, and the localization at P has depth zero (our own). The definition then forces dimension zero there, which means that P is minimal in the support (our own). The ring k\[x,y\]/(x²,xy) at (x,y) fails: x has annihilator (x,y), which lies above the minimal prime (x) (our own). The localization theorem for Cohen–Macaulay modules shows that the test at every prime agrees with the test at the maximal ideal (our own).

**Paper or page:** [Algebra, Lemma 10.103.7.](https://stacks.math.columbia.edu/tag/0BUS). It says: “In particular, M has no embedded associated primes.”

**Sources:** none listed.

### Completeness makes Matlis duality an anti-equivalence of modules

**Remember:** Over a complete local ring, Hom<sub>R</sub>(−, E(R/𝔪)) swaps Noetherian and Artinian modules with double dual R̂ = R.

*Rules out counterexamples.* Rank \#10933. MSC 13C11 (Injective and flat modules and ideals in commutative rings), 13J10, 13D45. arXiv math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Noetherian local ring R with maximal ideal 𝔪 is complete if R equals its 𝔪-adic completion, the inverse limit of the rings R/𝔪ⁿ. The Matlis dual of a module M is D(M) = Hom<sub>R</sub>(M, E), with E an injective hull of R/𝔪 (our own).

**Problem.** Over a complete Noetherian local ring, D gives an anti-equivalence between Artinian and Noetherian R-modules. On each category D∘D is naturally isomorphic to the identity (our own).

**How the definition helps.** D(D(R)) is End<sub>R</sub>(E), which is the completion of R, so evaluation R → D(D(R)) is invertible exactly when R is complete (our own). For k\[x\] localized at (x), evaluation is the proper inclusion into k\[\[x\]\] (our own). Matlis duality extends this from R to all Artinian and Noetherian modules.

**Wikipedia:** [Matlis duality](https://en.wikipedia.org/wiki/Matlis_duality). It says: “Then Matlis duality states that the duality functor D<sub>R</sub> gives an anti-equivalence between the categories of Artinian and Noetherian R-modules.”

**Paper or page:** [Dualizing, Lemma 47.7.5.](https://stacks.math.columbia.edu/tag/08Z6), [Dualizing, Proposition 47.7.8.](https://stacks.math.columbia.edu/tag/08Z9). It says: “Let E be an injective hull of κ over R. Then Hom<sub>R</sub>(E, E) is canonically isomorphic to the completion of R.”

**Sources:**

- [E. Matlis, Injective modules over Noetherian rings, Pacific Journal of Mathematics 8 (1958) 511–528](https://doi.org/10.2140/pjm.1958.8.511)

### Catenary rings make saturated prime chain lengths additive

**Remember:** Equal lengths of saturated prime chains between 𝔭 ⊂ 𝔮 make codimension additive across quotients.

*Rules out counterexamples.* Rank \#8822. MSC 13C15 (Dimension theory, depth, related commutative rings (catenary, etc.)), 13F40. arXiv math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A commutative ring R is catenary if for every pair of prime ideals 𝔭 ⊆ 𝔮, all maximal strictly increasing chains of prime ideals from 𝔭 to 𝔮 have the same finite length. R is universally catenary if every finitely generated R-algebra is catenary.

**Problem.** Every Cohen–Macaulay ring (hence every regular, complete intersection, or Gorenstein ring) is universally catenary, so dim(R/𝔭) + ht(𝔭) = dim(R) holds in local domains of this class.

**How the definition helps.** Equal lengths of saturated chains immediately guarantee that concatenating chains from 0 to 𝔭 and from 𝔭 to 𝔮 adds heights without unexpected jumps, excluding Nagata's non-catenary local domains (our own). Proving a ring is universally catenary requires Ratliff's characterization via equidimensionality of completions (our own).

**Wikipedia:** [Catenary ring](https://en.wikipedia.org/wiki/Catenary_ring). It says: “a commutative ring R is catenary if for any pair of prime ideals p, q, any two strictly increasing chains p = p0 ⊂ p1 ⊂ ... ⊂ pn = q of prime ideals are contained in maximal strictly increasing chains from p to q of the same (finite) length.”

**Sources:**

- H. Matsumura, Commutative Ring Theory (1986), Ch. 11

### Complete intersection rings quotient regular rings by regular sequences

**Remember:** Cutting a regular local ring by a regular sequence minimizes relations and forces Gorensteinness.

*Makes the theorem clean to state or prove.* Rank \#9601. MSC 13C40 (Linkage, complete intersections and determinantal ideals), 13H10. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Noetherian local ring is a complete intersection ring if its completion is isomorphic to a regular local ring modulo an ideal generated by a regular sequence.

**Problem.** Every regular local ring is a complete intersection ring, every complete intersection ring is Gorenstein (hence Cohen–Macaulay), and intrinsically emb dim(R) = dim(R) + dim H₁(K(R)).

**How the definition helps.** Modding out a regular local ring by one nonzerodivisor at a time preserves finite self-injective dimension, so induction immediately proves every complete intersection is Gorenstein (our own). The Koszul first-homology characterization removes the choice of ambient regular ring (our own).

**Wikipedia:** [Complete intersection ring](https://en.wikipedia.org/wiki/Complete_intersection_ring). It says: “A local complete intersection ring is a Noetherian local ring whose completion is the quotient of a regular local ring by an ideal generated by a regular sequence.”

**Sources:**

- W. Bruns and J. Herzog, Cohen–Macaulay Rings (1993)
- J. Tate, Homology of Noetherian rings and local rings (1957)

### Regular-element torsion defines torsion-free modules over any ring

**Remember:** Calling m torsion only when a non-zero-divisor kills it keeps free and flat modules torsion-free over all rings.

*Rules out counterexamples.* Rank \#9692. MSC 13C12 (Torsion modules and ideals in commutative rings), 13C11. arXiv math.AC. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An element m of a module is torsion if rm = 0 for some ring element r that is not a zero divisor. The module is torsion-free if 0 is its only torsion element.

**Problem.** Over every commutative ring, free modules are torsion-free. So are flat modules, the modules M for which tensoring with M keeps exact sequences exact.

**How the definition helps.** Multiplication by a non-zero-divisor r is injective on R, and tensoring with a flat M keeps it injective on M, so r kills only zero (our own). Free modules are flat (our own). If any nonzero scalar were allowed, a zero divisor would already make R itself fail (our own).

**Wikipedia:** [Torsion-free module](https://en.wikipedia.org/wiki/Torsion-free_module). It says: “this does not work well over more general rings, for if the ring contains zero-divisors then the only module satisfying this condition is the zero module.”

**Sources:** none listed.

### Fitting ideals cut out the exact locus where a module is locally free of rank r

**Remember:** Minors of order n − k of a presentation matrix give Fitₖ(M), characterizing locally free rank r by Fitᵣ = R, Fitᵣ₋₁ = 0.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10070. MSC 13C40 (Linkage, complete intersections and determinantal ideals), 14F06. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Present a finitely generated module over a ring R by n generators and a matrix whose columns generate all relations among them. Its k-th Fitting ideal Fitₖ is generated by the minors of order n − k of this matrix. It is zero for k &lt; 0, and Fitₖ = R for k ≥ n (our own).

**Problem.** Let ℱ be a finite type quasi-coherent sheaf on S, and let Zₖ be the closed subscheme defined by Fitₖ(ℱ). For a map T → S, the pullback is locally free of rank r exactly when the map factors through Zᵣ₋₁ ∖ Zᵣ.

**How the definition helps.** A finitely generated module is locally free of rank r exactly when Fitᵣ is the unit ideal and Fitᵣ₋₁ is zero (our own). Fitting ideals commute with base change. So the pullback to T is locally free of rank r exactly when, on T, Fitᵣ(ℱ) becomes the unit ideal and Fitᵣ₋₁(ℱ) becomes zero (our own). The first means that T avoids Zᵣ, and the second means that T → S factors through Zᵣ₋₁ (our own).

**Paper or page:** [Stacks Project, Divisors, Lemma 31.9.6](https://stacks.math.columbia.edu/tag/05P8). It says: “The closed subschemes … defined by the Fitting ideals of ℱ have the following properties … The functor Fᵣ … is representable by the locally closed subscheme Zᵣ₋₁ ∖ Zᵣ of S.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 05P8 (Divisors, Lemma 31.9.6)](https://stacks.math.columbia.edu/tag/05P8)

### Auslander–Buchsbaum links projective dimension and depth for finite modules

**Remember:** Finiteness of projective dimension pins down pd<sub>R</sub>(M) + depth(M) = depth(R), bounding syzygy lengths by ring depth.

*Makes the theorem clean to state or prove.* Rank \#4219. MSC 13D05 (Homological dimension and commutative rings), 13C15. arXiv math.AC. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Over a Noetherian local ring (R, 𝔪), the projective dimension pd<sub>R</sub>(M) is the shortest length of a projective resolution of M, and depth(M) is the length of a maximal M-regular sequence in 𝔪.

**Problem.** For any nonzero finitely generated module M of finite projective dimension over a Noetherian local ring R, pd<sub>R</sub>(M) + depth(M) = depth(R) (Auslander–Buchsbaum formula).

**How the definition helps.** Inducting on pd<sub>R</sub>(M) via a minimal free resolution shifts depth by 1 at each syzygy once depth(M) &lt; depth(R), locking the sum to depth(R) (our own). The base case pd<sub>R</sub>(M) = 1 needs the depth lemma on a minimal presentation matrix with entries in 𝔪 (our own).

**Wikipedia:** [Auslander–Buchsbaum formula](https://en.wikipedia.org/wiki/Auslander%E2%80%93Buchsbaum_formula). It says: “the Auslander–Buchsbaum formula, introduced by Auslander and Buchsbaum (1957, theorem 3.7), states that if R is a commutative Noetherian local ring and M is a non-zero finitely generated R-module of finite projective dimension, then: pdR(M)+depth(M)=depth(R).”

**Sources:**

- M. Auslander &amp; D. A. Buchsbaum, Homological dimension in local rings, Trans. AMS 85 (1957)

### Deriving tensor products gives Tor, detecting flatness homologically

**Remember:** Resolving M before tensoring defines Tor<sub>i</sub>(M, N), whose vanishing at i = 1 detects flatness homologically.

*True by definition.* Rank \#4695. MSC 13D07 (Homological functors on modules of commutative rings (Tor, Ext, etc.)), 13C11. arXiv math.AC. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The Tor functors Tor<sub>i</sub><sup>R</sup>(M, N) are the left derived functors of the tensor product − ⊗R N, computed as the homology of P• ⊗R N for any projective resolution P• → M.

**Problem.** An R-module N is flat if and only if Tor<sub>1</sub><sup>R</sup>(R/I, N) = 0 for every (finitely generated) ideal I ⊆ R, and Tor is balanced—computing the same groups whether resolving M or N.

**How the definition helps.** Keeping the higher homology lost by right-exact tensoring turns every short exact sequence into a long exact sequence in Tor, so vanishing of Tor₁ restores left-exactness immediately (our own). Proving Tor is independent of the chosen resolution and symmetric in M and N shifts the work to comparison theorems and double complexes (our own).

**Wikipedia:** [Tor functor](https://en.wikipedia.org/wiki/Tor_functor). It says: “the Tor functors are the derived functors of the tensor product of modules over a ring. ... The name comes from a relation between the first Tor group Tor1 and the torsion subgroup of an abelian group.”

**Sources:**

- C. A. Weibel, An Introduction to Homological Algebra (1994), Ch. 3.1

### Measuring projective dimension by Tor with k proves Hilbert's syzygy theorem

**Remember:** Because pd(M) is the top i with Torᵢ(M, k) ≠ 0 and Koszul resolves k in n steps, every k\[x₁,…,xₙ\]-module has pd ≤ n.

*True by definition.* Rank \#2116. MSC 13D02 (Syzygies, resolutions, complexes and commutative rings), 13D05. arXiv math.AC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let S = k\[x₁,…,xₙ\] with k a field, and view k as the module S/(x₁,…,xₙ). The projective dimension of a nonzero finitely generated graded S-module M is the largest i with Torᵢ(M, k) ≠ 0, or infinity (our own).

**Problem.** Every finitely generated graded module over k\[x₁,…,xₙ\] has a graded free resolution of length at most n (Hilbert's syzygy theorem). The bound is sharp, since k itself has projective dimension n.

**How the definition helps.** Tor can be computed by resolving k instead of M, and the Koszul resolution of k has length n. So Torᵢ(M, k) = 0 for i &gt; n (our own). Minimal resolutions show that this projective dimension is the least length of a free resolution, so M has one of length at most n (our own). Tensoring the Koszul complex with k kills its differentials and leaves a nonzero top term, so k has projective dimension n (our own).

**Wikipedia:** [Hilbert's syzygy theorem](https://en.wikipedia.org/wiki/Hilbert%27s_syzygy_theorem). It says: “Hilbert's syzygy theorem may be restated as: the global dimension of k\[x₁,…,xₙ\] is n.”

**Paper or page:** [Lower bounds on Betti numbers](https://arxiv.org/abs/2108.05871v1), [Algebra, Proposition 10.114.2](https://stacks.math.columbia.edu/tag/00OQ). It says: “Let R = k\[x₁, …, xₙ\] be a polynomial ring in n variables over a field k. If M is a finitely generated graded R-module, then M has a finite free resolution of length at most n.”

**Sources:** none listed.

### Finite self-injective dimension defines Gorenstein rings and covers regular rings

**Remember:** Calling a Noetherian local ring Gorenstein when id<sub>R</sub>(R) &lt; ∞ makes every regular ring Gorenstein via Serre.

*True by definition.* Rank \#2285. MSC 13D07 (Homological functors on modules of commutative rings (Tor, Ext, etc.)), 13H10, 13D05. arXiv math.AC. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A commutative Noetherian local ring R is Gorenstein if R, as a module over itself, has a finite injective resolution. A commutative Noetherian ring is Gorenstein if all its localizations at primes are (our own).

**Problem.** Every regular local ring is Gorenstein, and so is every regular ring.

**How the definition helps.** Serre's theorem gives a regular local ring finite global dimension d, so Extⁱ(M, R) = 0 for every module M and every i &gt; d, and R has finite injective dimension (our own). Applying this at every prime gives the global claim (our own).

**Wikipedia:** [Gorenstein ring](https://en.wikipedia.org/wiki/Gorenstein_ring). It says: “a Gorenstein local ring is a commutative Noetherian local ring R with finite injective dimension as an R-module.”

**Paper or page:** [Dualizing, Lemma 47.21.3.](https://stacks.math.columbia.edu/tag/0AWX). It says: “A regular local ring is Gorenstein. A regular ring is Gorenstein.”

**Sources:**

- [H. Bass, On the ubiquity of Gorenstein rings, Mathematische Zeitschrift 82 (1963) 8–28](https://doi.org/10.1007/BF01112819)

### Power-torsion as a union of annihilators makes local cohomology an Ext colimit

**Remember:** Writing Γ<sub>a</sub>(M) = colim Hom(R/aⁿ, M) makes its derived functors Hⁱ<sub>a</sub>(M) equal colim Extⁱ(R/aⁿ, M).

*True by definition.* Rank \#1537. MSC 13D45 (Local cohomology and commutative rings), 13D07. arXiv math.AC. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For an ideal a of a ring A, the torsion functor Γₐ sends a module M to its elements killed by some power of a. This submodule is the union of the submodules Hom(A/aⁿ, M) (our own). Local cohomology Hⁱₐ is the i-th right derived functor of Γₐ.

**Problem.** For every module M and every i, the local cohomology Hⁱₐ(M) is the colimit over n of Extⁱ(A/aⁿ, M).

**How the definition helps.** Since Γₐ is the filtered colimit of the functors Hom(A/aⁿ, −), its derived functors are the colimits of their derived functors Extⁱ(A/aⁿ, −). This holds because filtered colimits are exact, so cohomology of an injective resolution passes through them (our own).

**Wikipedia:** [Local cohomology](https://en.wikipedia.org/wiki/Local_cohomology). It says: “and for this reason, the local cohomology of an R-module M agrees with a direct limit of Ext modules”

**Paper or page:** [Dualizing, Lemma 47.8.2.](https://stacks.math.columbia.edu/tag/0954). It says: “For any object K of D(A) we have RΓ<sub>I</sub>(K) = hocolim RHom<sub>A</sub>(A/Iⁿ, K) in D(A) and R<sup>qΓ</sup><sub>I</sub>(K) = colim<sub>n</sub> Ext<sub>A</sub><sup>q</sup>(A/Iⁿ, K) as modules for all q ∈ Z.”

**Sources:**

- [R. Hartshorne, Local Cohomology (a seminar given by A. Grothendieck), Lecture Notes in Mathematics 41, Springer, 1967](https://doi.org/10.1007/BFb0073971)
- [A. Grothendieck, SGA 2, Cohomologie locale des faisceaux cohérents et théorèmes de Lefschetz locaux et globaux, Documents Mathématiques 4, SMF, 2005](https://arxiv.org/abs/math/0511279)

### Koszul complexes as tensor products of two-term complexes act as iterated cones

**Remember:** Tensoring the two-term complexes R → R (× fᵢ) builds K(f₁,…,fᵣ) as iterated cones with exact homology sequences.

*True by definition.* Rank \#3771. MSC 13D02 (Syzygies, resolutions, complexes and commutative rings), 18G35. arXiv math.KT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Koszul complex of elements f₁, …, fᵣ of a commutative ring R is a tensor product over R of r two-term complexes. The i-th one is R → R, multiplication by fᵢ from degree one to degree zero (our own).

**Problem.** The Koszul complex on f₁, …, fᵣ is the mapping cone of multiplication by fᵣ on the Koszul complex on f₁, …, fᵣ₋₁.

**How the definition helps.** Tensoring any complex with the two-term complex of f gives the cone of multiplication by f, so the claim follows at once (our own). The work is in matching this with the exterior-algebra definition, signs included (our own).

**Paper or page:** [Stacks Project, More Algebra, Lemma 15.28.8](https://stacks.math.columbia.edu/tag/0629). It says: “is isomorphic to the cone of the map of complexes”

**Sources:** none listed.

### Perfect complexes are exactly the compact objects of the derived category

**Remember:** Bounded complexes of finite projectives are exactly the objects of D(R) whose Hom commutes with all direct sums.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#3686. MSC 13D09 (Derived categories and commutative rings), 18G80. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A complex of R-modules is perfect if it is quasi-isomorphic to a bounded complex of finite projective modules. An object K of the derived category D(R) is compact if maps out of K commute with arbitrary direct sums.

**Problem.** For any ring R, a complex is perfect exactly when it is a compact object of D(R).

**How the definition helps.** Maps from shifts of R compute cohomology, so R is a compact generator of D(R) (our own). The compact generator theorem makes the compact objects the smallest subcategory containing R and closed under shifts, cones and direct summands (our own). That subcategory consists of the perfect complexes (our own).

**Paper or page:** [Stacks Project, More Algebra, Proposition 15.79.3](https://stacks.math.columbia.edu/tag/07LT). It says: “Let R be a ring. For an object K of D(R) the following are equivalent (1) K is perfect, and (2) K is a compact object of D(R).”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 07LT (More Algebra, Proposition 15.79.3)](https://stacks.math.columbia.edu/tag/07LT)
- [A. Neeman, The Grothendieck duality theorem via Bousfield's techniques and Brown representability, J. Amer. Math. Soc. 9 (1996) 205–236](https://doi.org/10.1090/s0894-0347-96-00174-9)

### Hilbert–Samuel polynomials turn 𝔪-primary colengths into dimension and multiplicity

**Remember:** Colengths ℓ(M/IⁿM) become polynomial for large n, with degree dim(M) and leading term giving multiplicity.

*Makes the theorem clean to state or prove.* Rank \#5405. MSC 13D40 (Hilbert-Samuel and Hilbert-Kunz functions; Poincaré series), 13C15, 32S10. arXiv math.AC. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a finitely generated module M over a Noetherian local ring (R, 𝔪) and an 𝔪-primary ideal I, the Hilbert–Samuel function is χ<sub>M</sub><sup>I</sup>(n) = ℓ(M/IⁿM), the length of the Artinian quotient M/IⁿM.

**Problem.** For all sufficiently large n, χ<sub>M</sub><sup>I</sup>(n) agrees with a polynomial of degree d = dim(M), and d! times its leading coefficient is an integer—the Hilbert–Samuel multiplicity e(I, M).

**How the definition helps.** Passing to the associated graded module gr<sub>I</sub>(M) expresses χ<sub>M</sub><sup>I</sup>(n) as partial sums of a graded Hilbert function, whose generating series is rational over (1 − t)<sup>r</sup>, forcing polynomial growth for large n (our own). Proving that the polynomial degree matches the topological Krull dimension d requires Krull's height theorem and systems of parameters (our own).

**Wikipedia:** [Hilbert–Samuel function](https://en.wikipedia.org/wiki/Hilbert%E2%80%93Samuel_function). It says: “It is related to the Hilbert function of the associated graded module grI(M) by the identity χMI(n)=∑i=0nH(grI(M),i). For sufficiently large n, it coincides with a polynomial function of degree equal to dim⁡(grI(M)), often called the Hilbert-Samuel polynomial”

**Sources:**

- M. F. Atiyah &amp; I. G. Macdonald, Introduction to Commutative Algebra (1969), Ch. 11

### Hochschild–Kostant–Rosenberg equates smooth Hochschild homology with forms

**Remember:** Deriving A ⊗<sub>A⊗A</sub> A gives Hochschild homology HH<sub>n</sub>(A/k), which equals Kähler n-forms Ωⁿ<sub>A/k</sub> for smooth algebras.

*Makes the theorem clean to state or prove.* Rank \#1827. MSC 13D03 ((Co)homology of commutative rings and algebras (e.g., Hochschild, André-Quillen, cyclic, dihedral, etc.)), 13N05. arXiv math.AC, math.KT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The Hochschild homology of a commutative k-algebra A is HH<sub>n</sub>(A/k) = Tor<sub>n</sub><sup>A ⊗<sub>k</sub> A</sup>(A, A) (when A is flat over k), computed by the bar complex with differential from alternating multiplications.

**Problem.** For every smooth commutative algebra A over a field (or ring) k, the antisymmetrization map gives an isomorphism Ωⁿ<sub>A/k</sub> ≅ HH<sub>n</sub>(A/k) for all n ≥ 0 (Hochschild–Kostant–Rosenberg theorem).

**How the definition helps.** Viewing HH\_\*(A/k) as Tor<sup>A ⊗ A</sup>(A, A) lets Zariski localization reduce smoothness to polynomial rings, where the Koszul resolution of the diagonal immediately computes an exterior algebra on Ω¹<sub>A/k</sub> (our own). Passing to singular or non-flat characteristic-p rings breaks naive HKR and motivates derived and topological Hochschild homology (our own).

**Wikipedia:** [Hochschild homology](https://en.wikipedia.org/wiki/Hochschild_homology). It says: “In the smooth case, i.e. for a smooth algebra A, the Hochschild-Kostant-Rosenberg theorem states there is an isomorphism ΩA/kn≅HHn(A/k) for every n≥0.”

**Sources:**

- G. Hochschild, B. Kostant &amp; A. Rosenberg, Differential forms on regular affine algebras, Trans. AMS 102 (1962)

### Deriving Kähler differentials extends Jacobi–Zariski to a triangle

**Remember:** Applying Ω(−/A) to a simplicial polynomial resolution of B defines L(B/A) and makes transitivity exact in all degrees.

*Makes the theorem clean to state or prove.* Rank \#1762. MSC 13D03 ((Co)homology of commutative rings and algebras (e.g., Hochschild, André-Quillen, cyclic, dihedral, etc.)), 18G31. arXiv math.AC, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The cotangent complex L(B/A) of an A-algebra B is the Kähler differentials of a resolution. Choose a cofibrant simplicial resolution P → B by polynomial A-algebras, and take the chain complex of Ω(P/A) ⊗<sub>P</sub> B (our own).

**Problem.** For ring maps A → B → C, there is a distinguished triangle X → L(C/A) → L(C/B) → X\[1\] with X = L(B/A) ⊗ᴸ<sub>B</sub> C (our own). Its homology sequence ends with Ω(B/A) ⊗<sub>B</sub> C → Ω(C/A) → Ω(C/B) → 0 (our own).

**How the definition helps.** For polynomial algebras the sequence of Kähler differentials is split exact, so compatible resolutions give a degreewise split sequence and hence a triangle (our own). Degree-zero homology is the ordinary differentials, and negative homology vanishes (our own). So the long exact sequence of the triangle ends with the classical sequence (our own).

**Wikipedia:** [Cotangent complex](https://en.wikipedia.org/wiki/Cotangent_complex). It says: “This sequence is exact on the left if the morphism f is smooth.”

**Paper or page:** [Cotangent, tag 08QX](https://stacks.math.columbia.edu/tag/08QX). It says: “Let A → B → C be ring maps. There is a canonical distinguished triangle L<sub>B</sub>/A ⊗ᴸ<sub>B</sub> C → L<sub>C</sub>/A → L<sub>C</sub>/B → L<sub>B</sub>/A ⊗ᴸ<sub>B</sub> C\[1\] in D(C).”

**Sources:**

- [Luc Illusie, Complexe Cotangent et Déformations I, Lecture Notes in Mathematics 239, Springer (1971)](https://doi.org/10.1007/BFb0059052)
- [Daniel Quillen, Homotopical Algebra, Lecture Notes in Mathematics 43, Springer (1967)](https://doi.org/10.1007/BFb0097438)

### Local cohomology makes Cohen–Macaulay mean nonvanishing in one degree

**Remember:** Since Hⁱ\_𝔪(M) vanishes below depth and above dim and is nonzero at both, Cohen–Macaulay means one nonzero degree.

*Makes the theorem clean to state or prove.* Rank \#3935. MSC 13D45 (Local cohomology and commutative rings), 13C14. arXiv math.AC. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A nonzero finite module M over a Noetherian local ring is Cohen–Macaulay when its depth equals its dimension. The depth is the greatest length of a sequence in the maximal ideal 𝔪 whose terms are nonzerodivisors on M modulo the earlier terms. Local cohomology Hⁱ\_𝔪(M) is the i-th right derived functor of the functor of elements killed by a power of 𝔪.

**Problem.** Hⁱ\_𝔪(M) is zero below the depth and above the dimension of M, and nonzero at both ends. So M is Cohen–Macaulay exactly when Hⁱ\_𝔪(M) is nonzero for only one i.

**How the definition helps.** When the two ends are equal, the nonzero range is a single degree. The lower end follows from writing Hⁱ\_𝔪 as a colimit of Ext modules, which detect depth. The upper end is Grothendieck's vanishing and nonvanishing theorem, where the real work lies.

**Wikipedia:** [Local cohomology](https://en.wikipedia.org/wiki/Local_cohomology). It says: “These two bounds together yield a characterisation of Cohen–Macaulay modules over local rings: they are precisely those modules where Hⁿ<sub>m</sub>(M) vanishes for all but one n.”

**Paper or page:** [Dualizing, Lemma 47.11.1.](https://stacks.math.columbia.edu/tag/0AVZ), [Local Cohomology, Lemma 51.4.7.](https://stacks.math.columbia.edu/tag/0DXC), [Local Cohomology, Lemma 51.4.9.](https://stacks.math.columbia.edu/tag/0DXE). It says: “the smallest integer i such that H<sup>i</sup><sub>I</sub>(M) is nonzero.”

**Sources:**

- [R. Hartshorne, Local Cohomology (a seminar given by A. Grothendieck), Lecture Notes in Mathematics 41, Springer, 1967](https://doi.org/10.1007/BFb0073971)

### Minimal free resolutions over local rings reveal projective dimension

**Remember:** Requiring differential entries to lie in 𝔪 kills differentials mod 𝔪, making resolution length equal pd(M).

*True by definition.* Rank \#8108. MSC 13D05 (Homological dimension and commutative rings). arXiv math.AC. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A free resolution over a Noetherian local ring is minimal if all matrix entries of its differentials lie in the maximal ideal (our own). Equivalently, each differential becomes zero after tensoring with the residue field (our own).

**Problem.** Let M be a nonzero finitely generated module over a Noetherian local ring with residue field k. Its projective dimension is the largest i with Torᵢ(M, k) ≠ 0, or infinity if there is no largest i.

**How the definition helps.** Every finitely generated module has a minimal free resolution, built by choosing a minimal generating set at each step (our own). Its differentials vanish after tensoring with k, so the dimension of Torᵢ(M, k) is the rank of the i-th term (our own). Nonzero Tor forbids a shorter resolution, and vanishing above degree n makes the minimal resolution stop there (our own).

**Paper or page:** [Homological Local, Corollary 4.7.](https://math.uchicago.edu/~amathew/CRing.pdf). It says: “Then pd(M) is the largest integer n such that Torₙ(M, k) ≠ 0.”

**Sources:** none listed.

### Graded free resolutions make Hilbert series a polynomial over (1 − t)ⁿ

**Remember:** Additivity of Hilbert series along a finite graded free resolution yields P(t)/(1 − t)ⁿ and the Hilbert polynomial.

*Makes the theorem clean to state or prove.* Rank \#6219. MSC 13D02 (Syzygies, resolutions, complexes and commutative rings), 13D40. arXiv math.AC. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let S = k\[x₁,…,xₙ\] with k a field and each variable of degree one. The Hilbert series of a finitely generated graded S-module M is ∑ dimₖ(M<sub>d</sub>) tᵈ, where M<sub>d</sub> is the degree-d part (our own).

**Problem.** The Hilbert series of a finitely generated graded S-module generated in degrees ≥ 0 equals K(t)/(1 − t)ⁿ for a polynomial K(t) with integer coefficients. Hence the dimension of its degree-d part agrees with a polynomial in d for all large d (Hilbert's theorem).

**How the definition helps.** The Hilbert series is additive on exact sequences, and the shifted free module S(−j) has series tʲ/(1 − t)ⁿ (our own). The syzygy theorem gives a finite graded free resolution of M by sums of such modules (our own). Additivity turns it into K(t)/(1 − t)ⁿ with K(t) = ∑ (−1)ⁱ βᵢⱼ tʲ, where βᵢⱼ counts degree-j generators in step i (our own). Expanding 1/(1 − t)ⁿ then shows that the coefficients agree with a polynomial in d for large d (our own).

**Wikipedia:** [Hilbert series and Hilbert polynomial](https://en.wikipedia.org/wiki/Hilbert_series_and_Hilbert_polynomial). It says: “Every graded module M over a graded regular ring R has a graded free resolution because of the Hilbert syzygy theorem”

**Paper or page:** [Algebra, Proposition 10.58.7](https://stacks.math.columbia.edu/tag/00K1). It says: “If S₊ is generated by elements of degree 1, then this function is a numerical polynomial.”

**Sources:** none listed.

### Čech complexes compute local cohomology and bound its cohomological dimension

**Remember:** Computing Hⁱ<sub>I</sub>(M) from the r-term Čech complex on I = (f₁,…,fᵣ) forces vanishing for all i &gt; r.

*True by definition.* Rank \#9323. MSC 13D45 (Local cohomology and commutative rings). arXiv math.AC. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let f₁,…,fᵣ generate an ideal of a ring, and let M be a module. The augmented Čech complex of M has in degree j the sum of the localizations of M at the products of j distinct generators. It has terms only for 0 ≤ j ≤ r, and its differentials are alternating sums of localization maps (our own).

**Problem.** Over a Noetherian ring, let I be an ideal generated by r elements. Local cohomology at I, the derived functors of I-power torsion, vanishes in degrees above r for every module.

**How the definition helps.** The Čech complex has no terms above degree r, so its cohomology vanishes there (our own). Over a Noetherian ring, a comparison theorem identifies its cohomology with local cohomology (our own).

**Paper or page:** [Local Cohomology, Lemma 51.4.3.](https://stacks.math.columbia.edu/tag/0DX9). It says: “cd(A, I) is at most equal to the number of generators of I”

**Sources:** none listed.

### Bass numbers count indecomposable injectives in minimal injective resolutions

**Remember:** Dimensions μᵢ(𝔭, M) of Extⁱ(κ(𝔭), M\_𝔭) count copies of E(R/𝔭) in the i-th minimal injective term.

*True by definition.* Rank \#11229. MSC 13D05 (Homological dimension and commutative rings), 13C11. arXiv math.AC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The i-th Bass number of a module M over a commutative Noetherian ring R at a prime 𝔭 is μᵢ(𝔭, M) = dim<sub>κ(𝔭)</sub> Extⁱ<sub>R\_𝔭</sub>(κ(𝔭), M\_𝔭), where κ(𝔭) is the residue field at 𝔭.

**Problem.** In a minimal injective resolution of a finitely generated module M over a Noetherian ring, the i-th term is ⊕\_𝔭 E(R/𝔭)<sup>μᵢ(𝔭, M)</sup>, and a local ring R of dimension d is Gorenstein iff μᵢ(𝔪, R) = δ<sub>i,d</sub>.

**How the definition helps.** Applying Hom(κ(𝔭), −) to a minimal injective resolution kills every differential because essentiality keeps maps out of κ(𝔭) inside the socle, turning Extⁱ directly into the multiplicity of E(R/𝔭) (our own). Showing μᵢ(𝔪, R) stays finite and characterizes Gorenstein rings shifts the work to Matlis decomposition and Ischebeck's lemma (our own).

**Wikipedia:** [Bass number](https://en.wikipedia.org/wiki/Bass_number). It says: “The Bass numbers describe the minimal injective resolution of a finitely-generated module M over a Noetherian ring: for each prime ideal p there is a corresponding indecomposable injective module, and the number of times this occurs in the ith term of a minimal resolution of M is the Bass number μi(p,M).”

**Sources:**

- H. Bass, On the ubiquity of Gorenstein rings, Math. Z. 82 (1963)

### Serre quotients localize module categories by hereditary torsion classes

**Remember:** Quotienting Mod(R) by a hereditary torsion class 𝒯 gives an abelian localization with exact projection.

*True by definition.* Rank \#12608. MSC 13D30 (Torsion theory for commutative rings), 13C60. arXiv math.AC, math.CT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A hereditary torsion class 𝒯 in Mod(R) is a full subcategory closed under submodules, quotients, extensions, and arbitrary direct sums (equivalently, a localizing Serre subcategory). Its Serre quotient Mod(R)/𝒯 formally inverts maps with kernel and cokernel in 𝒯.

**Problem.** There is a canonical exact localization functor Q: Mod(R) → Mod(R)/𝒯 with kernel 𝒯 and a universal property for all exact functors annihilating 𝒯 (Gabriel's localization).

**How the definition helps.** Declaring all 𝒯-torsion modules to be zero turns morphisms with 𝒯-kernel and 𝒯-cokernel into isomorphisms while preserving abelianness and exactness by construction (our own). Representing the quotient explicitly via Gabriel filters of ideals and rings of quotients carries the concrete ring-theoretic work (our own).

**Wikipedia:** [Quotient of an abelian category](https://en.wikipedia.org/wiki/Quotient_of_an_abelian_category). It says: “There is a canonical exact functor Q:𝒜→𝒜/ℬ whose kernel is ℬ, and 𝒜/ℬ is in a certain sense the most general abelian category with this property.”

**Sources:**

- B. Stenström, Rings of Quotients (1975), Ch. VI

### Fine multigrading turns face-ring Betti numbers into simplicial homology

**Remember:** Grading Stanley–Reisner ring k\[Δ\] by ℕⁿ lets Hochster's formula read Torᵢ(k\[Δ\], k) off reduced simplicial homology.

*Makes the theorem clean to state or prove.* Rank \#8146. MSC 13D02 (Syzygies, resolutions, complexes and commutative rings), 13F55, 05E45. arXiv math.AC, math.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The face ring k\[Δ\] of a simplicial complex Δ on n vertices is k\[x₁,…,xₙ\] modulo the squarefree monomials of nonfaces. Grade it finely, with xⱼ in its own degree eⱼ, and let β(i,b) be the dimension of Torᵢ(k\[Δ\], k) in degree b (our own).

**Problem.** The fine Betti numbers β(i,b) of a face ring vanish unless b is squarefree, that is, a vertex subset W. Then β(i,W) is the dimension of the reduced homology, in degree \|W\| − i − 1, of Δ restricted to W, the faces inside W (Hochster's formula).

**How the definition helps.** Fine grading splits the Koszul complex that computes Tor into one piece for each degree (our own). In squarefree degree W that piece is the simplicial cochain complex of Δ restricted to W, shifted so that degree i gives reduced cohomology, of the same dimension as homology, in degree \|W\| − i − 1 (our own). In other degrees a repeated variable pairs terms off, so the piece is exact (our own).

**Wikipedia:** [Stanley–Reisner ring](https://en.wikipedia.org/wiki/Stanley%E2%80%93Reisner_ring). It says: “The face ring k\[Δ\] is a multigraded algebra over k all of whose components with respect to the fine grading have dimension at most 1. Consequently, its homology can be studied by combinatorial and geometric methods.”

**Paper or page:** [Betti Cones of Stanley-Reisner Ideals](https://arxiv.org/abs/2401.05962v1). It says: “For any integers 0≤i≤n and d, we have β<sub>i,d</sub>(I\_Δ) = ∑<sub>U∈(V choose d)</sub> dim\_𝕂 H̃<sub>d−i−2</sub>(Δ<sub>U</sub>) where (V choose d) denotes the subsets of V of size d.”

**Sources:** none listed.

### Ranks and minor ideals make exactness of free complexes checkable

**Remember:** Buchsbaum–Eisenbud tests exactness of a finite free complex purely by rank sums and depths of minor ideals.

*Makes the theorem clean to state or prove.* Rank \#12023. MSC 13D02 (Syzygies, resolutions, complexes and commutative rings), 13C15. arXiv math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let φ be a map of finite free modules over a nonzero commutative ring. Its rank is the largest size of a nonzero minor of its matrix, where the empty minor counts as 1. I(φ) is the ideal generated by the minors of that size (our own).

**Problem.** Let 0 → Fₑ → … → F₀ be a complex of finite free modules over a Noetherian local ring R, with maps φᵢ from Fᵢ. It is exact except at F₀ exactly when, for each i, rank φᵢ + rank φᵢ₊₁ = rank Fᵢ and I(φᵢ) is R or contains a regular sequence of length i (Buchsbaum–Eisenbud).

**How the definition helps.** Rank and I(φ) turn exactness into a depth condition on ideals of minors. The case of one map is McCoy's theorem. It says that φ is injective exactly when its rank is the rank of its source and I(φ) has zero annihilator. The general case localizes at the primes that contain some I(φᵢ), and then uses the depth lemma for exact sequences (our own).

**Paper or page:** [Algebra, Proposition 10.102.9](https://stacks.math.columbia.edu/tag/00N1), [More Algebra, Lemma 15.15.6](https://stacks.math.columbia.edu/tag/00MX). It says: “I(φᵢ) = R, or I(φᵢ) contains a regular sequence of length i.”

**Sources:**

- [D. A. Buchsbaum and D. Eisenbud, What makes a complex exact?, Journal of Algebra 25 (1973), 259–268.](https://doi.org/10.1016/0021-8693(73)90044-6)

### Akizuki–Hopkins–Levitzki makes Artinian rings Noetherian of dimension zero

**Remember:** Nilpotence of the Jacobson radical gives field-module layers, making Artinian iff Noetherian of dim 0.

*Makes the theorem clean to state or prove.* Rank \#6087. MSC 13E10 (Commutative Artinian rings and modules, finite-dimensional algebras), 13E05. arXiv math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A commutative ring R is Artinian if ideals satisfy DCC, Noetherian if ideals satisfy ACC, and of Krull dimension zero if every prime ideal of R is maximal.

**Problem.** A commutative ring R is Artinian if and only if R is Noetherian and has Krull dimension zero; in particular, every Artinian ring is automatically Noetherian (Akizuki–Hopkins–Levitzki theorem).

**How the definition helps.** Filtering R by powers of its nilpotent Jacobson radical J leaves successive quotients Jⁱ/Jⁱ⁺¹ that are modules over the finite product of fields R/J, where DCC and ACC both mean finite vector-space dimension (our own). The key asymmetry is that DCC forces J to be nilpotent and primes maximal, whereas ACC alone allows infinite descending chains like ℤ (our own).

**Wikipedia:** [Hopkins–Levitzki theorem](https://en.wikipedia.org/wiki/Hopkins%E2%80%93Levitzki_theorem). It says: “the theorem states that if R is a semiprimary ring and M is an R-module, the three module conditions Noetherian, Artinian and "has a composition series" are equivalent. ... a right Artinian ring is also right Noetherian.”

**Sources:**

- Y. Akizuki, Teilerkettensatz und Vielfachenkettensatz, Proc. Phys.-Math. Soc. Japan 17 (1935)

### Cohen's theorem makes finite generation of prime ideals suffice for Noetherianity

**Remember:** A maximal non-finitely-generated ideal must be prime, so testing only prime ideals certifies a ring is Noetherian.

*Makes the theorem clean to state or prove.* Rank \#7366. MSC 13E05 (Commutative Noetherian rings and modules), 13A15. arXiv math.AC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A commutative ring R is Noetherian if every ideal of R is finitely generated; a prime ideal 𝔭 is proper with ab ∈ 𝔭 forcing a ∈ 𝔭 or b ∈ 𝔭.

**Problem.** A commutative ring is Noetherian if and only if every prime ideal of R is finitely generated (Cohen's theorem).

**How the definition helps.** By Zorn's lemma, if non-finitely-generated ideals exist there is a maximal one I; if ab ∈ I with a, b ∉ I then both I + (a) and (I : a) strictly contain I and are finitely generated, which forces I itself to be finitely generated—so I must be prime (our own). The proof shifts all work to a short colon-ideal splitting lemma (our own).

**Wikipedia:** [Irvin Cohen](https://en.wikipedia.org/wiki/Irvin_Cohen). It says: “In 1950, he proved that a commutative ring whose prime ideals are all finitely generated is a Noetherian ring.”

**Sources:**

- I. S. Cohen, Commutative rings with restricted minimum condition, Duke Math. J. 17 (1950)

### Finite presentation turns flat modules into locally free projectives

**Remember:** A finitely presented flat module is projective and locally free, linking flatness to vector bundles.

*Rules out counterexamples.* Rank \#8192. MSC 13E15 (Commutative rings and modules of finite generation or presentation; number of generators), 13C11, 13C10. arXiv math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** An R-module is finitely presented if it is the cokernel of a map between finite free R-modules, and flat if tensoring with it preserves injections (our own).

**Problem.** A module is finite projective, a direct summand of a finite free module, exactly when it is finitely presented and flat. This holds exactly when it is finite locally free: it becomes finite free after inverting each of finitely many elements that generate the unit ideal.

**How the definition helps.** Over a local ring a finitely presented flat module is free, and finite presentation spreads a basis to a neighborhood, so the module is finite locally free (our own). Finite locally free modules are summands of finite free modules, which are flat and finitely presented (our own). Without finite presentation, an infinite product of fields modulo the finitely supported sequences is cyclic and flat but not projective (our own).

**Paper or page:** [Stacks Project, Algebra, Lemma 10.83.1](https://stacks.math.columbia.edu/tag/058R), [Stacks Project, Algebra, Lemma 10.78.2](https://stacks.math.columbia.edu/tag/00NX). It says: “Let M be an R-module. Then M is finite projective if and only if M is finitely presented and flat.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 058R (Algebra, Lemma 10.83.1)](https://stacks.math.columbia.edu/tag/058R)
- [The Stacks Project Authors, The Stacks Project, Tag 00NX (Algebra, Lemma 10.78.2)](https://stacks.math.columbia.edu/tag/00NX)

### Finitely presented modules are exactly compact objects for filtered colimits

**Remember:** Finitely many generators and relations let Hom(N, −) commute with every filtered colimit of modules.

*True by definition.* Rank \#6832. MSC 13E15 (Commutative rings and modules of finite generation or presentation; number of generators), 18A30. arXiv math.AC, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An R-module N is finitely presented if it is the cokernel of a map between two finite free R-modules. So a map out of N is fixed by finitely many generator images that satisfy finitely many relations.

**Problem.** Let M be the colimit of a filtered system of R-modules Mᵢ. N is finitely presented exactly when colim Hom<sub>R</sub>(N,Mᵢ) → Hom<sub>R</sub>(N,M) is bijective for every such system, so every map from N to M factors through a stage.

**How the definition helps.** Finitely many generator images and relations all lift to, and hold at, one stage of a filtered system (our own). Conversely, N is a filtered colimit of finitely presented modules, and the property makes N a retract of one of them (our own). Retracts of finitely presented modules are finitely presented (our own).

**Paper or page:** [Stacks Project, Algebra, Lemma 10.11.4](https://stacks.math.columbia.edu/tag/0G8P), [Stacks Project, Algebra, Lemma 10.127.3](https://stacks.math.columbia.edu/tag/00QO), [The CRing Project, Various, Proposition 3.3](https://math.uchicago.edu/~amathew/CRing.pdf). It says: “Let N be an R-module. The following are equivalent (1) N is a finitely presented R-module, (2) for any filtered colimit M = colim Mᵢ of R-modules the map colim Hom(N, Mᵢ) → Hom(N, M) is bijective.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 0G8P (Algebra, Lemma 10.11.4)](https://stacks.math.columbia.edu/tag/0G8P)
- [The Stacks Project Authors, The Stacks Project, Tag 00QO (Algebra, Lemma 10.127.3)](https://stacks.math.columbia.edu/tag/00QO)
- [The CRing Project, Various, Proposition 3.3](https://math.uchicago.edu/~amathew/CRing.pdf)

### The Artin–Tate lemma descends finite algebra generation through finite extensions

**Remember:** Collecting finitely many structure constants in B makes B a Noetherian subalgebra over which C is already finite.

*Makes the theorem clean to state or prove.* Rank \#9571. MSC 13E15 (Commutative rings and modules of finite generation or presentation; number of generators), 13B02. arXiv math.AC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For commutative algebras A ⊆ B ⊆ C, C is of finite type over A if C = A\[c₁, …, c<sub>m</sub>\] is a finitely generated A-algebra, and C is finite over B if C is a finitely generated B-module.

**Problem.** If A is Noetherian, C is a finitely generated A-algebra, and C is a finite B-module for an intermediate ring A ⊆ B ⊆ C, then B is also a finitely generated A-algebra (Artin–Tate lemma).

**How the definition helps.** Adjoining to A the finitely many coefficients in B needed to express the algebra generators and products of module generators of C yields a Noetherian subalgebra B₀ ⊆ B over which C is finite, forcing its B₀-submodule B to be finitely generated too (our own). This one-paragraph trick yields sleek proofs of Zariski's lemma and Emmy Noether's finite-group invariant theorem (our own).

**Wikipedia:** [Artin–Tate lemma](https://en.wikipedia.org/wiki/Artin%E2%80%93Tate_lemma). It says: “Let A be a commutative Noetherian ring and B⊂C commutative algebras over A. If C is of finite type over A and if C is finite over B, then B is of finite type over A.”

**Sources:**

- E. Artin &amp; J. Tate, A note on finite ring extensions, J. Math. Soc. Japan 3 (1951)

### Eakin–Nagata descends the Noetherian property along finite extensions

**Remember:** When B is a Noetherian ring finite as an A-module, descending chain tests force the subring A to be Noetherian too.

*Makes the theorem clean to state or prove.* Rank \#12278. MSC 13E05 (Commutative Noetherian rings and modules), 13B02. arXiv math.AC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A ring extension A ⊆ B is finite if B is finitely generated as an A-module.

**Problem.** If A ⊆ B is a finite extension of commutative rings and B is Noetherian, then A is also Noetherian (Eakin–Nagata theorem).

**How the definition helps.** Using the injective-module or Noetherian-induction characterization of Noetherianity reduces the ring-descent question to a finite A-module B that is already Noetherian over itself (our own). Without module-finiteness the descent fails badly, as non-Noetherian subrings of polynomial rings show (our own).

**Wikipedia:** [Eakin–Nagata theorem](https://en.wikipedia.org/wiki/Eakin%E2%80%93Nagata_theorem). It says: “the Eakin–Nagata theorem states: given commutative rings A⊂B such that B is finitely generated as a module over A, if B is a Noetherian ring, then A is a Noetherian ring.”

**Sources:**

- M. Nagata, A type of subrings of a Noetherian ring, J. Math. Kyoto Univ. 8 (1968)

### Forster–Swan bounds global module generators from local generator counts

**Remember:** Maximizing local generator count μ(M\_𝔭) + dim(R/𝔭) over Supp(M) upper-bounds the global generators μ(M).

*Makes the theorem clean to state or prove.* Rank \#10481. MSC 13E15 (Commutative rings and modules of finite generation or presentation; number of generators), 13C15, 19A15. arXiv math.AC, math.KT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a finitely generated module M over a commutative Noetherian ring R, μ<sub>R</sub>(M) denotes the minimum number of generators of M, and μ(M\_𝔭) = dim<sub>κ(𝔭)</sub>(M\_𝔭/𝔭M\_𝔭) by Nakayama's lemma.

**Problem.** For any finitely generated module M over a commutative Noetherian ring R, μ<sub>R</sub>(M) ≤ max<sub>𝔭 ∈ Supp(M)</sub> (μ(M\_𝔭) + dim(R/𝔭)) (Forster–Swan theorem).

**How the definition helps.** Adding dim(R/𝔭) at each prime budgets exactly one extra global generator per Krull dimension to avoid bad prime loci via prime avoidance, turning local Nakayama counts into a sharp global bound (our own). In particular, every projective module of rank r over a d-dimensional ring needs at most r + d generators (our own).

**Wikipedia:** [Forster–Swan theorem](https://en.wikipedia.org/wiki/Forster%E2%80%93Swan_theorem). It says: “The Forster–Swan theorem is a result from commutative algebra that states an upper bound for the minimal number of generators of a finitely generated module M over a commutative Noetherian ring.”

**Sources:**

- R. G. Swan, The number of generators of a module, Math. Z. 102 (1967)

### Coherent rings give finitely presented modules finite free resolutions

**Remember:** A ring is coherent when every finitely generated ideal is finitely presented, keeping relation kernels finite.

*True by definition. Confidence: medium.* Rank \#12308. MSC 13E15 (Commutative rings and modules of finite generation or presentation; number of generators), 13D02. arXiv math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A commutative ring is coherent if every map between finitely presented modules, cokernels of maps between finite free modules, has a finitely presented kernel (our own).

**Problem.** Over a coherent ring, every finitely presented module has a free resolution with finite rank in each degree.

**How the definition helps.** Each kernel in the resolution is again finitely presented, so each step needs only a finite free module. Map a finite free module onto the module, then repeat with the finitely presented kernel (our own). The work moves to showing that this agrees with the usual definition by finitely generated ideals (our own).

**nLab:** [coherent ring](https://ncatlab.org/nlab/show/coherent+ring). It says: “A ring is left coherent iff every finitely presented left module has a resolution by finitely presented projective left modules.”

**Sources:** none listed.

### Discrete valuations make every nonzero ideal of a DVR a uniformizer power

**Remember:** A ℤ-valued valuation v makes R = {v ≥ 0} a local PID whose every nonzero ideal is (πⁿ) for v(π) = 1.

*True by definition. Confidence: medium.* Rank \#4803. MSC 13F30 (Valuation rings), 12J10. arXiv math.AC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A discrete valuation on a field is a map v from the nonzero elements onto ℤ. It satisfies v(xy) = v(x) + v(y) and v(x + y) ≥ min(v(x), v(y)). Its discrete valuation ring is 0 together with the elements x with v(x) ≥ 0.

**Problem.** In a discrete valuation ring, every nonzero ideal is generated by a power of a uniformizer, an element of value one.

**How the definition helps.** A nonzero x divides y in the ring exactly when v(y) ≥ v(x), because then y/x has value at least 0 (our own). A nonzero ideal contains an element a of least value n, since its values are nonnegative integers (our own). For a uniformizer t, a and tⁿ divide each other, and a divides every member, so the ideal is (tⁿ) (our own).

**Paper or page:** [Proposition 4.13.](https://math.uchicago.edu/~amathew/CRing.pdf). It says: “is of the form (tⁿ) for some unique n ≥ 0.”

**Sources:** none listed.

### Valuation rings linearly order ideals and intersect to integral closure

**Remember:** A subring holding x or x⁻¹ for every nonzero x ∈ K has linearly ordered ideals and captures integral closure.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#1673. MSC 13F30 (Valuation rings), 13B22. arXiv math.AC, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A valuation ring of a field K is a subring D such that, for every nonzero x in K, x or 1/x lies in D.

**Problem.** The integral closure of a domain A in its fraction field K is the intersection of all valuation rings of K that contain A.

**How the definition helps.** Each valuation ring is integrally closed: if x is integral but not in D, then x⁻¹ ∈ D, and dividing the monic equation by xⁿ⁻¹ puts x in D (our own). Conversely, if x is not integral over A, then x⁻¹ is a nonunit of A\[x⁻¹\] (our own). A valuation ring that dominates a localization at a maximal ideal containing x⁻¹ then excludes x (our own).

**Wikipedia:** [Valuation ring](https://en.wikipedia.org/wiki/Valuation_ring). It says: “In fact, the integral closure of an integral domain A in the field of fractions K of A is the intersection of all valuation rings of K containing A.”

**Sources:**

- [W. Krull, Beiträge zur Arithmetik kommutativer Integritätsbereiche VI, Mathematische Zeitschrift 45 (1939) 1–19](https://doi.org/10.1007/BF01580269)

### Krull–Akizuki keeps one-dimensional reduced Noetherian overrings Noetherian

**Remember:** In dim 1, finite colength of nonzero ideals keeps every overring in a finite field extension Noetherian.

*Makes the theorem clean to state or prove.* Rank \#8271. MSC 13F05 (Dedekind, Prüfer, Krull and Mori rings and their generalizations), 13B22, 13E05. arXiv math.AC, math.NT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An overring B of a one-dimensional reduced Noetherian ring A inside a finite extension L of its total ring of fractions is any intermediate subring A ⊆ B ⊆ L.

**Problem.** For a one-dimensional reduced Noetherian ring A and finite extension L of its total ring of fractions, every reduced intermediate ring A ⊆ B ⊆ L is Noetherian of dimension ≤ 1, with B/I finite over A for every nonzero ideal I (Krull–Akizuki theorem). In particular, the integral closure of a Dedekind domain in any finite extension is Dedekind.

**How the definition helps.** Because dim(A) = 1 forces A/aA to have finite length, bounding lengths of B/aB uniformly proves every nonzero ideal of B has finite colength and hence is finitely generated over A—even when B itself is not a finite A-module (our own). Higher dimensions lose this property, where Mori–Nagata replaces Noetherianity with Krull domains (our own).

**Wikipedia:** [Krull–Akizuki theorem](https://en.wikipedia.org/wiki/Krull%E2%80%93Akizuki_theorem). It says: “Let A be a one-dimensional reduced noetherian ring, K its total ring of fractions. Suppose L is a finite extension of K. If A⊂B⊂L and B is reduced, then B is a noetherian ring of dimension at most one. ... One important consequence of the theorem is that the integral closure of a Dedekind domain A in a finite extension of the field of fractions of A is again a Dedekind domain.”

**Sources:**

- H. Matsumura, Commutative Ring Theory (1986), Theorem 11.7

### Arbitrary ordered value groups give every valuation ring a valuation

**Remember:** Ordering K×/R× by divisibility in R builds a totally ordered value group whose nonnegative part is R.

*True by definition.* Rank \#2424. MSC 13F30 (Valuation rings), 12J20. arXiv math.AC, math.NT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A valuation on a field K is a homomorphism v from the multiplicative group K× to any totally ordered abelian group. It must satisfy v(x+y) ≥ min(v(x),v(y)), with v(0) = ∞ (our own). A valuation ring D of K is a subring that contains x or x⁻¹ for every x ∈ K×.

**Problem.** Every valuation ring D of K comes from a valuation on K, with D the set of elements of value at least 0.

**How the definition helps.** Take the group K×/D×, with \[x\] ≥ \[y\] when x/y ∈ D; the inverse test makes this a total order (our own). The projection is a valuation whose elements of value at least 0 form D, after adding zero (our own). The sum rule holds because x/y ∈ D gives (x+y)/y = x/y + 1 ∈ D (our own).

**Wikipedia:** [Valuation ring](https://en.wikipedia.org/wiki/Valuation_ring). It says: “take Γ to be the quotient K×/D× of the unit group of K by the unit group of D, and take ν to be the natural projection.”

**Sources:**

- [Wolfgang Krull, Allgemeine Bewertungstheorie, Journal für die reine und angewandte Mathematik 167 (1932)](https://doi.org/10.1515/crll.1932.167.160)

### Toric ideals of monomial differences link affine semigroups to toric geometry

**Remember:** Kernels of monomial maps are generated by binomials x<sup>u</sup> − x<sup>v</sup> encoding lattice relations of toric rings.

*True by definition.* Rank \#10616. MSC 13F65 (Commutative rings defined by binomial ideals, toric rings, etc.), 14M25. arXiv math.AC, math.AG, math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A toric ideal I<sub>A</sub> ⊆ k\[x₁, …, xₙ\] is the kernel of a k-algebra map k\[x₁, …, xₙ\] → k\[t₁<sup>±1</sup>, …, t<sub>d</sub><sup>±1</sup>\] sending each x<sub>i</sub> to a Laurent monomial t<sup>a<sub>i</sub></sup>; it is a prime ideal generated by differences of two monomials x<sup>u</sup> − x<sup>v</sup>.

**Problem.** Every toric ideal is prime and generated by pure binomials x<sup>u</sup> − x<sup>v</sup> with Au = Av, its quotient is the affine semigroup ring k\[ℕA\], and if ℕA is saturated (normal) then k\[ℕA\] is Cohen–Macaulay (Hochster's theorem).

**How the definition helps.** Because the torus grading splits any polynomial in the kernel into homogeneous pieces of equal lattice weight Au = Av, differences of two monomials generate I<sub>A</sub> immediately, turning toric geometry into integer-lattice linear algebra (our own). Proving Cohen–Macaulayness of normal affine semigroup rings shifts the work to Hochster's shellable-cone homology argument (our own).

**Wikipedia:** [Toric ideal](https://en.wikipedia.org/wiki/Toric_ideal). It says: “In algebra, a toric ideal is an ideal generated by differences of two monomials. An affine or projective algebraic variety defined by a toric prime ideal or a homogeneous toric ideal is an affine or projective toric variety.”

**Sources:**

- B. Sturmfels, Gröbner Bases and Convex Polytopes (1996), Ch. 4

### Zariski–Samuel splits commutative principal ideal rings into PIDs and local factors

**Remember:** Allowing zero divisors in a principal ideal ring produces a finite product of PIDs and special local Artinian PIRs.

*Makes the theorem clean to state or prove.* Rank \#8961. MSC 13F10 (Principal ideal rings), 13E10. arXiv math.AC. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A commutative principal ideal ring (PIR) is a ring in which every ideal is generated by one element. A special principal ring is a local Artinian PIR, whose only ideals are powers of its maximal ideal (π).

**Problem.** Every commutative principal ideal ring decomposes as a finite direct product of principal ideal domains and special principal rings (Zariski–Samuel theorem); equivalently, every factor is a quotient of a PID (Hungerford).

**How the definition helps.** Prime ideals in a PIR are either minimal and zero-dimensional (giving local Artinian powers (π)<sup>k</sup>) or height-one domains (giving PIDs), and comaximality splits the ring via the Chinese remainder theorem (our own). This reduces module theory and ideal arithmetic over arbitrary PIRs directly to PIDs and truncated DVRs R/(π<sup>k</sup>) (our own).

**Wikipedia:** [Principal ideal ring](https://en.wikipedia.org/wiki/Principal_ideal_ring). It says: “Zariski–Samuel theorem: Let R be a principal ring. Then R can be written as a direct product ∏i=1nRi, where each Ri is either a principal ideal domain or a special principal ring.”

**Sources:**

- O. Zariski &amp; P. Samuel, Commutative Algebra, Vol. I (1958), Ch. IV.15

### Bézout domains make every finitely generated ideal principal without ACC

**Remember:** Making every two-generator ideal (a, b) principal preserves Bézout's identity and gcds without ACC.

*True by definition.* Rank \#8064. MSC 13F05 (Dedekind, Prüfer, Krull and Mori rings and their generalizations), 13F10, 13G05. arXiv math.AC, math.RA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Bézout domain is an integral domain in which every finitely generated ideal is principal (equivalently, the sum of any two principal ideals is principal).

**Problem.** Every Bézout domain is both a Prüfer domain and a GCD domain; a Bézout domain is a PID if and only if it is Noetherian (or a UFD), and examples include all entire holomorphic functions on ℂ and the ring of all algebraic integers.

**How the definition helps.** Dropping the Noetherian axiom while keeping (a, b) = (d) preserves linear gcd combinations d = ax + by and makes every finitely generated torsion-free module free (our own). Proving that concrete analytic or number-theoretic rings like entire functions are Bézout requires Weierstrass factorization or Mittag-Leffler interpolation (our own).

**Wikipedia:** [Bézout domain](https://en.wikipedia.org/wiki/B%C3%A9zout_domain). It says: “a Bézout domain is an integral domain in which the sum of two principal ideals is also a principal ideal. This means that Bézout's identity holds for every pair of elements, and that every finitely generated ideal is principal.”

**Sources:**

- I. Kaplansky, Commutative Rings (1970), Ch. 1–2

### Ghost coordinates linearize Witt vector arithmetic over rational algebras

**Remember:** Mapping sequences to ghost components wₙ = ∑<sub>d\|n</sub> d·a<sub>d</sub><sup>n/d</sup> turns Witt ring operations into entrywise arithmetic.

*True by definition.* Rank \#9093. MSC 13F35 (Witt vectors and related rings). arXiv math.AC. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The big Witt vectors of a commutative ℚ-algebra A are the sequences (a₁,a₂,…) in A. The ghost components of a sequence are wₙ = ∑<sub>d∣n</sub> d·a<sub>d</sub><sup>(n/d)</sup>. Sequences add and multiply so that their ghost components add and multiply entrywise (our own).

**Problem.** The big Witt vectors of a commutative ℚ-algebra form a commutative ring.

**How the definition helps.** Over ℚ the ghost map is a bijection onto all sequences, since one solves for each aₙ in turn by dividing by n (our own). So the Witt operations are the entrywise operations moved along a bijection, and the ring axioms hold. For general rings, the work moves to the integer polynomials and the identities between them (our own).

**nLab:** [ring of Witt vectors](https://ncatlab.org/nlab/show/ring+of+Witt+vectors). It says: “the addition and multiplication is taken to component-wise addition and multiplication, so since this is the standard ring structure we know W(A) is a ring.”

**Sources:** none listed.

### Perfect p-complete δ-rings are equivalent to Witt vectors of perfect rings

**Remember:** Invertible Frobenius lift plus p-completeness makes A ↦ A/p inverse to the Witt vector functor W.

*Rules out counterexamples.* Rank \#11113. MSC 13F35 (Witt vectors and related rings), 13A35. arXiv math.AC, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Fix a prime p. A δ-ring is a commutative ring A with a map δ, under rules that make φ(x) = xᵖ + pδ(x) a ring endomorphism. It is perfect if this Frobenius lift φ is bijective, and p-adically complete if the canonical map A → limₙ A/pⁿA is bijective.

**Problem.** The Witt vector functor W is an equivalence from perfect rings of characteristic p, where x ↦ xᵖ is bijective, to perfect p-adically complete δ-rings. Its inverse is A ↦ A/p.

**How the definition helps.** Perfectness kills p-torsion, because φ kills p-torsion and is injective, and it makes Frobenius on A/p bijective (our own). A p-torsion-free, p-complete ring with perfect A/p is identified with W(A/p) by the strict p-ring theorem, compatibly with φ and hence δ (our own). Completeness is needed, since ℤ with φ = id is perfect but W(𝔽ₚ) = ℤₚ (our own).

**Wikipedia:** [Witt vector](https://en.wikipedia.org/wiki/Witt_vector). It says: “Its image then consists of those δ-rings that are perfect (in the sense that the associated map φ is an isomorphism) and whose underlying ring is p-adically complete.”

**Sources:**

- [B. Bhatt and P. Scholze, Prisms and prismatic cohomology, Annals of Mathematics 196 (2022) 1135–1275](https://doi.org/10.4007/annals.2022.196.3.5)

### Krull domains extend unique prime factorization to higher dimensions

**Remember:** Intersecting height-one DVRs of finite character uniquely records every nonzero element's prime divisors up to units.

*Makes the theorem clean to state or prove.* Rank \#10534. MSC 13F05 (Dedekind, Prüfer, Krull and Mori rings and their generalizations), 13A05. arXiv math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An integral domain A is a Krull domain if A\_𝔭 is a discrete valuation ring for every height-one prime 𝔭, A equals the intersection of all such A\_𝔭 in its fraction field, and every nonzero element lies in only finitely many height-one primes.

**Problem.** In any Krull domain, every nonzero element is determined up to units by its height-one valuations, yielding unique factorization of divisorial ideals and generalizing both UFDs and Noetherian normal domains.

**How the definition helps.** The finite-character condition embeds K×/A× into the free abelian group on height-one primes via x ↦ (v\_𝔭(x)) (our own). Because A = ⋂ A\_𝔭, an element is a unit iff all height-one valuations vanish, so height-one valuations determine elements up to units and classify divisorial ideals (our own).

**Wikipedia:** [Krull ring](https://en.wikipedia.org/wiki/Krull_ring). It says: “An element x ∈ A is uniquely determined, up to a unit of A, by the values v\_𝔭(x), 𝔭 ∈ P.”

**Sources:**

- W. Krull, Allgemeine Bewertungstheorie (1931)
- R. M. Fossum, The Divisor Class Group of a Krull Domain (1973)

### A δ-ring structure records a p-derivation lifting Frobenius to a ring map

**Remember:** Axiomatizing δ(x) = (φ(x) − xᵖ)/p makes φ(x) = xᵖ + pδ(x) a canonical Frobenius lift even with p-torsion.

*True by definition.* Rank \#10568. MSC 13F35 (Witt vectors and related rings), 14F30. arXiv math.AC, math.NT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Fix a prime p. A δ-ring is a commutative ring A with a map δ: A → A such that δ(0)=δ(1)=0, δ(x+y)=δ(x)+δ(y)+(xᵖ+yᵖ−(x+y)ᵖ)/p and δ(xy)=xᵖδ(y)+yᵖδ(x)+pδ(x)δ(y) (our own). The quotient by p is taken in ℤ\[x,y\], where p divides xᵖ+yᵖ−(x+y)ᵖ (our own).

**Problem.** In a δ-ring, φ(x) = xᵖ + pδ(x) is a ring endomorphism that lifts the Frobenius map x ↦ xᵖ of A/p. If A has no p-torsion, δ-structures on A correspond exactly to such lifts.

**How the definition helps.** Expanding φ(x+y) and φ(xy) with the two rules shows that φ is a ring map, and φ(x) ≡ xᵖ modulo p. Without p-torsion, a Frobenius lift φ gives back δ(x) = (φ(x) − xᵖ)/p. Using δ instead of φ keeps the structure meaningful when p is a zero divisor (our own remark).

**nLab:** [δ-ring](https://ncatlab.org/nlab/show/%CE%B4-ring). It says: “If (R,δ) is a δ-ring, then the map φ: R→R given by φ(x)=xᵖ+pδ(x) is a ring homomorphism that lifts the Frobenius endomorphism on R/p.”

**Wikipedia:** [P-derivation](https://en.wikipedia.org/wiki/P-derivation). It says: “When the ring R is p-torsion free the correspondence is a bijection.”

**Sources:**

- [B. Bhatt and P. Scholze, Prisms and prismatic cohomology, Annals of Mathematics 196 (2022) 1135–1275](https://doi.org/10.4007/annals.2022.196.3.5)

### Flat torsion-free modules define Prüfer domains cleanly

**Remember:** Defining Prüfer domains by flatness of torsion-free modules makes their tensor products stay torsion-free.

*True by definition.* Rank \#10815. MSC 13F05 (Dedekind, Prüfer, Krull and Mori rings and their generalizations), 13C11. arXiv math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A module over an integral domain is torsion-free if multiplication by each nonzero scalar is injective, and flat if tensoring with it preserves injections. A Prüfer domain is an integral domain over which every torsion-free module is flat (our own).

**Problem.** Over a Prüfer domain, the tensor product of two torsion-free modules is torsion-free.

**How the definition helps.** Multiplication by a nonzero scalar a on M ⊗ N is M tensored with multiplication by a on N (our own). That map is injective because N is torsion-free, and tensoring with the flat module M keeps it injective (our own). The work moves to proving that this definition agrees with the usual one.

**Wikipedia:** [Prüfer domain](https://en.wikipedia.org/wiki/Pr%C3%BCfer_domain). It says: “If M and N are torsion-free R-modules then their tensor product M ⊗ᵣ N is torsion-free.”

**Sources:** none listed.

### Nagata rings guarantee finite integral closures across all quotient domains

**Remember:** Finite integral closure for every quotient domain R/𝔭 in finite extensions survives all affine algebras.

*Rules out counterexamples.* Rank \#11874. MSC 13F40 (Excellent rings), 13B22. arXiv math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** An integral domain A is Japanese (N-2) if its integral closure in every finite extension of its fraction field is a finite A-module. A Nagata ring (universally Japanese Noetherian ring) is a Noetherian ring R such that R/𝔭 is Japanese for every prime 𝔭.

**Problem.** Every finitely generated algebra and every localization of a Nagata ring is again a Nagata ring (Nagata's theorem), guaranteeing finite normalization for all algebraic varieties and arithmetic schemes.

**How the definition helps.** Building the finiteness demand across all prime quotients R/𝔭 rather than just R itself makes the class closed under quotients, localizations, and finite-type algebras (our own). Without this axiom, Akizuki and Nagata constructed one-dimensional Noetherian local domains whose normalizations are not finitely generated (our own).

**Wikipedia:** [Nagata ring](https://en.wikipedia.org/wiki/Nagata_ring). It says: “is called a Nagata ring, named for Masayoshi Nagata, or a pseudo-geometric ring if it is Noetherian and universally Japanese (or, which turns out to be the same, if it is Noetherian and all of its quotients by a prime ideal are N-2 rings).”

**Sources:**

- H. Matsumura, Commutative Ring Theory (1986), Ch. 12

### Regular formal fibers define G-rings, preventing completion pathologies

**Remember:** Regular formal fibers R\_𝔭 → R̂\_𝔭 make completion preserve normality, reducedness, and Cohen–Macaulayness.

*Rules out counterexamples.* Rank \#11590. MSC 13F40 (Excellent rings), 13B35. arXiv math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Noetherian ring R is a G-ring (Grothendieck ring) if for every prime ideal 𝔭, the completion map R\_𝔭 → R̂\_𝔭 is a regular homomorphism—flat with geometrically regular fibers over all primes of R\_𝔭.

**Problem.** Every complete local ring, Dedekind domain of characteristic 0, and finite-type algebra over a G-ring is a G-ring, and every normal local G-ring is analytically normal (its completion remains a normal domain).

**How the definition helps.** Because the formal fibers R̂\_𝔭 ⊗ κ(𝔮) are geometrically regular, local smoothness properties like Serre's R₁ and S₂ pass cleanly along R\_𝔭 → R̂\_𝔭 without introducing nilpotents or extra branches (our own). Proving that finite-type algebras preserve G-ringness is deep and underpins Grothendieck's theory of excellent rings (our own).

**Wikipedia:** [G-ring](https://en.wikipedia.org/wiki/G-ring). It says: “a G-ring or Grothendieck ring is a Noetherian ring such that the map of any of its local rings to the completion is regular ... A ring that is both a G-ring and a J-2 ring is called a quasi-excellent ring, and if in addition it is universally catenary it is called an excellent ring.”

**Sources:**

- H. Matsumura, Commutative Ring Theory (1986), Ch. 12.32

### Swan's x³ = y² root test defines seminormal rings where Pic(R) ≅ Pic(R\[t\])

**Remember:** Requiring reduced R to solve s² = x, s³ = y whenever x³ = y² eliminates cusps and characterizes Pic(R) ≅ Pic(R\[t\]).

*True by definition.* Rank \#10922. MSC 13F45 (Seminormal rings), 13C20, 14M05. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A commutative reduced ring R is seminormal if whenever x, y ∈ R satisfy x³ = y², there exists s ∈ R with s² = x and s³ = y (Swan's intrinsic characterization of Traverso's seminormality).

**Problem.** For a reduced Noetherian ring R with finite normalization, the natural map Pic(R) → Pic(R\[t\]) is an isomorphism if and only if R is seminormal (Traverso–Swan theorem).

**How the definition helps.** The single equation x³ = y² detects cuspidal singularities like k\[t², t³\]—where Pic(R\[u\]) picks up additive-group deformations—while permitting ordinary nodes like k\[x, y\]/(xy), making seminormality checkable without constructing the normalization (our own). Proving equivalence with Traverso's Picard-group invariance uses Mayer–Vietoris patching on conductor squares (our own).

**Wikipedia:** [Seminormal ring](https://en.wikipedia.org/wiki/Seminormal_ring). It says: “a seminormal ring is a commutative reduced ring in which, whenever x, y satisfy x3=y2, there is s with s2=x and s3=y. This definition was given by Swan (1980) as a simplification of the original definition of Traverso (1970).”

**Sources:**

- R. G. Swan, On seminormality, J. Algebra 67 (1980)

### Hodge algebras use straightening laws to build standard monomial bases

**Remember:** Straightening incomparable poset products into smaller chains gives a standard monomial basis and CMness.

*True by definition.* Rank \#12515. MSC 13F50 (Rings with straightening laws, Hodge algebras), 13C40. arXiv math.AC, math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Hodge algebra (or ring with straightening law) over a ring R is a commutative R-algebra generated by a finite poset H whose standard monomials (products along chains in H) form a free R-basis, with every incomparable product xy rewriting as a linear combination of strictly smaller standard monomials.

**Problem.** Coordinate rings of Grassmannians, flag varieties, and determinantal varieties are Hodge algebras, and a Hodge algebra over a Cohen–Macaulay ring on a Cohen–Macaulay poset is Cohen–Macaulay (De Concini–Eisenbud–Procesi).

**How the definition helps.** The straightening relation flatly deforms the algebra to the discrete Stanley–Reisner ring of the poset's order complex while keeping the exact same standard-monomial basis, transferring Hilbert functions and Cohen–Macaulayness directly from combinatorics (our own). Proving linear independence of standard monomials for Grassmannians relies on Plücker relations and Young tableaux (our own).

**Wikipedia:** [Hodge algebra](https://en.wikipedia.org/wiki/Hodge_algebra). It says: “a Hodge algebra or algebra with straightening law is a commutative algebra that is a free module over some ring R, together with a given basis similar to the basis of standard monomials of the coordinate ring of a Grassmannian.”

**Sources:**

- C. De Concini, D. Eisenbud &amp; C. Procesi, Hodge Algebras, Astérisque 91 (1982)

### Witt vectors form the cofree δ-ring on any commutative ring

**Remember:** Defining δ-rings via sections A → W₂(A) makes W(R) right adjoint to forgetting the δ-structure.

*Makes the theorem clean to state or prove.* Rank \#9437. MSC 13F35 (Witt vectors and related rings). arXiv math.AC, math.NT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a prime p, the length-two Witt vectors W₂(A) of a ring A are the pairs (a₀,a₁) in A, with Witt operations that we omit. A δ-ring is a commutative ring A with a ring map A → W₂(A) whose first coordinate is the identity (our own). A δ-ring map is a ring map that commutes with these maps.

**Problem.** Let W(R) be the ring of p-typical Witt vectors of a ring R, with its natural δ-ring structure. Each ring map from a δ-ring A to R lifts to a unique δ-ring map A → W(R).

**How the definition helps.** Composing with the first coordinate W(R) → R turns δ-ring maps A → W(R) into ring maps A → R. The theorem says that this is a bijection, which is the statement that W is right adjoint to the forgetful functor from δ-rings to rings (our own). The work is in the cofree property of Witt vectors, which holds also for rings with p-torsion (our own).

**Wikipedia:** [Witt vector](https://en.wikipedia.org/wiki/Witt_vector). It says: “One then has a forgetful functor U: CRing\_δ → CRing whose right adjoint identifies with the functor W of Witt vectors.”

**Paper or page:** [Graded loopspaces in mixed characteristics and de Rham-Witt algebra](https://arxiv.org/abs/2209.03483), [Prismatic F-crystals and Lubin-Tate (φ<sub>q</sub>,Γ)-modules](https://arxiv.org/abs/2303.07620). It says: “The Witt vectors admits a natural δ-structure, the forgetful functor δ-CRing<sub>k</sub> → CRing<sub>k</sub> admits W as a right adjoint.”

**Sources:**

- [B. Bhatt and P. Scholze, Prisms and prismatic cohomology, Annals of Mathematics 196 (2022) 1135–1275](https://doi.org/10.4007/annals.2022.196.3.5)
- [L. Monier, Graded loopspaces in mixed characteristics and de Rham-Witt algebra, PhD thesis, arXiv 2209.03483 (2022)](https://arxiv.org/abs/2209.03483)

### Excellent rings exclude Nagata's pathologies and keep regular loci open

**Remember:** Universal catenarity, regular formal fibers, and open regular loci make normalization finite and well-behaved.

*Rules out counterexamples.* Rank \#7411. MSC 13F40 (Excellent rings). arXiv math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Noetherian ring A is excellent when each local ring of A maps to its completion with geometrically regular fibers, a strong form of nonsingular. Also, in every finite type A-algebra, the primes with regular local ring must form an open set. Also, A must be universally catenary: in every finite type A-algebra, all saturated chains of primes between two fixed primes have the same length (our own).

**Problem.** If an excellent ring A is a domain, its integral closure in its fraction field is a finitely generated A-module. If A is a normal local ring, that is an integrally closed local domain, its completion is normal.

**How the definition helps.** Geometrically regular fibers carry normality from a local ring to its completion, which excludes normal local rings with a completion that is not normal (our own). The theorem that excellent rings are Nagata rings gives the finite integral closure, which excludes Nagata’s domains with an integral closure that is not finite (our own).

**Wikipedia:** [Excellent ring](https://en.wikipedia.org/wiki/Excellent_ring), [Nagata ring](https://en.wikipedia.org/wiki/Nagata_ring), [Catenary ring](https://en.wikipedia.org/wiki/Catenary_ring). It says: “At one time it seemed that the class of Noetherian rings might be an answer to this problem, but Masayoshi Nagata and others found several strange counterexamples showing that in general Noetherian rings need not be well-behaved”

**Sources:**

- [A. Grothendieck, Éléments de géométrie algébrique IV, seconde partie, Publications Mathématiques de l'IHÉS 24 (1965)](https://doi.org/10.1007/BF02684322)

### Mori domains enforce ACC on divisorial ideals, unifying Noetherian and Krull rings

**Remember:** ACC on divisorial ideals I = (I⁻¹)⁻¹ unifies Noetherian and Krull domains and ensures atomic factorings.

*True by definition.* Rank \#12807. MSC 13F05 (Dedekind, Prüfer, Krull and Mori rings and their generalizations). arXiv math.AC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A fractional ideal I of a domain R is divisorial if I = (R : (R : I)). A Mori domain is an integral domain satisfying the ascending chain condition on integral divisorial ideals.

**Problem.** Every Noetherian domain and every Krull domain is a Mori domain, every Mori domain is atomic, and a domain is Krull if and only if it is Mori and completely integrally closed.

**How the definition helps.** Since every principal ideal is divisorial, ACC on divisorial ideals automatically implies ACC on principal ideals (hence atomicity) while remaining weak enough to include non-Noetherian Krull domains (our own). Unlike Noetherian rings, polynomial rings over Mori domains can fail to stay Mori (our own).

**Wikipedia:** [Mori domain](https://en.wikipedia.org/wiki/Mori_domain). It says: “a Mori domain, named after Yoshiro Mori by Querré (1971, 1976), is an integral domain satisfying the ascending chain condition on integral divisorial ideals. ... A commutative ring is a Krull domain if and only if it is a Mori domain and completely integrally closed.”

**Sources:**

- V. Barucci, Mori domains, in Non-Noetherian Commutative Ring Theory (2000)

### Half-factorial domains keep factorization lengths constant when uniqueness fails

**Remember:** Requiring equal irreducible-factor lengths defines half-factorial domains, matching class number ≤ 2.

*True by definition.* Rank \#11908. MSC 13F15 (Commutative rings defined by factorization properties (e.g., atomic, factorial, half-factorial)), 13F05. arXiv math.AC, math.NT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An atomic integral domain R is a half-factorial domain (HFD) if whenever p₁⋯p<sub>m</sub> = q₁⋯q<sub>n</sub> are two factorizations of a nonzero nonunit into irreducible elements, their lengths agree (m = n).

**Problem.** The ring of integers 𝒪<sub>K</sub> of an algebraic number field K is a half-factorial domain if and only if its ideal class group has order at most 2 (Carlitz's theorem).

**How the definition helps.** Weakening uniqueness of factors to invariance of factorization length isolates the first algebraic obstruction beyond UFDs—in ℤ\[√−5\], 6 = 2·3 = (1 + √−5)(1 − √−5) still has length 2 because the class group has order 2 (our own). For class number ≥ 3, Davenport's constant builds elements whose irreducible factorizations have different lengths (our own).

**Wikipedia:** [Atomic domain](https://en.wikipedia.org/wiki/Atomic_domain). It says: “the half-factorial domain condition (HFD: any two factorizations of any given x have the same length)”

**Sources:**

- L. Carlitz, A characterization of algebraic number fields with class number two, Proc. AMS 11 (1960)

### Left-finite support makes Novikov series closed under convolution

**Remember:** Allowing only finitely many support exponents below each g ∈ G keeps every convolution sum finite.

*Rules out counterexamples. Confidence: medium.* Rank \#9614. MSC 13F25 (Formal power series rings), 12J25, 16W60. arXiv math.AC, math.SG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let G be a totally ordered abelian group and k a commutative ring. A Novikov series is a function G → k with left-finite support: below each element of G, only finitely many values are nonzero. Series add pointwise and multiply by convolution, (fg)(z) = ∑<sub>x+y=z</sub> f(x)g(y).

**Problem.** The product of two Novikov series is a Novikov series: each coefficient is a finite sum, and the support of the product is left-finite.

**How the definition helps.** Left-finiteness gives each nonzero support a least element, a for f and b for g (our own). Support elements x, y with x + y ≤ z satisfy x ≤ z − b and y ≤ z − a, so only finitely many pairs occur (our own). So each coefficient is a finite sum and the product is left-finite. Without the condition, the all-ones functions on ℤ give an infinite sum at zero (our own).

**nLab:** [Novikov field](https://ncatlab.org/nlab/show/Novikov+field). It says: “Left-finiteness of the support of f and g implies that the above sum is finite.”

**Sources:** none listed.

### Invertible finitely generated ideals generalize Dedekind domains locally

**Remember:** Requiring every nonzero finitely generated ideal to be invertible makes every prime localization a valuation ring.

*True by definition.* Rank \#9191. MSC 13G05 (Integral domains), 13F05. arXiv math.AC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Prüfer domain is an integral domain in which every nonzero finitely generated ideal I is invertible, meaning I · I⁻¹ = R where I⁻¹ = {x ∈ Frac(R) : xI ⊆ R}.

**Problem.** An integral domain is a Prüfer domain if and only if its localization at every prime (or maximal) ideal is a valuation ring, and if and only if every torsion-free module is flat.

**How the definition helps.** Invertibility of finitely generated ideals passes to every localization R\_𝔭, where an invertible finitely generated ideal is principal (our own). In a local domain, every 2-generated ideal being principal forces one generator to divide the other, so R\_𝔭 is a valuation ring (our own). The hard work is showing the local condition glues back to invertibility (our own).

**Wikipedia:** [Prüfer domain](https://en.wikipedia.org/wiki/Pr%C3%BCfer_domain). It says: “Equivalently, a Prüfer domain may be defined as a commutative ring without zero divisors in which every non-zero finitely generated ideal is invertible. Every non-zero finitely generated ideal I of R is invertible: i.e. I ⋅ I−1 = R, where I−1={r∈q(R):rI⊆R} and q(R) is the field of fractions of R.”

**Sources:**

- Gilmer, Multiplicative Ideal Theory (1972)

### Regular local rings make smoothness intrinsic via dim R = dim(𝔪/𝔪²)

**Remember:** A Noetherian local ring is regular when dim R equals the minimum generators of 𝔪, defining smoothness without embeddings.

*True by definition.* Rank \#775. MSC 13H05 (Regular local rings), 14B05. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Noetherian local ring is regular if its Krull dimension equals the minimum number of generators of its maximal ideal.

**Problem.** Over a perfect field, a point of a variety is nonsingular by the Jacobian criterion exactly when its local ring is regular. So nonsingularity does not depend on the equations or on the embedding in affine space.

**How the definition helps.** The local ring at a point depends only on the variety near the point, so a property of it cannot depend on equations. Zariski proved the equivalence with the Jacobian criterion, and the work moves into that theorem. Zariski observed that the equivalence can fail over fields that are not perfect.

**Wikipedia:** [Regular local ring](https://en.wikipedia.org/wiki/Regular_local_ring). It says: “This implies that smoothness is an intrinsic property of the variety, in other words it does not depend on where or how the variety is embedded in affine space.”

**Sources:**

- [O. Zariski, The concept of a simple point of an abstract algebraic variety, Transactions of the American Mathematical Society 62 (1947) 1–52](https://doi.org/10.1090/s0002-9947-1947-0021694-1)
- [W. Krull, Beiträge zur Arithmetik kommutativer Integritätsbereiche III, Mathematische Zeitschrift 42 (1937) 745–766](https://doi.org/10.1007/BF01160110)

### Finite global dimension characterizes regular local rings and passes to localizations

**Remember:** Serre's theorem equates regularity with finite global dimension, immediately passing regularity to every localization.

*True by definition.* Rank \#530. MSC 13H05 (Regular local rings), 13D05. arXiv math.AC. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A Noetherian local ring is regular if it has finite global dimension: every module has a projective resolution of length at most one fixed bound (our own).

**Problem.** The localization of a regular local ring at a prime ideal is a regular local ring.

**How the definition helps.** For a regular local ring R and a prime 𝔭, resolve an R\_𝔭-module as an R-module within the bound, then localize at 𝔭 (our own). This keeps the resolution projective and exact and leaves the module unchanged, so R\_𝔭 has finite global dimension. Serre's theorem does the real work: this definition agrees with the usual one, that the maximal ideal has as many generators as the Krull dimension.

**Wikipedia:** [Regular local ring](https://en.wikipedia.org/wiki/Regular_local_ring), [Global dimension](https://en.wikipedia.org/wiki/Global_dimension). It says: “It is easy to show that the property of having finite global dimension is preserved under localization, and consequently that localizations of regular local rings at prime ideals are again regular.”

**Sources:**

- [M. Auslander and D. A. Buchsbaum, Homological dimension in local rings, Transactions of the American Mathematical Society 85 (1957) 390–405](https://doi.org/10.1090/S0002-9947-1957-0086822-7)

### Cohen–Macaulay local rings make every system of parameters a regular sequence

**Remember:** Requiring depth R = dim R forces every dim-dropping parameter sequence to be regular, ensuring unmixedness.

*True by definition.* Rank \#2392. MSC 13H10 (Special types (Cohen-Macaulay, Gorenstein, Buchsbaum, etc.)). arXiv math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In a Noetherian local ring of dimension d, a system of parameters is d elements of the maximal ideal whose quotient has dimension zero. The ring is Cohen–Macaulay exactly when every system of parameters is a regular sequence, each element a nonzerodivisor modulo the earlier ones.

**Problem.** In a Noetherian Cohen–Macaulay local ring, c elements in the maximal ideal form a regular sequence if their quotient lowers dimension by c.

**How the definition helps.** Elements that lower the dimension by c start a system of parameters: lift a system of parameters of their quotient and append it (our own). The parameter test makes that whole system, and so its first c elements, a regular sequence (our own). The real work is the theorem that this test agrees with depth equal to dimension (our own).

**Paper or page:** [Algebra, Lemma 10.104.2.](https://stacks.math.columbia.edu/tag/02JN). It says: “Regular sequences in Cohen-Macaulay local rings are characterized by cutting out something of the correct dimension.”

**Sources:** none listed.

### Systems of parameters match minimal 𝔪-primary generator counts to Krull dimension

**Remember:** A system of parameters is d = dim R elements with 𝔪-primary ideal, matching Krull dimension to minimal generator count.

*True by definition.* Rank \#5724. MSC 13H05 (Regular local rings), 13C15. arXiv math.AC. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In a Noetherian local ring (R, 𝔪) of Krull dimension d, a system of parameters is a sequence x<sub>1</sub>, …, x<sub>d</sub> in 𝔪 whose ideal (x<sub>1</sub>, …, x<sub>d</sub>) is 𝔪-primary, meaning its radical is 𝔪 (equivalently, R/(x<sub>1</sub>, …, x<sub>d</sub>) is Artinian).

**Problem.** Every d-dimensional Noetherian local ring admits a system of parameters of length d, and no fewer than d elements can generate an 𝔪-primary ideal.

**How the definition helps.** By Krull's height theorem, any ideal with fewer than d generators has height strictly less than d and therefore cannot have radical 𝔪 (our own). Conversely, prime avoidance inductively chooses each x<sub>i</sub> outside all minimal primes of (x<sub>1</sub>, …, x<sub>i−1</sub>), dropping dimension by 1 at each step until an Artinian quotient is reached (our own).

**Wikipedia:** [System of parameters](https://en.wikipedia.org/wiki/System_of_parameters). It says: “In mathematics, a system of parameters for a local Noetherian ring of Krull dimension d with maximal ideal m is a set of elements x1, ..., xd that satisfies any of the following equivalent conditions: m is a minimal prime over (x1, ..., xd). The radical of (x1, ..., xd) is m. Every local Noetherian ring admits a system of parameters. It is not possible for fewer than d elements to generate an ideal whose radical is m because then the dimension of R would be less than d.”

**Sources:**

- Matsumura, Commutative Ring Theory (1986)

### Serre's alternating Tor sum fixes intersection multiplicity where length overcounts

**Remember:** Over a regular local ring, χ(M, N) = ∑ (−1)ⁱ length Torᵢ(M, N) corrects naive length by higher Tor error terms.

*Rules out counterexamples.* Rank \#6723. MSC 13H15 (Multiplicity theory and related topics), 13D07, 14C17. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For finite modules M, N over a regular local ring A with M ⊗ N of finite length, Serre's multiplicity is χ(M,N) = ∑ᵢ (−1)ⁱ length<sub>A</sub> Torᵢᴬ(M,N). The sum is finite because Tor vanishes above dim A (our own).

**Problem.** Serre's multiplicity is additive on short exact sequences. For Cohen–Macaulay quotients A/I and A/J whose dimensions add to dim A, with A/(I + J) of finite length, χ(A/I,A/J) is the length of A/(I + J).

**How the definition helps.** Additivity follows from the long exact Tor sequence, since alternating lengths cancel (our own). For such Cohen–Macaulay quotients the Tor vanishing theorem for proper intersections kills every positive Tor, leaving A/(I+J) (our own). For the union of two coordinate planes against the diagonal plane in four-space, the plain length is three while χ is two (our own).

**Wikipedia:** [Intersection number](https://en.wikipedia.org/wiki/Intersection_number), [Serre's multiplicity conjectures](https://en.wikipedia.org/wiki/Serre%27s_multiplicity_conjectures). It says: “When V and W can be moved into a transverse position, this homological formula produces the expected answer.”

**Sources:**

- [J.-P. Serre, Local Algebra, Springer Monographs in Mathematics, Springer, 2000 (translation of Algèbre locale, multiplicités, 1965)](https://doi.org/10.1007/978-3-662-04203-8)

### Canonical modules turn local duality and Gorensteinness into ω<sub>R</sub> ≅ R

**Remember:** A canonical module ω<sub>R</sub> represents Matlis-dual top local cohomology, making a CM local ring Gorenstein iff ω<sub>R</sub> ≅ R.

*True by definition.* Rank \#9226. MSC 13H10 (Special types (Cohen-Macaulay, Gorenstein, Buchsbaum, etc.)), 13D45, 13C13. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Over a Cohen–Macaulay Noetherian local ring (R, 𝔪) of dimension d, a dualizing (or canonical) module ω<sub>R</sub> is a maximal Cohen–Macaulay module of finite injective dimension and type 1, equivalently satisfying Hom<sub>R</sub>(ω<sub>R</sub>, E(R/𝔪)) ≅ H\_𝔪ᵈ(R) after completion.

**Problem.** A Noetherian local ring with a canonical module is Cohen–Macaulay, every complete Cohen–Macaulay local ring possesses a unique canonical module, and R is Gorenstein if and only if R itself is its canonical module.

**How the definition helps.** Because the canonical module is defined by representing the Matlis dual of local cohomology, Grothendieck local duality becomes a formal consequence, and Gorensteinness collapses to self-duality ω<sub>R</sub> ≅ R (our own). The hard work is constructing ω<sub>R</sub> = Ext<sub>S</sub><sup>n−d</sup>(R, S) from a Cohen presentation S → R over a regular local ring S (our own).

**Wikipedia:** [Dualizing module](https://en.wikipedia.org/wiki/Dualizing_module). It says: “In abstract algebra, a dualizing module, also called a canonical module, is a module over a commutative ring that is analogous to the canonical bundle of a smooth variety. It is used in Grothendieck local duality. Any ring with a dualizing module must be Cohen–Macaulay. In particular any complete local Cohen–Macaulay ring has a dualizing module. If R is a Gorenstein ring, then R considered as a module over itself is a dualizing module.”

**Sources:**

- Bruns &amp; Herzog, Cohen–Macaulay Rings (1993)

### Requiring local rings to be Noetherian keeps Krull's intersection theorem

**Remember:** A Noetherian local ring has finite ideal generation, making Artin–Rees and Nakayama force ⋂ 𝔪ⁿ = 0.

*Rules out counterexamples. Confidence: medium.* Rank \#1207. MSC 13H99 (Local rings and semilocal rings), 13J10. arXiv math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Noetherian local ring is a commutative ring with exactly one maximal ideal in which every ideal is finitely generated. In the historical convention, this was simply called a local ring.

**Problem.** Krull's intersection theorem: in a Noetherian local ring with maximal ideal 𝔪, the intersection of all powers 𝔪ⁿ is 0. So the powers of 𝔪 separate the elements of the ring, and the ring embeds in its completion.

**How the definition helps.** Let N be the intersection of the powers 𝔪ⁿ. The Artin–Rees lemma gives N = 𝔪N, and N is finitely generated, so Nakayama's lemma gives N = 0 (our own). Without Noetherianity this fails for the ring of germs of smooth real functions at 0 (our own). The germ of exp(−1/x²) is nonzero yet divisible by every xⁿ, so it lies in every power of the maximal ideal (our own).

**Wikipedia:** [Local ring](https://en.wikipedia.org/wiki/Local_ring). It says: “Before about 1960 many authors required that a local ring be (left and right) Noetherian, and (possibly non-Noetherian) local rings were called quasi-local rings.”

**Sources:**

- [W. Krull, Dimensionstheorie in Stellenringen, Journal für die reine und angewandte Mathematik 179 (1938) 204](https://doi.org/10.1515/crll.1938.179.204)

### Testing depth at every prime makes Cohen–Macaulayness pass to localizations

**Remember:** Defining a ring as Cohen–Macaulay via depth = dim at every prime makes localizations automatically Cohen–Macaulay.

*True by definition.* Rank \#8770. MSC 13H10 (Special types (Cohen-Macaulay, Gorenstein, Buchsbaum, etc.)), 13B30. arXiv math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Noetherian ring R is Cohen–Macaulay if, for every prime 𝔭, the depth of the local ring R\_𝔭 equals its dimension. The depth is the greatest length of a sequence in the maximal ideal whose terms are nonzerodivisors modulo the earlier terms (our own).

**Problem.** If R is Cohen–Macaulay and S is a multiplicatively closed subset, then S⁻¹R is Cohen–Macaulay.

**How the definition helps.** The condition is tested prime by prime, and every local ring of S⁻¹R is already a local ring of R (our own). Each prime of S⁻¹R comes from a prime 𝔭 of R disjoint from S, with the same local ring R\_𝔭 (our own).

**Paper or page:** [Homological Local, Theorem 4.18](https://math.uchicago.edu/~amathew/CRing.pdf), [Algebra, Lemma 10.104.5](https://stacks.math.columbia.edu/tag/00NB). It says: “That is, its localizations at any prime—or, though we haven't proved yet, at any maximal ideal—are.”

**Sources:**

- [The Stacks Project, Lemma 10.104.5, Tag 00NB](https://stacks.math.columbia.edu/tag/00NB)

### One-dimensional Artinian socles make regular quotients preserve Gorensteinness

**Remember:** Defining Gorenstein local rings by a regular sequence leaving a 1-dimensional socle lets any regular quotient reuse it.

*True by definition.* Rank \#8125. MSC 13H10 (Special types (Cohen-Macaulay, Gorenstein, Buchsbaum, etc.)). arXiv math.AC. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A Noetherian local ring is Gorenstein if some regular sequence in its maximal ideal leaves a quotient of dimension zero with a one-dimensional socle. The socle is the set of elements killed by the maximal ideal, and regular means each element is a nonzerodivisor modulo the earlier ones.

**Problem.** Let x be a nonzerodivisor in the maximal ideal of a Noetherian local ring A. Then A is Gorenstein exactly when A/x is Gorenstein.

**How the definition helps.** With this test, both rings can use the same final quotient of dimension zero (our own). If A is Gorenstein, it is Cohen–Macaulay, so x starts a regular sequence with a quotient of dimension zero (our own). The socle dimension does not depend on the regular sequence, so it is one, and dropping x gives a test for A/x (our own). Conversely, lift a test sequence of A/x and put x in front to get one for A (our own).

**Wikipedia:** [Gorenstein ring](https://en.wikipedia.org/wiki/Gorenstein_ring). It says: “Equivalently, R has simple socle as an R-module.”

**Paper or page:** [Dualizing, Lemma 47.21.6.](https://stacks.math.columbia.edu/tag/0BJJ). It says: “Then A is Gorenstein if and only if B is Gorenstein.”

**Sources:**

- [Hyman Bass, On the ubiquity of Gorenstein rings (1963)](https://doi.org/10.1007/bf01112819)

### Integral closure of ideals captures multiplicity invariance via Rees's theorem

**Remember:** Calling r integral over I when rⁿ + ∑ aᵢrⁿ⁻ⁱ = 0 (aᵢ ∈ Iⁱ) characterizes equal multiplicities in quasi-unmixed rings.

*True by definition.* Rank \#12057. MSC 13H15 (Multiplicity theory and related topics), 13B22. arXiv math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** An element r of a commutative ring R is integral over an ideal I if it satisfies an equation rⁿ + a<sub>1</sub> rⁿ⁻¹ + ⋯ + a<sub>n</sub> = 0 with a<sub>i</sub> ∈ Iⁱ for each i. The set of all such elements is an ideal Ī, the integral closure of I.

**Problem.** In a formally equidimensional (quasi-unmixed) Noetherian local ring, an 𝔪-primary ideal J ⊆ I has the same Hilbert–Samuel multiplicity e(J) = e(I) if and only if I and J have the same integral closure.

**How the definition helps.** Equivalently, r ∈ Ī iff J is a reduction of J + (r), meaning rIᵏ ⊆ Iᵏ⁺¹ for large k (our own). That asymptotic power inclusion leaves the leading term of ℓ(R/Iⁿ) unchanged, while Rees's deep theorem proves the converse in quasi-unmixed local rings (our own).

**Wikipedia:** [Integral closure of an ideal](https://en.wikipedia.org/wiki/Integral_closure_of_an_ideal). It says: “In algebra, the integral closure of an ideal I of a commutative ring R, denoted by I‾, is the set of all elements r in R that are integral over I: that is, for each i there exists ai∈Ii such that rn+a1rn−1+⋯+an−1r+an=0. The integral closure of an ideal appears in a theorem of Rees that characterizes an analytically unramified ring.”

**Sources:**

- Swanson &amp; Huneke, Integral Closure of Ideals, Rings, and Modules (2006)

### Restricted products of completions make adeles locally compact with K discrete

**Remember:** Requiring almost all coordinates of an adele to lie in local integer rings makes 𝔸<sub>K</sub> locally compact and 𝔸<sub>K</sub>/K compact.

*True by definition.* Rank \#1224. MSC 13J20 (Global topological rings), 11R56. arXiv math.NT, math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a global field K, the adele ring 𝔸<sub>K</sub> is the restricted direct product of all completions K<sub>v</sub> with respect to the local valuation rings 𝒪<sub>v</sub>: tuples (x<sub>v</sub>) with x<sub>v</sub> ∈ 𝒪<sub>v</sub> for all but finitely many non-Archimedean places v, given the restricted product topology.

**Problem.** The adele ring 𝔸<sub>K</sub> is a locally compact, self-dual topological ring in which K embeds diagonally as a discrete subring with compact quotient 𝔸<sub>K</sub>/K.

**How the definition helps.** An unrestricted product of locally compact fields is not locally compact, but restricting all but finitely many coordinates to the compact open subrings 𝒪<sub>v</sub> yields a compact neighborhood of 0 by Tychonoff's theorem (our own). The product formula prevents nonzero elements of K from being small everywhere, forcing K to be discrete (our own).

**Wikipedia:** [Adele ring](https://en.wikipedia.org/wiki/Adele_ring). It says: “Formally, it is a restricted product of the local fields Kv, with respect to the valuation rings at the non-archimedean places. The restricted product topology makes 𝔸K a locally compact topological ring. The field K embeds diagonally in 𝔸K as a discrete subring, and the quotient 𝔸K/K is compact.”

**Sources:**

- Cassels &amp; Fröhlich, Algebraic Number Theory (1967)

### Preorders of squares and inequalities give algebraic positivity certificates

**Remember:** Closing inequality generators under sums, products, and squares builds a preorder certifying positivity algebraically.

*Makes the theorem clean to state or prove.* Rank \#6303. MSC 13J30 (Real algebra), 14P10. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** For finite polynomial sets F, G ⊂ R\[x<sub>1</sub>, …, x<sub>n</sub>\] over a real closed field R, the preorder P(F, G) = C(F) + I(G) adds the ideal generated by G to the cone C(F), the subsemiring generated by F and all squares of polynomials.

**Problem.** Krivine–Stengle Positivstellensatz: a polynomial p is strictly positive on the semialgebraic set {f ≥ 0, g = 0} if and only if there exist s, t ∈ C(F) and h ∈ I(G) with (1 + s)p = 1 + t + h (and similarly for nonnegativity and emptiness).

**How the definition helps.** Every element of C(F) is visibly nonnegative on {f ≥ 0}, so the identity (1 + s)p = 1 + t + h certifies p &gt; 0 by pure algebra (our own). The hard work is the converse, proved via the real spectrum or model completeness of real closed fields (our own).

**Wikipedia:** [Krivine–Stengle Positivstellensatz](https://en.wikipedia.org/wiki/Krivine%E2%80%93Stengle_Positivstellensatz). It says: “In real algebraic geometry, Krivine–Stengle Positivstellensatz (German for "positive-locus-theorem") characterizes polynomials that are positive on a semialgebraic set, which is defined by systems of inequalities of polynomials with real coefficients, or more generally, coefficients from any real closed field. In other words, P(F, G) = C + I, where C is the cone generated by F (i.e., the subsemiring of R\[X1,...,Xn\] generated by F and arbitrary squares) and I is the ideal generated by G.”

**Sources:**

- Bochnak, Coste &amp; Roy, Real Algebraic Geometry (1998)

### Lifting simple roots equates finite étale algebras over R and its residue field

**Remember:** Lifting simple monic roots across R → R/𝔪 turns reduction modulo 𝔪 into an equivalence on finite étale algebras.

*True by definition.* Rank \#5833. MSC 13J15 (Henselian rings), 13B40, 14F20. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let R be a local ring with maximal ideal 𝔪 and residue field κ = R/𝔪. The ring R is henselian if simple roots lift: for every monic polynomial f in R\[T\] and every simple root a<sub>0</sub> in κ of f modulo 𝔪, some a in R has f(a) = 0 and reduction a<sub>0</sub>. A local map of local rings sends the maximal ideal into the maximal ideal. The henselization of R is a henselian local ring R<sup>h</sup> with a local map R → R<sup>h</sup> through which every local map from R to a henselian local ring factors in exactly one way.

**Problem.** Let R be henselian. Then S ↦ S/𝔪S is an equivalence from finite étale R-algebras to finite étale κ-algebras. Over a local ring, a finite étale algebra is one that is free of finite rank, with S/𝔪S a product of finite separable field extensions of κ (our own wording). This fails for ℤ<sub>(7)</sub>, the fractions with denominator prime to 7: ℤ<sub>(7)</sub>\[x\]/(x² − 2) is a domain, but modulo 7 it is 𝔽<sub>7</sub> × 𝔽<sub>7</sub>, like ℤ<sub>(7)</sub> × ℤ<sub>(7)</sub>, because 3² = 2 in 𝔽<sub>7</sub>.

**How the definition helps.** A map from κ\[T\]/(g<sub>0</sub>) to S/𝔪S is a root of g<sub>0</sub>, and it is simple when g<sub>0</sub> has no repeated root. So the definition, which lifts simple roots, lifts maps. Each finite étale κ-algebra is a product of algebras κ\[T\]/(g<sub>0</sub>), by the primitive element theorem, and R\[T\]/(g) lifts it when the monic g lifts g<sub>0</sub>. Maps lift in exactly one way because a finite R-algebra is a product of henselian local rings, in which simple roots lift uniquely (our own account). The work is this last fact. The other definition, that finite R-algebras split into local rings, is close to it.

**Paper or page:** [Commutative Algebra, Lemma 10.153.7](https://stacks.math.columbia.edu/tag/04GK), [Commutative Algebra, Definition 10.153.1](https://stacks.math.columbia.edu/tag/04GF). It says: “Let (R, 𝔪, κ) be a henselian local ring. The category of finite étale ring extensions R → S is equivalent to the category of finite étale algebras κ → S̄ via the functor S ↦ S/𝔪S.”

**Sources:**

- [M. Nagata, On the theory of Henselian rings, Nagoya Mathematical Journal 5 (1953) 45–57](https://doi.org/10.1017/S0027763000015439)
- [M. Raynaud, Anneaux locaux henséliens, Lecture Notes in Mathematics 169, Springer, 1970](https://doi.org/10.1007/BFb0069571)

### Henselian local rings lift simple residue roots and smooth points

**Remember:** A local ring is henselian when simple residue roots of monic polynomials lift, extending to smooth scheme points.

*True by definition.* Rank \#6885. MSC 13J15 (Henselian rings), 14B25, 14G20. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A local ring (R, 𝔪, k) is henselian if every simple root a₀ ∈ k of a monic polynomial f ∈ R\[T\] (with f′(a₀) ≠ 0 in k) lifts to a root in R; equivalently, étale R-algebras lift k-points uniquely.

**Problem.** Over a henselian local ring R, every k-point of the special fiber of a smooth R-scheme lifts to an R-section.

**How the definition helps.** Lifting points of a smooth scheme reduces to lifting roots, which the definition provides. The quoted lemma is the theorem for an affine X = Spec S. Take A = R and I = 𝔪: a local ring is henselian exactly when (R, 𝔪) is a henselian pair, and a k-point is an R-algebra map S → R/𝔪. For a general X, apply the lemma to an affine open set that contains the point (our own). The work is in the lemma. One proof (our own) writes X near the point as étale over affine space, lifts the coordinates of the image point in any way, and applies the étale test to the fibre over the lifted point.

**Paper or page:** [More on Algebra, Lemma 15.13.3](https://stacks.math.columbia.edu/tag/0H74), [Commutative Algebra, Lemma 10.153.3](https://stacks.math.columbia.edu/tag/04GG). It says: “Let R be a ring and S a smooth R-algebra. Assume that A is an R-algebra and (A,I) is a henselian pair. Then any R-algebra map S → A/I can be lifted to an R-algebra map S → A.”

**Sources:**

- [S. Bosch, W. Lütkebohmert and M. Raynaud, Néron Models, Ergebnisse der Mathematik und ihrer Grenzgebiete (3) 21, Springer, 1990](https://doi.org/10.1007/978-3-642-51438-8)

### Equivalence on shrinking neighborhoods turns holomorphic germs into local UFDs

**Remember:** Identifying functions that agree on some neighborhood of p turns holomorphic germs into a Henselian regular local UFD.

*True by definition.* Rank \#4209. MSC 13J07 (Analytical algebras and rings), 32B05. arXiv math.CV, math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A germ of a holomorphic function at p ∈ ℂⁿ is an equivalence class of functions holomorphic on open neighborhoods of p, where two functions are equivalent if they agree on some smaller neighborhood of p. These germs form the convergent power series ring 𝒪<sub>ℂⁿ, p</sub> ≅ ℂ{z<sub>1</sub>, …, z<sub>n</sub>}.

**Problem.** The ring ℂ{z<sub>1</sub>, …, z<sub>n</sub>} of holomorphic function germs at the origin is a Noetherian, Henselian, regular local ring and a unique factorization domain.

**How the definition helps.** Taking the colimit over shrinking neighborhoods makes every germ nonvanishing at p invertible (since continuity keeps it nonzero nearby), so nonunits form a unique maximal ideal (our own). Convergent Weierstrass preparation then gives Noetherianity and unique factorization by induction on n (our own).

**Wikipedia:** [Germ (mathematics)](https://en.wikipedia.org/wiki/Germ_%28mathematics%29). It says: “In mathematics, the notion of a germ of an object in/on a topological space is an equivalence class of that object and others of the same kind that captures their shared local properties. In specific implementations of this idea, the functions or subsets in question will have some property, such as being analytic or smooth”

**Sources:**

- Grauert &amp; Remmert, Coherent Analytic Sheaves (1984)

### Putting the topology ideal in J(A) makes completion faithfully flat

**Remember:** Requiring the topology ideal 𝔞 of a Noetherian ring to lie in J(A) makes every ideal closed and Â faithfully flat.

*True by definition.* Rank \#10719. MSC 13J10 (Complete rings, completion), 13E05. arXiv math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Zariski ring is a Noetherian commutative ring A equipped with the 𝔞-adic topology for an ideal 𝔞 contained in the Jacobson radical of A.

**Problem.** For a Noetherian ring A with the 𝔞-adic topology, A is a Zariski ring if and only if every ideal of A is closed, and if and only if the 𝔞-adic completion Â is faithfully flat over A.

**How the definition helps.** For any ideal I, Krull's intersection theorem in A/I says ⋂ (I + 𝔞ⁿ) = I whenever 𝔞 lies in every maximal ideal, so every ideal is closed (our own). In particular 𝔪Â ≠ Â for every maximal ideal 𝔪, upgrading flatness of completion to faithful flatness (our own).

**Wikipedia:** [Zariski ring](https://en.wikipedia.org/wiki/Zariski_ring). It says: “In commutative algebra, a Zariski ring is a commutative Noetherian topological ring A whose topology is defined by an ideal 𝔞 contained in the Jacobson radical, the intersection of all maximal ideals. Let A be a Noetherian topological ring with the topology defined by an ideal 𝔞. Then the following are equivalent. A is a Zariski ring. The completion A^ is faithfully flat over A (in general, it is only flat over A). Every maximal ideal is closed.”

**Sources:**

- Zariski &amp; Samuel, Commutative Algebra, Vol. II (1960)

### Splitting finite algebras makes finite local extensions of Henselian rings Henselian

**Remember:** Defining Henselian rings by finite algebras splitting into local products passes at once to finite local extensions.

*True by definition.* Rank \#9729. MSC 13J15 (Henselian rings), 13B40. arXiv math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A local ring R is henselian if every commutative R-algebra that is finite as an R-module is a finite product of local rings (our own).

**Problem.** If R is a henselian local ring and S is a finite R-algebra that is a local ring, then S is henselian.

**How the definition helps.** A finite algebra over S is also finite over R, so it is a finite product of local rings (our own). The work moves to Stacks Lemma 10.153.3, which proves that the splitting test agrees with root lifting.

**Paper or page:** [Lemma 10.153.4.](https://stacks.math.columbia.edu/tag/04GH). It says: “If R → S is a finite ring map and S is local, then S is a henselian local ring and R → S is a (finite) local ring map.”

**Sources:** none listed.

### Power-bounded elements of a Huber ring form a subring via rings of definition

**Remember:** Elements x with {xⁿ} bounded equal the union of all rings of definition, making power-bounded elements A° a subring.

*True by definition.* Rank \#9913. MSC 13J99 (Topological rings and modules), 14G22. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** Let A be a Huber ring: a topological ring with an open subring A<sub>0</sub>, called a ring of definition, whose topology is given by the powers of a finitely generated ideal. An element x of A is power-bounded if the set {x<sup>n</sup> : n ≥ 0} of its powers is bounded: for each open neighbourhood U of 0 there is an open neighbourhood V of 0 with V·x<sup>n</sup> ⊂ U for all n. The set of power-bounded elements is written A°.

**Problem.** For a Huber ring A, the set A° is a subring of A. It contains every ring of definition, and it is the union of all rings of definition. Any two rings of definition lie in a third one. For A = ℚ<sub>p</sub>⟨T⟩, the power series over ℚ<sub>p</sub> with coefficients that tend to 0, the ring A° is ℤ<sub>p</sub>⟨T⟩.

**How the definition helps.** The definition does not show directly that a sum of two power-bounded elements is power-bounded. The union does: the two elements lie in two rings of definition, these lie in a third one, and the sum lies there too. A ring of definition A<sub>0</sub> is bounded, so each x in A<sub>0</sub> is power-bounded. If x is power-bounded, the ring A<sub>0</sub>\[x\] is still open and bounded. The work is the lemma that an open and bounded subring is a ring of definition (Lemma 2.2.4 of the same text, from Huber). The ring A° itself can be unbounded: for A = ℚ<sub>p</sub>\[T\]/T<sup>2</sup> it is ℤ<sub>p</sub> ⊕ ℚ<sub>p</sub> T (Example 2.2.9 of the same text).

**Wikipedia:** [Power-bounded element](https://en.wikipedia.org/wiki/Power-bounded_element). It says: “An element a ∈ A is called power-bounded, if the set {a<sup>n</sup> ∣ n ∈ ℕ} is bounded.”

**Paper or page:** [Definition 2.2.8 and Proposition 2.2.10](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “The ring A° is the filtered union of the rings of definition A<sub>0</sub> ⊂ A.”

**Sources:**

- [R. Huber, Continuous valuations, Math. Z. 212 (1993)](https://doi.org/10.1007/BF02571668)
- [P. Scholze and J. Weinstein, Berkeley Lectures on p-adic Geometry, Princeton University Press, 2020](https://doi.org/10.23943/princeton/9780691202082.001.0001)

### The real radical restores the Nullstellensatz over the real numbers

**Remember:** Closing an ideal I under f²ᵐ + ∑ hᵢ² ∈ I gives the real radical, matching polynomials vanishing on real zeros.

*Makes the theorem clean to state or prove.* Rank \#12468. MSC 13J30 (Real algebra), 13A15, 14P05. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** The real radical I\_ℝ of an ideal I ⊆ ℝ\[x₁, …, xₙ\] consists of all polynomials f such that f²ᵐ + ∑ hᵢ² ∈ I for some integer m ≥ 1 and polynomials hᵢ ∈ ℝ\[x₁, …, xₙ\].

**Problem.** For every ideal I ⊆ ℝ\[x₁, …, xₙ\], the real radical I\_ℝ is the exact ideal of all polynomials vanishing on the real zero locus V\_ℝ(I) (Real Nullstellensatz).

**How the definition helps.** Over ℝ, ordinary radicals miss sums of squares like x² + y² that vanish only at (0, 0) without a power lying in the ideal (our own). Adding sums of squares to the radical condition matches Positivstellensatz certificates of empty real loci, restoring a bijection between real algebraic sets and real radical ideals (our own).

**Wikipedia:** [Real radical](https://en.wikipedia.org/wiki/Real_radical). It says: “In real algebraic geometry, the Nullstellensatz fails as the real numbers are not algebraically closed. However, one can recover a similar theorem, the real Nullstellensatz, by using the real radical in place of the (ordinary) radical.”

**Sources:**

- J. Bochnak, M. Coste, and M.-F. Roy, Real Algebraic Geometry (1998)
- M. Marshall, Positive Polynomials and Sums of Squares (2008)

### Bounded sets in a Tate ring scale into A<sub>0</sub> by one pseudo-uniformizer power

**Remember:** A topologically nilpotent unit g makes topological boundedness in a Tate ring equivalent to S ⊂ g⁻ⁿA<sub>0</sub>.

*True by definition.* Rank \#9815. MSC 13J99 (Topological rings and modules), 14G22, 46J05. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A subset S of a topological ring A is bounded if for every open neighbourhood U of 0 there is an open neighbourhood V of 0 such that V·S ⊂ U, where V·S is the set of products vs with v in V and s in S. In words, multiplication by elements close enough to 0 moves all of S into any given neighbourhood of 0 at once. The definition uses only the topology, not a norm.

**Problem.** Let A be a Tate ring: a topological ring with an open subring A<sub>0</sub> whose topology is given by the powers of a finitely generated ideal, and with a unit g whose powers g<sup>n</sup> tend to 0. Then a subset S of A is bounded if and only if S ⊂ g<sup>−n</sup>A<sub>0</sub> for some n ≥ 0.

**How the definition helps.** In a Tate ring the powers of g give small neighbourhoods of 0, so the test reduces to one power of g. Let S be bounded and take U = A<sub>0</sub>. Some open V has V·S ⊂ A<sub>0</sub>, and g<sup>n</sup> lies in V for large n, so g<sup>n</sup> S ⊂ A<sub>0</sub>. Conversely, let S ⊂ g<sup>−n</sup>A<sub>0</sub>. By part 2 of the same proposition, a power h = g<sup>k</sup> lies in A<sub>0</sub>, and the sets h<sup>m</sup> A<sub>0</sub> form a basis of neighbourhoods of 0. Given U, choose m with h<sup>m</sup> A<sub>0</sub> ⊂ U. The set V = g<sup>km+n</sup>A<sub>0</sub> is open, because multiplication by a unit is a homeomorphism, and V·S ⊂ h<sup>m</sup> A<sub>0</sub> ⊂ U. These steps are our own; the text leaves them as an exercise. The work is part 2.

**Paper or page:** [Definition 2.2.3 and Proposition 2.2.6](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “A subset S ⊂ A is bounded if and only if S ⊂ g<sup>−n</sup>A<sub>0</sub> for some n.”

**Sources:**

- [R. Huber, Continuous valuations, Math. Z. 212 (1993)](https://doi.org/10.1007/BF02571668)
- [P. Scholze and J. Weinstein, Berkeley Lectures on p-adic Geometry, Princeton University Press, 2020](https://doi.org/10.23943/princeton/9780691202082.001.0001)

### Topologically nilpotent elements lie in every ring of integral elements

**Remember:** If fⁿ → 0, some fⁿ enters open A⁺, and integral closure of A⁺ forces f ∈ A⁺, giving A°° ⊂ A⁺ ⊂ A°.

*True by definition.* Rank \#10511. MSC 13J99 (Topological rings and modules), 13B22, 14G22. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An element f of a topological ring A is topologically nilpotent if its powers f<sup>n</sup> tend to 0: every open neighbourhood of 0 contains f<sup>n</sup> for all large n. The set of these elements is written A°°. In the field ℚ<sub>p</sub> of p-adic numbers, the topologically nilpotent elements are the elements of absolute value less than 1, so they form the ideal pℤ<sub>p</sub> of ℤ<sub>p</sub>.

**Problem.** Let A be a Huber ring and A<sup>+</sup> a ring of integral elements of A: an open subring that is integrally closed in A and consists of power-bounded elements. Then every topologically nilpotent element of A lies in A<sup>+</sup>. So A°° ⊂ A<sup>+</sup> ⊂ A° for every choice of A<sup>+</sup>, where A° is the ring of power-bounded elements.

**How the definition helps.** The two conditions on A<sup>+</sup> give one step each. Let f be topologically nilpotent. The subring A<sup>+</sup> is an open neighbourhood of 0, so f<sup>n</sup> lies in A<sup>+</sup> for some n. Then f is a root of the monic polynomial X<sup>n</sup> − f<sup>n</sup>, whose coefficients lie in A<sup>+</sup>. Since A<sup>+</sup> is integrally closed in A, f lies in A<sup>+</sup>. No hard step is left. The inclusion fits the role of A<sup>+</sup>: on a complete Huber pair, A<sup>+</sup> is the set of f with \|f(x)\| ≤ 1 at every point x of the adic spectrum (Proposition 2.3.10 of the same text), and a topologically nilpotent f has \|f(x)\| &lt; 1 at every point, by continuity (our own remark).

**Paper or page:** [Definition 2.2.12 and the remark after it](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “if f ∈ A is topologically nilpotent, then f<sup>n</sup> ∈ A<sup>+</sup> for some n as A<sup>+</sup> is open, but then also f ∈ A<sup>+</sup> as A<sup>+</sup> is integrally closed.”

**Sources:**

- [R. Huber, Continuous valuations, Math. Z. 212 (1993)](https://doi.org/10.1007/BF02571668)
- [P. Scholze and J. Weinstein, Berkeley Lectures on p-adic Geometry, Princeton University Press, 2020](https://doi.org/10.23943/princeton/9780691202082.001.0001)

### Strict henselization builds the maximal unramified extension and residue Galois group

**Remember:** The colimit R<sup>sh</sup> of local étale algebras over a henselian DVR is the unramified closure with Gal(k<sup>sep</sup>/k).

*True by definition.* Rank \#9455. MSC 13J15 (Henselian rings), 11S15, 13B40. arXiv math.AC, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a henselian DVR (R, πR, k) with fixed separable closure k<sup>sep</sup>, the strict henselization R<sup>sh</sup> is the filtered colimit of local rings S\_𝔮 over étale R-algebras S and primes 𝔮 above πR with residue field embedded in k<sup>sep</sup>.

**Problem.** The ring of integers of the maximal unramified extension K<sup>ur</sup> is R<sup>sh</sup>, a DVR with uniformizer π, residue field k<sup>sep</sup>, and Gal(K<sup>ur</sup>/K) ≅ Gal(k<sup>sep</sup>/k).

**How the definition helps.** The definition builds R<sup>sh</sup> from étale algebras, and over a henselian ring these are known. An étale R-algebra S is a product A × B, where A is finite over R and B has no prime above πR (Stacks Lemma 10.153.3). So each S<sub>𝔮</sub> is a local finite étale R-algebra, which is the ring of integers of a finite unramified extension of K (our own account). The quoted lemma gives the maximal ideal πR<sup>sh</sup> and the residue field k<sup>sep</sup>; Stacks Lemma 10.155.11 identifies the colimit with its ring. The Galois groups match because finite étale algebras over R and over k match by lifting simple roots. The work is in that match.

**Wikipedia:** [Henselian ring](https://en.wikipedia.org/wiki/Henselian_ring). It says: “For example, a strict Henselization of the field of p-adic numbers is given by the maximal unramified extension, generated by all roots of unity of order prime to p.”

**Paper or page:** [Commutative Algebra, Lemma 10.155.2](https://stacks.math.columbia.edu/tag/04GP), [Fundamental Groups of Schemes, Lemma 58.13.6](https://stacks.math.columbia.edu/tag/0BUB). It says: “Let (R, 𝔪, κ) be a local ring. Let κ ⊂ κ<sup>sep</sup> be a separable algebraic closure. There exists a commutative diagram … with the following properties … R<sup>sh</sup> is strictly henselian, R<sup>sh</sup> is a filtered colimit of étale R-algebras, 𝔪R<sup>sh</sup> is the maximal ideal of R<sup>sh</sup>, and κ<sup>sep</sup> = R<sup>sh</sup>/𝔪R<sup>sh</sup>.”

**Sources:**

- [J.-P. Serre, Local Fields, Graduate Texts in Mathematics 67, Springer, 1979](https://doi.org/10.1007/978-1-4757-5673-9)

### In a Huber ring, rings of definition are exactly the open bounded subrings

**Remember:** A Huber ring has an open I-adic subring; its rings of definition are purely topological: open and bounded.

*Makes the theorem clean to state or prove.* Rank \#10910. MSC 13J99 (Topological rings and modules), 14G22. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Huber ring is a topological ring A with an open subring A<sub>0</sub> and a finitely generated ideal I of A<sub>0</sub> whose powers I<sup>n</sup> form a basis of open neighbourhoods of 0 in A. A ring of definition of A is any subring A<sub>0</sub> that has this property for some ideal I. A subset S of A is bounded if for each open neighbourhood U of 0 there is an open neighbourhood V of 0 with V·S ⊂ U, where V·S is the set of products.

**Problem.** A subring of a Huber ring A is a ring of definition if and only if it is open and bounded. So the rings of definition depend only on the topology of A, and the test names no ideal.

**How the definition helps.** One direction is short. A ring of definition A<sub>0</sub> is open by definition. To see that A<sub>0</sub> is bounded, shrink U to a power I<sup>n</sup>. Then V = I<sup>n</sup> works, because the products of I<sup>n</sup> with A<sub>0</sub> lie in I<sup>n</sup>. The work is the converse: an open and bounded subring has an adic topology for some finitely generated ideal. The text cites Huber's Proposition 1 for it. The test is easy to use. For example, the ring generated by two rings of definition is open and bounded, so it is a ring of definition (Proposition 2.2.10 of the same text).

**Paper or page:** [Lemma 2.2.4](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “A subring A<sub>0</sub> of a Huber ring A is a ring of definition if and only if it is open and bounded.”

**Sources:**

- [R. Huber, Continuous valuations, Math. Z. 212 (1993)](https://doi.org/10.1007/BF02571668)

### Quantifier elimination in ACF reduces first-order statements to polynomials

**Remember:** Eliminating quantifiers in ACF reduces formulas to Boolean polynomial combinations, proving completeness of ACF<sub>p</sub>.

*True by definition.* Rank \#677. MSC 13L05 (Applications of logic to commutative algebra), 03C10. arXiv math.LO, math.AC. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A first-order theory T has quantifier elimination if every formula φ(x) is equivalent modulo T to a quantifier-free formula ψ(x) in the same free variables. For rings, quantifier-free formulas are finite Boolean combinations of polynomial equations.

**Problem.** The theory ACF of algebraically closed fields admits quantifier elimination; consequently each ACF<sub>p</sub> (characteristic 0 or prime p) is complete, decidable, and obeys Lefschetz's transfer principle.

**How the definition helps.** Once quantifiers disappear, any sentence without free variables reduces to a Boolean combination of integer polynomial equalities, whose truth depends only on the characteristic (our own). That makes ACF<sub>0</sub> complete and forces any first-order sentence true over ℂ to hold in every characteristic-0 algebraically closed field and all large prime characteristics (our own).

**Wikipedia:** [Quantifier elimination](https://en.wikipedia.org/wiki/Quantifier_elimination). It says: “A theory has quantifier elimination if for every formula α, there exists another formula αQF without quantifiers that is equivalent to it (modulo this theory).”

**Sources:**

- Marker, Model Theory: An Introduction (2002)

### Constructible sets stay closed under projections by Chevalley's theorem

**Remember:** Closing Zariski opens under finite Boolean operations matches quantifier-free formulas, preserved by morphisms.

*Makes the theorem clean to state or prove.* Rank \#5619. MSC 13L05 (Applications of logic to commutative algebra), 13B10, 14F45. arXiv math.AC, math.LO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A subset of a Noetherian topological space (such as Spec R) is constructible if it is a finite Boolean combination of open sets (equivalently a finite union of locally closed sets); in general, the Boolean algebra generated by retrocompact opens.

**Problem.** For any finitely presented ring map A → B, the image of a constructible subset of Spec B is constructible in Spec A (Chevalley's theorem), equivalently algebraically closed fields admit quantifier elimination.

**How the definition helps.** Polynomial images of varieties need not be Zariski closed or open, but closing under finite Boolean combinations matches first-order quantifier-free formulas over fields (our own). Quantifier elimination for algebraically closed fields (or generic freeness) then shows existential projection preserves constructibility (our own).

**Wikipedia:** [Constructible set (topology)](https://en.wikipedia.org/wiki/Constructible_set_%28topology%29). It says: “Equivalently the constructible subsets of a topological space X are the smallest collection ℭ of subsets of X that (i) contains all open retrocompact subsets and (ii) contains all complements and finite unions (and hence also finite intersections) of sets in it.”

**Sources:**

- A. Grothendieck, Éléments de géométrie algébrique IV (1964)
- D. Marker, Model Theory: An Introduction (2002)

### Solving finitely satisfiable linear systems defines pure-injective modules

**Remember:** Requiring finitely solvable linear systems over R to have a global solution characterizes pure-injective modules.

*True by definition.* Rank \#11933. MSC 13L05 (Applications of logic to commutative algebra), 13C11, 03C60. arXiv math.LO, math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An R-module M is algebraically compact (or pure-injective) if every system of linear equations over R with parameters in M whose finite subsystems are all solvable in M has a simultaneous solution in M.

**Problem.** A module is algebraically compact if and only if it is injective with respect to pure embeddings, every module embeds purely into a pure-injective hull, and complete Noetherian local rings are pure-injective.

**How the definition helps.** Linear systems encode positive-primitive formulas, so finitary compactness of linear systems is the exact algebraic counterpart of logical saturation for modules (our own). Extending a map along a pure embedding becomes solving the image linear system, which finite satisfiability immediately guarantees (our own).

**Wikipedia:** [Algebraically compact module](https://en.wikipedia.org/wiki/Algebraically_compact_module). It says: “In mathematics, algebraically compact modules, also called pure-injective modules, are modules that have a certain "nice" property which allows the solution of infinite systems of equations in the module by finitary means. The solutions to these systems allow the extension of certain kinds of module homomorphisms.”

**Sources:**

- Prest, Model Theory and Modules (1988)

### Joyal's Zariski lattice makes the formal Nullstellensatz constructive

**Remember:** Ordering radicals of finitely generated ideals makes D(f) ≤ ∨ D(gᵢ) ⇔ fᵐ ∈ (g₁,…,gₙ) hold without prime ideals.

*True by definition. Confidence: medium.* Rank \#6118. MSC 13L05 (Applications of logic to commutative algebra), 13A15, 06D50. arXiv math.AC, math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Zariski frame Rad(R) orders radical ideals of R by inclusion, with meets as intersections and joins as radicals of sums. Its compact elements D(g₁) ∨ … ∨ D(gₙ) = √(g₁, …, gₙ) form Joyal's Zariski lattice.

**Problem.** In Joyal's Zariski lattice, D(f) ≤ D(g₁) ∨ … ∨ D(gₙ) holds iff fᵐ ∈ (g₁, …, gₙ) for some m ≥ 1 (formal Nullstellensatz), without invoking prime ideals or the axiom of choice.

**How the definition helps.** The inequality is an inclusion of radical ideals, and f ∈ √(g₁, …, gₙ) means that a power of f lies in (g₁, …, gₙ). So the Nullstellensatz holds by definition, and it uses no prime ideal (our own). The rules D(fg) = D(f) ∧ D(g) and D(f + g) ≤ D(f) ∨ D(g) follow in the same way (our own). With these rules, p = {f : D(f) ∉ F} is an ideal because F is prime and closed upward, and p is prime because F is closed under meets (our own). The classical route takes the primes as points first and proves that D(f) ⊆ ∪D(gᵢ) forces a power of f into (g₁, …, gₙ); that proof needs primes. Here the work moves to matching this frame with the open sets of Spec(R), which needs every radical ideal to be the intersection of the primes that contain it (Zorn's lemma).

**Wikipedia:** [Ideal (order theory)](https://en.wikipedia.org/wiki/Ideal_%28order_theory%29). It says: “Given a commutative ring A, one can associate to it the distributive lattice L(A) so that L(A) and A have the same prime and maximal spectra.”

**Sources:** none listed.

### Uniserial local rings make every ideal a power of one generator

**Remember:** Linearly ordering all ideals of a finite local ring forces every ideal to be (πⁱ), defining finite chain rings.

*True by definition.* Rank \#13210. MSC 13M05 (Structure of finite commutative rings), 13H10. arXiv math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A commutative ring is uniserial (or a chain ring) if its ideals are totally ordered by inclusion. A finite commutative chain ring is a finite local ring whose ideals form a single chain R ⊃ 𝔪 ⊃ 𝔪² ⊃ ⋯ ⊃ 𝔪ᵉ = 0.

**Problem.** Every ideal of a finite chain ring is principal and equals a power (πⁱ) of the maximal ideal, and every finite commutative principal ideal ring is a finite product of finite chain rings.

**How the definition helps.** Linear ordering of ideals forces any two generators to divide one another, so the maximal ideal 𝔪 is principal, say (π) (our own). Every nonzero ideal then contains a smallest power of π and equals (πⁱ), making finite chain rings the finite analogue of DVRs and the local blocks of finite PIRs (our own).

**Wikipedia:** [Serial module](https://en.wikipedia.org/wiki/Serial_module). It says: “In abstract algebra, a uniserial module M is a module over a ring R, whose submodules are totally ordered by inclusion. A ring R is called a right uniserial ring if it is uniserial as a right module over itself. An easy motivating example is the quotient ring ℤ/nℤ for any integer n&gt;1. This ring is always serial, and is uniserial when n is a prime power.”

**Sources:**

- Bini &amp; Flamini, Finite Commutative Rings and Their Applications (2002)

### Dickson polynomials compose multiplicatively to generate finite-field permutations

**Remember:** Defining D<sub>n</sub>(u + α/u, α) = uⁿ + (α/u)ⁿ makes D<sub>m</sub>(D<sub>n</sub>) = D<sub>mn</sub> and permutes 𝔽<sub>q</sub> iff gcd(n, q² − 1) = 1.

*True by definition.* Rank \#9325. MSC 13M10 (Polynomials and finite commutative rings), 11T06, 12E10. arXiv math.NT, math.AC. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a parameter α in a finite field 𝔽<sub>q</sub>, the n-th Dickson polynomial D<sub>n</sub>(x, α) is the unique polynomial satisfying the functional identity D<sub>n</sub>(u + α/u, α) = uⁿ + (α/u)ⁿ.

**Problem.** For α ≠ 0 in 𝔽<sub>q</sub>, the Dickson polynomial D<sub>n</sub>(x, α) is a permutation polynomial of 𝔽<sub>q</sub> if and only if gcd(n, q² − 1) = 1, and Dickson polynomials form a commutative semigroup under composition.

**How the definition helps.** Changing variables to x = u + α/u conjugates D<sub>n</sub> to the pure power map u ↦ uⁿ on 𝔽<sub>q²</sub>× (our own). Bijectivity of u ↦ uⁿ on elements of norm α or order dividing q ± 1 immediately reduces to gcd(n, q² − 1) = 1 (our own).

**Wikipedia:** [Dickson polynomial](https://en.wikipedia.org/wiki/Dickson_polynomial). It says: “In mathematics, the Dickson polynomials, denoted Dn(x,α), form a polynomial sequence introduced by L. E. Dickson (1897). One of the main reasons for interest in them is that for fixed α, they give many examples of permutation polynomials; polynomials acting as permutations of finite fields.”

**Sources:**

- Lidl, Mullen &amp; Turnwald, Dickson Polynomials (1993)

### Commutative Frobenius rings split into Artinian local rings with simple socles

**Remember:** A commutative ring is Frobenius iff it is Artinian self-injective, splitting into local rings with unique minimal ideals.

*Makes the theorem clean to state or prove.* Rank \#12189. MSC 13M05 (Structure of finite commutative rings), 13E10. arXiv math.AC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A commutative ring R is Frobenius (equivalently quasi-Frobenius) if it is Artinian and self-injective as a module over itself.

**Problem.** A commutative ring is Frobenius if and only if it is a finite direct product of Artinian local rings each having a unique minimal ideal (zero-dimensional Gorenstein local rings); for finite rings this is exact equivalence with Wood's MacWilliams coding duality.

**How the definition helps.** Self-injectivity over an Artinian local ring forces R to be the injective hull of its residue field, which is equivalent to having a simple (1-dimensional) socle (our own). By Artinian decomposition, a commutative Frobenius ring therefore splits cleanly into such self-dual local blocks (our own).

**Wikipedia:** [Quasi-Frobenius ring](https://en.wikipedia.org/wiki/Quasi-Frobenius_ring). It says: “For a commutative ring R, the following are equivalent: R is Frobenius; R is quasi-Frobenius; R is a finite direct sum of local artinian rings which have unique minimal ideals.”

**Sources:**

- T. Nakayama, On Frobeniusean algebras I (1939)
- J. A. Wood, Duality for modules over finite rings and applications to coding theory (1999)

### Zero-divisor graphs encode finite commutative ring structure as finite graphs

**Remember:** Connecting nonzero zero divisors with xy = 0 gives a connected graph that is finite iff the non-domain ring is finite.

*Makes the theorem clean to state or prove.* Rank \#12706. MSC 13M05 (Structure of finite commutative rings), 05C25. arXiv math.AC, math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The zero-divisor graph Γ(R) of a commutative ring R has the nonzero zero divisors of R as vertices, with an edge between distinct x and y whenever xy = 0.

**Problem.** Anderson–Livingston theorem: Γ(R) is always connected with diameter at most 3, and Γ(R) is finite and nonempty if and only if R is a finite ring that is not a field.

**How the definition helps.** If x and y are nonzero zero divisors with xy ≠ 0, taking witnesses ax = 0 and by = 0 gives short paths x − a − b − y (or x − ab − y when ab ≠ 0), bounding diameter by 3 in three lines (our own). Finiteness of the nonzero zero-divisor set forces R itself to be finite whenever zero divisors exist (our own).

**Wikipedia:** [Zero-divisor graph](https://en.wikipedia.org/wiki/Zero-divisor_graph). It says: “In mathematics, and more specifically in combinatorial commutative algebra, a zero-divisor graph is an undirected graph representing the zero divisors of a commutative ring. It has elements of the ring as its vertices, and pairs of elements whose product is zero as its edges.”

**Sources:**

- Anderson &amp; Livingston, The zero-divisor graph of a commutative ring (1999)

### Kähler differentials represent derivations and commute with base change

**Remember:** Ω(S/R) carries the universal R-derivation, so base change and exact sequences follow from tensor–Hom adjunction.

*True by definition.* Rank \#2007. MSC 13N05 (Modules of differentials). arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let R → S be a ring map and N an S-module. An R-derivation S → N is an additive map D that vanishes on the image of R, with D(ab) = a·D(b) + b·D(a). The module of differentials Ω(S/R) has a universal R-derivation: S-linear maps Ω(S/R) → N are the same as R-derivations S → N (our own).

**Problem.** Let R → R′ and R → S be ring maps, and let S′ be the tensor product S ⊗ R′ over R. Then Ω(S/R) ⊗ R′ is isomorphic to Ω(S′/R′).

**How the definition helps.** For each S′-module N, restriction identifies R′-derivations S′ → N with R-derivations S → N (our own). Its inverse sends D to the derivation defined by s ⊗ r′ ↦ r′D(s) (our own). By tensor–Hom adjunction both proposed modules therefore represent the same functor (our own).

**Paper or page:** [Algebra, Lemma 10.131.12.](https://stacks.math.columbia.edu/tag/00RV), [Algebra, Lemma 10.131.13.](https://stacks.math.columbia.edu/tag/00RW). It says: “Then the canonical map defined above induces an isomorphism Ω(S/R) ⊗ᵣ R′ = Ω(S′/R′).”

**Sources:** none listed.

### Iterated commutators define order-k differential operators on any commutative ring

**Remember:** Defining order-k operators recursively by \[P, r\] having order ≤ k − 1 extends differential operators to any ring.

*True by definition.* Rank \#445. MSC 13N10 (Commutative rings of differential operators and their modules), 14F10. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Over a commutative k-algebra R, Grothendieck's k-linear differential operators of order ≤ 0 are multiplications by elements of R, and recursively P ∈ End<sub>k</sub>(R) has order ≤ m if for every r ∈ R the commutator \[P, r\](x) = P(rx) − rP(x) has order ≤ m − 1.

**Problem.** The union Diff<sub>k</sub>(R) of differential operators of all finite orders is a filtered associative ring containing all derivations and their compositions, works in any characteristic and on singular rings, and recovers the Weyl algebra for R = k\[x<sub>1</sub>, …, x<sub>n</sub>\] in characteristic 0.

**How the definition helps.** Inductively checking \[PQ, r\] = P\[Q, r\] + \[P, r\]Q immediately proves that composing operators of orders m and n gives order ≤ m + n (our own). Dropping coordinates and factorials lets the definition apply uniformly to singular varieties and positive characteristic (our own).

**Wikipedia:** [Differential operator](https://en.wikipedia.org/wiki/Differential_operator). It says: “An equivalent, but purely algebraic description of linear differential operators is as follows: an R-linear map P is a kth-order linear differential operator, if for any k + 1 smooth functions f0,…,fk∈C∞(M) we have”

**Sources:**

- Grothendieck, ÉGA IV<sub>4</sub> §16.8 (1967)

### The conormal exact sequence computes Kähler differentials directly from I/I²

**Remember:** Applying the universal derivation to I/I² yields I/I² → Ω<sub>B/A</sub> ⊗<sub>B</sub> B/I → Ω<sub>(B/I)/A</sub> → 0, giving the Jacobian presentation.

*True by definition.* Rank \#3493. MSC 13N05 (Modules of differentials), 14F10. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For an A-algebra B and an ideal I ⊆ B with C = B/I, the conormal module is I/I² (as a C-module), equipped with the C-linear map δ: I/I² → Ω<sub>B/A</sub> ⊗<sub>B</sub> C sending f̄ ↦ df ⊗ 1.

**Problem.** Second fundamental (conormal) exact sequence: I/I² → Ω<sub>B/A</sub> ⊗<sub>B</sub> C → Ω<sub>C/A</sub> → 0 is exact; when B = A\[x<sub>1</sub>, …, x<sub>n</sub>\] and I = (f<sub>1</sub>, …, f<sub>m</sub>), Ω<sub>C/A</sub> is the cokernel of the Jacobian matrix (∂f<sub>i</sub>/∂x<sub>j</sub>).

**How the definition helps.** By the product rule, d(I²) ⊆ I·Ω<sub>B/A</sub>, so d descends to a C-linear map on I/I² (our own). By the universal property of Ω, C-linear maps out of the cokernel correspond bijectively to A-derivations of B killing I, which are precisely A-derivations of B/I (our own).

**Wikipedia:** [Kähler differential](https://en.wikipedia.org/wiki/K%C3%A4hler_differential). It says: “In mathematics, Kähler differentials provide an adaptation of differential forms to arbitrary commutative rings or schemes. Also, if X⊂Y is a closed subscheme given by the ideal sheaf ℐ, then ΩX/Y=0 and there is an exact sequence of sheaves on X”

**Sources:**

- Matsumura, Commutative Ring Theory (1986)

### Defining differentials through derivations gives their transitivity sequence at once

**Remember:** Representing B-derivations via Ω<sub>C/B</sub> immediately identifies Ω<sub>C/B</sub> as Ω<sub>C/A</sub> modulo the differentials of B.

*True by definition. Confidence: medium.* Rank \#7298. MSC 13N05 (Modules of differentials). arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let B → C be a ring map and N a C-module. A B-derivation C → N is an additive map that vanishes on the image of B and obeys the product rule. The module of differentials Ω(C/B) has a universal B-derivation d: C-linear maps Ω(C/B) → N are the same as B-derivations C → N (our own).

**Problem.** Let A → B → C be ring maps. Then Ω(C/B) is Ω(C/A) divided by the C-submodule generated by the differentials db of elements b of B.

**How the definition helps.** For every C-module N, maps from the stated quotient to N correspond to A-derivations vanishing on the image of B (our own). Those are exactly the B-derivations, so the quotient has the universal property of Ω(C/B) (our own).

**Paper or page:** [Algebra, Lemma 10.131.7.](https://stacks.math.columbia.edu/tag/00RS). It says: “Let A → B → C be ring maps. Then there is a canonical exact sequence C ⊗ʙ Ω(B/A) → Ω(C/A) → Ω(C/B) → 0 of C-modules.”

**Sources:** none listed.

### Locally nilpotent derivations match additive group actions on affine varieties

**Remember:** Requiring every element to be killed by some power ∂ⁿ makes exp(t∂) finite, bijecting LNDs with 𝔾<sub>a</sub>-actions on Spec(A).

*True by definition.* Rank \#8330. MSC 13N15 (Derivations and commutative rings), 14R20. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A derivation ∂ on a commutative ring A is a locally nilpotent derivation (LND) if for every a ∈ A there exists n ≥ 1 with ∂ⁿ(a) = 0.

**Problem.** Over a field k of characteristic 0, locally nilpotent derivations on a finitely generated domain A correspond bijectively to algebraic actions of the additive group 𝔾<sub>a</sub> = (k, +) on Spec(A), and a slice s (∂(s) = 1) splits A = ker(∂)\[s\].

**How the definition helps.** Local nilpotence truncates the exponential map exp(t∂)(a) = ∑ tⁿ ∂ⁿ(a)/n! to a genuine polynomial in A\[t\], defining an algebraic coaction A → A\[t\] (our own). When a slice s exists, Taylor expansion in s − t directly proves A is a polynomial ring over the invariant subring ker(∂) (our own).

**Wikipedia:** [Locally nilpotent derivation](https://en.wikipedia.org/wiki/Locally_nilpotent_derivation). It says: “In mathematics, a derivation ∂ of a commutative ring A is called a locally nilpotent derivation (LND) if every element of A is annihilated by some power of ∂. Over a field k of characteristic zero, to give a locally nilpotent derivation on the integral domain A, finitely generated over the field, is equivalent to giving an action of the additive group (k,+) to the affine variety X=Spec⁡(A).”

**Sources:**

- Freudenburg, Algebraic Theory of Locally Nilpotent Derivations (2017)

### Hasse–Schmidt derivations replace ∂ⁿ/n! to extend Taylor maps to characteristic p

**Remember:** Encoding higher derivatives as a ring map A → A\[\[t\]\] avoids dividing by n!, extending Taylor maps to characteristic p.

*True by definition.* Rank \#11634. MSC 13N15 (Derivations and commutative rings), 13N05, 16W25. arXiv math.AC, math.RA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Hasse–Schmidt derivation of a B-algebra A is a sequence D = (D<sub>0</sub>, D<sub>1</sub>, D<sub>2</sub>, …) of B-linear maps A → A with D<sub>0</sub> = id satisfying the generalized Leibniz rule D<sub>n</sub>(ab) = ∑<sub>i+j=n</sub> D<sub>i</sub>(a)D<sub>j</sub>(b) — equivalently, a B-algebra homomorphism A → A\[\[t\]\] reducing to id mod t.

**Problem.** In characteristic 0, every derivation ∂ yields a Hasse–Schmidt derivation via D<sub>n</sub> = ∂ⁿ/n!, while in characteristic p &gt; 0 Hasse–Schmidt derivations exist even where ordinary derivations vanish on p-th powers, characterizing separability and higher-order smoothness.

**How the definition helps.** Because the coefficients of a ring homomorphism A → A\[\[t\]\] automatically satisfy D<sub>n</sub>(ab) = ∑ D<sub>i</sub>(a)D<sub>j</sub>(b) without any denominators, the algebra of formal Taylor expansion works identically in every characteristic (our own).

**Wikipedia:** [Hasse–Schmidt derivation](https://en.wikipedia.org/wiki/Hasse%E2%80%93Schmidt_derivation). It says: “In mathematics, a Hasse–Schmidt derivation is an extension of the notion of a derivation. For a (not necessarily commutative nor associative) ring B and a B-algebra A, a Hasse–Schmidt derivation is a homomorphism of B-algebras ... as follows from applying the Leibniz rule iteratedly.”

**Sources:**

- Matsumura, Commutative Ring Theory (1986)

### Kähler C∞-differentials of smooth functions are exactly the smooth 1-forms

**Remember:** Requiring smooth derivations to obey the full C∞ chain rule identifies Kähler C∞-differentials with smooth 1-forms.

*Rules out counterexamples.* Rank \#10389. MSC 13N05 (Modules of differentials), 58A10, 58A40. arXiv math.DG, math.AC. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A C∞-ring is a ring A on which every smooth function f: ℝⁿ → ℝ acts as an operation Aⁿ → A, as on C∞(M). A smooth derivation D from A to an A-module obeys the chain rule D(f(a)) = ∑ᵢ(∂ᵢf)(a)D(aᵢ) for all such f and all a ∈ Aⁿ. The Kähler C∞-differentials are the target of the universal smooth derivation, through which every such D factors uniquely by an A-linear map (our own).

**Problem.** For a smooth manifold M, the Kähler C∞-differentials of C∞(M) identify canonically with the smooth sections of its cotangent bundle (Dubuc and Kock, our own).

**How the definition helps.** The smooth chain rule forces D(exp x) = exp(x)D(x), an identity ordinary algebraic derivations can violate (our own). In Euclidean coordinates the rule expresses every differential in terms of the coordinate differentials (our own). The Dubuc–Kock theorem identifies the universal module globally with smooth one-forms (our own).

**nLab:** [Kähler C<sup>∞</sup>-differentials of smooth functions are differential 1-forms](https://ncatlab.org/nlab/show/K%C3%A4hler+C%5E%E2%88%9E-differentials+of+smooth+functions+are+differential+1-forms), [Kähler differential](https://ncatlab.org/nlab/show/K%C3%A4hler+differential). It says: “However, this is not a defect in the conceptual idea itself, but merely a failure to use the correct formalism.”

**Sources:**

- [E. J. Dubuc, A. Kock, On 1-form classifiers, Communications in Algebra 12 (1984) 1471–1531](https://doi.org/10.1080/00927878408823064)

### Differential ideals turn differential equations into ideal theory

**Remember:** Closing an ideal under every derivation of a differential ring makes radical differential ideals finitely generated.

*Makes the theorem clean to state or prove.* Rank \#13091. MSC 13N15 (Derivations and commutative rings). arXiv math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A differential ring is a commutative ring equipped with one or more derivations D obeying the Leibniz rule D(ab) = aD(b) + D(a)b. A differential ideal is an ideal I mapped into itself by every derivation.

**Problem.** Over a differential ring containing ℚ whose radical differential ideals satisfy the ascending chain condition, the differential polynomial ring R{y} retains this property, so every radical differential ideal is finitely generated as a radical differential ideal (Ritt–Raudenbush basis theorem).

**How the definition helps.** Requiring closure under derivations preserves ideals under differentiation of equations, so quotienting by a differential ideal yields a differential ring (our own). Even though differential polynomial rings are not Noetherian, radical differential ideals satisfy the ACC via characteristic sets, algebraicizing differential elimination (our own).

**Wikipedia:** [Differential ideal](https://en.wikipedia.org/wiki/Differential_ideal). It says: “In the theory of differential algebra, a differential ideal I in a differential ring R is an ideal which is mapped to itself by each differential operator.”

**Sources:**

- J. F. Ritt, Differential Algebra (1950)
- E. R. Kolchin, Differential Algebra and Algebraic Groups (1973)

### Castelnuovo–Mumford regularity bounds syzygy degrees and Gröbner complexity

**Remember:** Bounding twists where Hⁱ(ℱ(r − i)) = 0 (or graded Betti shifts j − i ≤ r) caps generator, syzygy, and Gröbner basis degrees.

*True by definition.* Rank \#5149. MSC 13P20 (Computational homological algebra), 13D02, 14F06. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A coherent sheaf ℱ on ℙⁿ (or graded module M over k\[x<sub>0</sub>, …, x<sub>n</sub>\]) is r-regular if Hⁱ(ℙⁿ, ℱ(r − i)) = 0 for all i &gt; 0 (equivalently, all i-th syzygies of M are generated in degrees ≤ r + i). The Castelnuovo–Mumford regularity reg(M) is the smallest such integer r.

**Problem.** If M is r-regular, then M is s-regular for all s ≥ r, its Hilbert function agrees with its Hilbert polynomial from degree r onward, and in generic coordinates the maximum degree of a revlex Gröbner basis equals reg(I).

**How the definition helps.** Pairing cohomological degree i with twist −i matches the exact degree shift in minimal free resolutions (our own). That single integer therefore simultaneously governs when higher cohomology dies, when Hilbert functions stabilize, and how high degree Gröbner and syzygy computations must reach (our own).

**Wikipedia:** [Castelnuovo–Mumford regularity](https://en.wikipedia.org/wiki/Castelnuovo%E2%80%93Mumford_regularity). It says: “In algebraic geometry, the Castelnuovo–Mumford regularity of a coherent sheaf F over projective space 𝐏n is the smallest integer r such that it is r-regular, meaning that Hi(𝐏n,F(r−i))=0 whenever i&gt;0. The regularity controls when the Hilbert function of the sheaf becomes a polynomial; more precisely dim H0(𝐏n,F(m)) is a polynomial in m when m is at least the regularity.”

**Sources:**

- Eisenbud, The Geometry of Syzygies (2005)

### Random residue powers split equal-degree finite-field factors via gcds

**Remember:** On equal-degree irreducibles over odd 𝔽<sub>q</sub>, random b<sup>(qᵈ−1)/2</sup> takes ±1 independently mod each factor, splitting f by gcd.

*Makes the theorem clean to state or prove.* Rank \#6896. MSC 13P05 (Polynomials, factorization in commutative rings), 11T06. arXiv cs.SC, math.NT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** In equal-degree factorization over odd 𝔽<sub>q</sub>, given a square-free product f = f<sub>1</sub> ⋯ f<sub>r</sub> of distinct irreducibles of the same degree d, one chooses a random polynomial b of degree &lt; deg f and forms gcd(f, b<sup>(qᵈ−1)/2</sup> − 1).

**Problem.** Cantor–Zassenhaus algorithm: each random trial splits f nontrivially with probability at least 1 − 2<sup>1−r</sup>, factoring any polynomial over 𝔽<sub>q</sub> in randomized polynomial time in deg(f) and log q.

**How the definition helps.** By the Chinese remainder theorem, b mod f<sub>i</sub> behaves as an independent uniform element of 𝔽<sub>qᵈ</sub>, so b<sup>(qᵈ−1)/2</sup> hits +1 or −1 with nearly equal probability independently in each factor (our own). Whenever two factors get opposite signs, gcd(f, b<sup>(qᵈ−1)/2</sup> − 1) separates them immediately (our own).

**Wikipedia:** [Cantor–Zassenhaus algorithm](https://en.wikipedia.org/wiki/Cantor%E2%80%93Zassenhaus_algorithm). It says: “In computational algebra, the Cantor–Zassenhaus algorithm is a method for factoring polynomials over finite fields (also called Galois fields). The algorithm consists mainly of exponentiation and polynomial GCD computations. The multiplicative subgroup of this field has order qd−1 and so, unless bi(x)=0, we have bi(x)qd−1=1 for each i and hence bi(x)m=±1 for each i.”

**Sources:**

- Cantor &amp; Zassenhaus, A new algorithm for factoring polynomials over finite fields (1981)

### Maximal presentation minors determine every projective-dimension-2 ideal

**Remember:** In a length-2 free resolution 0 → R<sup>n−1</sup> → Rⁿ → R → R/I → 0, I equals a regular element times the (n − 1)-minors.

*Makes the theorem clean to state or prove.* Rank \#9467. MSC 13P20 (Computational homological algebra), 13D02, 13C40. arXiv math.AC. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Given a free resolution 0 → Rᵐ → Rⁿ → R → R/I → 0 of a cyclic quotient R/I of projective dimension 2, the presentation map φ: Rᵐ → Rⁿ is an n × m matrix over R whose maximal minors generate the first Fitting ideal of I.

**Problem.** Hilbert–Burch theorem: in any such exact sequence, m = n − 1 and I = a · I<sub>n−1</sub>(φ) for a nonzerodivisor a ∈ R, where I<sub>n−1</sub>(φ) is the depth-2 ideal of (n − 1) × (n − 1) minors of φ.

**How the definition helps.** By Cramer's rule, the signed (n − 1)-minors of φ automatically annihilate the columns of φ, hence map into the kernel of the syzygy map and divide the generators of I (our own). Exactness of the resolution forces the ratio to be a single regular factor a, turning codimension-2 Cohen–Macaulay ideals into determinantal matrices (our own).

**Wikipedia:** [Hilbert–Burch theorem](https://en.wikipedia.org/wiki/Hilbert%E2%80%93Burch_theorem). It says: “In mathematics, the Hilbert–Burch theorem describes the structure of some free resolutions of a quotient of a local or graded ring in the case that the quotient has projective dimension 2. ... then m = n – 1 and the ideal I is aJ where a is a regular element of R and J, a depth-2 ideal, is the first Fitting ideal Fitt1I of I, i.e., the ideal generated by the determinants of the minors of size m of the matrix of f.”

**Sources:**

- Eisenbud, Commutative Algebra with a View Toward Algebraic Geometry (1995)

### Binomial differences of monomials encode integer kernels as toric ideals

**Remember:** Defining the toric ideal I<sub>A</sub> as ker(x<sub>i</sub> ↦ t<sup>a<sub>i</sub></sup>) turns integer kernel moves Au = Av into binomials x<sup>u</sup> − x<sup>v</sup>.

*True by definition.* Rank \#11431. MSC 13P25 (Applications of commutative algebra (e.g., to statistics, control theory, optimization, etc.)), 14M25. arXiv math.AC, math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given an integer matrix A = (a<sub>1</sub>, …, a<sub>n</sub>), the toric ideal I<sub>A</sub> ⊂ k\[x<sub>1</sub>, …, x<sub>n</sub>\] is the kernel of the monomial map x<sub>i</sub> ↦ t<sup>a<sub>i</sub></sup>; equivalently, the prime ideal generated by all pure binomials x<sup>u</sup> − x<sup>v</sup> with Au = Av.

**Problem.** Every reduced Gröbner basis of a toric ideal I<sub>A</sub> consists solely of binomials, solving integer linear programs min{c·u : Au = b, u ∈ ℕⁿ} by normal-form reduction with respect to a cost-compatible monomial order.

**How the definition helps.** Because the S-polynomial of two binomials is again a binomial, Buchberger's algorithm stays entirely inside binomials (our own). Reducing any feasible monomial x<sup>u</sup> modulo a cost-ordered Gröbner basis replaces u by cheaper lattice points with the same image Au until reaching the global integer optimum (our own).

**Wikipedia:** [Toric ideal](https://en.wikipedia.org/wiki/Toric_ideal). It says: “In algebra, a toric ideal is an ideal generated by differences of two monomials. An affine or projective algebraic variety defined by a toric prime ideal or a homogeneous toric ideal is an affine or projective toric variety.”

**Sources:**

- Sturmfels, Gröbner Bases and Convex Polytopes (1996)

### Syzygy modules record linear relations stably up to free summands

**Remember:** Defining the syzygy module as ker(Rⁿ ↠ M) fixes it stably up to free summands and computes it from S-polynomials.

*True by definition.* Rank \#1860. MSC 13P20 (Computational homological algebra), 13D02. arXiv math.AC, cs.SC. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a generating tuple (e<sub>1</sub>, …, e<sub>n</sub>) of an R-module M, the first syzygy module Syz<sub>1</sub>(M) is the kernel of the surjection Rⁿ → M, consisting of all tuples (f<sub>1</sub>, …, f<sub>n</sub>) ∈ Rⁿ with f<sub>1</sub> e<sub>1</sub> + ⋯ + f<sub>n</sub> e<sub>n</sub> = 0. Higher syzygies iterate Syz<sub>k</sub>(M) = Syz<sub>1</sub>(Syz<sub>k−1</sub>(M)).

**Problem.** By Schanuel's lemma, Syz<sub>1</sub>(M) is independent of the generating set up to direct sum with a free module; over k\[x<sub>1</sub>, …, x<sub>r</sub>\], Schreyer's theorem produces a Gröbner basis of Syz<sub>1</sub> directly from S-polynomial reductions, computing entire free resolutions.

**How the definition helps.** Casting relations as a module kernel lets Schanuel's lemma compare any two presentations via their pullback, fixing Syz<sub>1</sub> stably (our own). Computationally, every S-polynomial reduction to 0 records an explicit linear relation among Gröbner basis elements, generating the full syzygy module (our own).

**Wikipedia:** [Linear relation](https://en.wikipedia.org/wiki/Linear_relation). It says: “One is generally interested in the case where e1,…,en is a generating set of a finitely generated module M, in which case the module of the relations is often called a syzygy module of M. That is, if S1 and S2 are syzygy modules corresponding to two generating sets of the same module, then they are stably isomorphic, which means that there exist two free modules L1 and L2 such that S1⊕L1 and S2⊕L2 are isomorphic.”

**Sources:**

- Cox, Little &amp; O'Shea, Using Algebraic Geometry (2005)

### Sign-invariant cylindrical cells decide real polynomial systems by projection

**Remember:** Sign-invariant cells whose projections match or stay disjoint make real quantifier elimination effectively decidable.

*Makes the theorem clean to state or prove.* Rank \#11295. MSC 13P15 (Solving polynomial systems; resultants), 14P10, 68W30. arXiv cs.SC, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given finite polynomials S ⊂ ℝ\[x<sub>1</sub>, …, x<sub>n</sub>\], a cylindrical algebraic decomposition (CAD) partitions ℝⁿ into connected semialgebraic cells on which every f ∈ S has constant sign (+, −, or 0) and whose coordinate projections to ℝ<sup>n−k</sup> are either identical or disjoint.

**Problem.** Collins's algorithm constructs a CAD for any finite polynomial set S, yielding an effective decision procedure for the first-order theory of real closed fields and computing topology of semialgebraic sets.

**How the definition helps.** Because the cells stack into cylinders above cells of ℝ<sup>n−1</sup> with constant polynomial signs on each cell, testing any quantified formula reduces to checking one sample point per cell bottom-up (our own). The hard work is the projection operator using discriminants and resultants to keep root topology invariant over each base cell (our own).

**Wikipedia:** [Cylindrical algebraic decomposition](https://en.wikipedia.org/wiki/Cylindrical_algebraic_decomposition). It says: “Given a set S of polynomials in Rn, a cylindrical algebraic decomposition is a decomposition of Rn into connected semialgebraic sets called cells, on which each polynomial has constant sign, either +, − or 0. To be cylindrical, this decomposition must satisfy the following condition: If 1 ≤ k &lt; n and π is the projection from Rn onto Rn−k consisting in removing the last k coordinates, then for every pair of cells c and d, one has either π(c) = π(d) or π(c) ∩ π(d) = ∅.”

**Sources:**

- Collins, Quantifier elimination for real closed fields by cylindrical algebraic decomposition (1975)

### Toric Gröbner bases yield Markov bases for sampling conditional contingency tables

**Remember:** Generating a discrete model's toric ideal yields Markov moves connecting every contingency table with fixed marginals.

*Makes the theorem clean to state or prove.* Rank \#9925. MSC 13P25 (Applications of commutative algebra (e.g., to statistics, control theory, optimization, etc.)), 62R01. arXiv math.ST, math.AC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a discrete exponential statistical model with sufficient-statistics matrix A, a Markov basis is a finite set of integer moves {m<sub>j</sub>} in ker\_ℤ(A) that connects every pair of nonnegative integer contingency tables sharing the same sufficient statistics Au = Av without leaving the nonnegative orthant.

**Problem.** Fundamental theorem of algebraic statistics (Diaconis–Sturmfels): a set of moves {u<sub>j</sub> − v<sub>j</sub>} is a Markov basis for the model A if and only if the binomials {x<sup>u<sub>j</sub></sup> − x<sup>v<sub>j</sub></sup>} generate the toric ideal I<sub>A</sub>.

**How the definition helps.** A walk between tables u and v using nonnegative intermediate steps translates directly into writing x<sup>u</sup> − x<sup>v</sup> as a monomial-weighted sum of the move binomials (our own). Thus computing a Gröbner basis of I<sub>A</sub> automatically produces an irreducible Markov chain for exact conditional goodness-of-fit testing (our own).

**Wikipedia:** [Algebraic statistics](https://en.wikipedia.org/wiki/Algebraic_statistics). It says: “Algebraic statistics is a branch of mathematical statistics that focuses on the use of algebraic, geometric, and combinatorial methods in statistics. In 1998, Diaconis and Sturmfels introduced Gröbner bases for constructing Markov chain Monte Carlo algorithms for conditional sampling from discrete exponential families.”

**Sources:**

- Diaconis &amp; Sturmfels, Algebraic algorithms for sampling from conditional distributions (1998)

### Ritt–Wu triangular characteristic sets decompose polynomial systems algebraically

**Remember:** Pseudo-dividing by minimal triangular sets decomposes polynomial zero loci cleanly without computing Gröbner bases.

*Makes the theorem clean to state or prove.* Rank \#11562. MSC 13P15 (Solving polynomial systems; resultants), 68W30. arXiv cs.SC, math.AC. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Fix a variable order x<sub>1</sub> &lt; ⋯ &lt; x<sub>n</sub>. A triangular set (ascending set) is a list of polynomials with strictly increasing main variables whose coefficients are reduced with respect to earlier members; a characteristic set of a polynomial set F is a minimal triangular set whose pseudo-remainders on F vanish.

**Problem.** Wu's zero-decomposition theorem: the zero set of any finite polynomial system F decomposes into a finite union of quasi-varieties defined by triangular characteristic sets (with nonvanishing initials), giving automated theorem proving in geometry.

**How the definition helps.** Pseudo-division eliminates the leading variable without introducing fractions, shrinking main degrees until a triangular set captures every polynomial in F up to multiplying by initial coefficients (our own). Branching on whether each initial vanishes separates degenerate cases from the main triangular component (our own).

**Wikipedia:** [Wu's method of characteristic set](https://en.wikipedia.org/wiki/Wu%27s_method_of_characteristic_set). It says: “Wenjun Wu's method is an algorithm for solving multivariate polynomial equations introduced in the late 1970s by the Chinese mathematician Wen-Tsun Wu. This method is based on the mathematical concept of characteristic set introduced in the late 1940s by J.F. Ritt. Wu's method is powerful for mechanical theorem proving in elementary geometry, and provides a complete decision process for certain classes of problem.”

**Sources:**

- Wu, Basic Principles of Mechanical Theorem Proving in Elementary Geometries (1984)

### Frobenius splitting kills higher cohomology of ample line bundles

**Remember:** Splitting 𝒪<sub>X</sub> → F\_\*𝒪<sub>X</sub> lets iterates of Frobenius inject Hⁱ(L) into Hⁱ(L<sup>p<sup>e</sup></sup>), which Serre vanishing kills.

*True by definition.* Rank \#8367. MSC 13A35 (Characteristic p methods (Frobenius endomorphism) and reduction to characteristic p; tight closure), 14F17. arXiv math.AC, math.AG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Over a field of prime characteristic p, a ring R (or variety X) is Frobenius split if the Frobenius map R → F\_\*R (or 𝒪<sub>X</sub> → F\_\*𝒪<sub>X</sub>) admits an R-linear (or 𝒪<sub>X</sub>-linear) left inverse.

**Problem.** On every Frobenius-split projective variety X, the higher cohomology groups Hⁱ(X, L) vanish for all i &gt; 0 and every ample line bundle L (Mehta–Ramanathan).

**How the definition helps.** Because the splitting gives a split injection Hⁱ(X, L) ↪︎ Hⁱ(X, L<sup>p<sup>e</sup></sup>) for every e ≥ 1, Serre vanishing for large powers L<sup>p<sup>e</sup></sup> forces Hⁱ(X, L) = 0 immediately (our own). The hard work is constructing an explicit Frobenius splitting—for instance via anticanonical sections on flag varieties and Schubert varieties (our own).

**Wikipedia:** [Frobenius splitting](https://en.wikipedia.org/wiki/Frobenius_splitting). It says: “A fundamental property of Frobenius-split projective schemes X is that the higher cohomology Hi(X,L) (i&gt;0) of ample line bundles L vanishes.”

**Sources:**

- M. Brion &amp; S. Kumar, Frobenius Splitting Methods in Geometry and Representation Theory (2005)

### Tight closure uniformly proves Briançon–Skoda and direct-summand theorems

**Remember:** Testing z ∈ I\* via c·z<sup>pᵉ</sup> ∈ I<sup>\[pᵉ\]</sup> for all large e makes regular rings tightly closed and unifies char-p proofs.

*Makes the theorem clean to state or prove.* Rank \#12996. MSC 13A35 (Characteristic p methods (Frobenius endomorphism) and reduction to characteristic p; tight closure). arXiv math.AC. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a Noetherian ring R of prime characteristic p, an element z lies in the tight closure I\* of an ideal I if some c outside all minimal primes satisfies c·z<sup>pᵉ</sup> ∈ I<sup>\[pᵉ\]</sup> (the ideal of pᵉ-th powers of elements of I) for all sufficiently large e.

**Problem.** In any regular ring of characteristic p, every ideal is tightly closed (I\* = I), yielding short uniform proofs of the Briançon–Skoda theorem, the Hochster–Roberts invariant theorem, and the direct-summand theorem.

**How the definition helps.** Because Frobenius is flat on regular rings (Kunz's theorem), colon ideals commute with Frobenius powers, forcing c into every colon ideal and ruling out strict tight-closure containment (our own). In contrast, integral closure and colon obstructions land inside I\*, so I\* = I collapses deep homological theorems into Frobenius power checks (our own).

**Wikipedia:** [Tight closure](https://en.wikipedia.org/wiki/Tight_closure). It says: “z ∈ I\* if and only if there exists a c ∈ R, where c is not contained in any minimal prime ideal of R, such that c z<sup>pᵉ</sup> ∈ I<sup>\[pᵉ\]</sup> for all e ≫ 0.”

**Sources:**

- M. Hochster and C. Huneke, Tight closure, invariant theory, and the Briançon–Skoda theorem (1990)
- C. Huneke, Tight Closure and Its Applications (1996)

### Height-one local intersections preserve reflexive modules

**Remember:** Over a normal Noetherian domain, M is reflexive iff M = ⋂ M<sub>p</sub> (ht p = 1), so intersections stay reflexive.

*True by definition. Confidence: medium.* Rank \#12731. MSC 13C13 (Other special types of modules and ideals in commutative rings). arXiv math.AC. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Let R be a Noetherian normal domain, that is, integrally closed, with fraction field K, and let M be a finite torsion-free R-module. The module M is reflexive if, inside M ⊗ K, it equals the intersection of its localizations at the height-one primes, the minimal nonzero primes.

**Problem.** Let two finite reflexive modules span the same vector space over the fraction field of a Noetherian normal domain. Their intersection in that space is reflexive.

**How the definition helps.** Localization preserves finite intersections, so the intersection of two modules that pass the test also equals the intersection of its height-one localizations (our own). It is finitely generated because R is Noetherian, and torsion-free as a submodule of a vector space (our own). The cited criterion identifies this test with the usual double dual definition (our own).

**Paper or page:** [More Algebra, Lemma 15.23.18.](https://stacks.math.columbia.edu/tag/0AVB). It says: “$M$ is torsion free and $M = \\bigcap\_{\\text{height}(\\mathfrak p) = 1} M<sub>\\mathfrak p</sub>$ where the intersection happens in $M<sub>K</sub> = M \\otimes<sub>R</sub> K$.”

**Sources:** none listed.

### Big Cohen–Macaulay algebras settle the direct summand conjecture

**Remember:** Dropping finite generation yields big Cohen–Macaulay algebras with regular parameter sequences, proving splits.

*Makes the theorem clean to state or prove.* Rank \#11951. MSC 13D22 (Homological conjectures (intersection theorems) in commutative ring theory), 13C14. arXiv math.AC. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A balanced big Cohen–Macaulay module W over a Noetherian local ring (R, 𝔪) is a (not necessarily finitely generated) R-module with 𝔪W ≠ W on which every system of parameters of R forms a regular sequence.

**Problem.** Every finite ring extension R ⊆ S of a regular ring R splits as an R-module (Direct Summand Theorem, proved in mixed characteristic by Yves André), following directly from the existence of big Cohen–Macaulay algebras.

**How the definition helps.** Relaxing finite generation bypasses the nonexistence of small Cohen–Macaulay modules while still giving a regular sequence on W that detects nonvanishing in top local cohomology and forces R → S to split (our own). Constructing big Cohen–Macaulay algebras in mixed characteristic required André's perfectoid-space Abhyankar lemma (our own).

**Wikipedia:** [Homological conjectures in commutative algebra](https://en.wikipedia.org/wiki/Homological_conjectures_in_commutative_algebra). It says: “The Direct Summand Conjecture. If R⊆S is a module-finite ring extension with R regular (here, R need not be local but the problem reduces at once to the local case), then R is a direct summand of S as an R-module. The conjecture was proven by Yves André using a theory of perfectoid spaces.”

**Sources:**

- Y. André, La conjecture du facteur direct, Publ. Math. IHÉS 127 (2018)

### Grothendieck's dualizing complex excludes non-catenary Noetherian rings

**Remember:** A bounded finite-injective complex with RHom(D, D) ≅ A forces A to be catenary and drives local duality.

*Rules out counterexamples.* Rank \#11012. MSC 13D09 (Derived categories and commutative rings), 13D07, 13E05. arXiv math.AC, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A dualizing complex D over a Noetherian ring A is a bounded complex with finitely generated cohomology and finite injective dimension. Also, the natural map A → RHom<sub>A</sub>(D,D) must be an isomorphism in the derived category.

**Problem.** Every Noetherian ring with a dualizing complex is universally catenary and has finite Krull dimension. Universally catenary means that in every finite type algebra, all saturated chains of primes between two fixed primes have the same length.

**How the definition helps.** A dualizing complex gives a dimension function on Spec A that changes by exactly one at every immediate specialization and is bounded by the degrees of D (our own). So all chains of primes are bounded and saturated chains between fixed primes have equal length (our own). Finite type algebras inherit dualizing complexes, which gives universal catenarity and rules out Nagata's examples (our own).

**Paper or page:** [Dualizing, Lemma 47.17.4.](https://stacks.math.columbia.edu/tag/0A80), [Dualizing, Lemma 47.17.3.](https://stacks.math.columbia.edu/tag/0A7Z). It says: “Let A be a Noetherian ring which has a dualizing complex. Then A is universally catenary of finite dimension.”

**Sources:**

- [R. Hartshorne, Residues and Duality, Lecture Notes in Mathematics 20, Springer, 1966](https://doi.org/10.1007/BFb0080482)

### The new intersection theorem bounds Krull dimension by free complex length

**Remember:** A finite free complex 0 → G<sub>n</sub> → ⋯ → G<sub>0</sub> → 0 with nonzero finite-length homology forces dim(R) ≤ n.

*Makes the theorem clean to state or prove.* Rank \#13234. MSC 13D22 (Homological conjectures (intersection theorems) in commutative ring theory), 13D02. arXiv math.AC. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Over a Noetherian local ring (R, 𝔪), a finite free complex 0 → G<sub>n</sub> → ⋯ → G<sub>0</sub> → 0 has finite-length homology if every H<sub>i</sub>(G<sub>•</sub>) is annihilated by a power of 𝔪 (and not all H<sub>i</sub> vanish).

**Problem.** If a Noetherian local ring R admits a bounded complex 0 → G<sub>n</sub> → ⋯ → G<sub>0</sub> → 0 of finite free modules with nonzero finite-length homology, then dim(R) ≤ n (Peskine–Szpiro–Roberts New Intersection Theorem).

**How the definition helps.** Restating intersection bounds purely in terms of a single finite free complex unifies the zero-divisor theorem, Bass's question, and the classical intersection theorem as immediate corollaries (our own). Proving dim(R) ≤ n in mixed characteristic required Paul Roberts's local Chern character intersection theory (our own).

**Wikipedia:** [Homological conjectures in commutative algebra](https://en.wikipedia.org/wiki/Homological_conjectures_in_commutative_algebra). It says: “The New Intersection Theorem. Let 0→Gn→⋯→G0→0 denote a finite complex of free R-modules such that ⨁iHi(G∙) has finite length but is not 0. Then the (Krull dimension) dim⁡R≤n.”

**Sources:**

- P. C. Roberts, Le théorème d'intersection, C. R. Acad. Sci. Paris 304 (1987)

### Schlessinger's conditions make deformation functors pro-representable

**Remember:** Four gluing axioms on fiber products of Artinian local rings give a formal deformation functor a miniversal hull.

*True by definition.* Rank \#11288. MSC 13D10 (Deformations and infinitesimal methods in commutative ring theory), 14D15. arXiv math.AC, math.AG. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A functor of Artin rings F: Art<sub>k</sub> → Set sends local Artinian k-algebras with residue field k to sets of infinitesimal deformations; Schlessinger's axioms (H1)–(H4) require F to commute (weakly or strictly) with small extensions and have finite-dimensional tangent space F(k\[ε\]/(ε²)).

**Problem.** A functor of Artin rings F has a versal formal hull if and only if it satisfies (H1)–(H3), and is pro-representable by a complete Noetherian local ring if and only if it also satisfies (H4) (Schlessinger's theorem).

**How the definition helps.** Testing compatibility only on square-zero small extensions lets one build a formal power series quotient step-by-step from the tangent space F(k\[ε\]/(ε²)) (our own). Verifying (H1)–(H4) for concrete algebras or schemes shifts the work to cohomology groups like T¹ = Ext¹(Ω<sub>A/k</sub>, A) and obstruction spaces T² (our own).

**Wikipedia:** [Schlessinger's theorem](https://en.wikipedia.org/wiki/Schlessinger%27s_theorem). It says: “Schlessinger's theorem is a theorem in deformation theory introduced by Schlessinger (1968) that gives conditions for a functor of artinian local rings to be pro-representable, refining an earlier theorem of Grothendieck.”

**Sources:**

- M. Schlessinger, Functors of Artin rings, Trans. AMS 130 (1968)

### K-flat replacements make derived tensor products strictly associative

**Remember:** Resolving by complexes whose tensor preserves acyclicity makes L⊗ well-defined and associative on D(R).

*True by definition.* Rank \#11715. MSC 13D09 (Derived categories and commutative rings), 18G80. arXiv math.KT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A complex K over a commutative ring is K-flat if tensoring with K keeps every acyclic complex acyclic. The derived tensor product replaces both inputs by quasi-isomorphic K-flat complexes and tensors the replacements.

**Problem.** The derived tensor product of complexes over a commutative ring is associative up to natural isomorphism.

**How the definition helps.** Tensor products of K-flat complexes are K-flat, so both groupings are ordinary tensor products of the same three replacements, which are associative (our own). The work goes into showing that K-flat replacements exist and are unique up to quasi-isomorphism (our own).

**Paper or page:** [Stacks Project, More Algebra, Lemma 15.127.1](https://stacks.math.columbia.edu/tag/0FNQ). It says: “with tensor product given by derived tensor product and associativity and commutativity constraints”

**Sources:**

- [Nicolas Spaltenstein, Resolutions of unbounded complexes (1988)](https://www.numdam.org/item/CM_1988__65_2_121_0/)

### Hilbert–Kunz multiplicity detects regularity in prime characteristic

**Remember:** Limiting ℓ(R/𝔪<sup>\[q\]</sup>)/q<sup>d</sup> along q = p<sup>e</sup> gives e<sub>HK</sub>(R) ≥ 1, equaling 1 iff unmixed R is regular.

*Makes the theorem clean to state or prove.* Rank \#13070. MSC 13D40 (Hilbert-Samuel and Hilbert-Kunz functions; Poincaré series), 13A35. arXiv math.AC. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a d-dimensional Noetherian local ring (R, 𝔪) of prime characteristic p, the Hilbert–Kunz function is f(q) = ℓ(R/𝔪<sup>\[q\]</sup>) where q = p<sup>e</sup> and 𝔪<sup>\[q\]</sup> is generated by q-th powers of elements of 𝔪; its limit e<sub>HK</sub>(R) = lim f(q)/q<sup>d</sup> is the Hilbert–Kunz multiplicity.

**Problem.** The limit e<sub>HK</sub>(R) always exists (Monsky), satisfies e<sub>HK</sub>(R) ≥ 1, and for an unmixed local ring R equals 1 if and only if R is regular (Kunz; Watanabe–Yoshida).

**How the definition helps.** Replacing ordinary ideal powers 𝔪<sup>q</sup> by Frobenius bracket powers 𝔪<sup>\[q\]</sup> directly measures the rank and flatness of the Frobenius map—which is flat iff R is regular (Kunz's theorem)—forcing ℓ(R/𝔪<sup>\[q\]</sup>) = q<sup>d</sup> exactly in the regular case (our own). Proving the limit exists in general and computing it for singular rings is deep and can even produce irrational values (our own).

**Wikipedia:** [Hilbert–Kunz function](https://en.wikipedia.org/wiki/Hilbert%E2%80%93Kunz_function). It says: “Monsky showed that f(q)/(q<sup>d</sup>) is c+O(1/q) for some real constant c. This constant, the "Hilbert-Kunz multiplicity", is greater than or equal to 1. Watanabe and Yoshida strengthened some of Kunz's results, showing that in the unmixed case, the ring is regular precisely when c=1.”

**Sources:**

- E. Kunz, Characterizations of regular local rings of characteristic p, Amer. J. Math. 91 (1969)

### Gorenstein dimension generalizes Auslander–Buchsbaum to Gorenstein rings

**Remember:** Resolving by totally reflexive modules gives G-dim(M) + depth(M) = depth(R) and detects Gorenstein rings.

*Makes the theorem clean to state or prove.* Rank \#13000. MSC 13D05 (Homological dimension and commutative rings), 13H10. arXiv math.AC. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** Over a Noetherian local ring R, write G\* = Hom(G,R). A finite module G is totally reflexive if G → G\*\* is an isomorphism and Extⁱ(G,R) = Extⁱ(G\*,R) = 0 for all i &gt; 0. The Gorenstein dimension of M is the shortest length of a resolution of M by such modules, or ∞.

**Problem.** For a nonzero finite module M of finite Gorenstein dimension, its Gorenstein dimension plus depth M equals depth R. The ring R is Gorenstein, meaning it has finite injective dimension over itself, exactly when every finite R-module has finite Gorenstein dimension.

**How the definition helps.** A nonzero totally reflexive module has depth equal to depth R, which is the dimension-zero case of the formula (our own). The formula then follows along a resolution as in Auslander–Buchsbaum, and the Auslander–Bridger characterization gives the Gorenstein criterion (our own).

**Paper or page:** [On a relative dependency formula](https://arxiv.org/abs/2410.13239v1). It says: “If G-dim<sub>R</sub>(M) &lt; ∞, then G-dim<sub>R</sub>(M) + depth(M) = depth(R). This equality is known as Auslander-Bridger formula.”

**Sources:**

- [M. Auslander and M. Bridger, Stable module theory, Memoirs of the American Mathematical Society 94 (1969).](https://doi.org/10.1090/memo/0094)

### Matrix factorizations make hypersurface resolutions 2-periodic

**Remember:** Pairs of square matrices with φψ = ψφ = f·I classify maximal Cohen–Macaulay modules and 2-periodic resolutions.

*Makes the theorem clean to state or prove.* Rank \#13108. MSC 13D02 (Syzygies, resolutions, complexes and commutative rings), 13C14. arXiv math.AC. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let A be a regular local ring with maximal ideal 𝔪, and let f be a nonzero element of 𝔪. A matrix factorization of f is a pair of square matrices φ, ψ over A with φψ = ψφ = fI, called reduced if all entries lie in 𝔪. A finite A/(f)-module is maximal Cohen–Macaulay if its depth equals the dimension of A/(f).

**Problem.** Taking the cokernel of φ identifies equivalence classes of reduced matrix factorizations of f with isomorphism classes of maximal Cohen–Macaulay A/(f)-modules without nonzero free summands. Every finite A/(f)-module has an eventually two-periodic minimal free resolution.

**How the definition helps.** Since φψ = ψφ = fI, the alternating sequence of φ and ψ is a complex modulo f, and it is exact (our own). So the cokernel of φ has this periodic resolution, which is Eisenbud's theorem. Conversely, Auslander–Buchsbaum gives a maximal Cohen–Macaulay module a square A-free presentation φ, and since f kills its cokernel, φ has a complementary factor ψ (our own). High syzygies of any finite module are maximal Cohen–Macaulay, so every minimal resolution becomes periodic (our own).

**Paper or page:** [ADE Classification of Hypersurface Singularities over Local Rings](https://arxiv.org/abs/2509.15396v1). It says: “Let (A,m) be a be a regular local ring and let r ∈ A be a non unit. Then there there exists a bijection between 𝓜𝓒𝓜(A/⟨r⟩) and equivalence classes of reduced matrix factorizations of r.”

**Sources:**

- [D. Eisenbud, Homological algebra on a complete intersection, with an application to group representations, Transactions of the American Mathematical Society 260 (1980), 35–64.](https://doi.org/10.1090/s0002-9947-1980-0570778-7)

### L-complete modules form the abelian category that I-adic completion misses

**Remember:** Requiring M ≅ L₀(M) for derived I-adic completion closes complete modules under cokernels and extensions.

*Makes the theorem clean to state or prove.* Rank \#12852. MSC 13D07 (Homological functors on modules of commutative rings (Tor, Ext, etc.)), 13B35, 13J10. arXiv math.AC. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let I be a finitely generated ideal of a ring R, and L₀ the zeroth left derived functor of I-adic completion. To find L₀(M), complete a projective resolution of M termwise and take zeroth homology. A module M is L-complete when the natural map M → L₀(M) is an isomorphism.

**Problem.** Let I be weakly proregular, a technical condition that holds for every ideal of a Noetherian ring. Then the L-complete modules form the smallest full subcategory of R-modules that is closed under isomorphisms, kernels and cokernels and contains the I-adically complete modules.

**How the definition helps.** The condition M ≅ L₀(M) survives kernels and cokernels, while plain I-adic completeness can be lost under cokernels (our own). Salch's minimality theorem shows that the L-complete modules form the smallest such category containing the complete modules (our own).

**nLab:** [L-complete module](https://ncatlab.org/nlab/show/L-complete+module). It says: “The category of L-complete modules is the smallest abelian full subcategory of RMod which contains the I-adically complete modules.”

**Sources:**

- [J. P. C. Greenlees, J. P. May, Derived functors of I-adic completion and local homology, Journal of Algebra 149 (1992) 438–453](https://doi.org/10.1016/0021-8693(92)90026-I)
- [Andrew Salch, Approximation of subcategories by abelian subcategories, arXiv:1006.0048](https://arxiv.org/abs/1006.0048)

### Derived torsion and completion form an adjoint equivalence

**Remember:** Adjunction between derived a-torsion RΓ<sub>a</sub> and derived completion Λ<sub>a</sub> identifies torsion and complete complexes.

*True by definition.* Rank \#13245. MSC 13D45 (Local cohomology and commutative rings), 13D09, 13B35. arXiv math.AC. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** For a finitely generated ideal a of A, derived torsion RΓₐ is the right adjoint of the inclusion of complexes with a-power torsion cohomology. Derived completion Λ is the left adjoint of the inclusion of derived a-complete complexes K, those with RHom<sub>A</sub>(A\[1/f\],K) = 0 for every f ∈ a.

**Problem.** RΓₐ and Λ are inverse equivalences between the a-power torsion complexes and the derived a-complete complexes. This is Greenlees–May duality.

**How the definition helps.** An adjoint to a full inclusion fixes the objects already inside, so RΓₐ fixes torsion complexes and Λ fixes complete ones (our own). The quoted identities RΓₐ(ΛK) = RΓₐ(K) and Λ(RΓₐK) = ΛK then make both composites the identity (our own).

**Paper or page:** [Dualizing, Lemma 47.12.1.](https://stacks.math.columbia.edu/tag/0A6W), [Dualizing, Proposition 47.12.2.](https://stacks.math.columbia.edu/tag/0A6X). It says: “For an object K in D(A) we have RΓ<sub>Z</sub>(K<sup>∧</sup>) = RΓ<sub>Z</sub>(K) and (RΓ<sub>Z</sub>(K))<sup>∧</sup> = K<sup>∧</sup> in D(A).”

**Sources:**

- [J. P. C. Greenlees and J. P. May, Derived functors of I-adic completion and local homology, Journal of Algebra 149 (1992)](https://doi.org/10.1016/0021-8693(92)90026-I)
- [M. Porta, L. Shaul and A. Yekutieli, On the homology of completion and torsion, Algebras and Representation Theory 17 (2014)](https://doi.org/10.1007/s10468-012-9385-8)

### Animated rings endow derived tensor products with a graded-commutative ring structure

**Remember:** Resolving A by a simplicial polynomial R-algebra P makes P ⊗<sub>R</sub> B a simplicial ring, giving Tor a ring product.

*True by definition. Confidence: medium.* Rank \#12938. MSC 13D03 ((Co)homology of commutative rings and algebras (e.g., Hochschild, André-Quillen, cyclic, dihedral, etc.)), 13D07, 18G31. arXiv math.AC, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An animated commutative ring is a simplicial commutative ring considered up to weak equivalences (maps inducing isomorphisms on all homotopy groups πᵢ). Replacing A by a levelwise polynomial simplicial resolution P gives the derived tensor product P ⊗<sub>R</sub> B.

**Problem.** Because P ⊗R B is a simplicial commutative ring, its homotopy groups Tor\*<sup>R</sup>(A, B) = π\_\*(P ⊗<sub>R</sub> B) naturally form a graded-commutative ring.

**How the definition helps.** The derived tensor product is again a simplicial commutative ring, and its πᵢ are the Torᵢ(A, B), because every Pₙ is a free R-module (our own). The homotopy groups of every simplicial commutative ring form a graded-commutative ring, as the quoted page shows. So the product on Tor needs no construction from resolutions with a product (our own). In the example, multiplication by x resolves k, so Tor₀ = Tor₁ = k and Tor₂ = 0 (our own check). The work is Quillen's theorem that P exists and that the result does not depend on P (our own).

**Wikipedia:** [Simplicial commutative ring](https://en.wikipedia.org/wiki/Simplicial_commutative_ring). It says: “Then the ring structure of A gives π∗A = ⊕<sub>i ≥ 0</sub> πᵢA the structure of a graded-commutative graded ring as follows.”

**Sources:**

- [D. G. Quillen, Homotopical Algebra, Lecture Notes in Mathematics 43, Springer, 1967](https://doi.org/10.1007/BFb0097438)
- [K. Česnavičius and P. Scholze, Purity for flat cohomology, arXiv:1912.10932](https://arxiv.org/abs/1912.10932)

### Dynkin diagrams classify all cluster algebras of finite type

**Remember:** A cluster algebra has finitely many variables iff some seed has Dynkin type, matching positive roots.

*Makes the theorem clean to state or prove.* Rank \#9398. MSC 13F60 (Cluster algebras), 17B22. arXiv math.AC, math.CO, math.RT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A cluster algebra is of finite type if iterative seed mutation produces only finitely many distinct cluster variables (equivalently, finitely many seeds).

**Problem.** Cluster algebras of finite type are classified by finite-type Cartan–Killing Dynkin diagrams (A<sub>n</sub>, B<sub>n</sub>, C<sub>n</sub>, D<sub>n</sub>, E<sub>6</sub>, E<sub>7</sub>, E<sub>8</sub>, F<sub>4</sub>, G<sub>2</sub>), with non-initial cluster variables in bijection with the positive roots (Fomin–Zelevinsky).

**How the definition helps.** Encoding seed exchange matrices via skew-symmetrizable Cartan companions turns mutation finiteness into the 2-finite positivity criterion of Cartan matrices, matching denominator vectors of cluster variables directly to positive roots (our own). Verifying that every seed in a finite-type cluster algebra stays bounded uses generalized associahedra and root-system combinatorics (our own).

**Wikipedia:** [Cluster algebra](https://en.wikipedia.org/wiki/Cluster_algebra). It says: “They correspond to the 6 positive roots of the Dynkin diagram A3: more precisely the denominators are monomials in x1, x2, x3, corresponding to the expression of positive roots as the sum of simple roots. The 3+6 cluster variables generate a cluster algebra of finite type, associated with the Dynkin diagram A3.”

**Sources:**

- S. Fomin &amp; A. Zelevinsky, Cluster algebras II: Finite type classification, Invent. Math. 154 (2003)

### ACC on divisorial ideals splits Krull domains into finiteness plus closure

**Remember:** ACC on integral divisorial ideals defines Mori domains, which become Krull domains once completely integrally closed.

*True by definition.* Rank \#13526. MSC 13G05 (Integral domains), 13F05. arXiv math.AC. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A divisorial ideal (or v-ideal) of an integral domain R is an ideal equal to (I⁻¹)⁻¹. A Mori domain is an integral domain satisfying the ascending chain condition on integral divisorial ideals.

**Problem.** An integral domain is a Krull domain if and only if it is a Mori domain and completely integrally closed.

**How the definition helps.** Divisorial ideals are the reflexive fractional ideals that survive height-1 localization, so ACC on them supplies the exact finiteness needed to factor divisorial ideals without requiring Noetherianity (our own). Adding complete integral closure turns the monoid of divisorial ideals into a group, recovering Krull domains (our own).

**Wikipedia:** [Mori domain](https://en.wikipedia.org/wiki/Mori_domain). It says: “In algebra, a Mori domain, named after Yoshiro Mori by Querré (1971, 1976), is an integral domain satisfying the ascending chain condition on integral divisorial ideals. Noetherian domains and Krull domains both have this property. A commutative ring is a Krull domain if and only if it is a Mori domain and completely integrally closed.”

**Sources:**

- Barucci, Mori Domains (2000)

### Koszul Euler characteristics turn multiplicity into a Cohen–Macaulay test

**Remember:** Writing multiplicity as χ(x; R) = ∑ (−1)ⁱ ℓ(Hᵢ) makes e(x; R) ≤ ℓ(R/(x)) with equality iff R is Cohen–Macaulay.

*True by definition. Confidence: medium.* Rank \#12571. MSC 13H15 (Multiplicity theory and related topics), 13D02, 13H10. arXiv math.AC. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a system of parameters x of a Noetherian local ring R, the Koszul Euler characteristic is χ(x;R) = ∑ᵢ (−1)ⁱ length Hᵢ(x;R). Here Hᵢ(x;R) is the homology of the Koszul complex of x, and H₀(x;R) = R/(x).

**Problem.** For every system of parameters x, the multiplicity e(x;R) of the ideal (x) is at most length R/(x). Equality holds exactly when R is Cohen–Macaulay.

**How the definition helps.** By Serre's theorem, e(x;R) equals χ(x;R), whose degree-zero term is length R/(x) (our own). So the gap length R/(x) − e(x;R) is the alternating sum of the higher Koszul homology lengths, starting with + length H₁ (our own). Serre also showed that this sum is never negative and vanishes only when H₁ = 0 (our own). That holds exactly when x is a regular sequence, which means that R is Cohen–Macaulay.

**Paper or page:** [More Algebra, Lemma 15.126.7](https://stacks.math.columbia.edu/tag/0BWW), [Intersection, Lemma 43.16.2](https://stacks.math.columbia.edu/tag/0B03). It says: “If eI/d! is the leading coefficient of the numerical polynomial n ↦ lengthR(R/Iⁿ⁺¹), then eI ≤ lengthR(R/I).”

**Sources:**

- [J.-P. Serre, Algèbre locale, multiplicités, Lecture Notes in Mathematics 11, Springer, 1965 (third edition 1975).](https://doi.org/10.1007/978-3-540-37123-6)

### Weak parameter sequences keep length minus multiplicity constant in Buchsbaum rings

**Remember:** Replacing zero colon ideals with 𝔪-annihilated colons defines Buchsbaum local rings, keeping ℓ(R/q) − e(q) independent of q.

*True by definition.* Rank \#13397. MSC 13H10 (Special types (Cohen-Macaulay, Gorenstein, Buchsbaum, etc.)), 13H15. arXiv math.AC. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A sequence (a<sub>1</sub>, …, a<sub>r</sub>) in the maximal ideal 𝔪 of a Noetherian local ring R is a weak sequence if 𝔪 · ((a<sub>1</sub>, …, a<sub>i−1</sub>) : a<sub>i</sub>) ⊆ (a<sub>1</sub>, …, a<sub>i−1</sub>) for all i. The ring R is a Buchsbaum ring if every system of parameters is a weak sequence.

**Problem.** A Noetherian local ring R is Buchsbaum if and only if the difference ℓ(R/q) − e(q; R) between colength and multiplicity is independent of the choice of parameter ideal q.

**How the definition helps.** Relaxing exact regularity ((a<sub>1</sub>, …, a<sub>i−1</sub>) : a<sub>i</sub>) = (a<sub>1</sub>, …, a<sub>i−1</sub>) to annihilation by 𝔪 lets the defect live solely in finite-length lower local cohomology H\_𝔪ⁱ(R) killed by 𝔪 (our own). That forces the alternating sum of lower local cohomology lengths to match ℓ(R/q) − e(q; R) uniformly for every parameter ideal q (our own).

**Wikipedia:** [Buchsbaum ring](https://en.wikipedia.org/wiki/Buchsbaum_ring). It says: “In mathematics, Buchsbaum rings are Noetherian local rings such that every system of parameters is a weak sequence. A sequence (a1,⋯,ar) of the maximal ideal m is called a weak sequence if m⋅((a1,⋯,ai−1):ai)⊂(a1,⋯,ai−1) for all i. Every Cohen–Macaulay local ring is a Buchsbaum ring.”

**Sources:**

- Stückrad &amp; Vogel, Buchsbaum Rings and Applications (1986)

### Affinoid quotients of Tate algebras give rigid spaces Noetherian Banach rings

**Remember:** Quotients of Tate algebras give rigid analytic spaces Noetherian Banach rings obeying Noether normalization.

*True by definition.* Rank \#9442. MSC 13J07 (Analytical algebras and rings), 14G22. arXiv math.AG, math.AC. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** An affinoid algebra over a complete non-Archimedean field K is a topological K-algebra isomorphic to a quotient K⟨T<sub>1</sub>, …, T<sub>n</sub>⟩/I of a Tate algebra by an ideal I, endowed with the residue Banach norm. Rigid analytic spaces are glued from the maximal spectra of affinoid algebras.

**Problem.** Every affinoid algebra is Noetherian, every ideal is closed, every finite morphism is automatic via Noether normalization over a smaller Tate algebra, and Tate's acyclicity theorem makes coherent sheaves glue cleanly.

**How the definition helps.** Because every ideal of a Tate algebra is closed and finitely generated, passing to the quotient automatically keeps both Noetherianity and Banach completeness without topological pathologies (our own). The hard work is Tate's acyclicity theorem ensuring the structure presheaf is a sheaf on admissible coverings (our own).

**Wikipedia:** [Rigid analytic space](https://en.wikipedia.org/wiki/Rigid_analytic_space). It says: “In mathematics, a rigid analytic space is an analogue of a complex analytic space over a nonarchimedean field. Such spaces were introduced by John Tate in 1962, as an outgrowth of his work on uniformizing p-adic elliptic curves with bad reduction using the multiplicative group. In contrast to the classical theory of p-adic analytic manifolds, rigid analytic spaces admit meaningful notions of analytic continuation and connectedness.”

**Sources:**

- Bosch, Güntzer &amp; Remmert, Non-Archimedean Analysis (1984)

### Closing under semialgebraic functions defines real closed rings

**Remember:** Closing a subring of real closed field products under semialgebraic maps defines real closed rings as real-spectrum stalks.

*True by definition.* Rank \#13250. MSC 13J30 (Real algebra), 14P10. arXiv math.AC, math.AG. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A real closed ring is a commutative ring A isomorphic to a subring of a direct product of real closed fields that is closed under all continuous semialgebraic functions defined over ℤ.

**Problem.** Every ring of continuous semialgebraic functions on a semialgebraic set is a real closed ring, and the stalks of the structure sheaf on the real spectrum of any ring are local real closed rings.

**How the definition helps.** Building closure under continuous semialgebraic operations directly into the ring axioms guarantees intermediate values, radical extraction, and piecewise gluing inside the ring itself (our own). That makes real closed rings the exact real-algebraic counterpart of strictly Henselian local rings (our own).

**Wikipedia:** [Real closed ring](https://en.wikipedia.org/wiki/Real_closed_ring). It says: “In mathematics, a real closed ring (RCR) is a commutative ring A that is a subring of a product of real closed fields, which is closed under continuous semi-algebraic functions defined over the integers.”

**Sources:**

- Schwartz &amp; Madden, Semi-algebraic Function Rings and Reflectors of Partially Ordered Rings (1999)

### Ultraproduct transfer equates ℚ<sub>p</sub> and 𝔽<sub>p</sub>((t)) for large p

**Remember:** Equicharacteristic-0 Henselian axioms equate ultraproducts of ℚ<sub>p</sub> and 𝔽<sub>p</sub>((t)), transferring Artin's conjecture to large p.

*Makes the theorem clean to state or prove.* Rank \#8878. MSC 13L05 (Applications of logic to commutative algebra), 11S99, 12J10. arXiv math.LO, math.NT. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A Henselian valued field of equicharacteristic 0 is a valued field whose valuation ring is Henselian and whose residue field has characteristic 0. By the Ax–Kochen–Ershov principle, its first-order theory is completely determined by its residue field and value group.

**Problem.** Ax–Kochen theorem: for each degree d, for all sufficiently large primes p, every homogeneous polynomial of degree d over ℚ<sub>p</sub> in more than d² variables has a nontrivial zero.

**How the definition helps.** Any nonprincipal ultraproduct of ℚ<sub>p</sub> and the corresponding ultraproduct of 𝔽<sub>p</sub>((t)) are both Henselian valued fields of residue characteristic 0 with the same residue field and value group, hence elementarily equivalent (our own). Since Lang's theorem already gives nontrivial zeros over 𝔽<sub>p</sub>((t)) for all p, Łoś's theorem transfers the sentence to ℚ<sub>p</sub> for all but finitely many p (our own).

**Wikipedia:** [Ax–Kochen theorem](https://en.wikipedia.org/wiki/Ax%E2%80%93Kochen_theorem). It says: “The Ax–Kochen theorem, named for James Ax and Simon B. Kochen, states that for each positive integer d there is a finite set Yd of prime numbers, such that if p is any prime not in Yd then every homogeneous polynomial of degree d over the p-adic numbers in at least d2 + 1 variables has a nontrivial zero.”

**Sources:**

- Ax &amp; Kochen, Diophantine problems over local fields I (1965)

### The Bézout Noetherian definition makes ℤ constructively a PID

**Remember:** Defining PIDs as Bézout domains with stabilizing chains of finite ideals proves ℤ is a PID without excluded middle.

*Makes the theorem clean to state or prove.* Rank \#1920. MSC 13L05 (Applications of logic to commutative algebra), 13F10, 03F65. arXiv math.AC, math.LO. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** In constructive mathematics, Lombardi and Quitté call a domain a principal ideal domain when it is Bézout and Noetherian. Bézout means that every finite list of elements generates a principal ideal. Noetherian means that every ascending sequence of finitely generated ideals has two consecutive equal terms.

**Problem.** In constructive mathematics, ℤ is Noetherian and Bézout, so it is a principal ideal domain in this sense. The classical statement that every ideal of ℤ is principal is equivalent to excluded middle.

**How the definition helps.** The Euclidean algorithm gives Bézout generators, and each strict enlargement after the first nonzero ideal decreases a positive generator, so ℤ is constructively Noetherian (our own). A generator of {n ∈ ℤ \| n = 0 or P} would decide P by testing whether it is zero (our own). Conversely, excluded middle restores the classical least-positive-element argument (our own).

**nLab:** [noetherian ring](https://ncatlab.org/nlab/show/noetherian+ring), [principal ideal domain](https://ncatlab.org/nlab/show/principal+ideal+domain). It says: “the ring of integers is both Noetherian and Bézout, but it is a principal ideal domain if and only if excluded middle holds.”

**Sources:**

- [H. Lombardi, C. Quitté, Commutative Algebra: Constructive Methods (Finite projective modules), Springer 2015](https://doi.org/10.1007/978-94-017-9944-7)
