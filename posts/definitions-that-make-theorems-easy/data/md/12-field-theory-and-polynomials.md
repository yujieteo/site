### Centering the roots removes the second term of a polynomial

**Remember:** To center a polynomial f, substitute y + m for the mean m of its roots with multiplicity so the new roots sum to zero.

*True by definition.* MSC 12D05 (Polynomials in real and complex fields: factorization). arXiv math.AC. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** To center a polynomial f, shift its variable by the mean m of its roots, counted with repetition. The centered polynomial f(y+m) has roots equal to the old roots minus m, so they add to zero.

**Problem.** Centering gives the unique shift of a nonconstant complex polynomial that makes the coefficient just below its leading term zero.

**How the definition helps.** By Viète’s formula the coefficient below the leading term is minus the leading coefficient times the root sum, so it vanishes exactly when the roots add to zero (our own proof). Shifting by c moves the root mean from m to m − c, so only c = m works. Viète also gives m from the coefficients without finding the roots.

**Paper or page:** [Tschirnhaus Transformation yields Depressed Polynomial](https://proofwiki.org/wiki/Tschirnhaus_Transformation_yields_Depressed_Polynomial). It says: “converts f into a depressed polynomial”

**Sources:** none listed.

### The quadratic discriminant measures the height at the vertex

**Remember:** For a real quadratic f(x) = ax² + bx + c with vertex h = −b/(2a), the discriminant is Δ = −4a·f(h), the vertex height scaled by −4a.

*True by definition.* MSC 12D05 (Polynomials in real and complex fields: factorization). arXiv math.AC. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a real quadratic f(x) = ax² + bx + c with a ≠ 0, the vertex is at h = −b/(2a). The discriminant is Δ = −4a·f(h), the height at the vertex scaled by −4a.

**Problem.** The complex roots are h ± √Δ/(2a). Positive, zero, and negative Δ give two, one, and no distinct real roots, respectively.

**How the definition helps.** Since f(x) = a(x − h)² + f(h), the roots solve (x − h)² = Δ/(4a²) (our own). Taking the square root gives h ± √Δ/(2a), and the sign of Δ decides whether that root is real and nonzero (our own proof). Expanding −4a·f(h) recovers b² − 4ac (our own comparison).

**Wikipedia:** [Discriminant](https://en.wikipedia.org/wiki/Discriminant). It says: “the roots are distinct and real if Δ &gt; 0, coincide at x = −b/(2a) if Δ = 0”

**Sources:** none listed.

### Counting roots with multiplicity makes every degree-n polynomial have n roots

**Remember:** The multiplicity of a root a of a nonzero polynomial p is the largest k ≥ 1 such that (x − a)ᵏ divides p.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 12D10 (Polynomials in real and complex fields: location of zeros (algebraic theorems)), 30C15. arXiv math.AC, math.CV. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The multiplicity of a root a of a nonzero polynomial p is the number of times the factor x − a appears in p. It is the largest k ≥ 1 such that (x − a)ᵏ divides p.

**Problem.** Over the complex numbers, every polynomial of degree n ≥ 1 has exactly n roots, counted with multiplicity.

**How the definition helps.** By the fundamental theorem of algebra, a complex polynomial of degree n splits into n linear factors (our own argument). Counting each root once per factor makes the total n. For example, (x + 4)(x − 1)² has the root −4 once and the root 1 twice.

**Wikipedia:** [Multiplicity (mathematics)](https://en.wikipedia.org/wiki/Multiplicity_%28mathematics%29). It says: “The notion of multiplicity is important to be able to count correctly without specifying exceptions (for example, double roots counted twice).”

**Sources:** none listed.

### One comparison polynomial bounds every complex root

**Remember:** To form a polynomial's comparison polynomial, divide to make it monic and replace every lower coefficient with minus its absolute value.

*True by definition.* MSC 12D10 (Polynomials in real and complex fields: location of zeros (algebraic theorems)), 30C15. arXiv math.CV. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Divide a polynomial by its leading coefficient to make it monic. Its comparison polynomial keeps the leading term xⁿ and replaces each lower coefficient by minus its absolute value.

**Problem.** If there is a nonzero lower coefficient, the comparison polynomial has a unique positive root R. Every complex root of the original polynomial has absolute value at most R.

**How the definition helps.** The triangle inequality makes the comparison polynomial at most zero at \|z\| for every root z (our own proof). Divided by xⁿ, it is one minus a strictly decreasing sum, which rises from −∞ to 1 on positive x. So it has a unique positive zero R, and it is negative only below R.

**Wikipedia:** [Geometrical properties of polynomial roots](https://en.wikipedia.org/wiki/Geometrical_properties_of_polynomial_roots). It says: “Descartes' rule of signs shows that the polynomial has exactly one positive real root.”

**Sources:**

- [Augustin-Louis Cauchy, Sur la résolution des équations numériques et sur la théorie de l’élimination, Exercices de mathématiques (1829), §§IV–V](https://upload.wikimedia.org/wikipedia/commons/6/6a/Daugustin_Gauchy_Mathematiques_%28IA_in.ernet.dli.2015.164686%29.pdf)

### Zero coefficients cannot hide sign changes

**Remember:** The sign count of a real polynomial is the number of sign changes in its descending-degree coefficient list after deleting all zeros.

*Rules out counterexamples.* MSC 12D10 (Polynomials in real and complex fields: location of zeros (algebraic theorems)), 01A45. arXiv math.HO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The sign count of a real polynomial is the number of sign changes in its list of coefficients in descending degree, after all zero coefficients are deleted.

**Problem.** For a real polynomial with a nonzero constant term, the number of positive roots, counted with multiplicity, equals the sign count minus a nonnegative even integer.

**How the definition helps.** Multiplying by x − a with a &gt; 0 adds at least one sign change, so induction bounds the positive roots by the sign count (our own argument). The signs of the first and last nonzero coefficients fix the parity of both numbers (our own argument). Deleting zeros matters: x² − 1 has a positive root, and its zero middle coefficient must not hide the sign change (our own example).

**Wikipedia:** [Descartes's rule of signs](https://en.wikipedia.org/wiki/Descartes%27s_rule_of_signs). It says: “the number of sign changes in the sequence of the polynomial's coefficients (omitting zero coefficients)”

**Paper or page:** [Gauss's proof of Descartes's rule of signs](https://arxiv.org/abs/2205.04249v2). It says: “Let f(x) be a polynomial with f(0) ≠ 0. There exists a nonnegative even integer ν such that”

**Sources:**

- [Melvyn B. Nathanson, Gauss's proof of Descartes's rule of signs](https://arxiv.org/abs/2205.04249v2)

### Formal differentiation detects repeated roots

**Remember:** The formal derivative of ∑ aₖxᵏ is ∑ k·aₖxᵏ⁻¹ without limits, and a root a is repeated when (x − a)² divides the polynomial.

*True by definition.* MSC 12E05 (Polynomials in general fields (irreducibility, etc.)). arXiv math.AC. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The formal derivative of ∑ aₖxᵏ is ∑ k·aₖxᵏ⁻¹, defined by this rule with no limits. A root a is repeated when (x − a)² divides the polynomial.

**Problem.** If a is a root of a nonzero polynomial f over a field, then a is a repeated root exactly when f′(a) = 0.

**How the definition helps.** Write f = (x − a)g by the factor theorem, so the product rule gives f′(a) = g(a) (our own). So f′(a) = 0 exactly when x − a divides g, that is, when (x − a)² divides f (our own). The only work is the formal product rule, which follows from the rule on powers (our own).

**Wikipedia:** [Formal derivative](https://en.wikipedia.org/wiki/Formal_derivative). It says: “Formal differentiation is used in algebra to test for multiple roots of a polynomial.”

**Paper or page:** [Double Root of Polynomial is Root of Derivative](https://proofwiki.org/wiki/Double_Root_of_Polynomial_is_Root_of_Derivative). It says: “Then a is a root of f′.”

**Sources:** none listed.

### Lagrange basis polynomials isolate data points

**Remember:** For distinct inputs x₀, …, xₙ, the Lagrange basis polynomial for xᵢ is the product of x − xⱼ over j ≠ i divided by its value at xᵢ.

*True by definition.* MSC 12E05 (Polynomials in general fields (irreducibility, etc.)). arXiv math.AC. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Take n + 1 distinct inputs x₀, …, xₙ in a field. The Lagrange basis polynomial of xᵢ is the product of the factors x − xⱼ over j ≠ i, divided by its value at xᵢ.

**Problem.** Choose n + 1 distinct inputs in a field. Exactly one polynomial of degree at most n takes prescribed values from that field at those inputs.

**How the definition helps.** Each Lagrange basis polynomial is 1 at its own input and 0 at every other input (our own). Weight each by its prescribed value and add, to get a solution of degree at most n (our own). Distinct inputs keep every denominator nonzero (our own). The difference of two solutions has degree at most n but n + 1 roots, so it is zero (our own).

**Wikipedia:** [Lagrange polynomial](https://en.wikipedia.org/wiki/Lagrange_polynomial). It says: “The interpolating polynomial is unique.”

**Paper or page:** [Lagrange Interpolation Formula/Formulation 1](https://proofwiki.org/wiki/Lagrange_Interpolation_Formula/Formulation_1). It says: “Then there exists a unique polynomial P ∈ ℝ\[X\] of degree at most n such that”

**Sources:** none listed.

### Over an algebraically closed field every linear map has an eigenvector

**Remember:** A field F is algebraically closed if every non-constant polynomial over F has a root in F.

*True by definition.* MSC 12E05 (Polynomials in general fields (irreducibility, etc.)), 15A18. arXiv math.AC. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A field F is algebraically closed when every non-constant polynomial with coefficients in F has a root in F.

**Problem.** Over an algebraically closed field F, every linear map from Fⁿ to itself has an eigenvector whenever n ≥ 1.

**How the definition helps.** A linear map has an eigenvector exactly when its characteristic polynomial, of degree n ≥ 1, has a root in F, so the theorem is immediate. The article shows the converse, so the eigenvector property is an equivalent definition of algebraic closure. Over ℝ it fails: the rotation of ℝ² by 90° has no eigenvector (our own example).

**Wikipedia:** [Algebraically closed field](https://en.wikipedia.org/wiki/Algebraically_closed_field). It says: “The field F is algebraically closed if and only if, for each natural number n, every linear map from Fⁿ into itself has some eigenvector.”

**Sources:** none listed.

### Polynomial remainders modulo a linear factor are evaluations

**Remember:** Polynomials over F are congruent modulo x − a when x − a divides their difference, and f's remainder is the constant congruent to f.

*True by definition.* MSC 12E05 (Polynomials in general fields (irreducibility, etc.)). arXiv math.AC. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Two polynomials over a field F are congruent modulo x − a when x − a divides their difference. The remainder of f modulo x − a is the constant that is congruent to f.

**Problem.** The remainder of a polynomial f on division by x − a is f(a). In particular, x − a divides f exactly when f(a) = 0.

**How the definition helps.** The polynomial x is congruent to a, and congruence respects sums and products, so f(x) is congruent to the constant f(a) (our own proof). Polynomial division gives exactly one constant in each class, and it is the usual remainder (our own).

**Paper or page:** [Little Bézout Theorem](https://proofwiki.org/wiki/Little_Bézout_Theorem). It says: “Then the remainder of Pₙ(x) when divided by x − a is equal to Pₙ(a).”

**Sources:** none listed.

### Every field has a smallest subfield

**Remember:** The prime subfield of a field is the intersection of all its subfields.

*True by definition.* MSC 12E99 (General field theory). arXiv math.AC. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** The prime subfield of a field is the intersection of all its subfields, that is, the set of elements that every subfield contains.

**Problem.** Every field has a unique smallest subfield.

**How the definition helps.** The intersection lies inside every subfield, so it is the smallest one as soon as it is a subfield. It is one, because every subfield contains 0 and 1 and is closed under addition, subtraction, multiplication and inverses of nonzero elements (our own proof).

**Paper or page:** [Intersection of All Division Subrings is Prime Subfield](https://proofwiki.org/wiki/Intersection_of_All_Division_Subrings_is_Prime_Subfield). It says: “Let P be the intersection of the set of all division subrings of K. Then P is the prime subfield of K.”

**Sources:** none listed.

### As the terminal Archimedean ordered field, the reals are unique by definition

**Remember:** An ordered field is Archimedean if no element exceeds all natural numbers, and ℝ receives a unique order-preserving field map from each.

*True by definition. Confidence: medium.* MSC 12J15 (Ordered fields), 26A03. arXiv math.CA. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** An ordered field is Archimedean if no element is above all natural numbers. The real numbers are the terminal Archimedean ordered field: every Archimedean ordered field has exactly one order-preserving field homomorphism into them.

**Problem.** All constructions of the real numbers give the same field, up to a unique isomorphism.

**How the definition helps.** A terminal object is unique up to unique isomorphism by definition. Two terminal fields have unique maps each way, and each composite is the identity, the only endomorphism of a terminal field (our own). So each construction need only prove that its field is terminal.

**nLab:** [real number](https://ncatlab.org/nlab/show/real+number). It says: “We speak of the such field because it is unique up to unique isomorphism by definition of terminal object.”

**Sources:**

- [Fred Richman, Real numbers and other completions, Mathematical Logic Quarterly 54 (2008) 98–108](https://doi.org/10.1002/malq.200710024)

### Conjugate pairs determine the sign of the discriminant

**Remember:** For degree n ≥ 1, leading coefficient a, and complex roots r₁, …, rₙ with multiplicity, the discriminant is (aⁿ⁻¹ times the product of rᵢ − rⱼ over i &lt; j)².

*True by definition.* MSC 12D05 (Polynomials in real and complex fields: factorization), 13P15. arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let a polynomial of degree n ≥ 1 have leading coefficient a and complex roots r₁, …, rₙ, listed with multiplicity. Let D be aⁿ⁻¹ times the product of the differences rᵢ − rⱼ over i &lt; j. The discriminant is D².

**Problem.** For a nonconstant real polynomial with distinct roots, the discriminant has sign (−1)ᵏ when k pairs of roots are nonreal.

**How the definition helps.** Complex conjugation swaps the two roots of each of the k nonreal pairs, and each swap negates D, so the conjugate of D is (−1)ᵏD. So D is real for even k and purely imaginary for odd k, and D ≠ 0 because the roots are distinct. Hence D² has sign (−1)ᵏ.

**Wikipedia:** [Discriminant](https://en.wikipedia.org/wiki/Discriminant). It says: “If the discriminant is positive, the number of non-real roots is a multiple of 4.”

**Sources:** none listed.

### Cosine coordinates solve the cubic with three distinct real roots

**Remember:** The third Chebyshev polynomial T₃(z) = 4z³ − 3z satisfies T₃(cos θ) = cos 3θ for every real θ.

*True by definition.* MSC 12D05 (Polynomials in real and complex fields: factorization). arXiv math.AC. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The third Chebyshev polynomial T₃(z) = 4z³ − 3z is the cubic that triples an angle inside a cosine: T₃(cos θ) = cos 3θ for every real θ.

**Problem.** For t³ − 3a²t − 2b = 0 with a &gt; 0 and \|b\| &lt; a³, let θ = arccos(b/a³). The three roots are 2a cos(θ/3), 2a cos(θ/3 + 2π/3), and 2a cos(θ/3 + 4π/3).

**How the definition helps.** Substituting t = 2az turns the equation into 4z³ − 3z = b/a³, that is, T₃(z) = cos θ (our own proof). So z = cos φ with cos 3φ = cos θ, which gives φ = θ/3, θ/3 + 2π/3 and θ/3 + 4π/3. Since 0 &lt; θ &lt; π, these three cosines are distinct.

**Paper or page:** [Cardano's Formula/Trigonometric Form](https://proofwiki.org/wiki/Cardano's_Formula/Trigonometric_Form). It says: “Then the solutions of P can be expressed as: x₁ = 2√(−Q) cos(θ/3) − b/(3a)”

**Sources:** none listed.

### Ferrari’s resolvent reduces a quartic to quadratics

**Remember:** Ferrari’s resolvent for x⁴ + px² + qx + r is the condition q² = 4(2m − p)(m² − r) making (x² + m)² minus the quartic a square in x.

*True by definition. Confidence: medium.* MSC 12D05 (Polynomials in real and complex fields: factorization). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Ferrari’s resolvent for x⁴ + px² + qx + r is the condition on m that makes (x² + m)² minus the quartic a perfect square in x. That difference is (2m − p)x² − qx + (m² − r), and it is a square when its discriminant vanishes: q² = 4(2m − p)(m² − r).

**Problem.** Suppose q ≠ 0. Over the complex numbers, any root m of this resolvent gives a factorization of the quartic into two quadratics.

**How the definition helps.** With such m, the quartic is (x² + m)² minus a square, a difference of two squares, so it factors into two quadratics. Since q ≠ 0, the resolvent forces 2m − p ≠ 0, so the square is of a genuine linear polynomial (our own proof). The fundamental theorem of algebra supplies a root m of the cubic resolvent.

**Paper or page:** [Ferrari's Method](https://proofwiki.org/wiki/Ferrari's_Method). It says: “Ferrari's Method is a technique for solving this quartic.”

**Sources:** none listed.

### Pairing cube roots makes Cardano’s formula valid

**Remember:** For U, V solving z² + qz − p³/27 over ℂ with p ≠ 0, cube roots u of U and v of V form a pair when uv = −p/3.

*Rules out counterexamples.* MSC 12D05 (Polynomials in real and complex fields: factorization). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Work over ℂ with p ≠ 0, and let U and V be the roots of z² + qz − p³/27. Cube roots u of U and v of V form a pair when uv = −p/3, the condition that makes the cross term 3uv(u + v) cancel p(u + v).

**Problem.** Each paired sum u + v is a root of x³ + px + q. Taking all three choices of u gives all three roots, counted with multiplicity.

**How the definition helps.** Since u³ + v³ = U + V = −q and 3uv = −p, the sum u + v satisfies x³ + px + q = 0. Each of the three choices of u forces v = −p/(3u), and expanding the three factors x − (u + v) gives the cubic back (our own check). Unpaired choices fail: for x³ − 3x + 2, u = v = (1 + i√3)/2 gives a nonreal sum (our own).

**Wikipedia:** [Cubic equation](https://en.wikipedia.org/wiki/Cubic_equation). It says: “At this point Cardano imposed the condition 3uv + p = 0.”

**Sources:** none listed.

### Reciprocal symmetry reduces an even degree equation to half degree

**Remember:** A polynomial P of degree 2m is palindromic when its coefficients read the same in reverse, meaning P(x) = x²ᵐP(1/x).

*Makes the theorem clean to state or prove.* MSC 12D05 (Polynomials in real and complex fields: factorization). arXiv math.AC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A polynomial P of degree 2m is palindromic when its coefficient list reads the same in either order, that is, P(x) = x²ᵐP(1/x).

**Problem.** For a palindromic complex polynomial P of degree 2m, P(x)/xᵐ is a polynomial Q of degree m in y = x + 1/x. The roots of P are the solutions of x² − yx + 1 = 0 for the roots y of Q.

**How the definition helps.** Palindromic symmetry makes P(x)/xᵐ the middle coefficient plus terms cₖ(xᵏ + x⁻ᵏ) (our own). Each xᵏ + x⁻ᵏ is a polynomial of degree k in y, because it equals y times the previous sum minus the one before (our own proof). So P(x)/xᵐ is a polynomial of degree m in y. The constant coefficient equals the leading one, so it is nonzero and dividing by xᵐ loses no root.

**Wikipedia:** [Reciprocal polynomial](https://en.wikipedia.org/wiki/Reciprocal_polynomial). It says: “A self-reciprocal polynomial is also called palindromic because its coefficients, when the polynomial is written in the order of ascending or descending powers, form a palindrome.”

**Sources:** none listed.

### The Hermite form counts distinct real roots by its signature

**Remember:** The Hermite form of a degree n ≥ 1 real polynomial f sends real g of degree under n to the sum of g(r)² over complex roots r of f with multiplicity.

*True by definition.* MSC 12D10 (Polynomials in real and complex fields: location of zeros (algebraic theorems)). arXiv math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let f be a real polynomial of degree n ≥ 1. Its Hermite form sends each real polynomial g of degree below n to the sum of g(r)² over the complex roots r of f. Roots are counted with multiplicity.

**Problem.** The signature of the Hermite form equals the number of distinct real roots of f. Signature counts positive squares minus negative squares in a diagonal expression for the form.

**How the definition helps.** Real interpolation lets g take arbitrary real values, and conjugate pairs of values, at the distinct roots, so the form splits into independent pieces (our own proof). A real root of multiplicity m with g(r) = u gives m·u², one positive square. A conjugate pair of multiplicity m with g(r) = u + iv gives 2m(u² − v²), one positive and one negative square. So the signature is the number of distinct real roots.

**Paper or page:** [Certified Hermite Matrices from Approximate Roots](https://arxiv.org/abs/2110.10313v1). It says: “σ(Hg(ℐ)) = \# {x ∈ Vℝ(ℐ) \| g(x) &gt; 0} − \# {x ∈ Vℝ(ℐ) \| g(x) &lt; 0}.”

**Sources:** none listed.

### Asking that −1 is not a sum of squares characterizes orderable fields

**Remember:** A field is formally real when no finite sum of squares of its elements equals −1.

*Makes the theorem clean to state or prove.* MSC 12D15 (Fields related with sums of squares (formally real fields, Pythagorean fields, etc.)), 12J15. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A field is formally real if no finite sum of squares of its elements equals −1.

**Problem.** A field can be ordered exactly when −1 is not a sum of squares. Every formally real field also sits inside a real closed field, one with no larger formally real algebraic extension.

**How the definition helps.** Formal reality is the obvious necessary condition (our own), since sums of squares are nonnegative in any ordered field. The Artin–Schreier theorem shows that it is also sufficient, and it gives every formally real field a real closure (our own).

**Wikipedia:** [Formally real field](https://en.wikipedia.org/wiki/Formally_real_field). It says: “It is also easy to see that a field that admits an ordering must satisfy these three properties.”

**Sources:**

- [Emil Artin and Otto Schreier, Algebraische Konstruktion reeller Körper, Abhandlungen aus dem Mathematischen Seminar der Universität Hamburg 5 (1927)](https://doi.org/10.1007/bf02952512)

### A monic greatest common divisor does not change when the field grows

**Remember:** For polynomials P, Q over a field not both zero, their monic greatest common divisor has leading coefficient 1 and is divisible by every common divisor.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 12E05 (Polynomials in general fields (irreducibility, etc.)), 13F07. arXiv math.RA, math.AC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let P and Q be polynomials over a field, not both zero. Their monic greatest common divisor is the common divisor with leading coefficient 1 that every common divisor divides.

**Problem.** If E extends F and P, Q ∈ F\[X\] are not both zero, their monic greatest common divisor over E equals the one over F.

**How the definition helps.** The Euclidean algorithm computes the monic greatest common divisor from P and Q by division with remainder alone. Division of polynomials over F gives the same quotients and remainders in E, so the algorithm runs the same in both fields (our own). Both give the same last nonzero remainder, and the monic condition picks the same scalar multiple of it (our own).

**Paper or page:** [GCD of Polynomials does not depend on Base Field](https://proofwiki.org/wiki/GCD_of_Polynomials_does_not_depend_on_Base_Field). It says: “Let: gcd {P, Q} = R in F\[X\] gcd {P, Q} = S in E\[X\]. Then R = S. In particular, S ∈ F\[X\].”

**Sources:**

- [ProofWiki, GCD of Polynomials does not depend on Base Field](https://proofwiki.org/wiki/GCD_of_Polynomials_does_not_depend_on_Base_Field)

### Defining the discriminant by root differences makes repeated roots visible

**Remember:** For degree n ≥ 2 over a field, leading coefficient a, and splitting-field roots r₁, …, rₙ with multiplicity, the discriminant is a²ⁿ⁻² ∏<sub>i&lt;j</sub> (rᵢ − rⱼ)².

*True by definition.* MSC 12E05 (Polynomials in general fields (irreducibility, etc.)). arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For f of degree n ≥ 2 with leading coefficient a over a field, the discriminant is a²ⁿ⁻² times the product of (rᵢ − rⱼ)² over all i &lt; j. Here r₁, …, rₙ are the roots of f in a splitting field, listed with multiplicity.

**Problem.** The discriminant of f is zero if and only if f has a repeated root. If f has real coefficients and all its roots are real and distinct, the discriminant is positive.

**How the definition helps.** A repeated root gives a zero factor, and a zero product forces a zero factor. For distinct real roots, every squared difference and the even power of a are positive (our own).

**Wikipedia:** [Discriminant](https://en.wikipedia.org/wiki/Discriminant). It says: “This expression for the discriminant is often taken as a definition. It makes clear that if the polynomial has a multiple root, then its discriminant is zero,”

**Sources:** none listed.

### Eisenstein's square condition rules out two nonconstant factors

**Remember:** A positive-degree polynomial in ℤ\[x\] is Eisenstein at prime p when p divides all coefficients except the leading one and p² does not divide the constant term.

*Rules out counterexamples.* MSC 12E05 (Polynomials in general fields (irreducibility, etc.)), 13B25. arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let f = aₙxⁿ + … + a₀ be an integer polynomial of positive degree, and p a prime. Then f is Eisenstein at p when p does not divide aₙ, p divides every other coefficient, and p² does not divide a₀.

**Problem.** A polynomial that is Eisenstein at a prime is irreducible over the rational numbers.

**How the definition helps.** Modulo p an Eisenstein polynomial is the single term aₙxⁿ, so two nonconstant integer factors both reduce to single terms (our own). So both constant terms are divisible by p, and their product a₀ would be divisible by p², which the definition forbids (our own). Gauss's lemma reduces rational factorizations to integer ones (our own). Without the square condition, x² + 4x + 4 = (x + 2)² passes the other tests at 2 (our own).

**Wikipedia:** [Eisenstein's criterion](https://en.wikipedia.org/wiki/Eisenstein%27s_criterion). It says: “Then Q cannot be written as a product of two non-constant polynomials in D\[x\].”

**Paper or page:** [Schönemann-Eisenstein Theorem](https://proofwiki.org/wiki/Schönemann-Eisenstein_Theorem). It says: “Then f is irreducible in ℚ\[x\].”

**Sources:**

- [G. Eisenstein, Über die Irreductibilität und einige andere Eigenschaften der Gleichung, von welcher die Theilung der ganzen Lemniscate abhängt (1850), pp. 160–179.](https://doi.org/10.1515/crll.1850.39.160)

### Keeping the polynomial degree makes irreducibility lift from a prime modulus

**Remember:** Reducing an integer polynomial modulo a prime p preserves its degree whenever p does not divide its leading coefficient.

*Rules out counterexamples.* MSC 12E05 (Polynomials in general fields (irreducibility, etc.)), 13B25. arXiv math.AC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Reducing an integer polynomial modulo a prime p preserves degree when p does not divide its leading coefficient.

**Problem.** If an integer polynomial reduces to an irreducible polynomial of the same degree modulo a prime p, it is irreducible over ℚ.

**How the definition helps.** When the degree survives, every factor keeps its degree, so an integer factorization into nonconstant factors reduces to one modulo p (our own). Gauss's lemma turns any rational factorization into an integer one (our own). Without the degree condition, (2x + 1)(x + 1) reduces to x + 1, which is irreducible modulo 2 (our own).

**Wikipedia:** [Irreducible polynomial](https://en.wikipedia.org/wiki/Irreducible_polynomial). It says: “does not divide the leading coefficient of f”

**Sources:** none listed.

### Primitive roots make the degree of a cyclotomic polynomial visible

**Remember:** The nth cyclotomic polynomial is the product of x − ζ over the primitive nth roots of unity ζ, the complex numbers of order exactly n.

*True by definition.* MSC 12E05 (Polynomials in general fields (irreducibility, etc.)). arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The nth cyclotomic polynomial is the product of x − ζ over the primitive nth roots of unity ζ, the complex numbers of order exactly n.

**Problem.** The nth cyclotomic polynomial has degree φ(n), the number of integers from 1 to n that are coprime to n.

**How the definition helps.** The primitive nth roots are the powers ζᵏ of one of them with 1 ≤ k ≤ n and k coprime to n, so the product has φ(n) linear factors (our own). The work moves to proving the product irreducible, which identifies it with the minimal polynomial of one primitive root (our own).

**Wikipedia:** [Cyclotomic polynomial](https://en.wikipedia.org/wiki/Cyclotomic_polynomial). It says: “The degree of Φₙ, or in other words the number of nth primitive roots of unity, is φ(n)”

**Sources:** none listed.

### The minimal polynomial definition makes cyclotomic polynomials irreducible

**Remember:** The nth cyclotomic polynomial is the monic minimal polynomial over ℚ of a complex root of unity of order exactly n.

*True by definition.* MSC 12E05 (Polynomials in general fields (irreducibility, etc.)). arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The nth cyclotomic polynomial is the monic minimal polynomial over ℚ of a complex root of unity of order exactly n.

**Problem.** The nth cyclotomic polynomial is irreducible over ℚ.

**How the definition helps.** A minimal polynomial is irreducible, since a factor of lower degree would also vanish at the chosen root (our own). The work moves to showing that all primitive nth roots are conjugate, so this agrees with the product definition (our own).

**Wikipedia:** [Cyclotomic polynomial](https://en.wikipedia.org/wiki/Cyclotomic_polynomial). It says: “irreducible over the field of the rational numbers.”

**Sources:** none listed.

### The recursive definition gives integer coefficients for cyclotomic polynomials

**Remember:** With Φ₁(x) = x − 1, for n &gt; 1 the nth cyclotomic polynomial Φₙ(x) is xⁿ − 1 divided by the product of Φ<sub>d</sub>(x) over proper positive divisors d of n.

*True by definition.* MSC 12E05 (Polynomials in general fields (irreducibility, etc.)). arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Set Φ₁(x) = x − 1. For n &gt; 1, let Φₙ(x) be xⁿ − 1 divided by the product of Φ<sub>d</sub>(x) over the proper positive divisors d of n.

**Problem.** Every cyclotomic polynomial has integer coefficients.

**How the definition helps.** By induction each Φ<sub>d</sub> is monic with integer coefficients, so long division of xⁿ − 1 by their product introduces no denominators (our own). The division is exact, because grouping the complex roots of xⁿ − 1 by their orders shows that the product divides it.

**Paper or page:** [Cyclotomic Polynomial has Integer Coefficients](https://proofwiki.org/wiki/Cyclotomic_Polynomial_has_Integer_Coefficients). It says: “Then the nth cyclotomic polynomial Φₙ(x) has integer coefficients.”

**Sources:** none listed.

### Finite fields as Frobenius fixed fields make intersections use greatest common divisors

**Remember:** In an algebraic closure of 𝔽ₚ with Frobenius σ(x) = xᵖ, the subfield of size pⁿ consists of the elements fixed by σⁿ.

*True by definition.* MSC 12E20 (Finite fields (field-theoretic aspects)), 12F10. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Fix an algebraic closure K of 𝔽ₚ with Frobenius map σ(x) = xᵖ. The subfield of K of size pⁿ is the set of elements that σⁿ fixes.

**Problem.** The intersection of the finite subfields of degrees m and n has degree gcd(m, n) over the prime field.

**How the definition helps.** An element lies in both subfields when σᵐ and σⁿ fix it, that is, when the whole group they generate fixes it (our own). By Bézout's identity, that group is generated by σ to the power gcd(m, n) (our own). The work moves to proving that σ is bijective on K and that σⁿ has exactly pⁿ fixed points (our own).

**nLab:** [finite field](https://ncatlab.org/nlab/show/finite+field). It says: “may be defined to be the fixed field of the automorphism σⁿ: K → K.”

**Sources:** none listed.

### Fixed points of Frobenius give fields of every prime power size

**Remember:** For prime p and q = pⁿ, 𝔽<sub>q</sub> is the set of roots of x<sup>q</sup> − x in an algebraic closure of 𝔽ₚ, the elements fixed by x ↦ x<sup>q</sup>.

*True by definition.* MSC 12E20 (Finite fields (field-theoretic aspects)). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a prime p and put q = pⁿ. Define 𝔽q as the set of roots of xᑫ − x in an algebraic closure of 𝔽ₚ, the elements that the map x ↦ xᑫ fixes.

**Problem.** For every prime p and positive integer n, a field of size pⁿ exists and is unique up to isomorphism.

**How the definition helps.** Raising to the power q preserves sums and products, so its fixed elements form a field (our own). The polynomial xᑫ − x has derivative −1, so it has exactly q distinct roots. In any field of size q every element satisfies xᑫ = x, by Lagrange's theorem. So that field is a splitting field of xᑫ − x over 𝔽ₚ, which is unique up to isomorphism.

**Paper or page:** [Theorem 4.2. (Complete classification of finite fields)](https://venhance.github.io/napkin/Napkin.pdf). It says: “A field $F$ is a finite field with $p<sup>n$</sup> elements if and only if it is a splitting field of $x<sup>p<sup>n</sup></sup>-x$ over $\\FF<sub>p</sub>$.”

**Sources:** none listed.

### Surjective Frobenius makes every finite field perfect

**Remember:** A field of prime characteristic p is perfect when every element has a pth root in it, meaning the Frobenius map x ↦ xᵖ is onto.

*True by definition.* MSC 12E20 (Finite fields (field-theoretic aspects)). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A field of prime characteristic p is perfect when every element has a pth root in it, that is, when the Frobenius map x ↦ xᵖ is onto.

**Problem.** Every finite field is perfect.

**How the definition helps.** Frobenius is a field homomorphism, so it is injective, and an injective map from a finite set to itself is onto (our own).

**Paper or page:** [Theorem 5.6. (Finite fields are perfect)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Suppose F is a field with finitely many elements. Then it is perfect.”

**Sources:** none listed.

### A commutative unital ring with exactly two ideals is a field

**Remember:** A field is a commutative ring R with 1 ≠ 0 where every nonzero element a has an inverse, meaning the ideal Ra contains 1.

*Rules out counterexamples.* MSC 12E99 (General field theory), 13A15. arXiv math.RA, math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A field is a commutative ring R with 1 ≠ 0 in which every nonzero element a has an inverse. Equivalently, the ideal Ra of multiples of a contains 1.

**Problem.** A commutative ring with unity is a field exactly when its only ideals are {0} and the whole ring, and these two are different.

**How the definition helps.** In a field every nonzero a is a unit, so any ideal containing a contains 1 and hence the whole ring. Conversely, if the only ideals are {0} and R, then Ra = R for a ≠ 0, so ra = 1 for some r (our own). Asking that the two ideals differ excludes the zero ring, just as 1 ≠ 0 does (our own).

**Paper or page:** [Commutative and Unitary Ring with 2 Ideals is Field](https://proofwiki.org/wiki/Commutative_and_Unitary_Ring_with_2_Ideals_is_Field), [Field has 2 Ideals](https://proofwiki.org/wiki/Field_has_2_Ideals), [Non-Commutative Ring with Unity and 2 Ideals not necessarily Division Ring](https://proofwiki.org/wiki/Non-Commutative_Ring_with_Unity_and_2_Ideals_not_necessarily_Division_Ring). It says: “That is, such that (R, +, ∘) has no non-null proper ideals. Then (R, +, ∘) is a field.”

**Sources:**

- [ProofWiki, Commutative and Unitary Ring with 2 Ideals is Field](https://proofwiki.org/wiki/Commutative_and_Unitary_Ring_with_2_Ideals_is_Field)
- [ProofWiki, Field has 2 Ideals](https://proofwiki.org/wiki/Field_has_2_Ideals)
- [ProofWiki, Non-Commutative Ring with Unity and 2 Ideals not necessarily Division Ring](https://proofwiki.org/wiki/Non-Commutative_Ring_with_Unity_and_2_Ideals_not_necessarily_Division_Ring)

### Sending 1 to 1 makes every field homomorphism injective

**Remember:** A unital field homomorphism between fields K and L is a map that preserves sums and products and sends 1 to 1.

*Rules out counterexamples.* MSC 12E99 (General field theory), 13B10, 13A35. arXiv math.RA, math.AC. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A unital field homomorphism f from K to L is a map that respects sums and products and sends 1 to 1.

**Problem.** Every unital field homomorphism is injective. So a surjective one is an isomorphism, and the Frobenius map x ↦ xᵖ is injective in characteristic p.

**How the definition helps.** The kernel of f is an ideal of the field K, so it is {0} or K. Since f(1) = 1 ≠ 0, it is {0}, and f is injective. ProofWiki keeps the zero map as a second case, and in our own reading the condition 1 ↦ 1 removes it.

**Paper or page:** [Field Homomorphism is either Trivial or Injection](https://proofwiki.org/wiki/Field_Homomorphism_is_either_Trivial_or_Injection), [Surjective Field Homomorphism is Field Isomorphism](https://proofwiki.org/wiki/Surjective_Field_Homomorphism_is_Field_Isomorphism), [Frobenius Endomorphism on Field is Injective](https://proofwiki.org/wiki/Frobenius_Endomorphism_on_Field_is_Injective). It says: “Then φ is either an injection or the trivial homomorphism.”

**Sources:**

- [ProofWiki, Field Homomorphism is either Trivial or Injection](https://proofwiki.org/wiki/Field_Homomorphism_is_either_Trivial_or_Injection)
- [ProofWiki, Surjective Field Homomorphism is Field Isomorphism](https://proofwiki.org/wiki/Surjective_Field_Homomorphism_is_Field_Isomorphism)
- [ProofWiki, Frobenius Endomorphism on Field is Injective](https://proofwiki.org/wiki/Frobenius_Endomorphism_on_Field_is_Injective)

### The group exponent makes finite multiplicative subgroups cyclic

**Remember:** The exponent of a finite group is the least positive power sending every element to 1, the least common multiple of element orders.

*True by definition.* MSC 12E99 (General field theory), 12E05. arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The exponent e of a finite group is the least positive integer such that the eth power of every element is 1. It is the least common multiple of the element orders.

**Problem.** Every finite subgroup of the multiplicative group of a field is cyclic.

**How the definition helps.** Every element of the subgroup is a root of xᵉ − 1, which has at most e roots in a field, so the subgroup has at most e elements (our own). The structure theorem for finite abelian groups gives an element of order e. Its e powers then fill the subgroup (our own).

**nLab:** [root of unity](https://ncatlab.org/nlab/show/root+of+unity). It says: “Let G be a finite subgroup of the multiplicative group k∗ of a field k. Then G is cyclic.”

**Sources:** none listed.

### A normal closure is the field generated by all conjugates

**Remember:** Inside an algebraic closure, the normal closure of a finite extension E/F is the field generated by all images of E under embeddings fixing F.

*True by definition.* MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Inside a fixed algebraic closure, the normal closure of a finite extension E/F is the field generated by all images of E under embeddings that fix F.

**Problem.** The normal closure of a finite extension is the unique smallest normal extension of the base containing it inside the chosen algebraic closure.

**How the definition helps.** Every normal field containing E must contain each such image, so the generated field lies inside every candidate (our own). The images contain all roots of the minimal polynomials of finitely many generators of E, by the theorem that extends embeddings to the algebraic closure. Those roots generate the field, so it is a splitting field and hence normal.

**Paper or page:** [Lemma 9.16.3.](https://stacks.math.columbia.edu/tag/09DT). It says: “There exists a unique smallest finite extension K/E such that K is normal over F.”

**Sources:** none listed.

### Adjoining a root by a quotient makes its embeddings easy

**Remember:** For algebraic a over F with minimal polynomial m, F\[x\]/(m) equates F-polynomials differing by a multiple of m, modeling F(a) with x as a.

*True by definition.* MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Let a be algebraic over F with minimal polynomial m. The quotient ring F\[x\]/(m) consists of the polynomials over F, two being equal when m divides their difference. It is a model of F(a), with x standing for a.

**Problem.** For each extension L/F, evaluation at a bijects the F-embeddings F(a) → L with the roots of m in L.

**How the definition helps.** An F-embedding of F\[x\]/(m) into L is fixed by where it sends x, and that image must be a root of m. Conversely, evaluation at a root b of m in L gives the same value on polynomials that differ by a multiple of m, so it is a well-defined embedding (our own). The work lies in identifying F(a) with the quotient.

**Paper or page:** [Universal Property for Simple Field Extensions](https://proofwiki.org/wiki/Universal_Property_for_Simple_Field_Extensions). It says: “Then there exists a unique field homomorphism ψ : K(α) → L extending φ that sends α to β.”

**Sources:** none listed.

### Algebraicity makes algebraic closures unique up to isomorphism

**Remember:** An algebraic closure of F is an algebraic, algebraically closed extension: every element solves a nonzero F-polynomial and every nonconstant polynomial has a root.

*Rules out counterexamples.* MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An algebraic closure of a field F is an extension of F that is algebraic over F and algebraically closed. Algebraic means every element is a root of a nonzero polynomial over F, and algebraically closed means every nonconstant polynomial has a root.

**Problem.** Any two algebraic closures of F are isomorphic by a map that fixes F.

**How the definition helps.** The embedding theorem gives a map over F from one closure into the other, and its image is algebraically closed (our own). The target is algebraic over this image, so the image is everything (our own). Without algebraicity, ℂ and an algebraic closure of ℂ(t) are not isomorphic over ℂ (our own).

**Paper or page:** [Lemma 9.10.6.](https://stacks.math.columbia.edu/tag/09GV). It says: “Any two algebraic closures of a field are isomorphic.”

**Sources:** none listed.

### Constructible numbers sit at the top of towers of degree-2 steps

**Remember:** A real number is constructible from a unit segment if it sits atop a quadratic tower: a finite chain of real fields from ℚ with degree-2 steps.

*Makes the theorem clean to state or prove.* MSC 12F05 (Algebraic field extensions), 51M04. arXiv math.AC, math.MG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A quadratic tower is a finite chain of real fields that starts at ℚ, each field of degree two over the one before. A real number is constructible from a unit segment when it lies in the top field of a quadratic tower.

**Problem.** Doubling the cube and trisecting a general angle are impossible with straightedge and compass (Wantzel, 1837).

**How the definition helps.** By the tower law, a constructible number has degree over ℚ dividing the degree of its tower, a power of two (our own). Doubling a unit cube needs ∛2, and trisecting 60° needs cos 20°, and both have degree three.

**Wikipedia:** [Constructible number](https://en.wikipedia.org/wiki/Constructible_number). It says: “It follows from this decomposition that the degree of the field extension \[ℚ(γ):ℚ\] is 2ʳ, where r counts the number of quadratic extension steps.”

**Sources:**

- [P. L. Wantzel, Recherches sur les moyens de reconnaître si un Problème de Géométrie peut se résoudre avec la règle et le compas, Journal de Mathématiques Pures et Appliquées 2 (1837), 366–372](http://www.numdam.org/item/JMPA_1837_1_2__366_0/)

### Defining field trace as a matrix trace makes it linear

**Remember:** For a finite extension L/K, the field trace of a ∈ L is the matrix trace of the K-linear multiplication-by-a map on L.

*True by definition.* MSC 12F05 (Algebraic field extensions), 11R04. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a finite extension L/K, the trace of an element a of L is the matrix trace of the K-linear map on L that multiplies by a.

**Problem.** The field trace is linear over the base field.

**How the definition helps.** Multiplication by xa + yb is x times multiplication by a plus y times multiplication by b, so linearity of matrix trace gives the theorem (our own). With the other definition, a sum of the roots of the minimal polynomial counted \[L : K(a)\] times, the roots for a + b are not sums of roots for a and b (our own). The Napkin proves that the two definitions agree for number fields.

**Paper or page:** [Theorem 2.8. (Morally correct definition of norm and trace)](https://venhance.github.io/napkin/Napkin.pdf). It says: “the trace of α equals the trace”

**Sources:** none listed.

### Defining normal extensions as splitting fields makes composita normal

**Remember:** A normal extension of K is the splitting field of a family of polynomials over K, generated over K by all their roots.

*True by definition.* MSC 12F05 (Algebraic field extensions), 12F10. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A normal extension of K is a splitting field of some family of polynomials over K, the field generated over K by all their roots.

**Problem.** The compositum of normal algebraic extensions in a common algebraic closure is normal. The compositum is the smallest field containing them all.

**How the definition helps.** The compositum is generated by all roots of the union of the families, so it is again a splitting field (our own). The work moves to proving that splitting fields meet the other test, that every irreducible polynomial over K with one root in the field splits there (our own).

**nLab:** [normal field extension](https://ncatlab.org/nlab/show/normal+field+extension). It says: “A field extension K ⊂ L is said to be normal if L is the splitting field of a family of polynomials in K\[x\].”

**Sources:** none listed.

### Finite coefficient fields make algebraic extensions transitive

**Remember:** An element is algebraic over a field when it solves a nonzero polynomial over that field, equivalently generating a finite-degree extension.

*True by definition.* MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An element is algebraic over a field when it is a root of a nonzero polynomial over that field. Equivalently, adjoining it gives an extension of finite degree.

**Problem.** Let E/F and F/K be algebraic field extensions. Then E is algebraic over K.

**How the definition helps.** An element a of E satisfies a polynomial over F with finitely many coefficients, each algebraic over K, so they generate a finite extension F₀ of K (our own). Then F₀(a) is finite over F₀, so finite over K by the tower law, and a is algebraic over K (our own). The work is the equivalence between the polynomial test and finite degree (our own).

**Paper or page:** [Transitivity of Algebraic Extensions](https://proofwiki.org/wiki/Transitivity_of_Algebraic_Extensions). It says: “Let E / F / K be a tower of field extensions. Let E be algebraic over F. Let F be algebraic over K. Then E is algebraic over K.”

**Sources:** none listed.

### Finite degree forces every element to satisfy a polynomial

**Remember:** An extension has finite degree when it has a finite basis over the base field, and an element is algebraic when a nonzero base-field polynomial vanishes at it.

*True by definition.* MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A field extension has finite degree if it has a finite basis over its base field. An element is algebraic if some nonzero polynomial over the base field vanishes at it.

**Problem.** Every finite-degree field extension is algebraic, meaning that all its elements are algebraic over the base field.

**How the definition helps.** In dimension d, the first d + 1 powers of any element, starting with 1, must be linearly dependent (our own). Their dependence gives a polynomial equation with coefficients in the base field.

**Paper or page:** [Lemma 9.8.5.](https://stacks.math.columbia.edu/tag/09GG). It says: “A finite extension is algebraic.”

**Sources:** none listed.

### Finite extensions keep algebraic elements closed under field operations

**Remember:** An element of E is algebraic over F when it lies in a finite extension of F inside E, matching vanishing of a nonzero F-polynomial.

*True by definition.* MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Call an element of E algebraic over F when it lies in some finite extension of F inside E. This agrees with the usual test, a nonzero polynomial over F that vanishes at it.

**Problem.** In any field extension E/F, the elements algebraic over F form a field. Any finite set of these elements generates a finite extension of F.

**How the definition helps.** Adjoining algebraic elements one at a time gives finite steps, so by the tower law F(a, b) is finite over F (our own). So a ± b, ab and a/b lie in a finite extension and are algebraic. The same argument shows that any finite set generates a finite extension.

**Paper or page:** [Lemma 9.8.7.](https://stacks.math.columbia.edu/tag/09GI). It says: “Then the elements of E algebraic over k form a subextension of E/k.”

**Sources:** none listed.

### Matrices of multiplication make trace transitive in towers

**Remember:** For a finite extension E/F and a ∈ E, the field trace of a is the sum of the diagonal entries of the matrix of F-linear multiplication by a on E.

*True by definition.* MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a finite field extension E/F and an element a of E, multiplication by a is an F-linear map on E. Its matrix trace, the sum of its diagonal entries, is the field trace of a.

**Problem.** In a tower of finite field extensions, the trace from the largest field to the smallest equals the composition of the two intermediate traces.

**How the definition helps.** Build a basis of E over F from products of a basis of E over the middle field and one of the middle field over F (our own). The matrix of a over F then has one block for each entry of its matrix over the middle field, namely that entry's matrix over F. The full trace sums the traces of the diagonal blocks, which by linearity is the lower trace of the upper trace.

**Paper or page:** [Lemma 9.20.5.](https://stacks.math.columbia.edu/tag/0BIJ). It says: “Let M/L/K be a tower of finite extensions of fields. Then Trace₍M/K₎ = Trace₍L/K₎ ∘ Trace₍M/L₎”

**Sources:** none listed.

### Norms as products over embeddings compose down towers of separable extensions

**Remember:** For a finite separable extension L/K and algebraic closure Ω of K, the norm of a ∈ L is the product of σ(a) over all K-embeddings σ: L → Ω.

*True by definition.* MSC 12F05 (Algebraic field extensions), 12F10. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let L/K be a finite separable extension and Ω an algebraic closure of K. The norm of an element a of L is the product of its images σ(a) under all K-embeddings σ of L into Ω.

**Problem.** Take finite separable extensions K ⊂ L ⊂ M. The norm from M to K is the norm from M to L followed by the norm from L to K.

**How the definition helps.** Group the K-embeddings of M by their restriction τ to L (our own). Extend τ to an automorphism of Ω, and compose it with the L-embeddings of M to get exactly the embeddings above τ. So their product at a is τ applied to the norm of a from M to L. Multiplying over all τ gives the norm from L to K of that norm (our own).

**Paper or page:** [Lemma 9.20.5.](https://stacks.math.columbia.edu/tag/0BIJ). It says: “Let M/L/K be a tower of finite extensions of fields.”

**Sources:** none listed.

### Polynomial remainders give the degree of a simple algebraic extension

**Remember:** For monic irreducible m of degree d over F, F\[x\]/(m) equates F-polynomials differing by a multiple of m, with the class of x as a root of m.

*True by definition.* MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a monic irreducible polynomial m of degree d over F, the field F\[x\]/(m) consists of polynomials over F, two being equal when m divides their difference. The class of x is a root of m.

**Problem.** If m has degree d, the field generated by a root has degree d over F. The first d powers of the root, starting with 1, form a basis.

**How the definition helps.** Division by m gives each class exactly one remainder of degree below d, so the classes of 1, x, …, xᵈ⁻¹ form a basis (our own). Evaluation at the root identifies this field with the field that the root generates.

**Paper or page:** [Lemma 9.9.2.](https://stacks.math.columbia.edu/tag/09GN). It says: “The degree of the minimal polynomial is \[k(α) : k\].”

**Sources:** none listed.

### Quadratic towers rule out doubling the cube

**Remember:** A real length is constructible from a unit segment when it lies at the top of a quadratic tower, a finite chain of real fields from ℚ in degree-2 steps.

*Makes the theorem clean to state or prove.* MSC 12F05 (Algebraic field extensions), 51M15. arXiv math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A quadratic tower is a finite chain of real fields that starts at ℚ, each field of degree two over the one before. A real length is constructible from a unit segment when it lies in the top field of a quadratic tower.

**Problem.** No straightedge and compass construction can double the volume of a given cube by constructing its new edge.

**How the definition helps.** By the tower law, every constructible number has degree a power of two over ℚ (our own). The doubled edge ∛2 is a root of x³ − 2, which has no rational root and so is irreducible, giving degree three. The geometric work is identifying constructible lengths with quadratic towers.

**Paper or page:** [Doubling the Cube by Compass and Straightedge Construction is Impossible](https://proofwiki.org/wiki/Doubling_the_Cube_by_Compass_and_Straightedge_Construction_is_Impossible). It says: “There is no compass and straightedge construction to allow a cube to be constructed whose volume is double that of a given cube.”

**Sources:**

- [P. Wantzel, Recherches sur les moyens de reconnaître si un Problème de Géométrie peut se résoudre avec la règle et le compas, 1837](https://www.numdam.org/item/JMPA_1837_1_2__366_0/)

### Quadratic towers rule out squaring the circle

**Remember:** A quadratic tower is a finite chain of degree-2 real fields from ℚ, and a constructible real length lies at its top.

*Makes the theorem clean to state or prove.* MSC 12F05 (Algebraic field extensions), 51M15. arXiv math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A quadratic tower is a finite chain of real fields that starts at ℚ, each field of degree two over the one before. A real length is constructible from a unit segment when it lies in the top field of a quadratic tower.

**Problem.** A straightedge and compass cannot construct a square with the area of a given circle.

**How the definition helps.** Every number in a quadratic tower is algebraic, so a constructible side s would make s² = π algebraic (our own). Lindemann’s theorem says that π is transcendental (our own). The other work is identifying constructible lengths with quadratic towers (our own).

**Paper or page:** [Squaring the Circle by Compass and Straightedge Construction is Impossible](https://proofwiki.org/wiki/Squaring_the_Circle_by_Compass_and_Straightedge_Construction_is_Impossible). It says: “There is no compass and straightedge construction to allow a square to be constructed whose area is equal to that of a given circle.”

**Sources:**

- [F. Lindemann, Ueber die Zahl π, 1882](https://doi.org/10.1007/BF01446522)

### Quadratic towers rule out trisecting a 60 degree angle

**Remember:** A quadratic tower is a finite chain of degree-2 real fields from ℚ, and a constructible real length lies at its top.

*Makes the theorem clean to state or prove.* MSC 12F05 (Algebraic field extensions), 51M15. arXiv math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A quadratic tower is a finite chain of real fields that starts at ℚ, each field of degree two over the one before. A real length is constructible from a unit segment when it lies in the top field of a quadratic tower.

**Problem.** A straightedge and compass cannot trisect every angle. In particular, they cannot trisect a 60° angle.

**How the definition helps.** By the tower law, every constructible number has degree a power of two over ℚ (our own). Trisecting 60° would make 2 cos 20° constructible, and the triple-angle formula makes it a root of x³ − 3x − 1. Neither 1 nor −1 is a root, so this cubic is irreducible and the number has degree three.

**Paper or page:** [Trisecting the Angle by Compass and Straightedge Construction is Impossible](https://proofwiki.org/wiki/Trisecting_the_Angle_by_Compass_and_Straightedge_Construction_is_Impossible). It says: “There is no compass and straightedge construction for the trisection of the general angle.”

**Sources:**

- [P. Wantzel, Recherches sur les moyens de reconnaître si un Problème de Géométrie peut se résoudre avec la règle et le compas, 1837](https://www.numdam.org/item/JMPA_1837_1_2__366_0/)

### Requiring the minimal polynomial to be monic makes it unique

**Remember:** The minimal polynomial of α over K is the lowest-degree polynomial over K with leading coefficient 1 and root α.

*Rules out counterexamples.* MSC 12F05 (Algebraic field extensions), 12E05. arXiv math.RA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The minimal polynomial of α over K is the monic polynomial, one with leading coefficient 1, of smallest degree over K that has α as a root.

**Problem.** For each element α that is algebraic over K, there is exactly one minimal polynomial.

**How the definition helps.** Without the word monic, every nonzero constant multiple of a smallest polynomial would also be smallest. Two monic ones of the same degree differ by a polynomial of lower degree that vanishes at α, so the difference is 0 (our own).

**Paper or page:** [Minimal Polynomial is Unique](https://proofwiki.org/wiki/Minimal_Polynomial_is_Unique). It says: “Let α ∈ L be algebraic over K. Then the minimal polynomial of α over K is unique.”

**Sources:**

- [ProofWiki, Minimal Polynomial is Unique](https://proofwiki.org/wiki/Minimal_Polynomial_is_Unique)

### Root generators make splitting fields unique

**Remember:** A splitting field of a nonconstant polynomial factors it into linear factors and is generated by its roots.

*Makes the theorem clean to state or prove.* MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A splitting field of a nonconstant polynomial is an extension where the polynomial factors into linear factors and its roots generate the field.

**Problem.** Any two splitting fields of a nonconstant polynomial are isomorphic over its coefficient field.

**How the definition helps.** The extension theorem gives an embedding over the base of the first splitting field into an algebraic closure containing the second (our own). It sends the roots in the first field bijectively onto the roots in the second. Those roots generate the second field, so the embedding is onto (our own).

**Paper or page:** [Lemma 9.16.1.](https://stacks.math.columbia.edu/tag/09HU). It says: “Moreover, the field extension E/F is normal and unique up to (nonunique) isomorphism.”

**Sources:** none listed.

### Splitting over the base keeps the upper extension normal

**Remember:** A finite extension L/F is normal when L is the splitting field of a polynomial over F, generated over F by its roots.

*True by definition.* MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite extension L/F is normal if L is the splitting field of a polynomial over F. This means that the roots all lie in L and generate it over F.

**Problem.** If L/F is a finite normal extension and E is an intermediate field, then L/E is normal.

**How the definition helps.** The same polynomial splits over L and its roots still generate L over the larger base E (our own). The work moves to proving that the splitting field definition agrees with the test using irreducible polynomials (our own).

**Paper or page:** [Lemma 9.15.2.](https://stacks.math.columbia.edu/tag/09HN). It says: “If K is normal over F, then K is normal over E.”

**Sources:** none listed.

### The field norm as a determinant multiplies because multiplication maps compose

**Remember:** The norm of a in a finite extension L/K is the determinant of the K-linear map on L multiplying by a.

*True by definition.* MSC 12F05 (Algebraic field extensions), 11R04. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a finite extension L/K, the norm of an element a of L is the determinant of the K-linear map on L that multiplies by a.

**Problem.** The norm of a product equals the product of the norms.

**How the definition helps.** Multiplying by b and then by a is multiplying by ab, so the product rule for determinants gives the theorem (our own). With the other definition, a product of the roots of the minimal polynomial counted \[L : K(a)\] times, the roots for ab are not products of roots for a and b (our own). The work moves to proving that the two definitions agree (our own).

**Wikipedia:** [Field norm](https://en.wikipedia.org/wiki/Field_norm). It says: “is defined as the determinant of this linear transformation.”

**Sources:** none listed.

### The minimal polynomial generates all polynomial relations

**Remember:** The minimal polynomial of an algebraic element a is the monic generator of the ideal of base-field polynomials vanishing at a.

*True by definition.* MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The minimal polynomial of an algebraic element a is the monic generator of the ideal of polynomials over the base field that vanish at a.

**Problem.** Every polynomial over the base field that vanishes at a is divisible by the minimal polynomial of a.

**How the definition helps.** A generator of an ideal divides every member of it (our own). For the usual least-degree definition, divide a vanishing polynomial by the minimal polynomial. The remainder also vanishes at a, so minimality forces it to be zero.

**Paper or page:** [Polynomial with Algebraic Number as Root is Multiple of Minimal Polynomial](https://proofwiki.org/wiki/Polynomial_with_Algebraic_Number_as_Root_is_Multiple_of_Minimal_Polynomial). It says: “Then P(x) is a multiple of the minimal polynomial m(x) in z over F.”

**Sources:** none listed.

### The polynomial root definition keeps algebraically closed fields infinite

**Remember:** A field is algebraically closed when every nonconstant polynomial over it has a root in it.

*Rules out counterexamples.* MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A field is algebraically closed when every nonconstant polynomial over it has a root in it.

**Problem.** Every algebraically closed field is infinite.

**How the definition helps.** In a finite field, the product of x − a over all elements a, plus 1, is a nonconstant polynomial equal to 1 everywhere, so it has no root (our own). The equivalent definition, no proper algebraic extension, follows by adjoining roots.

**Paper or page:** [Algebraically Closed Field is Infinite](https://proofwiki.org/wiki/Algebraically_Closed_Field_is_Infinite). It says: “Then F is infinite.”

**Sources:** none listed.

### The root test makes intersections of normal extensions normal

**Remember:** An algebraic extension L/K is normal when every irreducible polynomial over K with one root in L has all its roots in L.

*True by definition.* MSC 12F05 (Algebraic field extensions), 12F10. arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An algebraic extension L of K is normal if every irreducible polynomial over K with one root in L has all its roots in L.

**Problem.** Let E and F be normal extensions of K in a common field. Then E ∩ F is normal over K.

**How the definition helps.** If an irreducible polynomial over K has a root in E ∩ F, then all its roots lie in E and all lie in F (our own). Inside the common field these roots are the same elements, so they lie in E ∩ F.

**Wikipedia:** [Normal extension](https://en.wikipedia.org/wiki/Normal_extension). It says: “If E and F are normal extensions of K contained in L, then the compositum EF and E ∩ F are also normal extensions of K.”

**Sources:** none listed.

### Tower degrees multiply because bases multiply

**Remember:** The degree \[E : F\] of a field extension is the dimension of E as an F-vector space, the size of a basis.

*True by definition.* MSC 12F05 (Algebraic field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The degree \[E : F\] of a field extension is the dimension of E as a vector space over F, the size of a basis.

**Problem.** For finite field extensions L/E and E/F, the degree of L/F is the product of their degrees.

**How the definition helps.** If the aᵢ form a basis of L over E and the bⱼ a basis of E over F, the products aᵢbⱼ form a basis of L over F (our own). Expand an element in the aᵢ, then each coefficient in the bⱼ. Uniqueness at both steps gives independence.

**Paper or page:** [Lemma 9.7.7.](https://stacks.math.columbia.edu/tag/09G9). It says: “Suppose given a tower of fields F/E/k. Then \[F:k\] = \[F:E\]\[E:k\]”

**Sources:** none listed.

### A primitive root turns cyclotomic automorphisms into multiplication modulo n

**Remember:** The nth cyclotomic field is ℚ(ζ), generated over ℚ by a complex root of unity ζ of exact order n.

*Makes the theorem clean to state or prove.* MSC 12F10 (Separable extensions, Galois theory), 11R18. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The nth cyclotomic field is ℚ(ζ), where ζ is a complex root of unity of exact order n.

**Problem.** The Galois group of the nth cyclotomic field is isomorphic to the multiplicative group of invertible residues modulo n.

**How the definition helps.** An automorphism of ℚ(ζ) is fixed by where it sends ζ, and it must send ζ to some ζᵏ with k coprime to n (our own). Sending an automorphism to its exponent k gives an injective map to (ℤ/nℤ)ˣ, and composition multiplies exponents (our own). The work is the irreducibility of the cyclotomic polynomial, which makes every such k occur (our own).

**Wikipedia:** [Cyclotomic field](https://en.wikipedia.org/wiki/Cyclotomic_field). It says: “the multiplicative group (ℤ/nℤ)ˣ, which consists of the invertible residues modulo n”

**Sources:** none listed.

### Artin–Schreier polynomials replace roots in degree equal to the characteristic

**Remember:** Over a field K of prime characteristic p, an Artin–Schreier polynomial has the form xᵖ − x − a with a ∈ K.

*Makes the theorem clean to state or prove.* MSC 12F10 (Separable extensions, Galois theory), 12E10. arXiv math.NT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Over a field K of prime characteristic p, an Artin–Schreier polynomial is xᵖ − x − a with a ∈ K.

**Problem.** Every Galois extension of degree p of a field of characteristic p is the splitting field of an Artin–Schreier polynomial.

**How the definition helps.** A root u of an Artin–Schreier polynomial gives all the roots u + i with i in 𝔽ₚ, so u generates the splitting field (our own). For a generator σ of the Galois group, additive Hilbert 90 gives u with σ(u) = u + 1, since 1 has trace zero. Then u generates the extension, and σ fixes a = uᵖ − u, so a lies in K (our own).

**Wikipedia:** [Artin–Schreier theory](https://en.wikipedia.org/wiki/Artin%E2%80%93Schreier_theory), [Kummer theory](https://en.wikipedia.org/wiki/Kummer_theory). It says: “Artin–Schreier theory is a branch of Galois theory, specifically a positive characteristic analogue of Kummer theory, for Galois extensions of degree equal to the characteristic p.”

**Sources:**

- [Emil Artin and Otto Schreier, Eine Kennzeichnung der reell abgeschlossenen Körper, Abhandlungen aus dem Mathematischen Seminar der Universität Hamburg 5 (1927)](https://doi.org/10.1007/BF02952522)
- [Ernst Witt, Zyklische Körper und Algebren der Charakteristik p vom Grad pⁿ, Journal für die reine und angewandte Mathematik 176 (1937)](https://doi.org/10.1515/crll.1937.176.126)

### Asking for separability makes the Galois correspondence work

**Remember:** An algebraic extension E/F is Galois when each element's minimal polynomial over F splits in E into distinct linear factors, the separability condition.

*Rules out counterexamples.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An algebraic extension E/F is Galois when the minimal polynomial over F of every element of E splits into distinct linear factors in E. The condition that the factors are distinct is called separability.

**Problem.** For a finite Galois extension E/F, the intermediate fields correspond bijectively to the subgroups of its Galois group. The group has order \[E : F\].

**How the definition helps.** With distinct roots, a finite Galois extension has exactly \[E : F\] automorphisms, and the fundamental theorem of Galois theory gives the correspondence. Without separability this fails: 𝔽ₚ(x) over 𝔽ₚ(xᵖ) has degree p but only the identity automorphism, since x is the only pth root of xᵖ (our own example).

**Wikipedia:** [Separable extension](https://en.wikipedia.org/wiki/Separable_extension). It says: “the fundamental theorem of Galois theory is a theorem about normal extensions, which remains true in non-zero characteristic only if the extensions are also assumed to be separable.”

**Sources:** none listed.

### Characteristic zero prevents inseparable irreducible polynomials

**Remember:** An irreducible polynomial f is separable when f and f′ share no nonconstant factor, and characteristic zero means no positive multiple of 1 is 0.

*Rules out counterexamples.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An irreducible polynomial f is separable when it has no repeated roots in a splitting field. This holds exactly when f and its derivative f′ have no common nonconstant factor. Characteristic zero means that no positive multiple of 1 is zero.

**Problem.** Over a field of characteristic zero, every irreducible polynomial is separable. Thus every algebraic extension of such a field is separable.

**How the definition helps.** In characteristic zero, a nonconstant f has a nonzero derivative f′ of lower degree (our own). An irreducible f shares a factor with f′ only if f divides f′, which a nonzero f′ of lower degree prevents. In characteristic 2, x² − t over 𝔽₂(t) is irreducible, but its derivative is 0 and its two roots coincide.

**Paper or page:** [Lemma 9.12.1.](https://stacks.math.columbia.edu/tag/09H0). It says: “The second case can only happen if F has characteristic p &gt; 0.”

**Sources:** none listed.

### Conjugating subgroups makes normal intermediate fields easy to recognize

**Remember:** In a finite Galois extension L/K, Fix H is the elements fixed by every map in subgroup H, uniquely giving each intermediate field.

*Makes the theorem clean to state or prove.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let L/K be a finite Galois extension with Galois group G. The fixed field Fix H of a subgroup H is the set of elements of L that every map in H fixes. By the Galois correspondence, each intermediate field is Fix H for exactly one subgroup H, its corresponding subgroup.

**Problem.** For a finite Galois extension L/K, an intermediate field is Galois over K exactly when its corresponding subgroup is normal.

**How the definition helps.** Moving a fixed field by σ ∈ G conjugates its subgroup: σ(Fix H) = Fix(σHσ⁻¹) (our own). An intermediate field M is Galois over K exactly when σ(M) = M for every σ ∈ G (our own). So M = Fix H is Galois over K exactly when σHσ⁻¹ = H for every σ, which is normality of H (our own).

**Paper or page:** [Theorem 9.21.7.](https://stacks.math.columbia.edu/tag/09DW). It says: “The normal subgroups H of G correspond exactly to those subextensions M with M/K Galois.”

**Sources:** none listed.

### Counting embeddings as separable degree makes separable degrees multiply in towers

**Remember:** The separable degree of a finite extension K/F counts the F-fixing embeddings of K into an algebraic closure Ω of F.

*True by definition.* MSC 12F10 (Separable extensions, Galois theory), 12F15. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite extension K/F, fix an algebraic closure Ω of F. The separable degree of K/F counts the embeddings K → Ω that fix every element of F.

**Problem.** Take finite extensions F ⊂ M ⊂ K. The separable degree of K over F is the product of those of K over M and M over F.

**How the definition helps.** Sort the embeddings of K by their restrictions to M (our own). Each embedding of M extends to K in the same number of ways, the separable degree of K over M (our own). The work is this extension count and Stacks Lemma 9.14.8, which matches the count with the other definitions.

**Paper or page:** [Lemma 9.14.8.](https://stacks.math.columbia.edu/tag/09HJ). It says: “Then \[K : F\]ₛ = \|Morꜰ(K, F̄)\|.”

**Sources:** none listed.

### Counting embeddings makes separability pass through finite towers

**Remember:** A finite extension E/F is separable when its F-fixing embeddings into an algebraic closure equal its degree, the maximum possible.

*True by definition.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite extension E/F is separable when its number of embeddings into an algebraic closure fixing F equals its degree, the largest possible count.

**Problem.** In a finite tower L/E/F, the extension L/F is separable exactly when L/E and E/F are separable.

**How the definition helps.** Embedding counts and degrees both multiply in a tower (our own). Each count is at most its degree, so the products are equal only if both steps are equal. The work is the multiplication of counts and their match with the distinct-root test.

**Paper or page:** [Lemma 9.12.12.](https://stacks.math.columbia.edu/tag/09HB). It says: “Let E/k and F/E be separable algebraic extensions of fields. Then F/k is a separable extension of fields.”

**Sources:** none listed.

### Cyclotomic fields make regular polygons a power of two test

**Remember:** For n ≥ 3, the nth cyclotomic field ℚ(ζ) is generated by ζ = e<sup>(2πi/n)</sup>, a regular n-gon vertex on the unit circle.

*Makes the theorem clean to state or prove.* MSC 12F10 (Separable extensions, Galois theory), 51M15. arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For n ≥ 3, the nth cyclotomic field ℚ(ζ) is generated by ζ = e<sup>(2πi/n)</sup>, a vertex of the regular n-gon on the unit circle.

**Problem.** A regular polygon with n sides can be constructed with straightedge and compass exactly when φ(n) is a power of two. Here φ(n) counts the integers from 1 to n that are coprime to n.

**How the definition helps.** The field ℚ(ζ) is Galois of degree φ(n) over ℚ, and constructing the polygon means reaching ζ by a tower of quadratic extensions (our own). The tower law then makes φ(n) a power of two necessary. Conversely, a group whose order is a power of two has a chain of subgroups of successive index two. The Galois correspondence turns that chain into the quadratic tower.

**Wikipedia:** [Constructible polygon](https://en.wikipedia.org/wiki/Constructible_polygon). It says: “Wantzel's result comes down to a calculation showing that φ(n) is a power of 2 precisely in the cases specified.”

**Sources:** none listed.

### Defining Galois extensions by fixed fields frees Galois theory from primitive elements

**Remember:** For a finite group G of automorphisms of a field E, the fixed field F is the elements of E fixed by every map in G.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.NT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let G be a finite group of automorphisms of a field E. The fixed field of G is the set F of elements of E that every element of G fixes. Artin starts Galois theory from such a pair, not from a polynomial or a primitive element.

**Problem.** If G is a finite group of automorphisms of E with fixed field F, then E over F is a Galois extension. Its degree equals the order of G, and its Galois group is G.

**How the definition helps.** Starting from G turns the degree count into linear algebra: distinct field homomorphisms are linearly independent, which gives \[E : F\] = \|G\| (our own). No primitive element is needed, unlike the older route through one generator's minimal polynomial (our own).

**Wikipedia:** [Primitive element theorem](https://en.wikipedia.org/wiki/Primitive_element_theorem), [Galois extension](https://en.wikipedia.org/wiki/Galois_extension). It says: “Emil Artin reformulated Galois theory in the 1930s without relying on primitive elements.”

**Sources:** none listed.

### Frobenius powers give every automorphism of a finite field

**Remember:** For a finite field F of size q, the Frobenius map on an extension of F raises every element to its qth power.

*True by definition.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite field F of size q, the Frobenius map of an extension field of F sends each element to its qth power.

**Problem.** The Galois group of an extension of finite fields of degree n is cyclic of order n and is generated by the Frobenius map.

**How the definition helps.** Frobenius is an automorphism of every finite extension of F that fixes F, and its kth power fixes exactly the roots of x<sup>(qᵏ)</sup> − x. In a degree n extension, which has qⁿ elements, the nth power of Frobenius fixes everything. For 0 &lt; k &lt; n, the kth power fixes at most qᵏ elements, so it is not the identity. So Frobenius has order n, the largest possible size of the Galois group (our own).

**Paper or page:** [Corollary 5.23.](https://math.uchicago.edu/~amathew/CRing.pdf). It says: “If K is a finite field, then Gal(K/F) is cyclic, generated by the Frobenius automorphism.”

**Sources:** none listed.

### Kummer theory needs the n-th roots of unity in the base field

**Remember:** Over a field K containing n distinct nth roots of unity, a Kummer extension is generated over K by nth roots of elements of K.

*Makes the theorem clean to state or prove.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.NT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let K be a field that contains n distinct nth roots of unity. A Kummer extension of K is a field generated over K by nth roots of elements of K.

**Problem.** For such a field K, the Kummer extensions are exactly the Galois extensions whose group is abelian with σⁿ = 1 for every element σ. They match the subgroups of the group K× modulo nth powers.

**How the definition helps.** Each automorphism σ multiplies an nth root α of an element of K by an nth root of unity, which lies in K (our own). So the automorphisms commute, and each has nth power the identity (our own). The extension depends only on the subgroup of K×/(K×)ⁿ generated by the elements whose roots are adjoined (our own). The Kummer correspondence matches these subgroups with the abelian extensions of this kind (our own).

**Wikipedia:** [Kummer theory](https://en.wikipedia.org/wiki/Kummer_theory). It says: “Taking n = 3, there are no degree 3 Kummer extensions of the rational number field Q, since for three cube roots of 1 complex numbers are required.”

**Sources:**

- [David Hilbert, Die Theorie der algebraischen Zahlkörper, Jahresbericht der Deutschen Mathematiker-Vereinigung 4 (1897)](http://resolver.sub.uni-goettingen.de/purl?GDZPPN002115344)

### Normality and separability give the full automorphism count

**Remember:** A finite extension E/F is Galois when it is normal, so F-fixing embeddings into an algebraic closure have image E, and separable, giving \[E : F\] of them.

*True by definition.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite extension E/F is Galois when it is normal and separable. Normal means that each embedding of E into an algebraic closure that fixes F has image E. Separable means that there are \[E : F\] such embeddings.

**Problem.** A finite extension is Galois exactly when the number of automorphisms fixing the base field equals its degree.

**How the definition helps.** Together the two conditions give \[E : F\] automorphisms (our own). Conversely, automorphisms are embeddings, and there are at most \[E : F\] embeddings, so equality forces both conditions. The work is the embedding bound and its match with the splitting and distinct-root tests.

**Paper or page:** [Lemma 9.21.2.](https://stacks.math.columbia.edu/tag/09I1). It says: “Then E is Galois over F if and only if \|Aut(E/F)\| = \[E : F\].”

**Sources:** none listed.

### Normality makes field automorphisms restrict to intermediate fields

**Remember:** An algebraic extension M/K is normal when every K-fixing embedding of M into an algebraic closure of K has image exactly M.

*Rules out counterexamples.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An algebraic extension M/K is normal if every embedding of M into an algebraic closure of K that fixes K has image exactly M.

**Problem.** In a finite tower L/M/K with M/K normal, every K-automorphism of L restricts to a K-automorphism of M.

**How the definition helps.** The restriction of τ to M is an embedding fixing K, so normality gives τ(M) = M (our own). Without normality this fails: in the splitting field of x³ − 2, some automorphisms move ∛2 to a nonreal root, so they do not preserve ℚ(∛2) (our own). The work is the match of this test with the splitting field definition (our own).

**Paper or page:** [Lemma 9.15.7.](https://stacks.math.columbia.edu/tag/0BME). It says: “If $M/K$ is normal, then any automorphism $\\tau$ of $L/K$ induces an automorphism $\\tau\|<sub>M</sub> : M \\to M$.”

**Sources:** none listed.

### Normality makes the automorphisms fix exactly the base field

**Remember:** An algebraic extension L/K is normal when every irreducible polynomial over K with one root in L has all its roots in L, and separable when they are distinct.

*Rules out counterexamples.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.NT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An algebraic extension L/K is normal if every irreducible polynomial over K with one root in L has all its roots in L. It is separable if the roots of each such polynomial are distinct.

**Problem.** An algebraic extension L of K is normal and separable exactly when the field fixed by all automorphisms of L over K is K itself.

**How the definition helps.** Normal and separable give each element outside K a different conjugate in L, and the embedding extension theorem gives an automorphism carrying it there (our own). Conversely, take the product of x − b over the distinct images b of an element under the automorphisms (our own). It has distinct roots in L and coefficients in the fixed field, so a fixed field equal to K forces both conditions (our own). In ℚ(∛2), the nonreal conjugates are missing, so every ℚ-automorphism fixes ∛2.

**Wikipedia:** [Galois extension](https://en.wikipedia.org/wiki/Galois_extension), [Normal extension](https://en.wikipedia.org/wiki/Normal_extension). It says: “a Galois extension is an algebraic field extension E/F that is normal and separable; or equivalently, E/F is algebraic, and the field fixed by the automorphism group Aut(E/F) is precisely the base field F.”

**Sources:** none listed.

### Orbit polynomials expose the irreducible factors

**Remember:** In a finite Galois extension of F, an element's orbit is its distinct Galois images, and its orbit polynomial is the product of x − b over those images b.

*True by definition.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For an element a of a finite Galois extension of F, its orbit is the set of its distinct images under the Galois group. Its orbit polynomial is the product of x − b over all b in the orbit.

**Problem.** Suppose a polynomial over F has distinct roots that all lie in a finite Galois extension of F. Its monic irreducible factors are the orbit polynomials of its roots.

**How the definition helps.** The Galois group permutes the factors of an orbit polynomial, so it fixes the coefficients, and the fixed field theorem puts them in F (our own). The minimal polynomial of a vanishes at every orbit element and divides the orbit polynomial, which has distinct roots, so the two monic polynomials agree.

**Paper or page:** [Minimal Polynomial of Element with Finite Orbit under Group of Automorphisms over Fixed Field in terms of Orbit](https://proofwiki.org/wiki/Minimal_Polynomial_of_Element_with_Finite_Orbit_under_Group_of_Automorphisms_over_Fixed_Field_in_terms_of_Orbit). It says: “Then α is algebraic over F and the product of polynomials p(x) = ∏β ∈ Λ (x − β) is the minimal polynomial of α over F.”

**Sources:** none listed.

### Over a perfect field every algebraic extension is separable

**Remember:** Over a perfect field, irreducible polynomials have no repeated roots.

*True by definition.* MSC 12F10 (Separable extensions, Galois theory), 12F15. arXiv math.NT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A field K is perfect if every irreducible polynomial over K has distinct roots in a splitting field.

**Problem.** Over a perfect field, every algebraic extension is separable. So for Galois theory over such a field, only normality needs checking.

**How the definition helps.** Every element of an algebraic extension has an irreducible minimal polynomial over K, and perfection gives it distinct roots (our own). That is exactly the separability of the element.

**Wikipedia:** [Perfect field](https://en.wikipedia.org/wiki/Perfect_field), [Separable polynomial](https://en.wikipedia.org/wiki/Separable_polynomial). It says: “Perfect fields are significant because Galois theory over these fields becomes simpler, since the general Galois assumption of field extensions being separable is automatically satisfied over these fields”

**Sources:**

- [Ernst Steinitz, Algebraische Theorie der Körper, Journal für die reine und angewandte Mathematik 137 (1910)](https://doi.org/10.1515/crll.1910.137.167)

### Root differences detect the Galois group of an irreducible cubic

**Remember:** A monic cubic's discriminant is the squared product of root differences, δ² for δ = (r₁ − r₂)(r₁ − r₃)(r₂ − r₃).

*Makes the theorem clean to state or prove.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The discriminant of a monic cubic with roots r₁, r₂, r₃ is δ², where δ = (r₁ − r₂)(r₁ − r₃)(r₂ − r₃).

**Problem.** The discriminant of an irreducible monic cubic over ℚ is a rational square exactly when its Galois group is cyclic of order three.

**How the definition helps.** Swapping two roots changes the sign of δ, so δ is rational exactly when every Galois permutation of the roots is even (our own). Irreducibility makes the group transitive on the three roots. The only transitive group of even permutations of three roots is cyclic of order three.

**Wikipedia:** [Discriminant](https://en.wikipedia.org/wiki/Discriminant). It says: “if and only if the Galois group of the cubic equation is the cyclic group of order three.”

**Sources:** none listed.

### Root generators make the Galois action faithful

**Remember:** A polynomial's splitting field is generated over its coefficient field by its roots, and its Galois group is all coefficient-fixing automorphisms of it.

*True by definition.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The splitting field of a polynomial is the field generated over its coefficient field by the roots. The Galois group of the polynomial is the group of automorphisms of the splitting field that fix the coefficient field.

**Problem.** The Galois group of a polynomial with r distinct roots embeds in the group of permutations of those r roots.

**How the definition helps.** Each automorphism in the Galois group fixes the coefficients, so it permutes the roots. Two automorphisms that permute the roots in the same way agree on all generators, so they are equal (our own).

**Paper or page:** [Automorphism Group Acts Faithfully on Generating Set](https://proofwiki.org/wiki/Automorphism_Group_Acts_Faithfully_on_Generating_Set). It says: “Then the induced group action on S is faithful.”

**Sources:** none listed.

### Separability is what the primitive element theorem needs

**Remember:** A finite extension E/F is separable when the minimal polynomial over F of each element of E has distinct roots.

*Rules out counterexamples.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.NT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A finite extension E of F is separable if the minimal polynomial over F of each element of E has distinct roots.

**Problem.** Every finite separable extension is generated by a single element. This holds for all number fields and all finite extensions of finite fields.

**How the definition helps.** A finite separable extension lies in a finite Galois extension, so by the Galois correspondence it has only finitely many intermediate fields (our own). Steinitz's theorem says that finitely many intermediate fields give a primitive element, one α with E = F(α). Without separability this fails: 𝔽ₚ(T,U) has degree p² over 𝔽ₚ(Tᵖ,Uᵖ) (our own example). Each element has its pth power in the base, so it generates an extension of degree at most p (our own example).

**Wikipedia:** [Primitive element theorem](https://en.wikipedia.org/wiki/Primitive_element_theorem). It says: “When \[E : F\] = p², there may not be a primitive element (in which case there are infinitely many intermediate fields by Steinitz's theorem).”

**Sources:**

- [Ernst Steinitz, Algebraische Theorie der Körper, Journal für die reine und angewandte Mathematik 137 (1910)](https://doi.org/10.1515/crll.1910.137.167)

### Starting from independent roots makes the general Galois group symmetric

**Remember:** For r₁, …, rₙ with no nonzero polynomial relation over ℚ, the general monic polynomial (x − r₁)⋯(x − rₙ) has coefficient field generated over ℚ by its coefficients.

*Makes the theorem clean to state or prove.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let r₁, …, rₙ be variables with no nonzero polynomial relation over ℚ. The general monic polynomial of degree n is (x − r₁)⋯(x − rₙ). Its coefficient field is the field that its coefficients generate over ℚ.

**Problem.** Over its coefficient field, the general monic polynomial of degree n has every permutation of its roots as a Galois automorphism. For n ≥ 5, no formula in radicals solves the general polynomial.

**How the definition helps.** Every permutation of the roots leaves the coefficients unchanged, and it extends to an automorphism of ℚ(r₁, …, rₙ) (our own). So the Galois group is the full symmetric group (our own). The theorem on symmetric polynomials makes the coefficients independent, so this is the general polynomial (our own). For n ≥ 5 the symmetric group is not solvable, so Galois's criterion rules out a radical formula (our own).

**Wikipedia:** [Abel–Ruffini theorem](https://en.wikipedia.org/wiki/Abel%E2%80%93Ruffini_theorem). It says: “For proving that the Galois group is 𝒮ₙ, it is simpler to start from the roots.”

**Sources:** none listed.

### The power test makes pure inseparability pass through towers

**Remember:** Over a field F of prime characteristic p, an algebraic extension E/F is purely inseparable when every α ∈ E has p<sup>n-th</sup> power in F for some n ≥ 0.

*True by definition.* MSC 12F15 (Inseparable field extensions), 12F05. arXiv math.AC, math.NT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let F be a field of prime characteristic p. An algebraic extension E of F is purely inseparable if every element α of E has α<sup>(pⁿ)</sup> in F for some n ≥ 0.

**Problem.** Let F ⊆ M ⊆ E be fields of characteristic p. If E is purely inseparable over M and M is purely inseparable over F, then E is purely inseparable over F.

**How the definition helps.** If α<sup>(pⁿ)</sup> lies in M and that element raised to pᵐ lies in F, then α<sup>(pⁿ⁺ᵐ)</sup> lies in F (our own). The minimal-polynomial definition gives no direct way to combine the two steps.

**Wikipedia:** [Purely inseparable extension](https://en.wikipedia.org/wiki/Purely_inseparable_extension). It says: “For each element α ∈ E, there exists n ≥ 0 such that \\(\\alpha<sup>p<sup>n</sup></sup>\\in F\\).”

**Sources:** none listed.

### Transcendence makes a simple extension a rational function field

**Remember:** An element a in an extension of F is transcendental over F when no nonzero polynomial over F vanishes at a.

*True by definition.* MSC 12F20 (Transcendental field extensions). arXiv math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An element a of an extension field of F is transcendental over F when no nonzero polynomial over F vanishes at a.

**Problem.** The field generated by one transcendental element over F is isomorphic over F to the rational function field in one variable.

**How the definition helps.** No nonzero polynomial vanishes at a, so every fraction p(x)/q(x) of polynomials over F with q ≠ 0 can be evaluated at a. Evaluation at a is therefore a field map from F(x), and field maps are injective (our own). Its image contains F and a and consists of fractions of polynomials in a, so it is F(a).

**Paper or page:** [Structure of Simple Transcendental Field Extension](https://proofwiki.org/wiki/Structure_of_Simple_Transcendental_Field_Extension). It says: “If α is transcendental over K then K(α) ≃ K(X).”

**Sources:** none listed.

### Equivalence of absolute values gives Ostrowski's short list

**Remember:** Two absolute values are equivalent when they induce the same topology, equivalently when one is a positive power of the other.

*Makes the theorem clean to state or prove.* MSC 12J10 (Valued fields), 11S85. arXiv math.NT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two absolute values are equivalent if they give the same topology. Equivalently, one is a positive power of the other.

**Problem.** Every nontrivial absolute value on ℚ is equivalent to the real one or to a p-adic one.

**How the definition helps.** Equivalence reduces the claim to a short list, and the proof splits by whether \|n\| is bounded on the integers (our own). If it is, the absolute value is a power of the p-adic one for the one prime with \|p\| &lt; 1 (our own). If not, it is a power of the real one (our own).

**Wikipedia:** [Ostrowski's theorem](https://en.wikipedia.org/wiki/Ostrowski%27s_theorem). It says: “is equivalent to either the usual real absolute value or a p-adic absolute value.”

**Sources:**

- [Alexander Ostrowski, Über einige Lösungen der Funktionalgleichung φ(x)·φ(y) = φ(xy), Acta Mathematica 41 (1916)](https://doi.org/10.1007/bf02422947)

### The topology of a nonarchimedean field alone fixes its unit ball, and its norm up to a power

**Remember:** A nonarchimedean field is a complete, nondiscrete topological field induced by an unspecified norm \|·\| ≥ 0 with \|ab\| = \|a\|\|b\|, \|a + b\| ≤ max(\|a\|, \|b\|), and \|a\| = 0 only for a = 0.

*True by definition.* MSC 12J25 (Non-Archimedean valued fields), 12J10, 46S10. arXiv math.NT, math.AC. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A nonarchimedean field is a topological field K that is complete and not discrete, and whose topology comes from some nonarchimedean norm \|·\| from K to ℝ<sub>≥0</sub>. Such a norm satisfies \|ab\| = \|a\|\|b\| and \|a + b\| ≤ max(\|a\|, \|b\|), and \|a\| = 0 only for a = 0. The norm is not part of the data. Only the topology is.

**Problem.** Let K be a nonarchimedean field. An element a is power-bounded if its powers a<sup>n</sup> form a bounded set. The set K° of power-bounded elements equals {a : \|a\| ≤ 1} for every norm that gives the topology, and it is a valuation ring of rank 1. So any two such norms \|·\| and \|·\|′ satisfy \|·\|′ = \|·\|<sup>s</sup> for one real number s &gt; 0.

**How the definition helps.** The definition forces every notion to depend on the topology alone, and the unit ball does. If \|a\| ≤ 1, the powers of a stay in the unit ball. If \|a\| &gt; 1, the values \|a<sup>n</sup>\| grow without bound. So K° = {a : \|a\| ≤ 1}, and this ring contains a or 1/a for each a ≠ 0. Two norms with the same unit ball order the elements of K in the same way. So their value groups, which lie in ℝ<sub>&gt;0</sub>, match by an order-preserving isomorphism, and such a map between subgroups of ℝ<sub>&gt;0</sub> is t ↦ t<sup>s</sup> (all steps our own). Scholze's paper on diamonds states the result: the norm is unique up to scaling. The work went into the last fact, about ordered subgroups of the real numbers.

**Paper or page:** [Definition 4.2.3](https://doi.org/10.23943/princeton/9780691202082.001.0001), [Étale cohomology of diamonds, Section 13 (text after Remark 13.8)](https://arxiv.org/abs/1709.07343). It says: “A nonarchimedean field is a complete nondiscrete topological field K whose topology is induced by a nonarchimedean norm \| \| : K → ℝ<sub>≥0</sub>.”

**Sources:**

- [S. Bosch, U. Güntzer and R. Remmert, Non-Archimedean Analysis, Grundlehren der mathematischen Wissenschaften 261, Springer, 1984](https://doi.org/10.1007/978-3-642-52229-1)

### The ultrametric inequality makes p-adic series converge when terms tend to zero

**Remember:** ℚₚ completes ℚ under the p-adic absolute value \|x\|ₚ = p⁻ᵛ, where v is the p-exponent of nonzero x and \|0\|ₚ = 0, obeying the ultrametric inequality \|x + y\|ₚ ≤ max(\|x\|ₚ, \|y\|ₚ).

*True by definition. Confidence: low.* MSC 12J25 (Non-Archimedean valued fields), 26E30. arXiv math.NT, math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The p-adic absolute value of a nonzero rational x is \|x\|ₚ = p⁻ᵛ, where v is the exponent of the prime p in x. Also \|0\|ₚ = 0, and ℚₚ is the completion of ℚ for this absolute value. It satisfies the ultrametric inequality \|x + y\|ₚ ≤ max(\|x\|ₚ, \|y\|ₚ).

**Problem.** In ℚₚ, a series converges exactly when its terms tend to 0.

**How the definition helps.** The ultrametric inequality bounds each finite block of terms by its largest term, so terms tending to 0 make the partial sums Cauchy (our own). Completeness then gives convergence. Conversely, the terms of any convergent series tend to 0.

**Paper or page:** [An Infinitely Large Napkin: Calculus: P Adic](https://venhance.github.io/napkin/Napkin.pdf). It says: “A series ∑ xₖ (k = 1 to ∞) in ℚₚ converges to some limit if and only if lim (k → ∞) \|xₖ\|ₚ = 0.”

**Sources:**

- [Evan Chen, An Infinitely Large Napkin (open textbook)](https://venhance.github.io/napkin/Napkin.pdf)

### Using base p for p-adic sizes makes the product formula exact

**Remember:** The p-adic absolute value of a nonzero rational r is \|r\|ₚ = p<sup>(−k)</sup>, where k is the exponent of p in r.

*True by definition.* MSC 12J25 (Non-Archimedean valued fields), 13A18. arXiv math.NT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a nonzero rational r, the p-adic absolute value is \|r\|ₚ = p<sup>(−vₚ(r))</sup>, where vₚ(r) is the exponent of the prime p in r. The base p is chosen so that \|p\|ₚ = 1/p exactly cancels the ordinary size \|p\| = p.

**Problem.** The product formula: for every nonzero rational r, \|r\| · ∏ₚ \|r\|ₚ = 1. In words, the ordinary size of r times all its p-adic sizes is exactly 1.

**How the definition helps.** By unique factorization r = ±∏ pᵏ, and each prime power gives pᵏ to \|r\|, p⁻ᵏ to \|r\|ₚ, and 1 to every other \|r\|<sub>q</sub>. So the whole product is 1. Another base gives the same topology but breaks the exact cancellation (our own).

**Wikipedia:** [P-adic valuation](https://en.wikipedia.org/wiki/P-adic_valuation). It says: “The choice of base p in the exponentiation p<sup>(−νₚ(r))</sup> makes no difference for most of the properties, but supports the product formula”

**Sources:** none listed.

### Frobenius groups irreducible factors

**Remember:** A Frobenius orbit is the set of irreducible factors reached from one by raising coefficients to the qth power.

*True by definition.* MSC 12E20 (Finite fields (field-theoretic aspects)). arXiv math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let g be a squarefree monic polynomial over 𝔽<sub>q</sub>, factored into monic irreducibles over a larger finite field. The Frobenius map raises each coefficient to the qth power, and it permutes these factors. A Frobenius orbit is the set of factors that the Frobenius map reaches from one factor.

**Problem.** The products of the Frobenius orbits, one product per orbit, are exactly the monic irreducible factors of g over 𝔽<sub>q</sub>.

**How the definition helps.** Frobenius permutes each orbit, so the orbit product has coefficients fixed by Frobenius, which lie in 𝔽<sub>q</sub> (our own). By unique factorization, a monic divisor of g over 𝔽<sub>q</sub> is the product of a Frobenius-invariant set of factors. One orbit has no smaller nonempty invariant set, so its product is irreducible.

**Paper or page:** [Closed formulas for the factorization of Xⁿ−1, the n-th cyclotomic polynomial, Xⁿ−a and f(Xⁿ) over a finite field for arbitrary positive integers n](https://arxiv.org/abs/2306.11183). It says: “Then the factorization of g into monic irreducible polynomials over 𝔽q is given by: ∏(R ∈ ℛ/∼) spin<sub>q</sub>\[R\]”

**Sources:**

- [Anna-Maurin Graner, Closed formulas for the factorization of Xⁿ−1, the n-th cyclotomic polynomial, Xⁿ−a and f(Xⁿ) over a finite field for arbitrary positive integers n](https://arxiv.org/abs/2306.11183)

### Norm forms preserve C₁ under extension

**Remember:** A field K is C₁ if every homogeneous polynomial over K with more variables than its positive degree has a nonzero zero in K.

*True by definition.* MSC 12E30 (Field arithmetic). arXiv math.NT, math.AC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A field K is C₁ if every homogeneous polynomial over K whose number of variables exceeds its positive degree has a nonzero zero in K.

**Problem.** Every finite extension of a C₁ field is again C₁.

**How the definition helps.** Take a degree-d form f over L in m &gt; d variables, and write each variable in a basis of L over K (our own). Its norm is a degree-nd form over K in nm &gt; nd variables, with n = \[L : K\], so it has a nonzero zero. At the matching nonzero tuple over L, f has norm zero, so f vanishes there.

**Wikipedia:** [Quasi-algebraically closed field](https://en.wikipedia.org/wiki/Quasi-algebraically_closed_field). It says: “Any algebraic extension of a quasi-algebraically closed field is quasi-algebraically closed.”

**Sources:**

- [Serge Lang, On Quasi Algebraic Closure (1952)](https://doi.org/10.2307/1969785)

### Pseudo-finite fields inherit norm surjectivity

**Remember:** A pseudo-finite field is an infinite field satisfying every first-order field sentence that holds in all finite fields.

*True by definition. Confidence: medium.* MSC 12E30 (Field arithmetic). arXiv math.LO, math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A first-order sentence about fields is a statement that quantifies only over field elements. A pseudo-finite field is an infinite field that satisfies every first-order sentence that holds in all finite fields.

**Problem.** The norm from every finite extension of a pseudo-finite field is onto the nonzero elements of the base field.

**How the definition helps.** For a fixed degree, norm surjectivity in all extensions of that degree is one first-order sentence, since irreducibility and the norm as a determinant are expressible (our own). It holds in finite fields, so it holds here. Pseudo-finite fields are perfect, so the primitive element theorem makes every finite extension simple and covered (our own).

**Wikipedia:** [Pseudo-finite field](https://en.wikipedia.org/wiki/Pseudo-finite_field). It says: “an infinite model of the first-order theory of finite fields.”

**Sources:**

- [James Ax, The Elementary Theory of Finite Fields (1968)](https://doi.org/10.2307/1970573)

### Rational points split Brauer classes

**Remember:** A field K is pseudo-algebraically closed if every variety irreducible and reduced over K̄ has a point with coordinates in K.

*Makes the theorem clean to state or prove.* MSC 12E30 (Field arithmetic). arXiv math.NT, math.AC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A variety over a field K is geometrically integral if it stays irreducible and reduced over an algebraic closure of K. The field K is pseudo-algebraically closed if every geometrically integral variety over K has a point with coordinates in K.

**Problem.** Over a pseudo-algebraically closed field K, every finite-dimensional simple algebra with centre K is a matrix algebra over K. Equivalently, the Brauer group of K, which classifies these algebras, is trivial.

**How the definition helps.** Each such algebra has a Severi–Brauer variety, which has a point with coordinates in K exactly when the algebra is a matrix algebra. Over an algebraic closure this variety becomes projective space, so it is geometrically integral and the defining property gives a point.

**Wikipedia:** [Pseudo algebraically closed field](https://en.wikipedia.org/wiki/Pseudo_algebraically_closed_field). It says: “The Brauer group of a PAC field is trivial, as any Severi–Brauer variety has a rational point.”

**Sources:** none listed.

### Defining separable as geometrically reduced makes separability survive base change

**Remember:** A finite extension K/k is separable when K ⊗ₖ k′ has no nonzero nilpotents for every field extension k′ of k.

*True by definition.* MSC 12F10 (Separable extensions, Galois theory), 13B40. arXiv math.NT, math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** Call a finite extension K of k separable when the ring K ⊗ₖ k′ is reduced for every field extension k′ of k. Reduced means that the ring has no nonzero nilpotent elements.

**Problem.** Let K be a finite separable extension of k, and let k′ be any extension field of k. Then K ⊗ₖ k′ is a finite product of finite separable extensions of k′.

**How the definition helps.** K ⊗ₖ k′ is reduced and finite over k′, so it is a product of fields (our own). For a further extension k″, each factor tensored with k″ is a factor of the reduced ring K ⊗ₖ k″, so each factor passes the same test (our own). The work is Stacks Lemma 10.44.2, which matches this test with the distinct-root definition.

**Paper or page:** [Lemma 10.44.2.](https://stacks.math.columbia.edu/tag/030W). It says: “K is geometrically reduced over k.”

**Sources:** none listed.

### Frobenius generates the Galois group of a finite field topologically

**Remember:** A topological generator of the absolute Galois group has powers restricting to every automorphism of each finite Galois subextension.

*Makes the theorem clean to state or prove.* MSC 12F10 (Separable extensions, Galois theory), 12E20. arXiv math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The absolute Galois group of a field is the Galois group of its separable closure. An element σ of it is a topological generator when its powers are dense in the Krull topology. Equivalently, the powers of σ restrict to every automorphism of each finite Galois subextension (our own).

**Problem.** The absolute Galois group of a finite field with q elements is the profinite integers, the inverse limit of the groups ℤ/n. The Frobenius map, which raises each element to the power q, is a topological generator of it.

**How the definition helps.** Over a finite field, Frobenius generates the cyclic Galois group of each degree-n extension, so it is a topological generator. Restriction reduces exponents modulo divisors of n, so the inverse limit is the profinite integers, with Frobenius matching 1 (our own).

**Wikipedia:** [Absolute Galois group](https://en.wikipedia.org/wiki/Absolute_Galois_group), [Weil group](https://en.wikipedia.org/wiki/Weil_group). It says: “The Frobenius automorphism is a canonical (topological) generator of GK.”

**Sources:**

- [Wolfgang Krull, Galoissche Theorie der unendlichen algebraischen Erweiterungen, Mathematische Annalen 100 (1928)](https://doi.org/10.1007/bf01448872)

### In infinite Galois theory, closed subgroups correspond to intermediate fields

**Remember:** A subgroup of Gal(L/K) is closed in the Krull topology, generated by open Gal(L/E) for finite E, when finite-layer agreement puts an automorphism in it.

*Rules out counterexamples.* MSC 12F10 (Separable extensions, Galois theory), 20E18. arXiv math.AC, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a Galois extension L/K, possibly infinite, the Krull topology on Gal(L/K) has basic open subgroups Gal(L/E), for each finite subextension E. A subgroup H is closed when it contains every automorphism that agrees on each finite subextension with some member of H.

**Problem.** The intermediate fields of L/K correspond one to one with the closed subgroups of Gal(L/K) in the Krull topology. Under this correspondence, finite subextensions match open subgroups.

**How the definition helps.** A subgroup and its closure fix the same elements, since each element lies in a finite subextension (our own). So only closed subgroups are recovered from fixed fields: in Gal(𝔽̄ₚ/𝔽ₚ), the powers of Frobenius form a proper dense subgroup fixing only 𝔽ₚ (our own). The infinite Galois correspondence recovers every closed subgroup and matches open ones with finite subextensions.

**nLab:** [Galois theory](https://ncatlab.org/nlab/show/Galois+theory). It says: “correspond bijectively to the closed subgroups of”

**Sources:**

- [Hendrik Lenstra, Galois theory for schemes, Mathematisch Instituut, Universiteit van Amsterdam (1985; electronic third edition, Leiden, 2008), Section 2.1](https://websites.math.leidenuniv.nl/algebra/GSchemes.pdf)
- [Wolfgang Krull, Galoissche Theorie der unendlichen algebraischen Erweiterungen, Mathematische Annalen 100 (1928) 687–698](https://doi.org/10.1007/BF01448872)

### Separability prevents degenerate trace pairings

**Remember:** For a finite extension L/K, the trace pairing sends x and y to the trace of the K-linear map on L multiplying by xy.

*Rules out counterexamples.* MSC 12F10 (Separable extensions, Galois theory). arXiv math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a finite field extension L/K, the trace of an element z of L is the trace of the K-linear map multiply-by-z on L. The trace pairing sends x and y to the trace of xy.

**Problem.** The trace pairing (x, y) ↦ trace of xy is nondegenerate exactly when L is separable over K. Nondegenerate means that each nonzero x has some y with trace of xy nonzero.

**How the definition helps.** If some z has nonzero trace, each nonzero x pairs nontrivially with y = z/x. If the trace map is zero, every pairing is zero. The trace criterion says the trace map is not identically zero exactly when L/K is separable (our own). Over 𝔽₂(t), multiplication by a + b√t has diagonal entries a, a in the basis 1, √t, so its trace 2a is 0 (our own).

**Paper or page:** [Lemma 9.20.7.](https://stacks.math.columbia.edu/tag/0BIL). It says: “L/K is separable, Traceₗ⁄ₖ is not identically zero, and the trace pairing Qₗ⁄ₖ is nondegenerate.”

**Sources:** none listed.

### A p-basis gives differential coordinates

**Remember:** In characteristic p, a p-basis of K/k is a subset B whose monomials with exponents below p uniquely span K over k and K<sup>p</sup>.

*Rules out counterexamples.* MSC 12F15 (Inseparable field extensions). arXiv math.AC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a field extension K/k of characteristic p &gt; 0, let E be the field generated by k and the pth powers of K. A subset B of K is a p-basis when every element of K is uniquely an E-combination of monomials in B with exponents below p.

**Problem.** The differentials db of the elements b of a p-basis form a basis of Ω(K/k), the K-vector space of differentials of K over k.

**How the definition helps.** Unique expansions let us differentiate in each element of B independently, and every element of E has derivative zero. So the differentials of B are independent and span (our own). Without uniqueness this fails: adding tᵖ to t still generates 𝔽ₚ(t), but tᵖ has differential zero (our own).

**Paper or page:** [Power Towers: Purely Inseparable Galois Theory and Foliations in Positive Characteristic](https://arxiv.org/abs/2510.06058). It says: “dxᵢ is a basis of the K-vector space Ω(K/k).”

**Sources:**

- [Przemysław Grabowski, Power Towers: Purely Inseparable Galois Theory and Foliations in Positive Characteristic (2025), Lemma 2.16](https://arxiv.org/abs/2510.06058)

### Building perfect closures from pth roots makes field maps extend uniquely

**Remember:** In characteristic p &gt; 0, the perfect closure of k is all elements in an algebraic closure whose pⁿ-th power lies in k for some n ≥ 0.

*True by definition.* MSC 12F15 (Inseparable field extensions). arXiv math.NT, math.AC. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let k be a field of characteristic p &gt; 0, with a fixed algebraic closure. The perfect closure of k is the set of elements x of the algebraic closure with x<sup>(pⁿ)</sup> in k for some n ≥ 0.

**Problem.** Every homomorphism between fields of characteristic p extends uniquely to a homomorphism between their perfect closures.

**How the definition helps.** Each x in the perfect closure is the only pⁿth root of an element a of k, because x ↦ xᵖ is injective (our own). So an extension of a map φ must send x to the pⁿth root of φ(a), which makes it unique (our own). This rule respects sums and products because x ↦ xᵖ does (our own). The work is Stacks Lemma 10.45.4, which shows this is the unique perfect, purely inseparable extension.

**Paper or page:** [Lemma 10.45.4.](https://stacks.math.columbia.edu/tag/046W). It says: “The field extension k′/k is unique up to unique isomorphism.”

**Sources:** none listed.

### Regular extensions stay integral

**Remember:** A field extension L/k is regular when L ⊗ₖ k̄ is an integral domain for an algebraic closure k̄ of k.

*True by definition.* MSC 12F20 (Transcendental field extensions). arXiv math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A field extension L/k is regular if L ⊗ₖ k̄ is an integral domain, where k̄ is an algebraic closure of k.

**Problem.** For a regular extension L of k and any field extension E of k, E ⊗ₖ L is a domain.

**How the definition helps.** The ring E ⊗ₖ L lies inside Ē ⊗ₖ L, where Ē is an algebraic closure of E (our own). That ring is the tensor product over k̄ of the two domains Ē and k̄ ⊗ₖ L (our own). A tensor product of two domains over an algebraically closed field is a domain (our own). The cited lemma proves the claim for every domain E over k, not only for fields.

**Wikipedia:** [Regular extension](https://en.wikipedia.org/wiki/Regular_extension). It says: “or equivalently, L ⊗ₖ k̄ is an integral domain when k̄ is the algebraic closure of k”

**Paper or page:** [Lemma 10.49.3.](https://stacks.math.columbia.edu/tag/0FWF), [Lemma 10.49.4.](https://stacks.math.columbia.edu/tag/09P9). It says: “Let k be a field. Let S be a geometrically integral k-algebra. Let R be a k-algebra and an integral domain. Then R ⊗ₖ S is an integral domain.”

**Sources:** none listed.

### Separating bases leave one algebraic generator

**Remember:** A separating transcendence basis of K/k is an algebraically independent subset S such that K is separable and algebraic over k(S).

*Rules out counterexamples.* MSC 12F20 (Transcendental field extensions). arXiv math.AC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let K/k be a finitely generated field extension. A separating transcendence basis is an algebraically independent subset S of K such that K is separable and algebraic over the rational function field k(S).

**Problem.** If a finitely generated field extension admits a separating transcendence basis, one separable element suffices to generate the extension over the resulting rational function field.

**How the definition helps.** Then K is finite and separable over k(S), so the primitive element theorem gives one separable generator. Without separability this fails: tᵖ alone is a transcendence basis of 𝔽ₚ(t) over 𝔽ₚ, but t is a repeated root of Xᵖ − tᵖ (our own). No element that is separable over 𝔽ₚ(tᵖ) generates 𝔽ₚ(t) (our own).

**Paper or page:** [Lemma 10.42.3.](https://stacks.math.columbia.edu/tag/030Q). It says: “K = k(x₁, …, xᵣ₊₁), and xᵣ₊₁ is separable over k(x₁, …, xᵣ).”

**Sources:** none listed.

### Defining the Brauer group as Galois H² makes it torsion

**Remember:** The cohomological Brauer group of a field K is the continuous cohomology group H²(G, Kₛ×) of its absolute Galois group G.

*True by definition.* MSC 12G05 (Galois cohomology), 16K50, 20J06. arXiv math.NT, math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let G be the absolute Galois group of a field K, the Galois group of a separable closure Kₛ over K. The cohomological Brauer group of K is the continuous cohomology group H²(G, Kₛ×).

**Problem.** For every field K, the cohomological Brauer group of K is a torsion group: every element has finite order.

**How the definition helps.** Each class of continuous cohomology comes from a finite quotient Gal(L/K) of G, with coefficients L× (our own). Positive-degree cohomology of a finite group of order n is killed by n, so each class is torsion (our own). The comparison theorem identifies this group with classes of central simple algebras (our own).

**Wikipedia:** [Brauer group](https://en.wikipedia.org/wiki/Brauer_group). It says: “For an arbitrary field K, the Brauer group can be expressed in terms of Galois cohomology as follows: Br K ≅ H²(K, Gₘ),”

**Paper or page:** [Etale Cohomology, Lemma 59.57.6](https://stacks.math.columbia.edu/tag/0DV3). It says: “Let G be a profinite topological group. Then Hⁱ(G, M) is torsion for i &gt; 0 and any G-module M”

**Sources:**

- [Jean-Pierre Serre, Local Fields, Graduate Texts in Mathematics 67, Springer (1979)](https://doi.org/10.1007/978-1-4757-5673-9)
- [Jean-Pierre Serre, Galois Cohomology, Springer (1997)](https://doi.org/10.1007/978-3-642-59141-9)

### Galois cohomology turns Kummer theory into one long exact sequence

**Remember:** For m nonzero in K, the Kummer sequence is the exact sequence 1 → μₘ → Kₛ× → Kₛ× → 1 given by the mth-power map on Kₛ×.

*Makes the theorem clean to state or prove.* MSC 12G05 (Galois cohomology), 11R34, 20J06. arXiv math.NT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let K be a field with separable closure Kₛ, and let m ≥ 1 be nonzero in K. Let μₘ be the group of mth roots of unity in Kₛ. The Kummer sequence is the exact sequence 1 → μₘ → Kₛ× → Kₛ× → 1, where the second map raises to the mth power.

**Problem.** For every such K and m, K×/(K×)ᵐ is isomorphic to the Galois cohomology group H¹(K, μₘ), with no root-of-unity hypothesis on K. If μₘ lies in K, every cyclic extension of K of degree dividing m is generated by an mth root of an element of K.

**How the definition helps.** The long exact sequence in Galois cohomology gives K×/(K×)ᵐ ≅ H¹(K, μₘ), because Hilbert 90 says H¹(K, Kₛ×) = 0. If μₘ ⊂ K, the action on μₘ is trivial, so classes are continuous characters into μₘ, and their kernels give the cyclic extensions (our own).

**Wikipedia:** [Kummer theory](https://en.wikipedia.org/wiki/Kummer_theory). It says: “By Hilbert's Theorem 90 H¹(L, K̄×) = 0, and hence we get an isomorphism δ: L×/(L×)ᵐ → H¹(L, K̄×\[m\]).”

**Sources:**

- [Jean-Pierre Serre, Local Fields, Graduate Texts in Mathematics 67, Springer (1979)](https://doi.org/10.1007/978-1-4757-5673-9)
- [Jean-Pierre Serre, Galois Cohomology, Springer (1997)](https://doi.org/10.1007/978-3-642-59141-9)

### Group cohomology states Hilbert's Theorem 90 for every Galois group

**Remember:** H¹(G, L×) is the cocycles f: G → L× with f(στ) = f(σ)σ(f(τ)) modulo maps σ ↦ σ(b)/b for b ∈ L×.

*Makes the theorem clean to state or prove.* MSC 12G05 (Galois cohomology), 20J06. arXiv math.NT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let a group G act on a field L by automorphisms. A cocycle is a map f: G → L× with f(στ) = f(σ)·σ(f(τ)) for all σ and τ in G. The first cohomology group H¹(G, L×) is the group of cocycles modulo those of the form σ ↦ σ(b)/b with b in L×.

**Problem.** For a finite Galois extension L/K with group G, H¹(G,L×) is trivial. If σ generates G, every element of norm 1 equals σ(b)/b for some b ∈ L×.

**How the definition helps.** By independence of characters, a cocycle f has some c in L with b = Σ f(τ)·τ(c) nonzero, summed over τ in G (our own). The cocycle rule gives σ(b) = b/f(σ), so f is the trivial cocycle σ ↦ σ(a)/a with a = 1/b (our own). For cyclic G with generator σ, the values f(σ) of cocycles are exactly the elements of norm 1 (our own). So the second claim is the first claim for cyclic G.

**Wikipedia:** [Hilbert's Theorem 90](https://en.wikipedia.org/wiki/Hilbert%27s_Theorem_90). It says: “the first cohomology group of G, with coefficients in the multiplicative group of L, is trivial”

**Sources:**

- [Emmy Noether, Der Hauptgeschlechtssatz für relativ-galoissche Zahlkörper, Mathematische Annalen 108 (1933)](https://doi.org/10.1007/BF01452845)
- [David Hilbert, Die Theorie der algebraischen Zahlkörper, Jahresbericht der Deutschen Mathematiker-Vereinigung 4 (1897)](http://resolver.sub.uni-goettingen.de/purl?GDZPPN002115344)

### Hilbert's Theorem 90 turns the μₙ-classes unramified outside S into elements of K, and they form a finite group made from S-units and the class group

**Remember:** Hilbert's Theorem 90 states H¹(K, 𝔾ₘ) = 0, yielding H¹(K, μₙ) ≅ K<sup>×</sup>/(K<sup>×</sup>)ⁿ for char(K) ∤ n with a ↦ (σ ↦ σ(b)/b) for bⁿ = a.

*True by definition. Confidence: medium.* MSC 12G05 (Galois cohomology), 11R34, 11R29. arXiv math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let K be a field with separable closure K̄. Hilbert's Theorem 90 says that the Galois cohomology group H¹(K, K̄<sup>×</sup>) is 0; this is written H¹(K, 𝔾ₘ) = 0, for the multiplicative group 𝔾ₘ. Let n be an integer that the characteristic of K does not divide, and μₙ the group of n-th roots of unity in K̄. The exact sequence 1 → μₙ → K̄<sup>×</sup> → K̄<sup>×</sup> → 1 then gives H¹(K, μₙ) ≅ K<sup>×</sup>/K<sup>×n</sup>: the class of a is the cocycle σ ↦ σ(b)/b with bⁿ = a.

**Problem.** Let K be a number field, S a finite set of places that contains the archimedean places and those dividing n, and R<sub>S</sub> the ring of elements of K integral outside S. Let K(S, n) be the group of classes in H¹(K, μₙ) that are unramified outside S: they restrict to 0 on the inertia group at each place outside S. There is an exact sequence 0 → R<sub>S</sub><sup>×</sup>/R<sub>S</sub><sup>×n</sup> → K(S, n) → Cl(R<sub>S</sub>)\[n\] → 0, where Cl(R<sub>S</sub>)\[n\] is the group of ideal classes of R<sub>S</sub> killed by n. So K(S, n) is finite. For K = ℚ, n = 2 and S the places ∞ and 2, it has the four elements 1, −1, 2, −2: the quadratic fields unramified outside 2 are ℚ(√−1), ℚ(√2) and ℚ(√−2).

**How the definition helps.** The theorem replaces a class by an element a of K up to n-th powers, so a condition on the class becomes one on valuations (our own account). At v outside S, n is a unit, and by Hensel's lemma the class of a is unramified at v exactly when n divides v(a). Then aR<sub>S</sub> = 𝔞ⁿ for an ideal 𝔞, and a goes to the class of 𝔞. A unit that is an n-th power in K is one in R<sub>S</sub>, so the first map is injective. The class of 𝔞 is trivial exactly when 𝔞 = bR<sub>S</sub>, that is, a = ubⁿ with u a unit. The map is onto, because 𝔞ⁿ = aR<sub>S</sub> gives a. The work is in two finiteness theorems: the class group is finite, and the units of R<sub>S</sub> form a finitely generated group.

**Wikipedia:** [Hilbert's Theorem 90](https://en.wikipedia.org/wiki/Hilbert%27s_Theorem_90), [Kummer theory](https://en.wikipedia.org/wiki/Kummer_theory). It says: “The theorem can be stated in terms of group cohomology: if L<sup>×</sup> is the multiplicative group of any (not necessarily finite) Galois extension L of a field K with corresponding Galois group G, then H¹(G,L<sup>×</sup>)={1}.”

**Sources:**

- [J. H. Silverman, The Arithmetic of Elliptic Curves, 2nd edition, Graduate Texts in Mathematics 106, Springer, 2009](https://doi.org/10.1007/978-0-387-09494-6)
- [J.-P. Serre, Local Fields, Graduate Texts in Mathematics 67, Springer, 1979](https://doi.org/10.1007/978-1-4757-5673-9)

### Over a finite field with q elements, Frobenius multiplies the n-th Tate twist by qⁿ, so different twists are different Galois modules

**Remember:** For ℓ ≠ char(K), ℤ\_ℓ(1) holds (ζₙ) in K<sup>sep</sup> with ζ₁<sup>ℓ</sup> = 1 and ζₙ₊₁<sup>ℓ</sup> = ζₙ, and the Tate twist ℤ\_ℓ(n) acts on ℤ\_ℓ by χ(σ)ⁿ.

*True by definition. Confidence: medium.* MSC 12G05 (Galois cohomology), 11F80, 14F20. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let K be a field with separable closure K<sup>sep</sup> and Galois group G<sub>K</sub>, and let ℓ be a prime different from the characteristic of K. The module ℤ<sub>ℓ</sub>(1) is the group of sequences (ζ₁, ζ₂, …) of roots of unity in K<sup>sep</sup> in which ζ₁ has order dividing ℓ and the ℓ-th power of ζₙ₊₁ is ζₙ. It is the Tate module of the multiplicative group. G<sub>K</sub> acts on it through the ℓ-adic cyclotomic character χ: σ(ζ) = ζ<sup>χ(σ)</sup>. For an integer n, ℤ<sub>ℓ</sub>(n) is ℤ<sub>ℓ</sub> with σ acting as multiplication by χ(σ)ⁿ.

**Problem.** Let k be a finite field with q elements, where ℓ does not divide q. The Frobenius automorphism x ↦ x<sup>q</sup> acts on ℤ<sub>ℓ</sub>(n) as multiplication by qⁿ. So for n ≠ 0 it fixes no nonzero element, and ℤ<sub>ℓ</sub>(m) and ℤ<sub>ℓ</sub>(n) are isomorphic Galois modules only for m = n. For n ≠ 0 the continuous cohomology group H¹(k, ℤ<sub>ℓ</sub>(n)) is ℤ<sub>ℓ</sub>/(qⁿ − 1), a finite cyclic group, while H¹(k, ℤ<sub>ℓ</sub>) = ℤ<sub>ℓ</sub> is infinite. For n = 1 it is the ℓ-part of the group k<sup>×</sup> of nonzero elements. For q = 7 and ℓ = 3 the orders for n = 1, 2, 3 are 3, 3 and 9.

**How the definition helps.** The twist records how the Galois group scales the roots of unity. The Frobenius F raises each root of unity to the power q. So it acts on ℤ<sub>ℓ</sub>(1) as multiplication by q, and on ℤ<sub>ℓ</sub>(n) as multiplication by qⁿ. F generates the absolute Galois group of k as a topological group. For such a group and a finitely generated ℤ<sub>ℓ</sub>-module M, H⁰ is the kernel of F − 1 on M and continuous H¹ is the cokernel. On ℤ<sub>ℓ</sub>(n) the map F − 1 is multiplication by qⁿ − 1, which gives all the claims (our own account). The work is in these two facts about finite fields.

**Wikipedia:** [Tate module](https://en.wikipedia.org/wiki/Tate_module). It says: “When the abelian group A is the group of roots of unity in a separable closure K<sup>s</sup> of K, the p-adic Tate module of A is sometimes referred to as the Tate module (where the choice of p and K are tacitly understood). It is a free rank one module over Zₚ with a linear action of the absolute Galois group G<sub>K</sub> of K.”

**Sources:**

- [J.-P. Serre, Local Fields, Graduate Texts in Mathematics 67, Springer, 1979](https://doi.org/10.1007/978-1-4757-5673-9)

### Cohomological dimension one of finite fields makes finite division rings commutative

**Remember:** A profinite group G has cohomological dimension ≤ n if Hᵏ(G, M) = 0 for all k &gt; n and discrete torsion G-modules M; a field uses its absolute Galois group.

*True by definition.* MSC 12G10 (Cohomological dimension of fields), 16K20, 12G05. arXiv math.NT, math.RA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A profinite group G has cohomological dimension at most n if Hᵏ(G, M) = 0 for every k &gt; n and every discrete torsion G-module M. A field has the cohomological dimension of its absolute Galois group.

**Problem.** A finite field has cohomological dimension 1, so its Brauer group, which classifies the finite-dimensional division algebras with that centre, is 0. Hence every finite division ring is commutative, which is Wedderburn's little theorem.

**How the definition helps.** Each unit of an algebraic closure of a finite field has finite order, so dimension one kills their H², the Brauer group (our own). A finite division ring is a central division algebra over its centre, a finite field, so it equals its centre (our own). The work is showing that the absolute Galois group of a finite field, the profinite integers Ẑ, has dimension one (our own).

**Wikipedia:** [Cohomological dimension](https://en.wikipedia.org/wiki/Cohomological_dimension), [Brauer group](https://en.wikipedia.org/wiki/Brauer_group). It says: “Every finite field has absolute Galois group isomorphic to Ẑ and so has cohomological dimension 1.”

**Sources:**

- [Jean-Pierre Serre, Local Fields, Graduate Texts in Mathematics 67, Springer (1979)](https://doi.org/10.1007/978-1-4757-5673-9)
- [Jean-Pierre Serre, Galois Cohomology, Springer (1997)](https://doi.org/10.1007/978-3-642-59141-9)

### Differential closedness gives separability without perfection

**Remember:** A differential field K is differentially closed if every finite system of differential polynomial equations and inequations solvable in an extension has a solution in K.

*True by definition.* MSC 12H05 (Differential algebra). arXiv math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A differential field is a field K with a derivation, an additive map a ↦ a′ that obeys the product rule. A differential polynomial equation over K is a polynomial equation over K in unknowns and their derivatives. The field K is differentially closed if every finite system of such equations and inequations, solvable in a differential extension, is solvable in K.

**Problem.** Every differentially closed field is separably closed: each nonconstant separable polynomial has a root in it. In characteristic p it is not perfect, so it is not algebraically closed.

**How the definition helps.** The derivation extends to every separable algebraic extension, so each separable polynomial has a root in some differential extension, hence in K. In characteristic p, a variable with derivative one gives a solvable system, so K has an element a with a′ = 1 (our own). Every pth power has derivative zero, so a is not a pth power (our own).

**Wikipedia:** [Differentially closed field](https://en.wikipedia.org/wiki/Differentially_closed_field). It says: “Taking g=1 and f any ordinary separable polynomial shows that any differentially closed field is separably closed.”

**Sources:** none listed.

### Elementary extensions make it a theorem that exp(−x²) has no elementary antiderivative

**Remember:** An elementary extension of a differential field F finitely adjoins algebraic elements, logarithms t′ = u′/u, or exponentials t′ = u′t; elementary functions lie in one over ℂ(x).

*Makes the theorem clean to state or prove.* MSC 12H05 (Differential algebra), 26A36. arXiv math.AC, math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A differential field is a field F with an additive map f ↦ f′ such that (fg)′ = f′g + fg′. Its constants are the elements with f′ = 0. An elementary extension of F is reached from F in finitely many steps. Each step adjoins one element t that is algebraic over the field so far, or a logarithm (t′ = u′/u) or an exponential (t′ = u′t) of an element u of the field so far. An elementary function is an element of an elementary extension of the field ℂ(x) of rational functions with the usual derivative.

**Problem.** Liouville's theorem, in Rosenlicht's form: let F be a differential field of characteristic 0, and let f in F have an antiderivative in an elementary extension of F with the same constants. Then f = v′ + ∑ cᵢuᵢ′/uᵢ for some v and nonzero uᵢ in F and constants cᵢ of F. So for rational functions f and g with g not constant, f·exp(g) has an elementary antiderivative exactly when f = a′ + ag′ for a rational function a. For exp(−x²) this asks for 1 = a′ − 2xa, which has no rational solution.

**How the definition helps.** Without the definition, 'no closed form' means nothing, because the allowed steps are not fixed; with it, the claim is about a tower of fields. With F = ℂ(x, t) and t = exp(−x²), comparing the terms of degree 1 in t reduces the theorem to 1 = a′ − 2xa (our own summary). A pole of a of order k gives a′ a pole of order k + 1 that 2xa cannot cancel, so a is a polynomial; if a ≠ 0, 2xa has larger degree than a′ (our own). The work is Liouville's theorem, proved by Liouville in the 1830s; Rosenlicht gave an algebraic proof by induction on the steps.

**Wikipedia:** [Liouville's theorem (differential algebra)](https://en.wikipedia.org/wiki/Liouville%27s_theorem_%28differential_algebra%29). It says: “Liouville's theorem states that if an elementary function has an elementary antiderivative, then the antiderivative can be expressed only using logarithms and functions that are involved, in some sense, in the original elementary function.”

**Sources:**

- [M. Rosenlicht, Integration in finite terms, The American Mathematical Monthly 79 (1972), 963–972](https://doi.org/10.1080/00029890.1972.11993166)
- [M. Rosenlicht, Liouville's theorem on functions with elementary integrals, Pacific Journal of Mathematics 24 (1968), 153–161](https://doi.org/10.2140/pjm.1968.24.153)

### Fixed constants preserve solution dimension

**Remember:** A Picard–Vessiot field for y′ = Ay is generated over K by entries of an invertible matrix F with F′ = AF while adding no new elements with derivative zero.

*Rules out counterexamples.* MSC 12H05 (Differential algebra). arXiv math.AC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let A be an n × n matrix over a differential field K, a field with a derivation. A Picard–Vessiot field for y′ = Ay is generated over K by the entries of an invertible matrix F with F′ = AF. It must add no new constants: its elements of derivative zero are exactly those of K.

**Problem.** In a Picard–Vessiot field for y′ = Ay, the solutions y form a vector space of dimension n over the constants of K.

**How the definition helps.** For any solution y, the vector F⁻¹y has derivative zero, so its entries are constants of K (our own). So y is a constant combination of the n independent columns of F (our own). Without the condition this fails: over ℂ(x), take y′ = 0 and adjoin a transcendental constant c, with F = (c) (our own). Then 1 and c are solutions independent over ℂ, so the dimension is more than 1 (our own).

**Paper or page:** [Differential Central Simple Algebras](https://arxiv.org/abs/2303.12430). It says: “The field of constants C<sub>K</sub>=C<sub>k</sub>.”

**Sources:** none listed.

### A multiplicative norm sorts Banach fields into discrete, nonarchimedean, and ℝ or ℂ

**Remember:** A Banach field is a field complete under a multiplicative norm \|xy\| = \|x\|\|y\|, called discrete if norms are only 0 or 1 and nondiscrete if some 0 &lt; \|π\| &lt; 1.

*Makes the theorem clean to state or prove.* MSC 12J10 (Valued fields), 46J05, 12J25. arXiv math.NT, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Banach field is a Banach ring K (a ring with a norm \|·\|<sub>K</sub> for which every Cauchy sequence has a limit) such that K is a field and the norm is multiplicative: \|xy\|<sub>K</sub> = \|x\|<sub>K</sub> \|y\|<sub>K</sub> for all x and y. It is discrete if the norm takes only the values 0 and 1. It is nondiscrete if some element π has 0 &lt; \|π\|<sub>K</sub> &lt; 1.

**Problem.** Every Banach field K with \|2\|<sub>K</sub> &gt; 1 is isomorphic to the real numbers ℝ or the complex numbers ℂ, with the norm \|·\|<sup>α</sup> for some 0 &lt; α ≤ 1, where \|·\| is the usual absolute value. Every other Banach field is nonarchimedean: \|x + y\|<sub>K</sub> ≤ max(\|x\|<sub>K</sub>, \|y\|<sub>K</sub>). It is then either discrete or nondiscrete.

**How the definition helps.** A multiplicative norm is power-multiplicative. So \|2\|<sub>K</sub> ≤ 1 gives the ultrametric inequality, by Proposition 2.6 of the paper (our own link between the two statements). So the size of the one element 2 sorts all Banach fields into three kinds: discrete, nondiscrete nonarchimedean, and archimedean. The definition names no base field. So it covers ℚ<sub>p</sub>, ℝ and every field with the discrete norm at once, and the Gelfand–Mazur theorem becomes one case of a statement about all of them. The work is the Gelfand–Mazur theorem, which the paper cites and does not prove.

**Wikipedia:** [Gelfand–Mazur theorem](https://en.wikipedia.org/wiki/Gelfand%E2%80%93Mazur_theorem). It says: “the only complex Banach algebra that is a division algebra is the complex numbers ℂ”

**Paper or page:** [Berkovich Motives, Theorem 2.12](https://arxiv.org/abs/2412.03382). It says: “Any Banach field K with \|2\|<sub>K</sub> &gt; 1 is isomorphic to ℝ or ℂ, endowed with some power \|·\|<sup>α</sup> of the usual norm, with 0 &lt; α ≤ 1.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### Henselian as unique extension makes conjugate elements have equal values

**Remember:** A valued field K is henselian when its valuation extends uniquely, up to equivalence, to an algebraic closure of K.

*True by definition.* MSC 12J10 (Valued fields), 13J15. arXiv math.NT, math.AC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A valued field K is henselian if its valuation extends uniquely, up to equivalence, to an algebraic closure.

**Problem.** Let K be a henselian field with a real-valued valuation v, extended to an algebraic closure. Conjugate elements, which are roots of the same irreducible polynomial over K, have equal values.

**How the definition helps.** For a K-automorphism σ of the algebraic closure, v∘σ also extends the valuation of K, so uniqueness makes v∘σ equivalent to v. The embedding extension theorem gives a σ that carries one conjugate to the other (our own). The equivalence fixes the values on K, and each value has a positive multiple among them, so v∘σ = v (our own).

**Wikipedia:** [Henselian ring](https://en.wikipedia.org/wiki/Henselian_ring). It says: “if and only if v extends uniquely to every finite extension of K”

**Sources:** none listed.

### Non-discreteness gives the classification of local fields

**Remember:** A local field is a nondiscrete, locally compact Hausdorff topological field with continuous addition, multiplication, and inversion.

*Rules out counterexamples.* MSC 12J10 (Valued fields), 11S85. arXiv math.NT. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A local field is a field with a locally compact Hausdorff topology that is not discrete. The field operations, including inversion on nonzero elements, must be continuous for this topology.

**Problem.** Every local field is topologically isomorphic to ℝ, ℂ, a finite extension of some ℚₚ, or a Laurent series field over a finite field.

**How the definition helps.** Without non-discreteness every field counts, since the discrete topology is locally compact (our own). With it, Haar measure, the translation-invariant measure, gives an absolute value that defines the topology. Sorting the resulting complete fields into the four types is the remaining work (our own).

**Wikipedia:** [Local field](https://en.wikipedia.org/wiki/Local_field). It says: “In mathematics, a local field is a locally compact Hausdorff non-discrete topological field.”

**Sources:**

- [André Weil, Basic Number Theory, Springer (1974)](https://doi.org/10.1007/978-3-642-61945-8)

### Residue fields classify unramified extensions

**Remember:** A discrete valuation ring is henselian if coprime monic factors mod its maximal ideal lift; a finite extension is unramified if its residue extension is separable of equal degree.

*Rules out counterexamples.* MSC 12J10 (Valued fields). arXiv math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A discrete valuation ring is henselian when every factorization of a monic polynomial into coprime monic factors modulo the maximal ideal lifts to the ring. A finite extension of its fraction field is unramified when its degree equals its residue degree and its residue extension is separable.

**Problem.** Let K be the fraction field of a henselian discrete valuation ring with residue field k. Taking residue fields matches the finite unramified extensions of K and their embeddings with the finite separable extensions of k and their embeddings.

**How the definition helps.** A finite separable extension of k is generated by a root of a separable polynomial. Henselian lifting gives a matching root and field over K. The cited theorem does this for finite étale algebras. Without lifting this fails: over the integers localized at 5, X² − 6 stays irreducible but splits modulo 5, since 6 ≡ 1 (our own).

**Paper or page:** [Lemma 10.153.7.](https://stacks.math.columbia.edu/tag/04GK). It says: “The category of finite étale ring extensions R → S is equivalent to the category of finite étale algebras κ → S̄ via the functor S ↦ S/𝔪S.”

**Sources:** none listed.

### Divisible exponents yield real closedness

**Remember:** A Hahn series over k and ordered abelian G sums nonzero terms c·tᵍ with well-ordered exponents in G; G is divisible if every g ∈ G equals nh for some h ∈ G and all n ≥ 1.

*Rules out counterexamples.* MSC 12J15 (Ordered fields). arXiv math.AC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let k be a field and G an ordered abelian group. A Hahn series is a formal sum of terms c·tᵍ, with nonzero c in k and g in G, whose exponents form a well-ordered set. The group G is divisible if each g in G has an h in G with nh = g, for every n ≥ 1.

**Problem.** Suppose the coefficient field k is real closed, meaning it is ordered and has no proper ordered algebraic extension. If G is divisible, the field of all Hahn series is also real closed.

**How the definition helps.** Divisibility supplies the exponent g/n that an nth root of a series with leading exponent g needs. Without it, t has no square root in ℝ((t)), since every square has even leading exponent (our own). Adjoining √−1 makes the coefficients algebraically closed, and the Hahn algebraic closure theorem then shows the field of Hahn series is real closed (our own).

**nLab:** [Hahn series](https://ncatlab.org/nlab/show/Hahn+series). It says: “As a corollary, if G is divisible, k\[tᴳ\] is real closed if k is real closed.”

**Sources:** none listed.

### Field embeddings preserve real closed orders

**Remember:** A real closed field is an ordered field in which every positive element has a square root and every odd-degree polynomial has a root.

*True by definition.* MSC 12J15 (Ordered fields). arXiv math.AC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A real closed field is an ordered field in which every positive element has a square root and every odd-degree polynomial has a root.

**Problem.** Every field embedding between real closed fields preserves their unique orders.

**How the definition helps.** In a real closed field the positive elements are exactly the nonzero squares, so the field alone fixes the order. Every field embedding sends nonzero squares to nonzero squares, so it preserves positivity and the order. Starting from the definition with no proper ordered algebraic extension, the Artin–Schreier theorem supplies the root properties (our own).

**nLab:** [real closed field](https://ncatlab.org/nlab/show/real+closed+field). It says: “In fact, the category of real closed fields and order-preserving field homomorphisms is a full subcategory of the category Field of fields and field homomorphisms.”

**Sources:** none listed.

### Fixed orders make real closures unique

**Remember:** A real closure of an ordered field K is an algebraic extension extending K's order in which every positive element is a square and every odd-degree polynomial has a root.

*Rules out counterexamples.* MSC 12J15 (Ordered fields). arXiv math.AC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A real closure of an ordered field K is a real closed algebraic extension of K whose order extends the order of K. Real closed means every positive element is a square and every odd-degree polynomial has a root.

**Problem.** An ordered field has a real closure unique up to a unique order-preserving isomorphism over that field.

**How the definition helps.** Fixing the order of K decides which elements of K get square roots, so two real closures cannot disagree on signs. In our own example, ℚ(t) has orders with t &gt; 0 and with t &lt; 0, and only real closures for the first contain √t. The Artin–Schreier theorem gives existence and uniqueness once the order is fixed.

**Paper or page:** [An Artin-Schreier-type theory for signatures of hermitian forms over involutions](https://arxiv.org/abs/2304.03598). It says: “unique up to a unique K-isomorphism.”

**Sources:** none listed.

### Root axioms make value groups divisible

**Remember:** In an ordered field, elements share a natural value if their absolute ratio lies between positive rationals; real closed adds square roots of positives and odd-degree roots.

*True by definition.* MSC 12J15 (Ordered fields). arXiv math.AC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Two nonzero elements of an ordered field have the same natural value when their ratio, in absolute value, lies between two positive rationals. These values form a group, written additively, in which the value of xⁿ is n times the value of x. A real closed field is an ordered field in which every positive element has a square root and every odd-degree polynomial has a root.

**Problem.** The natural value group of a real closed field is divisible. For every value v and positive integer n, some value w satisfies nw = v.

**How the definition helps.** Take a positive x of value v; its positive nth root has a value w with nw = v. In our own terms, the root exists because odd-degree roots handle the odd part of n and repeated square roots handle the powers of two.

**nLab:** [real closed field](https://ncatlab.org/nlab/show/real+closed+field). It says: “If R is real closed, then the value group is a linearly ordered divisible group (divisible because we can take nth roots of positive elements in R).”

**Sources:** none listed.

### Discrete henselization changes no values or residues

**Remember:** The henselization of a discretely valued field K is the elements of its completion that are separably algebraic over K.

*True by definition.* MSC 12J20 (General valuation theory for fields). arXiv math.AC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The henselization of a discretely valued field K can be taken as the set of elements of its completion that are separably algebraic over K.

**Problem.** The henselization of a discretely valued field has its original value group and residue field.

**How the definition helps.** The henselization lies between K and its completion, and such a field keeps the value group and residue field of K, because K is dense (our own). Each element has an approximation in K close enough to share its value and, if integral, its residue. The henselization theorem identifies this subfield with the smallest henselian extension inside a valued algebraic closure.

**nLab:** [Henselian ring](https://ncatlab.org/nlab/show/Henselian+ring). It says: “Then the Henselization of R is isomorphic to the subring of R̂ whose elements are roots of separable polynomials with coefficients in K.”

**Sources:** none listed.

### Pure inseparability gives one valuation ring

**Remember:** In characteristic p &gt; 0, L/K is purely inseparable if each x ∈ L has some pⁿ-th power in K, while a valuation ring A of K holds x or x⁻¹ for every nonzero x ∈ K.

*True by definition.* MSC 12J20 (General valuation theory for fields), 12F15. arXiv math.AC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** In characteristic p &gt; 0, L is purely inseparable over K when each x in L has a power x<sup>(pⁿ)</sup> in K. A valuation ring of K is a subring A that contains x or x⁻¹ for each nonzero x in K.

**Problem.** Let A be a valuation ring of K, and let L be purely inseparable over K. Exactly one valuation ring of L meets K in A, and it is the integral closure of A in L.

**How the definition helps.** A valuation ring of L contains x exactly when it contains x<sup>(pⁿ)</sup>, because valuation rings are integrally closed (our own). So a valuation ring of L that meets K in A must be the set B of x with some x<sup>(pⁿ)</sup> in A (our own). This B is a ring because pth powers respect sums and products, and it contains x or x⁻¹ by the test in K (our own). Each x in B is a root of X<sup>(pⁿ)</sup> − x<sup>(pⁿ)</sup> over A, and B is integrally closed, so B is that integral closure (our own).

**Paper or page:** [Lemma 15.124.3.](https://stacks.math.columbia.edu/tag/0H37). It says: “Then the integral closure B of A in L is a valuation ring with fraction field L and A ⊂ B is an extension of valuation rings.”

**Sources:** none listed.

### Valuation rings restrict by intersection

**Remember:** A valuation ring of a field is a subring containing x or x⁻¹ for every nonzero x, matching the elements of size at most 1 under a valuation.

*True by definition.* MSC 12J20 (General valuation theory for fields). arXiv math.AC. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A valuation ring of a field is a subring that contains x or x⁻¹ for each nonzero x in the field. The valuation ring of a valuation is the set of elements of size at most one. Equivalence classes of valuations correspond to valuation rings in this way.

**Problem.** Restricting a valuation from a field L to a subfield K corresponds to intersecting its valuation ring with K. So restrictions compose in towers.

**How the definition helps.** Intersecting with K keeps the defining property, since each nonzero x in K still has x or x⁻¹ in the ring (our own). The intersection holds exactly the elements of K of size at most one, so it is the ring of the restricted valuation. Intersecting in two steps gives the same ring as intersecting at once (our own).

**nLab:** [valuation ring](https://ncatlab.org/nlab/show/valuation+ring). It says: “There is a natural bijective correspondence between equivalence classes of valuations on K and valuation rings in K.”

**Sources:** none listed.

### For a power-multiplicative seminorm, the ultrametric inequality holds exactly when \|2\| ≤ 1

**Remember:** A seminormed ring is nonarchimedean when it satisfies the ultrametric inequality \|x + y\| ≤ max(\|x\|, \|y\|) instead of just \|x + y\| ≤ \|x\| + \|y\|.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 12J25 (Non-Archimedean valued fields), 13A18, 46S10. arXiv math.AC, math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A seminormed ring is a commutative ring with a unit and a map \|·\|<sub>R</sub> to the real numbers ≥ 0 with \|0\|<sub>R</sub> = 0, \|−1\|<sub>R</sub> ≤ 1, \|xy\|<sub>R</sub> ≤ \|x\|<sub>R</sub> \|y\|<sub>R</sub> and \|x + y\|<sub>R</sub> ≤ \|x\|<sub>R</sub> + \|y\|<sub>R</sub>. It is nonarchimedean if the stronger rule \|x + y\|<sub>R</sub> ≤ max(\|x\|<sub>R</sub>, \|y\|<sub>R</sub>) holds for all x and y. This rule is called the ultrametric inequality.

**Problem.** Let R be a seminormed ring whose seminorm is power-multiplicative: \|x<sup>n</sup>\|<sub>R</sub> = \|x\|<sub>R</sub><sup>n</sup> for all x and all n ≥ 1. Then R is nonarchimedean exactly when \|2\|<sub>R</sub> ≤ 1. So a point of a Berkovich spectrum, which is a multiplicative seminorm, is nonarchimedean exactly when its value at 2 is at most 1.

**How the definition helps.** The definition asks for an inequality on every pair of elements. For a power-multiplicative seminorm, the theorem reduces it to one inequality on the single element 2. One direction is clear: \|2\|<sub>R</sub> = \|1 + 1\|<sub>R</sub> ≤ \|1\|<sub>R</sub> ≤ 1. For the converse, write an integer n ≥ 1 in binary. Each power of 2 has size at most 1, so \|n\|<sub>R</sub> ≤ 1 + log<sub>2</sub> n. Apply this to n<sup>i</sup> and take the i-th root: \|n\|<sub>R</sub> ≤ (1 + i·log<sub>2</sub> n)<sup>1/i</sup>, which tends to 1. Then the binomial formula gives \|x + y\|<sub>R</sub><sup>n</sup> ≤ (n + 1)·max(\|x\|<sub>R</sub>, \|y\|<sub>R</sub>)<sup>n</sup>, and n-th roots give the ultrametric inequality. The paper uses this test to split spaces into the archimedean locus \|2\| &gt; 1 and the nonarchimedean locus \|2\| ≤ 1. On the nonarchimedean locus, the ultrametric inequality holds on all uniform Banach rings.

**Wikipedia:** [Absolute value (algebra)](https://en.wikipedia.org/wiki/Absolute_value_%28algebra%29). It says: “If an absolute value satisfies the stronger property \|x + y\| ≤ max(\|x\|, \|y\|) for all x and y, then \|x\| is called an ultrametric or non-Archimedean absolute value”

**Paper or page:** [Berkovich Motives, Proposition 2.6](https://arxiv.org/abs/2412.03382). It says: “If (R, \|·\|<sub>R</sub>) is power-multiplicative (i.e., \|x<sup>n</sup>\|<sub>R</sub> = \|x\|<sub>R</sub><sup>n</sup>), then R is nonarchimedean if and only if \|2\|<sub>R</sub> ≤ 1.”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### Haar scaling makes a local field’s module multiplicative

**Remember:** On a nondiscrete locally compact Hausdorff field with Haar measure μ, the module \|a\| satisfies μ(aS) = \|a\|μ(S) for Borel sets S, with \|0\| = 0.

*True by definition.* MSC 12J25 (Non-Archimedean valued fields), 28C10. arXiv math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let F be a nondiscrete locally compact Hausdorff field with a Haar measure μ, a measure invariant under translation. The module \|a\| of a nonzero a is the factor by which multiplying by a scales measure: μ(aS) = \|a\|μ(S) for Borel sets S. Set \|0\| = 0.

**Problem.** The module is multiplicative. On ℚₚ, the field of p-adic numbers, \|p\| = 1/p for the prime p.

**How the definition helps.** Multiplying by b and then by a scales measure by \|b\| and then \|a\|, so \|ab\| = \|a\|\|b\|, and \|0\| = 0 covers zero factors (our own). The factor exists because S ↦ μ(aS) is again a Haar measure, unique up to scaling (our own). On ℚₚ, ℤₚ is a union of p disjoint translates of pℤₚ, so \|p\| = 1/p (our own).

**Wikipedia:** [Local field](https://en.wikipedia.org/wiki/Local_field). It says: “The module of an element a of F is defined so as to measure the change in size of a set after multiplying it by a.”

**Sources:**

- [A. Weil, Basic Number Theory, Springer (2nd ed. 1974)](https://doi.org/10.1007/978-3-642-61945-8)

### Hahn series admit a missing root

**Remember:** A Hahn series is a formal sum of nonzero terms c·t<sup>q</sup> whose exponents form a well-ordered subset of an ordered group.

*Makes the theorem clean to state or prove.* MSC 12J25 (Non-Archimedean valued fields). arXiv math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Hahn series is a formal sum of terms c·t<sup>q</sup>, with c nonzero and q in an ordered group, whose exponents form a well-ordered set. Well-ordered means that every nonempty subset has a least element. A Puiseux series is a Laurent series in t<sup>(1/n)</sup> for one n, so its exponents have bounded denominators.

**Problem.** Over a field of characteristic p, the field of Hahn series with rational exponents has a root of Xᵖ − X = t⁻¹. The field of Puiseux series does not.

**How the definition helps.** The series x = t<sup>(−1/p)</sup> + t<sup>(−1/p²)</sup> + … is a Hahn series because its exponents increase (our own). Taking pth powers shifts each term to the previous one, so xᵖ − x = t⁻¹ (our own). Its denominators are unbounded, so x is not a Puiseux series. Every other root is x plus an element of the prime field, so it keeps these exponents (our own).

**Wikipedia:** [Hahn series](https://en.wikipedia.org/wiki/Hahn_series). It says: “it is not a Puiseux series because the denominators in the exponents are unbounded.”

**Sources:** none listed.

### p-adic numbers make Hasse–Minkowski a test one prime at a time

**Remember:** The p-adic numbers ℚₚ are the completion of ℚ for the distance \|pᵏa/b\|ₚ = p⁻ᵏ with integers a, b prime to p.

*Makes the theorem clean to state or prove.* MSC 12J25 (Non-Archimedean valued fields), 11E12, 11E08. arXiv math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The field ℚₚ of p-adic numbers is the completion of ℚ for the p-adic distance. Two rationals are close in this distance when their difference is divisible by a high power of p. Precisely, \|pᵏa/b\|ₚ = p⁻ᵏ for integers a and b prime to p, and \|0\|ₚ = 0.

**Problem.** A rational quadratic form has a nonzero rational zero exactly when it has a nonzero zero over ℝ and every ℚₚ. Two rational quadratic forms are equivalent exactly when they are equivalent over each of these fields.

**How the definition helps.** Each ℚₚ records solvability modulo every power of p in one field, so solvability over ℚₚ becomes a single test (our own). The Hasse–Minkowski theorem says that these tests, with the test over ℝ, decide solvability and equivalence over ℚ.

**Wikipedia:** [Hasse–Minkowski theorem](https://en.wikipedia.org/wiki/Hasse%E2%80%93Minkowski_theorem). It says: “in order to determine whether an equation of a certain type has a solution in rational numbers, it is sufficient to test whether it has solutions over complete fields of real and p-adic numbers”

**Sources:**

- [H. Hasse, Über die Darstellbarkeit von Zahlen durch quadratische Formen im Körper der rationalen Zahlen, Journal für die reine und angewandte Mathematik 152 (1923)](https://doi.org/10.1515/crll.1923.152.129)

### Residue sequences make p-adic units exactly those nonzero modulo p

**Remember:** A p-adic integer is a sequence of residues xₙ modulo pⁿ where each xₙ₊₁ reduces to xₙ, multiplied coordinatewise.

*True by definition. Confidence: medium.* MSC 12J25 (Non-Archimedean valued fields), 11S99. arXiv math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A p-adic integer is a sequence of residues xₙ modulo pⁿ, for n ≥ 1, in which each xₙ₊₁ reduces to xₙ. Sequences multiply coordinate by coordinate.

**Problem.** A p-adic integer is a unit, meaning it has a multiplicative inverse, exactly when its first residue x₁ is not zero.

**How the definition helps.** Every xₙ reduces to x₁ modulo p, so if x₁ ≠ 0, each xₙ is prime to p and so invertible modulo pⁿ (our own). Inverses modulo pⁿ are unique, so they agree under reduction and form an inverse sequence (our own). Conversely, the first coordinate of an inverse inverts x₁ (our own).

**Paper or page:** [An Infinitely Large Napkin: Calculus: P Adic](https://venhance.github.io/napkin/Napkin.pdf). It says: “The number x ∈ ℤₚ is invertible if and only if x₁ ≠ 0. In symbols, x ∈ ℤₚˣ ⟺ x ≢ 0 (mod p).”

**Sources:** none listed.

### Spherical completeness excludes immediate extensions

**Remember:** A valued field is spherically complete if every nested chain of closed balls has a common point, and an immediate extension preserves value group and residue field.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 12J25 (Non-Archimedean valued fields). arXiv math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A valued field is spherically complete if every chain of closed balls, nested by inclusion, has a common point. An extension is immediate if it adds no new values and no new residues, so the value groups and residue fields stay the same.

**Problem.** A spherically complete valued field has no proper immediate extension.

**How the definition helps.** A new element x of an immediate extension would give a nested chain of old balls with no old common point (our own). For each old a, take the old closed ball around a of radius v(x − a); these balls are nested, since their extensions all contain x (our own). Because x − a has an old value and leading residue, some old b is closer to x, and its ball excludes a (our own).

**Wikipedia:** [Spherically complete field](https://en.wikipedia.org/wiki/Spherically_complete_field). It says: “every collection of balls that is totally ordered by inclusion has a nonempty intersection.”

**Sources:**

- [Irving Kaplansky, Maximal fields with valuations (1942)](https://doi.org/10.1215/s0012-7094-42-00922-0)

### The fundamental theorem of algebra, stated for the multiset of roots

**Remember:** A root multiset is a point of the completion of unordered complex n-tuples under the smallest max-distance over all matchings.

*Makes the theorem clean to state or prove.* MSC 12D10 (Polynomials in real and complex fields: location of zeros (algebraic theorems)), 03F60. arXiv math.AC, math.LO. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A root multiset in Richman's sense is a point of the completion of the space of unordered n-tuples of complex numbers. The distance between two unordered tuples is the smallest, over all ways to match their entries, of the largest distance between matched entries.

**Problem.** Constructively, without choice, every monic complex polynomial of degree n has a root multiset of size n in this completed space.

**How the definition helps.** Approximate roots can then converge as an unordered whole, without a choice of which approximate root follows which (our own). Richman's constructive fundamental theorem of algebra gives this limit point for each monic polynomial.

**nLab:** [fundamental theorem of algebra](https://ncatlab.org/nlab/show/fundamental+theorem+of+algebra), [Weierstrass factorization theorem](https://ncatlab.org/nlab/show/Weierstrass+factorization+theorem). It says: “In light of this, one can instead interpret the constructive FTA as a statement about sets of roots rather than about individual roots, an interpretation that dates from Richman 2000.”

**Sources:**

- [F. Richman, The fundamental theorem of algebra: a constructive development without choice, Pacific Journal of Mathematics 196 (2000) 213–230](https://doi.org/10.2140/pjm.2000.196.213)

### Resolvent degree turns Bring's reduction of the quintic into the statement RD(5) = 1

**Remember:** RD(n) is the smallest d such that a root of the general polynomial of degree n is a composite of algebraic functions of at most d variables.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 12E12 (Equations in general fields), 12F10, 14E05. arXiv math.AG, math.NT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Work over ℂ. The resolvent degree of a finite extension L/K of finitely generated fields is the smallest d with a tower K = K₀ ⊂ K₁ ⊂ … ⊂ Kᵣ such that L embeds in Kᵣ over K and each step adjoins a root of a polynomial whose coefficients lie in a subfield of transcendence degree at most d. RD(n) is the resolvent degree of the extension of ℂ(a₁, …, aₙ) by a root of xⁿ + a₁xⁿ⁻¹ + … + aₙ. So it is the smallest d such that a root is a composite of algebraic functions of at most d variables.

**Problem.** For 2 ≤ n ≤ 5, RD(n) = 1: up to degree 4 by the formulas in radicals, and in degree 5 by Bring's reduction of the quintic to x⁵ + x + a. For every n ≥ 5, RD(n) ≤ n − 4. Brauer proved that RD(n) ≤ n − r for n ≥ (r − 1)! + 1, and Wolfson improved these bounds.

**How the definition helps.** A radical is an algebraic function of one variable, so a formula in radicals is a tower with one variable at each step. Bring's substitution removes the terms x⁴, x³ and x² of a quintic by solving equations of degree at most 3, and a rescaling leaves x⁵ + x + a. In degree n the same steps leave n − 4 parameters (our own summary). The tower matters: in one step the quintic needs two parameters, because the essential dimension of S₅ is 2. Only upper bounds are proved: no proof is known that RD(n) &gt; 1 for any n, and Hilbert's 13th problem asks whether RD(7) = 3.

**Paper or page:** [Tschirnhaus transformations after Hilbert](https://arxiv.org/abs/2001.06515), [Resolvent degree, Hilbert's 13th Problem and geometry](https://arxiv.org/abs/1803.04063). It says: “Let RD(n) denote the minimum d for which there exists a formula for the roots of the general degree n polynomial using only algebraic functions of d or fewer variables.”

**Sources:**

- [R. Brauer, On the resolvent problem, Annali di Matematica Pura ed Applicata 102 (1975), 45–55](https://doi.org/10.1007/BF02410594)
- [B. Farb and J. Wolfson, Resolvent degree, Hilbert's 13th Problem and geometry, L'Enseignement Mathématique 65 (2020), 303–376](https://doi.org/10.4171/LEM/65-3/4-2)

### Compressions restrict to subgroups, so the general polynomial of degree n needs at least ⌊n/2⌋ parameters

**Remember:** In characteristic 0, ed(G) of a finite group G is the least dimension of a faithful G-variety hit densely by a G-commuting rational map from a faithful linear representation.

*True by definition. Confidence: medium.* MSC 12F10 (Separable extensions, Galois theory), 14L30, 20B30. arXiv math.AG, math.GR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a field k of characteristic 0, a finite group G and a faithful linear representation V of G. A compression of V is a rational map that commutes with G from V onto a dense subset of a variety Y on which G acts faithfully. The essential dimension ed(G) is the smallest dimension of such a Y, and it does not depend on V. For the symmetric group Sₙ, ed(Sₙ) is the fewest parameters to which a substitution y = c₀ + c₁x + … + cₙ₋₁xⁿ⁻¹, with each cᵢ rational in the coefficients, reduces the general polynomial of degree n. For example, z = (p/q)y turns y³ + py + q into z³ + mz + m with m = p³/q², so ed(S₃) = 1.

**Problem.** Theorem of Buhler and Reichstein, in characteristic 0. For every n, ed(Sₙ) ≥ ⌊n/2⌋, and ed(Sₙ) ≤ n − 3 for n ≥ 5. Also ed(S₄) = ed(S₅) = 2 and ed(S₆) = 3.

**How the definition helps.** With compressions the essential dimension is monotone: a compression for G is one for each subgroup H, so ed(H) ≤ ed(G) (our own). With substitutions this is not visible. The group Sₙ contains a product of ⌊n/2⌋ copies of ℤ/2, generated by disjoint transpositions. So the lower bound follows from the theorem that this product has essential dimension ⌊n/2⌋, which is where the work is. The upper bound is a compression onto the sets of n points of the projective line up to its automorphisms, a variety of dimension n − 3 (our own summary). The two bounds give ed(S₅) and ed(S₆).

**Wikipedia:** [Essential dimension](https://en.wikipedia.org/wiki/Essential_dimension). It says: “The essential dimension of the symmetric group Sₙ (viewed as an algebraic group over k) is known for n ≤ 5 (for every base field k), for n = 6 (for k of characteristic not 2) and for n = 7 (in characteristic 0).”

**Sources:**

- [J. Buhler and Z. Reichstein, On the essential dimension of a finite group, Compositio Mathematica 106 (1997), 159–179](https://doi.org/10.1023/A:1000144403695)

### Derivations replace automorphisms in the Galois theory of purely inseparable extensions

**Remember:** A K-derivation is a K-linear map D: L → L satisfying D(xy) = xD(y) + yD(x), and a restricted Lie subalgebra is a K-subspace closed under commutators and Dᵖ.

*Makes the theorem clean to state or prove.* MSC 12F15 (Inseparable field extensions), 12H05. arXiv math.NT, math.RA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let L/K have characteristic p and exponent 1, meaning xᵖ ∈ K for every x in L. A K-derivation is a K-linear map D: L → L with D(xy) = xD(y) + yD(x), so it vanishes on K. A restricted Lie subalgebra is a K-subspace of K-derivations that is closed under commutators and pth powers Dᵖ.

**Problem.** Let L over K be finite and purely inseparable of exponent 1. Its intermediate fields match the restricted Lie subalgebras of the K-derivations of L that are also L-subspaces.

**How the definition helps.** A set of derivations gives the field of elements they all kill, and an intermediate field gives the derivations that kill it (our own). Jacobson's correspondence proves that these two operations are inverse under the stated hypotheses.

**Wikipedia:** [Purely inseparable extension](https://en.wikipedia.org/wiki/Purely_inseparable_extension). It says: “introduced a variation of Galois theory for purely inseparable extensions of exponent 1, where the Galois groups of field automorphisms in Galois theory are replaced by restricted Lie algebras of derivations.”

**Sources:**

- [Nathan Jacobson, Galois theory of purely inseparable fields of exponent one, American Journal of Mathematics 66 (1944)](https://doi.org/10.2307/2371772)

### The value of a finitary sheaf on a Banach field is Galois cohomology of its value on the algebraic closure

**Remember:** A finitary arc-sheaf on Banach K-algebras is a sheaf for Berkovich-surjective covers commuting with filtered colimits of strictly totally disconnected Banach rings.

*True by definition.* MSC 12G05 (Galois cohomology), 14G22, 14F20. arXiv math.AG, math.NT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let K be a Banach field (a field complete for a multiplicative norm) that is not discrete, and let M be a finitary arc-sheaf over K with values in complexes of abelian groups: a sheaf on Banach K-algebras for the topology whose covers are the maps that are surjective on Berkovich spectra, which commutes with filtered colimits of strictly totally disconnected Banach rings. The value M(K) is the complex of sections of M over K itself. For a completed algebraic closure C of K, the absolute Galois group G<sub>K</sub> acts on C and so on M(C).

**Problem.** The action of G<sub>K</sub> on M(C) is continuous, and M(K) is the continuous cohomology of the profinite group G<sub>K</sub> with coefficients in M(C): M(K) ≅ M(C)<sup>hG<sub>K</sub></sup>. More generally, for a Banach ring A and a bounded-below finitary M over A, the pushforward of M to the space ℳ(A) has stalk M(K(x)) at each point x, where K(x) is the residue field at x.

**How the definition helps.** The map K → C is an arc-cover, so the sheaf condition computes M(K) from the values of M on C, on C ⊗<sub>K</sub> C, and so on. After uniform completion, C ⊗<sub>K</sub> C is the ring of continuous functions from G<sub>K</sub> to C (our own step). A finitary M sends the ring of continuous functions from a profinite set S to C to the locally constant functions from S to M(C), because S is a limit of finite sets (our own step). So the descent complex is the complex of continuous cochains of G<sub>K</sub>. For an arc-sheaf that is not finitary, this last step fails, and nothing forces the action to be continuous (our own remark). The paper says this through the site of profinite G<sub>K</sub>-sets, where the finitary sheaves are the continuous discrete G<sub>K</sub>-modules. The work is Theorem 4.1 and Lemma 4.7, which extend a finitary functor to all Banach rings.

**Paper or page:** [Berkovich Motives, Proposition 4.15](https://arxiv.org/abs/2412.03382), [Berkovich Motives, Proposition 4.16](https://arxiv.org/abs/2412.03382). It says: “Then M(C) has a natural continuous G<sub>K</sub>-action and M(K) ≅ M(C)<sup>hG<sub>K</sub></sup> is the continuous cohomology of G<sub>K</sub> acting on M(C).”

**Sources:**

- [P. Scholze, Berkovich Motives, arXiv:2412.03382 (2024)](https://arxiv.org/abs/2412.03382)

### Iterated closures solve new equations

**Remember:** A Picard–Vessiot closure adjoins n constant-independent solutions per order-n homogeneous linear differential equation without new constants, iterated countably into the complete closure.

*True by definition.* MSC 12H05 (Differential algebra). arXiv math.AC. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Picard–Vessiot closure of a differential field adjoins a full basis of solutions of every homogeneous linear differential equation over it, without new constants. A full basis for an equation of order n is n solutions linearly independent over the constants, the elements with derivative zero. The complete closure repeats this step countably often and takes the union of the stages.

**Problem.** Let a differential field have characteristic zero and algebraically closed constants. Its complete closure has the same constants, and every homogeneous linear differential equation over the complete closure has a full basis of solutions in it.

**How the definition helps.** An equation over the complete closure has finitely many coefficients, all in some stage, and the next stage solves it (our own). A constant of the complete closure lies in some stage, so it is an original constant. The existence theorem for Picard–Vessiot closures with unchanged constants supplies each stage, using characteristic zero and algebraically closed constants.

**Paper or page:** [The Complete Picard Vessiot Closure](https://arxiv.org/abs/2203.00705). It says: “The constants of F∞ are those of F.”

**Sources:** none listed.

### Tame ramification kills logarithmic differentials

**Remember:** For henselian discretely valued fields, tame means finite of degree ef with separable residue and residue-invertible e; logarithmic differentials adjoin dlog x with x·dlog x = dx.

*Rules out counterexamples.* MSC 12J20 (General valuation theory for fields). arXiv math.NT, math.AC. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a finite extension of henselian discretely valued fields, let e be the ramification index and f the residue degree. The extension is tame if the residue extension is separable, e is invertible in the residue field, and the extension degree equals ef. Logarithmic differentials of a valuation ring are its differentials together with symbols dlog x for nonzero x, with x·dlog x = dx.

**Problem.** For a finite tame extension of henselian discretely valued fields, the relative logarithmic differentials of the valuation rings vanish.

**How the definition helps.** Since e is a unit, the relation e·dlog s = 0 kills the only new logarithmic differential (our own). After the unramified part, which adds none, a uniformizer s with sᵉ in the lower field generates the rest (our own). In characteristic p, the wild extension with t = sᵖ has a logarithmic derivation sending dlog s to 1 (our own).

**Paper or page:** [Logarithmic differentials on discretely ringed adic spaces](https://arxiv.org/abs/2009.14128). It says: “For any tame extension L\|K of valued fields the logarithmic cotangent complex is trivial.”

**Sources:**

- [Katharina Hübner, Logarithmic differentials on discretely ringed adic spaces (2025), Proposition 3.2](https://doi.org/10.24033/bsmf.2905)
