### Counting roots with multiplicity gives every degree-n polynomial n roots

**Remember:** Counting a root a by the largest k with (x − a)<sup>k</sup> dividing p makes every degree-n complex polynomial have n roots.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#1435. MSC 12D10 (Polynomials in real and complex fields: location of zeros (algebraic theorems)), 30C15. arXiv math.AC, math.CV. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The multiplicity of a root a of a nonzero polynomial p is the number of times the factor x − a appears in p. It is the largest k ≥ 1 such that (x − a)ᵏ divides p.

**Problem.** Over the complex numbers, every polynomial of degree n ≥ 1 has exactly n roots, counted with multiplicity.

**How the definition helps.** By the fundamental theorem of algebra, a complex polynomial of degree n splits into n linear factors (our own argument). Counting each root once per factor makes the total n. For example, (x + 4)(x − 1)² has the root −4 once and the root 1 twice.

**Wikipedia:** [Multiplicity (mathematics)](https://en.wikipedia.org/wiki/Multiplicity_%28mathematics%29). It says: “The notion of multiplicity is important to be able to count correctly without specifying exceptions (for example, double roots counted twice).”

**Sources:** none listed.

### Deleting zero coefficients makes Descartes's rule of signs bound positive roots

**Remember:** Count sign changes after deleting zero coefficients; multiplying by x − a adds one, bounding positive roots.

*Rules out counterexamples.* Rank \#4214. MSC 12D10 (Polynomials in real and complex fields: location of zeros (algebraic theorems)), 01A45. arXiv math.HO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The sign count of a real polynomial is the number of sign changes in its list of coefficients in descending degree, after all zero coefficients are deleted.

**Problem.** For a real polynomial with a nonzero constant term, the number of positive roots, counted with multiplicity, equals the sign count minus a nonnegative even integer.

**How the definition helps.** Multiplying by x − a with a &gt; 0 adds at least one sign change, so induction bounds the positive roots by the sign count (our own argument). The signs of the first and last nonzero coefficients fix the parity of both numbers (our own argument). Deleting zeros matters: x² − 1 has a positive root, and its zero middle coefficient must not hide the sign change (our own example).

**Wikipedia:** [Descartes's rule of signs](https://en.wikipedia.org/wiki/Descartes%27s_rule_of_signs). It says: “the number of sign changes in the sequence of the polynomial's coefficients (omitting zero coefficients)”

**Paper or page:** [Gauss's proof of Descartes's rule of signs](https://arxiv.org/abs/2205.04249v2). It says: “Let f(x) be a polynomial with f(0) ≠ 0. There exists a nonnegative even integer ν such that”

**Sources:**

- [Melvyn B. Nathanson, Gauss's proof of Descartes's rule of signs](https://arxiv.org/abs/2205.04249v2)

### Centering the roots removes the second term of a polynomial

**Remember:** Shifting x by the mean of a polynomial's roots makes the new roots sum to zero and kills the degree-(n−1) term.

*True by definition.* Rank \#13036. MSC 12D05 (Polynomials in real and complex fields: factorization). arXiv math.AC. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** To center a polynomial f, shift its variable by the mean m of its roots, counted with repetition. The centered polynomial f(y+m) has roots equal to the old roots minus m, so they add to zero.

**Problem.** Centering gives the unique shift of a nonconstant complex polynomial that makes the coefficient just below its leading term zero.

**How the definition helps.** By Viète’s formula the coefficient below the leading term is minus the leading coefficient times the root sum, so it vanishes exactly when the roots add to zero (our own proof). Shifting by c moves the root mean from m to m − c, so only c = m works. Viète also gives m from the coefficients without finding the roots.

**Paper or page:** [Tschirnhaus Transformation yields Depressed Polynomial](https://proofwiki.org/wiki/Tschirnhaus_Transformation_yields_Depressed_Polynomial). It says: “converts f into a depressed polynomial”

**Sources:** none listed.

### Over an algebraically closed field every linear map has an eigenvector

**Remember:** A field is algebraically closed when every nonconstant polynomial has a root, giving every matrix an eigenvalue.

*True by definition.* Rank \#221. MSC 12E05 (Polynomials in general fields (irreducibility, etc.)), 15A18. arXiv math.AC. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A field F is algebraically closed when every non-constant polynomial with coefficients in F has a root in F.

**Problem.** Over an algebraically closed field F, every linear map from Fⁿ to itself has an eigenvector whenever n ≥ 1.

**How the definition helps.** A linear map has an eigenvector exactly when its characteristic polynomial, of degree n ≥ 1, has a root in F, so the theorem is immediate. The article shows the converse, so the eigenvector property is an equivalent definition of algebraic closure. Over ℝ it fails: the rotation of ℝ² by 90° has no eigenvector (our own example).

**Wikipedia:** [Algebraically closed field](https://en.wikipedia.org/wiki/Algebraically_closed_field). It says: “The field F is algebraically closed if and only if, for each natural number n, every linear map from Fⁿ into itself has some eigenvector.”

**Sources:** none listed.

### Elementary symmetric polynomials generate every symmetric polynomial uniquely

**Remember:** Summing all d-fold products of distinct variables builds e<sub>1</sub>, …, e<sub>n</sub> that generate every symmetric polynomial.

*True by definition.* Rank \#651. MSC 12E05 (Polynomials in general fields (irreducibility, etc.)), 12E10. arXiv math.AC. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For variables x<sub>1</sub>, …, x<sub>n</sub> and 1 ≤ d ≤ n, the dth elementary symmetric polynomial e<sub>d</sub> is the sum of all products of d distinct variables. A polynomial is symmetric if permuting the variables leaves it unchanged.

**Problem.** Every symmetric polynomial over a commutative ring is uniquely expressible as a polynomial in e<sub>1</sub>, …, e<sub>n</sub>. In particular, every symmetric polynomial in the roots of a monic polynomial is a polynomial in its coefficients.

**How the definition helps.** The elementary symmetric polynomials match the coefficients of ∏ (x − x<sub>i</sub>) up to sign, and their monomial products hit every leading symmetric monomial uniquely under lexicographic order (our own). Subtracting matching monomials in e<sub>1</sub>, …, e<sub>n</sub> strictly drops the leading term, proving existence and uniqueness by induction (our own).

**Wikipedia:** [Elementary symmetric polynomial](https://en.wikipedia.org/wiki/Elementary_symmetric_polynomial). It says: “the elementary symmetric polynomials are one type of basic building block for symmetric polynomials, in the sense that any symmetric polynomial can be expressed as a polynomial in elementary symmetric polynomials.”

**Sources:**

- I. G. Macdonald, Symmetric Functions and Hall Polynomials (2nd ed., 1995)
- S. Lang, Algebra (3rd ed., 2002)

### Formal differentiation detects repeated roots without limits

**Remember:** Defining (∑ a<sub>k</sub> x<sup>k</sup>)′ = ∑ k a<sub>k</sub> x<sup>k−1</sup> algebraically lets f(a) = f′(a) = 0 detect repeated roots over any field.

*True by definition.* Rank \#1483. MSC 12E05 (Polynomials in general fields (irreducibility, etc.)). arXiv math.AC. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The formal derivative of ∑ aₖxᵏ is ∑ k·aₖxᵏ⁻¹, defined by this rule with no limits. A root a is repeated when (x − a)² divides the polynomial.

**Problem.** If a is a root of a nonzero polynomial f over a field, then a is a repeated root exactly when f′(a) = 0.

**How the definition helps.** Write f = (x − a)g by the factor theorem, so the product rule gives f′(a) = g(a) (our own). So f′(a) = 0 exactly when x − a divides g, that is, when (x − a)² divides f (our own). The only work is the formal product rule, which follows from the rule on powers (our own).

**Wikipedia:** [Formal derivative](https://en.wikipedia.org/wiki/Formal_derivative). It says: “Formal differentiation is used in algebra to test for multiple roots of a polynomial.”

**Paper or page:** [Double Root of Polynomial is Root of Derivative](https://proofwiki.org/wiki/Double_Root_of_Polynomial_is_Root_of_Derivative). It says: “Then a is a root of f′.”

**Sources:** none listed.

### Sending 1 to 1 makes every field homomorphism injective

**Remember:** A unital field homomorphism preserves sums, products, and 1, forcing its kernel to be zero and the map injective.

*Rules out counterexamples.* Rank \#6495. MSC 12E99 (General field theory), 13B10, 13A35. arXiv math.RA, math.AC. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A unital field homomorphism f from K to L is a map that respects sums and products and sends 1 to 1.

**Problem.** Every unital field homomorphism is injective. So a surjective one is an isomorphism, and the Frobenius map x ↦ xᵖ is injective in characteristic p.

**How the definition helps.** The kernel of f is an ideal of the field K, so it is {0} or K. Since f(1) = 1 ≠ 0, it is {0}, and f is injective. ProofWiki keeps the zero map as a second case, and in our own reading the condition 1 ↦ 1 removes it.

**Paper or page:** [Field Homomorphism is either Trivial or Injection](https://proofwiki.org/wiki/Field_Homomorphism_is_either_Trivial_or_Injection), [Surjective Field Homomorphism is Field Isomorphism](https://proofwiki.org/wiki/Surjective_Field_Homomorphism_is_Field_Isomorphism), [Frobenius Endomorphism on Field is Injective](https://proofwiki.org/wiki/Frobenius_Endomorphism_on_Field_is_Injective). It says: “Then φ is either an injection or the trivial homomorphism.”

**Sources:**

- [ProofWiki, Field Homomorphism is either Trivial or Injection](https://proofwiki.org/wiki/Field_Homomorphism_is_either_Trivial_or_Injection)
- [ProofWiki, Surjective Field Homomorphism is Field Isomorphism](https://proofwiki.org/wiki/Surjective_Field_Homomorphism_is_Field_Isomorphism)
- [ProofWiki, Frobenius Endomorphism on Field is Injective](https://proofwiki.org/wiki/Frobenius_Endomorphism_on_Field_is_Injective)

### Every field has a smallest prime subfield

**Remember:** Intersecting all subfields gives the prime subfield, always isomorphic to ℚ or 𝔽<sub>p</sub> depending on characteristic.

*True by definition.* Rank \#9360. MSC 12E99 (General field theory). arXiv math.AC. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** The prime subfield of a field is the intersection of all its subfields, that is, the set of elements that every subfield contains.

**Problem.** Every field has a unique smallest subfield.

**How the definition helps.** The intersection lies inside every subfield, so it is the smallest one as soon as it is a subfield. It is one, because every subfield contains 0 and 1 and is closed under addition, subtraction, multiplication and inverses of nonzero elements (our own proof).

**Paper or page:** [Intersection of All Division Subrings is Prime Subfield](https://proofwiki.org/wiki/Intersection_of_All_Division_Subrings_is_Prime_Subfield). It says: “Let P be the intersection of the set of all division subrings of K. Then P is the prime subfield of K.”

**Sources:** none listed.

### Polynomial remainders modulo x − a are evaluations

**Remember:** Working modulo x − a sets x equal to a, so dividing f(x) by x − a leaves the constant remainder f(a).

*True by definition.* Rank \#9426. MSC 12E05 (Polynomials in general fields (irreducibility, etc.)). arXiv math.AC. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two polynomials over a field F are congruent modulo x − a when x − a divides their difference. The remainder of f modulo x − a is the constant that is congruent to f.

**Problem.** The remainder of a polynomial f on division by x − a is f(a). In particular, x − a divides f exactly when f(a) = 0.

**How the definition helps.** The polynomial x is congruent to a, and congruence respects sums and products, so f(x) is congruent to the constant f(a) (our own proof). Polynomial division gives exactly one constant in each class, and it is the usual remainder (our own).

**Paper or page:** [Little Bézout Theorem](https://proofwiki.org/wiki/Little_Bézout_Theorem). It says: “Then the remainder of Pₙ(x) when divided by x − a is equal to Pₙ(a).”

**Sources:** none listed.

### Vector-space dimension makes tower degrees of field extensions multiply

**Remember:** Defining extension degree \[E : F\] as the F-vector-space dimension makes tower degrees multiply via product bases.

*True by definition.* Rank \#389. MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The degree \[E : F\] of a field extension is the dimension of E as a vector space over F, the size of a basis.

**Problem.** For finite field extensions L/E and E/F, the degree of L/F is the product of their degrees.

**How the definition helps.** If the aᵢ form a basis of L over E and the bⱼ a basis of E over F, the products aᵢbⱼ form a basis of L over F (our own). Expand an element in the aᵢ, then each coefficient in the bⱼ. Uniqueness at both steps gives independence.

**Paper or page:** [Lemma 9.7.7.](https://stacks.math.columbia.edu/tag/09G9). It says: “Suppose given a tower of fields F/E/k. Then \[F:k\] = \[F:E\]\[E:k\]”

**Sources:** none listed.

### As the terminal Archimedean ordered field, ℝ is unique by definition

**Remember:** An ordered field is Archimedean if ℕ is unbounded, and ℝ receives a unique order-preserving field map from each.

*True by definition. Confidence: medium.* Rank \#1112. MSC 12J15 (Ordered fields), 26A03. arXiv math.CA. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** An ordered field is Archimedean if no element is above all natural numbers. The real numbers are the terminal Archimedean ordered field: every Archimedean ordered field has exactly one order-preserving field homomorphism into them.

**Problem.** All constructions of the real numbers give the same field, up to a unique isomorphism.

**How the definition helps.** A terminal object is unique up to unique isomorphism by definition. Two terminal fields have unique maps each way, and each composite is the identity, the only endomorphism of a terminal field (our own). So each construction need only prove that its field is terminal.

**nLab:** [real number](https://ncatlab.org/nlab/show/real+number). It says: “We speak of the such field because it is unique up to unique isomorphism by definition of terminal object.”

**Sources:**

- [Fred Richman, Real numbers and other completions, Mathematical Logic Quarterly 54 (2008) 98–108](https://doi.org/10.1002/malq.200710024)

### Asking that −1 is not a sum of squares characterizes orderable fields

**Remember:** A field is formally real iff −1 is no sum of squares, which Artin–Schreier proves equivalent to admit an ordering.

*Makes the theorem clean to state or prove.* Rank \#1978. MSC 12D15 (Fields related with sums of squares (formally real fields, Pythagorean fields, etc.)), 12J15, 06F25. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A field is formally real if no finite sum of squares of its elements equals −1.

**Problem.** A field can be ordered exactly when −1 is not a sum of squares. Every formally real field also sits inside a real closed field, one with no larger formally real algebraic extension.

**How the definition helps.** Formal reality is the obvious necessary condition (our own), since sums of squares are nonnegative in any ordered field. The Artin–Schreier theorem shows that it is also sufficient, and it gives every formally real field a real closure (our own).

**Wikipedia:** [Formally real field](https://en.wikipedia.org/wiki/Formally_real_field). It says: “It is also easy to see that a field that admits an ordering must satisfy these three properties.”

**Sources:**

- [Emil Artin and Otto Schreier, Algebraische Konstruktion reeller Körper, Abhandlungen aus dem Mathematischen Seminar der Universität Hamburg 5 (1927)](https://doi.org/10.1007/bf02952512)

### The Hermite form counts distinct real roots by its signature

**Remember:** Summing g(r)² over all complex roots r of f turns conjugate pairs into cancelable squares, leaving real-root count.

*True by definition.* Rank \#10761. MSC 12D10 (Polynomials in real and complex fields: location of zeros (algebraic theorems)). arXiv math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let f be a real polynomial of degree n ≥ 1. Its Hermite form sends each real polynomial g of degree below n to the sum of g(r)² over the complex roots r of f. Roots are counted with multiplicity.

**Problem.** The signature of the Hermite form equals the number of distinct real roots of f. Signature counts positive squares minus negative squares in a diagonal expression for the form.

**How the definition helps.** Real interpolation lets g take arbitrary real values, and conjugate pairs of values, at the distinct roots, so the form splits into independent pieces (our own proof). A real root of multiplicity m with g(r) = u gives m·u², one positive square. A conjugate pair of multiplicity m with g(r) = u + iv gives 2m(u² − v²), one positive and one negative square. So the signature is the number of distinct real roots.

**Paper or page:** [Certified Hermite Matrices from Approximate Roots](https://arxiv.org/abs/2110.10313v1). It says: “σ(Hg(ℐ)) = \# {x ∈ Vℝ(ℐ) \| g(x) &gt; 0} − \# {x ∈ Vℝ(ℐ) \| g(x) &lt; 0}.”

**Sources:** none listed.

### Closure under sums of two squares makes Pythagorean closures canonical

**Remember:** A Pythagorean field makes every sum of two squares a square, collapsing every sum of squares to one square.

*True by definition.* Rank \#10825. MSC 12D15 (Fields related with sums of squares (formally real fields, Pythagorean fields, etc.)), 11E81. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A field F is Pythagorean if every sum of two squares a<sup>2</sup> + b<sup>2</sup> in F is itself a square in F, equivalently if F is closed under adjoining √(1 + λ<sup>2</sup>) for λ ∈ F.

**Problem.** In a Pythagorean field every finite sum of squares is a single square, and every field F has a unique minimal Pythagorean algebraic extension F<sub>py</sub> inside an algebraic closure.

**How the definition helps.** Induction on the number of summands immediately collapses a<sub>1</sub><sup>2</sup> + ⋯ + a<sub>m</sub><sup>2</sup> into one square once pairs collapse (our own). Because intersections of Pythagorean subfields stay closed under √(1 + λ<sup>2</sup>), intersecting all Pythagorean extensions inside a fixed algebraic closure gives a canonical smallest Pythagorean closure F<sub>py</sub> (our own). Over formally real fields, the deeper payoff is that F is Pythagorean precisely when its Witt ring of quadratic forms is torsion-free (our own).

**Wikipedia:** [Pythagorean field](https://en.wikipedia.org/wiki/Pythagorean_field). It says: “In algebra, a Pythagorean field is a field in which every sum of two squares is a square: equivalently it has a Pythagoras number equal to 1. A Pythagorean extension of a field F is an extension obtained by adjoining an element √(1+λ<sup>2</sup>) for some λ in F. So a Pythagorean field is one closed under taking Pythagorean extensions. For any field F there is a minimal Pythagorean field F<sub>py</sub> containing it, unique up to isomorphism, called its Pythagorean closure.”

**Sources:**

- Lam, Introduction to Quadratic Forms over Fields (2005)

### Palindromic symmetry halves the degree of an even-degree polynomial equation

**Remember:** A palindromic polynomial satisfies P(x) = x<sup>2m</sup>P(1/x), so P(x)/x<sup>m</sup> drops to degree m in y = x + 1/x.

*Makes the theorem clean to state or prove.* Rank \#12351. MSC 12D05 (Polynomials in real and complex fields: factorization). arXiv math.AC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A polynomial P of degree 2m is palindromic when its coefficient list reads the same in either order, that is, P(x) = x²ᵐP(1/x).

**Problem.** For a palindromic complex polynomial P of degree 2m, P(x)/xᵐ is a polynomial Q of degree m in y = x + 1/x. The roots of P are the solutions of x² − yx + 1 = 0 for the roots y of Q.

**How the definition helps.** Palindromic symmetry makes P(x)/xᵐ the middle coefficient plus terms cₖ(xᵏ + x⁻ᵏ) (our own). Each xᵏ + x⁻ᵏ is a polynomial of degree k in y, because it equals y times the previous sum minus the one before (our own proof). So P(x)/xᵐ is a polynomial of degree m in y. The constant coefficient equals the leading one, so it is nonzero and dividing by xᵐ loses no root.

**Wikipedia:** [Reciprocal polynomial](https://en.wikipedia.org/wiki/Reciprocal_polynomial). It says: “A self-reciprocal polynomial is also called palindromic because its coefficients, when the polynomial is written in the order of ascending or descending powers, form a palindrome.”

**Sources:** none listed.

### Cosine coordinates solve the cubic with three distinct real roots

**Remember:** Setting x = 2r cos θ turns the depressed cubic into cos 3θ = c via T<sub>3</sub>(z) = 4z³ − 3z, solving casus irreducibilis.

*True by definition.* Rank \#13269. MSC 12D05 (Polynomials in real and complex fields: factorization). arXiv math.AC. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The third Chebyshev polynomial T₃(z) = 4z³ − 3z is the cubic that triples an angle inside a cosine: T₃(cos θ) = cos 3θ for every real θ.

**Problem.** For t³ − 3a²t − 2b = 0 with a &gt; 0 and \|b\| &lt; a³, let θ = arccos(b/a³). The three roots are 2a cos(θ/3), 2a cos(θ/3 + 2π/3), and 2a cos(θ/3 + 4π/3).

**How the definition helps.** Substituting t = 2az turns the equation into 4z³ − 3z = b/a³, that is, T₃(z) = cos θ (our own proof). So z = cos φ with cos 3φ = cos θ, which gives φ = θ/3, θ/3 + 2π/3 and θ/3 + 4π/3. Since 0 &lt; θ &lt; π, these three cosines are distinct.

**Paper or page:** [Cardano's Formula/Trigonometric Form](https://proofwiki.org/wiki/Cardano's_Formula/Trigonometric_Form). It says: “Then the solutions of P can be expressed as: x₁ = 2√(−Q) cos(θ/3) − b/(3a)”

**Sources:** none listed.

### Frobenius fixed fields turn finite-field intersections into GCDs

**Remember:** Realizing 𝔽<sub>p<sup>n</sup></sub> as the fixed field of σ<sup>n</sup> for Frobenius σ(x) = x<sup>p</sup> makes 𝔽<sub>p<sup>m</sup></sub> ∩ 𝔽<sub>p<sup>n</sup></sub> = 𝔽\_{p<sup>gcd(m,n)</sup>}.

*True by definition.* Rank \#1268. MSC 12E20 (Finite fields (field-theoretic aspects)), 12F10. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Fix an algebraic closure K of 𝔽ₚ with Frobenius map σ(x) = xᵖ. The subfield of K of size pⁿ is the set of elements that σⁿ fixes.

**Problem.** The intersection of the finite subfields of degrees m and n has degree gcd(m, n) over the prime field.

**How the definition helps.** An element lies in both subfields when σᵐ and σⁿ fix it, that is, when the whole group they generate fixes it (our own). By Bézout's identity, that group is generated by σ to the power gcd(m, n) (our own). The work moves to proving that σ is bijective on K and that σⁿ has exactly pⁿ fixed points (our own).

**nLab:** [finite field](https://ncatlab.org/nlab/show/finite+field). It says: “may be defined to be the fixed field of the automorphism σⁿ: K → K.”

**Sources:** none listed.

### Frobenius fixed points build the unique finite field of every prime power

**Remember:** Define 𝔽<sub>q</sub> as the roots of x<sup>q</sup> − x in an algebraic closure of 𝔽<sub>p</sub>; fixed points of x ↦ x<sup>q</sup> make 𝔽<sub>q</sub> unique.

*True by definition.* Rank \#2029. MSC 12E20 (Finite fields (field-theoretic aspects)). arXiv math.AC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Fix a prime p and put q = pⁿ. Define 𝔽q as the set of roots of xᑫ − x in an algebraic closure of 𝔽ₚ, the elements that the map x ↦ xᑫ fixes.

**Problem.** For every prime p and positive integer n, a field of size pⁿ exists and is unique up to isomorphism.

**How the definition helps.** Raising to the power q preserves sums and products, so its fixed elements form a field (our own). The polynomial xᑫ − x has derivative −1, so it has exactly q distinct roots. In any field of size q every element satisfies xᑫ = x, by Lagrange's theorem. So that field is a splitting field of xᑫ − x over 𝔽ₚ, which is unique up to isomorphism.

**Paper or page:** [Theorem 4.2. (Complete classification of finite fields)](https://venhance.github.io/napkin/Napkin.pdf). It says: “A field $F$ is a finite field with $p<sup>n$</sup> elements if and only if it is a splitting field of $x<sup>p<sup>n</sup></sup>-x$ over $\\FF<sub>p</sub>$.”

**Sources:** none listed.

### Defining the discriminant by root differences exposes repeated roots

**Remember:** Squaring the product of all root differences makes a symmetric coefficient formula that vanishes iff roots repeat.

*True by definition.* Rank \#2546. MSC 12E05 (Polynomials in general fields (irreducibility, etc.)), 97H30. arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For f of degree n ≥ 2 with leading coefficient a over a field, the discriminant is a²ⁿ⁻² times the product of (rᵢ − rⱼ)² over all i &lt; j. Here r₁, …, rₙ are the roots of f in a splitting field, listed with multiplicity.

**Problem.** The discriminant of f is zero if and only if f has a repeated root. If f has real coefficients and all its roots are real and distinct, the discriminant is positive.

**How the definition helps.** A repeated root gives a zero factor, and a zero product forces a zero factor. For distinct real roots, every squared difference and the even power of a are positive (our own).

**Wikipedia:** [Discriminant](https://en.wikipedia.org/wiki/Discriminant). It says: “This expression for the discriminant is often taken as a definition. It makes clear that if the polynomial has a multiple root, then its discriminant is zero,”

**Sources:** none listed.

### The resultant detects common polynomial roots without finding them

**Remember:** The Sylvester determinant of two polynomials' shifted coefficients vanishes iff they share a root in an extension.

*Makes the theorem clean to state or prove.* Rank \#3128. MSC 12E05 (Polynomials in general fields (irreducibility, etc.)), 13P15, 14A25. arXiv math.AC, math.AG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For polynomials f of degree m and g of degree n over a field, the resultant Res(f, g) is the determinant of the (m + n) × (m + n) Sylvester matrix whose rows are the shifted coefficient vectors of f and g.

**Problem.** Two nonzero polynomials over a field share a common root in an algebraic closure (equivalently, a nonconstant common factor) if and only if their resultant vanishes.

**How the definition helps.** A linear relation af + bg = 0 with deg a &lt; n and deg b &lt; m exists precisely when f and g share a nonconstant factor, and rewriting that relation in the monomial basis yields a nontrivial nullvector of the Sylvester matrix (our own). Computing one determinant eliminates the variable without ever factoring either polynomial (our own).

**Wikipedia:** [Resultant](https://en.wikipedia.org/wiki/Resultant). It says: “the resultant of two polynomials is a polynomial expression of their coefficients that is equal to zero if and only if the polynomials have a common root (possibly in a field extension), or, equivalently, a common factor”

**Sources:**

- D. Cox, J. Little, and D. O'Shea, Ideals, Varieties, and Algorithms (4th ed., 2015)

### Dropping commutativity defines division rings, yet all finite ones are fields

**Remember:** Dropping multiplicative commutativity defines division rings, yet Wedderburn proved every finite one is a field.

*Makes the theorem clean to state or prove.* Rank \#3186. MSC 12E15 (Skew fields, division rings). arXiv math.RA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A division ring (or skew field) is a ring with 1 ≠ 0 in which every nonzero element has a two-sided multiplicative inverse, without assuming multiplication is commutative.

**Problem.** Wedderburn's little theorem states that every finite division ring is commutative, hence a finite field.

**How the definition helps.** Isolating commutativity as the lone omitted axiom exposes the center Z(D) as a finite field 𝔽<sub>q</sub> and every centralizer as an intermediate field, turning the class equation of D<sup>×</sup> into a divisibility constraint on the cyclotomic polynomial Φ<sub>n</sub>(q) (our own). That forces n = 1, proving D = Z(D) (our own).

**Wikipedia:** [Division ring](https://en.wikipedia.org/wiki/Division_ring), [Wedderburn's little theorem](https://en.wikipedia.org/wiki/Wedderburn%27s_little_theorem). It says: “Wedderburn's little theorem asserts that all finite division rings are commutative and therefore finite fields.”

**Sources:**

- J. H. M. Wedderburn, A theorem on finite algebras, Trans. Amer. Math. Soc. 6 (1905), 349–352

### Eisenstein's prime-square condition rules out nonconstant factors

**Remember:** When p divides all lower coefficients of f ∈ ℤ\[x\] but p² misses the constant term, f cannot split modulo p.

*Rules out counterexamples.* Rank \#7296. MSC 12E05 (Polynomials in general fields (irreducibility, etc.)), 13B25. arXiv math.AC. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let f = aₙxⁿ + … + a₀ be an integer polynomial of positive degree, and p a prime. Then f is Eisenstein at p when p does not divide aₙ, p divides every other coefficient, and p² does not divide a₀.

**Problem.** A polynomial that is Eisenstein at a prime is irreducible over the rational numbers.

**How the definition helps.** Modulo p an Eisenstein polynomial is the single term aₙxⁿ, so two nonconstant integer factors both reduce to single terms (our own). So both constant terms are divisible by p, and their product a₀ would be divisible by p², which the definition forbids (our own). Gauss's lemma reduces rational factorizations to integer ones (our own). Without the square condition, x² + 4x + 4 = (x + 2)² passes the other tests at 2 (our own).

**Wikipedia:** [Eisenstein's criterion](https://en.wikipedia.org/wiki/Eisenstein%27s_criterion). It says: “Then Q cannot be written as a product of two non-constant polynomials in D\[x\].”

**Paper or page:** [Schönemann-Eisenstein Theorem](https://proofwiki.org/wiki/Schönemann-Eisenstein_Theorem). It says: “Then f is irreducible in ℚ\[x\].”

**Sources:**

- [G. Eisenstein, Über die Irreductibilität und einige andere Eigenschaften der Gleichung, von welcher die Theilung der ganzen Lemniscate abhängt (1850), pp. 160–179.](https://doi.org/10.1515/crll.1850.39.160)

### Group exponent makes finite multiplicative subgroups of fields cyclic

**Remember:** Every element of a subgroup of exponent e solves x<sup>e</sup> − 1 = 0, forcing \|G\| ≤ e and a generator of order e.

*True by definition.* Rank \#8157. MSC 12E99 (General field theory), 12E05. arXiv math.AC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The exponent e of a finite group is the least positive integer such that the eth power of every element is 1. It is the least common multiple of the element orders.

**Problem.** Every finite subgroup of the multiplicative group of a field is cyclic.

**How the definition helps.** Every element of the subgroup is a root of xᵉ − 1, which has at most e roots in a field, so the subgroup has at most e elements (our own). The structure theorem for finite abelian groups gives an element of order e. Its e powers then fill the subgroup (our own).

**nLab:** [root of unity](https://ncatlab.org/nlab/show/root+of+unity). It says: “Let G be a finite subgroup of the multiplicative group k∗ of a field k. Then G is cyclic.”

**Sources:** none listed.

### Preserving degree mod p lifts polynomial irreducibility to ℚ

**Remember:** Reducing an integer polynomial mod p keeps its degree when p ∤ leading coefficient, lifting irreducibility to ℚ.

*Rules out counterexamples.* Rank \#8849. MSC 12E05 (Polynomials in general fields (irreducibility, etc.)), 13B25. arXiv math.AC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Reducing an integer polynomial modulo a prime p preserves degree when p does not divide its leading coefficient.

**Problem.** If an integer polynomial reduces to an irreducible polynomial of the same degree modulo a prime p, it is irreducible over ℚ.

**How the definition helps.** When the degree survives, every factor keeps its degree, so an integer factorization into nonconstant factors reduces to one modulo p (our own). Gauss's lemma turns any rational factorization into an integer one (our own). Without the degree condition, (2x + 1)(x + 1) reduces to x + 1, which is irreducible modulo 2 (our own).

**Wikipedia:** [Irreducible polynomial](https://en.wikipedia.org/wiki/Irreducible_polynomial). It says: “does not divide the leading coefficient of f”

**Sources:** none listed.

### Normality and separability give the full automorphism count \[E : F\]

**Remember:** Normal sends every embedding of E into E and separable supplies \[E : F\] of them, giving \|Gal(E/F)\| = \[E : F\].

*True by definition.* Rank \#39. MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A finite extension E/F is Galois when it is normal and separable. Normal means that each embedding of E into an algebraic closure that fixes F has image E. Separable means that there are \[E : F\] such embeddings.

**Problem.** A finite extension is Galois exactly when the number of automorphisms fixing the base field equals its degree.

**How the definition helps.** Together the two conditions give \[E : F\] automorphisms (our own). Conversely, automorphisms are embeddings, and there are at most \[E : F\] embeddings, so equality forces both conditions. The work is the embedding bound and its match with the splitting and distinct-root tests.

**Paper or page:** [Lemma 9.21.2.](https://stacks.math.columbia.edu/tag/09I1). It says: “Then E is Galois over F if and only if \|Aut(E/F)\| = \[E : F\].”

**Sources:** none listed.

### Algebraicity makes algebraic closures unique up to isomorphism

**Remember:** Requiring an algebraically closed extension to be algebraic over F makes every embedding an isomorphism.

*Rules out counterexamples.* Rank \#573. MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An algebraic closure of a field F is an extension of F that is algebraic over F and algebraically closed. Algebraic means every element is a root of a nonzero polynomial over F, and algebraically closed means every nonconstant polynomial has a root.

**Problem.** Any two algebraic closures of F are isomorphic by a map that fixes F.

**How the definition helps.** The embedding theorem gives a map over F from one closure into the other, and its image is algebraically closed (our own). The target is algebraic over this image, so the image is everything (our own). Without algebraicity, ℂ and an algebraic closure of ℂ(t) are not isomorphic over ℂ (our own).

**Paper or page:** [Lemma 9.10.6.](https://stacks.math.columbia.edu/tag/09GV). It says: “Any two algebraic closures of a field are isomorphic.”

**Sources:** none listed.

### Radical towers turn solvability by radicals into solvable Galois groups

**Remember:** Packing root formulas into towers F<sub>0</sub> ⊂ ⋯ ⊂ F<sub>k</sub> of nth-root steps matches radical solvability to solvable groups.

*Makes the theorem clean to state or prove.* Rank \#599. MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A radical extension of a field K is a finite tower K = F<sub>0</sub> ⊂ F<sub>1</sub> ⊂ ⋯ ⊂ F<sub>k</sub> where each step adjoins an nth root of an element from the previous field. A polynomial over K is solvable by radicals if its splitting field lies inside some radical extension of K.

**Problem.** In characteristic zero, a polynomial is solvable by radicals if and only if its Galois group is solvable. Since S<sub>5</sub> is not solvable, the general quintic has no formula in radicals (Abel–Ruffini).

**How the definition helps.** Replacing messy nested radical formulas by a tower of simple extensions lets the Galois correspondence mirror each cyclic Kummer step by an abelian quotient of the Galois group (our own). The algebraic work moves into Kummer theory after adjoining roots of unity and checking that S<sub>n</sub> is non-solvable for n ≥ 5 (our own).

**Wikipedia:** [Radical extension](https://en.wikipedia.org/wiki/Radical_extension). It says: “Évariste Galois showed that an equation is solvable in radicals if and only if its Galois group is solvable.”

**Sources:**

- E. Artin, Galois Theory, Notre Dame Mathematical Lectures 2 (1942)

### Artin's fixed-field definition frees Galois theory from primitive elements

**Remember:** Starting from a finite automorphism group G and its fixed field E<sup>G</sup> gives \[E : E<sup>G</sup>\] = \|G\| by linear algebra alone.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#776. MSC 12F10 (Separable extensions, Galois theory). arXiv math.NT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let G be a finite group of automorphisms of a field E. The fixed field of G is the set F of elements of E that every element of G fixes. Artin starts Galois theory from such a pair, not from a polynomial or a primitive element.

**Problem.** If G is a finite group of automorphisms of E with fixed field F, then E over F is a Galois extension. Its degree equals the order of G, and its Galois group is G.

**How the definition helps.** Starting from G turns the degree count into linear algebra: distinct field homomorphisms are linearly independent, which gives \[E : F\] = \|G\| (our own). No primitive element is needed, unlike the older route through one generator's minimal polynomial (our own).

**Wikipedia:** [Primitive element theorem](https://en.wikipedia.org/wiki/Primitive_element_theorem), [Galois extension](https://en.wikipedia.org/wiki/Galois_extension). It says: “Emil Artin reformulated Galois theory in the 1930s without relying on primitive elements.”

**Sources:** none listed.

### Root generators make splitting fields unique up to isomorphism

**Remember:** A splitting field factors f into linear factors and is generated by its roots, fixing it uniquely.

*Makes the theorem clean to state or prove.* Rank \#991. MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A splitting field of a nonconstant polynomial is an extension where the polynomial factors into linear factors and its roots generate the field.

**Problem.** Any two splitting fields of a nonconstant polynomial are isomorphic over its coefficient field.

**How the definition helps.** The extension theorem gives an embedding over the base of the first splitting field into an algebraic closure containing the second (our own). It sends the roots in the first field bijectively onto the roots in the second. Those roots generate the second field, so the embedding is onto (our own).

**Paper or page:** [Lemma 9.16.1.](https://stacks.math.columbia.edu/tag/09HU). It says: “Moreover, the field extension E/F is normal and unique up to (nonunique) isomorphism.”

**Sources:** none listed.

### The minimal polynomial generates all algebraic relations of an element

**Remember:** As the unique monic generator of the vanishing ideal of α over F, the minimal polynomial divides every relation.

*True by definition.* Rank \#1663. MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The minimal polynomial of an algebraic element a is the monic generator of the ideal of polynomials over the base field that vanish at a.

**Problem.** Every polynomial over the base field that vanishes at a is divisible by the minimal polynomial of a.

**How the definition helps.** A generator of an ideal divides every member of it (our own). For the usual least-degree definition, divide a vanishing polynomial by the minimal polynomial. The remainder also vanishes at a, so minimality forces it to be zero.

**Paper or page:** [Polynomial with Algebraic Number as Root is Multiple of Minimal Polynomial](https://proofwiki.org/wiki/Polynomial_with_Algebraic_Number_as_Root_is_Multiple_of_Minimal_Polynomial). It says: “Then P(x) is a multiple of the minimal polynomial m(x) in z over F.”

**Sources:** none listed.

### Adjoining a root via F\[x\]/(m) turns embeddings into roots of m

**Remember:** Modeling F(α) as the quotient F\[x\]/(m) bijects F-embeddings F(α) → L with the roots of m in L.

*True by definition.* Rank \#2076. MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Let a be algebraic over F with minimal polynomial m. The quotient ring F\[x\]/(m) consists of the polynomials over F, two being equal when m divides their difference. It is a model of F(a), with x standing for a.

**Problem.** For each extension L/F, evaluation at a bijects the F-embeddings F(a) → L with the roots of m in L.

**How the definition helps.** An F-embedding of F\[x\]/(m) into L is fixed by where it sends x, and that image must be a root of m. Conversely, evaluation at a root b of m in L gives the same value on polynomials that differ by a multiple of m, so it is a well-defined embedding (our own). The work lies in identifying F(a) with the quotient.

**Paper or page:** [Universal Property for Simple Field Extensions](https://proofwiki.org/wiki/Universal_Property_for_Simple_Field_Extensions). It says: “Then there exists a unique field homomorphism ψ : K(α) → L extending φ that sends α to β.”

**Sources:** none listed.

### Transcendence bases give every extension an additive transcendence degree

**Remember:** Maximal algebraically independent sets obey Steinitz exchange, giving every extension a transcendence degree.

*True by definition.* Rank \#2612. MSC 12F20 (Transcendental field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A transcendence basis of a field extension L/K is a maximal subset S of L that is algebraically independent over K, meaning no nonzero polynomial over K vanishes on distinct elements of S. Its cardinality is the transcendence degree of L/K.

**Problem.** All transcendence bases of a field extension L/K have the same cardinality, and transcendence degree adds across towers: trdeg(L/K) = trdeg(L/M) + trdeg(M/K).

**How the definition helps.** Algebraic dependence satisfies the same Steinitz exchange axiom as linear dependence, so cardinality invariance and tower additivity follow by the exact same argument as vector-space dimension (our own). In algebraic geometry this immediately defines the dimension of an irreducible variety via its function field (our own).

**Wikipedia:** [Transcendental extension](https://en.wikipedia.org/wiki/Transcendental_extension). It says: “Transcendence bases share many properties with bases of vector spaces. In particular, all transcendence bases of a field extension have the same cardinality, called the transcendence degree of the extension.”

**Sources:**

- E. Steinitz, Algebraische Theorie der Körper, J. Reine Angew. Math. 137 (1910)
- S. Lang, Algebra (3rd ed., 2002)

### Separability makes every finite separable extension simple

**Remember:** Requiring minimal polynomials to have distinct roots yields finitely many subfields and a primitive element.

*Rules out counterexamples.* Rank \#4448. MSC 12F10 (Separable extensions, Galois theory). arXiv math.NT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A finite extension E of F is separable if the minimal polynomial over F of each element of E has distinct roots.

**Problem.** Every finite separable extension is generated by a single element. This holds for all number fields and all finite extensions of finite fields.

**How the definition helps.** A finite separable extension lies in a finite Galois extension, so by the Galois correspondence it has only finitely many intermediate fields (our own). Steinitz's theorem says that finitely many intermediate fields give a primitive element, one α with E = F(α). Without separability this fails: 𝔽ₚ(T,U) has degree p² over 𝔽ₚ(Tᵖ,Uᵖ) (our own example). Each element has its pth power in the base, so it generates an extension of degree at most p (our own example).

**Wikipedia:** [Primitive element theorem](https://en.wikipedia.org/wiki/Primitive_element_theorem). It says: “When \[E : F\] = p², there may not be a primitive element (in which case there are infinitely many intermediate fields by Steinitz's theorem).”

**Sources:**

- [Ernst Steinitz, Algebraische Theorie der Körper, Journal für die reine und angewandte Mathematik 137 (1910)](https://doi.org/10.1515/crll.1910.137.167)

### Quadratic towers characterize constructible numbers and ancient impossibilities

**Remember:** Compass-and-straightedge lengths sit atop degree-2 field towers over ℚ, so their degree must be a power of 2.

*Makes the theorem clean to state or prove.* Rank \#5284. MSC 12F05 (Algebraic field extensions), 51M04. arXiv math.AC, math.MG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A quadratic tower is a finite chain of real fields that starts at ℚ, each field of degree two over the one before. A real number is constructible from a unit segment when it lies in the top field of a quadratic tower.

**Problem.** Doubling the cube and trisecting a general angle are impossible with straightedge and compass (Wantzel, 1837).

**How the definition helps.** By the tower law, a constructible number has degree over ℚ dividing the degree of its tower, a power of two (our own). Doubling a unit cube needs ∛2, and trisecting 60° needs cos 20°, and both have degree three.

**Wikipedia:** [Constructible number](https://en.wikipedia.org/wiki/Constructible_number). It says: “It follows from this decomposition that the degree of the field extension \[ℚ(γ):ℚ\] is 2ʳ, where r counts the number of quadratic extension steps.”

**Sources:**

- [P. L. Wantzel, Recherches sur les moyens de reconnaître si un Problème de Géométrie peut se résoudre avec la règle et le compas, Journal de Mathématiques Pures et Appliquées 2 (1837), 366–372](http://www.numdam.org/item/JMPA_1837_1_2__366_0/)

### Self-image normality makes automorphisms restrict to intermediate fields

**Remember:** An algebraic extension M/K is normal iff every K-embedding into K̄ maps M onto M, so automorphisms restrict.

*Rules out counterexamples.* Rank \#5355. MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An algebraic extension M/K is normal if every embedding of M into an algebraic closure of K that fixes K has image exactly M.

**Problem.** In a finite tower L/M/K with M/K normal, every K-automorphism of L restricts to a K-automorphism of M.

**How the definition helps.** The restriction of τ to M is an embedding fixing K, so normality gives τ(M) = M (our own). Without normality this fails: in the splitting field of x³ − 2, some automorphisms move ∛2 to a nonreal root, so they do not preserve ℚ(∛2) (our own). The work is the match of this test with the splitting field definition (our own).

**Paper or page:** [Lemma 9.15.7.](https://stacks.math.columbia.edu/tag/0BME). It says: “If $M/K$ is normal, then any automorphism $\\tau$ of $L/K$ induces an automorphism $\\tau\|<sub>M</sub> : M \\to M$.”

**Sources:** none listed.

### Primitive roots turn cyclotomic Galois groups into units modulo n

**Remember:** Sending a primitive nth root ζ to ζ<sup>k</sup> identifies Gal(ℚ(ζ)/ℚ) with the abelian unit group (ℤ/nℤ)<sup>×</sup>.

*Makes the theorem clean to state or prove.* Rank \#5425. MSC 12F10 (Separable extensions, Galois theory), 11R18. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The nth cyclotomic field is ℚ(ζ), where ζ is a complex root of unity of exact order n.

**Problem.** The Galois group of the nth cyclotomic field is isomorphic to the multiplicative group of invertible residues modulo n.

**How the definition helps.** An automorphism of ℚ(ζ) is fixed by where it sends ζ, and it must send ζ to some ζᵏ with k coprime to n (our own). Sending an automorphism to its exponent k gives an injective map to (ℤ/nℤ)ˣ, and composition multiplies exponents (our own). The work is the irreducibility of the cyclotomic polynomial, which makes every such k occur (our own).

**Wikipedia:** [Cyclotomic field](https://en.wikipedia.org/wiki/Cyclotomic_field). It says: “the multiplicative group (ℤ/nℤ)ˣ, which consists of the invertible residues modulo n”

**Sources:** none listed.

### Generating finite extensions makes algebraic extensions transitive

**Remember:** An element is algebraic over F iff it generates a finite extension, making algebraic towers algebraic.

*True by definition.* Rank \#6048. MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** An element is algebraic over a field when it is a root of a nonzero polynomial over that field. Equivalently, adjoining it gives an extension of finite degree.

**Problem.** Let E/F and F/K be algebraic field extensions. Then E is algebraic over K.

**How the definition helps.** An element a of E satisfies a polynomial over F with finitely many coefficients, each algebraic over K, so they generate a finite extension F₀ of K (our own). Then F₀(a) is finite over F₀, so finite over K by the tower law, and a is algebraic over K (our own). The work is the equivalence between the polynomial test and finite degree (our own).

**Paper or page:** [Transitivity of Algebraic Extensions](https://proofwiki.org/wiki/Transitivity_of_Algebraic_Extensions). It says: “Let E / F / K be a tower of field extensions. Let E be algebraic over F. Let F be algebraic over K. Then E is algebraic over K.”

**Sources:** none listed.

### Defining field norm as a determinant makes it multiplicative

**Remember:** Defining N<sub>L/K</sub>(a) as the determinant of multiplication by a makes field norm multiplicative in one line.

*True by definition.* Rank \#6736. MSC 12F05 (Algebraic field extensions), 11R04. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a finite extension L/K, the norm of an element a of L is the determinant of the K-linear map on L that multiplies by a.

**Problem.** The norm of a product equals the product of the norms.

**How the definition helps.** Multiplying by b and then by a is multiplying by ab, so the product rule for determinants gives the theorem (our own). With the other definition, a product of the roots of the minimal polynomial counted \[L : K(a)\] times, the roots for ab are not products of roots for a and b (our own). The work moves to proving that the two definitions agree (our own).

**Wikipedia:** [Field norm](https://en.wikipedia.org/wiki/Field_norm). It says: “is defined as the determinant of this linear transformation.”

**Sources:** none listed.

### Defining field trace as a matrix trace makes it linear

**Remember:** Defining Tr<sub>L/K</sub>(a) as the matrix trace of multiplication by a makes field trace immediately K-linear.

*True by definition.* Rank \#7368. MSC 12F05 (Algebraic field extensions), 11R04. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a finite extension L/K, the trace of an element a of L is the matrix trace of the K-linear map on L that multiplies by a.

**Problem.** The field trace is linear over the base field.

**How the definition helps.** Multiplication by xa + yb is x times multiplication by a plus y times multiplication by b, so linearity of matrix trace gives the theorem (our own). With the other definition, a sum of the roots of the minimal polynomial counted \[L : K(a)\] times, the roots for a + b are not sums of roots for a and b (our own). The Napkin proves that the two definitions agree for number fields.

**Paper or page:** [Theorem 2.8. (Morally correct definition of norm and trace)](https://venhance.github.io/napkin/Napkin.pdf). It says: “the trace of α equals the trace”

**Sources:** none listed.

### Over a perfect field every algebraic extension is automatically separable

**Remember:** A field is perfect when irreducible polynomials have distinct roots, making every algebraic extension separable.

*True by definition.* Rank \#7446. MSC 12F10 (Separable extensions, Galois theory), 12F15. arXiv math.NT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A field K is perfect if every irreducible polynomial over K has distinct roots in a splitting field.

**Problem.** Over a perfect field, every algebraic extension is separable. So for Galois theory over such a field, only normality needs checking.

**How the definition helps.** Every element of an algebraic extension has an irreducible minimal polynomial over K, and perfection gives it distinct roots (our own). That is exactly the separability of the element.

**Wikipedia:** [Perfect field](https://en.wikipedia.org/wiki/Perfect_field), [Separable polynomial](https://en.wikipedia.org/wiki/Separable_polynomial). It says: “Perfect fields are significant because Galois theory over these fields becomes simpler, since the general Galois assumption of field extensions being separable is automatically satisfied over these fields”

**Sources:**

- [Ernst Steinitz, Algebraische Theorie der Körper, Journal für die reine und angewandte Mathematik 137 (1910)](https://doi.org/10.1515/crll.1910.137.167)

### Counting embeddings as separable degree makes it multiply in towers

**Remember:** Defining separable degree \[K : F\]<sub>s</sub> as the count of F-embeddings into F̄ makes it multiply cleanly in towers.

*True by definition.* Rank \#7530. MSC 12F10 (Separable extensions, Galois theory), 12F15. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a finite extension K/F, fix an algebraic closure Ω of F. The separable degree of K/F counts the embeddings K → Ω that fix every element of F.

**Problem.** Take finite extensions F ⊂ M ⊂ K. The separable degree of K over F is the product of those of K over M and M over F.

**How the definition helps.** Sort the embeddings of K by their restrictions to M (our own). Each embedding of M extends to K in the same number of ways, the separable degree of K over M (our own). The work is this extension count and Stacks Lemma 9.14.8, which matches the count with the other definitions.

**Paper or page:** [Lemma 9.14.8.](https://stacks.math.columbia.edu/tag/09HJ). It says: “Then \[K : F\]ₛ = \|Morꜰ(K, F̄)\|.”

**Sources:** none listed.

### Artin–Schreier polynomials classify cyclic degree-p extensions in char p

**Remember:** In characteristic p, roots of x<sup>p</sup> − x − a shift by 𝔽<sub>p</sub> and classify every cyclic degree-p extension.

*Makes the theorem clean to state or prove.* Rank \#7601. MSC 12F10 (Separable extensions, Galois theory), 12E10. arXiv math.NT. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Over a field K of prime characteristic p, an Artin–Schreier polynomial is xᵖ − x − a with a ∈ K.

**Problem.** Every Galois extension of degree p of a field of characteristic p is the splitting field of an Artin–Schreier polynomial.

**How the definition helps.** A root u of an Artin–Schreier polynomial gives all the roots u + i with i in 𝔽ₚ, so u generates the splitting field (our own). For a generator σ of the Galois group, additive Hilbert 90 gives u with σ(u) = u + 1, since 1 has trace zero. Then u generates the extension, and σ fixes a = uᵖ − u, so a lies in K (our own).

**Wikipedia:** [Artin–Schreier theory](https://en.wikipedia.org/wiki/Artin%E2%80%93Schreier_theory), [Kummer theory](https://en.wikipedia.org/wiki/Kummer_theory). It says: “Artin–Schreier theory is a branch of Galois theory, specifically a positive characteristic analogue of Kummer theory, for Galois extensions of degree equal to the characteristic p.”

**Sources:**

- [Emil Artin and Otto Schreier, Eine Kennzeichnung der reell abgeschlossenen Körper, Abhandlungen aus dem Mathematischen Seminar der Universität Hamburg 5 (1927)](https://doi.org/10.1007/BF02952522)
- [Ernst Witt, Zyklische Körper und Algebren der Charakteristik p vom Grad pⁿ, Journal für die reine und angewandte Mathematik 176 (1937)](https://doi.org/10.1515/crll.1937.176.126)

### The p<sup>n-th</sup> power test makes pure inseparability pass through towers

**Remember:** Defining pure inseparability by α<sup>p<sup>n</sup></sup> ∈ F lets towers compose exponents and stay purely inseparable.

*True by definition.* Rank \#10901. MSC 12F15 (Inseparable field extensions), 12F05. arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** Let F be a field of prime characteristic p. An algebraic extension E of F is purely inseparable if every element α of E has α<sup>(pⁿ)</sup> in F for some n ≥ 0.

**Problem.** Let F ⊆ M ⊆ E be fields of characteristic p. If E is purely inseparable over M and M is purely inseparable over F, then E is purely inseparable over F.

**How the definition helps.** If α<sup>(pⁿ)</sup> lies in M and that element raised to pᵐ lies in F, then α<sup>(pⁿ⁺ᵐ)</sup> lies in F (our own). The minimal-polynomial definition gives no direct way to combine the two steps.

**Wikipedia:** [Purely inseparable extension](https://en.wikipedia.org/wiki/Purely_inseparable_extension). It says: “For each element α ∈ E, there exists n ≥ 0 such that \\(\\alpha<sup>p<sup>n</sup></sup>\\in F\\).”

**Sources:** none listed.

### The Wronskian determinant detects linear dependence over differential constants

**Remember:** Packing derivatives y<sub>j</sub><sup>(i)</sup> into the Wronskian determinant turns linear dependence over constants into W = 0.

*True by definition.* Rank \#10083. MSC 12H05 (Differential algebra). arXiv math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In a differential field (K, ′), the Wronskian of elements y<sub>1</sub>, …, y<sub>n</sub> ∈ K is the determinant of the n × n matrix whose (i, j)-entry is the (i − 1)st derivative y<sub>j</sub><sup>(i−1)</sup>.

**Problem.** Elements of a differential field of characteristic zero are linearly dependent over the subfield of constants C = {c : c′ = 0} if and only if their Wronskian vanishes.

**How the definition helps.** Because differentiation is C-linear, any nontrivial C-linear relation among y<sub>1</sub>, …, y<sub>n</sub> persists across all derivatives and makes the columns of the Wronskian linearly dependent, so W = 0 immediately (our own). The converse uses induction on n by differentiating a minimal linear relation over K to force constant coefficients (our own).

**Wikipedia:** [Wronskian](https://en.wikipedia.org/wiki/Wronskian). It says: “If the functions are linearly dependent, then so are the columns of the Wrońskian (since differentiation is a linear operation), and the Wrońskian vanishes.”

**Sources:**

- I. Kaplansky, An Introduction to Differential Algebra (1957)

### A shift endomorphism turns recurrence relations into difference field algebra

**Remember:** Equip a field with a shift endomorphism σ; recurrence relations become algebraic equations in a difference field.

*Makes the theorem clean to state or prove.* Rank \#10151. MSC 12H10 (Difference algebra), 39A06. arXiv math.AC, math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A difference ring (or difference field) is a pair (R, σ) consisting of a commutative ring (or field) R equipped with an injective ring endomorphism σ: R → R, abstracting the shift operator f(x) ↦ f(x + 1).

**Problem.** Linear difference equations over an inversive difference field (K, σ) with algebraically closed constants admit a unique simple Picard–Vessiot difference ring whose difference Galois group is a linear algebraic group.

**How the definition helps.** Replacing the concrete shift x ↦ x + 1 by an abstract endomorphism σ packages all discrete recurrences, q-difference equations, and Frobenius actions under one algebraic roof (our own). Using simple difference \*rings\* rather than fields handles periodic solutions like (−1)<sup>n</sup> that create zero divisors, restoring a full Galois correspondence (our own). The hard work is constructing the simple Picard–Vessiot ring and proving it is a torsor for the difference Galois group (our own).

**Wikipedia:** [Difference algebra](https://en.wikipedia.org/wiki/Difference_algebra). It says: “Difference algebra is a branch of mathematics concerned with the study of difference (or functional) equations from the algebraic point of view. Difference algebra is analogous to differential algebra but concerned with difference equations rather than differential equations. As an independent subject it was initiated by Joseph Ritt and his student Richard Cohn.”

**Sources:**

- Cohn, Difference Algebra (1965)
- van der Put, Singer, Galois Theory of Difference Equations (1997)

### Equivalence of absolute values produces Ostrowski's short list on ℚ

**Remember:** Quotienting absolute values by positive powers reduces all nontrivial absolute values on ℚ to \|·\|<sub>∞</sub> and \|·\|<sub>p</sub>.

*Makes the theorem clean to state or prove.* Rank \#5493. MSC 12J10 (Valued fields), 11S85. arXiv math.NT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two absolute values are equivalent if they give the same topology. Equivalently, one is a positive power of the other.

**Problem.** Every nontrivial absolute value on ℚ is equivalent to the real one or to a p-adic one.

**How the definition helps.** Equivalence reduces the claim to a short list, and the proof splits by whether \|n\| is bounded on the integers (our own). If it is, the absolute value is a power of the p-adic one for the one prime with \|p\| &lt; 1 (our own). If not, it is a power of the real one (our own).

**Wikipedia:** [Ostrowski's theorem](https://en.wikipedia.org/wiki/Ostrowski%27s_theorem). It says: “is equivalent to either the usual real absolute value or a p-adic absolute value.”

**Sources:**

- [Alexander Ostrowski, Über einige Lösungen der Funktionalgleichung φ(x)·φ(y) = φ(xy), Acta Mathematica 41 (1916)](https://doi.org/10.1007/bf02422947)

### Base-p normalization of p-adic sizes makes the product formula exact

**Remember:** Choosing \|p<sup>k</sup> a/b\|<sub>p</sub> = p<sup>−k</sup> balances every prime factor so ∏<sub>v</sub> \|r\|<sub>v</sub> = 1 for every nonzero rational r.

*True by definition.* Rank \#8209. MSC 12J25 (Non-Archimedean valued fields), 13A18. arXiv math.NT. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a nonzero rational r, the p-adic absolute value is \|r\|ₚ = p<sup>(−vₚ(r))</sup>, where vₚ(r) is the exponent of the prime p in r. The base p is chosen so that \|p\|ₚ = 1/p exactly cancels the ordinary size \|p\| = p.

**Problem.** The product formula: for every nonzero rational r, \|r\| · ∏ₚ \|r\|ₚ = 1. In words, the ordinary size of r times all its p-adic sizes is exactly 1.

**How the definition helps.** By unique factorization r = ±∏ pᵏ, and each prime power gives pᵏ to \|r\|, p⁻ᵏ to \|r\|ₚ, and 1 to every other \|r\|<sub>q</sub>. So the whole product is 1. Another base gives the same topology but breaks the exact cancellation (our own).

**Wikipedia:** [P-adic valuation](https://en.wikipedia.org/wiki/P-adic_valuation). It says: “The choice of base p in the exponentiation p<sup>(−νₚ(r))</sup> makes no difference for most of the properties, but supports the product formula”

**Sources:** none listed.

### Power-bounded elements recover a non-Archimedean norm from topology alone

**Remember:** Power-bounded elements K° depend only on topology yet equal {\|a\| ≤ 1}, fixing the norm up to a positive power.

*True by definition.* Rank \#10226. MSC 12J25 (Non-Archimedean valued fields), 12J10, 46S10. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A nonarchimedean field is a topological field K that is complete and not discrete, and whose topology comes from some nonarchimedean norm \|·\| from K to ℝ<sub>≥0</sub>. Such a norm satisfies \|ab\| = \|a\|\|b\| and \|a + b\| ≤ max(\|a\|, \|b\|), and \|a\| = 0 only for a = 0. The norm is not part of the data. Only the topology is.

**Problem.** Let K be a nonarchimedean field. An element a is power-bounded if its powers a<sup>n</sup> form a bounded set. The set K° of power-bounded elements equals {a : \|a\| ≤ 1} for every norm that gives the topology, and it is a valuation ring of rank 1. So any two such norms \|·\| and \|·\|′ satisfy \|·\|′ = \|·\|<sup>s</sup> for one real number s &gt; 0.

**How the definition helps.** The definition forces every notion to depend on the topology alone, and the unit ball does. If \|a\| ≤ 1, the powers of a stay in the unit ball. If \|a\| &gt; 1, the values \|a<sup>n</sup>\| grow without bound. So K° = {a : \|a\| ≤ 1}, and this ring contains a or 1/a for each a ≠ 0. Two norms with the same unit ball order the elements of K in the same way. So their value groups, which lie in ℝ<sub>&gt;0</sub>, match by an order-preserving isomorphism, and such a map between subgroups of ℝ<sub>&gt;0</sub> is t ↦ t<sup>s</sup> (all steps our own). Scholze's paper on diamonds states the result: the norm is unique up to scaling. The work went into the last fact, about ordered subgroups of the real numbers.

**Paper or page:** [Definition 4.2.3](https://doi.org/10.23943/princeton/9780691202082.001.0001), [Étale cohomology of diamonds, Section 13 (text after Remark 13.8)](https://arxiv.org/abs/1709.07343). It says: “A nonarchimedean field is a complete nondiscrete topological field K whose topology is induced by a nonarchimedean norm \| \| : K → ℝ<sub>≥0</sub>.”

**Sources:**

- [S. Bosch, U. Güntzer and R. Remmert, Non-Archimedean Analysis, Grundlehren der mathematischen Wissenschaften 261, Springer, 1984](https://doi.org/10.1007/978-3-642-52229-1)

### Dropping one distributive law defines near-fields yet forces abelian addition

**Remember:** Drop left distributivity from a division ring to define a near-field; the remaining axioms still force abelian +.

*True by definition.* Rank \#9641. MSC 12K05 (Near-fields), 16Y30. arXiv math.RA, math.GR. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A (right) near-field is a set Q with addition and multiplication such that (Q, +) is a group, (Q \\ {0}, ·) is a group, 0 · a = 0, and only right distributivity (a + b)·c = a·c + b·c is required.

**Problem.** By the theorem of B. H. Neumann and Zemmer, the additive group (Q, +) of every near-field is automatically abelian, even though commutativity of addition is not assumed among the axioms.

**How the definition helps.** Unlike rings—where left and right distributivity expand (1 + 1)(a + b) two ways in two lines—a near-field lacks one distributive law, so additive commutativity becomes a genuine theorem rather than a one-line identity (our own). The multiplicative group of units still acts by automorphisms on (Q, +) via right multiplication, forcing every commutator to collapse (our own). The hard work is Neumann's clever involution argument using (−1)·a when char ≠ 2 and finite-order tricks in characteristic 2 (our own).

**Wikipedia:** [Near-field (mathematics)](https://en.wikipedia.org/wiki/Near-field_%28mathematics%29). It says: “In mathematics, a near-field is an algebraic structure similar to a division ring, except that it has only one of the two distributive laws. It is not necessary to specify that the additive group is abelian, as this follows from the other axioms, as proved by B.H. Neumann and J.L. Zemmer.”

**Sources:**

- Pilz, Near-Rings (1983)
- Wähling, Theorie der Fastkörper (1987)

### Dropping additive inverses defines semirings and positive semifields

**Remember:** Keep multiplicative inverses but drop subtraction; semifields make subtraction-free maps preserve positivity.

*True by definition.* Rank \#10292. MSC 12K10 (Semifields), 16Y60. arXiv math.RA, math.CO. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A semiring drops additive inverses from a ring; a semifield (in the semiring sense) is a commutative semiring in which every nonzero element has a multiplicative inverse, such as ℝ<sub>&gt;0</sub> or the universal semifield of subtraction-free rational functions.

**Problem.** Every subtraction-free rational map induces a homomorphism of semifields, so evaluating cluster variables in any semifield (ℝ<sub>&gt;0</sub>, tropical, or Boolean) transfers positivity and tropicalization uniformly.

**How the definition helps.** Removing subtraction guarantees that no cancellations can violate positivity or produce indeterminate expressions like ∞ − ∞ in the tropical limit (our own). Because the universal semifield ℚ<sub>sf</sub>(x<sub>1</sub>, …, x<sub>n</sub>) maps uniquely to any semifield once generators are chosen, algebraic identities among positive expressions transfer straight to tropical combinatorics (our own). The work in cluster algebras is proving Laurent positivity so transition maps remain subtraction-free (our own).

**Wikipedia:** [Semiring](https://en.wikipedia.org/wiki/Semiring). It says: “Semirings are a generalization of rings, dropping the requirement that each element must have an additive inverse. At the same time, semirings are a generalization of bounded distributive lattices.”

**Sources:**

- Golan, Semirings and Their Applications (1999)
- Fomin, Zelevinsky, Cluster Algebras IV (2007)

### Totally positive elements turn nonnegative polynomials into rational squares

**Remember:** Calling an element totally positive if ≥ 0 in every ordering makes Artin's theorem solve Hilbert's 17th problem.

*Makes the theorem clean to state or prove.* Rank \#2826. MSC 12D15 (Fields related with sums of squares (formally real fields, Pythagorean fields, etc.)), 14P10. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** An element f of a formally real field K is totally positive if f ≥ 0 in every total ordering of K compatible with the field operations. On K = ℝ(x<sub>1</sub>, …, x<sub>n</sub>), a polynomial f ∈ ℝ\[x<sub>1</sub>, …, x<sub>n</sub>\] is positive semidefinite if f(a) ≥ 0 for all a ∈ ℝ<sup>n</sup>.

**Problem.** Artin's solution to Hilbert's seventeenth problem states that every positive semidefinite real polynomial in n variables is a sum of squares of rational functions in ℝ(x<sub>1</sub>, …, x<sub>n</sub>).

**How the definition helps.** By Artin–Schreier theory, an element of any field is a sum of squares if and only if it is totally positive, because if f is not a sum of squares then K(√−f) remains formally real and admits an ordering making f &lt; 0 (our own). Thus the problem reduces to showing that a polynomial negative in some ordering of ℝ(x<sub>1</sub>, …, x<sub>n</sub>) must be negative at a real point in ℝ<sup>n</sup> (our own). The hard work is specializing from a real closure of ℝ(x<sub>1</sub>, …, x<sub>n</sub>) down to ℝ using Sturm's theorem or Tarski's transfer principle (our own).

**Wikipedia:** [Hilbert's seventeenth problem](https://en.wikipedia.org/wiki/Hilbert%27s_seventeenth_problem). It says: “Hilbert's seventeenth problem is one of the 23 of Hilbert's problems set out in a celebrated list compiled in 1900 by David Hilbert. It concerns the expression of positive definite rational functions as sums of quotients of squares. The original question may be reformulated as: Given a multivariate polynomial that takes only non-negative values over the reals, can it be represented as a sum of squares of rational functions?”

**Sources:**

- Artin, Über die Zerlegung definiter Funktionen in Quadrate (1927)
- Prestel, Lectures on Formally Real Fields (1984)

### The Stufe of a non-real field is always a power of two

**Remember:** Defining the Stufe s(F) as the fewest squares summing to −1 makes Pfister's multiplicative forms force s(F) = 2<sup>k</sup>.

*Makes the theorem clean to state or prove.* Rank \#11325. MSC 12D15 (Fields related with sums of squares (formally real fields, Pythagorean fields, etc.)), 11E81. arXiv math.NT, math.AC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Stufe (level) s(F) of a field F is the smallest positive integer s such that −1 is a sum of s squares in F, or ∞ if F is formally real.

**Problem.** Pfister's theorem asserts that whenever the Stufe s(F) of a field is finite, it is always a power of 2, and every power of 2 actually occurs for some field.

**How the definition helps.** Pfister showed that the set of nonzero sums of 2<sup>k</sup> squares forms a multiplicative subgroup of F<sup>×</sup> via multiplicative Pfister quadratic forms (our own). If 2<sup>k</sup> ≤ s(F) &lt; 2<sup>k+1</sup>, splitting −1 into a sum of 2<sup>k</sup> squares plus at most 2<sup>k</sup> − 1 squares and dividing by the first sum expresses −1 as a sum of 2<sup>k</sup> squares (our own).

**Wikipedia:** [Stufe (algebra)](https://en.wikipedia.org/wiki/Stufe_%28algebra%29). It says: “Albrecht Pfister proved that the Stufe, if finite, is always a power of 2, and that conversely every power of 2 occurs.”

**Sources:**

- A. Pfister, Zur Darstellung von −1 als Summe von Quadraten in einem Körper, J. London Math. Soc. 40 (1965), 159–165
- T. Y. Lam, Introduction to Quadratic Forms over Fields, GSM 67, AMS (2005)

### Four-dimensional central simple algebras split into M<sub>2</sub>(F) or division rings

**Remember:** A quaternion algebra is a 4D central simple F-algebra; splitting to M<sub>2</sub>(K) lets its reduced norm test division.

*True by definition.* Rank \#4700. MSC 12E15 (Skew fields, division rings), 11R52. arXiv math.NT, math.RA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A quaternion algebra over a field F is a 4-dimensional central simple algebra A over F; equivalently, over some field extension K/F, A ⊗<sub>F</sub> K is isomorphic to the matrix algebra M<sub>2</sub>(K).

**Problem.** Every quaternion algebra over F is either isomorphic to M<sub>2</sub>(F) or is a division ring, and it splits as M<sub>2</sub>(F) if and only if its reduced norm quadratic form represents zero nontrivially.

**How the definition helps.** Extending scalars to a splitting field K identifies A with a 4D subspace of M<sub>2</sub>(K) and pulls back the determinant to a multiplicative quadratic reduced norm N: A → F (our own). A nonzero element is invertible in A precisely when its reduced norm is nonzero, so A is a division ring iff N is anisotropic (our own). Over ℝ, Frobenius's theorem leaves only M<sub>2</sub>(ℝ) and Hamilton's quaternions ℍ.

**Wikipedia:** [Quaternion algebra](https://en.wikipedia.org/wiki/Quaternion_algebra). It says: “In mathematics, a quaternion algebra over a field F is a central simple algebra A over F that has dimension 4 over F. Every quaternion algebra becomes a matrix algebra by extending scalars (equivalently, tensoring with a field extension), i.e. for a suitable field extension K of F, A ⊗<sub>F</sub> K is isomorphic to the 2 × 2 matrix algebra over K.”

**Sources:**

- Voight, Quaternion Algebras (2021)
- Gille, Szamuely, Central Simple Algebras and Galois Cohomology (2017)

### Hilbertian fields specialize rational-function Galois groups to the base field

**Remember:** A field K is Hilbertian when irreducible polynomials over K(t) stay irreducible at infinitely many t = a in K.

*Makes the theorem clean to state or prove.* Rank \#9074. MSC 12E25 (Hilbertian fields; Hilbert's irreducibility theorem), 12F12. arXiv math.NT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A field K is Hilbertian if every finite family of irreducible polynomials in K(t<sub>1</sub>, …, t<sub>r</sub>)\[y\] admits infinitely many specializations (t<sub>1</sub>, …, t<sub>r</sub>) ↦ (a<sub>1</sub>, …, a<sub>r</sub>) ∈ K<sup>r</sup> at which every polynomial remains irreducible over K.

**Problem.** Every number field is Hilbertian (Hilbert's irreducibility theorem), and over any Hilbertian field K, every finite group realizable as a Galois group over K(t<sub>1</sub>, …, t<sub>r</sub>) is also realizable over K.

**How the definition helps.** Once irreducibility survives specialization of a primitive generator's minimal polynomial over K(t<sub>1</sub>, …, t<sub>r</sub>), the specialized splitting field keeps the full extension degree and hence the same Galois group G (our own). The hard arithmetic work goes into proving ℚ is Hilbertian (our own).

**Wikipedia:** [Hilbert's irreducibility theorem](https://en.wikipedia.org/wiki/Hilbert%27s_irreducibility_theorem). It says: “The theorem almost immediately implies that if a finite group G can be realized as the Galois group of a Galois extension N of”

**Sources:**

- D. Hilbert, Über die Irreducibilität ganzer rationaler Functionen mit ganzzahligen Coefficienten, J. Reine Angew. Math. 110 (1892)
- M. D. Fried and M. Jarden, Field Arithmetic (3rd ed., 2008)

### Norm forms keep the C<sub>1</sub> property closed under finite extensions

**Remember:** A C<sub>1</sub> field solves every degree-d form in &gt; d variables, and composing with norm forms preserves C<sub>1</sub> up extensions.

*True by definition.* Rank \#11385. MSC 12E30 (Field arithmetic). arXiv math.NT, math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A field K is C₁ if every homogeneous polynomial over K whose number of variables exceeds its positive degree has a nonzero zero in K.

**Problem.** Every finite extension of a C₁ field is again C₁.

**How the definition helps.** Take a degree-d form f over L in m &gt; d variables, and write each variable in a basis of L over K (our own). Its norm is a degree-nd form over K in nm &gt; nd variables, with n = \[L : K\], so it has a nonzero zero. At the matching nonzero tuple over L, f has norm zero, so f vanishes there.

**Wikipedia:** [Quasi-algebraically closed field](https://en.wikipedia.org/wiki/Quasi-algebraically_closed_field). It says: “Any algebraic extension of a quasi-algebraically closed field is quasi-algebraically closed.”

**Sources:**

- [Serge Lang, On Quasi Algebraic Closure (1952)](https://doi.org/10.2307/1969785)

### Pseudo-algebraically closed fields split every central simple algebra

**Remember:** Every geometrically integral variety over a PAC field has a K-point, splitting every Severi–Brauer variety.

*Makes the theorem clean to state or prove.* Rank \#12016. MSC 12E30 (Field arithmetic). arXiv math.NT, math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A variety over a field K is geometrically integral if it stays irreducible and reduced over an algebraic closure of K. The field K is pseudo-algebraically closed if every geometrically integral variety over K has a point with coordinates in K.

**Problem.** Over a pseudo-algebraically closed field K, every finite-dimensional simple algebra with centre K is a matrix algebra over K. Equivalently, the Brauer group of K, which classifies these algebras, is trivial.

**How the definition helps.** Each such algebra has a Severi–Brauer variety, which has a point with coordinates in K exactly when the algebra is a matrix algebra. Over an algebraic closure this variety becomes projective space, so it is geometrically integral and the defining property gives a point.

**Wikipedia:** [Pseudo algebraically closed field](https://en.wikipedia.org/wiki/Pseudo_algebraically_closed_field). It says: “The Brauer group of a PAC field is trivial, as any Severi–Brauer variety has a rational point.”

**Sources:** none listed.

### Pseudo-finite fields inherit norm surjectivity from finite fields

**Remember:** An infinite field obeying all first-order laws of finite fields inherits surjective norm maps automatically.

*True by definition. Confidence: medium.* Rank \#13020. MSC 12E30 (Field arithmetic). arXiv math.LO, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A first-order sentence about fields is a statement that quantifies only over field elements. A pseudo-finite field is an infinite field that satisfies every first-order sentence that holds in all finite fields.

**Problem.** The norm from every finite extension of a pseudo-finite field is onto the nonzero elements of the base field.

**How the definition helps.** For a fixed degree, norm surjectivity in all extensions of that degree is one first-order sentence, since irreducibility and the norm as a determinant are expressible (our own). It holds in finite fields, so it holds here. Pseudo-finite fields are perfect, so the primitive element theorem makes every finite extension simple and covered (our own).

**Wikipedia:** [Pseudo-finite field](https://en.wikipedia.org/wiki/Pseudo-finite_field). It says: “an infinite model of the first-order theory of finite fields.”

**Sources:**

- [James Ax, The Elementary Theory of Finite Fields (1968)](https://doi.org/10.2307/1970573)

### The Krull topology matches closed subgroups to all intermediate fields

**Remember:** Topologizing Gal(L/K) by finite-layer stabilizers Gal(L/E) restores the Galois bijection for infinite extensions.

*Rules out counterexamples.* Rank \#1442. MSC 12F10 (Separable extensions, Galois theory), 20E18. arXiv math.AC, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a Galois extension L/K, possibly infinite, the Krull topology on Gal(L/K) has basic open subgroups Gal(L/E), for each finite subextension E. A subgroup H is closed when it contains every automorphism that agrees on each finite subextension with some member of H.

**Problem.** The intermediate fields of L/K correspond one to one with the closed subgroups of Gal(L/K) in the Krull topology. Under this correspondence, finite subextensions match open subgroups.

**How the definition helps.** A subgroup and its closure fix the same elements, since each element lies in a finite subextension (our own). So only closed subgroups are recovered from fixed fields: in Gal(𝔽̄ₚ/𝔽ₚ), the powers of Frobenius form a proper dense subgroup fixing only 𝔽ₚ (our own). The infinite Galois correspondence recovers every closed subgroup and matches open ones with finite subextensions.

**nLab:** [Galois theory](https://ncatlab.org/nlab/show/Galois+theory). It says: “correspond bijectively to the closed subgroups of”

**Sources:**

- [Hendrik Lenstra, Galois theory for schemes, Mathematisch Instituut, Universiteit van Amsterdam (1985; electronic third edition, Leiden, 2008), Section 2.1](https://websites.math.leidenuniv.nl/algebra/GSchemes.pdf)
- [Wolfgang Krull, Galoissche Theorie der unendlichen algebraischen Erweiterungen, Mathematische Annalen 100 (1928) 687–698](https://doi.org/10.1007/BF01448872)

### Geometrically reduced separability survives arbitrary base change

**Remember:** Defining K/k separable when K ⊗<sub>k</sub> k′ has no nilpotents for every k′/k makes separability base-change invariant.

*True by definition.* Rank \#9137. MSC 12F10 (Separable extensions, Galois theory), 13B40. arXiv math.NT, math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** Call a finite extension K of k separable when the ring K ⊗ₖ k′ is reduced for every field extension k′ of k. Reduced means that the ring has no nonzero nilpotent elements.

**Problem.** Let K be a finite separable extension of k, and let k′ be any extension field of k. Then K ⊗ₖ k′ is a finite product of finite separable extensions of k′.

**How the definition helps.** K ⊗ₖ k′ is reduced and finite over k′, so it is a product of fields (our own). For a further extension k″, each factor tensored with k″ is a factor of the reduced ring K ⊗ₖ k″, so each factor passes the same test (our own). The work is Stacks Lemma 10.44.2, which matches this test with the distinct-root definition.

**Paper or page:** [Lemma 10.44.2.](https://stacks.math.columbia.edu/tag/030W). It says: “K is geometrically reduced over k.”

**Sources:** none listed.

### Separability makes the trace bilinear pairing nondegenerate

**Remember:** The trace pairing (x, y) ↦ Tr<sub>L/K</sub>(xy) is nondegenerate on a finite extension L/K exactly when L/K is separable.

*Rules out counterexamples.* Rank \#9867. MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a finite field extension L/K, the trace of an element z of L is the trace of the K-linear map multiply-by-z on L. The trace pairing sends x and y to the trace of xy.

**Problem.** The trace pairing (x, y) ↦ trace of xy is nondegenerate exactly when L is separable over K. Nondegenerate means that each nonzero x has some y with trace of xy nonzero.

**How the definition helps.** If some z has nonzero trace, each nonzero x pairs nontrivially with y = z/x. If the trace map is zero, every pairing is zero. The trace criterion says the trace map is not identically zero exactly when L/K is separable (our own). Over 𝔽₂(t), multiplication by a + b√t has diagonal entries a, a in the basis 1, √t, so its trace 2a is 0 (our own).

**Paper or page:** [Lemma 9.20.7.](https://stacks.math.columbia.edu/tag/0BIL). It says: “L/K is separable, Traceₗ⁄ₖ is not identically zero, and the trace pairing Qₗ⁄ₖ is nondegenerate.”

**Sources:** none listed.

### Adjoining all p<sup>n-th</sup> roots builds the universal perfect closure

**Remember:** Collecting all α in k̄ with α<sup>p<sup>n</sup></sup> ∈ k builds the smallest perfect field over k, extending maps uniquely.

*True by definition.* Rank \#11709. MSC 12F15 (Inseparable field extensions). arXiv math.NT, math.AC. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let k be a field of characteristic p &gt; 0, with a fixed algebraic closure. The perfect closure of k is the set of elements x of the algebraic closure with x<sup>(pⁿ)</sup> in k for some n ≥ 0.

**Problem.** Every homomorphism between fields of characteristic p extends uniquely to a homomorphism between their perfect closures.

**How the definition helps.** Each x in the perfect closure is the only pⁿth root of an element a of k, because x ↦ xᵖ is injective (our own). So an extension of a map φ must send x to the pⁿth root of φ(a), which makes it unique (our own). This rule respects sums and products because x ↦ xᵖ does (our own). The work is Stacks Lemma 10.45.4, which shows this is the unique perfect, purely inseparable extension.

**Paper or page:** [Lemma 10.45.4.](https://stacks.math.columbia.edu/tag/046W). It says: “The field extension k′/k is unique up to unique isomorphism.”

**Sources:** none listed.

### Regular extensions remain integral domains under algebraic base change

**Remember:** An extension L/k is regular when L ⊗<sub>k</sub> k̄ is a domain, preserving irreducibility after arbitrary base change.

*True by definition.* Rank \#12464. MSC 12F20 (Transcendental field extensions). arXiv math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A field extension L/k is regular if L ⊗ₖ k̄ is an integral domain, where k̄ is an algebraic closure of k.

**Problem.** For a regular extension L of k and any field extension E of k, E ⊗ₖ L is a domain.

**How the definition helps.** The ring E ⊗ₖ L lies inside Ē ⊗ₖ L, where Ē is an algebraic closure of E (our own). That ring is the tensor product over k̄ of the two domains Ē and k̄ ⊗ₖ L (our own). A tensor product of two domains over an algebraically closed field is a domain (our own). The cited lemma proves the claim for every domain E over k, not only for fields.

**Wikipedia:** [Regular extension](https://en.wikipedia.org/wiki/Regular_extension). It says: “or equivalently, L ⊗ₖ k̄ is an integral domain when k̄ is the algebraic closure of k”

**Paper or page:** [Lemma 10.49.3.](https://stacks.math.columbia.edu/tag/0FWF), [Lemma 10.49.4.](https://stacks.math.columbia.edu/tag/09P9). It says: “Let k be a field. Let S be a geometrically integral k-algebra. Let R be a k-algebra and an integral domain. Then R ⊗ₖ S is an integral domain.”

**Sources:** none listed.

### Generic polynomials parameterize all Galois extensions with a given group

**Remember:** A G-generic polynomial over F(t<sub>1</sub>, …, t<sub>n</sub>) has group G and specializes to every G-extension over F.

*True by definition.* Rank \#12498. MSC 12F12 (Inverse Galois theory). arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A generic polynomial for a finite group G over a field F is a monic polynomial P ∈ F(t<sub>1</sub>, …, t<sub>n</sub>)\[x\] with Galois group G over F(t<sub>1</sub>, …, t<sub>n</sub>) such that every Galois extension L/K (for K ⊃ F) with group G is the splitting field of some specialization of P in K.

**Problem.** Constructing a generic polynomial for G over ℚ solves the inverse Galois problem for G over ℚ and simultaneously classifies all G-extensions; every subgroup of S<sub>5</sub> has one, whereas C<sub>8</sub> does not.

**How the definition helps.** A single universal family compresses infinitely many Galois extensions into n free parameters, turning existence into picking a specialization over a Hilbertian field (our own). Conversely, Noether's problem and Lenstra's obstruction show why C<sub>8</sub> resists any rational parametrization (our own).

**Wikipedia:** [Generic polynomial](https://en.wikipedia.org/wiki/Generic_polynomial). It says: “The existence, and especially the construction, of a generic polynomial for a given Galois group provides a complete solution to the inverse Galois problem for that group.”

**Sources:**

- C. U. Jensen, A. Ledet, and N. Yui, Generic Polynomials: Constructive Aspects of the Inverse Galois Problem, MSRI 45 (2002)

### Separating transcendence bases isolate a separable algebraic top step

**Remember:** A separating transcendence basis S makes K/k(S) separable algebraic, splitting finitely generated fields cleanly.

*Rules out counterexamples.* Rank \#12670. MSC 12F20 (Transcendental field extensions). arXiv math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let K/k be a finitely generated field extension. A separating transcendence basis is an algebraically independent subset S of K such that K is separable and algebraic over the rational function field k(S).

**Problem.** If a finitely generated field extension admits a separating transcendence basis, one separable element suffices to generate the extension over the resulting rational function field.

**How the definition helps.** Then K is finite and separable over k(S), so the primitive element theorem gives one separable generator. Without separability this fails: tᵖ alone is a transcendence basis of 𝔽ₚ(t) over 𝔽ₚ, but t is a repeated root of Xᵖ − tᵖ (our own). No element that is separable over 𝔽ₚ(tᵖ) generates 𝔽ₚ(t) (our own).

**Paper or page:** [Lemma 10.42.3.](https://stacks.math.columbia.edu/tag/030Q). It says: “K = k(x₁, …, xᵣ₊₁), and xᵣ₊₁ is separable over k(x₁, …, xᵣ).”

**Sources:** none listed.

### A p-basis supplies differential coordinates in characteristic p

**Remember:** A p-basis of K/k has monomials of degree &lt; p spanning K over k(K<sup>p</sup>), giving a free basis for Kähler differentials.

*Rules out counterexamples.* Rank \#12890. MSC 12F15 (Inseparable field extensions). arXiv math.AC. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a field extension K/k of characteristic p &gt; 0, let E be the field generated by k and the pth powers of K. A subset B of K is a p-basis when every element of K is uniquely an E-combination of monomials in B with exponents below p.

**Problem.** The differentials db of the elements b of a p-basis form a basis of Ω(K/k), the K-vector space of differentials of K over k.

**How the definition helps.** Unique expansions let us differentiate in each element of B independently, and every element of E has derivative zero. So the differentials of B are independent and span (our own). Without uniqueness this fails: adding tᵖ to t still generates 𝔽ₚ(t), but tᵖ has differential zero (our own).

**Paper or page:** [Power Towers: Purely Inseparable Galois Theory and Foliations in Positive Characteristic](https://arxiv.org/abs/2510.06058). It says: “dxᵢ is a basis of the K-vector space Ω(K/k).”

**Sources:**

- [Przemysław Grabowski, Power Towers: Purely Inseparable Galois Theory and Foliations in Positive Characteristic (2025), Lemma 2.16](https://arxiv.org/abs/2510.06058)

### Group cohomology states Hilbert's Theorem 90 for every Galois group

**Remember:** Quotienting crossed homomorphisms G → L<sup>×</sup> by coboundaries turns Hilbert 90 into H¹(G, L<sup>×</sup>) = 1 for all Galois G.

*Makes the theorem clean to state or prove.* Rank \#894. MSC 12G05 (Galois cohomology), 20J06. arXiv math.NT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let a group G act on a field L by automorphisms. A cocycle is a map f: G → L× with f(στ) = f(σ)·σ(f(τ)) for all σ and τ in G. The first cohomology group H¹(G, L×) is the group of cocycles modulo those of the form σ ↦ σ(b)/b with b in L×.

**Problem.** For a finite Galois extension L/K with group G, H¹(G,L×) is trivial. If σ generates G, every element of norm 1 equals σ(b)/b for some b ∈ L×.

**How the definition helps.** By independence of characters, a cocycle f has some c in L with b = Σ f(τ)·τ(c) nonzero, summed over τ in G (our own). The cocycle rule gives σ(b) = b/f(σ), so f is the trivial cocycle σ ↦ σ(a)/a with a = 1/b (our own). For cyclic G with generator σ, the values f(σ) of cocycles are exactly the elements of norm 1 (our own). So the second claim is the first claim for cyclic G.

**Wikipedia:** [Hilbert's Theorem 90](https://en.wikipedia.org/wiki/Hilbert%27s_Theorem_90). It says: “the first cohomology group of G, with coefficients in the multiplicative group of L, is trivial”

**Sources:**

- [Emmy Noether, Der Hauptgeschlechtssatz für relativ-galoissche Zahlkörper, Mathematische Annalen 108 (1933)](https://doi.org/10.1007/BF01452845)
- [David Hilbert, Die Theorie der algebraischen Zahlkörper, Jahresbericht der Deutschen Mathematiker-Vereinigung 4 (1897)](http://resolver.sub.uni-goettingen.de/purl?GDZPPN002115344)

### Defining the Brauer group as Galois H² makes every class torsion

**Remember:** Viewing Br(K) as continuous H²(G<sub>K</sub>, K<sub>s</sub><sup>×</sup>) pulls each class from a finite quotient, making every class torsion.

*True by definition.* Rank \#2291. MSC 12G05 (Galois cohomology), 16K50, 20J06. arXiv math.NT, math.RA. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let G be the absolute Galois group of a field K, the Galois group of a separable closure Kₛ over K. The cohomological Brauer group of K is the continuous cohomology group H²(G, Kₛ×).

**Problem.** For every field K, the cohomological Brauer group of K is a torsion group: every element has finite order.

**How the definition helps.** Each class of continuous cohomology comes from a finite quotient Gal(L/K) of G, with coefficients L× (our own). Positive-degree cohomology of a finite group of order n is killed by n, so each class is torsion (our own). The comparison theorem identifies this group with classes of central simple algebras (our own).

**Wikipedia:** [Brauer group](https://en.wikipedia.org/wiki/Brauer_group). It says: “For an arbitrary field K, the Brauer group can be expressed in terms of Galois cohomology as follows: Br K ≅ H²(K, Gₘ),”

**Paper or page:** [Etale Cohomology, Lemma 59.57.6](https://stacks.math.columbia.edu/tag/0DV3). It says: “Let G be a profinite topological group. Then Hⁱ(G, M) is torsion for i &gt; 0 and any G-module M”

**Sources:**

- [Jean-Pierre Serre, Local Fields, Graduate Texts in Mathematics 67, Springer (1979)](https://doi.org/10.1007/978-1-4757-5673-9)
- [Jean-Pierre Serre, Galois Cohomology, Springer (1997)](https://doi.org/10.1007/978-3-642-59141-9)

### Nonabelian Galois H¹ classifies twisted forms by 1-cocycle automorphisms

**Remember:** Quotient continuous 1-cocycles G<sub>K</sub> → Aut(X) by coboundaries; H¹(K, Aut(X)) bijects all K-forms of X.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#3398. MSC 12G05 (Galois cohomology), 14L15. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a nonabelian group A acted on continuously by a Galois group G = Gal(K<sup>sep</sup>/K), the pointed set H<sup>1</sup>(G, A) consists of continuous 1-cocycles σ ↦ a\_σ obeying a<sub>στ</sub> = a\_σ · σ(a\_τ), modulo equivalence a'\_σ = b⁻¹ a\_σ σ(b).

**Problem.** For an algebraic object X over K (such as a central simple algebra, quadratic form, or Albert algebra), the set of K-isomorphism classes of K-forms of X that become isomorphic to X over K<sup>sep</sup> is in canonical bijection with H<sup>1</sup>(G<sub>K</sub>, Aut(X<sub>K<sup>sep</sup></sub>)).

**How the definition helps.** Any K<sup>sep-isomorphism</sup> φ: X<sub>K<sup>sep</sup></sub> → Y<sub>K<sup>sep</sup></sub> fails to be G-equivariant by the 1-cocycle a\_σ = φ⁻¹ ∘ σ(φ), and changing φ alters a\_σ by a coboundary (our own). Thus H<sup>1</sup> turns classification of twisted forms into computing one cohomology set (our own). The hard work is Galois descent: proving that every continuous 1-cocycle actually arises from a K-form Y (our own).

**Wikipedia:** [Nonabelian cohomology](https://en.wikipedia.org/wiki/Nonabelian_cohomology). It says: “In mathematics, a nonabelian cohomology is any cohomology with coefficients in a nonabelian group, a sheaf of nonabelian groups or even in a topological space. If homology is thought of as the abelianization of homotopy (cf. Hurewicz theorem), then the nonabelian cohomology may be thought of as a dual of homotopy groups.”

**Sources:**

- Serre, Galois Cohomology (1997)

### Inflation and restriction link tower Galois cohomology in a five-term sequence

**Remember:** Pull back cocycles along G → G/N and restrict to N; inflation and restriction fit into one exact sequence.

*True by definition.* Rank \#3967. MSC 12G05 (Galois cohomology), 20J06. arXiv math.NT, math.GR. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a normal closed subgroup N of a Galois group G acting on a discrete G-module A, inflation pulls cocycles on G/N with values in A<sup>N</sup> back to G, while restriction restricts cocycles from G to N.

**Problem.** Inflation and restriction fit into the five-term exact sequence 0 → H<sup>1</sup>(G/N, A<sup>N</sup>) → H<sup>1</sup>(G, A) → H<sup>1</sup>(N, A)<sup>G/N</sup> → H<sup>2</sup>(G/N, A<sup>N</sup>) → H<sup>2</sup>(G, A).

**How the definition helps.** Because cocycles on G/N depend only on cosets of N and land in N-invariants, their restriction to N vanishes identically, giving exactness at H<sup>1</sup>(G, A) by direct cocycle calculation (our own). The sequence splits Galois cohomology of a field tower K ⊂ L ⊂ M into base and fiber parts—for example computing relative Brauer groups Br(L/K) = ker(Br(K) → Br(L)) directly (our own). The work goes into constructing the transgression map H<sup>1</sup>(N, A)<sup>G/N</sup> → H<sup>2</sup>(G/N, A<sup>N</sup>) from the Hochschild–Serre spectral sequence.

**Wikipedia:** [Inflation-restriction exact sequence](https://en.wikipedia.org/wiki/Inflation-restriction_exact_sequence). It says: “Specifically, let G be a group, N a normal subgroup, and A an abelian group which is equipped with an action of G. The quotient group G/N acts on A<sup>N</sup> = { a ∈ A : na = a for all n ∈ N }. Then the inflation-restriction exact sequence is: 0 → H<sup>1</sup>(G/N, A<sup>N</sup>) → H<sup>1</sup>(G, A) → H<sup>1</sup>(N, A)<sup>G/N</sup> → H<sup>2</sup>(G/N, A<sup>N</sup>) → H<sup>2</sup>(G, A).”

**Sources:**

- Serre, Local Fields (1979)
- Neukirch, Schmidt, Wingberg, Cohomology of Number Fields (2008)

### The Kummer sequence turns Kummer theory into one long exact sequence

**Remember:** Taking Galois cohomology of 1 → μ<sub>m</sub> → K<sub>s</sub><sup>×</sup> → K<sub>s</sub><sup>×</sup> → 1 yields K<sup>×</sup>/(K<sup>×</sup>)<sup>m</sup> ≅ H¹(K, μ<sub>m</sub>) via Hilbert 90.

*Makes the theorem clean to state or prove.* Rank \#4765. MSC 12G05 (Galois cohomology), 11R34, 20J06. arXiv math.NT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let K be a field with separable closure Kₛ, and let m ≥ 1 be nonzero in K. Let μₘ be the group of mth roots of unity in Kₛ. The Kummer sequence is the exact sequence 1 → μₘ → Kₛ× → Kₛ× → 1, where the second map raises to the mth power.

**Problem.** For every such K and m, K×/(K×)ᵐ is isomorphic to the Galois cohomology group H¹(K, μₘ), with no root-of-unity hypothesis on K. If μₘ lies in K, every cyclic extension of K of degree dividing m is generated by an mth root of an element of K.

**How the definition helps.** The long exact sequence in Galois cohomology gives K×/(K×)ᵐ ≅ H¹(K, μₘ), because Hilbert 90 says H¹(K, Kₛ×) = 0. If μₘ ⊂ K, the action on μₘ is trivial, so classes are continuous characters into μₘ, and their kernels give the cyclic extensions (our own).

**Wikipedia:** [Kummer theory](https://en.wikipedia.org/wiki/Kummer_theory). It says: “By Hilbert's Theorem 90 H¹(L, K̄×) = 0, and hence we get an isomorphism δ: L×/(L×)ᵐ → H¹(L, K̄×\[m\]).”

**Sources:**

- [Jean-Pierre Serre, Local Fields, Graduate Texts in Mathematics 67, Springer (1979)](https://doi.org/10.1007/978-1-4757-5673-9)
- [Jean-Pierre Serre, Galois Cohomology, Springer (1997)](https://doi.org/10.1007/978-3-642-59141-9)

### Coinduced Galois modules turn subgroup cohomology into base-field cohomology

**Remember:** Define Coind<sub>H</sub><sup>G</sup>(M) as H-equivariant maps G → M; Shapiro's lemma equates its G-cohomology with H<sup>n</sup>(H, M).

*True by definition.* Rank \#4840. MSC 12G05 (Galois cohomology), 20J06. arXiv math.NT, math.KT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a closed subgroup H of a profinite Galois group G and a discrete H-module M, the coinduced module Coind<sub>H</sub><sup>G</sup>(M) consists of continuous H-equivariant maps f: G → M, with G acting by right translation.

**Problem.** Shapiro's lemma gives canonical isomorphisms H<sup>n</sup>(G, Coind<sub>H</sub><sup>G</sup>(M)) ≅ H<sup>n</sup>(H, M) for every n ≥ 0.

**How the definition helps.** Evaluating at 1 ∈ G yields a natural adjunction Hom<sub>G</sub>(P, Coind<sub>H</sub><sup>G</sup>(M)) ≅ Hom<sub>H</sub>(P, M), so any projective G-resolution of ℤ is also a projective H-resolution and computes the exact same cohomology groups (our own). In Galois theory, Shapiro's lemma immediately identifies H<sup>n</sup>(K, Res<sub>L/K</sub> G<sub>m</sub>) with H<sup>n</sup>(L, G<sub>m</sub>) and proves vanishing on induced modules (our own). The work is checking exactness of the coinduction functor so derived functors match (our own).

**Wikipedia:** [Shapiro's lemma](https://en.wikipedia.org/wiki/Shapiro%27s_lemma). It says: “In mathematics, especially in the areas of abstract algebra dealing with group cohomology or relative homological algebra, Shapiro's lemma, also known as the Eckmann–Shapiro lemma, relates extensions of modules over one ring to extensions over another, especially the group ring of a group and of a subgroup. It thus relates the group cohomology with respect to a group to the cohomology with respect to a subgroup.”

**Sources:**

- Serre, Galois Cohomology (1997)

### Primary p-cohomological dimension bounds field cohomology via Sylow subgroups

**Remember:** Define cd<sub>p</sub>(G<sub>K</sub>) by vanishing of p-primary torsion cohomology; Sylow pro-p subgroups control global field cd.

*True by definition. Confidence: medium.* Rank \#5751. MSC 12G10 (Cohomological dimension of fields), 20J06. arXiv math.NT, math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a prime p and profinite Galois group G = G<sub>K</sub>, the p-cohomological dimension cd<sub>p</sub>(G) is the smallest integer n (or ∞) such that H<sup>i</sup>(G, A)(p) = 0 for all i &gt; n and all discrete torsion G-modules A; the cohomological dimension is cd(G) = sup<sub>p</sub> cd<sub>p</sub>(G).

**Problem.** For any Sylow pro-p subgroup G<sub>p</sub> of G, cd<sub>p</sub>(G) = cd<sub>p</sub>(G<sub>p</sub>); moreover, by Serre's theorem, every open subgroup H of a torsion-free profinite group G has cd<sub>p</sub>(H) = cd<sub>p</sub>(G).

**How the definition helps.** Splitting torsion cohomology into p-primary parts lets corestriction–restriction kill prime-to-p degrees, reducing cd<sub>p</sub>(G) directly to Sylow pro-p subgroups and to test modules of order p (our own). Thus cd<sub>p</sub>(K) behaves predictably under finite field extensions—for instance distinguishing formally real fields (cd<sub>2</sub> = ∞, since G\_ℝ = ℤ/2ℤ has 2-torsion) from non-real fields (our own). The deep work is Serre's theorem equating cd<sub>p</sub>(H) and cd<sub>p</sub>(G) when G has no p-torsion (our own).

**Wikipedia:** [Cohomological dimension](https://en.wikipedia.org/wiki/Cohomological_dimension). It says: “In abstract algebra, cohomological dimension is an invariant of a group which measures the homological complexity of its representations. It has important applications in geometric group theory, topology, and algebraic number theory.”

**Sources:**

- Serre, Galois Cohomology (1997)

### Cohomological dimension one makes finite division rings commutative

**Remember:** Bounding cd(G<sub>K</sub>) ≤ 1 kills H²(G<sub>K</sub>, K<sub>s</sub><sup>×</sup>) = Br(K), forcing finite division rings to be commutative.

*True by definition.* Rank \#6287. MSC 12G10 (Cohomological dimension of fields), 16K20, 12G05. arXiv math.NT, math.RA. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A profinite group G has cohomological dimension at most n if Hᵏ(G, M) = 0 for every k &gt; n and every discrete torsion G-module M. A field has the cohomological dimension of its absolute Galois group.

**Problem.** A finite field has cohomological dimension 1, so its Brauer group, which classifies the finite-dimensional division algebras with that centre, is 0. Hence every finite division ring is commutative, which is Wedderburn's little theorem.

**How the definition helps.** Each unit of an algebraic closure of a finite field has finite order, so dimension one kills their H², the Brauer group (our own). A finite division ring is a central division algebra over its centre, a finite field, so it equals its centre (our own). The work is showing that the absolute Galois group of a finite field, the profinite integers Ẑ, has dimension one (our own).

**Wikipedia:** [Cohomological dimension](https://en.wikipedia.org/wiki/Cohomological_dimension), [Brauer group](https://en.wikipedia.org/wiki/Brauer_group). It says: “Every finite field has absolute Galois group isomorphic to Ẑ and so has cohomological dimension 1.”

**Sources:**

- [Jean-Pierre Serre, Local Fields, Graduate Texts in Mathematics 67, Springer (1979)](https://doi.org/10.1007/978-1-4757-5673-9)
- [Jean-Pierre Serre, Galois Cohomology, Springer (1997)](https://doi.org/10.1007/978-3-642-59141-9)

### Norm-quotient H⁰ splices group homology and cohomology into Tate's sequence

**Remember:** Replace H<sup>0</sup>(G, M) by M<sup>G</sup> / N<sub>G</sub>(M) to splice homology and cohomology into one doubly infinite exact sequence.

*True by definition.* Rank \#6981. MSC 12G05 (Galois cohomology), 11S25. arXiv math.NT, math.KT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a finite Galois group G acting on a G-module M, the norm map N<sub>G</sub>(m) = ∑<sub>g ∈ G</sub> gm maps coinvariants M<sub>G</sub> into invariants M<sup>G</sup>. Tate cohomology sets Ĥ<sup>0</sup>(G, M) = M<sup>G</sup> / N<sub>G</sub>(M) and Ĥ<sup>−1</sup>(G, M) = ker(N<sub>G</sub>)/I<sub>G</sub> M, matching H<sup>n</sup> for n ≥ 1 and H<sub>−n−1</sub> for n ≤ −2.

**Problem.** Every short exact sequence of G-modules induces a doubly infinite long exact sequence of Tate cohomology groups, and Ĥ<sup>0</sup>(Gal(L/K), L<sup>×</sup>) = K<sup>×</sup> / N<sub>L/K</sub>(L<sup>×</sup>) directly encodes the norm index.

**How the definition helps.** Replacing raw invariants M<sup>G</sup> by the norm quotient M<sup>G</sup> / N<sub>G</sub>(M) forces Ĥ<sup>n</sup> to vanish on induced modules in all integer degrees n ∈ ℤ, enabling dimension shifting both upward and downward (our own). Splicing the homology and cohomology sequences through the norm map turns class field theory's norm group K<sup>×</sup>/N(L<sup>×</sup>) into a degree-0 cohomology group (our own). The work is building a complete resolution extending both left and right (our own).

**Wikipedia:** [Tate cohomology group](https://en.wikipedia.org/wiki/Tate_cohomology_group). It says: “In mathematics, Tate cohomology groups are a slightly modified form of the usual cohomology groups of a finite group that combine homology and cohomology groups into one sequence. They were introduced by John Tate (1952, p. 297), and are used in class field theory.”

**Sources:**

- Serre, Local Fields (1979)

### Tate twists distinguish Galois modules by Frobenius weights q<sup>n</sup>

**Remember:** Twisting ℤ\_ℓ by the nth power of the cyclotomic character multiplies Frobenius eigenvalues by q<sup>n</sup> on ℤ\_ℓ(n).

*True by definition. Confidence: medium.* Rank \#12191. MSC 12G05 (Galois cohomology), 11F80, 14F20. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let K be a field with separable closure K<sup>sep</sup> and Galois group G<sub>K</sub>, and let ℓ be a prime different from the characteristic of K. The module ℤ<sub>ℓ</sub>(1) is the group of sequences (ζ₁, ζ₂, …) of roots of unity in K<sup>sep</sup> in which ζ₁ has order dividing ℓ and the ℓ-th power of ζₙ₊₁ is ζₙ. It is the Tate module of the multiplicative group. G<sub>K</sub> acts on it through the ℓ-adic cyclotomic character χ: σ(ζ) = ζ<sup>χ(σ)</sup>. For an integer n, ℤ<sub>ℓ</sub>(n) is ℤ<sub>ℓ</sub> with σ acting as multiplication by χ(σ)ⁿ.

**Problem.** Let k be a finite field with q elements, where ℓ does not divide q. The Frobenius automorphism x ↦ x<sup>q</sup> acts on ℤ<sub>ℓ</sub>(n) as multiplication by qⁿ. So for n ≠ 0 it fixes no nonzero element, and ℤ<sub>ℓ</sub>(m) and ℤ<sub>ℓ</sub>(n) are isomorphic Galois modules only for m = n. For n ≠ 0 the continuous cohomology group H¹(k, ℤ<sub>ℓ</sub>(n)) is ℤ<sub>ℓ</sub>/(qⁿ − 1), a finite cyclic group, while H¹(k, ℤ<sub>ℓ</sub>) = ℤ<sub>ℓ</sub> is infinite. For n = 1 it is the ℓ-part of the group k<sup>×</sup> of nonzero elements. For q = 7 and ℓ = 3 the orders for n = 1, 2, 3 are 3, 3 and 9.

**How the definition helps.** The twist records how the Galois group scales the roots of unity. The Frobenius F raises each root of unity to the power q. So it acts on ℤ<sub>ℓ</sub>(1) as multiplication by q, and on ℤ<sub>ℓ</sub>(n) as multiplication by qⁿ. F generates the absolute Galois group of k as a topological group. For such a group and a finitely generated ℤ<sub>ℓ</sub>-module M, H⁰ is the kernel of F − 1 on M and continuous H¹ is the cokernel. On ℤ<sub>ℓ</sub>(n) the map F − 1 is multiplication by qⁿ − 1, which gives all the claims (our own account). The work is in these two facts about finite fields.

**Wikipedia:** [Tate module](https://en.wikipedia.org/wiki/Tate_module). It says: “When the abelian group A is the group of roots of unity in a separable closure K<sup>s</sup> of K, the p-adic Tate module of A is sometimes referred to as the Tate module (where the choice of p and K are tacitly understood). It is a free rank one module over Zₚ with a linear action of the absolute Galois group G<sub>K</sub> of K.”

**Sources:**

- [J.-P. Serre, Local Fields, Graduate Texts in Mathematics 67, Springer, 1979](https://doi.org/10.1007/978-1-4757-5673-9)

### Elementary differential extensions prove exp(−x²) has no elementary integral

**Remember:** Modeling elementary functions by finite towers of algebraic, log, and exp steps makes Liouville's criterion exact.

*Makes the theorem clean to state or prove.* Rank \#2352. MSC 12H05 (Differential algebra), 26A36. arXiv math.AC, math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A differential field is a field F with an additive map f ↦ f′ such that (fg)′ = f′g + fg′. Its constants are the elements with f′ = 0. An elementary extension of F is reached from F in finitely many steps. Each step adjoins one element t that is algebraic over the field so far, or a logarithm (t′ = u′/u) or an exponential (t′ = u′t) of an element u of the field so far. An elementary function is an element of an elementary extension of the field ℂ(x) of rational functions with the usual derivative.

**Problem.** Liouville's theorem, in Rosenlicht's form: let F be a differential field of characteristic 0, and let f in F have an antiderivative in an elementary extension of F with the same constants. Then f = v′ + ∑ cᵢuᵢ′/uᵢ for some v and nonzero uᵢ in F and constants cᵢ of F. So for rational functions f and g with g not constant, f·exp(g) has an elementary antiderivative exactly when f = a′ + ag′ for a rational function a. For exp(−x²) this asks for 1 = a′ − 2xa, which has no rational solution.

**How the definition helps.** Without the definition, 'no closed form' means nothing, because the allowed steps are not fixed; with it, the claim is about a tower of fields. With F = ℂ(x, t) and t = exp(−x²), comparing the terms of degree 1 in t reduces the theorem to 1 = a′ − 2xa (our own summary). A pole of a of order k gives a′ a pole of order k + 1 that 2xa cannot cancel, so a is a polynomial; if a ≠ 0, 2xa has larger degree than a′ (our own). The work is Liouville's theorem, proved by Liouville in the 1830s; Rosenlicht gave an algebraic proof by induction on the steps.

**Wikipedia:** [Liouville's theorem (differential algebra)](https://en.wikipedia.org/wiki/Liouville%27s_theorem_%28differential_algebra%29). It says: “Liouville's theorem states that if an elementary function has an elementary antiderivative, then the antiderivative can be expressed only using logarithms and functions that are involved, in some sense, in the original elementary function.”

**Sources:**

- [M. Rosenlicht, Integration in finite terms, The American Mathematical Monthly 79 (1972), 963–972](https://doi.org/10.1080/00029890.1972.11993166)
- [M. Rosenlicht, Liouville's theorem on functions with elementary integrals, Pacific Journal of Mathematics 24 (1968), 153–161](https://doi.org/10.2140/pjm.1968.24.153)

### Fixing constants in a Picard–Vessiot field preserves solution dimension

**Remember:** Adjoining a fundamental matrix of y′ = Ay without new constants keeps the solution space n-dimensional over C.

*Rules out counterexamples.* Rank \#4916. MSC 12H05 (Differential algebra). arXiv math.AC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let A be an n × n matrix over a differential field K, a field with a derivation. A Picard–Vessiot field for y′ = Ay is generated over K by the entries of an invertible matrix F with F′ = AF. It must add no new constants: its elements of derivative zero are exactly those of K.

**Problem.** In a Picard–Vessiot field for y′ = Ay, the solutions y form a vector space of dimension n over the constants of K.

**How the definition helps.** For any solution y, the vector F⁻¹y has derivative zero, so its entries are constants of K (our own). So y is a constant combination of the n independent columns of F (our own). Without the condition this fails: over ℂ(x), take y′ = 0 and adjoin a transcendental constant c, with F = (c) (our own). Then 1 and c are solutions independent over ℂ, so the dimension is more than 1 (our own).

**Paper or page:** [Differential Central Simple Algebras](https://arxiv.org/abs/2303.12430). It says: “The field of constants C<sub>K</sub>=C<sub>k</sub>.”

**Sources:** none listed.

### Logarithmic pole bounds define regular singularities with algebraic growth

**Remember:** Bound the pole order of the (n − k)-th derivative coefficient by k to guarantee Frobenius series solutions.

*True by definition.* Rank \#5811. MSC 12H20 (Abstract differential equations), 34M35. arXiv math.CA, math.AG. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A singular point z<sub>0</sub> = 0 of a linear ODE u<sup>(n)</sup> + a<sub>1</sub>(z)u<sup>(n−1)</sup> + ⋯ + a<sub>n</sub>(z)u = 0 is a regular singular point if each coefficient a<sub>k</sub>(z) has a pole of order at most k at z = 0, equivalently if the equation is written in the logarithmic operator z·d/dz with analytic coefficients.

**Problem.** Around a regular singular point, every solution has polynomial growth in any small sector, admits a convergent Frobenius power-series (and logarithmic) expansion, and has differential Galois group generated topologically by its monodromy (Schlesinger's theorem).

**How the definition helps.** Rewriting in θ = z·d/dz makes θ(z<sup>ρ</sup>) = ρ z<sup>ρ</sup> preserve the leading exponent ρ, so the lowest term cuts out a finite indicial polynomial for ρ and forces recursive determination of all higher series coefficients (our own). Higher pole orders destroy this balance and allow essential exponential growth like exp(1/z) (our own). The work is proving convergence of the resulting Frobenius series and matching Zariski closure of monodromy to the differential Galois group (our own).

**Wikipedia:** [Regular singular point](https://en.wikipedia.org/wiki/Regular_singular_point). It says: “Then amongst singular points, an important distinction is made between a regular singular point, where the growth of solutions is bounded (in any small sector) by an algebraic function, and an irregular singular point, where the full solution set requires functions with higher growth rates.”

**Sources:**

- Deligne, Équations différentielles à points singuliers réguliers (1970)
- van der Put, Singer, Galois Theory of Linear Differential Equations (2003)

### Liouvillian towers equate closed-form ODE solutions to solvable Galois groups

**Remember:** Adjoin integrals, exponentials, and roots in a tower; Liouvillian solvability matches a solvable Galois component.

*Makes the theorem clean to state or prove.* Rank \#6353. MSC 12H05 (Differential algebra), 12H20. arXiv math.CA, math.AC. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A differential field extension E/F (with the same constants) is Liouvillian if it is built by a finite tower where each step adjoins an algebraic element, an integral (u' ∈ F<sub>i</sub>), or an exponential of an integral (u'/u ∈ F<sub>i</sub>).

**Problem.** Kolchin's theorem states that a Picard–Vessiot extension E/F embeds into a Liouvillian extension if and only if the identity component of its differential Galois group Gal\_∂(E/F) is a solvable linear algebraic group.

**How the definition helps.** Each atomic step has an elementary abelian Galois group—additive 𝔾<sub>a</sub> for an integral, multiplicative 𝔾<sub>m</sub> for an exponential, and finite for an algebraic step—so a Liouvillian tower immediately gives a subnormal series with abelian quotients on the identity component (our own). Conversely, the Lie–Kolchin theorem triangularizes a connected solvable matrix group, turning its filtration into integrals and exponentials (our own).

**Wikipedia:** [Liouvillian function](https://en.wikipedia.org/wiki/Liouvillian_function). It says: “More explicitly, a Liouvillian function is a function of one variable which is the composition of a finite number of algebraic operations (addition, subtraction, multiplication, division, exponentiation, and root extraction) and antiderivatives. It follows directly from the definition that the set of Liouvillian functions is closed under arithmetic operations, composition, and integration. It is also closed under differentiation.”

**Sources:**

- Kaplansky, An Introduction to Differential Algebra (1957)
- van der Put, Singer, Galois Theory of Linear Differential Equations (2003)

### Radical differential ideals make ascending chains of differential varieties stop

**Remember:** Close differential ideals under roots; radical differential ideals obey ACC though K{y} is not Noetherian.

*Rules out counterexamples.* Rank \#7053. MSC 12H05 (Differential algebra), 13N99. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** In a differential ring R, a differential ideal is an ideal I closed under every derivation (a ∈ I ⇒ Da ∈ I). A radical differential ideal is a differential ideal equal to its own radical (a<sup>n</sup> ∈ I ⇒ a ∈ I).

**Problem.** The Ritt–Raudenbush basis theorem states that over a characteristic-zero differential field K, every radical differential ideal in the differential polynomial ring K{y<sub>1</sub>, …, y<sub>n</sub>} is finitely generated as a radical differential ideal.

**How the definition helps.** Ordinary differential ideals fail the ascending chain condition—for example (y<sup>2</sup>, (y')<sup>2</sup>, (y'')<sup>2</sup>, …)—because taking powers traps derivatives (our own). Passing to radical differential ideals kills every nilpotent chain immediately and makes every differential algebraic variety a finite intersection of irreducible components (our own). The hard work is Ritt's characteristic-set induction showing that radical differential ideals satisfy ACC (our own).

**Wikipedia:** [Differential ideal](https://en.wikipedia.org/wiki/Differential_ideal). It says: “In the theory of differential algebra, a differential ideal I in a differential ring R is an ideal which is mapped to itself by each differential operator.”

**Sources:**

- Kolchin, Differential Algebra and Algebraic Groups (1973)
- Ritt, Differential Algebra (1950)

### The Artin–Hasse exponential cancels p-power denominators to gain integrality

**Remember:** Add x<sup>p<sup>k</sup></sup>/p<sup>k</sup> inside exp to form E<sub>p</sub>(x); Dwork's lemma puts all coefficients in ℤ<sub>p</sub>, expanding the disk.

*True by definition.* Rank \#9925. MSC 12H25 (p-adic differential equations), 11S80. arXiv math.NT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a prime p, the Artin–Hasse exponential is the formal power series E<sub>p</sub>(x) = exp(x + x<sup>p</sup>/p + x<sup>p<sup>2</sup></sup>/p<sup>2</sup> + ⋯), modifying the ordinary exponential by adding Frobenius-power terms.

**Problem.** Although exp(x) has p-adic denominators and converges only for \|x\|<sub>p</sub> &lt; p<sup>−1/(p−1)</sup>, the Artin–Hasse exponential E<sub>p</sub>(x) has p-adic integer coefficients in ℤ<sub>p</sub>\[\[x\]\] and converges on the entire open unit disk \|x\|<sub>p</sub> &lt; 1.

**How the definition helps.** Compensating x by ∑<sub>k ≥ 1</sub> x<sup>p<sup>k</sup></sup>/p<sup>k</sup> makes the ratio E<sub>p</sub>(x)<sup>p</sup> / E<sub>p</sub>(x<sup>p</sup>) equal to exp(px), which lies in 1 + pℤ<sub>p</sub>\[\[x\]\] (our own). By Dwork's lemma, a power series f ∈ 1 + xℚ<sub>p</sub>\[\[x\]\] belongs to ℤ<sub>p</sub>\[\[x\]\] precisely when f(x<sup>p</sup>)/f(x)<sup>p</sup> ∈ 1 + pℤ<sub>p</sub>\[\[x\]\], immediately proving integrality and disk convergence (our own). The work goes into proving Dwork's congruence criterion by induction on coefficient degrees (our own).

**Wikipedia:** [Artin–Hasse exponential](https://en.wikipedia.org/wiki/Artin%E2%80%93Hasse_exponential). It says: “In mathematics, specifically in p-adic analysis, the Artin–Hasse exponential, introduced by Emil Artin and Helmut Hasse in 1928, is the power series given by E<sub>p</sub>(x) = exp(x + x<sup>p</sup>/p + x<sup>p<sup>2</sup></sup>/p<sup>2</sup> + x<sup>p<sup>3</sup></sup>/p<sup>3</sup> + ⋯).”

**Sources:**

- Robert, A Course in p-adic Analysis (2000)
- Koblitz, p-adic Numbers, p-adic Analysis, and Zeta-Functions (1984)

### Perfect difference ideals make ascending chains of difference varieties terminate

**Remember:** Closing difference ideals under x·σ(x) ∈ I ⇒ x ∈ I yields the Ritt–Raudenbush ascending chain condition.

*True by definition.* Rank \#12788. MSC 12H10 (Difference algebra). arXiv math.AC, math.LO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A difference field is a field K equipped with an injective endomorphism σ : K → K. An ideal I of the difference polynomial ring K{y<sub>1</sub>, …, y<sub>n</sub>} is a perfect difference ideal if whenever a product of σ-transforms of a polynomial lies in I, the polynomial itself lies in I.

**Problem.** Every ascending chain of perfect difference ideals in K{y<sub>1</sub>, …, y<sub>n</sub>} terminates (the Ritt–Raudenbush basis theorem), so every system of algebraic difference equations is equivalent to a finite subsystem.

**How the definition helps.** Ordinary difference ideals need not be finitely generated because K{y} has infinitely many shifted variables σ<sup>i</sup>(y<sub>j</sub>), but closing under the reflexive-radical rule restores finite-chain termination and a bijection with difference varieties (our own).

**Wikipedia:** [Difference algebra](https://en.wikipedia.org/wiki/Difference_algebra). It says: “One of the basic theorems in difference algebra asserts that every ascending chain of perfect difference ideals in K{y} is finite.”

**Sources:**

- R. M. Cohn, Difference Algebra, Interscience Tracts 17 (1965)
- A. Levin, Difference Algebra, Springer (2008)

### Completing ℚ to ℚ<sub>p</sub> makes Hasse–Minkowski a test one prime at a time

**Remember:** Completing ℚ for the p-adic metric packs all mod-p<sup>k</sup> congruences into one field ℚ<sub>p</sub> for the local-global principle.

*Makes the theorem clean to state or prove.* Rank \#395. MSC 12J25 (Non-Archimedean valued fields), 11E12, 11E08. arXiv math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The field ℚₚ of p-adic numbers is the completion of ℚ for the p-adic distance. Two rationals are close in this distance when their difference is divisible by a high power of p. Precisely, \|pᵏa/b\|ₚ = p⁻ᵏ for integers a and b prime to p, and \|0\|ₚ = 0.

**Problem.** A rational quadratic form has a nonzero rational zero exactly when it has a nonzero zero over ℝ and every ℚₚ. Two rational quadratic forms are equivalent exactly when they are equivalent over each of these fields.

**How the definition helps.** Each ℚₚ records solvability modulo every power of p in one field, so solvability over ℚₚ becomes a single test (our own). The Hasse–Minkowski theorem says that these tests, with the test over ℝ, decide solvability and equivalence over ℚ.

**Wikipedia:** [Hasse–Minkowski theorem](https://en.wikipedia.org/wiki/Hasse%E2%80%93Minkowski_theorem). It says: “in order to determine whether an equation of a certain type has a solution in rational numbers, it is sufficient to test whether it has solutions over complete fields of real and p-adic numbers”

**Sources:**

- [H. Hasse, Über die Darstellbarkeit von Zahlen durch quadratische Formen im Körper der rationalen Zahlen, Journal für die reine und angewandte Mathematik 152 (1923)](https://doi.org/10.1515/crll.1923.152.129)

### Non-discreteness gives the complete classification of local fields

**Remember:** Nondiscrete locally compact Hausdorff fields leave only ℝ, ℂ, finite extensions of ℚ<sub>p</sub>, and 𝔽<sub>q</sub>((t)).

*Rules out counterexamples.* Rank \#1859. MSC 12J10 (Valued fields), 11S85, 54H13. arXiv math.NT. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A local field is a field with a locally compact Hausdorff topology that is not discrete. The field operations, including inversion on nonzero elements, must be continuous for this topology.

**Problem.** Every local field is topologically isomorphic to ℝ, ℂ, a finite extension of some ℚₚ, or a Laurent series field over a finite field.

**How the definition helps.** Without non-discreteness every field counts, since the discrete topology is locally compact (our own). With it, Haar measure, the translation-invariant measure, gives an absolute value that defines the topology. Sorting the resulting complete fields into the four types is the remaining work (our own).

**Wikipedia:** [Local field](https://en.wikipedia.org/wiki/Local_field). It says: “In mathematics, a local field is a locally compact Hausdorff non-discrete topological field.”

**Sources:**

- [André Weil, Basic Number Theory, Springer (1974)](https://doi.org/10.1007/978-3-642-61945-8)

### Valuation rings restrict cleanly across field extensions by intersection

**Remember:** A subring holding x or x⁻¹ for every nonzero x encodes a valuation up to equivalence and restricts by intersection.

*True by definition.* Rank \#3480. MSC 12J20 (General valuation theory for fields). arXiv math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A valuation ring of a field is a subring that contains x or x⁻¹ for each nonzero x in the field. The valuation ring of a valuation is the set of elements of size at most one. Equivalence classes of valuations correspond to valuation rings in this way.

**Problem.** Restricting a valuation from a field L to a subfield K corresponds to intersecting its valuation ring with K. So restrictions compose in towers.

**How the definition helps.** Intersecting with K keeps the defining property, since each nonzero x in K still has x or x⁻¹ in the ring (our own). The intersection holds exactly the elements of K of size at most one, so it is the ring of the restricted valuation. Intersecting in two steps gives the same ring as intersecting at once (our own).

**nLab:** [valuation ring](https://ncatlab.org/nlab/show/valuation+ring). It says: “There is a natural bijective correspondence between equivalence classes of valuations on K and valuation rings in K.”

**Sources:** none listed.

### Defining henselian by unique valuation extension gives conjugates equal values

**Remember:** When K's valuation extends uniquely to K̄, Galois automorphisms preserve it and conjugates share one value.

*True by definition.* Rank \#4043. MSC 12J10 (Valued fields), 13J15. arXiv math.NT, math.AC. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A valued field K is henselian if its valuation extends uniquely, up to equivalence, to an algebraic closure.

**Problem.** Let K be a henselian field with a real-valued valuation v, extended to an algebraic closure. Conjugate elements, which are roots of the same irreducible polynomial over K, have equal values.

**How the definition helps.** For a K-automorphism σ of the algebraic closure, v∘σ also extends the valuation of K, so uniqueness makes v∘σ equivalent to v. The embedding extension theorem gives a σ that carries one conjugate to the other (our own). The equivalence fixes the values on K, and each value has a positive multiple among them, so v∘σ = v (our own).

**Wikipedia:** [Henselian ring](https://en.wikipedia.org/wiki/Henselian_ring). It says: “if and only if v extends uniquely to every finite extension of K”

**Sources:** none listed.

### Square-root and odd-root axioms make real closed field orders unique

**Remember:** In a real closed field the positives are the nonzero squares, so every field embedding preserves the order.

*True by definition.* Rank \#4095. MSC 12J15 (Ordered fields). arXiv math.AC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A real closed field is an ordered field in which every positive element has a square root and every odd-degree polynomial has a root.

**Problem.** Every field embedding between real closed fields preserves their unique orders.

**How the definition helps.** In a real closed field the positive elements are exactly the nonzero squares, so the field alone fixes the order. Every field embedding sends nonzero squares to nonzero squares, so it preserves positivity and the order. Starting from the definition with no proper ordered algebraic extension, the Artin–Schreier theorem supplies the root properties (our own).

**nLab:** [real closed field](https://ncatlab.org/nlab/show/real+closed+field). It says: “In fact, the category of real closed fields and order-preserving field homomorphisms is a full subcategory of the category Field of fields and field homomorphisms.”

**Sources:** none listed.

### Containing x or x⁻¹ forces a valuation ring's ideals to be totally ordered

**Remember:** Requiring x ∈ D or x⁻¹ ∈ D for every nonzero x ∈ F totally orders all ideals of D and makes it local and maximal.

*True by definition.* Rank \#4988. MSC 12J20 (General valuation theory for fields), 13A18, 51C05. arXiv math.AC, math.NT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A subring D of a field F is a valuation ring of F if for every nonzero x ∈ F, at least one of x or x⁻¹ belongs to D.

**Problem.** A domain D is a valuation ring if and only if its ideals are totally ordered by inclusion; moreover, every valuation ring is local and integrally closed, and every local subring of F is dominated by some valuation ring of F.

**How the definition helps.** For any two nonzero elements a, b ∈ D, either a/b ∈ D or b/a ∈ D, so either (a) ⊆ (b) or (b) ⊆ (a), which instantly totally orders all ideals and forces all nonunits into one unique maximal ideal (our own). The same x-or-x⁻¹ dichotomy immediately kills any integral element outside D (our own). The hard work is Chevalley's extension theorem using Zorn's lemma to prove every local subring is dominated by a valuation ring (our own).

**Wikipedia:** [Valuation ring](https://en.wikipedia.org/wiki/Valuation_ring). It says: “In abstract algebra, a valuation ring is an integral domain D such that for every non-zero element x of its field of fractions F, at least one of x or x⁻¹ belongs to D. Another way to characterize the valuation rings of a field F is that valuation rings D of F have F as their field of fractions, and their ideals are totally ordered by inclusion.”

**Sources:**

- Engler, Prestel, Valued Fields (2005)
- Atiyah, Macdonald, Introduction to Commutative Algebra (1969)

### Fixing the base order makes the real closure of an ordered field unique

**Remember:** A real closure extends K's order to an algebraic real closed field; fixing K's order forces uniqueness.

*Rules out counterexamples.* Rank \#5870. MSC 12J15 (Ordered fields). arXiv math.AC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A real closure of an ordered field K is a real closed algebraic extension of K whose order extends the order of K. Real closed means every positive element is a square and every odd-degree polynomial has a root.

**Problem.** An ordered field has a real closure unique up to a unique order-preserving isomorphism over that field.

**How the definition helps.** Fixing the order of K decides which elements of K get square roots, so two real closures cannot disagree on signs. In our own example, ℚ(t) has orders with t &gt; 0 and with t &lt; 0, and only real closures for the first contain √t. The Artin–Schreier theorem gives existence and uniqueness once the order is fixed.

**Paper or page:** [An Artin-Schreier-type theory for signatures of hermitian forms over involutions](https://arxiv.org/abs/2304.03598). It says: “unique up to a unique K-isomorphism.”

**Sources:** none listed.

### Krasner's lemma forces nearby elements to generate the same local extension

**Remember:** If β is closer to separable α than α is to any conjugate, ultrametric rigidity forces α ∈ K(β) in complete K.

*Makes the theorem clean to state or prove.* Rank \#7123. MSC 12J25 (Non-Archimedean valued fields), 11S15. arXiv math.NT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Over a complete non-Archimedean valued field K with separable closure K<sub>s</sub>, an element β ∈ K<sub>s</sub> is Krasner-close to α ∈ K<sub>s</sub> if \|β − α\| &lt; \|σ(α) − α\| for every K-conjugate σ(α) ≠ α.

**Problem.** Whenever β is closer to α than α is to every other K-conjugate, α lies in K(β). Consequently, p-adic completion and separable closure commute for global fields.

**How the definition helps.** Any K(β)-automorphism τ fixes β and preserves the unique valuation extension, so \|τ(α) − β\| = \|α − β\|; the ultrametric triangle inequality gives \|τ(α) − α\| ≤ \|α − β\| &lt; \|σ(α) − α\|, forcing τ(α) = α and hence α ∈ K(β) by Galois theory (our own).

**Wikipedia:** [Krasner's lemma](https://en.wikipedia.org/wiki/Krasner%27s_lemma). It says: “Krasner's lemma can be used to show that p-adic completion and separable closure of global fields commute.”

**Sources:**

- M. Krasner, Théorie non abélienne des corps de classes pour les extensions finies et séparables des corps valués complets (1946)
- J. Neukirch, Algebraic Number Theory, Springer (1999)

### Preserving residue 𝔽<sub>p</sub> and uniformizer p defines formally p-adic fields

**Remember:** Fix residue field 𝔽<sub>p</sub> and minimal positive value v(p); maximal algebraic extensions are p-adically closed.

*True by definition.* Rank \#7845. MSC 12J12 (Formally p-adic fields), 12L12. arXiv math.NT, math.LO. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A valued extension (F, w) of (ℚ, v<sub>p</sub>) is formally p-adic if w extends v<sub>p</sub>, has residue field 𝔽<sub>p</sub>, and keeps w(p) as its smallest positive value. It is p-adically closed if it has no proper formally p-adic algebraic extension.

**Problem.** Every p-adically closed field is henselian with a ℤ-group value group and is elementarily equivalent to ℚ<sub>p</sub>, giving the exact p-adic analogue of Artin–Schreier real closed fields.

**How the definition helps.** Pinning down both the residue field 𝔽<sub>p</sub> and the smallest positive value v(p) = 1 rules out unramified and ramified collapse while leaving the value group free to grow non-Archimedeanly (our own). Just as Artin–Schreier characterizes real closed fields up to elementary equivalence, Ax–Kochen–Ershov shows these axioms fix the complete first-order theory Th(ℚ<sub>p</sub>) (our own). The hard work is characterizing formally p-adic fields purely algebraically via the Kochen operator and proving model completeness (our own).

**Wikipedia:** [P-adically closed field](https://en.wikipedia.org/wiki/P-adically_closed_field). It says: “If F is a (not necessarily algebraic) extension field of K, itself equipped with a valuation w, we say that (F, w) is formally p-adic when the following conditions are satisfied: w extends v, the residue field of w coincides with the residue field of v, and the smallest positive value of w coincides with the smallest positive value of v. Thus the formally p-adic fields can be viewed as an analogue of the formally real fields.”

**Sources:**

- Prestel, Roquette, Formally p-adic Fields (1984)

### Separable algebraic elements in the completion form a value-preserving henselization

**Remember:** Separably algebraic elements in K's completion build its henselization with unchanged values and residues.

*True by definition.* Rank \#8459. MSC 12J20 (General valuation theory for fields). arXiv math.AC. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The henselization of a discretely valued field K can be taken as the set of elements of its completion that are separably algebraic over K.

**Problem.** The henselization of a discretely valued field has its original value group and residue field.

**How the definition helps.** The henselization lies between K and its completion, and such a field keeps the value group and residue field of K, because K is dense (our own). Each element has an approximation in K close enough to share its value and, if integral, its residue. The henselization theorem identifies this subfield with the smallest henselian extension inside a valued algebraic closure.

**nLab:** [Henselian ring](https://ncatlab.org/nlab/show/Henselian+ring). It says: “Then the Henselization of R is isomorphic to the subring of R̂ whose elements are roots of separable polynomials with coefficients in K.”

**Sources:** none listed.

### Residue sequences make p-adic units exactly those nonzero modulo p

**Remember:** Defining ℤ<sub>p</sub> as compatible residue sequences modulo p<sup>n</sup> makes x invertible iff its first residue mod p is nonzero.

*True by definition. Confidence: medium.* Rank \#9211. MSC 12J25 (Non-Archimedean valued fields), 11S99. arXiv math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A p-adic integer is a sequence of residues xₙ modulo pⁿ, for n ≥ 1, in which each xₙ₊₁ reduces to xₙ. Sequences multiply coordinate by coordinate.

**Problem.** A p-adic integer is a unit, meaning it has a multiplicative inverse, exactly when its first residue x₁ is not zero.

**How the definition helps.** Every xₙ reduces to x₁ modulo p, so if x₁ ≠ 0, each xₙ is prime to p and so invertible modulo pⁿ (our own). Inverses modulo pⁿ are unique, so they agree under reduction and form an inverse sequence (our own). Conversely, the first coordinate of an inverse inverts x₁ (our own).

**Paper or page:** [An Infinitely Large Napkin: Calculus: P Adic](https://venhance.github.io/napkin/Napkin.pdf). It says: “The number x ∈ ℤₚ is invertible if and only if x₁ ≠ 0. In symbols, x ∈ ℤₚˣ ⟺ x ≢ 0 (mod p).”

**Sources:** none listed.

### Henselian DVRs classify unramified extensions by their residue fields

**Remember:** Henselian root lifting equates finite unramified extensions with separable extensions of the residue field.

*Rules out counterexamples.* Rank \#9284. MSC 12J10 (Valued fields). arXiv math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A discrete valuation ring is henselian when every factorization of a monic polynomial into coprime monic factors modulo the maximal ideal lifts to the ring. A finite extension of its fraction field is unramified when its degree equals its residue degree and its residue extension is separable.

**Problem.** Let K be the fraction field of a henselian discrete valuation ring with residue field k. Taking residue fields matches the finite unramified extensions of K and their embeddings with the finite separable extensions of k and their embeddings.

**How the definition helps.** A finite separable extension of k is generated by a root of a separable polynomial. Henselian lifting gives a matching root and field over K. The cited theorem does this for finite étale algebras. Without lifting this fails: over the integers localized at 5, X² − 6 stays irreducible but splits modulo 5, since 6 ≡ 1 (our own).

**Paper or page:** [Lemma 10.153.7.](https://stacks.math.columbia.edu/tag/04GK). It says: “The category of finite étale ring extensions R → S is equivalent to the category of finite étale algebras κ → S̄ via the functor S ↦ S/𝔪S.”

**Sources:** none listed.

### Haar-measure scaling makes a local field's module multiplicative

**Remember:** Defining \|a\| by μ(aS) = \|a\|μ(S) via Haar measure makes the local module automatically multiplicative and canonical.

*True by definition.* Rank \#10470. MSC 12J25 (Non-Archimedean valued fields), 28C10. arXiv math.NT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let F be a nondiscrete locally compact Hausdorff field with a Haar measure μ, a measure invariant under translation. The module \|a\| of a nonzero a is the factor by which multiplying by a scales measure: μ(aS) = \|a\|μ(S) for Borel sets S. Set \|0\| = 0.

**Problem.** The module is multiplicative. On ℚₚ, the field of p-adic numbers, \|p\| = 1/p for the prime p.

**How the definition helps.** Multiplying by b and then by a scales measure by \|b\| and then \|a\|, so \|ab\| = \|a\|\|b\|, and \|0\| = 0 covers zero factors (our own). The factor exists because S ↦ μ(aS) is again a Haar measure, unique up to scaling (our own). On ℚₚ, ℤₚ is a union of p disjoint translates of pℤₚ, so \|p\| = 1/p (our own).

**Wikipedia:** [Local field](https://en.wikipedia.org/wiki/Local_field). It says: “The module of an element a of F is defined so as to measure the change in size of a set after multiplying it by a.”

**Sources:**

- [A. Weil, Basic Number Theory, Springer (2nd ed. 1974)](https://doi.org/10.1007/978-3-642-61945-8)

### A multiplicative norm sorts Banach fields into discrete, ultrametric, and ℝ or ℂ

**Remember:** Testing \|2\| in a complete multiplicatively normed field sorts Banach fields into ℝ, ℂ, discrete, or ultrametric.

*Makes the theorem clean to state or prove.* Rank \#11433. MSC 12J05 (Normed fields), 12J10, 12J25. arXiv math.NT, math.FA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Banach field is a Banach ring K (a ring with a norm \|·\|<sub>K</sub> for which every Cauchy sequence has a limit) such that K is a field and the norm is multiplicative: \|xy\|<sub>K</sub> = \|x\|<sub>K</sub> \|y\|<sub>K</sub> for all x and y. It is discrete if the norm takes only the values 0 and 1. It is nondiscrete if some element π has 0 &lt; \|π\|<sub>K</sub> &lt; 1.

**Problem.** Every Banach field K with \|2\|<sub>K</sub> &gt; 1 is isomorphic to the real numbers ℝ or the complex numbers ℂ, with the norm \|·\|<sup>α</sup> for some 0 &lt; α ≤ 1, where \|·\| is the usual absolute value. Every other Banach field is nonarchimedean: \|x + y\|<sub>K</sub> ≤ max(\|x\|<sub>K</sub>, \|y\|<sub>K</sub>). It is then either discrete or nondiscrete.

**How the definition helps.** A multiplicative norm is power-multiplicative. So \|2\|<sub>K</sub> ≤ 1 gives the ultrametric inequality, by Proposition 2.6 of the paper (our own link between the two statements). So the size of the one element 2 sorts all Banach fields into three kinds: discrete, nondiscrete nonarchimedean, and archimedean. The definition names no base field. So it covers ℚ<sub>p</sub>, ℝ and every field with the discrete norm at once, and the Gelfand–Mazur theorem becomes one case of a statement about all of them. The work is the Gelfand–Mazur theorem, which the paper cites and does not prove.

**Wikipedia:** [Gelfand–Mazur theorem](https://en.wikipedia.org/wiki/Gelfand%E2%80%93Mazur_theorem). It says: “the only complex Banach algebra that is a division algebra is the complex numbers ℂ”

**Paper or page:** [Berkovich Motives, Theorem 2.12](https://arxiv.org/abs/2412.03382). It says: “Any Banach field K with \|2\|<sub>K</sub> &gt; 1 is isomorphic to ℝ or ℂ, endowed with some power \|·\|<sup>α</sup> of the usual norm, with 0 &lt; α ≤ 1.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### Idempotent addition turns topological semifields into Maslov optimization

**Remember:** Replace subtraction with idempotent a ⊕ a = a in a topological semifield; Bellman optimization turns linear.

*Makes the theorem clean to state or prove.* Rank \#11476. MSC 12J17 (Topological semifields), 12K10. arXiv math.FA, math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An idempotent topological semifield (such as ℝ ∪ {−∞} with a ⊕ b = max(a, b) and a ⊙ b = a + b under the order topology) is a topological semiring with multiplicative inverses on nonzero elements whose addition satisfies a ⊕ a = a.

**Problem.** Over an idempotent topological semifield, nonlinear optimization equations such as the Bellman dynamic-programming and Hamilton–Jacobi equations become linear integral or matrix equations obeying an idempotent superposition principle.

**How the definition helps.** Dropping additive inverses in favor of idempotency a ⊕ a = a induces a compatible partial order a ≤ b ⇔ a ⊕ b = b and turns suprema into sums (our own). Under this algebraic dictionary, Legendre–Fenchel transforms become idempotent Fourier transforms and shortest-path problems become linear eigenproblems (our own). The hard work is developing topological completeness and spectral theory without subtraction (our own).

**Wikipedia:** [Idempotent analysis](https://en.wikipedia.org/wiki/Idempotent_analysis). It says: “In mathematical analysis, idempotent analysis is the study of idempotent semirings, such as the tropical semiring. The lack of an additive inverse in the semiring is compensated somewhat by the idempotent rule A ⊕ A = A.”

**Sources:**

- Kolokoltsov, Maslov, Idempotent Analysis and Its Applications (1997)

### Spherical completeness rules out proper immediate valued extensions

**Remember:** Requiring nested chains of closed balls to intersect excludes proper extensions with unchanged values and residues.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12221. MSC 12J25 (Non-Archimedean valued fields). arXiv math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A valued field is spherically complete if every chain of closed balls, nested by inclusion, has a common point. An extension is immediate if it adds no new values and no new residues, so the value groups and residue fields stay the same.

**Problem.** A spherically complete valued field has no proper immediate extension.

**How the definition helps.** A new element x of an immediate extension would give a nested chain of old balls with no old common point (our own). For each old a, take the old closed ball around a of radius v(x − a); these balls are nested, since their extensions all contain x (our own). Because x − a has an old value and leading residue, some old b is closer to x, and its ball excludes a (our own).

**Wikipedia:** [Spherically complete field](https://en.wikipedia.org/wiki/Spherically_complete_field). It says: “every collection of balls that is totally ordered by inclusion has a nonempty intersection.”

**Sources:**

- [Irving Kaplansky, Maximal fields with valuations (1942)](https://doi.org/10.1215/s0012-7094-42-00922-0)

### Well-ordered Hahn series supply roots Puiseux series miss in char p

**Remember:** Well-ordered exponents in Hahn series let ∑ t<sup>−1/p<sup>k</sup></sup> solve x<sup>p</sup> − x = t⁻¹ despite unbounded denominators.

*Makes the theorem clean to state or prove.* Rank \#12534. MSC 12J25 (Non-Archimedean valued fields). arXiv math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Hahn series is a formal sum of terms c·t<sup>q</sup>, with c nonzero and q in an ordered group, whose exponents form a well-ordered set. Well-ordered means that every nonempty subset has a least element. A Puiseux series is a Laurent series in t<sup>(1/n)</sup> for one n, so its exponents have bounded denominators.

**Problem.** Over a field of characteristic p, the field of Hahn series with rational exponents has a root of Xᵖ − X = t⁻¹. The field of Puiseux series does not.

**How the definition helps.** The series x = t<sup>(−1/p)</sup> + t<sup>(−1/p²)</sup> + … is a Hahn series because its exponents increase (our own). Taking pth powers shifts each term to the previous one, so xᵖ − x = t⁻¹ (our own). Its denominators are unbounded, so x is not a Puiseux series. Every other root is x plus an element of the prime field, so it keeps these exponents (our own).

**Wikipedia:** [Hahn series](https://en.wikipedia.org/wiki/Hahn_series). It says: “it is not a Puiseux series because the denominators in the exponents are unbounded.”

**Sources:** none listed.

### Affine maps over finite near-fields classify sharply 2-transitive groups

**Remember:** Form affine maps x ↦ xa + b over a near-field; Zassenhaus classifies every finite sharply 2-transitive group.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9354. MSC 12K05 (Near-fields), 20B22. arXiv math.GR, math.RA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Given a near-field Q, its affine group AGL<sub>1</sub>(Q) consists of all bijections x ↦ x·a + b with a ∈ Q<sup>×</sup> and b ∈ Q; it is a Frobenius group whose point stabilizer Q<sup>×</sup> acts regularly on Q \\ {0}.

**Problem.** Zassenhaus's theorem states that every finite sharply 2-transitive permutation group is the affine group of a finite near-field, and every finite near-field is either a Dickson near-field or one of seven sporadic exceptions.

**How the definition helps.** Right distributivity is the exact algebraic condition making the maps x ↦ x·a + b closed under composition and sharply 2-transitive without needing left distributivity (our own). Conversely, fixing two points 0 and 1 in any finite sharply 2-transitive group transfers the Frobenius kernel and complement directly into addition and multiplication of a near-field (our own). The deep work is Zassenhaus's classification of all finite Frobenius complements with fixed-point-free linear representations (our own).

**Wikipedia:** [Frobenius group](https://en.wikipedia.org/wiki/Frobenius_group). It says: “In mathematics, a Frobenius group is a transitive permutation group on a finite set, such that no non-trivial element fixes more than one point and some non-trivial element fixes a point. They are named after F. G. Frobenius.”

**Sources:**

- Zassenhaus, Über endliche Fastkörper (1936)
- Passman, Permutation Groups (1968)

### Weakening associativity to alternativity classifies every Moufang plane

**Remember:** Impose x(xy) = x<sup>2y</sup> and (yx)x = yx<sup>2</sup> in a semifield; every alternative division ring is associative or octonion.

*True by definition.* Rank \#10533. MSC 12K10 (Semifields), 17D05. arXiv math.RA, math.MG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An alternative division ring is a nonassociative semifield obeying the left and right alternative laws x(xy) = (xx)y and (yx)x = y(xx) for all x, y.

**Problem.** The Bruck–Kleinfeld theorem proves that every alternative division ring is either an associative division ring or an 8-dimensional octonion (Cayley–Dickson) algebra over its center, thereby classifying all Moufang projective planes.

**How the definition helps.** Artin's theorem shows that the two alternative laws force every subalgebra generated by two elements to be associative, making inverses and Moufang identities work almost as in a division ring (our own). Geometrically, alternativity is the exact coordinate axiom making every line of a translation plane a translation line (a Moufang plane) (our own). The hard work is Bruck and Kleinfeld's proof that any nonassociative alternative division ring must have dimension 8 over its center (our own).

**Wikipedia:** [Alternative algebra](https://en.wikipedia.org/wiki/Alternative_algebra). It says: “In abstract algebra, an alternative algebra is an algebra in which multiplication need not be associative, only alternative. That is, one must have x(xy) = (xx)y and (yx)x = y(xx) for all x and y in the algebra. Every associative algebra is alternative, given that alternativity is simply a weak form of associativity. However, so too are some strictly non-associative algebras such as the octonions.”

**Sources:**

- Bruck, Kleinfeld, The Structure of Alternative Division Rings (1951)
- Schafer, An Introduction to Nonassociative Algebras (1966)

### Three-map isotopy classifies semifield projective planes up to isomorphism

**Remember:** Allow three bijections f(x) ⋆ g(y) = h(xy) instead of one; isotopy classifies finite semifield planes exactly.

*True by definition. Confidence: medium.* Rank \#11064. MSC 12K10 (Semifields), 51E15. arXiv math.CO, math.RA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two nonassociative semifields (S, +, ·) and (S', +, ⋆) are isotopic if there exist three additive isomorphisms f, g, h: S → S' satisfying f(x) ⋆ g(y) = h(x · y) for all x, y ∈ S.

**Problem.** Albert's theorem states that two projective planes coordinatized by finite semifields are isomorphic if and only if the semifields are isotopic.

**How the definition helps.** Changing the choice of coordinate frame (origin, unit point, and axes) in a translation plane rescales x-coordinates, slopes, and y-coordinates by three independent linear maps f, g, h rather than a single ring isomorphism (our own). Thus isomorphism is too fine, whereas isotopy is the exact equivalence relation matching projective plane isomorphism (our own). The hard work is Albert's proof that every collineation between semifield planes factors through a semifield isotopy (our own).

**Wikipedia:** [Isotopy of loops](https://en.wikipedia.org/wiki/Isotopy_of_loops). It says: “In the mathematical field of abstract algebra, isotopy is an equivalence relation used to classify the algebraic notion of loop. Isotopy for loops and quasigroups was introduced by Albert (1943), based on his slightly earlier definition of isotopy for algebras, which was in turn inspired by work of Steenrod.”

**Sources:**

- Albert, Finite Division Algebras and Finite Planes (1960)
- Knuth, Finite Semifields and Projective Planes (1965)

### Unique solutions of ax = bx + c define quasifields for translation planes

**Remember:** Require ax = bx + c (a ≠ b) to have a unique solution; quasifields coordinatize every affine translation plane.

*True by definition. Confidence: medium.* Rank \#11753. MSC 12K05 (Near-fields), 51A40. arXiv math.CO, math.RA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A (right) quasifield is a structure (Q, +, ·) where (Q, +) is an abelian group, (Q \\ {0}, ·) is a loop with identity 1, right distributivity holds, and for every a ≠ b and c in Q the equation x·a = x·b + c has a unique solution x.

**Problem.** Every quasifield coordinatizes an affine translation plane (with lines y = x·m + b and x = c), and every translation plane arises from a quasifield; in particular every finite near-field is automatically planar (a quasifield).

**How the definition helps.** Requiring a unique solution to x·a = x·b + c is literally the geometric axiom that any two nonparallel lines y = x·a and y = x·b + c meet in a unique point (our own). Dropping associativity and left distributivity strips away Desargues's theorem while retaining the translation group (x, y) ↦ (x + u, y + v) (our own). The work is checking that in a finite near-field injectivity of x ↦ x·a − x·b forces surjectivity, making planarity automatic (our own).

**Wikipedia:** [Quasifield](https://en.wikipedia.org/wiki/Quasifield). It says: “In mathematics, a quasifield is an algebraic structure (Q, +, ·) where + and · are binary operations on Q, much like a division ring, but with some weaker conditions. All division rings, and thus all fields, are quasifields.”

**Sources:**

- Hughes, Piper, Projective Planes (1973)

### Multivalued hyperaddition unifies valuations and orderings in hyperfields

**Remember:** Let a + b return a nonempty subset instead of one element; hyperfields turn signs and valuations into morphisms.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11792. MSC 12K99 (Generalizations of fields), 12J20. arXiv math.AG, math.CO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A hyperstructure replaces a binary operation by a multivalued hyperoperation ⋆: H × H → P\*(H); in Krasner's hyperfield, multiplication is an abelian group on H \\ {0} while addition is a commutative hyperoperation.

**Problem.** Orderings of a field K biject with homomorphisms K → 𝕊 to the sign hyperfield, and Krull valuations of K biject with homomorphisms K → 𝕋 to the tropical hyperfield.

**How the definition helps.** Adding two real numbers of opposite sign or two p-adic numbers of equal valuation does not determine a unique sign or valuation—it determines a \*set\* of possible outputs (our own). Making addition multivalued turns that ambiguity into a lawful operation, so orderings, valuations, and matroid orientations all become single-object hyperfield morphisms (our own). The work is checking associativity and reversibility of hyperaddition in quotient hyperfields K/G (our own).

**Wikipedia:** [Hyperstructure](https://en.wikipedia.org/wiki/Hyperstructure). It says: “Hyperstructures are algebraic structures equipped with at least one multi-valued operation, called a hyperoperation. A hyperoperation (⋆) on a nonempty set H is a mapping from H × H to the nonempty power set P\*(H), meaning the set of all nonempty subsets of H.”

**Sources:**

- Krasner, A Class of Hyperrings and Hyperfields (1983)
- Baker, Bowler, Matroids over Partial Hyperstructures (2019)

### Doubly transitive point-stabilizers link near-fields to Zassenhaus groups

**Remember:** Forbid three fixed points in a 2-transitive group; Zassenhaus groups extend near-fields to PGL<sub>2</sub> and Suzuki.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12253. MSC 12K05 (Near-fields), 20B20. arXiv math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Zassenhaus group is a faithful doubly transitive permutation group on a finite set in which no non-identity element fixes three points and no regular normal subgroup exists; its one-point stabilizer is a Frobenius group.

**Problem.** The Zassenhaus–Feit–Suzuki theorem classifies every finite Zassenhaus group as PSL<sub>2</sub>(q), PGL<sub>2</sub>(q), a Suzuki group Sz(2<sup>2m+1</sup>), or a twisted PSL<sub>2</sub>(q<sup>2</sup>), generalizing the fractional linear group over a field or near-field.

**How the definition helps.** Weakening sharp 2-transitivity (at most one fixed point) to the Zassenhaus condition (at most two fixed points) makes the stabilizer of ∞ a Frobenius group acting on the remaining points like an affine near-field group (our own). Adding the inversion symmetry swapping 0 and ∞ then rigidly constrains the underlying near-field or twisted field structure (our own). The hard work is Feit and Suzuki's character-theoretic classification of the degree-n+1 groups (our own).

**Wikipedia:** [Zassenhaus group](https://en.wikipedia.org/wiki/Zassenhaus_group). It says: “In mathematics, a Zassenhaus group, named after Hans Zassenhaus, is a certain sort of doubly transitive permutation group very closely related to rank-1 groups of Lie type.”

**Sources:**

- Huppert, Blackburn, Finite Groups III (1982)

### Nonassociative semifields coordinatize self-dual translation planes

**Remember:** Dropping associativity from division rings yields semifields that coordinatize self-dual translation planes.

*Makes the theorem clean to state or prove.* Rank \#13131. MSC 12K10 (Semifields), 51A40. arXiv math.CO, math.RA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In projective and finite geometry, a semifield is a nonassociative division ring with multiplicative identity: both distributive laws hold and left and right division by nonzero elements are uniquely solvable.

**Problem.** A projective plane is a translation plane whose dual is also a translation plane if and only if it can be coordinatized by a semifield.

**How the definition helps.** Retaining both distributive laws while dropping associativity keeps both the translation group and the dual shear group intact without forcing Desargues's theorem (our own). Replacing multiplication by nonassociative isotopies constructs vast families of finite non-Desarguesian planes (our own).

**Wikipedia:** [Semifield](https://en.wikipedia.org/wiki/Semifield), [Translation plane](https://en.wikipedia.org/wiki/Translation_plane). It says: “Semifield planes - coordinatized by semifields, semifield planes have the property that their dual is also a translation plane.”

**Sources:**

- D. E. Knuth, Finite semifields and projective planes, J. Algebra 2 (1965), 182–217

### Semialgebraic sets stay closed under projection, making ℝ decidable

**Remember:** Adjoining polynomial inequalities p &gt; 0 closes sets under projection, making real closed fields decidable.

*Makes the theorem clean to state or prove.* Rank \#1123. MSC 12L05 (Decidability and field theory), 14P10, 13L05. arXiv math.LO, math.AG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A semialgebraic subset of R<sup>n</sup> over a real closed field R is a finite Boolean combination of sets defined by polynomial equations p(x) = 0 and strict inequalities q(x) &gt; 0.

**Problem.** The Tarski–Seidenberg theorem states that the projection of any semialgebraic set in R<sup>n+1</sup> to R<sup>n</sup> is again semialgebraic; hence the first-order theory of real closed fields has quantifier elimination and is decidable.

**How the definition helps.** Algebraic sets alone fail to stay closed under projection (the circle x² + y² = 1 projects to −1 ≤ x ≤ 1), so adjoining inequalities is the minimal closure needed to eliminate existential quantifiers (our own). Effective Sturm counting turns quantifier elimination into a decision procedure for real geometry (our own).

**Wikipedia:** [Tarski–Seidenberg theorem](https://en.wikipedia.org/wiki/Tarski%E2%80%93Seidenberg_theorem), [Semialgebraic set](https://en.wikipedia.org/wiki/Semialgebraic_set). It says: “This theorem was proved by Alfred Tarski in 1930 in view of his proof that the theory of real closed fields is complete (every formula can be proved either as true or as false) and admits quantifier elimination.”

**Sources:**

- A. Tarski, A Decision Method for Elementary Algebra and Geometry (1951)
- J. Bochnak, M. Coste, and M.-F. Roy, Real Algebraic Geometry, Springer (1998)

### Quantifier elimination in ACF transfers Ax–Grothendieck from finite fields to ℂ

**Remember:** Expressing polynomial injectivity in first-order ACF lets the trivial finite-set pigeonhole proof transfer to ℂ<sup>n</sup>.

*Makes the theorem clean to state or prove.* Rank \#2415. MSC 12L12 (Model theory of fields), 14A10, 03C60. arXiv math.LO, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The first-order theory ACF<sub>p</sub> of algebraically closed fields of characteristic p is complete and admits quantifier elimination; consequently, a first-order field sentence holds in ℂ iff it holds in 𝔽̄<sub>p</sub> for infinitely many primes p.

**Problem.** Every injective polynomial map P : ℂ<sup>n</sup> → ℂ<sup>n</sup> is surjective (the Ax–Grothendieck theorem).

**How the definition helps.** For fixed degree d and dimension n, 'every injective degree-d polynomial map is surjective' is a single first-order field sentence (our own). Over 𝔽̄<sub>p</sub>, every counterexample's coefficients and missed point live in a finite field 𝔽<sub>q</sub>, where an injection on a finite set is trivially surjective; completeness of ACF<sub>0</sub> then transfers the sentence to ℂ (our own).

**Wikipedia:** [Ax–Grothendieck theorem](https://en.wikipedia.org/wiki/Ax%E2%80%93Grothendieck_theorem), [Quantifier elimination](https://en.wikipedia.org/wiki/Quantifier_elimination). It says: “Thus, one can use the arithmetic of finite fields to prove a statement about ℂ even though there is no homomorphism from any finite field to ℂ.”

**Sources:**

- J. Ax, The elementary theory of finite fields, Ann. of Math. 88 (1968), 239–271
- D. Marker, Model Theory: An Introduction, GTM 217, Springer (2002)

### Ultraproducts equate ℚ<sub>p</sub> and 𝔽<sub>p</sub>((t)) for almost all primes

**Remember:** A nonprincipal ultraproduct over primes lifts ℚ<sub>p</sub> and 𝔽<sub>p</sub>((t)) to residue char 0, making them equivalent.

*Makes the theorem clean to state or prove.* Rank \#2880. MSC 12L10 (Ultraproducts and field theory), 11S05. arXiv math.LO, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Given a nonprincipal ultrafilter U on the primes, the ultraproduct ∏<sub>p</sub> K<sub>p</sub> / U quotients the product of fields K<sub>p</sub> by agreement on sets in U; by Łoś's theorem it satisfies precisely the first-order sentences true on a set of primes in U.

**Problem.** For every degree d ≥ 1, every homogeneous polynomial of degree d in more than d² variables over ℚ<sub>p</sub> has a nontrivial zero for all but finitely many primes p (the Ax–Kochen theorem).

**How the definition helps.** Both ∏ ℚ<sub>p</sub> / U and ∏ 𝔽<sub>p</sub>((t)) / U are Henselian valued fields with identical value group ∏ ℤ / U and residue field ∏ 𝔽<sub>p</sub> / U of characteristic zero, so the Ax–Kochen–Ershov theorem makes them elementarily equivalent (our own). Since Lang proved 𝔽<sub>p</sub>((t)) is C<sub>2</sub> for every prime p, transfer immediately forces ℚ<sub>p</sub> to satisfy C<sub>2</sub> for almost all p (our own).

**Wikipedia:** [Ax–Kochen theorem](https://en.wikipedia.org/wiki/Ax%E2%80%93Kochen_theorem), [Ultraproduct](https://en.wikipedia.org/wiki/Ultraproduct). It says: “Both residue fields are given by an ultraproduct over the fields Fp, so are isomorphic and have characteristic 0, and both value groups are the same, so the ultraproducts are elementarily equivalent.”

**Sources:**

- J. Ax and S. Kochen, Diophantine problems over local fields I, Amer. J. Math. 87 (1965), 605–630

### Model completeness turns Hilbert's Nullstellensatz into existential closedness

**Remember:** In a model-complete theory every embedding is elementary, pulling polynomial solutions back from extensions.

*True by definition.* Rank \#2946. MSC 12L12 (Model theory of fields), 03C35, 13L05. arXiv math.LO, math.AC. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A first-order theory T is model-complete (Abraham Robinson) if every embedding M ↪︎ N between models of T is an elementary embedding, equivalently if every formula is equivalent modulo T to an existential formula.

**Problem.** Because ACF and RCF are model-complete, both Hilbert's Nullstellensatz (for algebraically closed fields) and Artin's solution to Hilbert's seventeenth problem (for real closed fields) follow in lines from pulling back an existential solution.

**How the definition helps.** If a proper polynomial ideal I ⊂ K\[x<sub>1</sub>, …, x<sub>n</sub>\] has a generic root in some field extension L ⊃ K, embed L into an algebraically closed extension N ⊃ K; model completeness immediately pulls the existential sentence 'I has a common zero' back down to K (our own). The exact same pullback argument over RCF proves real Nullstellensatz and Hilbert's 17th problem (our own). The work is proving model completeness via Robinson's test (existential closedness of models) (our own).

**Wikipedia:** [Model complete theory](https://en.wikipedia.org/wiki/Model_complete_theory). It says: “In model theory, a first-order theory is called model complete if every embedding of its models is an elementary embedding. Equivalently, every first-order formula is equivalent to a universal formula. This notion was introduced by Abraham Robinson.”

**Sources:**

- Robinson, Complete Theories (1956)
- Marker, Model Theory: An Introduction (2002)

### Defining ℤ by quadratic forms inside ℚ makes rational field theory undecidable

**Remember:** Define ℤ in ℚ by a first-order quadratic-form formula; Gödel's undecidability of ℤ transfers straight to Th(ℚ).

*True by definition. Confidence: medium.* Rank \#3557. MSC 12L05 (Decidability and field theory), 03B25. arXiv math.LO, math.NT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A subset S of a field K is first-order definable in K if there is a first-order formula φ(x) in the ring language (+, ·, 0, 1) satisfied by precisely the elements of S. Julia Robinson constructed a first-order formula defining ℤ inside ℚ using ternary quadratic forms.

**Problem.** The first-order theory of the rational field ℚ is undecidable: no algorithm can decide whether an arbitrary first-order sentence in the language of rings holds in ℚ.

**How the definition helps.** Once ℤ is first-order definable in ℚ, every sentence of Peano arithmetic translates mechanically into a sentence over ℚ by restricting quantifiers to the defining predicate φ(x) (our own). Thus the undecidability of Th(ℤ) forces Th(ℚ) to be undecidable—in sharp contrast to ℝ and ℂ (our own). The hard work is using the Hasse–Minkowski local-global principle for quadratic forms to capture p-adic integrality at every prime p uniformly (our own).

**Wikipedia:** [Hilbert's tenth problem](https://en.wikipedia.org/wiki/Hilbert%27s_tenth_problem). It says: “Hilbert's tenth problem has been solved in the negative: no such general algorithm can exist. This is the result of combined work of Martin Davis, Yuri Matiyasevich, Hilary Putnam, and Julia Robinson spanning 21 years, with Matiyasevich completing the theorem in 1970. Hilbert's tenth problem has also been studied over other rings besides the integers.”

**Sources:**

- Robinson, Definability and Decision Problems in Arithmetic (1949)

### Characteristic-0 completeness proves the Lefschetz transfer principle across ACF<sub>0</sub>

**Remember:** Uncountable categoricity makes ACF<sub>0</sub> complete, transferring first-order truth from ℂ to all ACF<sub>0</sub> and large 𝔽̄<sub>p</sub>.

*True by definition.* Rank \#4160. MSC 12L10 (Ultraproducts and field theory), 12L12. arXiv math.LO, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Lefschetz transfer principle states that a first-order sentence in the language of rings holds in ℂ if and only if it holds in every algebraically closed field of characteristic 0, and if and only if it holds in algebraically closed fields of characteristic p for all sufficiently large primes p.

**Problem.** Any first-order algebraic geometry theorem proved over ℂ (for instance using complex topology or analysis) transfers automatically to every algebraically closed field of characteristic 0 and to all sufficiently large prime characteristics.

**How the definition helps.** By Steinitz's theorem, all algebraically closed fields of characteristic 0 and the same uncountable transcendence degree are isomorphic, so Łoś–Vaught makes ACF<sub>0</sub> complete—hence every model shares the exact same first-order sentences as ℂ (our own). Compactness (or an ultraproduct ∏ 𝔽̄<sub>p</sub> / 𝒰, which has characteristic 0) then transfers truth to all large primes p (our own). The work is expressing a given geometric theorem as a family of first-order sentences with bounded degrees (our own).

**Wikipedia:** [Transfer principle](https://en.wikipedia.org/wiki/Transfer_principle). It says: “In model theory, a transfer principle states that all statements of some language that are true for some structure are true for another structure. One of the first examples was the Lefschetz principle, which states that any sentence in the first-order language of fields that is true for the complex numbers is also true for any algebraically closed field of characteristic 0.”

**Sources:**

- Marker, Model Theory: An Introduction (2002)

### Adding n-th power predicates gives ℚ<sub>p</sub> quantifier elimination and decidability

**Remember:** Adjoin unary n-th power predicates P<sub>n</sub>(x) to the ring language; ℚ<sub>p</sub> gains quantifier elimination and decidability.

*True by definition.* Rank \#4221. MSC 12L05 (Decidability and field theory), 12L12. arXiv math.LO, math.NT. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Macintyre's language for p-adic fields expands the ring language (+, −, ·, 0, 1) by unary predicates P<sub>n</sub>(x) for all n ≥ 2, interpreted as ∃y (y<sup>n</sup> = x), analogous to adding x &gt; 0 for ℝ.

**Problem.** Macintyre's theorem proves that Th(ℚ<sub>p</sub>) admits quantifier elimination in this language, making the first-order theory of ℚ<sub>p</sub> decidable and showing that every definable subset of ℚ<sub>p</sub> is a finite union of coset balls.

**How the definition helps.** In the pure ring language, ℚ<sub>p</sub> lacks quantifier elimination because being a square or having nonnegative valuation cannot be expressed quantifier-free (our own). Adding the power predicates P<sub>n</sub> supplies the exact missing witnesses—just as order does for ℝ—so Hensel's lemma eliminates every existential quantifier (our own). The hard work is using p-adic cell decomposition and Hensel's lemma to verify the substructure completeness test (our own).

**Wikipedia:** [Quantifier elimination](https://en.wikipedia.org/wiki/Quantifier_elimination). It says: “A theory has quantifier elimination if for every formula α, there exists another formula α<sub>QF</sub> without quantifiers that is equivalent to it (modulo this theory).”

**Sources:**

- Macintyre, On Definable Subsets of p-adic Fields (1976)

### Conway cuts build a universal real-closed field containing every ordered field

**Remember:** Define surreal numbers recursively as cuts {L \| R} with L &lt; R; they form a real-closed field holding all others.

*True by definition.* Rank \#5056. MSC 12L15 (Nonstandard arithmetic and field theory), 12J15. arXiv math.LO, math.RA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Conway's surreal numbers No are defined by transfinite recursion as pairs {L \| R} of sets of previously born surreal numbers satisfying every element of L is strictly less than every element of R, with genetic addition and multiplication.

**Problem.** In NBG set theory, the surreal numbers form a real-closed ordered proper-class field into which every set-sized ordered field—including ℝ, all hyperreal fields, and all Hahn series fields—embeds as an ordered subfield.

**How the definition helps.** Because any cut {L \| R} between two sets of surreal numbers is itself immediately born as a new surreal number, No is automatically saturated as an ordered set (every cut is filled), allowing transfinite back-and-forth embedding of any ordered field (our own). Its recursive arithmetic simultaneously unifies ordinals and real Dedekind cuts inside one real-closed field (our own). The hard work is Conway's inductive verification of the field axioms and multiplicative inverses (our own).

**Wikipedia:** [Surreal number](https://en.wikipedia.org/wiki/Surreal_number). It says: “The surreals share many properties with the reals, including the usual arithmetic operations (addition, subtraction, multiplication, and division); as such, they form an ordered field. If formulated in von Neumann–Bernays–Gödel set theory, the surreal numbers are a universal ordered field in the sense that all other ordered fields can be realized as subfields of the surreals.”

**Sources:**

- Conway, On Numbers and Games (1976)
- Ehrlich, The Absolute Arithmetic Continuum (2012)

### Ultraproducts of finite fields build characteristic-0 pseudofinite models

**Remember:** Take a nonprincipal ultraproduct of all prime fields 𝔽<sub>p</sub>; one char-0 field captures every almost-all-p sentence.

*True by definition.* Rank \#7911. MSC 12L10 (Ultraproducts and field theory), 12E30. arXiv math.LO, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Given a nonprincipal ultrafilter 𝒰 on the set of primes, the ultraproduct F = ∏<sub>p</sub> 𝔽<sub>p</sub> / 𝒰 quotients the direct product by agreeing on a 𝒰-large set of primes, yielding a field of characteristic 0.

**Problem.** A first-order field sentence holds in 𝔽<sub>p</sub> for all sufficiently large primes p if and only if it holds in every nonprincipal ultraproduct ∏<sub>p</sub> 𝔽<sub>p</sub> / 𝒰, which is always a characteristic-0 pseudofinite field.

**How the definition helps.** Because every fixed nonzero integer n vanishes in only finitely many 𝔽<sub>p</sub>, it is invertible in F, forcing char(F) = 0 while Łoś's theorem preserves every first-order property shared by almost all 𝔽<sub>p</sub> (our own). Asymptotic questions across infinitely many prime fields thus collapse to algebra in one characteristic-0 field (our own). The work is verifying that the Galois group G<sub>F</sub> ≅ Ẑ and Lang–Weil point counts survive the ultraproduct (our own).

**Wikipedia:** [Ultraproduct](https://en.wikipedia.org/wiki/Ultraproduct). It says: “An ultraproduct is the quotient set of the direct product of a family of structures. All factors need to have the same signature. For example, ultrapowers can be used to construct new fields from given ones.”

**Sources:**

- Fried, Jarden, Field Arithmetic (2008)

### Left-finite rational series build a Cauchy-complete infinitesimal field

**Remember:** Keep rational-power series ∑ a<sub>q</sub> ε<sup>q</sup> with left-finite support; the Levi-Civita field is real-closed and complete.

*True by definition.* Rank \#10606. MSC 12L15 (Nonstandard arithmetic and field theory), 12J15. arXiv math.CA, math.RA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Levi-Civita field ℛ consists of formal series ∑<sub>q ∈ ℚ</sub> a<sub>q</sub> ε<sup>q</sup> with real coefficients whose support is left-finite (only finitely many nonzero terms below any rational bound r), ordered lexicographically with ε positive infinitesimal.

**Problem.** The Levi-Civita field is the smallest non-Archimedean ordered field extension of ℝ containing an infinitesimal ε that is both real closed and Cauchy-complete in its order topology.

**How the definition helps.** Left-finiteness ensures that each coefficient of a product ∑<sub>r+s=q</sub> a<sub>r</sub> b<sub>s</sub> is a finite sum and that Newton's binomial series converges in ℛ for every fractional power, giving multiplicative inverses and odd/square roots explicitly (our own). Because rational exponents are divisible, ℛ is real closed while remaining countable-support and computable—unlike full Hahn series or hyperreals (our own). The work is verifying Cauchy completeness and power-series convergence in the weak/order topology (our own).

**Wikipedia:** [Levi-Civita field](https://en.wikipedia.org/wiki/Levi-Civita_field). It says: “Each member a can be constructed as a formal series of the form a = ∑<sub>q ∈ ℚ</sub> a<sub>q</sub> ε<sup>q</sup>, where ℚ is the set of rational numbers, the coefficients a<sub>q</sub> are real numbers, and ε is to be interpreted as a fixed positive infinitesimal. We require that for every rational number r, there are only finitely many q ∈ ℚ less than r with a<sub>q</sub> ≠ 0; this restriction is necessary in order to make multiplication and division well defined and unique.”

**Sources:**

- Shamseddine, Berz, Analysis on the Levi-Civita Field (2010)

### Completing unordered root tuples makes FTA true constructively

**Remember:** Completing unordered complex n-tuples under matching distance lets roots converge as a multiset without choice.

*Makes the theorem clean to state or prove.* Rank \#13423. MSC 12D10 (Polynomials in real and complex fields: location of zeros (algebraic theorems)), 03F60. arXiv math.AC, math.LO. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A root multiset in Richman's sense is a point of the completion of the space of unordered n-tuples of complex numbers. The distance between two unordered tuples is the smallest, over all ways to match their entries, of the largest distance between matched entries.

**Problem.** Constructively, without choice, every monic complex polynomial of degree n has a root multiset of size n in this completed space.

**How the definition helps.** Approximate roots can then converge as an unordered whole, without a choice of which approximate root follows which (our own). Richman's constructive fundamental theorem of algebra gives this limit point for each monic polynomial.

**nLab:** [fundamental theorem of algebra](https://ncatlab.org/nlab/show/fundamental+theorem+of+algebra), [Weierstrass factorization theorem](https://ncatlab.org/nlab/show/Weierstrass+factorization+theorem). It says: “In light of this, one can instead interpret the constructive FTA as a statement about sets of roots rather than about individual roots, an interpretation that dates from Richman 2000.”

**Sources:**

- [F. Richman, The fundamental theorem of algebra: a constructive development without choice, Pacific Journal of Mathematics 196 (2000) 213–230](https://doi.org/10.2140/pjm.2000.196.213)

### Resolvent degree turns Bring's reduction of the quintic into RD(5) = 1

**Remember:** Measuring the minimum variable count per algebraic tower step encodes Bring's quintic reduction as RD(5) = 1.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13341. MSC 12E12 (Equations in general fields), 12F10, 14E05. arXiv math.AG, math.NT. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Work over ℂ. The resolvent degree of a finite extension L/K of finitely generated fields is the smallest d with a tower K = K₀ ⊂ K₁ ⊂ … ⊂ Kᵣ such that L embeds in Kᵣ over K and each step adjoins a root of a polynomial whose coefficients lie in a subfield of transcendence degree at most d. RD(n) is the resolvent degree of the extension of ℂ(a₁, …, aₙ) by a root of xⁿ + a₁xⁿ⁻¹ + … + aₙ. So it is the smallest d such that a root is a composite of algebraic functions of at most d variables.

**Problem.** For 2 ≤ n ≤ 5, RD(n) = 1: up to degree 4 by the formulas in radicals, and in degree 5 by Bring's reduction of the quintic to x⁵ + x + a. For every n ≥ 5, RD(n) ≤ n − 4. Brauer proved that RD(n) ≤ n − r for n ≥ (r − 1)! + 1, and Wolfson improved these bounds.

**How the definition helps.** A radical is an algebraic function of one variable, so a formula in radicals is a tower with one variable at each step. Bring's substitution removes the terms x⁴, x³ and x² of a quintic by solving equations of degree at most 3, and a rescaling leaves x⁵ + x + a. In degree n the same steps leave n − 4 parameters (our own summary). The tower matters: in one step the quintic needs two parameters, because the essential dimension of S₅ is 2. Only upper bounds are proved: no proof is known that RD(n) &gt; 1 for any n, and Hilbert's 13th problem asks whether RD(7) = 3.

**Paper or page:** [Tschirnhaus transformations after Hilbert](https://arxiv.org/abs/2001.06515), [Resolvent degree, Hilbert's 13th Problem and geometry](https://arxiv.org/abs/1803.04063). It says: “Let RD(n) denote the minimum d for which there exists a formula for the roots of the general degree n polynomial using only algebraic functions of d or fewer variables.”

**Sources:**

- [R. Brauer, On the resolvent problem, Annali di Matematica Pura ed Applicata 102 (1975), 45–55](https://doi.org/10.1007/BF02410594)
- [B. Farb and J. Wolfson, Resolvent degree, Hilbert's 13th Problem and geometry, L'Enseignement Mathématique 65 (2020), 303–376](https://doi.org/10.4171/LEM/65-3/4-2)

### Derivations replace automorphisms in purely inseparable Galois theory

**Remember:** Restricted Lie subalgebras of K-derivations closed under \[·,·\] and D<sup>p</sup> match exponent-1 inseparable subfields.

*Makes the theorem clean to state or prove.* Rank \#12400. MSC 12F15 (Inseparable field extensions), 12H05. arXiv math.NT, math.RA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let L/K have characteristic p and exponent 1, meaning xᵖ ∈ K for every x in L. A K-derivation is a K-linear map D: L → L with D(xy) = xD(y) + yD(x), so it vanishes on K. A restricted Lie subalgebra is a K-subspace of K-derivations that is closed under commutators and pth powers Dᵖ.

**Problem.** Let L over K be finite and purely inseparable of exponent 1. Its intermediate fields match the restricted Lie subalgebras of the K-derivations of L that are also L-subspaces.

**How the definition helps.** A set of derivations gives the field of elements they all kill, and an intermediate field gives the derivations that kill it (our own). Jacobson's correspondence proves that these two operations are inverse under the stated hypotheses.

**Wikipedia:** [Purely inseparable extension](https://en.wikipedia.org/wiki/Purely_inseparable_extension). It says: “introduced a variation of Galois theory for purely inseparable extensions of exponent 1, where the Galois groups of field automorphisms in Galois theory are replaced by restricted Lie algebras of derivations.”

**Sources:**

- [Nathan Jacobson, Galois theory of purely inseparable fields of exponent one, American Journal of Mathematics 66 (1944)](https://doi.org/10.2307/2371772)

### Essential dimension ed(G) lower-bounds polynomial parameters

**Remember:** Minimizing the dimension of a faithful G-variety hit rationally by a representation lower-bounds parameters for G.

*True by definition. Confidence: medium.* Rank \#12991. MSC 12F10 (Separable extensions, Galois theory), 14L30, 20B30. arXiv math.AG, math.GR. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Fix a field k of characteristic 0, a finite group G and a faithful linear representation V of G. A compression of V is a rational map that commutes with G from V onto a dense subset of a variety Y on which G acts faithfully. The essential dimension ed(G) is the smallest dimension of such a Y, and it does not depend on V. For the symmetric group Sₙ, ed(Sₙ) is the fewest parameters to which a substitution y = c₀ + c₁x + … + cₙ₋₁xⁿ⁻¹, with each cᵢ rational in the coefficients, reduces the general polynomial of degree n. For example, z = (p/q)y turns y³ + py + q into z³ + mz + m with m = p³/q², so ed(S₃) = 1.

**Problem.** Theorem of Buhler and Reichstein, in characteristic 0. For every n, ed(Sₙ) ≥ ⌊n/2⌋, and ed(Sₙ) ≤ n − 3 for n ≥ 5. Also ed(S₄) = ed(S₅) = 2 and ed(S₆) = 3.

**How the definition helps.** With compressions the essential dimension is monotone: a compression for G is one for each subgroup H, so ed(H) ≤ ed(G) (our own). With substitutions this is not visible. The group Sₙ contains a product of ⌊n/2⌋ copies of ℤ/2, generated by disjoint transpositions. So the lower bound follows from the theorem that this product has essential dimension ⌊n/2⌋, which is where the work is. The upper bound is a compression onto the sets of n points of the projective line up to its automorphisms, a variety of dimension n − 3 (our own summary). The two bounds give ed(S₅) and ed(S₆).

**Wikipedia:** [Essential dimension](https://en.wikipedia.org/wiki/Essential_dimension). It says: “The essential dimension of the symmetric group Sₙ (viewed as an algebraic group over k) is known for n ≤ 5 (for every base field k), for n = 6 (for k of characteristic not 2) and for n = 7 (in characteristic 0).”

**Sources:**

- [J. Buhler and Z. Reichstein, On the essential dimension of a finite group, Compositio Mathematica 106 (1997), 159–179](https://doi.org/10.1023/A:1000144403695)

### Cartier duals and cup products pair local Galois cohomology into ℚ/ℤ

**Remember:** Define the Cartier dual M' = Hom(M, G<sub>m</sub>); cup product into Br(K) ≅ ℚ/ℤ makes local Galois cohomology self-dual.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6712. MSC 12G05 (Galois cohomology), 11S25. arXiv math.NT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** For a finite discrete G<sub>K</sub>-module M of order prime to char(K) over a non-Archimedean local field K, its Cartier dual is the G<sub>K</sub>-module M' = Hom(M, (K<sup>sep</sup>)<sup>×</sup>) with the conjugate Galois action.

**Problem.** Tate local duality states that the cup product H<sup>r</sup>(K, M) × H<sup>2−r</sup>(K, M') → H<sup>2</sup>(K, (K<sup>sep</sup>)<sup>×</sup>) ≅ ℚ/ℤ is a perfect pairing of finite abelian groups for r = 0, 1, 2.

**How the definition helps.** Dualizing into (K<sup>sep</sup>)<sup>×</sup> rather than ℚ/ℤ lets the cup product land directly in the Brauer group H<sup>2</sup>(K, G<sub>m</sub>) ≅ ℚ/ℤ, matching H<sup>0</sup> with H<sup>2</sup> and making H<sup>1</sup> self-dual (our own). Consequently local fields behave homologically like compact orientable 2-manifolds, with cd(K) = 2 (our own). The hard work goes into proving perfection for r = 1 via the local Euler–Poincaré characteristic and local class field theory (our own).

**Wikipedia:** [Tate duality](https://en.wikipedia.org/wiki/Tate_duality). It says: “In mathematics, Tate duality or Poitou–Tate duality is a duality theorem for Galois cohomology groups of modules over the Galois group of an algebraic number field or local field, introduced by John Tate and Georges Poitou.”

**Sources:**

- Serre, Galois Cohomology (1997)
- Milne, Arithmetic Duality Theorems (2006)

### A fiber functor on differential modules recovers the Galois group canonically

**Remember:** Equip differential modules with an exact fiber functor ω to Vect<sub>C</sub>; Aut<sup>⊗</sup>(ω) recovers the Galois group.

*True by definition.* Rank \#5410. MSC 12H20 (Abstract differential equations), 18M25. arXiv math.AG, math.CT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A neutral Tannakian category over a field C is a rigid abelian tensor category with End(1) = C equipped with an exact, faithful C-linear tensor functor ω (a fiber functor) to finite-dimensional C-vector spaces.

**Problem.** Tannaka duality identifies any neutral Tannakian category with Rep<sub>C</sub>(G) for the affine group scheme G = Aut<sup>⊗</sup>(ω); applied to differential modules over a differential field K, this canonically constructs the differential Galois group without choosing coordinates.

**How the definition helps.** Encoding a linear ODE as a differential module (V, ∇) turns tensor products, duals, and subquotients of equations into pure category theory, and sending V to its solution space supplies the fiber functor ω (our own). Automorphisms preserving all tensor constructions then automatically cut out an affine algebraic group scheme G (our own). The hard work is Deligne's reconstruction theorem proving Rep<sub>C</sub>(Aut<sup>⊗</sup>(ω)) is equivalent to the original category (our own).

**Wikipedia:** [Tannakian formalism](https://en.wikipedia.org/wiki/Tannakian_formalism). It says: “In mathematics, a Tannakian category is a particular kind of monoidal category C, equipped with some extra structure relative to a given field K. The role of such categories C is to generalise the category of linear representations of an algebraic group G defined over K. The gist of the theory is that the fiber functor Φ of the Galois theory is replaced by an exact and faithful tensor functor F from C to the category of finite-dimensional vector spaces over K.”

**Sources:**

- Deligne, Milne, Tannakian Categories (1982)

### Mod-p curvature tests whether a linear ODE has a full basis of algebraic solutions

**Remember:** Define p-curvature ψ<sub>p</sub> = (∇\_∂)<sup>p</sup> − ∇<sub>∂<sup>p</sup></sub>; it is O-linear mod p and vanishes iff a full flat basis exists.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8249. MSC 12H25 (p-adic differential equations), 14F10. arXiv math.NT, math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a differential module (M, ∇) reduced modulo a prime p, its p-curvature for a derivation ∂ is the operator ψ<sub>p</sub>(∂) = (∇\_∂)<sup>p</sup> − ∇<sub>∂<sup>p</sup></sub>, measuring the failure of ∇ to preserve p-th powers of derivations.

**Problem.** Cartier's theorem states that a connection in characteristic p has a full basis of horizontal (flat) solutions if and only if its p-curvature vanishes identically; the Grothendieck–Katz conjecture predicts that vanishing mod p for almost all p characterizes algebraic solutions in characteristic 0.

**How the definition helps.** Because (f∂)<sup>p</sup> − f<sup>p</sup> ∂<sup>p</sup> kills all cross terms via the mod-p Leibniz rule, ψ<sub>p</sub>(∂) is an honest O-linear endomorphism rather than a differential operator, turning a PDE obstruction into linear algebra (our own). When ψ<sub>p</sub> = 0, Cartier's explicit projector builds a full basis of flat sections over K<sup>p</sup> (our own). The hard work in the Grothendieck–Katz conjecture is lifting mod-p algebraicity across infinitely many primes back to characteristic 0 (our own).

**Wikipedia:** [Grothendieck–Katz p-curvature conjecture](https://en.wikipedia.org/wiki/Grothendieck%E2%80%93Katz_p-curvature_conjecture). It says: “In mathematics, the Grothendieck–Katz p-curvature conjecture is a local-global principle for linear ordinary differential equations, related to differential Galois theory and in a loose sense analogous to the result in the Chebotarev density theorem considered as the polynomial case.”

**Sources:**

- Katz, Nilpotent Connections and the Monodromy Theorem (1970)
- Kedlaya, p-adic Differential Equations (2010)

### Weakly complete dagger algebras make p-adic de Rham cohomology finite-dimensional

**Remember:** Keep only overconvergent p-adic series converging past radius 1; de Rham cohomology becomes finite-dimensional.

*Rules out counterexamples.* Rank \#8826. MSC 12H25 (p-adic differential equations), 14F30. arXiv math.NT, math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Given a smooth lift A of a characteristic-p affine algebra to characteristic zero, its weak completion (dagger algebra) A<sup>†</sup> keeps only those p-adic power series whose coefficients decay fast enough to converge on a strictly larger radius r &gt; 1.

**Problem.** Monsky–Washnitzer cohomology (the algebraic de Rham cohomology of A<sup>†</sup> ⊗ ℚ<sub>p</sub>) yields finite-dimensional characteristic-zero vector spaces with a Frobenius action that computes the zeta function of the variety.

**How the definition helps.** In an ordinary p-adic completion, primitives like ∑ x<sup>p<sup>n</sup></sup>/p<sup>n</sup> diverge slowly and leave infinitely many non-exact closed 1-forms (our own). Enforcing overconvergence (weak completion) forces geometric decay of coefficients so p-adic integration stays controlled and cohomology becomes finite-dimensional (our own). The hard work is proving independence of the smooth lift and finiteness of cohomology (our own).

**Wikipedia:** [Monsky–Washnitzer cohomology](https://en.wikipedia.org/wiki/Monsky%E2%80%93Washnitzer_cohomology). It says: “It uses liftings of smooth affine algebras to characteristic zero, together with a weak completion that permits certain convergent infinite power series. Unlike ordinary algebraic de Rham cohomology in positive characteristic, it produces finite-dimensional vector spaces over a field of characteristic zero for smooth affine varieties of finite type.”

**Sources:**

- Monsky, Washnitzer, Formal Cohomology I (1968)
- Kedlaya, p-adic Differential Equations (2010)

### Multiplicative seminorms make non-Archimedean spaces locally path-connected

**Remember:** Include all bounded multiplicative seminorms on a Tate algebra; Berkovich spectra heal p-adic disconnectedness.

*Rules out counterexamples.* Rank \#6778. MSC 12J27 (Krasner-Tate algebras), 14G22. arXiv math.AG, math.NT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Berkovich spectrum M(A) of a K-affinoid (or Banach) algebra A over a non-Archimedean field K is the space of all bounded multiplicative seminorms \|·\|: A → ℝ<sub>≥0</sub> extending the norm on K, with the topology of pointwise convergence.

**Problem.** Whereas classical p-adic disks are totally disconnected, the Berkovich spectrum M(A) is a nonempty compact Hausdorff space, and Berkovich analytic spaces are locally path-connected with genuine homotopy types.

**How the definition helps.** Classical maximal ideals supply only seminorms factoring through finite field extensions, leaving Cantor-like dust (our own). Including all multiplicative seminorms adds generic points of disks (such as Gauss norms of radius r) that trace continuous paths joining every two points in a tree (our own). The hard work is proving compactness via Tychonoff's theorem and building a sheaf of analytic functions matching Tate's rigid geometry (our own).

**Wikipedia:** [Berkovich space](https://en.wikipedia.org/wiki/Berkovich_space). It says: “In mathematics, a Berkovich space, introduced by Berkovich (1990), is a version of an analytic space over a non-Archimedean field (e.g. p-adic field), refining Tate's notion of a rigid analytic space.”

**Sources:**

- Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields (1990)

### Finite Morley rank equals Zariski dimension and forces ω-stable fields to be ACF

**Remember:** Rank definable sets by ordinal branching; finite Morley rank equals Zariski dimension and forces fields to be ACF.

*Makes the theorem clean to state or prove.* Rank \#3914. MSC 12L12 (Model theory of fields), 03C45. arXiv math.LO, math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Morley rank is the ordinal-valued dimension on definable sets defined inductively by RM(X) ≥ α + 1 whenever X contains infinitely many pairwise disjoint definable subsets of Morley rank at least α.

**Problem.** In any algebraically closed field, Morley rank coincides with Zariski dimension; conversely, Macintyre's theorem proves that every infinite ω-stable field (in particular every infinite field of finite Morley rank) is algebraically closed.

**How the definition helps.** Morley rank gives every definable subgroup a descending chain condition on definable subgroups, forcing the multiplicative and additive groups to be divisible of finite index—which kills every nontrivial finite field extension (our own). Thus purely logical stability rigidity recovers algebraic closedness with no topology at all (our own). The hard work is Macintyre's Galois-theoretic induction using Kummer and Artin–Schreier extensions to rule out prime-degree extensions (our own).

**Wikipedia:** [Morley rank](https://en.wikipedia.org/wiki/Morley_rank). It says: “In mathematical logic, Morley rank, introduced by Michael D. Morley (1965), is a means of measuring the size of a subset of a model of a theory, generalizing the notion of dimension in algebraic geometry.”

**Sources:**

- Macintyre, On ω<sub>1</sub>-Categorical Theories of Fields (1971)
- Poizat, Stable Groups (2001)

### Ternary C-minimality gives algebraically closed valued fields tame ball geometry

**Remember:** Replace linear order by the ultrametric ternary relation C(x; y, z); 1D sets in ACVF are finite ball combinations.

*True by definition.* Rank \#8880. MSC 12L12 (Model theory of fields), 12J25. arXiv math.LO, math.AG. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** In a valued field, the ultrametric C-relation C(x; y, z) holds when v(y − z) &gt; v(x − y), encoding the branching tree of balls. A theory is C-minimal if every definable subset of every model is a finite Boolean combination of C-defined open and closed balls.

**Problem.** Every algebraically closed valued field (such as ℂ<sub>p</sub>) is C-minimal, giving non-Archimedean definable sets a tame cell decomposition analogous to o-minimality over ℝ.

**How the definition helps.** Because ultrametric fields cannot be linearly ordered, o-minimality fails, yet the ternary ball-nesting relation C(x; y, z) captures their exact tree geometry (our own). Requiring 1D definable sets to be Boolean combinations of balls yields uniform finiteness and dimension theory across all higher dimensions (our own). The hard work is proving C-minimality of ACVF from Robinson's quantifier elimination for algebraically closed valued fields (our own).

**Wikipedia:** [C-minimal theory](https://en.wikipedia.org/wiki/C-minimal_theory). It says: “In model theory, a branch of mathematical logic, a C-minimal theory is a theory that is 'minimal' with respect to a ternary relation C with certain properties. Algebraically closed fields with a (Krull) valuation are perhaps the most important example. This notion was defined in analogy to the o-minimal theories.”

**Sources:**

- Haskell, Macpherson, Cell Decompositions of C-Minimal Structures (1994)

### Log-exp transseries form a universal ordered differential field of asymptotics

**Remember:** Close formal series under exp, log, and derivative; transseries 𝕋<sup>LE</sup> yield a model-complete asymptotic field.

*True by definition.* Rank \#8940. MSC 12L15 (Nonstandard arithmetic and field theory), 12H05, 12L12. arXiv math.LO, math.CA. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** The field 𝕋<sup>LE</sup> of logarithmic-exponential transseries is a non-Archimedean ordered differential field extending formal Laurent series by iterated formal exponentials and logarithms with well-ordered supports.

**Problem.** The first-order theory of 𝕋<sup>LE</sup> as an ordered differential field is model-complete and decidable relative to ℝ (Aschenbrenner–van den Dries–van der Hoeven), solving algebraic differential equations by Newton-polygon asymptotics.

**How the definition helps.** Unlike ordinary power series or finite-rank Hardy fields, 𝕋<sup>LE</sup> is closed under differentiation, integration, exponentiation, logarithms, and composition, so every non-oscillatory asymptotic solution stays inside one field (our own). Its asymptotic valuation satisfies the H-field axioms and Newton's differential-polynomial method, yielding model completeness and quantifier elimination (our own). The deep work is establishing the intermediate value property and model completeness for closed H-fields (our own).

**Wikipedia:** [Transseries](https://en.wikipedia.org/wiki/Transseries). It says: “In mathematics, the field 𝕋<sup>LE</sup> of logarithmic-exponential transseries is a non-Archimedean ordered differential field which extends comparability of asymptotic growth rates of elementary nontrigonometric functions to a much broader class of objects. Through their inclusion of exponentiation and logarithms, transseries are a strong generalization of the power series at infinity.”

**Sources:**

- Aschenbrenner, van den Dries, van der Hoeven, Asymptotic Differential Algebra and Model Theory of Transseries (2017)
