### Conjugation makes the complex modulus multiplicative

**Remember:** For z = x + iy, the conjugate is z̄ = x − iy and the modulus is the nonnegative root \|z\| = √(z z̄) = √(x² + y²).

*True by definition.* MSC 30A99 (General properties of functions of one complex variable). arXiv math.CV. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The conjugate of z = x + iy is z̄ = x − iy. The modulus of z is \|z\| = √(z z̄), the nonnegative square root, which equals √(x² + y²).

**Problem.** For all complex numbers z and w, \|zw\| = \|z\|\|w\|.

**How the definition helps.** Conjugation respects products: the conjugate of zw is z̄ w̄, as multiplying out shows (our own). So \|zw\|² = (z z̄)(w w̄) = \|z\|²\|w\|² (our own). Taking nonnegative square roots gives \|zw\| = \|z\|\|w\| (our own).

**Wikipedia:** [Absolute value](https://en.wikipedia.org/wiki/Absolute_value). It says: “\|z\| = √(z · z̄).”

**Sources:** none listed.

### A complex derivative as an i-linear map gives Cauchy–Riemann at once

**Remember:** Identifying ℂ with ℝ², f is complex differentiable at z when it is real differentiable there with real linear derivative L satisfying L(ih) = iL(h) for all h.

*True by definition. Confidence: medium.* MSC 30A05 (Monogenic and polygenic functions of one complex variable), 26B05. arXiv math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Identify ℂ with ℝ². Call f complex differentiable at z if it is real differentiable there and its derivative L, a real linear map, satisfies L(ih) = iL(h) for every h.

**Problem.** Let f = u + iv be complex differentiable at a point. Then ∂u/∂x = ∂v/∂y and ∂u/∂y = −∂v/∂x at that point.

**How the definition helps.** The two equations are the real and imaginary parts of L(i) = iL(1) (our own). Here L(1) = uₓ + ivₓ and L(i) = uᵧ + ivᵧ, while iL(1) = −vₓ + iuₓ (our own). This matches the difference-quotient definition because such an L is multiplication by L(1) (our own).

**Wikipedia:** [Cauchy–Riemann equations](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Riemann_equations). It says: “the partial derivatives of u and v exist and satisfy the Cauchy–Riemann equations at that point.”

**Paper or page:** [Cauchy-Riemann Equations/Necessary Condition](https://proofwiki.org/wiki/Cauchy-Riemann_Equations/Necessary_Condition). It says: “The following two equations, known as the Cauchy-Riemann equations, hold for the partial derivatives of u and v:”

**Sources:** none listed.

### Real differentiability makes the Cauchy–Riemann test sufficient

**Remember:** A function f is real differentiable at z when some real linear map L approximates f(z + h) − f(z) with error small compared with \|h\| as h → 0.

*Rules out counterexamples.* MSC 30A05 (Monogenic and polygenic functions of one complex variable). arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function f is real differentiable at z if some real linear map L approximates the increment f(z + h) − f(z). The error must be small compared with \|h\| as h → 0.

**Problem.** Write f = u + iv and suppose f is real differentiable at a point. There f has a complex derivative exactly when its partial derivatives satisfy uₓ = vᵧ and uᵧ = −vₓ.

**How the definition helps.** Real differentiability supplies the linear map L, and the equations say L is multiplication by uₓ + ivₓ, which is complex differentiability (our own proof). Partial derivatives alone are not enough: f(x + iy) = xy/√(x² + y²), with f(0) = 0, has zero partial derivatives at 0. Yet its difference quotient along the diagonal has opposite one-sided limits (our own example).

**Paper or page:** [Cauchy-Riemann Equations/Sufficient Condition](https://proofwiki.org/wiki/Cauchy-Riemann_Equations/Sufficient_Condition). It says: “u and v be differentiable in their entire domain”

**Sources:** none listed.

### The Wirtinger derivative test makes holomorphic functions harmonic

**Remember:** The Wirtinger derivatives are ∂/∂z̄ = ½(∂/∂x + i∂/∂y) and ∂/∂z = ½(∂/∂x − i∂/∂y), and a continuously differentiable f is holomorphic when ∂f/∂z̄ = 0.

*True by definition.* MSC 30A05 (Monogenic and polygenic functions of one complex variable), 31A05. arXiv math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Wirtinger derivatives are ∂/∂z̄ = ½(∂/∂x + i∂/∂y) and ∂/∂z = ½(∂/∂x − i∂/∂y). Call a continuously differentiable f holomorphic if ∂f/∂z̄ = 0, which is the Cauchy–Riemann equations in one line.

**Problem.** The real and imaginary parts of a holomorphic function are harmonic: their second partial derivatives in x and y sum to zero.

**How the definition helps.** Multiplying out shows that 4 ∂/∂z ∂/∂z̄ is the Laplacian ∂²/∂x² + ∂²/∂y², so the Laplacian of f is 4 ∂/∂z(∂f/∂z̄) = 0 (our own). Holomorphic functions have power series, so f has continuous second derivatives and the mixed partials agree (our own). The Laplacian is a real operator, so it also kills the real and imaginary parts (our own).

**Wikipedia:** [Wirtinger derivatives](https://en.wikipedia.org/wiki/Wirtinger_derivatives). It says: “The second Wirtinger derivative is also related with complex differentiation; ∂f/∂z̄ = 0 is equivalent to the Cauchy-Riemann equations in a complex form.”

**Paper or page:** [Real and Imaginary Parts of Holomorphic Function are Harmonic](https://proofwiki.org/wiki/Real_and_Imaginary_Parts_of_Holomorphic_Function_are_Harmonic). It says: “Then u and v are harmonic functions.”

**Sources:**

- [W. Wirtinger, Zur formalen Theorie der Funktionen von mehr komplexen Veränderlichen, Mathematische Annalen 97 (1927), 357–375](https://doi.org/10.1007/BF01447872)

### Circle averages give Cauchy’s bounds on Taylor coefficients

**Remember:** For f holomorphic near the closed disk of center a and radius r &gt; 0, the nth Taylor coefficient at a is the θ-average of f(a + reⁱᶿ) exp(−inθ) divided by rⁿ.

*True by definition.* MSC 30A10 (Inequalities in the complex plane), 30E20, 30B10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let f be holomorphic near the closed disk with center a and radius r &gt; 0. Define the nth Taylor coefficient of f at a as the average over θ of f(a + reⁱᶿ)exp(−inθ), divided by rⁿ (our own).

**Problem.** Suppose f is holomorphic near a closed disk centered at a, with radius r and largest boundary magnitude M. Its nth Taylor coefficient at a has magnitude at most M divided by the nth power of r.

**How the definition helps.** The factor exp(−inθ) has magnitude one, so each averaged value has magnitude at most M (our own). An average of such values has magnitude at most M, so the coefficient has magnitude at most M/rⁿ (our own proof). The real work is Cauchy’s integral formula, which shows that this average is the usual Taylor coefficient (our own).

**Wikipedia:** [Cauchy's integral formula](https://en.wikipedia.org/wiki/Cauchy%27s_integral_formula). It says: “then the coefficients aₙ satisfy Cauchy's estimate”

**Sources:** none listed.

### Absolute convergence lets a power series change its center

**Remember:** The radius of convergence R of ∑ aₙzⁿ is the supremum of all r ≥ 0 with ∑ \|aₙ\|rⁿ &lt; ∞, or ∞ if unbounded.

*Makes the theorem clean to state or prove.* MSC 30B10 (Power series (including lacunary series) in one complex variable). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The radius of convergence R of ∑ aₙzⁿ is the supremum of the r ≥ 0 with ∑ \|aₙ\|rⁿ finite, or ∞ if there is no bound.

**Problem.** A power series with radius R has a power series about each point a with \|a\| &lt; R. The new series agrees with the old sum throughout \|z − a\| &lt; R − \|a\|.

**How the definition helps.** Write z = a + (z − a) and expand each aₙzⁿ by the binomial theorem (our own proof). The absolute values of all the resulting terms sum to ∑ \|aₙ\|rⁿ with r = \|a\| + \|z − a\| &lt; R, which is finite by the definition of R. So the series of all these terms converges absolutely, and the terms may be grouped by powers of z − a without changing the sum.

**Wikipedia:** [Power series](https://en.wikipedia.org/wiki/Power_series). It says: “The series converges absolutely inside its disc of convergence”

**Sources:**

- [Walter Rudin, Principles of Mathematical Analysis, 3rd ed. (1976), Theorem 8.4](https://www.lehman.edu/faculty/rbettiol/lehman_teaching/2020mat320/baby_Rudin.pdf)

### An everywhere convergent Taylor series exposes Liouville’s theorem

**Remember:** An entire function is given by one power series ∑ aₙzⁿ converging everywhere in the plane, or equivalently is complex differentiable at every point.

*True by definition. Confidence: medium.* MSC 30B10 (Power series (including lacunary series) in one complex variable). arXiv math.CV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** An entire function is a function given by one power series ∑ aₙzⁿ that converges at every point of the plane. Equivalently, it is complex differentiable at every point.

**Problem.** Every bounded entire function is constant.

**How the definition helps.** Cauchy’s estimate on the circle of radius r gives \|aₙ\| ≤ M/rⁿ for the global bound M, with the same aₙ for every r. Letting r grow forces aₙ = 0 for every n ≥ 1 (our own proof). The real work is proving that an entire function has one global series and proving Cauchy’s estimate (our own proof).

**Paper or page:** [Liouville's Theorem (Complex Analysis)](https://proofwiki.org/wiki/Liouville's_Theorem_(Complex_Analysis)). It says: “Let f: ℂ → ℂ be a bounded entire function. Then f is constant.”

**Sources:** none listed.

### Complex differentiability on a disk gives a Taylor series

**Remember:** Holomorphic at a point means differentiable on a whole disk around it.

*Rules out counterexamples.* MSC 30B10 (Power series (including lacunary series) in one complex variable). arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function is holomorphic at a point if it is complex differentiable at every point of some open disk about that point. A derivative at the single point is not enough (our own).

**Problem.** A function holomorphic at a point has a power series expansion on some disk about that point.

**How the definition helps.** The disk contains a circle and its interior, so Cauchy’s integral formula applies there and expands f as a power series (our own). A derivative at one point is not enough: f(z) = \|z\|² has a derivative at zero and nowhere else, so it has no power series there (our own).

**Wikipedia:** [Complex analysis](https://en.wikipedia.org/wiki/Complex_analysis). It says: “Complex functions that are differentiable at every point of an open subset Ω of the complex plane are said to be holomorphic on Ω.”

**Paper or page:** [Holomorphic Function is Analytic](https://proofwiki.org/wiki/Holomorphic_Function_is_Analytic). It says: “Then f is complex analytic on D.”

**Sources:** none listed.

### Differentiation preserves a power series radius

**Remember:** The radius of convergence of ∑ aₙ(z − c)ⁿ is 1/limsup \|aₙ\|<sup>(1/n)</sup>, taking 1/0 = ∞ and 1/∞ = 0.

*True by definition.* MSC 30B10 (Power series (including lacunary series) in one complex variable), 40A30. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The radius of convergence of ∑ aₙ(z − c)ⁿ is 1/limsup \|aₙ\|<sup>(1/n)</sup>, with 1/0 = ∞ and 1/∞ = 0.

**Problem.** A complex power series and its termwise derivative have the same radius of convergence.

**How the definition helps.** The derivative times (z − c) has coefficients n aₙ, and n<sup>(1/n)</sup> → 1, so the limsup is unchanged (our own). Multiplying by z − c does not change convergence away from c (our own). By the Cauchy–Hadamard theorem, a series converges inside this radius and diverges outside it (our own).

**Paper or page:** [Radius of Convergence of Derivative of Complex Power Series](https://proofwiki.org/wiki/Radius_of_Convergence_of_Derivative_of_Complex_Power_Series). It says: “Then R = R′.”

**Sources:** none listed.

### Holomorphic as one power series on a disk gives antiderivatives there

**Remember:** A function on an open disk is holomorphic when it equals a single power series about the center converging on the entire disk.

*True by definition. Confidence: medium.* MSC 30B10 (Power series (including lacunary series) in one complex variable), 30A05. arXiv math.CV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Call a function on an open disk holomorphic if it equals one power series about the centre that converges on the whole disk. A theorem of Cauchy says this agrees with the usual definition by a complex derivative at each point.

**Problem.** Every holomorphic function on an open disk has an antiderivative defined throughout the disk.

**How the definition helps.** Integrate the series term by term: each coefficient aₙ becomes aₙ/(n + 1), which keeps the radius of convergence (our own). So the new series converges on the whole disk, and termwise differentiation gives back f (our own). Cauchy’s integral formula supplies one Taylor expansion valid on the entire disk.

**Wikipedia:** [Analyticity of holomorphic functions](https://en.wikipedia.org/wiki/Analyticity_of_holomorphic_functions). It says: “The argument, first given by Cauchy, hinges on Cauchy's integral formula and the power series expansion of the expression”

**Sources:** none listed.

### Log-convexity controls reciprocal signs

**Remember:** A positive sequence aₙ is log-convex when successive ratios aₙ/aₙ₋₁ never decrease, meaning aₙ² ≤ aₙ₋₁aₙ₊₁ for all n ≥ 1.

*Rules out counterexamples.* MSC 30B10 (Power series (including lacunary series) in one complex variable). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A positive sequence aₙ is log-convex if the ratios aₙ/aₙ₋₁ of successive terms never decrease, that is, aₙ² ≤ aₙ₋₁aₙ₊₁ for every n ≥ 1.

**Problem.** For a power series of positive radius with positive log-convex coefficients, its reciprocal has nonpositive coefficients beyond the constant.

**How the definition helps.** Induction shows each reciprocal coefficient bₙ with n ≥ 1 is at most zero, starting from b₁ = −a₁/a₀² (our own). Subtracting (aₙ/aₙ₋₁) times the degree n−1 product identity from the degree n one gives a₀bₙ = ∑ⱼ₌₁ⁿ⁻¹ ((aₙ/aₙ₋₁)aₙ₋₁₋ⱼ − aₙ₋ⱼ)bⱼ, and log-convexity makes each bracket nonnegative (our own). Without log-convexity, coefficients 1, 1, ½ give a reciprocal with quadratic coefficient ½ (our own).

**Paper or page:** [On Kaluza's sign criterion for reciprocal power series](https://arxiv.org/abs/1010.5337v3). It says: “b₀ = 1/a₀ &gt; 0 and bₙ ≤ 0 for all n ∈ {1, 2, …}.”

**Sources:** none listed.

### One absolutely convergent boundary point controls the closed disk

**Remember:** A power series ∑ aₙzⁿ converges absolutely at a point of modulus R when ∑ \|aₙ\|Rⁿ is finite.

*Rules out counterexamples.* MSC 30B10 (Power series (including lacunary series) in one complex variable), 40A30. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A power series ∑ aₙzⁿ converges absolutely at a point of modulus R if ∑ \|aₙ\|Rⁿ is finite.

**Problem.** Suppose a power series converges absolutely at a point of modulus R. It converges uniformly to a continuous function on the closed disk of radius R.

**How the definition helps.** The bound \|aₙzⁿ\| ≤ \|aₙ\|Rⁿ holds on the whole closed disk, so the Weierstrass M-test gives uniform convergence, and the uniform limit of polynomials is continuous (our own argument). Plain convergence at one boundary point is not enough: ∑ zⁿ/n, from n = 1, converges at −1 but diverges at 1.

**Wikipedia:** [Power series](https://en.wikipedia.org/wiki/Power_series). It says: “Absolute convergence at every point of the boundary”

**Sources:** none listed.

### Power series make holomorphic circle averages equal the center value

**Remember:** A function on an open domain is holomorphic if complex differentiable at each point, equivalently equaling a convergent power series ∑ cₙ(z − a)ⁿ near each point a.

*True by definition.* MSC 30B10 (Power series (including lacunary series) in one complex variable). arXiv math.CV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A function is holomorphic if it is complex differentiable at each point of its open domain. Equivalently, near each point a it equals a convergent power series ∑ cₙ(z − a)ⁿ (our own).

**Problem.** Let f be holomorphic on an open set containing a closed disk. Then the value of f at the center equals the average of f over the boundary circle.

**How the definition helps.** On a circle centred at a, each term cₙ(z − a)ⁿ with n ≥ 1 averages to zero, leaving the constant term f(a) (our own proof). Cauchy’s formula gives a centred Taylor series on a slightly larger disk, and uniform convergence on the circle lets us average term by term (our own proof).

**Paper or page:** [Mean Value Theorem for Holomorphic Functions](https://proofwiki.org/wiki/Mean_Value_Theorem_for_Holomorphic_Functions). It says: “f(z) = (1/2π) ∫₀²π f(z + r eⁱᶿ) dθ”

**Sources:** none listed.

### Power series make holomorphic functions differentiable to every order

**Remember:** On an open set, a function is holomorphic if it has a complex derivative at every point, and analytic if it equals a convergent power series near each point.

*True by definition.* MSC 30B10 (Power series (including lacunary series) in one complex variable), 30E20. arXiv math.CV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A function on an open set is holomorphic if it has a complex derivative at every point. It is analytic if it equals a convergent power series near each point.

**Problem.** Every holomorphic function has complex derivatives of all orders, and those derivatives are holomorphic.

**How the definition helps.** A power series differentiates term by term into a power series with the same radius, so the derivative of an analytic function is analytic (our own). The step repeats for every order (our own). Cauchy’s integral formula shows that every holomorphic function is analytic.

**nLab:** [holomorphic function](https://ncatlab.org/nlab/show/holomorphic+function). It says: “The theorem that every continuously complex-differentiable function is analytic is soft and due to Augustin Cauchy; the theorem that every complex-differentiable function is continuously differentiable is hard and due essentially to Édouard Goursat”

**Paper or page:** [Holomorphic Function is Analytic](https://proofwiki.org/wiki/Holomorphic_Function_is_Analytic). It says: “Let f be a function holomorphic on some open ball D = B(a, r). Then f is complex analytic on D.”

**Sources:**

- [É. Goursat, Sur la définition générale des fonctions analytiques, d'après Cauchy, Transactions of the American Mathematical Society 1 (1900), 14–16](https://doi.org/10.1090/S0002-9947-1900-1500519-7)

### Two power series give Laurent series two convergence radii

**Remember:** A Laurent series about a adds a power series in z − a to a constant-free power series in 1/(z − a), converging at z when both series converge there separately.

*True by definition.* MSC 30B10 (Power series (including lacunary series) in one complex variable). arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Laurent series about a is a power series in z − a plus a power series in 1/(z − a) without constant term. It converges at z when both series converge there separately.

**Problem.** If a Laurent series about a converges on a nonempty open set, the interior of its convergence set away from a is an annulus. The inner radius may be zero and the outer radius infinite.

**How the definition helps.** The first series converges for \|z − a\| &lt; R and the second for 1/\|z − a\| &lt; 1/r, so together they give the annulus r &lt; \|z − a\| &lt; R (our own). Each radius comes from the convergence theorem for power series (our own). Separate convergence stops symmetric partial sums from hiding cancellation between the two series (our own).

**Wikipedia:** [Laurent series](https://en.wikipedia.org/wiki/Laurent_series). It says: “both the positive- and negative degree power series converge.”

**Sources:** none listed.

### A bounded approach angle keeps Abel’s boundary limit valid

**Remember:** For M &gt; 1, the Stolz sector at 1 consists of points z in the open unit disk satisfying \|1 − z\| ≤ M(1 − \|z\|).

*Rules out counterexamples.* MSC 30B30 (Boundary behavior of power series in one complex variable; over-convergence), 30B10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** For M &gt; 1, the Stolz sector at 1 is the set of z in the open unit disk with \|1 − z\| ≤ M(1 − \|z\|). Near 1 it is shaped like a wedge, and its closure meets the unit circle only at 1.

**Problem.** Suppose a power series about zero converges at 1. Its values inside any fixed Stolz sector tend to that same sum as z approaches 1.

**How the definition helps.** After summation by parts, the error is at most small tail errors times the factor \|1 − z\|/(1 − \|z\|), plus a term that tends to zero (our own explanation). In the sector this factor is at most M. Outside a sector the limit can fail: a known series converges at 1 but is unbounded near boundary points arbitrarily close to 1.

**Wikipedia:** [Abel's theorem](https://en.wikipedia.org/wiki/Abel%27s_theorem). It says: “provided that z → 1 entirely within a single Stolz sector”

**Sources:** none listed.

### A connected continuation domain makes analytic extensions unique

**Remember:** For f holomorphic on a nonempty open subset U of a connected open domain D, a direct continuation of f to D is a holomorphic function on D agreeing with f on U.

*Rules out counterexamples.* MSC 30B40 (Analytic continuation of functions of one complex variable), 30C15. arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let f be holomorphic on a nonempty open subset U of a domain D, a connected open set. A direct continuation of f to D is a holomorphic function on D equal to f on U.

**Problem.** Two direct analytic continuations of the same holomorphic function to the same domain coincide.

**How the definition helps.** Two continuations agree on the open set U, so the identity theorem makes them agree on all of the connected domain D (our own). Connectedness is needed: on two disjoint disks, two extensions can agree on the first disk and be different constants on the second (our own).

**nLab:** [analytic continuation](https://ncatlab.org/nlab/show/analytic+continuation). It says: “analytic continuation refers to the extension of the domain of an analytic function.”

**Paper or page:** [Uniqueness of Analytic Continuation](https://proofwiki.org/wiki/Uniqueness_of_Analytic_Continuation). It says: “Let V be connected.”

**Sources:** none listed.

### Germs turn multivalued functions such as log z into true functions

**Remember:** A germ at a is a holomorphic function near a modulo agreement near a, with basic open sets formed by germs of one function across a disk and value given at a.

*Makes the theorem clean to state or prove.* MSC 30B40 (Analytic continuation of functions of one complex variable), 30F99. arXiv math.CV. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A germ at a point a is a holomorphic function near a, where two functions give the same germ if they agree near a. The germs of one function on a disk, taken at all points of the disk, form a basic open set. Each germ has one value, its value at its base point.

**Problem.** Analytic continuation of a germ gives a single-valued holomorphic function on its component of the space of germs. Examples include germs of log z and √z away from zero.

**How the definition helps.** Evaluation at the base point is a single-valued function on the space of germs (our own). On each basic open set the base point is a coordinate, and evaluation equals the function that defines the set, so it is holomorphic (our own). So different branches of log z are different germs, not different values of one function (our own).

**Wikipedia:** [Analytic continuation](https://en.wikipedia.org/wiki/Analytic_continuation), [Riemann surface](https://en.wikipedia.org/wiki/Riemann_surface). It says: “The idea of finding the maximal analytic continuation of a function in turn led to the development of the idea of Riemann surfaces.”

**Sources:**

- [H. Weyl, Die Idee der Riemannschen Fläche, Teubner, Leipzig, 1913](https://archive.org/details/dieideederrieman00weyluoft)

### Real boundary values let analytic functions reflect across a line

**Remember:** For f holomorphic on the upper half of a disk centered on the real line, its reflection on the lower half sends z to the conjugate of f(z̄).

*Rules out counterexamples.* MSC 30B40 (Analytic continuation of functions of one complex variable), 30C35. arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let f be holomorphic on the upper half of a disk centred on the real line. Its reflection is the function on the lower half that sends z to the conjugate of f(z̄).

**Problem.** If f extends continuously to the open diameter with real values there, then f and its reflection form one holomorphic function on the whole disk.

**How the definition helps.** A real number equals its conjugate, so real values on the diameter make f and its reflection join continuously (our own). Triangles that cross the diameter split into pieces with zero boundary integrals, so Morera’s theorem makes the glued function holomorphic (our own). Real values are needed: the square root on the upper half-disk centred at zero does not extend holomorphically across zero (our own).

**Wikipedia:** [Schwarz reflection principle](https://en.wikipedia.org/wiki/Schwarz_reflection_principle). It says: “which takes real values on the real axis.”

**Sources:** none listed.

### Zero triangle integrals make locally uniform limits holomorphic

**Remember:** A continuous function on an open set is holomorphic when its integral around the boundary of every solid triangle in the set is zero.

*True by definition.* MSC 30B60 (Completeness problems, closure of a system of functions of one complex variable), 30E20. arXiv math.CV. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Call a continuous function on an open set holomorphic if its integral around the boundary of every solid triangle in the set is zero. By Goursat’s and Morera’s theorems, this agrees with the usual definition by a complex derivative at each point.

**Problem.** Let holomorphic functions converge uniformly on every compact subset of an open set. Their limit is holomorphic.

**How the definition helps.** Uniform convergence on each compact triangle boundary passes the zero integrals to the limit, and the limit is continuous (our own). So the limit is holomorphic in this sense, and Goursat’s and Morera’s theorems make it holomorphic in the usual sense (our own).

**Wikipedia:** [Morera's theorem](https://en.wikipedia.org/wiki/Morera%27s_theorem). It says: “This in fact characterizes holomorphy, i.e. f is holomorphic on D if and only if the above conditions hold.”

**Paper or page:** [Uniform Limit of Analytic Functions is Analytic](https://proofwiki.org/wiki/Uniform_Limit_of_Analytic_Functions_is_Analytic), [Morera's Theorem](https://proofwiki.org/wiki/Morera's_Theorem). It says: “Let ⟨fₙ⟩ converge locally uniformly to f on U. Then f is analytic.”

**Sources:**

- [É. Goursat, Sur la définition générale des fonctions analytiques, d'après Cauchy, Transactions of the American Mathematical Society 1 (1900), 14–16](https://doi.org/10.1090/S0002-9947-1900-1500519-7)

### Homogeneous polynomials count every preimage of a rational map

**Remember:** On the Riemann sphere of scaled nonzero complex pairs \[X:Y\] with ∞ = \[1:0\], a degree-d rational map is \[P(X,Y):Q(X,Y)\] for degree-d homogeneous P, Q sharing only the zero (0,0).

*Makes the theorem clean to state or prove.* MSC 30C10 (Polynomials and rational functions of one complex variable), 30D30. arXiv math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A point of the Riemann sphere is \[X:Y\], a nonzero pair of complex numbers up to common scaling, with ∞ = \[1:0\]. A rational map of degree d sends \[X:Y\] to \[P(X,Y):Q(X,Y)\], where P and Q are homogeneous of degree d with no common zero other than (0,0).

**Problem.** A nonconstant rational map of degree d takes each value exactly d times on the sphere, counting a root of order m as m preimages.

**How the definition helps.** The preimages of \[A:B\] are the roots of the single homogeneous equation BP − AQ = 0 of degree d (our own). This polynomial is not zero because the map is nonconstant (our own). A nonzero homogeneous polynomial of degree d in two variables splits over ℂ into d linear factors, counted with multiplicity, which include the point ∞ (our own).

**nLab:** [Riemann sphere](https://ncatlab.org/nlab/show/Riemann+sphere). It says: “the complex projective line”

**Wikipedia:** [Rational function](https://en.wikipedia.org/wiki/Rational_function). It says: “the maximum of the degrees of its constituent polynomials P and Q”

**Sources:** none listed.

### On the Riemann sphere, Möbius maps become bijections with two fixed points

**Remember:** On the Riemann sphere of scaled nonzero complex pairs \[X:Y\] with ∞ = \[1:0\], a Möbius transformation applies an invertible matrix, sending \[X:Y\] to \[aX + bY : cX + dY\].

*Makes the theorem clean to state or prove.* MSC 30C10 (Polynomials and rational functions of one complex variable), 30F10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A point of the Riemann sphere is \[X:Y\], a nonzero complex pair up to common scaling, with ∞ = \[1:0\]. A Möbius transformation applies an invertible matrix with rows (a, b) and (c, d), sending \[X:Y\] to \[aX + bY : cX + dY\].

**Problem.** The Möbius transformations form a group of bijections. Every one except the identity has exactly two fixed points, counted with multiplicity.

**How the definition helps.** Composing and inverting the maps is multiplying and inverting the matrices, so the maps form a group of bijections (our own). A fixed point \[X:Y\] is an eigenvector, so it solves cX² + (d − a)XY − bY² = 0 (our own). This quadratic is zero only for the identity, and otherwise it has two projective roots counted with multiplicity (our own).

**Wikipedia:** [Möbius transformation](https://en.wikipedia.org/wiki/M%C3%B6bius_transformation). It says: “Thus a Möbius transformation is always a bijective holomorphic function from the Riemann sphere to the Riemann sphere.”

**Sources:** none listed.

### An interior accumulation point forces analytic functions to agree

**Remember:** An accumulation point of a set S is a point a whose every disk contains a point of S other than a.

*Rules out counterexamples.* MSC 30C15 (Zeros of polynomials, rational functions, and other analytic functions of one complex variable (e.g., zeros of functions with bounded Dirichlet integral)), 30B10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An accumulation point of a set S is a point a such that every disk about a contains a point of S other than a.

**Problem.** Let f and g be holomorphic on a connected open set D. If the set where f = g has an accumulation point in D, then f = g on all of D.

**How the definition helps.** At a, the difference f − g has a Taylor series, and a first nonzero term would make its zeros isolated near a, so all terms vanish (our own). Connectedness spreads this local agreement over the whole set (our own). The point must be inside: sin(1/z) on the punctured plane has zeros that gather only at the missing point zero (our own).

**Wikipedia:** [Identity theorem](https://en.wikipedia.org/wiki/Identity_theorem). It says: “if f = g on some S ⊆ D, where S has an accumulation point in D, then f = g on D.”

**Sources:** none listed.

### Counting zeros with multiplicity makes the argument principle exact

**Remember:** If f(z) = (z − a)ⁿg(z) near a with n ∈ ℤ and g holomorphic with g(a) ≠ 0, then a is a zero of multiplicity n for n &gt; 0 and a pole of order −n for n &lt; 0.

*Makes the theorem clean to state or prove.* MSC 30C15 (Zeros of polynomials, rational functions, and other analytic functions of one complex variable (e.g., zeros of functions with bounded Dirichlet integral)), 30E20. arXiv math.CV. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Near a, write f(z) = (z − a)ⁿg(z) with n an integer and g holomorphic near a with g(a) ≠ 0. Then a is a zero of multiplicity n if n &gt; 0 and a pole of order −n if n &lt; 0.

**Problem.** Let f be meromorphic near a positively oriented, simple, closed, piecewise smooth contour C and its interior, with no zeros or poles on C. Then (1/(2πi)) ∮<sub>C</sub> (f′/f) dz equals the number of interior zeros minus the number of interior poles, counted with multiplicity.

**How the definition helps.** Near each zero or pole, f′/f = n/(z − a) + g′/g, so its residue is the signed order n (our own). The residue theorem adds these signed orders (our own).

**Wikipedia:** [Argument principle](https://en.wikipedia.org/wiki/Argument_principle). It says: “where Z and P denote respectively the number of zeros and poles of f inside the contour C, with each zero and pole counted as many times as its multiplicity and order, respectively, indicate.”

**Sources:** none listed.

### Defining analytic by local power series makes zeros isolated at once

**Remember:** A complex function is analytic on an open set if near every point of the set it equals a convergent power series.

*True by definition. Confidence: medium.* MSC 30C15 (Zeros of polynomials, rational functions, and other analytic functions of one complex variable (e.g., zeros of functions with bounded Dirichlet integral)), 30B10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Call a complex function analytic on an open set if near each point it equals a convergent power series.

**Problem.** Let f be analytic near z₀ with f(z₀) = 0. If f is not zero on the whole of any neighbourhood of z₀, then some neighbourhood of z₀ has no other zero.

**How the definition helps.** Since f is not zero on a whole neighbourhood of z₀, its Taylor series has a first nonzero term (our own). Factor out that power of z − z₀ (our own). The remaining series has nonzero constant term, so by continuity it is nonzero near z₀ (our own).

**nLab:** [analytic function](https://ncatlab.org/nlab/show/analytic+function). It says: “An analytic function is a function that is locally given by a converging power series.”

**Sources:** none listed.

### Defining zero order by factoring out (z − z₀)ⁿ makes orders add

**Remember:** For f analytic and not identically zero near z₀, its order at z₀ is the integer n ≥ 0 with f(z) = (z − z₀)ⁿu(z) for some analytic u with u(z₀) ≠ 0.

*True by definition. Confidence: medium.* MSC 30C15 (Zeros of polynomials, rational functions, and other analytic functions of one complex variable (e.g., zeros of functions with bounded Dirichlet integral)), 30B10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let f be analytic near z₀ and not identically zero there. Its order at z₀ is the n ≥ 0 with f(z) = (z − z₀)ⁿ u(z) for some analytic u with u(z₀) ≠ 0.

**Problem.** Let f and g be analytic near z₀, and let neither be identically zero there. Then the order of fg at z₀ is the sum of the orders of f and g.

**How the definition helps.** If f = (z − z₀)ⁿu and g = (z − z₀)ᵐv, then fg = (z − z₀)ⁿ⁺ᵐ uv, so the exponents add (our own). The factor uv is analytic and nonzero at z₀, since u and v are nonzero there (our own).

**Wikipedia:** [Zeros and poles](https://en.wikipedia.org/wiki/Zeros_and_poles). It says: “(z − z₀)ⁿ f(z) is holomorphic and nonzero in a neighbourhood of z₀ (this is a consequence of the analytic property).”

**Sources:** none listed.

### An ordered triple fixes a Möbius transformation

**Remember:** Viewing Riemann sphere points as lines through 0 in ℂ², a Möbius transformation is the action of an invertible 2×2 complex matrix, unchanged by nonzero scaling.

*True by definition.* MSC 30C20 (Conformal mappings of special domains), 30C10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** View points of the Riemann sphere as lines through the origin in ℂ². A Möbius transformation is the action of an invertible 2×2 complex matrix on these lines. Matrices that differ by a nonzero scalar give the same action.

**Problem.** For any two ordered triples of distinct points on the Riemann sphere, exactly one Möbius map sends the first triple to the second in order.

**How the definition helps.** Three distinct lines fix a basis up to one common scalar: choose vectors on the first two lines, scaled so their sum lies on the third (our own). Distinctness makes this choice unique up to a common factor (our own). The matrix that sends one such basis to the other is then unique up to scalar, and it is the required map (our own).

**nLab:** [Riemann sphere](https://ncatlab.org/nlab/show/Riemann+sphere). It says: “the complex projective line”

**Wikipedia:** [Möbius transformation](https://en.wikipedia.org/wiki/M%C3%B6bius_transformation). It says: “for any two ordered triples of distinct points, there is a unique map that takes one triple to the other”

**Sources:** none listed.

### Möbius maps on complex lines compose by multiplying matrices

**Remember:** On the Riemann sphere of complex lines through zero in ℂ², a Möbius map is the line-to-line action of an invertible 2×2 complex matrix.

*True by definition.* MSC 30C20 (Conformal mappings of special domains), 51B10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Define the Riemann sphere as the set of complex lines through zero in ℂ². An invertible complex 2×2 matrix sends each such line to another line, and this action is its Möbius map.

**Problem.** Möbius maps form a group under composition. The map for AB is the map for B followed by the map for A.

**How the definition helps.** Applying B and then A to a line is the same as applying AB, so composition matches matrix multiplication (our own). The identity matrix fixes every line, and the inverse matrix gives the inverse map (our own).

**nLab:** [Moebius transformation](https://ncatlab.org/nlab/show/Moebius+transformation). It says: “Möbius transformations form a group under composition, isomorphic to the projective linear group”

**Wikipedia:** [Riemann sphere](https://en.wikipedia.org/wiki/Riemann_sphere). It says: “Since they act on projective coordinates, two matrices yield the same Möbius transformation if and only if they differ by a nonzero factor. The group of Möbius transformations is the projective linear group PGL(2,C).”

**Paper or page:** [Möbius Transformations form Group under Composition](https://proofwiki.org/wiki/Möbius_Transformations_form_Group_under_Composition). It says: “Let G be the set of Möbius transformations. Let ∘ denote the composition of mappings. Then (G, ∘) is a group.”

**Sources:** none listed.

### The disk distance turns Schwarz–Pick into Schwarz at zero

**Remember:** On the unit disk, the automorphism φₐ(z) = (z − a)/(1 − āz) moves a to zero, and the Poincaré distance from a to z is 2 artanh\|φₐ(z)\|.

*True by definition.* MSC 30C20 (Conformal mappings of special domains), 30C80, 30F45. arXiv math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a in the unit disk, the disk automorphism φₐ(z) = (z − a)/(1 − āz) moves a to zero, where ā is the conjugate of a. The Poincaré distance from a to z is 2 artanh\|φₐ(z)\|, so it measures how far z is from zero once a is moved to zero.

**Problem.** Every holomorphic self-map of the open unit disk decreases or preserves Poincaré distance. Equality at two distinct points forces the map to be a disk automorphism.

**How the definition helps.** After moving a and f(a) to zero by automorphisms, Schwarz’s lemma says the new map does not increase the distance from zero (our own). Equality at a point other than zero makes the centred map a rotation, so f is a disk automorphism (our own). The formula agrees with the distance defined by shortest hyperbolic path length (our own).

**Wikipedia:** [Schwarz lemma](https://en.wikipedia.org/wiki/Schwarz_lemma). It says: “decreases the distance of points in the Poincaré metric.”

**Sources:** none listed.

### Factoring a zero gives a local power map

**Remember:** The order m of f at a is the exponent in f(z) − f(a) = (z − a)ᵐu(z) where u is holomorphic near a with u(a) ≠ 0.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 30C35 (General theory of conformal mappings), 30C15. arXiv math.CV. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The order m of f at a is the exponent in f(z) − f(a) = (z − a)ᵐu(z), where u is holomorphic near a and u(a) ≠ 0.

**Problem.** Let f be a nonconstant holomorphic function on a domain, with order m at a. Near a, a holomorphic coordinate w gives f(z) = f(a) + w(z)ᵐ, so f maps open sets to open sets.

**How the definition helps.** Since u is nonzero near a, it has a holomorphic mth root v on a small disk (our own). Set w(z) = (z − a)v(z), so f(z) = f(a) + w(z)ᵐ (our own). Since w′(a) = v(a) ≠ 0, the inverse function theorem makes w a local coordinate (our own). The power map sends disks about zero onto disks, so f maps open sets to open sets (our own).

**Wikipedia:** [Open mapping theorem (complex analysis)](https://en.wikipedia.org/wiki/Open_mapping_theorem_%28complex_analysis%29). It says: “it sends open subsets of U to open subsets of ℂ”

**Sources:** none listed.

### Fixing a base point and direction makes the Riemann map unique

**Remember:** A conformal bijection f from a plane domain to the unit disk is normalized at a if f(a) = 0 and f′(a) is a positive real number.

*Rules out counterexamples.* MSC 30C35 (General theory of conformal mappings), 30C20. arXiv math.CV. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Fix a point a in a plane domain. A conformal bijection f from the domain to the unit disk is normalized if f(a) = 0 and f′(a) is a positive real number.

**Problem.** For every proper simply connected plane domain and every point a in it, exactly one normalized conformal bijection to the disk exists.

**How the definition helps.** If f and g are normalized, g∘f⁻¹ is a disk automorphism fixing zero, so Schwarz’s lemma makes it a rotation (our own). Its derivative at zero is positive, so the rotation is the identity (our own). Existence follows by moving a map from the Riemann mapping theorem so that a goes to zero and then rotating it (our own).

**Wikipedia:** [Riemann mapping theorem](https://en.wikipedia.org/wiki/Riemann_mapping_theorem). It says: “normalized such that f(a)=0 and f′(a)&gt;0.”

**Sources:** none listed.

### Requiring orientation makes conformal maps exactly the holomorphic ones

**Remember:** A plane map is conformal at a point if its real derivative there is a positive multiple of a rotation, and conformal on an open set if this holds at every point.

*Rules out counterexamples.* MSC 30C35 (General theory of conformal mappings). arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A plane map is conformal at a point if its real derivative there is a positive multiple of a rotation (our own). Such a linear map is multiplication by a nonzero complex number. The map is conformal on an open set if this holds at every point.

**Problem.** A map on an open set in the plane is conformal if and only if it is holomorphic with nowhere-zero derivative.

**How the definition helps.** Multiplication by a nonzero complex number is exactly a nonzero complex derivative, so the condition says f is holomorphic with nonzero derivative, and conversely (our own). Complex conjugation keeps unsigned angles but reverses orientation, so its derivative is not a multiple of a rotation (our own).

**Wikipedia:** [Conformal map](https://en.wikipedia.org/wiki/Conformal_map). It says: “If U is an open subset of the complex plane ℂ, then a function f:U→ℂ is conformal if and only if it is holomorphic and its derivative is everywhere non-zero on U.”

**Sources:** none listed.

### Rotation and scaling derivatives make holomorphic maps preserve angles

**Remember:** A real differentiable map is holomorphic if its derivative matrix at each point has rows (a, −b) and (b, a).

*True by definition.* MSC 30C35 (General theory of conformal mappings), 30A05. arXiv math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Call a real differentiable map holomorphic if its derivative matrix at each point has rows (a, −b) and (b, a). This matrix is multiplication by a + ib, which turns every vector through the same angle and scales it by the same factor.

**Problem.** At any point where its derivative is nonzero, a holomorphic map preserves the angle between smooth curves with nonzero tangent vectors.

**How the definition helps.** By the chain rule, both tangent vectors are multiplied by the same nonzero number a + ib (our own). So both turn through the same angle, and the angle between them is kept (our own).

**Wikipedia:** [Cauchy–Riemann equations](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Riemann_equations). It says: “Consequently, a function satisfying the Cauchy–Riemann equations, with a nonzero derivative, preserves the angle between curves in the plane.”

**Sources:** none listed.

### The largest derivative forces a disk map to be onto

**Remember:** Among injective holomorphic maps from a simply connected plane domain ≠ ℂ into the unit disk with f(a) = 0, an extremal map maximizes \|f′(a)\|.

*Makes the theorem clean to state or prove.* MSC 30C35 (General theory of conformal mappings), 30C70, 30D45. arXiv math.CV. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Fix a point a in a simply connected plane domain other than the whole plane. Among injective holomorphic maps from the domain into the unit disk that send a to zero, an extremal map is one with the largest \|f′(a)\|.

**Problem.** An extremal map exists, and every extremal map is onto the disk. This gives a conformal equivalence between any proper simply connected plane domain and the disk.

**How the definition helps.** If an extremal map missed a value, recentering, taking a square root and recentering again would give another allowed map (our own). Schwarz’s lemma for the reverse squaring map shows that this new map has larger \|f′(a)\| (our own). A square root of z − b, for b outside the domain, gives one allowed map after inverting and rescaling (our own). Montel’s and Hurwitz’s theorems then give an injective maximizer, since the limiting derivative is nonzero (our own).

**Wikipedia:** [Riemann mapping theorem](https://en.wikipedia.org/wiki/Riemann_mapping_theorem). It says: “the desired mapping was obtained as the solution of an extremal problem.”

**Sources:** none listed.

### A mean square of Taylor terms rules out an interior maximum

**Remember:** The mean square of a holomorphic function f on a radius-r circle about a is the average of \|f\|² over that circle.

*True by definition.* MSC 30C80 (Maximum principle, Schwarz's lemma, Lindelöf principle, analogues and generalizations; subordination), 30B10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The mean square of a holomorphic function f on a circle of radius r about a point a is the average of \|f\|² over that circle. Near a, write f as its power series ∑ cₙ(z − a)ⁿ.

**Problem.** A nonconstant holomorphic function on a connected open set has no interior local maximum of its magnitude. If it extends continuously to a compact closure, its maximum magnitude is on the boundary.

**How the definition helps.** The mean square is \|f(a)\|² plus \|cₙ\|²r²ⁿ for each n ≥ 1, because the cross terms average to zero on the circle (our own proof). For a nonconstant function on a connected set, the identity theorem gives some cₙ ≠ 0 with n ≥ 1. Then the average of \|f\|² exceeds \|f(a)\|², so some nearby point has \|f\| larger than \|f(a)\| (our own proof).

**Paper or page:** [Maximum Modulus Principle](https://proofwiki.org/wiki/Maximum_Modulus_Principle). It says: “Then \|f\| does not have any maximum points in the interior of D.”

**Sources:** none listed.

### Circle integrals make bounded singularities removable

**Remember:** For f holomorphic on a punctured disk about a, its degree-n Laurent coefficient is (1/(2πi)) ∮ f(z)(z − a)⁻ⁿ⁻¹ dz on any small counterclockwise circle around a.

*True by definition.* MSC 30D30 (Meromorphic functions of one complex variable (general theory)), 30E20. arXiv math.CV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let f be holomorphic on a punctured disk about a. Its Laurent coefficient of degree n is (1/(2πi)) ∮ f(z)(z − a)⁻ⁿ⁻¹ dz over a counterclockwise circle of radius r about a. Every small radius r gives the same value.

**Problem.** A holomorphic function on a punctured disk about a that is bounded near a extends holomorphically over a.

**How the definition helps.** If \|f\| ≤ M, the coefficient of degree −k, with k ≥ 1, has magnitude at most Mrᵏ for every small r, so it is zero (our own). Laurent’s theorem then writes f as a power series, which extends f across a (our own).

**Paper or page:** [Riemann Removable Singularities Theorem](https://proofwiki.org/wiki/Riemann_Removable_Singularities_Theorem). It says: “f is bounded in a deleted neighborhood of z₀.”

**Sources:** none listed.

### Principal parts turn meromorphic functions on the sphere into rational functions

**Remember:** The principal part of a meromorphic function at a pole is its finite negative-power Laurent sum, and at infinity via w = 1/z is a polynomial in z with no constant term.

*Makes the theorem clean to state or prove.* MSC 30D30 (Meromorphic functions of one complex variable (general theory)), 30F10, 30B10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The principal part of a meromorphic function at a pole is the finite sum of negative-power terms of its Laurent series. At infinity, use the coordinate w = 1/z, so the principal part there is a polynomial in z without constant term.

**Problem.** Every meromorphic function on the Riemann sphere equals a constant plus the sum of its principal parts, including the part at infinity. Hence it is rational.

**How the definition helps.** Subtracting all principal parts leaves a function holomorphic on the whole sphere, which is constant (our own). Each finite principal part is rational and the part at infinity is a polynomial, so the function is rational (our own). Compactness of the sphere ensures that there are only finitely many poles (our own).

**nLab:** [Laurent series](https://ncatlab.org/nlab/show/Laurent+series). It says: “if all but finitely many negatively indexed terms are zero.”

**Wikipedia:** [Riemann sphere](https://en.wikipedia.org/wiki/Riemann_sphere). It says: “the field of rational functions on the sphere”

**Sources:** none listed.

### Signed orders give the residues of logarithmic derivatives

**Remember:** The signed order of a meromorphic function f at a is the integer m with f(z) = (z − a)ᵐu(z) for u holomorphic and nonzero at a.

*Makes the theorem clean to state or prove.* MSC 30D30 (Meromorphic functions of one complex variable (general theory)), 30E20. arXiv math.CV. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The signed order of a meromorphic function f at a is the integer m with f(z) = (z − a)ᵐu(z), where u is holomorphic and nonzero at a. It is positive at zeros and negative at poles.

**Problem.** The residue of the logarithmic derivative f′/f at an isolated zero or pole of f is the signed order of f there.

**How the definition helps.** Differentiating the factorization gives f′/f = m/(z − a) + u′/u (our own). The term u′/u is holomorphic near a, so the residue is m (our own).

**Paper or page:** [Proposition 5.1. (The logarithmic derivative)](https://venhance.github.io/napkin/Napkin.pdf). It says: “A pole at each zero of f whose residue is the multiplicity, and a pole at each pole of f whose residue is the negative of the pole's order.”

**Sources:** none listed.

### The limit test makes essential singularities have dense images

**Remember:** An essential singularity is an isolated singularity where the function neither extends holomorphically nor tends to infinity.

*Rules out counterexamples.* MSC 30D30 (Meromorphic functions of one complex variable (general theory)). arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An isolated singularity is essential if the function neither extends holomorphically across it nor tends to infinity there.

**Problem.** On every sufficiently small punctured disk about an essential singularity, the function takes values in every open disk in the complex plane.

**How the definition helps.** If f missed a disk of radius ε about b near the point, then 1/(f − b) would be bounded by 1/ε, so it would extend holomorphically (our own). A nonzero extension value would let f extend, and a zero value would make f tend to infinity (our own). The definition excludes both outcomes (our own).

**Paper or page:** [Weierstrass-Casorati Theorem](https://proofwiki.org/wiki/Weierstrass-Casorati_Theorem). It says: “Let f have an essential singularity at a.”

**Sources:** none listed.

### The principal part classifies isolated singularities

**Remember:** For f holomorphic on a punctured disk centered at a, its principal part at a is the sum of the negative-power terms in its Laurent series about a.

*Makes the theorem clean to state or prove.* MSC 30D30 (Meromorphic functions of one complex variable (general theory)), 30B10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let f be holomorphic on a disk with its centre a removed. The principal part of f at a is the sum of the negative-power terms of its Laurent series about a.

**Problem.** A zero principal part gives a removable singularity, and finitely many nonzero negative-power terms give a pole if any occur. Infinitely many nonzero negative-power terms give an essential singularity.

**How the definition helps.** If the principal part is zero, what remains is a Taylor series, which extends across a (our own). If its lowest exponent is −m, then (z − a)ᵐf is holomorphic and nonzero at a, so f has a pole (our own). With infinitely many terms neither can happen, since the Laurent expansion is unique (our own).

**Wikipedia:** [Laurent series](https://en.wikipedia.org/wiki/Laurent_series). It says: “the series of terms with negative degree”

**Paper or page:** [Existence of Laurent Series](https://proofwiki.org/wiki/Existence_of_Laurent_Series). It says: “Let f: B′(z₀, R) → ℂ be holomorphic.”

**Sources:** none listed.

### Arc length bounds contour integrals

**Remember:** A piecewise smooth path γ has length equal to the integral of its speed \|γ′(t)\| across its parameter interval.

*True by definition. Confidence: medium.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane), 30A10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The length of a piecewise smooth path γ is the integral of its speed \|γ′(t)\| over the parameter interval.

**Problem.** The magnitude of the contour integral of a continuous function is at most its largest magnitude on the path times the path length.

**How the definition helps.** The triangle inequality gives \|∫ f(γ(t))γ′(t) dt\| ≤ ∫ \|f(γ(t))\| \|γ′(t)\| dt (our own proof). Replacing \|f\| by its maximum M leaves M times the integral of speed, which is the length.

**Paper or page:** [Lemma 6.3. (ML estimation lemma)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Then \|∮α f(z) dz\| ≤ ML.”

**Sources:** none listed.

### Complex contour integrals keep direction but ignore speed

**Remember:** For continuous f along a piecewise smooth contour γ, the contour integral of f along γ is ∫ f(γ(t))γ′(t) dt.

*True by definition.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a continuous f and a contour γ made of smooth pieces, the contour integral of f along γ is ∫ f(γ(t))γ′(t) dt. The velocity γ′(t) records both the speed and the direction of γ.

**Problem.** An increasing smooth change of parameter preserves a contour integral along the same path. Reversing the path changes the sign.

**How the definition helps.** Under an increasing change of parameter, the chain rule turns γ′(t) dt into the new velocity times the new dt, so the real substitution rule applies (our own proof). Reversing the path reverses the limits of integration and changes the sign. An integral against speed alone would be an arc length integral, which reversal does not change (our own comparison).

**nLab:** [line integral](https://ncatlab.org/nlab/show/line+integral). It says: “In particular, dz is interpreted as z′(t) dt.”

**Paper or page:** [Contour Integral is Independent of Parameterization](https://proofwiki.org/wiki/Contour_Integral_is_Independent_of_Parameterization). It says: “Let C be a contour defined by a finite sequence C₁, …, Cₙ of directed smooth curves.”

**Sources:** none listed.

### Continuous complex derivatives let Green’s theorem prove Cauchy’s theorem

**Remember:** In Cauchy’s original definition, a function is holomorphic on an open set when its complex derivative exists everywhere there and is continuous.

*True by definition.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Here a function is holomorphic on an open set if it has a complex derivative at every point and that derivative is continuous. This is Cauchy’s original definition.

**Problem.** Let f be holomorphic on an open set containing a simple, closed, piecewise smooth curve and all of its interior. The integral of f around the curve is zero.

**How the definition helps.** A continuous complex derivative makes the first partial derivatives of the real and imaginary parts continuous. So Green’s theorem turns the curve integral into area integrals (our own). The Cauchy–Riemann equations make both area integrands zero (our own). Goursat’s theorem later removed the continuity assumption.

**Wikipedia:** [Cauchy's integral theorem](https://en.wikipedia.org/wiki/Cauchy%27s_integral_theorem). It says: “Cauchy provided this proof, but it was later proven by Goursat without requiring techniques from vector calculus, or the continuity of partial derivatives.”

**Paper or page:** [Holomorphic 1-forms are closed](https://proofwiki.org/wiki/Holomorphic_1-forms_are_closed), [Cauchy-Goursat Theorem](https://proofwiki.org/wiki/Cauchy-Goursat_Theorem). It says: “Holomorphic 1-forms are closed.”

**Sources:**

- [É. Goursat, Sur la définition générale des fonctions analytiques, d'après Cauchy, Transactions of the American Mathematical Society 1 (1900), 14–16](https://doi.org/10.1090/S0002-9947-1900-1500519-7)

### Defining simple connectivity by primitives gives holomorphic logarithms

**Remember:** A connected open set in the plane is holomorphically simply connected when every holomorphic function f on it has a holomorphic primitive F with F′ = f.

*True by definition.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane), 30C35. arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Call a connected open set in the plane holomorphically simply connected if every holomorphic function on it has a holomorphic primitive. A primitive of f is a function whose derivative is f.

**Problem.** Every nowhere-zero holomorphic function f on a holomorphically simply connected set has a holomorphic logarithm g, meaning exp(g) = f.

**How the definition helps.** The definition gives a primitive h of f′/f. Then f exp(−h) has derivative zero, so by connectedness it is a nonzero constant c (our own). Choose b with exp(b) = c; then h + b is a logarithm of f (our own).

**Wikipedia:** [Riemann mapping theorem](https://en.wikipedia.org/wiki/Riemann_mapping_theorem). It says: “(3) ⇒ (4) by integrating f⁻¹ df/dz along γ from a to x to give a branch of the logarithm.”

**Paper or page:** [Existence of logarithms](https://venhance.github.io/napkin/Napkin.pdf). It says: “Let f : U → ℂ be holomorphic. Then f has a logarithm if and only if (1/(2πi)) ∮γ (f′/f) dz = 0 for every contour γ in U.”

**Sources:** none listed.

### Laurent coefficients make every derivative have zero residue

**Remember:** For f holomorphic on a punctured disk about a, the residue of f at a is the (z − a)⁻¹ coefficient in its Laurent series.

*True by definition.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane), 30D30. arXiv math.CV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For f holomorphic on a punctured disk about a, its residue at a is the coefficient of (z − a)⁻¹ in its Laurent series.

**Problem.** If a function is holomorphic on a punctured disk, its derivative has zero residue at the center.

**How the definition helps.** Termwise, (z − a)ⁿ differentiates to n(z − a)ⁿ⁻¹, so the power −1 could only come from n = 0, whose factor n is zero (our own). Termwise differentiation is allowed because the Laurent series converges locally uniformly on the punctured disk (our own).

**nLab:** [residue](https://ncatlab.org/nlab/show/residue). It says: “the coefficient of (z − ζ)⁻¹”

**Sources:** none listed.

### Local circle integrals make the residue theorem a boundary sum

**Remember:** The residue of f at an isolated singularity a is 1/(2πi) times the integral of f around any small counterclockwise circle centered at a.

*True by definition.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane), 30D30. arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The residue of f at an isolated singularity a is 1/(2πi) times the integral of f around a small counterclockwise circle about a. Cauchy’s theorem makes the value independent of the radius.

**Problem.** Suppose f is holomorphic on and inside a piecewise smooth simple closed contour except for finitely many interior poles. The counterclockwise integral of f equals 2πi times the sum of their residues.

**How the definition helps.** Remove a small disk around each pole and apply Cauchy’s theorem to the region that is left (our own). Its boundary integral is zero, so the outer integral is the sum of the small circle integrals (our own). By the definition, each circle integral is 2πi times a residue (our own).

**Paper or page:** [Theorem 4.3. (Cauchy's residue theorem)](https://venhance.github.io/napkin/Napkin.pdf). It says: “1/(2πi) ∮γ f(z) dz = ∑\[pole p\] Wind(γ, p) Res(f; p)”

**Sources:** none listed.

### Local primitives make Morera’s test a segment calculation

**Remember:** A local primitive of f near a point is a function F on a small disk about that point whose complex derivative satisfies F′ = f.

*True by definition. Confidence: medium.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A local primitive of f near a point is a function F on a small disk about that point with complex derivative F′ = f.

**Problem.** A continuous function on an open set is holomorphic if its integral around the boundary of every solid triangle in that set vanishes.

**How the definition helps.** A function with a local primitive near each point is holomorphic, because the derivative of a holomorphic function is holomorphic (our own proof). In a disk, define F(w) as the integral of f along the segment from the centre to w (our own proof). Zero triangle integrals make F(w) − F(z) the integral along the segment from z to w, and continuity of f gives F′(z) = f(z).

**Paper or page:** [Morera's Theorem](https://proofwiki.org/wiki/Morera's_Theorem). It says: “Then f is analytic on D.”

**Sources:** none listed.

### Locally uniform convergence controls all complex derivatives

**Remember:** Functions fₙ on an open set U converge locally uniformly to f if the largest value of \|fₙ − f\| tends to zero on every compact subset K ⊂ U.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Let fₙ and f be functions on an open set U. The fₙ converge locally uniformly to f if, on every compact set K inside U, the largest value of \|fₙ − f\| tends to zero.

**Problem.** A locally uniform limit of holomorphic functions is holomorphic. For each derivative order, the derivatives converge locally uniformly to that derivative of the limit.

**How the definition helps.** Cauchy’s estimate bounds each derivative of fₙ − f at a point by the largest error on a small circle around it (our own extension). For a compact set K, one radius puts all these circles in a larger compact subset of U, where the error tends to zero (our own proof). So each derivative converges uniformly on K. The limit f is holomorphic by Morera’s theorem, because its triangle integrals are limits of zero (our own).

**Paper or page:** [Derivative of Uniform Limit of Analytic Functions](https://proofwiki.org/wiki/Derivative_of_Uniform_Limit_of_Analytic_Functions). It says: “converges locally uniformly to f′.”

**Sources:** none listed.

### Residues of forms make all residues on the sphere sum to zero

**Remember:** For f holomorphic outside some disk, its residue at ∞ is the residue of f(z) dz at ∞, namely the w⁻¹ coefficient of −f(1/w)/w² in the coordinate w = 1/z.

*Makes the theorem clean to state or prove.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane), 30F30. arXiv math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The residue at infinity of f, holomorphic outside some disk, is the residue of the form f(z) dz at the point ∞ of the sphere. In the coordinate w = 1/z this form is −f(1/w) dw/w², so the residue is the coefficient of w⁻¹ in −f(1/w)/w².

**Problem.** Let f be holomorphic on the plane except at finitely many isolated singular points. Then the sum of all its residues, including the residue at infinity, is zero.

**How the definition helps.** One integral of f(z) dz over a large circle computes both sides, so the residues cancel (our own). Counterclockwise, the residue theorem gives 2πi times the sum of the finite residues (our own). In w = 1/z the same path circles zero clockwise, giving −2πi times the residue at infinity (our own).

**Wikipedia:** [Residue at infinity](https://en.wikipedia.org/wiki/Residue_at_infinity), [Residue (complex analysis)](https://en.wikipedia.org/wiki/Residue_%28complex_analysis%29). It says: “the reason that we consider instead −(1/z²) f(1/z) is that one does not take residues of functions, but of differential forms”

**Sources:** none listed.

### Symmetric principal values give real poles half a residue

**Remember:** The principal value of a real-line integral excises (a − ε, a + ε) around each real pole a, then sends ε → 0 and the outer endpoints to ±∞.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The principal value of a real-line integral removes an interval (a − ε, a + ε) centred at each real pole a. It then lets ε shrink to zero and the outer endpoints tend to ±∞.

**Problem.** Suppose a rational function decays at least as fast as 1/\|z\|² at infinity and each real pole is simple. Its principal value equals 2πi times the upper-half-plane residue sum plus πi times the real residue sum.

**How the definition helps.** Each centred gap is closed by a small upper semicircle, whose integral tends to −πi times the residue at a simple pole (our own). The residue theorem on the closed contour and the decay on the large semicircle give the rest (our own).

**Wikipedia:** [Cauchy principal value](https://en.wikipedia.org/wiki/Cauchy_principal_value). It says: “where the portion inside the disk of radius ε around the pole has been removed.”

**Paper or page:** [Residue at Simple Pole](https://proofwiki.org/wiki/Residue_at_Simple_Pole). It says: “Let f have a simple pole at a.”

**Sources:** none listed.

### Taylor coefficients evaluate residues after clearing a pole

**Remember:** The residue of f at a is the 1/(z − a) coefficient in its Laurent series at a, where an order-m pole starts at (z − a)⁻ᵐ and is cleared by (z − a)ᵐ.

*True by definition.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane), 30D30. arXiv math.CV. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The residue of f at a is the coefficient of 1/(z − a) in its Laurent series at a. At a pole of order m the series starts at (z − a)⁻ᵐ, so multiplying by (z − a)ᵐ clears the pole.

**Problem.** At a pole a of order m, the product of f with (z − a) to the power m extends holomorphically. The residue is its Taylor coefficient of degree m − 1.

**How the definition helps.** Multiplying by (z − a)ᵐ adds m to every exponent, so the 1/(z − a) term moves to degree m − 1 (our own). The new series has no negative powers, so it is the Taylor series of the extension (our own).

**Paper or page:** [Residue at Multiple Pole](https://proofwiki.org/wiki/Residue_at_Multiple_Pole). It says: “Let f have a single pole in D, of order N, at a.”

**Sources:** none listed.

### The integral definition of winding makes products add their turns

**Remember:** The winding number of a piecewise smooth loop γ avoiding zero is (1/(2πi)) ∫ γ′(t)/γ(t) dt, counting signed turns about zero.

*True by definition. Confidence: medium.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The winding number of a piecewise smooth loop γ avoiding zero is the time integral of γ′(t)/γ(t), divided by 2πi. This integrand is the logarithmic derivative of γ, and it counts signed turns about zero.

**Problem.** Let γ and δ be piecewise smooth loops avoiding zero on the same time interval. The winding number of the pointwise product γδ is the sum of their winding numbers.

**How the definition helps.** The product rule gives (γδ)′/(γδ) = γ′/γ + δ′/δ, so the two integrals add (our own).

**Paper or page:** [Logarithmic Derivative of Product of Analytic Functions](https://proofwiki.org/wiki/Logarithmic_Derivative_of_Product_of_Analytic_Functions). It says: “(fg)′(z)/(fg)(z) = f′(z)/f(z) + g′(z)/g(z)”

**Sources:** none listed.

### The integral winding number is constant between crossings

**Remember:** The winding number of a closed contour γ about a point a off γ is 1/(2πi) times the integral of 1/(z − a) along γ.

*True by definition.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The winding number of a closed contour γ about a point a off γ is the integral of 1/(z − a) along γ, divided by 2πi.

**Problem.** The winding number of a closed contour γ is constant on each connected region of the complement of γ. It is zero on the unbounded region.

**How the definition helps.** The winding number is an integer, and it varies continuously with a because the integrand does (our own). A continuous integer-valued function is constant on each connected region (our own). Far from γ the integrand is uniformly small, so the integral tends to zero on the unbounded region (our own). The integer values come from reading the integral as the total change of angle divided by 2π (our own).

**Wikipedia:** [Winding number](https://en.wikipedia.org/wiki/Winding_number). It says: “The winding numbers of the curve around two points in the same region are equal.”

**Sources:** none listed.

### The triangle test makes parameter integrals holomorphic

**Remember:** A continuous function on an open set is holomorphic when its integral vanishes around the boundary of every solid triangle in the set.

*True by definition.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Call a continuous function on an open set holomorphic when its integral around the boundary of every solid triangle in the set is zero. Morera’s and Cauchy’s theorems show that this agrees with complex differentiability.

**Problem.** Let f(z, t) be jointly continuous on an open set of complex z times a compact real interval of t. If f is holomorphic in z for each t, its integral over t is holomorphic in z.

**How the definition helps.** Integrate each zero triangle integral over t and swap the order by Fubini’s theorem, using joint continuity on compact sets (our own proof). The parameter integral is continuous by uniform continuity on compact sets, so it passes the triangle test (our own proof).

**Wikipedia:** [Morera's theorem](https://en.wikipedia.org/wiki/Morera%27s_theorem). It says: “This in fact characterizes holomorphy, i.e. f is holomorphic on D if and only if the above conditions hold.”

**Sources:** none listed.

### Winding divisible by n detects a holomorphic nth root

**Remember:** A holomorphic nth root of f is a holomorphic g with gⁿ = f, and the winding of nonvanishing holomorphic f on a closed contour is (1/(2πi)) ∮ f′/f dz, its signed turns around zero.

*Makes the theorem clean to state or prove.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A holomorphic nth root of f is a holomorphic g with gⁿ = f. The winding of a nonvanishing holomorphic f along a closed contour is (1/(2πi))∮ f′/f dz, the signed turns of its values around zero.

**Problem.** Let f be holomorphic with no zeros on a connected open set. It admits a holomorphic nth root exactly when its winding on every closed contour is a multiple of n.

**How the definition helps.** If gⁿ = f, then f′/f = n g′/g, so the winding of f is n times an integer (our own). Conversely, fix a root at a base point and continue it by the factor exp((1/n)∫ f′/f) along paths (our own). Divisibility by n makes this factor path independent, and logarithmic differentiation shows its nth power is f (our own).

**Paper or page:** [Theorem 4.1. (Existence of holomorphic nth roots)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Then f has a holomorphic nth root if and only if (1/2πi) ∮γ (f′/f) dz ∈ nℤ for every contour γ in U.”

**Sources:** none listed.

### Winding number gives one Cauchy formula for all turns

**Remember:** The winding number of a closed piecewise smooth path γ about a ∉ γ is (1/(2πi)) ∫\_γ dz/(z − a), counting signed turns.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The winding number of a closed piecewise smooth path γ about a point a off γ is the integral of 1/(z − a) along γ, divided by 2πi. It counts signed turns around a, so a contour that turns twice counts twice.

**Problem.** Let γ be a closed contour in a disk where f is holomorphic, and let a lie in the disk off γ. The integral of f(z)/(z − a) along γ equals 2πi times f(a) times the winding number about a.

**How the definition helps.** Write f(z) = f(a) + (f(z) − f(a)); the second part divided by z − a extends holomorphically at a (our own proof). Cauchy’s theorem in the disk makes its integral zero, and the first part gives 2πi f(a) times the winding number (our own proof).

**Paper or page:** [Theorem 6.1. (Cauchy's integral formula)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Then for any point a in the interior of D, we have f(a) = (1/2πi) ∮γ f(z)/(z − a) dz.”

**Sources:** none listed.

### Zero triangle integrals show the Gamma integral is holomorphic

**Remember:** A continuous function on an open set is holomorphic when its integral around the boundary of every solid triangle in the set is zero.

*True by definition. Confidence: medium.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane), 33B15. arXiv math.CV. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Call a continuous function on an open set holomorphic when its integral around the boundary of every solid triangle in the set is zero. Morera’s and Cauchy’s theorems show that this agrees with complex differentiability (our own).

**Problem.** Define Γ(s) by integrating exp((s − 1) log x − x) over real x &gt; 0. The resulting function is holomorphic where the real part of s is positive.

**How the definition helps.** For each x &gt; 0 the integrand is entire in s, so its triangle integrals vanish, and Fubini’s theorem moves the x-integral outside (our own). On 0 &lt; a ≤ Re(s) ≤ b the integrand is bounded by xᵃ⁻¹e⁻ˣ for x &lt; 1 and by xᵇ⁻¹e⁻ˣ for x ≥ 1 (our own). These integrable bounds justify Fubini’s theorem and give continuity by dominated convergence (our own).

**Wikipedia:** [Morera's theorem](https://en.wikipedia.org/wiki/Morera%27s_theorem), [Gamma function](https://en.wikipedia.org/wiki/Gamma_function). It says: “Morera's theorem can also be used in conjunction with Fubini's theorem and the Weierstrass M-test to show the analyticity of functions defined by sums or integrals”

**Sources:** none listed.

### Zero winding around holes gives Cauchy’s theorem for arbitrary contours

**Remember:** A closed contour in an open set U is null homologous in U when its winding number around every point outside U is zero.

*Rules out counterexamples.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A closed contour in an open set U is null homologous in U when its winding number is zero around every point outside U. The winding number around a point counts the signed turns of the contour about that point.

**Problem.** If f is holomorphic on U, its integral around each null homologous contour in U is zero.

**How the definition helps.** Zero winding excludes loops that encircle a missing point, where f may be singular. In U = ℂ minus zero, the unit circle winds once around zero and the integral of 1/z is 2πi (our own calculation). The general Cauchy theorem proves that zero winding outside U suffices.

**Wikipedia:** [Cauchy's integral theorem](https://en.wikipedia.org/wiki/Cauchy%27s_integral_theorem). It says: “the Cauchy integral theorem does not apply here since f(z) = 1/z is not defined (and is certainly not holomorphic) at z = 0.”

**Paper or page:** [Cauchy-Goursat Theorem/Corollary 1](https://proofwiki.org/wiki/Cauchy-Goursat_Theorem/Corollary_1). It says: “Let Int C ⊆ U, where Int C denotes the interior of C.”

**Sources:**

- [L. V. Ahlfors, Complex Analysis, 3rd ed. (1979), chapter 4, §§4.3–4.5, including A. F. Beardon’s proof.](https://mccuan.math.gatech.edu/courses/6321/lars-ahlfors-complex-analysis-third-edition-mcgraw-hill-science_engineering_math-1979.pdf)

### Zero winding detects a holomorphic logarithm on any domain

**Remember:** A holomorphic logarithm of a nonvanishing holomorphic f is a holomorphic L with exp(L) = f, with winding (1/(2πi)) ∮ f′/f dz around closed contours.

*Makes the theorem clean to state or prove.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A holomorphic logarithm of a nonvanishing holomorphic f is a holomorphic L with exp(L) = f. The winding of f along a closed contour is (1/(2πi))∮ f′/f dz, the signed turns of its values around zero.

**Problem.** A nonvanishing holomorphic function on a connected open set admits a holomorphic logarithm exactly when its winding is zero on every closed contour there.

**How the definition helps.** A logarithm L has L′ = f′/f, and f′/f has a primitive exactly when all its closed contour integrals vanish (our own proof). Given a primitive L, f·exp(−L) has zero derivative, so adding a constant to L gives exp(L) = f (our own proof).

**Paper or page:** [Theorem 5.1. (Existence of logarithms)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Then f has a logarithm if and only if (1/2πi) ∮γ (f′/f) dz = 0 for every contour γ in U.”

**Sources:** none listed.

### Adding a point at infinity makes poles ordinary points

**Remember:** The Riemann sphere adds ∞ with coordinate 1/z near ∞, so f is holomorphic at a point sent to ∞ when 1/f is holomorphic there.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 30F10 (Compact Riemann surfaces and uniformization), 30D30. arXiv math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Riemann sphere is the plane with one point ∞ added, with coordinate 1/z near ∞. So a map is holomorphic at a point it sends to ∞ when 1/f is holomorphic there.

**Problem.** Every rational function extends to a holomorphic map from the Riemann sphere to itself that sends its poles to ∞. Apart from the constant map to ∞, these are all the holomorphic maps from the sphere to itself.

**How the definition helps.** At each pole of a rational function f, 1/f is holomorphic, which is what the coordinate at ∞ requires (our own). At z = ∞, f(1/w) is again a rational function of w, so the same test applies there (our own). Conversely, a sphere map other than constant ∞ has finitely many poles by compactness (our own). Subtracting their rational principal parts leaves a holomorphic function on the compact sphere, which is constant (our own).

**Wikipedia:** [Riemann sphere](https://en.wikipedia.org/wiki/Riemann_sphere). It says: “For example, any rational function on the complex plane can be extended to a holomorphic function on the Riemann sphere, with the poles of the rational function mapping to infinity.”

**Sources:** none listed.

### The positive Jacobian test makes every Riemann surface orientable

**Remember:** A smooth surface is orientable if an atlas has positive-Jacobian transitions, while a Riemann surface has holomorphic bijection transitions.

*True by definition.* MSC 30F99 (Riemann surfaces). arXiv math.CV, math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A smooth surface is orientable when it has an atlas whose coordinate changes all have positive Jacobian determinant. A Riemann surface has an atlas whose coordinate changes are holomorphic bijections, so their real derivatives are multiplications by nonzero complex numbers.

**Problem.** Every Riemann surface is orientable.

**How the definition helps.** The complex atlas is already an oriented atlas. Multiplication by α, the nonzero complex derivative of a coordinate change, has real determinant \|α\|² &gt; 0.

**Wikipedia:** [Riemann surface](https://en.wikipedia.org/wiki/Riemann_surface). It says: “However, the real determinant of multiplication by a complex number α equals \|α\|², so the Jacobian of h has positive determinant. Consequently, the complex atlas is an oriented atlas.”

**Sources:** none listed.

### Germs as a space make monodromy follow from path lifting

**Remember:** A germ at z is an analytic function modulo agreement near z, and continuation along a path lifts the path into the space of germs.

*True by definition. Confidence: medium.* MSC 30B40 (Analytic continuation of functions of one complex variable), 30F99. arXiv math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A germ at z is an analytic function near z, with two counted equal if they agree on some neighborhood of z. In the space of all germs, the germs of one analytic function on a disk form an open set that maps bijectively onto the disk. Continuing a germ along a path means lifting the path to this space (our own).

**Problem.** Let G be a simply connected open region in the plane. If a germ at a point of G continues along every path in G from that point, it extends to one holomorphic function on G.

**How the definition helps.** Continuation along a path is its lift, and lifts of nearby paths with fixed endpoints end at the same germ (our own). So the endpoint germ is constant along homotopies, and simple connectivity makes it path independent (our own). These germs agree locally, so they define one holomorphic function on G (our own).

**Wikipedia:** [Analytic continuation](https://en.wikipedia.org/wiki/Analytic_continuation), [Monodromy theorem](https://en.wikipedia.org/wiki/Monodromy_theorem). It says: “In the above language this means that if G is a simply connected domain, and S is a sheaf whose set of base points contains G, then there exists an analytic function f on G whose germs belong to S.”

**Paper or page:** [Uniqueness of Analytic Continuation](https://proofwiki.org/wiki/Uniqueness_of_Analytic_Continuation). It says: “Let F₁ and F₂ be analytic continuations of f to V. Then F₁ = F₂.”

**Sources:** none listed.

### Band limits diagonalize mean squares

**Remember:** A weight w on ℝ is band-limited to T/N if w is smooth, rapidly decreasing, and its Fourier transform ŵ(ξ) vanishes for \|ξ\| ≥ T/N.

*Rules out counterexamples. Confidence: medium.* MSC 30B50 (Dirichlet series, exponential series and other series in one complex variable), 42A38. arXiv math.NT, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Fix T &gt; 0 and N ≥ 1. A weight w on ℝ is band-limited to T/N if it is smooth and rapidly decreasing and its Fourier transform ŵ(ξ) vanishes for \|ξ\| ≥ T/N. Here ŵ(ξ) is the integral of w(u) exp(−iuξ) over ℝ.

**Problem.** Let w be band-limited to T/N, and let P(t) = ∑ over n ≤ N of a(n) exp(−it log n). Then the integral of w(t/T)\|P(t)\|² over ℝ equals Tŵ(0)∑ \|a(n)\|².

**How the definition helps.** Distinct frequencies log m, log n with m, n ≤ N differ by at least 1/N, so a weight band-limited to T/N sees only equal frequencies (our own). Precisely, \|P\|² has cross terms a(m) times the conjugate of a(n) times Tŵ(T log(m/n)), which vanish since T\|log(m/n)\| ≥ T/N (our own). The diagonal terms give Tŵ(0)∑\|a(n)\|² (our own). The cited estimate has no cutoff and bounds the cross terms by Fourier decay instead.

**Paper or page:** [Extreme values of Dirichlet polynomials with multiplicative coefficients](https://arxiv.org/abs/2303.06739). It says: “M<sub>1</sub>(R, T) = T{\\hat\\Phi }(0) (1 + O(T<sup>-1</sup>) ) \\sum <sub>n\\leqslant X</sub> \|r<sub>f</sub>(n)\|<sup>2</sup>.”

**Sources:**

- [Max Wenqiang Xu, Daodao Yang, Extreme values of Dirichlet polynomials with multiplicative coefficients](https://arxiv.org/abs/2303.06739)

### Prime phases recover time moments

**Remember:** A random multiplicative function gives each prime p ≤ N an independent uniform unit-circle phase U(p) and multiplies over prime factors.

*Makes the theorem clean to state or prove.* MSC 30B50 (Dirichlet series, exponential series and other series in one complex variable), 11K06. arXiv math.NT, math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Model the phases exp(−it log n) by a random multiplicative function. Give each prime p ≤ N an independent uniform point U(p) on the unit circle. Multiply over prime factors, so U(1) = 1 and U(mn) = U(m)U(n) when mn ≤ N.

**Problem.** Put P(t) = ∑ a(n) exp(−it log n) and X = ∑ a(n)U(n), summing over 1 ≤ n ≤ N. For each real q &gt; 0, the average of the qth power of \|P(t)\| over \[0, T\] tends to the expected qth power of \|X\| as T grows.

**How the definition helps.** The phases exp(−it log p) for primes p ≤ N become equidistributed on the product of circles (our own). Unique factorization makes the numbers log p linearly independent over ℚ, which gives this (our own). Weyl’s criterion then gives the limit for the continuous function of the phases that equals \|X\| to the qth power (our own).

**Wikipedia:** [Equidistribution theorem](https://en.wikipedia.org/wiki/Equidistribution_theorem). It says: “equidistribution is equivalent to having a non-trivial estimate for the exponential sums formed with the sequence as exponents.”

**Sources:** none listed.

### Product coefficients simplify even moments

**Remember:** For P(t) = ∑<sub>1≤n≤N</sub> a(n) exp(−it log n), the product coefficient b(m) of Pᵏ sums a(n₁)⋯a(nₖ) over ordered k-tuples in \[1, N\] with product m.

*Makes the theorem clean to state or prove.* MSC 30B50 (Dirichlet series, exponential series and other series in one complex variable). arXiv math.NT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let P(t) = ∑ a(n) exp(−it log n) over 1 ≤ n ≤ N. The product coefficient b(m) of Pᵏ is the sum of a(n₁)⋯a(nₖ) over ordered k-tuples in \[1, N\] with product m. Thus P(t)ᵏ = ∑ b(m) exp(−it log m) over 1 ≤ m ≤ Nᵏ.

**Problem.** On any interval of length T, the integral of \|P(t)\|²ᵏ equals (T + O(Nᵏ))∑ \|b(m)\|². The implied constant is absolute.

**How the definition helps.** Since \|P\|²ᵏ = \|Pᵏ\|², the even moment is a mean square with one coefficient b(m) for each m ≤ Nᵏ (our own). The Montgomery–Vaughan mean value theorem gives (T + O(Nᵏ))∑\|b(m)\|² for such a sum. For prime indices each product has at most k! orders, which gives the cited bound.

**Paper or page:** [Conditional mean values of long Dirichlet polynomials](https://arxiv.org/abs/2201.02108). It says: “\\int \_T<sup>2T</sup>\\bigg\|\\sum <sub>p\\leqslant x</sub>\\frac{a(p)}{p<sup>1/2+it</sup>}\\bigg\|<sup>2k</sup>dt\\ll Tk!\\bigg(\\sum <sub>p\\leqslant x</sub>\\frac{\|a(p)\|<sup>2}{p}\\bigg</sup>)<sup>k</sup>.”

**Sources:**

- [H. L. Montgomery and R. C. Vaughan, Hilbert’s inequality, J. London Math. Soc. 8 (1974), 73–82](https://doi.org/10.1112/jlms/s2-8.1.73)

### Summatory weights expose mean squares

**Remember:** The summatory function S(x) of a finite Dirichlet polynomial A(s) = ∑ a(n) exp(−s log n) is the sum of its coefficients a(n) over n ≤ x.

*Makes the theorem clean to state or prove.* MSC 30B50 (Dirichlet series, exponential series and other series in one complex variable), 44A15. arXiv math.NT, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The summatory function of a finite Dirichlet polynomial A(s) = ∑ a(n) exp(−s log n) is S(x), the sum of a(n) over n ≤ x.

**Problem.** For every σ &gt; 0, the integral of \|S(x)\|² x<sup>(−1−2σ)</sup> over x &gt; 0 equals 1/(2π) times the integral of \|A(σ+it)/(σ+it)\|² over real t.

**How the definition helps.** On the log scale the summatory function has Fourier transform A(σ+it)/(σ+it), so Plancherel’s theorem gives the identity (our own). Precisely, put F(u) = exp(−σu)S(exp u), so that x = exp u turns the left side into the integral of \|F(u)\|² (our own). Each a(n) contributes the integral of exp(−(σ+it)u) from log n to ∞ to the transform of F (our own). Plancherel’s theorem equates the square integrals of F and its transform, which brings the factor 1/(2π).

**nLab:** [Mellin transform](https://ncatlab.org/nlab/show/Mellin+transform). It says: “its Mellin transform is the function given by the integral expression”

**Paper or page:** [Helson's conjecture for smooth numbers](https://arxiv.org/abs/2511.03430). It says: “\\int \_0<sup>\\infty</sup> \\frac{\|\\sum <sub>1\\leqslant n \\leqslant x</sub> a<sub>n</sub>\|<sup>2}{x</sup><sup>1 + 2 \\sigma </sup>} \\,  dx \\,  = \\frac{1}{2\\pi } \\int <sub>-\\infty </sub><sup>\\infty </sup> \\biggl\| \\frac{A(\\sigma + i t)}{\\sigma + it} \\biggr\|<sup>2</sup> \\,  dt \\,  .”

**Sources:**

- [Seth Hardy, Max Wenqiang Xu, Helson's conjecture for smooth numbers](https://arxiv.org/abs/2511.03430)

### Disk automorphisms preserve Blaschke degree

**Remember:** A finite Blaschke product is eⁱᶿ times finitely many disk automorphisms; proper maps give compact preimages of compact sets and degree counting preimages with multiplicity.

*True by definition.* MSC 30C10 (Polynomials and rational functions of one complex variable). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A finite Blaschke product is a constant of modulus one times a product of finitely many disk automorphisms. A holomorphic disk self-map is proper when inverse images of compact sets are compact. The degree of a proper map is the number of preimages of any point, with multiplicity (our own).

**Problem.** Composing a nonconstant finite Blaschke product with a disk automorphism, on either side, gives a finite Blaschke product of the same degree.

**How the definition helps.** Composing with a disk automorphism, a homeomorphism, keeps a map proper and keeps the number of preimages of each point (our own). The proper holomorphic disk self-maps are exactly the nonconstant finite Blaschke products, so the composition is one, of the same degree (our own). This characterization is proved by dividing out the zeros and applying the maximum principle to the quotient and its reciprocal (our own).

**Paper or page:** [Multipoint Julia theorems](https://arxiv.org/abs/2101.03559v1). It says: “In particular, if γ ∈ Aut(𝔻) then B ∘ γ and γ ∘ B are still Blaschke products of the same degree d.”

**Sources:** none listed.

### Blaschke sums exclude impossible zeros

**Remember:** A sequence (zₙ) in the unit disk satisfies the Blaschke condition when its total distance ∑(1 − \|zₙ\|) to the boundary circle is finite.

*Rules out counterexamples.* MSC 30C15 (Zeros of polynomials, rational functions, and other analytic functions of one complex variable (e.g., zeros of functions with bounded Dirichlet integral)). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A sequence (zₙ) in the unit disk satisfies the Blaschke condition when its points approach the circle fast (our own). Precisely, their total distance to it, ∑(1 − \|zₙ\|), is finite.

**Problem.** Count the points of a disk sequence with repetition. It is the complete zero list of a nonzero bounded holomorphic disk function exactly when it satisfies the Blaschke condition.

**How the definition helps.** Jensen’s formula bounds this sum for the zeros of a bounded function, and the condition makes the Blaschke product with those zeros converge (our own). The points 1 − 1/n have no limit inside the disk, yet no nonzero bounded function vanishes at all of them (our own).

**Paper or page:** [Translation-based completeness on compact intervals](https://arxiv.org/abs/2409.17563v1). It says: “Let F ∈ 𝒪(𝔻) ∖ {0} be bounded with zeros Z = {zₙ}ₙ∈ℕ. Then the Blaschke condition is satisfied: ∑ₙ∈ℕ 1 − \|zₙ\| &lt; ∞.”

**Sources:** none listed.

### Cross-ratio distortion gives the Schwarzian derivative its chain rule

**Remember:** The Schwarzian Sf(z) of locally injective holomorphic f is 6 lim (Rf/R − 1)/((z₁ − z₂)(z₃ − z₄)) as four points approach z, comparing image and input cross-ratios Rf and R.

*True by definition. Confidence: medium.* MSC 30C45 (Special classes of univalent and multivalent functions of one complex variable (starlike, convex, bounded rotation, etc.)), 51B10. arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Schwarzian of a locally injective holomorphic f measures how f distorts the cross-ratio of four nearby points. Let R = (z₃−z₁)(z₄−z₂)/((z₃−z₂)(z₄−z₁)) for distinct points, and let Rf be the same ratio of their images. Then Sf(z) is six times the limit of (Rf/R − 1)/((z₁−z₂)(z₃−z₄)) as all four points tend to z.

**Problem.** Where the holomorphic functions and the composite are defined and their derivatives are nonzero, S(f∘g) = ((Sf)∘g)·(g′)² + Sg. In particular, Möbius maps have zero Schwarzian wherever finite.

**How the definition helps.** The distortion ratio of f∘g is that of f at the image points times that of g, so first-order corrections add (our own). The term for f is divided by differences of image points, which brings the factor g′(z)² (our own). Möbius maps preserve cross-ratios, so their Schwarzian is zero (our own).

**Wikipedia:** [Schwarzian derivative](https://en.wikipedia.org/wiki/Schwarzian_derivative). It says: “This immediately yields the chain rule S(f∘g) = ((Sf)∘g)·(g′)² + Sg.”

**Sources:** none listed.

### Loewner transition maps compose

**Remember:** A Loewner chain is a family of injective holomorphic disk maps fₜ with growing images, giving transition maps φ<sub>s,t</sub> = fₜ⁻¹ ∘ fₛ.

*True by definition.* MSC 30C55 (General theory of univalent and multivalent functions of one complex variable). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Loewner chain is a family of injective holomorphic maps fₜ from the disk whose images grow with t. The transition from time s to t is φₛ,ₜ = fₜ⁻¹ ∘ fₛ, defined because the image of fₛ lies inside that of fₜ.

**Problem.** Fix three times s ≤ t ≤ r in a Loewner chain. Going from s to t and then to r gives the transition from s to r.

**How the definition helps.** φₜ,ᵣ ∘ φₛ,ₜ = fᵣ⁻¹ ∘ fₜ ∘ fₜ⁻¹ ∘ fₛ, and the middle pair cancels (our own). Image inclusion keeps every point in the domain of each inverse (our own). Deriving the same law from the Loewner equation needs uniqueness of its solutions (our own).

**Wikipedia:** [Loewner differential equation](https://en.wikipedia.org/wiki/Loewner_differential_equation). It says: “By uniqueness the mappings φₛ,ₜ have the following semigroup property”

**Sources:** none listed.

### Normalizing univalent functions makes the Bieberbach coefficient bound statable

**Remember:** A schlicht function is a one-to-one holomorphic map of the unit disc with f(0) = 0 and f′(0) = 1.

*Makes the theorem clean to state or prove.* MSC 30C55 (General theory of univalent and multivalent functions of one complex variable), 30C50. arXiv math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A schlicht function is a one-to-one holomorphic map of the unit disc with f(0) = 0 and f′(0) = 1. Its Taylor series is then z + a₂z² + a₃z³ + ⋯. Every one-to-one holomorphic g becomes schlicht as (g − g(0))/g′(0).

**Problem.** De Branges's theorem, once the Bieberbach conjecture, says that every schlicht function has \|aₙ\| ≤ n for all n ≥ 2. The Koebe function z/(1 − z)², with aₙ = n, shows that the bound is sharp.

**How the definition helps.** Without the normalization, scaling f by a constant would make the coefficients arbitrarily large, so no bound could hold (our own). With it, de Branges’s theorem gives \|aₙ\| ≤ n, and expanding the Koebe function gives aₙ = n (our own).

**Wikipedia:** [De Branges's theorem](https://en.wikipedia.org/wiki/De_Branges%27s_theorem), [Hurwitz's theorem (complex analysis)](https://en.wikipedia.org/wiki/Hurwitz%27s_theorem_%28complex_analysis%29). It says: “The statement concerns the Taylor coefficients aₙ of a univalent function, i.e., a one-to-one holomorphic function that maps the unit disk into the complex plane, normalized as is always possible so that a₀=0 and a₁=1.”

**Sources:**

- [L. de Branges, A proof of the Bieberbach conjecture, Acta Mathematica 154 (1985)](https://doi.org/10.1007/BF02392821)

### A Beltrami coefficient factors every planar quasiregular map into a holomorphic map after a quasiconformal one

**Remember:** A quasiregular map is non-constant continuous with locally square-integrable weak derivatives, \|f<sub>z</sub>̄\| ≤ k\|f<sub>z</sub>\| almost everywhere for k &lt; 1, and Beltrami coefficient μ = f<sub>z</sub>̄/f<sub>z</sub>.

*True by definition. Confidence: medium.* MSC 30C62 (Quasiconformal mappings in the complex plane), 30C65. arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A quasiregular map on a plane domain is a non-constant continuous map f with locally square-integrable weak derivatives and \|f<sub>z</sub>̄\| ≤ k\|f<sub>z</sub>\| almost everywhere, for some k &lt; 1, where f<sub>z</sub> = (f<sub>x</sub> − i f<sub>y</sub>)/2 and f<sub>z</sub>̄ = (f<sub>x</sub> + i f<sub>y</sub>)/2; it need not be injective. Its Beltrami coefficient is μ = f<sub>z</sub>̄/f<sub>z</sub>, set to 0 where f<sub>z</sub> = 0. The injective quasiregular maps are the quasiconformal maps.

**Problem.** Every quasiregular map f on a plane domain is g ∘ h with h a quasiconformal homeomorphism and g holomorphic (Stoilow factorization). So quasiregular maps in the plane are open and discrete, like holomorphic functions: they send open sets to open sets, and the preimage of each point consists of isolated points.

**How the definition helps.** By the measurable Riemann mapping theorem there is a quasiconformal homeomorphism h with the same Beltrami coefficient μ as f, and then g = f ∘ h⁻¹ has Beltrami coefficient 0, so it is holomorphic by Weyl's lemma (our own). The map f = g ∘ h is open and discrete because g is. The work went into the measurable Riemann mapping theorem and into the chain rule for these weakly differentiable maps (our own); in higher dimensions there is no such factorization, and openness and discreteness is a hard theorem of Reshetnyak.

**Wikipedia:** [Quasiregular map](https://en.wikipedia.org/wiki/Quasiregular_map). It says: “The fundamental theorem about quasiregular maps was proved by Reshetnyak: Quasiregular maps are open and discrete. … every continuous open and discrete map of a plane domain to the plane can be pre-composed with a homeomorphism, so that the result is an analytic function. This is a theorem of Simion Stoilov.”

**Sources:**

- [Kari Astala, Tadeusz Iwaniec, Gaven Martin, Elliptic Partial Differential Equations and Quasiconformal Mappings in the Plane, Princeton University Press (2009)](https://doi.org/10.1515/9781400830114)
- [O. Lehto, K. I. Virtanen, Quasiconformal Mappings in the Plane, second edition, Springer (1973)](https://doi.org/10.1007/978-3-642-65513-5)

### Curve modulus multiplies distortion bounds

**Remember:** A plane homeomorphism f is K-quasiconformal for K ≥ 1 if mod Γ/K ≤ mod f(Γ) ≤ K mod Γ, where mod Γ = inf ∫ρ² dA over Borel ρ ≥ 0 giving locally rectifiable curves ρ-length ≥ 1.

*True by definition.* MSC 30C62 (Quasiconformal mappings in the complex plane). arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The modulus mod Γ of a curve family Γ is the infimum of ∫ρ² dA over admissible densities. A Borel density ρ ≥ 0 is admissible if every locally rectifiable curve of Γ has ρ-length at least one. A plane homeomorphism f is K-quasiconformal, with K ≥ 1, if mod Γ/K ≤ mod f(Γ) ≤ K mod Γ for every curve family Γ.

**Problem.** The composition of a K-quasiconformal map and an L-quasiconformal map is KL-quasiconformal. The inverse of a K-quasiconformal map is K-quasiconformal.

**How the definition helps.** Applying the two-sided bound for one map and then the other gives the factor KL (our own). For the inverse, apply the bound for f to the family f⁻¹(Γ) and rearrange (our own). The hard work is showing that this definition matches the analytic one (our own).

**Wikipedia:** [Quasiconformal mapping](https://en.wikipedia.org/wiki/Quasiconformal_mapping). It says: “The inverse of a K-quasiconformal homeomorphism is K-quasiconformal.”

**Sources:**

- [Lars V. Ahlfors, Lectures on Quasiconformal Mappings, second edition (2006)](https://doi.org/10.1090/ulect/038)

### Matching Beltrami coefficients cancel distortion

**Remember:** A quasiconformal map is an orientation-preserving homeomorphism with locally square-integrable weak derivatives, \|f<sub>z</sub>̄\| ≤ k\|f<sub>z</sub>\| a.e. for k &lt; 1, and Beltrami coefficient μ = f<sub>z</sub>̄/f<sub>z</sub>.

*True by definition. Confidence: medium.* MSC 30C62 (Quasiconformal mappings in the complex plane). arXiv math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A quasiconformal map f is an orientation-preserving homeomorphism between plane domains with locally square-integrable weak derivatives. It satisfies \|f<sub>z</sub>̄\| ≤ k\|f<sub>z</sub>\| almost everywhere for some k &lt; 1, where f<sub>z</sub> = (∂f/∂x − i ∂f/∂y)/2 and f<sub>z</sub>̄ = (∂f/∂x + i ∂f/∂y)/2. Its Beltrami coefficient is μ = f<sub>z</sub>̄/f<sub>z</sub>, set to zero where f<sub>z</sub> = 0.

**Problem.** Suppose two quasiconformal maps f and g on the same plane domain have equal Beltrami coefficients almost everywhere. Then g ∘ f⁻¹ is holomorphic, so g is f followed by a holomorphic change of coordinates.

**How the definition helps.** The derivative of f is f<sub>z</sub>(dz + μ dz̄), so the Beltrami coefficient fixes it up to a complex scalar factor (our own). Equal coefficients therefore make the derivative of g ∘ f⁻¹ complex linear almost everywhere, by the chain rule for quasiconformal maps (our own). Its weak Cauchy–Riemann equations then make g ∘ f⁻¹ holomorphic, by Weyl’s lemma (our own).

**nLab:** [quasiconformal map](https://ncatlab.org/nlab/show/quasiconformal+map). It says: “is called the complex dilatation μf of f, a measure for the function's failure to be a conformal map or holomorphic map.”

**Sources:**

- [Lars V. Ahlfors, Lectures on Quasiconformal Mappings, second edition (2006)](https://doi.org/10.1090/ulect/038)

### Measurable Beltrami coefficients and Sobolev maps give the measurable Riemann mapping theorem

**Remember:** A quasiconformal map is an orientation-preserving homeomorphism with locally square-integrable weak derivatives solving f<sub>z</sub>̄ = μf<sub>z</sub> a.e. for measurable \|μ\| ≤ k &lt; 1.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 30C62 (Quasiconformal mappings in the complex plane). arXiv math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A quasiconformal map here is an orientation-preserving homeomorphism f with locally square-integrable weak first derivatives that solves the Beltrami equation f<sub>z</sub>̄ = μf<sub>z</sub> almost everywhere. Here f<sub>z</sub> = (∂f/∂x − i ∂f/∂y)/2 and f<sub>z</sub>̄ = (∂f/∂x + i ∂f/∂y)/2. Because the derivatives are weak, μ need only be measurable with \|μ\| ≤ k almost everywhere, for some k &lt; 1.

**Problem.** Let D ≠ ℂ be a simply connected plane domain and μ a measurable function on D with ‖μ‖∞ &lt; 1. Then some quasiconformal homeomorphism of D onto the unit disc solves the Beltrami equation for μ.

**How the definition helps.** Weak derivatives give f<sub>z</sub>̄ = μf<sub>z</sub> a meaning for every measurable μ with ‖μ‖∞ &lt; 1, so the theorem can be stated for all of them (our own). The deep step solves the equation on the whole plane, with μ set to zero outside D (our own). The Riemann mapping theorem then carries the image of D onto the disc, and for μ = 0 the theorem is the Riemann mapping theorem (our own).

**Wikipedia:** [Quasiconformal mapping](https://en.wikipedia.org/wiki/Quasiconformal_mapping). It says: “suppose that μ : D → ℂ is Lebesgue measurable and satisfies ‖μ‖∞&lt;1. Then there is a quasiconformal homeomorphism f from D to the unit disk which is in the Sobolev space W1,2(D)”

**Sources:**

- [C. B. Morrey, On the solutions of quasi-linear elliptic partial differential equations, Transactions of the American Mathematical Society 43 (1938)](https://doi.org/10.1090/s0002-9947-1938-1501936-8)
- [L. Ahlfors and L. Bers, Riemann's Mapping Theorem for Variable Metrics, Annals of Mathematics 72 (1960)](https://doi.org/10.2307/1970141)

### Quadrilateral moduli make boundary maps of quasiconformal maps quasisymmetric

**Remember:** An increasing ℝ-homeomorphism h is quasisymmetric if 1/M ≤ (h(x+t)−h(x))/(h(x)−h(x−t)) ≤ M for all t &gt; 0, and K-quasiconformal maps keep quadrilateral modulus ratios in \[1/K, K\].

*True by definition.* MSC 30C62 (Quasiconformal mappings in the complex plane), 30F60. arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A homeomorphism of the upper half-plane is K-quasiconformal if it changes the modulus of every quadrilateral by a factor between 1/K and K. Here a quadrilateral is a Jordan domain with four marked boundary points, and its modulus is the side ratio of the rectangle onto which it maps conformally. An increasing homeomorphism h of the real line is quasisymmetric if there is M ≥ 1 with 1/M ≤ (h(x + t) − h(x))/(h(x) − h(x − t)) ≤ M for all x and all t &gt; 0.

**Problem.** An increasing homeomorphism of the real line is the boundary map of a quasiconformal self-map of the upper half-plane that fixes ∞ exactly when it is quasisymmetric (Beurling and Ahlfors). In the disc model, the circle homeomorphisms induced by quasiconformal self-maps of the disc are exactly the quasisymmetric ones.

**How the definition helps.** The half-plane with marked points x − t, x, x + t and ∞ is a quadrilateral of modulus 1 by symmetry, and its image has marked points h(x − t), h(x), h(x + t) and ∞ and modulus between 1/K and K (our own). That modulus is an increasing function of the ratio in the definition of quasisymmetry, so the ratio is bounded in terms of K alone (our own). The work went into the converse, for which Beurling and Ahlfors write down an explicit quasiconformal extension of a quasisymmetric map, and into the fact that a quasiconformal self-map of the half-plane extends continuously to the boundary (our own).

**Wikipedia:** [Schwarzian derivative](https://en.wikipedia.org/wiki/Schwarzian_derivative), [Quasisymmetric map](https://en.wikipedia.org/wiki/Quasisymmetric_map). It says: “In fact the homeomorphisms of S¹ induced by quasiconformal self-maps of D are precisely the quasisymmetric homeomorphisms of S¹; these are exactly homeomorphisms which do not send four points with cross ratio 1/2 to points with cross ratio near 1 or 0.”

**Sources:**

- [A. Beurling, L. Ahlfors, The boundary correspondence under quasiconformal mappings, Acta Mathematica 96 (1956), 125–142](https://doi.org/10.1007/BF02392360)
- [Lars V. Ahlfors, Lectures on Quasiconformal Mappings, second edition, University Lecture Series 38, American Mathematical Society (2006)](https://doi.org/10.1090/ulect/038)

### Quasiconformal reflections extend conformal maps onto quasidiscs to the whole sphere

**Remember:** A quasicircle is a quasiconformal sphere-image of S¹ bounding a quasidisc; a quasiconformal reflection is a curve-fixing, side-swapping, orientation-reversing quasiconformal involution.

*True by definition.* MSC 30C62 (Quasiconformal mappings in the complex plane), 30C35. arXiv math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A quasicircle is the image of a circle under a quasiconformal homeomorphism of the Riemann sphere, that is, a homeomorphism that distorts small circles to ellipses of bounded axis ratio; a quasidisc is the inside of a quasicircle. A quasiconformal reflection in a Jordan curve is an orientation-reversing quasiconformal map of the sphere that is its own inverse, fixes each point of the curve and swaps the two sides.

**Problem.** Every conformal map f from the unit disc onto a quasidisc extends to a quasiconformal homeomorphism of the Riemann sphere. One extension is f(z) = R<sub>1</sub>(f(R<sub>0</sub>(z))) for \|z\| &gt; 1, where R<sub>0</sub>(z) = 1/z̄ and R<sub>1</sub> is a quasiconformal reflection in the boundary of the quasidisc.

**How the definition helps.** If the quasicircle is φ(unit circle) with φ quasiconformal, then R<sub>1</sub> = φ ∘ R<sub>0</sub> ∘ φ⁻¹ is a quasiconformal reflection, so reflections exist by the definition of a quasicircle. The formula R<sub>1</sub> ∘ f ∘ R<sub>0</sub> is then a composition of quasiconformal maps that agrees with f on the circle, because R<sub>0</sub> and R<sub>1</sub> fix their curves. The work went into the boundary behaviour of f and the fact that a homeomorphism that is quasiconformal off a circle is quasiconformal (our own), and into Ahlfors's converse that a Jordan curve with a quasiconformal reflection is a quasicircle.

**Wikipedia:** [Quasicircle](https://en.wikipedia.org/wiki/Quasicircle). It says: “Since the map R<sub>0</sub>(z) = 1/z̄ provides such a reflection for the unit circle, any quasicircle admits a quasiconformal reflection. Ahlfors (1963) proved that this property characterizes quasicircles.”

**Sources:**

- [Lars V. Ahlfors, Quasiconformal reflections, Acta Mathematica 109 (1963), 291–301](https://doi.org/10.1007/BF02391816)
- [Olli Lehto, Univalent Functions and Teichmüller Spaces, Graduate Texts in Mathematics 109, Springer (1987)](https://doi.org/10.1007/978-1-4613-8652-0)

### The Beltrami coefficient of a metric turns the search for isothermal coordinates into a linear equation

**Remember:** Writing a metric as λ\|dz + μ dz̄\|² with λ &gt; 0 and \|μ\| &lt; 1 gives its Beltrami coefficient μ, while isothermal coordinates write the metric as a positive multiple of du² + dv².

*True by definition.* MSC 30C62 (Quasiconformal mappings in the complex plane), 53B20. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Write a Riemannian metric on a plane domain as ds² = E dx² + 2F dx dy + G dy² = λ\|dz + μ dz̄\|² with λ &gt; 0. The complex function μ = (E − G + 2iF)/(E + G + 2√(EG − F²)) is the Beltrami coefficient of the metric, and \|μ\| &lt; 1. Isothermal coordinates are coordinates (u, v) in which the metric is a positive function times du² + dv².

**Problem.** An orientation-preserving diffeomorphism w = u + iv gives isothermal coordinates for a smooth metric exactly when it solves the Beltrami equation w<sub>z</sub>̄ = μw<sub>z</sub>, where w<sub>z</sub> = (w<sub>x</sub> − i w<sub>y</sub>)/2 and w<sub>z</sub>̄ = (w<sub>x</sub> + i w<sub>y</sub>)/2. This equation has local solutions that are diffeomorphisms, so every Riemannian metric on a surface has isothermal coordinates near each point, and every oriented Riemannian surface is a Riemann surface.

**How the definition helps.** The pull-back of \|dw\|² is \|w<sub>z</sub>\|²·\|dz + (w<sub>z</sub>̄/w<sub>z</sub>) dz̄\|², so it is a positive multiple of the given metric exactly when w<sub>z</sub>̄/w<sub>z</sub> = μ. The unknown scale factor drops out, and a quadratic condition on the four partial derivatives of u and v becomes one complex linear equation. The work went into solving that equation: Gauss did it for real-analytic metrics, and Lichtenstein, building on Korn, for smooth and Hölder continuous ones. Morrey, and later Ahlfors and Bers, solved it for a μ that is only measurable, where the solutions are no longer coordinate charts in the usual sense.

**Wikipedia:** [Beltrami equation](https://en.wikipedia.org/wiki/Beltrami_equation), [Isothermal coordinates](https://en.wikipedia.org/wiki/Isothermal_coordinates). It says: “Thus, the local coordinate system given by a diffeomorphism f is isothermal just when f solves the Beltrami equation for μ(z).”

**Sources:**

- [Shiing-shen Chern, An elementary proof of the existence of isothermal parameters on a surface, Proceedings of the American Mathematical Society 6 (1955), 771–782](https://doi.org/10.1090/S0002-9939-1955-0074856-1)
- [Lars Ahlfors, Lipman Bers, Riemann's mapping theorem for variable metrics, Annals of Mathematics 72 (1960), 385–404](https://doi.org/10.2307/1970141)

### The composition formula turns the distortion of G ∘ F⁻¹ into a hyperbolic distance between Beltrami coefficients

**Remember:** Orientation-preserving diffeomorphism F has Beltrami coefficient μ<sub>F</sub> = F<sub>z</sub>̄/F<sub>z</sub> and dilatation K<sub>F</sub> = (1+\|μ<sub>F</sub>\|)/(1−\|μ<sub>F</sub>\|); on the disc, d(a,b) = log((1+r)/(1−r)) for r = \|a−b\|/\|1−āb\|.

*True by definition.* MSC 30C62 (Quasiconformal mappings in the complex plane), 30F60, 30F45. arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Beltrami coefficient of an orientation-preserving diffeomorphism F between plane domains is μ<sub>F</sub> = F<sub>z</sub>̄/F<sub>z</sub>, where F<sub>z</sub> = (F<sub>x</sub> − i F<sub>y</sub>)/2 and F<sub>z</sub>̄ = (F<sub>x</sub> + i F<sub>y</sub>)/2; it is a function with values in the open unit disc. The dilatation of F at a point is K<sub>F</sub> = (1 + \|μ<sub>F</sub>\|)/(1 − \|μ<sub>F</sub>\|), the axis ratio of the ellipse that the derivative of F makes from a circle. The unit disc carries the hyperbolic distance d(a, b) = log((1 + r)/(1 − r)), where r = \|a − b\|/\|1 − āb\|.

**Problem.** For two such diffeomorphisms F and G of the same domain, log K of the map G ∘ F⁻¹ at the point F(z) equals the hyperbolic distance between μ<sub>F</sub>(z) and μ<sub>G</sub>(z). So the dilatation of G ∘ F⁻¹ is at most K<sub>F</sub>·K<sub>G</sub>, with equality at a point exactly when μ<sub>F</sub> and μ<sub>G</sub> there point in opposite directions or one of them is 0.

**How the definition helps.** The chain rule gives μ of G ∘ F⁻¹ at F(z) as (F<sub>z</sub>/F̄<sub>z</sub>)·(μ<sub>G</sub> − μ<sub>F</sub>)/(1 − μ̄<sub>F</sub>μ<sub>G</sub>) at z, where F̄<sub>z</sub> and μ̄<sub>F</sub> are the complex conjugates of F<sub>z</sub> and μ<sub>F</sub>, so the first factor has absolute value 1. The second factor is the image of μ<sub>G</sub>(z) under the disc automorphism that moves μ<sub>F</sub>(z) to 0, so its absolute value r gives log((1 + r)/(1 − r)) = d(μ<sub>F</sub>(z), μ<sub>G</sub>(z)) (our own). The bound K<sub>F</sub>·K<sub>G</sub> and its equality case are the triangle inequality through the point 0 (our own); the work is in the chain rule, and for maps with only weak derivatives in the proof that it holds almost everywhere (our own).

**Wikipedia:** [Douady–Earle extension](https://en.wikipedia.org/wiki/Douady%E2%80%93Earle_extension), [Beltrami equation](https://en.wikipedia.org/wiki/Beltrami_equation). It says: “If F and G are diffeomorphisms of the disk, then μ<sub>G∘F⁻¹</sub>∘F = (F<sub>z</sub>/F̄<sub>z</sub>)·(μ<sub>G</sub> − μ<sub>F</sub>)/(1 − μ̄<sub>F</sub>μ<sub>G</sub>).”

**Sources:**

- [Lars V. Ahlfors, Lectures on Quasiconformal Mappings, second edition, University Lecture Series 38, American Mathematical Society (2006)](https://doi.org/10.1090/ulect/038)

### The extremal length definition of distortion gives Grötzsch's rectangle bound at once

**Remember:** A curve family Γ has extremal length sup L(ρ)²/A(ρ) for A(ρ) = ∫ρ² dA ∈ (0, ∞), and homeomorphism f is K-quasiconformal when every Γ has extremal length ≤ K times that of f(Γ).

*True by definition.* MSC 30C62 (Quasiconformal mappings in the complex plane), 30C75. arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The extremal length of a family Γ of curves in a plane domain is the supremum of L(ρ)²/A(ρ) over weights ρ ≥ 0 of finite positive area, where L(ρ) is the least ρ-length of a curve of Γ and A(ρ) = ∫ρ² dA is the ρ-area. A homeomorphism f between plane domains is K-quasiconformal if the extremal length of every curve family Γ is at most K times the extremal length of its image family f(Γ). The analytic definition instead asks that the derivative of f send small circles to ellipses with axis ratio at most K.

**Problem.** Let f be a K-quasiconformal map from an a × b rectangle onto an a′ × b′ rectangle that extends to a homeomorphism of the closed rectangles and sends each side to the matching side. Then (a/b)/K ≤ a′/b′ ≤ K(a/b), so no such map has a smaller dilatation than the affine stretch between the two rectangles (Grötzsch).

**How the definition helps.** The curves that join the two vertical sides have extremal length a/b, and f carries them to the curves that join the vertical sides of the image, so the definition gives a/b ≤ K·a′/b′ at once (our own). The curves that join the horizontal sides give the other bound in the same way (our own). The work went into the computation that the rectangle has extremal length a/b, which is Grötzsch's length–area argument, and into the theorem that this definition agrees with the analytic one, under which the affine stretch has K equal to the quotient of the two shapes (our own).

**Wikipedia:** [Quasiconformal mapping](https://en.wikipedia.org/wiki/Quasiconformal_mapping), [Extremal length](https://en.wikipedia.org/wiki/Extremal_length). It says: “A definition based on the notion of extremal length is as follows. If there is a finite K such that for every collection Γ of curves in D the extremal length of Γ is at most K times the extremal length of {f o γ : γ ∈ Γ}. Then f is K-quasiconformal.”

**Sources:**

- [Lars V. Ahlfors, Lectures on Quasiconformal Mappings, second edition, University Lecture Series 38, American Mathematical Society (2006)](https://doi.org/10.1090/ulect/038)
- [O. Lehto, K. I. Virtanen, Quasiconformal Mappings in the Plane, second edition, Springer (1973)](https://doi.org/10.1007/978-3-642-65513-5)

### The quadrilateral definition makes limits of K-quasiconformal maps K-quasiconformal

**Remember:** A quadrilateral Q is a 4-marked-point Jordan domain of conformal rectangle ratio M(Q); orientation-preserving f is K-quasiconformal if M(f(Q)) ≤ K·M(Q) for Q̅ in the domain.

*True by definition. Confidence: medium.* MSC 30C62 (Quasiconformal mappings in the complex plane). arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A quadrilateral Q is a Jordan domain with four marked boundary points, and its modulus M(Q) is the side ratio of the rectangle onto which Q maps conformally with the marked points sent to the corners. An orientation-preserving homeomorphism f between plane domains is K-quasiconformal if M(f(Q)) ≤ K·M(Q) for every quadrilateral Q whose closure lies in the domain. The analytic definition instead asks for weak derivatives with \|f<sub>z</sub>̄\| ≤ k\|f<sub>z</sub>\| almost everywhere, where f<sub>z</sub> = (f<sub>x</sub> − i f<sub>y</sub>)/2, f<sub>z</sub>̄ = (f<sub>x</sub> + i f<sub>y</sub>)/2 and k = (K − 1)/(K + 1).

**Problem.** If K-quasiconformal maps converge locally uniformly to a homeomorphism, then the limit is K-quasiconformal. As a result, the K-quasiconformal maps of the plane onto itself that fix 0 and 1 form a compact family.

**How the definition helps.** Under locally uniform convergence the quadrilaterals f<sub>n</sub>(Q) converge to f(Q), and the modulus depends continuously on the quadrilateral, so the inequality M(f<sub>n</sub>(Q)) ≤ K·M(Q) passes to the limit (our own). The analytic definition gives no such argument, because the derivatives of the maps f<sub>n</sub> need not converge (our own). The work went into the continuity of the modulus, into the equicontinuity of normalized K-quasiconformal maps and the injectivity of their limits, and into the theorem that the two definitions agree (our own).

**Wikipedia:** [Quasiconformal mapping](https://en.wikipedia.org/wiki/Quasiconformal_mapping). It says: “The space of K-quasiconformal mappings from the complex plane to itself mapping three distinct points to three given points is compact.”

**Sources:**

- [O. Lehto, K. I. Virtanen, Quasiconformal Mappings in the Plane, second edition, Springer (1973)](https://doi.org/10.1007/978-3-642-65513-5)

### The three-point condition makes bi-Lipschitz images of circles quasicircles

**Remember:** A plane Jordan curve has bounded turning, making it a quasicircle, if some C lets any z₁, z₂ be joined by a curve arc where every z₃ satisfies \|z₁ − z₃\| + \|z₃ − z₂\| ≤ C\|z₁ − z₂\|.

*True by definition.* MSC 30C62 (Quasiconformal mappings in the complex plane). arXiv math.CV. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Jordan curve in the plane has bounded turning if there is a constant C such that any two points z<sub>1</sub>, z<sub>2</sub> of the curve are joined by an arc of the curve on which every point z<sub>3</sub> satisfies \|z<sub>1</sub> − z<sub>3</sub>\| + \|z<sub>3</sub> − z<sub>2</sub>\| ≤ C\|z<sub>1</sub> − z<sub>2</sub>\|. By a theorem of Ahlfors this can be taken as the definition of a quasicircle. The other definition, as the image of a circle under a quasiconformal homeomorphism of the plane (one that distorts small circles to ellipses of bounded axis ratio), asks for a map of the whole plane.

**Problem.** Let f be a bi-Lipschitz map from the unit circle into the plane, so that C<sub>1</sub>\|s − t\| ≤ \|f(s) − f(t)\| ≤ C<sub>2</sub>\|s − t\| for all s and t. Then the image of f is a quasicircle; for example every simple closed polygon is a quasicircle.

**How the definition helps.** For z<sub>3</sub> = f(u) with u on the shorter circular arc from s to t, \|f(s) − f(u)\| + \|f(u) − f(t)\| ≤ C<sub>2</sub>(\|s − u\| + \|u − t\|) ≤ (π/2)C<sub>2</sub>\|s − t\| ≤ (πC<sub>2</sub>/(2C<sub>1</sub>))\|f(s) − f(t)\| (our own). So bounded turning holds with C = πC<sub>2</sub>/(2C<sub>1</sub>), and no map of the plane has to be built. The work went into Ahlfors's theorem that bounded turning characterizes quasicircles; with the other definition one would have to extend f to a quasiconformal map of the plane.

**Wikipedia:** [Quasicircle](https://en.wikipedia.org/wiki/Quasicircle). It says: “These metric characterizations imply that an arc or closed curve is quasiconformal whenever it arises as the image of an interval or the circle under a bi-Lipschitz map f”

**Sources:**

- [Lars V. Ahlfors, Quasiconformal reflections, Acta Mathematica 109 (1963), 291–301](https://doi.org/10.1007/BF02391816)
- [O. Lehto, K. I. Virtanen, Quasiconformal Mappings in the Plane, second edition, Springer (1973)](https://doi.org/10.1007/978-3-642-65513-5)

### Curve modulus is subadditive

**Remember:** The modulus of a curve family is inf ∫ρ² dA over admissible Borel densities ρ ≥ 0 that give every locally rectifiable curve in the family ρ-length at least one.

*True by definition.* MSC 30C70 (Extremal problems for conformal and quasiconformal mappings, variational methods), 31A15. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Borel density ρ ≥ 0 is admissible for a curve family if every locally rectifiable curve in the family has ρ-length at least one. The modulus of the family is the infimum of ∫ρ² dA over its admissible densities.

**Problem.** The modulus of a countable union of curve families is at most the sum of their moduli.

**How the definition helps.** The supremum of admissible densities ρᵢ is admissible for the union, and its square is at most ∑ρᵢ² (our own). Choosing ρᵢ admissible for Γᵢ with ∫ρᵢ² dA ≤ mod Γᵢ + ε/2ⁱ and letting ε tend to zero gives the bound (our own).

**Paper or page:** [Divergent geodesics in the Universal Teichmüller space](https://arxiv.org/abs/2307.02775v1). It says: “Subadditivity: mod(⋃ᵢ₌₁…∞ Γᵢ) ≤ ∑ᵢ₌₁…∞ mod(Γᵢ).”

**Sources:**

- [Divergent geodesics in the Universal Teichmüller space](https://arxiv.org/abs/2307.02775v1)

### Excluding rotations makes iterates converge

**Remember:** An elliptic automorphism of the disk is a holomorphic bijection with an interior fixed point, conjugate to a rotation z ↦ eⁱᶿz including the identity.

*Rules out counterexamples.* MSC 30D05 (Functional equations in the complex plane, iteration and composition of analytic functions of one complex variable). arXiv math.CV, math.DS. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An elliptic automorphism of the disk is a holomorphic bijection with an interior fixed point. In a coordinate putting that point at zero it is a rotation z ↦ eⁱᶿz, the identity included.

**Problem.** If a holomorphic disk self-map is not an elliptic automorphism, its iterates converge locally uniformly to one point of the closed disk.

**How the definition helps.** Rotations are the maps whose orbits keep circling or stay at their different starting points, so no single limit exists (our own). With an interior fixed point and no rotation, Schwarz’s lemma makes the iterates converge to that point (our own). Without one, the Denjoy–Wolff theorem gives convergence to a boundary point (our own).

**Paper or page:** [On cubic Blaschke products](https://arxiv.org/abs/2511.13484v1). It says: “Then either f is conjugate to a rotation, or there exists w₀ ∈ 𝔻̄ such that fⁿ converges to the constant map w₀ locally uniformly on 𝔻.”

**Sources:** none listed.

### Rotations stop disk iterates converging

**Remember:** An elliptic disk automorphism is a holomorphic disk bijection with an interior fixed point, including the identity, conjugate to a rotation about zero.

*Rules out counterexamples.* MSC 30D05 (Functional equations in the complex plane, iteration and composition of analytic functions of one complex variable). arXiv math.CV. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An elliptic disk automorphism is a holomorphic bijection of the disk with an interior fixed point, the identity included. After a change of disk coordinates it is a rotation about zero.

**Problem.** Every holomorphic disk self-map other than an elliptic automorphism has iterates converging locally uniformly to a single point of the closed disk.

**How the definition helps.** Rotations are the only self-maps whose iterates do not settle: z ↦ −z alternates at every nonzero point, and the identity has no constant limit (our own). The Denjoy–Wolff theorem handles maps that are not automorphisms. The other automorphisms become translations or dilations in half-plane coordinates, whose iterates tend to one boundary point (our own).

**Wikipedia:** [Denjoy–Wolff theorem](https://en.wikipedia.org/wiki/Denjoy%E2%80%93Wolff_theorem). It says: “the iterates of f tend to z uniformly on compact subsets of D.”

**Sources:** none listed.

### Exponential type turns compact Fourier support into a growth bound

**Remember:** An entire function f has exponential type at most A when every ε &gt; 0 admits a constant C with \|f(ζ)\| ≤ C exp((A + ε)\|ζ\|) on ℂ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 30D15 (Special classes of entire functions of one complex variable and growth estimates), 42A38. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** An entire function f has exponential type at most A if, for every ε &gt; 0, some constant C gives \|f(ζ)\| ≤ C exp((A + ε)\|ζ\|) on ℂ.

**Problem.** Fix A ≥ 0 and call the integral of g(x) exp(ixζ) over ℝ the transform of g. The transforms of L² functions supported in \[−A, A\] are exactly the entire functions of exponential type at most A square-integrable on each horizontal line.

**How the definition helps.** For g in L² supported in \[−A, A\], the bound \|exp(ixζ)\| ≤ exp(A\|Im ζ\|) gives type at most A, and Plancherel gives square integrability on horizontal lines (our own). The converse is the Paley–Wiener theorem.

**Wikipedia:** [Paley–Wiener theorem](https://en.wikipedia.org/wiki/Paley%E2%80%93Wiener_theorem). It says: “Conversely, any entire function of exponential type A which is square-integrable over horizontal lines is the holomorphic Fourier transform of an L² function supported in \[−A,A\].”

**Sources:**

- [R. Paley and N. Wiener, Fourier Transforms in the Complex Domain, AMS Colloquium Publications 19 (1934)](https://doi.org/10.1090/coll/019)

### The order of an entire function makes Hadamard's factorization finite

**Remember:** The order of entire f is inf{c &gt; 0 : \|f(z)\| ≤ exp(\|z\|ᶜ) for large \|z\|}, and the elementary factors are E₀(z) = 1 − z and Eₚ(z) = (1 − z) exp(z + z²/2 + … + zᵖ/p).

*Makes the theorem clean to state or prove.* MSC 30D15 (Special classes of entire functions of one complex variable and growth estimates), 30D20. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The order of an entire function f is the infimum of the numbers c &gt; 0 with \|f(z)\| ≤ exp(\|z\|ᶜ) for all large \|z\|. The elementary factors are E₀(z) = 1 − z and Eₚ(z) = (1 − z) exp(z + z²/2 + … + zᵖ/p) for p ≥ 1.

**Problem.** Every nonzero entire function f of finite order ρ equals zᵐ exp(P(z)) ∏ Eₚ(z/aₖ), where the aₖ are the nonzero zeros of f with multiplicity. Here m ≥ 0, P is a polynomial of degree at most ρ, and one integer p with 0 ≤ p ≤ ρ serves for every factor.

**How the definition helps.** Finite order forces the exponent in Weierstrass’s product to be a polynomial and lets one degree p serve every zero. Jensen’s formula bounds the number of zeros in each disk, so the sum of \|aₖ\| to the power −(p + 1) converges (our own summary). A growth estimate on the quotient by the product then shows that its logarithm is a polynomial of degree at most ρ (our own summary).

**Wikipedia:** [Weierstrass factorization theorem](https://en.wikipedia.org/wiki/Weierstrass_factorization_theorem). It says: “A special case of the Weierstrass factorization theorem occurs for entire functions of finite order. In this case the pₙ can be taken independent of n and the function g(z) is a polynomial.”

**Sources:** none listed.

### Elementary factors give an entire function for every sequence of zeros

**Remember:** Weierstrass’s elementary factors are E₀(z) = 1 − z and Eₙ(z) = (1 − z) exp(z + z²/2 + … + zⁿ/n) for n ≥ 1, each vanishing only at z = 1.

*Makes the theorem clean to state or prove.* MSC 30D20 (Entire functions of one complex variable (general theory)), 30C15. arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Weierstrass’s elementary factors are E₀(z) = 1 − z and Eₙ(z) = (1 − z) exp(z + z²/2 + … + zⁿ/n) for n ≥ 1. Each vanishes only at z = 1.

**Problem.** For any sequence of nonzero complex numbers aₙ tending to infinity in modulus, some entire function has precisely those zeros with the listed multiplicities. Every nonzero entire function factors as zᵐ exp(g(z)) times an elementary-factor product over its nonzero zeros, with g entire.

**How the definition helps.** Each elementary factor satisfies \|1 − Eₙ(z)\| ≤ \|z\|ⁿ⁺¹ for \|z\| ≤ 1, so it stays near 1 when z is near 0. On each compact disk, eventually \|z/aₙ\| ≤ ½, so \|1 − Eₙ(z/aₙ)\| ≤ (½)ⁿ⁺¹ and the product converges with exactly the given zeros (our own). Dividing a given entire function by zᵐ and the product over its nonzero zeros leaves a zero-free entire function, which is exp(g) for some entire g (our own).

**Wikipedia:** [Weierstrass factorization theorem](https://en.wikipedia.org/wiki/Weierstrass_factorization_theorem). It says: “The necessity of additional terms in the product is demonstrated when one considers ∏ₙ(z−cₙ) where the sequence {cₙ} is not finite. It can never define an entire function, because the infinite product does not converge.”

**Sources:** none listed.

### Counting infinity as a value unifies Picard's theorems

**Remember:** A meromorphic function is a holomorphic map to the Riemann sphere using 1/f near poles, and an isolated singularity is essential when no holomorphic sphere extension exists.

*Makes the theorem clean to state or prove.* MSC 30D30 (Meromorphic functions of one complex variable (general theory)), 30D35. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A meromorphic function is a holomorphic map into the Riemann sphere, with 1/f as the coordinate near a pole. So ∞ is a value like any other. An isolated singularity is essential if the map has no holomorphic extension there into the sphere.

**Problem.** Near an essential singularity, a meromorphic function takes every point of the Riemann sphere infinitely often, with at most two exceptions. So a nonconstant entire function misses at most one complex value.

**How the definition helps.** Counting ∞ as a value, Great Picard’s theorem allows at most two omitted sphere values near an essential singularity (our own). A nonpolynomial entire function has an essential singularity at ∞ and already omits ∞, so it omits at most one finite value. A nonconstant polynomial takes every finite value by the fundamental theorem of algebra (our own).

**Wikipedia:** [Picard theorem](https://en.wikipedia.org/wiki/Picard_theorem). It says: “With this generalization, Little Picard Theorem follows from Great Picard Theorem because an entire function is either a polynomial or it has an essential singularity at infinity.”

**Sources:** none listed.

### Adding the proximity function makes Nevanlinna's characteristic independent of the value

**Remember:** Nevanlinna’s characteristic T(r,f) = N(r,∞)+m(r,∞) uses N(r,a) summing log(r/\|z\|) on f=a in 0&lt;\|z\|&lt;r and log r at 0, plus \|z\|=r mean m(r,a) of max(0,log\|f−a\|⁻¹) or max(0,log\|f\|).

*Makes the theorem clean to state or prove.* MSC 30D35 (Value distribution of meromorphic functions of one complex variable, Nevanlinna theory). arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The counting function N(r, a) sums log(r/\|z\|) over the solutions z of f = a in 0 &lt; \|z\| &lt; r, with multiplicity. The proximity function m(r, a) is the mean over \|z\| = r of max(0, log(1/\|f − a\|)), or of max(0, log\|f\|) when a = ∞. Nevanlinna’s characteristic is T(r, f) = N(r, ∞) + m(r, ∞), and each solution at 0 adds log r to the counting function.

**Problem.** For every nonconstant meromorphic function f on the plane and every sphere value a, T(r,f) = N(r,a) + m(r,a) + O(1) as r grows.

**How the definition helps.** Jensen’s formula for f − a turns N(r, a) + m(r, a) into T(r, f) plus a bounded error, so the sum does not depend on a (our own). Counting alone does depend on a: eᶻ never takes 0, so N(r, 0) = 0 (our own example). But eᶻ comes very close to 0 on the left half of each circle, and m(r, 0) records this (our own example).

**Wikipedia:** [Nevanlinna theory](https://en.wikipedia.org/wiki/Nevanlinna_theory). It says: “the First Fundamental Theorem says that the sum N(r,a,f) + m(r,a,f), tends to infinity at the rate which is independent of a. The first Fundamental theorem is a simple consequence of Jensen's formula.”

**Sources:**

- [R. Nevanlinna, Zur Theorie der Meromorphen Funktionen, Acta Mathematica 46 (1925)](https://doi.org/10.1007/BF02543858)

### Normalized deficiencies sum to at most two

**Remember:** The deficiency δ(a) = 1 − limsup N(r, a)/T(r) as r → ∞ compares the weighted count N(r, a) of f = a to the characteristic T(r).

*Makes the theorem clean to state or prove.* MSC 30D35 (Value distribution of meromorphic functions of one complex variable, Nevanlinna theory). arXiv math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The deficiency δ(a) = 1 − limsup N(r, a)/T(r), as r → ∞, measures how far f falls short of taking the value a as often as its growth allows. Here N(r, a) counts solutions of f = a in \|z\| &lt; r with multiplicity, weighting z ≠ 0 by log(r/\|z\|) and z = 0 by log r. The characteristic T(r) is N(r, ∞) plus the mean over \|z\| = r of max(0, log\|f\|).

**Problem.** For a transcendental meromorphic function on the plane, the sum of the deficiencies of all sphere values is at most two.

**How the definition helps.** All deficiencies are shortfalls against the same T(r), so the Second Fundamental Theorem bounds their sum (our own). For finitely many values it bounds the summed shortfalls by 2T(r) plus an error that is small outside an exceptional set of radii (our own). So every finite subsum is at most two, and since the First Fundamental Theorem makes each deficiency nonnegative, the full sum is too (our own).

**Wikipedia:** [Nevanlinna theory](https://en.wikipedia.org/wiki/Nevanlinna_theory). It says: “The defect relation is one of the main corollaries”

**Sources:** none listed.

### Spherical area makes growth rotation invariant

**Remember:** The Ahlfors–Shimizu characteristic integrates A(t)/t over \[0, r\] for the normalized spherical area A(t) of \|z\| ≤ t with multiplicity.

*True by definition.* MSC 30D35 (Value distribution of meromorphic functions of one complex variable, Nevanlinna theory). arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Ahlfors–Shimizu characteristic of a meromorphic function measures growth by spherical area. Let A(t) be the spherical area of the image of \|z\| ≤ t, counted with multiplicity and divided by the area of the sphere. The characteristic at r is the integral of A(t)/t from 0 to r.

**Problem.** Postcomposing a meromorphic function by a rotation of the sphere preserves its Ahlfors–Shimizu characteristic exactly.

**How the definition helps.** A rotation of the sphere is an isometry, so it keeps spherical area and multiplicity, hence every A(t) (our own). The hard part, not needed here, compares this characteristic with Nevanlinna’s up to a bounded error (our own).

**Wikipedia:** [Nevanlinna theory](https://en.wikipedia.org/wiki/Nevanlinna_theory). It says: “is the spherical area of the image of the disc \|z\| ≤ t, counting multiplicity”

**Sources:** none listed.

### Non-tangential approach gives boundary limits of bounded holomorphic functions

**Remember:** A path z(t) in the unit disk approaches ζ non-tangentially when z(t) → ζ with \|z(t) − ζ\|/(1 − \|z(t)\|) bounded.

*Rules out counterexamples. Confidence: medium.* MSC 30D40 (Cluster sets, prime ends, boundary behavior), 30H10. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A path z(t) in the unit disk approaches a circle point ζ non-tangentially if it tends to ζ inside a wedge at ζ. This means that the ratio \|z(t) − ζ\|/(1 − \|z(t)\|) stays bounded along the path.

**Problem.** For 0 &lt; p &lt; ∞, let f be holomorphic on the disk with uniformly bounded circular means of \|f\|ᵖ. At almost every circle point, f tends to its radial boundary value along every non-tangential path.

**How the definition helps.** Inside a wedge the distance to ζ stays comparable to the distance to the circle (our own). There Fatou’s theorem gives limits almost everywhere in every wedge at once (our own). Tangential approach fails: Littlewood’s examples are bounded holomorphic functions with no limit along rotated tangent curves at almost every point (our own).

**Wikipedia:** [Fatou's theorem](https://en.wikipedia.org/wiki/Fatou%27s_theorem). It says: “Let f ∈ Hᵖ(𝔻). Then for almost all θ ∈ \[0,2π\], lim (t→1) f(γ(t)) = f₁(eⁱᶿ) for every non-tangential limit γ converging to eⁱᶿ, where f₁ is defined as above.”

**Sources:**

- [P. Fatou, Séries trigonométriques et séries de Taylor, Acta Mathematica 30 (1906)](https://doi.org/10.1007/BF02418579)

### Prime ends give every conformal map of the disc a boundary correspondence

**Remember:** A prime end is a class of disjoint-closure separating crosscut chains of spherical diameter → 0, each eventually past every crosscut of the other.

*Makes the theorem clean to state or prove.* MSC 30D40 (Cluster sets, prime ends, boundary behavior), 30C35. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A crosscut of a domain is an open Jordan arc in it whose two distinct endpoints lie on the boundary. A chain is a sequence of crosscuts with disjoint closures, each separating its neighbours, whose spherical diameters tend to zero. A prime end is a class of chains, two chains being in one class when each eventually lies beyond every crosscut of the other.

**Problem.** Let f be a conformal bijection from the unit disc onto a simply connected domain B. Then f gives a bijection from the unit circle onto the prime ends of B.

**How the definition helps.** Prime ends separate approaches that boundary points merge, such as the two sides of a slit, so the correspondence can be one-to-one (our own). Carathéodory’s prime end theorem extends f to a homeomorphism from the closed disc onto B completed by its prime ends (our own). Restricting it to the circle gives the bijection (our own).

**Wikipedia:** [Prime end](https://en.wikipedia.org/wiki/Prime_end). It says: “If ƒ maps the unit disk conformally and one-to-one onto the domain B, it induces a one-to-one mapping between the points on the unit circle and the prime ends of B.”

**Sources:**

- [C. Carathéodory, Über die Begrenzung einfach zusammenhängender Gebiete, Mathematische Annalen 73 (1913)](https://doi.org/10.1007/BF01456699)

### Separate accesses distinguish slit sides

**Remember:** An access to a boundary point p is a homotopy class of domain-interior curves from a fixed interior point to p with fixed endpoints.

*Makes the theorem clean to state or prove.* MSC 30D40 (Cluster sets, prime ends, boundary behavior). arXiv math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An access to a boundary point p is a class of curves from a fixed interior point to p. Two curves are in one class if one deforms into the other with fixed endpoints and interiors in the domain. So the two sides at an interior point of a straight slit give two accesses to that point (our own).

**Problem.** Let φ be a holomorphic bijection from the disk onto a simply connected plane domain. Accesses to p correspond bijectively to circle points where φ tends to p along the radius.

**How the definition helps.** An access records the way in to p, which a boundary point alone forgets (our own). The correspondence theorem shows that each access ends at one circle point in disk coordinates. Conversely, a radius whose image tends to p gives the access for its endpoint.

**Paper or page:** [Boundary behaviour of universal covering maps](https://arxiv.org/abs/2409.01070v1). It says: “Then, there is a one-to-one correspondence between accesses from Ω to p and the points eⁱᶿ ∈ ∂𝔻 such that φ\*(eⁱᶿ) = p.”

**Sources:** none listed.

### Allowing the limit infinity makes Montel's two-omitted-values theorem true

**Remember:** A meromorphic family is normal when every sequence has a subsequence converging uniformly on compact sets in the spherical distance.

*Rules out counterexamples.* MSC 30D45 (Normal functions of one complex variable, normal families), 30D35. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A family of meromorphic functions on a domain is normal if every sequence in it has a subsequence that converges uniformly on compact sets. Convergence is measured in the spherical distance, so a subsequence may converge to the constant ∞.

**Problem.** Montel's theorem says that a family of holomorphic functions on a domain, all omitting the same two complex values, is normal. Its meromorphic form says that omitting three points of the Riemann sphere is enough.

**How the definition helps.** Allowing the limit ∞ admits the sequence fₙ = n, which omits 0 and 1 for n ≥ 2 but has no finite limit (our own). Montel’s meromorphic theorem gives normality when all functions omit the same three sphere values. Holomorphic functions already omit ∞, so the same two finite omitted values suffice.

**Wikipedia:** [Normal family](https://en.wikipedia.org/wiki/Normal_family), [Montel's theorem](https://en.wikipedia.org/wiki/Montel%27s_theorem). It says: “For a family of holomorphic functions, this reduces to requiring two values omitted by viewing each function as a meromorphic function omitting the value infinity.”

**Sources:**

- [P. Montel, Sur les familles de fonctions analytiques qui admettent des valeurs exceptionnelles dans un domaine, Annales scientifiques de l'École normale supérieure 29 (1912)](https://doi.org/10.24033/asens.652)

### Spherical derivatives test normality

**Remember:** The spherical derivative 2\|f′\|/(1 + \|f\|²) of a meromorphic f, applied to 1/f at poles, measures length stretching into the unit sphere.

*Makes the theorem clean to state or prove.* MSC 30D45 (Normal functions of one complex variable, normal families). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The spherical derivative 2\|f′\|/(1 + \|f\|²) of a meromorphic f measures how fast f stretches lengths when values lie on the unit sphere, with ∞ as a point. At a pole use the same formula for 1/f.

**Problem.** A family is normal if every sequence has a subsequence converging uniformly on compact sets in spherical distance. Marty’s theorem says a meromorphic family is normal exactly when its spherical derivatives have a common bound on each compact set.

**How the definition helps.** A common bound on spherical derivatives makes the family equicontinuous into the compact sphere, so the Arzelà–Ascoli theorem gives normality (our own). Conversely, near each point use a finite chart about the limit’s value and Cauchy’s derivative estimates (our own). On a small disk about 1 the family fₙ(z) = nz is normal, though its ordinary derivatives are unbounded (our own).

**Wikipedia:** [Normal family](https://en.wikipedia.org/wiki/Normal_family). It says: “Indeed, the expression on the left is the formula for the pull-back of the arclength element on the Riemann sphere to the complex plane via the inverse of stereographic projection.”

**Sources:** none listed.

### No holes allow polynomial approximation

**Remember:** A compact plane set is full, or has no holes, when its complement is connected.

*Rules out counterexamples.* MSC 30E10 (Approximation in the complex plane). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A compact plane set is full, or has no holes, if its complement is connected. Then every outside point can be joined to infinity without crossing the set.

**Problem.** Every function holomorphic near a full compact plane set can be uniformly approximated on that set by polynomials.

**How the definition helps.** Runge’s theorem approximates by rational functions with poles in each complementary component (our own), and a connected complement lets all poles sit at ∞, giving polynomials. The hole matters: on the unit circle the integral of 1/z is 2πi, while every polynomial integrates to zero (our own).

**Wikipedia:** [Runge's theorem](https://en.wikipedia.org/wiki/Runge%27s_theorem). It says: “Since rational functions with no poles except at infinity are simply polynomials”

**Sources:** none listed.

### The Cauchy principal value makes the boundary jump formula statable

**Remember:** The Cauchy principal value of ∫<sub>C</sub> φ(ζ)/(ζ − z) dζ at z ∈ C deletes the arc \|ζ − z\| &lt; ε and lets ε decrease to 0.

*Makes the theorem clean to state or prove.* MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane), 46F20, 26A42. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let z be a point of a smooth contour C. The Cauchy principal value of the integral of φ(ζ)/(ζ − z) over C deletes the arc where \|ζ − z\| &lt; ε, then lets ε decrease to zero.

**Problem.** Let C be a positively oriented smooth simple closed curve, φ analytic near C, and Φ(w) = (1/(2πi))∮ φ(ζ)/(ζ − w) dζ over C for w off C. At each z on C, the limits of Φ from inside and outside are (1/(2πi)) times the principal value at z, plus and minus ½φ(z).

**How the definition helps.** Subtracting φ(z) leaves an integrand regular at z, so it has the same limit from both sides (our own). The constant φ(z) contributes φ(z) inside and 0 outside, and half of φ(z) in the principal value, because the cut is symmetric about z (our own). So the two limits are the principal value term plus and minus ½φ(z), as the Sokhotski–Plemelj formulas state. The same computation on ℝ shows that 1/(x ± iε) tends distributionally to PV(1/x) ∓ iπδ₀ as ε decreases to zero (our own).

**Wikipedia:** [Sokhotski–Plemelj theorem](https://en.wikipedia.org/wiki/Sokhotski%E2%80%93Plemelj_theorem). It says: “The Sokhotski–Plemelj formulas relate the limiting boundary values of these two analytic functions at a point z on C and the Cauchy principal value P of the integral”

**Sources:**

- [J. Plemelj, Ein Ergänzungssatz zur Cauchyschen Integraldarstellung analytischer Funktionen, Randwerte betreffend, Monatshefte für Mathematik und Physik 19 (1908)](https://doi.org/10.1007/bf01736696)

### Logarithms split scalar jumps

**Remember:** The Cauchy transform of smooth ℓ on the counterclockwise unit circle is C(z) = (1/(2πi)) ∮ ℓ(ζ)/(ζ − z) dζ off the circle.

*True by definition. Confidence: medium.* MSC 30E25 (Boundary value problems in the complex plane), 45E05. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Cauchy transform of a smooth function ℓ on the counterclockwise unit circle is C(z) = (1/(2πi))∮ ℓ(ζ)/(ζ − z) dζ, for z off the circle. It is analytic inside and outside the circle.

**Problem.** Let g be a smooth nonzero function on the unit circle with winding number zero about 0. Then some nonvanishing analytic functions G₊ inside and G₋ outside the circle have boundary values with G₊/G₋ = g, and G₋ tends to one at infinity.

**How the definition helps.** Zero winding gives g a smooth logarithm ℓ, which turns the multiplicative jump into an additive one (our own). By the Sokhotski–Plemelj formula, the inside boundary value of the Cauchy transform C of ℓ minus the outside one is ℓ (our own). So G₊ = exp(C) inside and G₋ = exp(C) outside are nonvanishing with boundary ratio exp(ℓ) = g (our own). C tends to zero at infinity, so G₋ tends to one (our own).

**Wikipedia:** [Riemann–Hilbert problem](https://en.wikipedia.org/wiki/Riemann%E2%80%93Hilbert_problem). It says: “the Sokhotski–Plemelj theorem gives the solution.”

**Sources:** none listed.

### Compact meromorphic maps fill the sphere

**Remember:** A meromorphic function on a Riemann surface is a holomorphic map to the Riemann sphere, not identically ∞, sending poles to ∞.

*True by definition.* MSC 30F10 (Compact Riemann surfaces and uniformization). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A meromorphic function on a Riemann surface is a holomorphic map to the Riemann sphere, other than the constant ∞, with poles sent to ∞.

**Problem.** Every nonconstant meromorphic function on a compact connected Riemann surface takes every value of the sphere.

**How the definition helps.** A nonconstant holomorphic map between connected Riemann surfaces is open, and treating poles as points sent to ∞ lets this apply there through the chart 1/f (our own). So the image is open and, as a compact set, closed, hence it is the whole connected sphere (our own).

**nLab:** [Riemann surface](https://ncatlab.org/nlab/show/Riemann+surface). It says: “If X is compact and f is nonconstant, then f is surjective and Y compact.”

**Sources:** none listed.

### Hyperbolic area turns Hurwitz's bound 84(g − 1) into a division of two areas

**Remember:** A compact genus g ≥ 2 Riemann surface X has a unique curvature −1 metric, giving any finite automorphism quotient orbifold X/G area Area(X)/\|G\|.

*True by definition.* MSC 30F10 (Compact Riemann surfaces and uniformization), 14H37. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A compact Riemann surface X of genus g ≥ 2 has exactly one metric of curvature −1 that fits its complex structure, the hyperbolic metric, and every holomorphic automorphism of X is an isometry of this metric. For a finite group G of automorphisms, the quotient X/G is a hyperbolic orbifold, a hyperbolic surface with finitely many cone points. Its area is the area of X divided by the order of G.

**Problem.** A compact Riemann surface of genus g ≥ 2 has at most 84(g − 1) holomorphic automorphisms (Hurwitz). The bound is attained exactly when the quotient is the sphere with three cone points of orders 2, 3 and 7.

**How the definition helps.** The automorphisms are isometries of the hyperbolic metric, so the order of G is the area 4π(g − 1) of X, from the Gauss–Bonnet theorem, divided by the area of the orbifold X/G. The area of an orientable hyperbolic orbifold of genus h with cone points of orders m<sub>i</sub> is 2π(2h − 2 + Σ(1 − 1/m<sub>i</sub>)), and its smallest value is π/21, for orders 2, 3 and 7 (our own statement of the arithmetic step). The work went into the uniformization theorem, which gives the hyperbolic metric, and into the Schwarz–Pick lemma, which makes every automorphism an isometry (our own).

**Wikipedia:** [Hurwitz's automorphisms theorem](https://en.wikipedia.org/wiki/Hurwitz%27s_automorphisms_theorem). It says: “By the Gauss–Bonnet theorem, the area of the surface is A(X) = − 2π χ(X) = 4π(g − 1). In order to make the automorphism group G of X as large as possible, we want the area of its fundamental domain D for this action to be as small as possible.”

**Sources:**

- [Adolf Hurwitz, Ueber algebraische Gebilde mit eindeutigen Transformationen in sich, Mathematische Annalen 41 (1893) 403–442](https://doi.org/10.1007/BF01443420)

### Ramification indices make the Riemann–Hurwitz formula an exact count

**Remember:** For a nonconstant holomorphic map between compact Riemann surfaces, the ramification index e at P′ is the exponent in local coordinates z ↦ z<sup>e</sup>.

*Makes the theorem clean to state or prove.* MSC 30F10 (Compact Riemann surfaces and uniformization), 14H30. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Near each point P′, a nonconstant holomorphic map π between compact Riemann surfaces looks like z ↦ zᵉ in suitable local coordinates. The number e = eₚ is the ramification index, the number of sheets meeting at P′, and π is ramified at P′ when e &gt; 1.

**Problem.** Let π be a nonconstant holomorphic map of degree N from S′ to S, so a typical point of S has N preimages. Then χ(S′) = N·χ(S) − Σ(eₚ − 1), summed over the points of S′, where χ = 2 − 2g is the Euler characteristic of a surface of genus g.

**How the definition helps.** Each ramification point merges e sheets into one point, so it removes e − 1 vertices from a lifted triangulation (our own). Lift a triangulation of S whose vertices include all branch values: each edge and face has N lifts (our own). Vertices minus edges plus faces then gives χ(S′) = Nχ(S) − Σ(eₚ − 1) (our own).

**Wikipedia:** [Riemann–Hurwitz formula](https://en.wikipedia.org/wiki/Riemann%E2%80%93Hurwitz_formula). It says: “What the Riemann–Hurwitz formula does is to add in a correction to allow for ramification (sheets coming together).”

**Sources:**

- [A. Hurwitz, Ueber Riemann'sche Flächen mit gegebenen Verzweigungspunkten, Mathematische Annalen 39 (1891)](https://doi.org/10.1007/bf01199469)

### Weierstrass non-gaps add

**Remember:** A non-gap at p on a compact Riemann surface is 0 or an integer n ≥ 1 realized as the exact order of a meromorphic function's sole pole at p.

*Makes the theorem clean to state or prove.* MSC 30F10 (Compact Riemann surfaces and uniformization), 14H55. arXiv math.CV. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Let p be a point of a compact Riemann surface. An integer n ≥ 1 is a non-gap at p if some meromorphic function has a pole of exact order n at p and no other poles. Zero also counts as a non-gap, because of the constants.

**Problem.** The non-gaps at any point of a compact Riemann surface contain zero and are closed under addition. Exactly g positive integers are missing, where g is the genus, or number of handles.

**How the definition helps.** Multiplying two such functions adds their pole orders at p and creates no other poles, so non-gaps are closed under addition (our own). The space of functions with no pole except one of order at most n at p grows by one dimension at each positive non-gap n, and only there (our own). So its dimension is one plus the number of non-gaps from 1 to n (our own). For large n Riemann–Roch gives dimension n + 1 − g, so exactly g of the numbers 1 to n are gaps (our own).

**Wikipedia:** [Weierstrass point](https://en.wikipedia.org/wiki/Weierstrass_point). It says: “Multiplication of functions gives the non-gaps a numerical semigroup structure”

**Sources:** none listed.

### Disk covers force entire maps constant

**Remember:** A Riemann surface is hyperbolic when its simply connected universal covering surface is the unit disk.

*True by definition.* MSC 30F20 (Classification theory of Riemann surfaces). arXiv math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Riemann surface is hyperbolic when its universal cover, its simply connected covering surface, is the unit disk.

**Problem.** Every holomorphic map from the complex plane to a hyperbolic Riemann surface is constant.

**How the definition helps.** A map from ℂ lifts to the disk because ℂ is simply connected, and the lift is holomorphic because the cover has local holomorphic inverses (our own). The lift is a bounded entire function, so Liouville’s theorem makes it and the map constant (our own).

**Wikipedia:** [Uniformization theorem](https://en.wikipedia.org/wiki/Uniformization_theorem). It says: “those with the unit disk as universal cover ("hyperbolic")”

**Sources:** none listed.

### A holomorphic 1-form turns the cone angles of a translation surface into a count of zeros

**Remember:** A translation surface is a compact Riemann surface with a nonzero holomorphic 1-form ω, whose zeros match the &gt; 2π cone points of translation-glued polygons.

*True by definition.* MSC 30F30 (Differentials on Riemann surfaces), 32G15. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A translation surface can be defined as a compact Riemann surface X of genus g with a nonzero holomorphic 1-form ω, which in a local coordinate z is f(z) dz with f holomorphic. The other definition glues plane polygons along their sides by translations; its cone points, where corners meet with a total angle above 2π, are the zeros of ω.

**Problem.** The orders of the zeros of ω add up to 2g − 2. A zero of order k is a cone point of angle 2π(k + 1), so the cone angles of a translation surface of genus g exceed 2π by a total of 2π(2g − 2), and a translation surface with no cone point is a torus.

**How the definition helps.** With the 1-form definition the count is a standard fact: the zeros of a holomorphic 1-form, counted with their orders, form a canonical divisor, and the Riemann–Roch theorem gives every canonical divisor on a surface of genus g the degree 2g − 2. With the polygon definition one must cut the polygons into triangles, add up all the angles and use Euler's formula. The work goes into the Riemann–Roch theorem, and into the local fact that near a zero of order k the form is w<sup>k</sup> dw in a suitable coordinate w, which wraps k + 1 times around a flat disc (our own).

**Wikipedia:** [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “Suppose that the surface X is a closed Riemann surface of genus g and that ω is a nonzero holomorphic 1-form on X, with zeroes of order d<sub>1</sub>, …, d<sub>m</sub>. Then the Riemann–Roch theorem implies that ∑<sub>j=1</sub><sup>m</sup> d<sub>j</sub> = 2g − 2.”

**Sources:** none listed.

### Periods cancel Abel–Jacobi path choices

**Remember:** For a compact Riemann surface, the Jacobian quotients dual holomorphic differentials by closed-path periods, where base-point path integrals give the Abel–Jacobi map.

*True by definition.* MSC 30F30 (Differentials on Riemann surfaces). arXiv math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A period of a compact Riemann surface is a functional on its holomorphic differentials given by integration over a closed path. The Jacobian is the dual space of the holomorphic differentials modulo the periods. The Abel–Jacobi map sends a point to the class of integration along any path from a fixed base point.

**Problem.** The Abel–Jacobi map of a compact Riemann surface is independent of the integration path.

**How the definition helps.** Two paths with the same ends form a closed path, so their integrals differ by a period, which the quotient erases. The Riemann bilinear relations make the periods a lattice, so the Jacobian is a compact torus (our own).

**Wikipedia:** [Abel–Jacobi map](https://en.wikipedia.org/wiki/Abel%E2%80%93Jacobi_map). It says: “Thus the difference is erased in the passage to the quotient by Λ.”

**Sources:** none listed.

### The Schwarzian derivative makes projective structures an affine space over quadratic differentials

**Remember:** A projective structure is a holomorphic atlas with Möbius transitions, and two structures differ by S(w∘z<sup>−1</sup>) dz<sup>2</sup> using S(f) = (f″/f′)′ − ½(f″/f′)<sup>2</sup>.

*True by definition.* MSC 30F30 (Differentials on Riemann surfaces), 57M50, 30F10. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A projective structure on a Riemann surface X is an atlas of holomorphic charts whose transition maps are Möbius maps. The Schwarzian derivative of a locally injective holomorphic function f is S(f) = (f″/f′)′ − (1/2)(f″/f′)<sup>2</sup>; it is zero exactly for Möbius maps and satisfies S(f∘g) = (S(f)∘g)·(g′)<sup>2</sup> + S(g). The difference of two projective structures is defined in each chart z of the first as S(w∘z<sup>−1</sup>) dz<sup>2</sup>, where w is a chart of the second.

**Problem.** The difference of two projective structures on X is a well-defined holomorphic quadratic differential on X, an expression q(z) dz<sup>2</sup> with q holomorphic that changes by the square of the derivative under a change of chart. Hence the projective structures on a compact Riemann surface of genus g ≥ 2 form an affine space over the vector space of holomorphic quadratic differentials, which has complex dimension 3g − 3.

**How the definition helps.** The composition rule does all the checking: a Möbius change of the chart w does not change S(w∘z<sup>−1</sup>), and a Möbius change of the chart z multiplies it by the square of a derivative, which is how a quadratic differential changes (our own; the article states the composition rule as a cocycle with values in quadratic differentials). The work moved to three other results. Uniformization gives one projective structure to start from. Solving S(w) = q locally, through the linear equation u″ + (q/2)u = 0 with w a quotient of two solutions, shows that every quadratic differential can be added, and the Riemann–Roch theorem gives the dimension 3g − 3 (our own).

**Wikipedia:** [Schwarzian derivative](https://en.wikipedia.org/wiki/Schwarzian_derivative). It says: “The identity S(f∘g) = g\_\*S(f) + S(g) is thus the analogue of a 1-cocycle for the pseudogroup of biholomorphisms with coefficients in holomorphic quadratic differentials.”

**Sources:**

- [R. C. Gunning, Special coordinate coverings of Riemann surfaces, Mathematische Annalen 170 (1967), 67–86](https://doi.org/10.1007/BF01362287)

### Defining the Dirichlet polygon by distances to an orbit makes it a convex fundamental domain

**Remember:** For a Fuchsian group Γ on the hyperbolic plane H and z<sub>0</sub> fixed only by 1, the Dirichlet polygon is {z ∈ H : d(z, z<sub>0</sub>) &lt; d(z, g z<sub>0</sub>) for all g ≠ 1}.

*True by definition.* MSC 30F35 (Fuchsian groups and automorphic functions (aspects of compact Riemann surfaces and uniformization)), 20H10, 51M10. arXiv math.GT, math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let Γ be a Fuchsian group, a discrete group of orientation-preserving isometries of the hyperbolic plane H, and let z<sub>0</sub> be a point that no element of Γ except the identity fixes. The Dirichlet polygon centred at z<sub>0</sub> is F = {z in H : d(z, z<sub>0</sub>) &lt; d(z, g z<sub>0</sub>) for every g ≠ 1 in Γ}, where d is the hyperbolic distance. It is the set of points that are strictly closer to z<sub>0</sub> than to any other point of the orbit of z<sub>0</sub>.

**Problem.** The Dirichlet polygon F is a convex fundamental domain for Γ. The geodesic segment between two points of F lies in F, no two points of F are in the same orbit, and the images of the closure of F under Γ cover H.

**How the definition helps.** For each g, the points closer to z<sub>0</sub> than to g z<sub>0</sub> form an open half-plane bounded by the perpendicular bisector of the segment from z<sub>0</sub> to g z<sub>0</sub>, so F is an intersection of half-planes and is convex with no calculation (our own). If z and h z were both in F with h ≠ 1, then d(z, z<sub>0</sub>) &lt; d(z, h<sup>−1</sup> z<sub>0</sub>) = d(h z, z<sub>0</sub>) &lt; d(h z, h z<sub>0</sub>) = d(z, z<sub>0</sub>), which is impossible (our own). The work moved to the discreteness of Γ. Because the orbit of z<sub>0</sub> has no accumulation point, every point of H has a nearest orbit point, and only finitely many bisectors meet a compact set, so the closed copies cover H and F has geodesic sides.

**Wikipedia:** [Fundamental polygon](https://en.wikipedia.org/wiki/Fundamental_polygon). It says: “This fundamental polygon is convex in that the geodesic joining any two points of the polygon is contained entirely inside the polygon.”

**Sources:**

- [H. Poincaré, Théorie des groupes fuchsiens, Acta Mathematica 1 (1882), 1–62](https://doi.org/10.1007/BF02592124)
- [A. F. Beardon, The Geometry of Discrete Groups, Graduate Texts in Mathematics 91, Springer (1983)](https://doi.org/10.1007/978-1-4612-1146-4)

### Defining quasi-Fuchsian groups as quasiconformal deformations makes their limit sets quasicircles

**Remember:** A quasi-Fuchsian group is a Möbius group f∘Γ∘f<sup>−1</sup>, with f quasiconformal on the sphere and Γ a discrete disk Möbius group whose limit set is the unit circle.

*True by definition. Confidence: medium.* MSC 30F40 (Kleinian groups (aspects of compact Riemann surfaces and uniformization)), 30C62. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A quasi-Fuchsian group is a group f∘Γ∘f<sup>−1</sup> of Möbius maps, where f is a quasiconformal homeomorphism of the Riemann sphere (a homeomorphism that distorts angles by a bounded amount) and Γ is a discrete group of Möbius maps of the unit disc whose limit set, the set where its orbits accumulate, is the whole unit circle. A quasicircle is the image of a round circle under a quasiconformal homeomorphism of the sphere. Another definition asks for a discrete group of Möbius maps whose limit set is an invariant Jordan curve.

**Problem.** The limit set of a quasi-Fuchsian group is a quasicircle. This curve cuts the sphere into two discs, and the group maps each disc to itself.

**How the definition helps.** The limit set of f∘Γ∘f<sup>−1</sup> is the image under f of the limit set of Γ, and that set is the unit circle, so the limit set is a quasicircle by definition. The two discs are the images of the inside and the outside of the unit circle (our own). The work moves into two theorems. The measurable Riemann mapping theorem supplies the maps f, and a theorem of Maskit (1970) shows that a finitely generated discrete group whose limit set is a Jordan curve with both sides invariant arises this way (our own).

**Wikipedia:** [Quasicircle](https://en.wikipedia.org/wiki/Quasicircle), [Quasi-Fuchsian group](https://en.wikipedia.org/wiki/Quasi-Fuchsian_group). It says: “Quasi-Fuchsian groups are obtained as quasiconformal deformations of Fuchsian groups. By definition their limit sets are quasicircles.”

**Sources:**

- [Bernard Maskit, On boundaries of Teichmüller spaces and on Kleinian groups: II, Annals of Mathematics 91 (1970) 607–639](https://doi.org/10.2307/1970640)
- [Lars Ahlfors and Lipman Bers, Riemann's mapping theorem for variable metrics, Annals of Mathematics 72 (1960) 385–404](https://doi.org/10.2307/1970141)

### Group-invariant Beltrami coefficients make simultaneous uniformization a single conjugation

**Remember:** A Beltrami coefficient for Fuchsian Γ is measurable μ with sup\|μ\| &lt; 1 and μ(γ(z))·conj(γ′(z))/γ′(z) = μ(z), giving quasi-Fuchsian w∘Γ∘w<sup>−1</sup> via w<sub>z</sub>̄ = μ w<sub>z</sub>.

*True by definition.* MSC 30F40 (Kleinian groups (aspects of compact Riemann surfaces and uniformization)), 30F60, 30C62. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let Γ be a Fuchsian group, a discrete group of Möbius maps of the upper half-plane ℍ, with ℍ/Γ a closed surface of genus g ≥ 2. A Beltrami coefficient for Γ is a measurable function μ on the Riemann sphere with sup \|μ\| &lt; 1 and μ(γ(z))·conj(γ′(z))/γ′(z) = μ(z) for every γ in Γ, where conj is complex conjugation. A quasi-Fuchsian group is a group w∘Γ∘w<sup>−1</sup>, where w is a homeomorphism of the sphere that solves the Beltrami equation w<sub>z</sub>̄ = μ w<sub>z</sub>.

**Problem.** For any two marked Riemann surfaces X and Y of genus g ≥ 2 (Riemann surfaces identified up to isotopy with one reference surface), some quasi-Fuchsian group, unique up to conjugation by a Möbius map, acts on the two sides of a Jordan curve with quotients X and the mirror image of Y. So marked quasi-Fuchsian groups of genus g correspond to pairs of points of Teichmüller space, the space of such marked surfaces.

**How the definition helps.** The invariance rule says that w∘γ and w have the same Beltrami coefficient, so w∘γ∘w<sup>−1</sup> is conformal on the whole sphere and hence a Möbius map (our own wording). Choose μ on ℍ to describe X and μ on the lower half-plane to describe the mirror image of Y; then one solution w gives both surfaces at once, and the Jordan curve is the image of the real line (our own). The work moves into the measurable Riemann mapping theorem of Ahlfors and Bers, which is needed because this μ jumps across the real line. Uniqueness up to conjugation also uses the fact that a homeomorphism of the sphere that is conformal off a quasicircle is a Möbius map (our own).

**Wikipedia:** [Simultaneous uniformization theorem](https://en.wikipedia.org/wiki/Simultaneous_uniformization_theorem), [Beltrami equation](https://en.wikipedia.org/wiki/Beltrami_equation), [Quasicircle](https://en.wikipedia.org/wiki/Quasicircle). It says: “The quasi-Fuchsian group is essentially uniquely determined by the two Riemann surfaces, so the space of marked quasi-Fuchsian group of the first kind of some fixed genus g can be identified with the product of two copies of Teichmüller space of the same genus.”

**Sources:**

- [Lipman Bers, Simultaneous uniformization, Bulletin of the American Mathematical Society 66 (1960) 94–97](https://doi.org/10.1090/S0002-9904-1960-10413-2)
- [Lars Ahlfors and Lipman Bers, Riemann's mapping theorem for variable metrics, Annals of Mathematics 72 (1960) 385–404](https://doi.org/10.2307/1970141)

### Schottky quotients omit fixed points

**Remember:** A rank-g Schottky group pairs 2g disjoint-closure Jordan disks exterior-to-interior by g Möbius maps, discontinuous on the largest open set where compact K meets finitely many γK.

*Rules out counterexamples.* MSC 30F40 (Kleinian groups (aspects of compact Riemann surfaces and uniformization)). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Schottky group of rank g is generated by g Möbius maps that pair 2g Jordan disks on the sphere with disjoint closures. Each generator sends the exterior of one disk onto the interior of its partner. Its domain of discontinuity is the largest open set on which each compact K meets γK for only finitely many group elements γ.

**Problem.** The quotient of the domain of discontinuity of a rank g Schottky group is a compact Riemann surface of genus g. The quotient map is a holomorphic covering.

**How the definition helps.** On this domain stabilizers are finite, hence trivial since nonidentity Schottky elements have infinite order, so the quotient map is a holomorphic covering (our own). For the group generated by z ↦ 2z this removes the fixed points 0 and ∞ (our own). Gluing the paired circles bounding a fundamental region gives a compact surface with g handles.

**Wikipedia:** [Schottky group](https://en.wikipedia.org/wiki/Schottky_group). It says: “The corresponding quotient space Ω(G)/G is given by joining up the Jordan curves in pairs”

**Sources:** none listed.

### Schottky's disk-pairing definition sets up ping-pong, so Schottky groups are free with an explicit fundamental domain

**Remember:** A genus-g Schottky group's Möbius maps T<sub>i</sub> send outsides of A<sub>i</sub> to insides of B<sub>i</sub> for 2g disjoint-disk Jordan curves, acting properly on its largest open discontinuity domain.

*True by definition.* MSC 30F40 (Kleinian groups (aspects of compact Riemann surfaces and uniformization)), 20H10, 20E05. arXiv math.GT, math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Schottky group of genus g is a group generated by Möbius maps T<sub>1</sub>, …, T<sub>g</sub> for which there are 2g disjoint Jordan curves A<sub>1</sub>, B<sub>1</sub>, …, A<sub>g</sub>, B<sub>g</sub> in the Riemann sphere, bounding 2g disjoint disks, such that T<sub>i</sub> maps the outside of A<sub>i</sub> onto the inside of B<sub>i</sub>. The inside of a curve is the disk that it bounds, and the outside is the other component of its complement. The domain of discontinuity of the group is the largest open subset of the sphere on which it acts properly discontinuously.

**Problem.** A Schottky group of genus g is discrete and is a free group on T<sub>1</sub>, …, T<sub>g</sub>. The common outside of the 2g curves is a fundamental domain for its action on its domain of discontinuity.

**How the definition helps.** The definition is the ping-pong configuration. A nontrivial reduced word in the T<sub>i</sub> and their inverses sends each point of the common outside into the disk that belongs to the letter applied last, so the word is not the identity and it moves the common outside off itself (our own summary). This gives freeness, discreteness and the disjointness of the translates of the common outside at once. The work went into showing that these translates fill the domain of discontinuity, and into the converse, Maskit's theorem that a finitely generated Kleinian group is a Schottky group if it is free, has only loxodromic nontrivial elements (none of finite order and none parabolic) and has a nonempty domain of discontinuity.

**Wikipedia:** [Schottky group](https://en.wikipedia.org/wiki/Schottky_group), [Ping-pong lemma](https://en.wikipedia.org/wiki/Ping-pong_lemma). It says: “A fundamental domain for the action of a Schottky group G on its regular points Ω(G) in the Riemann sphere is given by the exterior of the Jordan curves defining it.”

**Sources:**

- [Friedrich Schottky, Ueber die conforme Abbildung mehrfach zusammenhängender ebener Flächen (1877)](https://doi.org/10.1515/crll.1877.83.300)
- [Bernard Maskit, A characterization of Schottky groups (1967)](https://doi.org/10.1007/BF02788719)

### Cross-ratio distance makes real Möbius maps hyperbolic isometries

**Remember:** Hyperbolic distance between p and q in the upper half-plane is log\|(q−a)(p−b)/((p−a)(q−b))\| along their orthogonal semicircle or vertical line with endpoints a, p, q, b.

*True by definition. Confidence: medium.* MSC 30F45 (Conformal metrics (hyperbolic, Poincaré, distance functions)), 51M10. arXiv math.CV, math.MG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The hyperbolic distance between two distinct points p, q of the upper half-plane is the logarithm of a cross-ratio. Take the semicircle or vertical line through p and q that meets the real axis at right angles, with endpoints ordered a, p, q, b. The distance is log\|(q−a)(p−b)/((p−a)(q−b))\|, taking a limit when an endpoint is ∞, and zero when p = q.

**Problem.** Every Möbius map with real coefficients and positive determinant preserves hyperbolic distance in the upper half-plane.

**How the definition helps.** A real Möbius map with positive determinant keeps the half-plane, sends these lines to these lines in order, and preserves cross-ratios (our own). So the formula gives the same value before and after the map. This is our own half-plane version of the article's argument for the Klein model.

**Wikipedia:** [Cross-ratio](https://en.wikipedia.org/wiki/Cross-ratio), [Poincaré half-plane model](https://en.wikipedia.org/wiki/Poincar%C3%A9_half-plane_model). It says: “Since the cross-ratio is invariant under projective transformations, it follows that the hyperbolic distance is invariant under the projective transformations that preserve the conic C.”

**Sources:** none listed.

### The thin part of a hyperbolic surface keeps short closed geodesics apart

**Remember:** The ε-thin part of a hyperbolic surface is where injectivity radius, half the shortest noncontractible geodesic loop length, is under ε, with complement the thick part.

*True by definition.* MSC 30F45 (Conformal metrics (hyperbolic, Poincaré, distance functions)), 30F35, 53C22. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a hyperbolic surface, the injectivity radius at a point is half the length of the shortest geodesic loop from the point back to itself that cannot be contracted. The ε-thin part of the surface is the set of points where the injectivity radius is less than ε, and the thick part is its complement.

**Problem.** There is a constant ε &gt; 0, the same for all surfaces, with this property: on every complete hyperbolic surface of finite area, each component of the ε-thin part is a neighbourhood of a cusp or an annulus around a closed geodesic shorter than 2ε. So closed geodesics shorter than 2ε do not cross themselves or each other, and a closed surface of genus g has at most 3g − 3 of them.

**How the definition helps.** By the Margulis lemma, the loops shorter than 2ε at one point generate a group that is nilpotent up to finite index, and in the fundamental group of a hyperbolic surface such a group is cyclic (our own step). Two short geodesics that cross would give two short loops at the crossing point that do not commute (our own). The number 3g − 3 is the largest number of disjoint simple closed curves on the surface of which no two are homotopic (our own). The work went into the Margulis lemma; for surfaces the collar lemma of Keen gives explicit annuli, and Buser's book gives the length bound 2 arcsinh 1.

**Wikipedia:** [Margulis lemma](https://en.wikipedia.org/wiki/Margulis_lemma). It says: “The thin part of M is the subset of points x ∈ M where the injectivity radius of M at x is less than ε, usually denoted M<sub>&lt;ε</sub>, and the thick part its complement, usually denoted M<sub>≥ε</sub>.”

**Sources:**

- [Linda Keen, Collars on Riemann surfaces, in Discontinuous Groups and Riemann Surfaces, Annals of Mathematics Studies 79, Princeton University Press (1974) 263–268](https://doi.org/10.1515/9781400881642-021)
- [Peter Buser, Geometry and Spectra of Compact Riemann Surfaces, Birkhäuser (1992, reprinted 2010)](https://doi.org/10.1007/978-0-8176-4992-0)

### Holonomy matrices turn the length of a closed geodesic into a trace

**Remember:** Teichmüller space of closed genus g ≥ 2 surface S consists of conjugacy classes of injective discrete holonomy maps ρ: π<sub>1</sub>(S) → PSL<sub>2</sub>(ℝ) giving S as ℍ/im(ρ).

*True by definition.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 30F35, 20H10. arXiv math.GT, math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A marked hyperbolic metric on a closed surface S of genus g ≥ 2 has a holonomy representation ρ from the fundamental group π<sub>1</sub>(S) to PSL<sub>2</sub>(ℝ), the group of orientation-preserving isometries of the hyperbolic plane ℍ. This ρ is injective, its image is discrete, the surface is the quotient of ℍ by the image, and ρ is fixed up to conjugation. In this model, Teichmüller space is the set of these representations up to conjugation.

**Problem.** For each nontrivial element α of π<sub>1</sub>(S), the closed geodesic in the free homotopy class of α has length ℓ\_α = 2 arccosh(\|tr ρ(α)\|/2). So every length function ℓ\_α is a real-analytic function on Teichmüller space.

**How the definition helps.** On a closed surface every ρ(α) is a hyperbolic element: it translates along an invariant line, its axis, and the closed geodesic of α is the image of this axis (our own). So the length of that geodesic is the translation length L, and \|tr\| = 2 cosh(L/2). The absolute value of the trace does not change under conjugation or under the sign choice in PSL<sub>2</sub>(ℝ), so it is a function on Teichmüller space (our own). The work went into the uniformization theorem, which gives the holonomy, and into the proof that this model agrees with the model by marked Riemann surfaces.

**Wikipedia:** [Fuchsian group](https://en.wikipedia.org/wiki/Fuchsian_group), [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Fuchsian model](https://en.wikipedia.org/wiki/Fuchsian_model). It says: “If h is a hyperbolic element, the translation length L of its action in the upper half-plane is related to the trace of h as a 2×2 matrix by the relation \|tr h\| = 2 cosh(L/2).”

**Sources:**

- [Alan F. Beardon, The Geometry of Discrete Groups, Graduate Texts in Mathematics 91, Springer (1983)](https://doi.org/10.1007/978-1-4612-1146-4)
- [Yoichi Imayoshi and Masahiko Taniguchi, An Introduction to Teichmüller Spaces, Springer (1992)](https://doi.org/10.1007/978-4-431-68174-8)

### Lengths and twists on a pants decomposition make Teichmüller space a cell of dimension 6g − 6

**Remember:** For closed genus g ≥ 2 surface S, Teichmüller space of curvature −1 metrics modulo identity-isotopic maps uses Fenchel–Nielsen geodesic lengths and twists on 3g − 3 pants curves.

*True by definition.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 57K20, 32G15. arXiv math.GT, math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Teichmüller space T(S) of a closed surface S of genus g ≥ 2 is the set of metrics of curvature −1 on S, where two metrics are the same point when a diffeomorphism that can be deformed to the identity carries one to the other. Fix 3g − 3 disjoint simple closed curves that cut S into pairs of pants, which are spheres with three holes. The Fenchel–Nielsen coordinates of a metric are, for each of these curves, the length of the closed geodesic in its homotopy class and a real number, the twist, that measures how far the two sides are rotated against each other along that geodesic.

**Problem.** For each pants decomposition, the Fenchel–Nielsen coordinates are a homeomorphism from T(S) onto (0, ∞)<sup>3g−3</sup> × ℝ<sup>3g−3</sup>. So the Teichmüller space of a closed surface of genus g ≥ 2 is homeomorphic to ℝ<sup>6g−6</sup>.

**How the definition helps.** A hyperbolic pair of pants is fixed by its three boundary lengths, so the lengths fix every piece and the twists fix every gluing (our own summary). Every choice of lengths and twists can be glued to a surface, so the map is onto (our own). The work went into the classification of hyperbolic pairs of pants by right-angled hexagons, and into the definition of the twist as a real number and not only as an angle. For a surface with k punctures the same method gives ℝ<sup>6g−6+2k</sup>.

**Wikipedia:** [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Fenchel–Nielsen coordinates](https://en.wikipedia.org/wiki/Fenchel%E2%80%93Nielsen_coordinates). It says: “In case of a closed surface of genus g there are 3g − 3 curves in a pants decomposition and we get 6g − 6 parameters, which is the dimension of T(S<sub>g</sub>). The Fenchel–Nielsen coordinates in fact define a homeomorphism T(S<sub>g</sub>) → \]0, +∞\[<sup>3g−3</sup> × ℝ<sup>3g−3</sup>.”

**Sources:**

- [Werner Fenchel and Jakob Nielsen, Discontinuous Groups of Isometries in the Hyperbolic Plane, edited by Asmus L. Schmidt, de Gruyter (2003)](https://doi.org/10.1515/9783110891355)
- [Yoichi Imayoshi and Masahiko Taniguchi, An Introduction to Teichmüller Spaces, Springer (1992)](https://doi.org/10.1007/978-4-431-68174-8)

### Logarithms give the Teichmüller triangle inequality

**Remember:** Teichmüller distance between surfaces marked by m, n is ½ log inf K(f) over quasiconformal f with f∘m isotopic to n, where K(f) is maximal ellipse-axis stretching.

*True by definition.* MSC 30F60 (Teichmüller theory for Riemann surfaces). arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Teichmüller distance between two marked Riemann surfaces is ½ log of the infimum of K(f) over quasiconformal maps f that respect the markings. Here K(f) ≥ 1 is the maximal dilatation of f, the largest ratio of axes of the ellipses into which f stretches infinitesimal circles. A marking is an orientation-preserving homeomorphism from a fixed closed oriented surface, and f respects markings m, n when f∘m is isotopic to n.

**Problem.** Teichmüller distance satisfies the triangle inequality.

**How the definition helps.** Dilatation is submultiplicative, K(g∘f) ≤ K(g)K(f), and the logarithm turns this product bound into the sum the triangle inequality needs (our own). Compose maps whose dilatations approach the two infima and pass to the limit (our own).

**Wikipedia:** [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space). It says: “then the Teichmüller distance between them is by definition ½ log K.”

**Sources:** none listed.

### Marking a lattice by a basis makes the Teichmüller space of the torus the upper half-plane

**Remember:** A marked complex torus is ℂ/Λ with an oriented lattice basis (ω<sub>1</sub>, ω<sub>2</sub>), and torus Teichmüller space classifies these up to basis-preserving holomorphic isomorphisms.

*True by definition.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 14H52, 32G15. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A marked complex torus is a quotient ℂ/Λ of the complex plane by a lattice Λ, together with an oriented basis (ω<sub>1</sub>, ω<sub>2</sub>) of Λ. The basis is the same thing as an identification, up to isotopy, of the standard torus ℝ<sup>2</sup>/ℤ<sup>2</sup> with ℂ/Λ. The Teichmüller space of the torus is the set of marked complex tori up to holomorphic isomorphisms that carry one basis to the other.

**Problem.** The Teichmüller space of the torus is the upper half-plane ℍ: every marked complex torus is ℂ/(ℤ + τℤ) with basis (1, τ) for exactly one τ with Im τ &gt; 0. Unmarked complex tori correspond to the points of the quotient ℍ/SL(2, ℤ).

**How the definition helps.** An isomorphism of complex tori lifts to a map z ↦ λz + c of ℂ, so dividing by ω<sub>1</sub> brings the basis to (1, τ) with τ = ω<sub>2</sub>/ω<sub>1</sub>, and τ is the only freedom left (our own). The orientation puts τ in ℍ. Without the basis, one must also identify τ with (aτ + b)/(cτ + d) for integer matrices of determinant 1 and find a fundamental domain. The work moves into the uniformization theorem, which shows that every complex structure on the torus is some ℂ/Λ (our own).

**Wikipedia:** [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Riemann surface](https://en.wikipedia.org/wiki/Riemann_surface). It says: “Then we have a bijection: ℍ → T(𝕋<sup>2</sup>), τ ↦ (ℂ/(ℤ + τℤ), (x, y) ↦ x + τy) and thus the Teichmüller space of 𝕋<sup>2</sup> is ℍ.”

**Sources:**

- [Yoichi Imayoshi and Masahiko Taniguchi, An Introduction to Teichmüller Spaces, Springer (1992)](https://doi.org/10.1007/978-4-431-68174-8)

### Markings give moduli by quotient

**Remember:** Teichmüller space classifies Riemann surfaces marked from closed Σ up to marking-isotopic holomorphic maps, acted on by the mapping class group of Σ up to isotopy.

*True by definition.* MSC 30F60 (Teichmüller theory for Riemann surfaces). arXiv math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A point of Teichmüller space is a Riemann surface with a marking, an orientation-preserving homeomorphism from a fixed closed oriented surface Σ. Two marked surfaces are the same point when a holomorphic isomorphism carries one marking to the other up to isotopy. The mapping class group, the orientation-preserving homeomorphisms of Σ up to isotopy, acts by changing the marking.

**Problem.** In genus at least two, the quotient of Teichmüller space by the mapping class group is the moduli space of compact Riemann surfaces. The moduli space is the set of compact Riemann surfaces of that genus up to holomorphic isomorphism.

**How the definition helps.** Changing the marking by a mapping class makes any holomorphic isomorphism respect the markings (our own). So two points share an orbit exactly when their surfaces are isomorphic (our own). The deeper theorem gives each point a neighborhood modeled on a ball modulo a finite group, so the quotient is an orbifold (our own).

**nLab:** [Teichmüller theory](https://ncatlab.org/nlab/show/Teichm%C3%BCller+theory). It says: “Hence the Riemann moduli space is the orbifold quotient of Teichmüller space by the mapping class group of Σ.”

**Sources:** none listed.

### Naming marked surfaces by quadratic differentials makes Teichmüller space a ball

**Remember:** For holomorphic quadratic differential q on genus g ≥ 2 surface X with 0 &lt; ∫<sub>X</sub> \|q\| = ‖q‖ &lt; 1, Teichmüller deformation X<sub>q</sub> solves ∂w/∂z̄ = (‖q‖·conj(q)/\|q\|) ∂w/∂z.

*True by definition. Confidence: medium.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 30C75, 30F30. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let Q(X) be the space of holomorphic quadratic differentials q = q(z) dz<sup>2</sup> on a closed Riemann surface X of genus g ≥ 2, with norm ‖q‖ = ∫<sub>X</sub> \|q\|. For 0 &lt; ‖q‖ &lt; 1 the Teichmüller deformation X<sub>q</sub> is the surface X with a new complex structure: its holomorphic coordinates w satisfy ∂w/∂z̄ = μ ∂w/∂z with Beltrami coefficient μ = ‖q‖·conj(q)/\|q\|, where conj is complex conjugation. In a coordinate ζ with q = dζ<sup>2</sup>, the identity map X → X<sub>q</sub> stretches the real direction by 1 + ‖q‖ and the imaginary direction by 1 − ‖q‖; such a map is called a Teichmüller map.

**Problem.** The map q ↦ X<sub>q</sub>, with X<sub>q</sub> marked by the identity map and 0 sent to X, is a homeomorphism from the open unit ball of Q(X) onto Teichmüller space, the space of marked Riemann surfaces of genus g. So Teichmüller space of genus g ≥ 2 is homeomorphic to an open ball in ℝ<sup>6g−6</sup>.

**How the definition helps.** When quadratic differentials name the points, the parameter space is already the open unit ball of a complex vector space of dimension 3g − 3, and no coordinates from hyperbolic geometry, such as lengths and twists, are needed (our own). The work moves into Teichmüller's theorem. Existence says that every isotopy class of maps from X contains a Teichmüller map, so every point is some X<sub>q</sub>; uniqueness says that the Teichmüller map is the only map of least dilatation in its class, so the point determines q (our own summary). The remaining step, that the bijection is continuous in both directions, is part of Teichmüller's theorem as proved by Ahlfors and Bers (our own).

**Wikipedia:** [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Oswald Teichmüller](https://en.wikipedia.org/wiki/Oswald_Teichm%C3%BCller), [Quadratic differential](https://en.wikipedia.org/wiki/Quadratic_differential). It says: “Teichmüller's theorem states that between two marked Riemann surfaces (X, g) and (Y, h) there is always a unique quasiconformal mapping X → Y in the isotopy class of h∘g<sup>−1</sup> which has minimal dilatation. This map is called a Teichmüller mapping.”

**Sources:**

- [Lars V. Ahlfors, On quasiconformal mappings, Journal d'Analyse Mathématique 3 (1953) 1–58](https://doi.org/10.1007/BF02803585)

### Real-valued twists make a Dehn twist a translation of Teichmüller space

**Remember:** Fenchel–Nielsen coordinates on marked hyperbolic surfaces assign a length ℓ<sub>i</sub> and twist τ<sub>i</sub> to each pants-cutting curve γ<sub>i</sub>, where the marking lifts τ<sub>i</sub> from mod ℓ<sub>i</sub> to ℝ.

*True by definition.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 57K20. arXiv math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A point of Teichmüller space is a hyperbolic surface M with a marking, a diffeomorphism from a fixed model surface S to M up to isotopy. Fenchel–Nielsen coordinates describe the point by a length ℓ<sub>i</sub> and a twist τ<sub>i</sub> for each curve γ<sub>i</sub> of a pants decomposition, a set of disjoint curves that cut S into spheres with three holes. The hyperbolic surface alone fixes τ<sub>i</sub> only up to multiples of ℓ<sub>i</sub>; the marking makes τ<sub>i</sub> a real number.

**Problem.** The Dehn twist about γ<sub>i</sub>, which cuts the surface along γ<sub>i</sub> and glues it back after one full turn, acts on Teichmüller space by τ<sub>i</sub> ↦ τ<sub>i</sub> ± ℓ<sub>i</sub> and fixes all other Fenchel–Nielsen coordinates. So a Dehn twist has infinite order in the mapping class group, the group of diffeomorphisms of S up to isotopy, and no nonzero power of it fixes a point of Teichmüller space.

**How the definition helps.** One full turn along γ<sub>i</sub> gives back the same hyperbolic surface but changes the marking by the Dehn twist, so the real twist coordinate records exactly this change. The sign depends on the orientation convention (our own remark). The statements on the order and on fixed points are our own; they hold because ℓ<sub>i</sub> is positive. The work went into the proof that the real-valued twist is well defined and continuous, by analytic continuation or by a geometric construction.

**Wikipedia:** [Pair of pants (mathematics)](https://en.wikipedia.org/wiki/Pair_of_pants_%28mathematics%29), [Fenchel–Nielsen coordinates](https://en.wikipedia.org/wiki/Fenchel%E2%80%93Nielsen_coordinates), [Dehn twist](https://en.wikipedia.org/wiki/Dehn_twist). It says: “One can refine the definition (using either analytic continuation or geometric techniques) to obtain twist parameters valued in ℝ (roughly, the point is that when one makes a full turn one changes the point in Teichmüller space by precomposing f with a Dehn twist around γ<sub>i</sub>).”

**Sources:**

- [Yoichi Imayoshi and Masahiko Taniguchi, An Introduction to Teichmüller Spaces, Springer (1992)](https://doi.org/10.1007/978-4-431-68174-8)
- [Benson Farb and Dan Margalit, A Primer on Mapping Class Groups, Princeton University Press (2012)](https://doi.org/10.1515/9781400839049)

### Right-angled hexagons make three cuff lengths determine a hyperbolic pair of pants

**Remember:** A hyperbolic pair of pants is a curvature −1 three-holed sphere with closed geodesic cuffs, whose three shortest cuff-to-cuff seams cut it into two right-angled hyperbolic hexagons.

*True by definition.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 51M10, 57K20. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A hyperbolic pair of pants is a sphere with three holes that carries a metric of constant curvature −1 in which the three boundary circles, called cuffs, are closed geodesics, that is, closed curves that are locally shortest. Its seams are the three shortest arcs that join the cuffs in pairs; each seam meets its two cuffs at right angles. The seams cut the pants into two hyperbolic hexagons whose six angles are right angles.

**Problem.** For every three positive numbers there is a hyperbolic pair of pants whose cuffs have these lengths, and it is unique up to isometry. When a length is allowed to be zero, the cuff becomes a cusp, an infinitely long thin end, and the sphere with three punctures has exactly one complete hyperbolic metric of finite area.

**How the definition helps.** A right-angled hexagon is fixed up to isometry by the lengths of three alternate sides, and every three positive lengths occur. The two hexagons share the three seams, so they are isometric, and each one contains half of every cuff (our own step). So the pants are the double of the hexagon whose alternate sides are half the cuff lengths. The work went into the existence and uniqueness of the seams and into the hexagon lemma, which is trigonometry in the hyperbolic plane.

**Wikipedia:** [Pair of pants (mathematics)](https://en.wikipedia.org/wiki/Pair_of_pants_%28mathematics%29). It says: “So we see that the pair of pants is the double of a right-angled hexagon along alternate sides. Since the isometry class of the hexagon is also uniquely determined by the lengths of the remaining sides, the classification of pants follows from that of hexagons.”

**Sources:**

- [John G. Ratcliffe, Foundations of Hyperbolic Manifolds, second edition, Graduate Texts in Mathematics 149, Springer (2006)](https://doi.org/10.1007/978-0-387-47322-2)
- [Werner Fenchel and Jakob Nielsen, Discontinuous Groups of Isometries in the Hyperbolic Plane, edited by Asmus L. Schmidt, de Gruyter (2003)](https://doi.org/10.1515/9783110891355)

### Schwarzian derivatives make Teichmüller space an open set of quadratic differentials

**Remember:** The Bers embedding coordinates deformed genus g ≥ 2 surface ℍ/Γ by S(f) = (f″/f′)′ − ½(f″/f′)<sup>2</sup> on the lower half-plane, where sphere map f solves f<sub>z</sub>̄ = μ f<sub>z</sub> with μ = 0 there.

*True by definition.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 32G15. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Bers embedding gives a coordinate to each point of the Teichmüller space of a closed surface of genus g ≥ 2, the space of complex structures on the surface up to diffeomorphisms isotopic to the identity. Write a base surface as ℍ/Γ for a group Γ of Möbius maps of the upper half-plane ℍ, and let f be the homeomorphism of the sphere that solves the Beltrami equation f<sub>z</sub>̄ = μ f<sub>z</sub>, where μ is a Γ-invariant function on ℍ that describes the new complex structure and μ = 0 on the lower half-plane. The coordinate is the Schwarzian derivative S(f) = (f″/f′)′ − ½(f″/f′)<sup>2</sup> of f on the lower half-plane, where f is holomorphic.

**Problem.** The Bers embedding maps the Teichmüller space of genus g ≥ 2 injectively onto an open subset of the complex vector space of holomorphic quadratic differentials φ(z) dz<sup>2</sup> on the mirror image of the base surface, a space of dimension 3g − 3. So Teichmüller space is a complex manifold of dimension 3g − 3 with a single chart.

**How the definition helps.** The Schwarzian derivative ignores a Möbius map applied after f, and it gains the factor (γ′)<sup>2</sup> when a Möbius map γ is applied before f (our own). For γ in Γ the map f∘γ∘f<sup>−1</sup> is a Möbius map, so φ = S(f) satisfies φ(γ(z))·γ′(z)<sup>2</sup> = φ(z), which is the rule for a quadratic differential on the quotient surface (our own). The complex structure is then that of the vector space, and no charts need to be glued. The work moves into the measurable Riemann mapping theorem of Ahlfors and Bers, into the proof that the map is injective, and into the proof that its image is open (our own).

**Wikipedia:** [Schwarzian derivative](https://en.wikipedia.org/wiki/Schwarzian_derivative), [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Bers slice](https://en.wikipedia.org/wiki/Bers_slice). It says: “In this way, the Teichmüller space of S is realized as an open subspace of the finite-dimensional complex vector space of quadratic differentials on S.”

**Sources:**

- [Lipman Bers, Spaces of Riemann surfaces as bounded domains, Bulletin of the American Mathematical Society 66 (1960) 98–103](https://doi.org/10.1090/S0002-9904-1960-10415-6)
- [Lars Ahlfors and Lipman Bers, Riemann's mapping theorem for variable metrics, Annals of Mathematics 72 (1960) 385–404](https://doi.org/10.2307/1970141)
- [Lars Ahlfors and Georges Weill, A uniqueness theorem for Beltrami equations, Proceedings of the American Mathematical Society 13 (1962) 975–978](https://doi.org/10.1090/S0002-9939-1962-0148896-1)

### The Kraus–Nehari bound on Schwarzian derivatives makes Teichmüller space a bounded domain

**Remember:** For genus g ≥ 2, the Bers embedding sends Teichmüller space to Schwarzians S(f) of half-plane univalent f, measured on the disk by ‖φ‖ = sup (1 − \|z\|<sup>2</sup>)<sup>2</sup> \|φ(z)\|.

*True by definition.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 30C55, 32G15. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Bers embedding records a point of Teichmüller space, which is a Riemann surface of genus g ≥ 2 identified up to isotopy with a reference surface, by the Schwarzian derivative S(f) = (f″/f′)′ − ½(f″/f′)<sup>2</sup> of a univalent function f, that is, an injective holomorphic function on a half-plane. After a Möbius map carries the half-plane to the unit disc, the size of a Schwarzian derivative φ is the norm ‖φ‖ = sup (1 − \|z\|<sup>2</sup>)<sup>2</sup> \|φ(z)\|, which does not depend on the Möbius map chosen.

**Problem.** Every point in the image of the Bers embedding has norm at most 6. So the Teichmüller space of genus g ≥ 2 is biholomorphic to a bounded domain in ℂ<sup>3g−3</sup>, and every holomorphic map from ℂ into Teichmüller space is constant.

**How the definition helps.** Each function f in the Bers embedding is injective and holomorphic on the lower half-plane, because it is a homeomorphism of the sphere with μ = 0 there, so the Kraus–Nehari inequality bounds its Schwarzian derivative in one step. Liouville's theorem then makes every holomorphic map from ℂ into the bounded image constant (our own). The work moves into the Kraus–Nehari inequality, which comes from the area theorem for univalent functions (our own), and into the theorem that the Bers embedding is an injective holomorphic map onto an open set.

**Wikipedia:** [Schwarzian derivative](https://en.wikipedia.org/wiki/Schwarzian_derivative), [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Bers slice](https://en.wikipedia.org/wiki/Bers_slice). It says: “If f is a holomorphic function on the unit disc, D, then W. Kraus (1932) and Nehari (1949) proved that a necessary condition for f to be univalent is \|S(f)\| ≤ 6(1 − \|z\|<sup>2</sup>)<sup>−2</sup>.”

**Sources:**

- [Zeev Nehari, The Schwarzian derivative and schlicht functions, Bulletin of the American Mathematical Society 55 (1949) 545–551](https://doi.org/10.1090/S0002-9904-1949-09241-8)
- [Lipman Bers, Spaces of Riemann surfaces as bounded domains, Bulletin of the American Mathematical Society 66 (1960) 98–103](https://doi.org/10.1090/S0002-9904-1960-10415-6)

### A countable base makes Riemann surfaces metrizable

**Remember:** A Riemann surface is a connected Hausdorff space with complex charts, holomorphic overlaps, and a countable open base.

*True by definition.* MSC 30F99 (Riemann surfaces), 54E35. arXiv math.CV, math.GN. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Here a Riemann surface is a connected Hausdorff space with complex charts whose coordinate changes are holomorphic. Its topology must have a countable base, a countable family of open sets whose unions give every open set.

**Problem.** Every Riemann surface is metrizable. This means its open sets can be obtained from a distance function.

**How the definition helps.** The charts make the space locally compact Hausdorff, hence regular, so Urysohn's metrization theorem gives a metric from the countable base (our own argument). Under the convention without a countable base, Radó's theorem supplies one.

**Wikipedia:** [Radó's theorem (Riemann surfaces)](https://en.wikipedia.org/wiki/Rad%C3%B3%27s_theorem_%28Riemann_surfaces%29). It says: “states that every connected Riemann surface is second-countable (has a countable base for its topology).”

**Paper or page:** [Riemann Surface is Metrizable](https://proofwiki.org/wiki/Riemann_Surface_is_Metrizable). It says: “A Riemann surface is metrizable.”

**Sources:** none listed.

### Uniform separation prevents incompatible interpolation

**Remember:** A sequence in the unit disk is uniformly separated when each point's product of pseudohyperbolic distances to the rest stays ≥ δ &gt; 0.

*Makes the theorem clean to state or prove.* MSC 30H05 (Spaces of bounded analytic functions of one complex variable). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A sequence (zₙ) in the unit disk is uniformly separated if some δ &gt; 0 satisfies ∏ₘ≠ₙ d(zₙ,zₘ) ≥ δ for every n. Here d(z,w) = \|(z−w)/(1−w̄z)\| is the pseudohyperbolic distance. So no point is crowded by the others, even when all their distances are multiplied together.

**Problem.** Call (zₙ) interpolating if every bounded sequence (wₙ) has a bounded holomorphic f on the disk with f(zₙ) = wₙ for all n. A sequence in the disk is interpolating exactly when it is uniformly separated.

**How the definition helps.** Carleson's interpolation theorem gives the equivalence, and uniform separation is the condition it names (our own). It excludes crowding pairs such as 1−2⁻ⁿ and 1−2⁻ⁿ+4⁻ⁿ for n ≥ 2 (our own). Assigning 0 and 1 on each pair contradicts Schwarz–Pick for any bounded interpolant, after rescaling it into the disk (our own).

**Paper or page:** [Random Interpolating Sequences in the Polydisc and the Unit Ball](https://arxiv.org/abs/2012.05381v4). It says: “A sequence Z in 𝔻 is uniformly separated if and only if it is weakly separated and the measure μ<sub>Z</sub> := ∑ₙ∈ℕ (1 − \|zₙ\|²) δ<sub>z</sub>ₙ is a Carleson measure for H²(𝔻).”

**Sources:**

- [Lennart Carleson, An Interpolation Problem for Bounded Analytic Functions](https://doi.org/10.2307/2372840)

### Boundary modulus determines outer functions

**Remember:** An outer function is exp(H) where H is holomorphic on the disk and Re H is the Poisson integral of log φ for circle φ &gt; 0 a.e. with log φ integrable.

*Rules out counterexamples.* MSC 30H10 (Hardy spaces). arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** An outer function is exp(H), where H is holomorphic on the disk and Re H is the Poisson integral of log φ. Here φ is positive almost everywhere on the unit circle, with log φ integrable.

**Problem.** Two outer functions on the disk with equal boundary modulus almost everywhere differ by a constant of modulus one. The statement fails for zero-free bounded holomorphic functions in general.

**How the definition helps.** The Poisson integral of log φ has radial limit log φ almost everywhere, so φ is the boundary modulus of the outer function (our own). Equal boundary moduli therefore give the same Re H, so the exponents differ by an imaginary constant and the functions by a constant phase (our own). The zero-free bounded function exp(−(1+z)/(1−z)) is nonconstant but has boundary modulus 1 almost everywhere, like the constant 1 (our own).

**Wikipedia:** [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “some positive measurable function φ on the unit circle such that log(φ) is integrable on the circle”

**Sources:** none listed.

### Disk covers test Hardy membership

**Remember:** A holomorphic disk function belongs to the Hardy space for p &gt; 0 when \|f\|ᵖ is bounded above by a harmonic function.

*True by definition. Confidence: medium.* MSC 30H10 (Hardy spaces). arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A holomorphic disk function f is in the Hardy space with exponent p &gt; 0 when \|f\|ᵖ has a harmonic majorant, a harmonic function above it. This is equivalent to the usual definition by bounded circular means of \|f\|ᵖ (our own).

**Problem.** Let π map the disk onto a plane domain as a holomorphic covering, meaning it has separate inverse branches over each small neighborhood. At fixed p &gt; 0, every holomorphic disk map into that domain belongs to the Hardy space exactly when π does.

**How the definition helps.** A harmonic majorant pulls back along holomorphic maps (our own). If harmonic u ≥ \|π\|ᵖ, each map f into the domain lifts as f = π∘g, and harmonic u∘g ≥ \|f\|ᵖ (our own). The lift exists because the disk is simply connected, and π itself gives the converse (our own).

**Paper or page:** [The Hardy number and the Bergman number of a planar domain are equal](https://arxiv.org/abs/2409.09150v2). It says: “Let D ⊂ ℂ be a hyperbolic domain with universal covering map f<sub>D</sub> : 𝔻 → D. Then, for all α &gt; −1, h(D) = h(f<sub>D</sub>)”

**Sources:**

- [Dimitrios Betsakos, Francisco J. Cruz-Zamorano, The Hardy number and the Bergman number of a planar domain are equal (2024)](https://arxiv.org/abs/2409.09150v2)

### Inner factors preserve Hardy norms

**Remember:** An inner function is bounded and holomorphic on the disk with radial modulus 1 a.e., and for 1 ≤ p &lt; ∞ the Hᵖ norm is the pth root of sup circular \|f\|ᵖ means.

*True by definition.* MSC 30H10 (Hardy spaces). arXiv math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An inner function is a bounded holomorphic disk function whose radial boundary values have modulus one almost everywhere. For 1 ≤ p &lt; ∞, the Hardy norm of f is the pth root of the supremum of its circular means of \|f\|ᵖ.

**Problem.** Multiplying by any inner function preserves every Hardy norm with 1 ≤ p &lt; ∞.

**How the definition helps.** An inner function I has \|If\| = \|f\| almost everywhere on the circle, and the Hardy norm equals the Lᵖ norm of the radial boundary values (our own). So multiplying by I leaves the norm unchanged (our own). The product is still holomorphic with bounded circular means, because I is bounded, so it lies in the space (our own).

**Wikipedia:** [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “exists for almost all θ and its modulus is equal to 1 a.e.”

**Sources:** none listed.

### Modulus fixes normalized outer functions

**Remember:** An outer function is c·exp(H) with \|c\| = 1, H holomorphic on the disk, Im H(0) = 0, and Re H the Poisson integral of log φ for positive φ with log φ integrable.

*Rules out counterexamples.* MSC 30H10 (Hardy spaces), 30J05. arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** An outer function is c·exp(H), where \|c\| = 1 and H is holomorphic on the disk with Im H(0) = 0. The real part Re H is the Poisson integral of log φ (our own). Here φ is a positive function on the unit circle with log φ integrable.

**Problem.** Two outer functions with the same radial boundary modulus almost everywhere differ only by a constant of modulus one. If both are positive at zero, they agree.

**How the definition helps.** The Poisson boundary theorem makes φ the radial boundary modulus, so equal moduli give the same H and only c can differ (our own). Positivity at zero forces c = 1 in both, because exp(H(0)) is positive (our own). Without outerness, 1 and z have equal boundary modulus but differ inside the disk (our own).

**Wikipedia:** [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “for some complex number c with \|c\| = 1, and some positive measurable function φ on the unit circle such that log(φ) is integrable on the circle.”

**Sources:** none listed.

### Nonnegative modes bound Hardy evaluation

**Remember:** H² consists of analytic functions ∑ₙ≥₀ aₙzⁿ on the unit disk with square-summable coefficients and norm √(∑ₙ≥₀ \|aₙ\|²).

*True by definition.* MSC 30H10 (Hardy spaces), 42A16. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** H² consists of the analytic functions f(z) = ∑ₙ≥₀ aₙzⁿ on the unit disk with square-summable coefficients, normed by √(∑ₙ≥₀ \|aₙ\|²) (our own). Equivalently, it consists of the boundary functions in L² of normalized circle measure whose negative Fourier coefficients vanish.

**Problem.** For \|z\| &lt; 1, the evaluation functional f ↦ f(z) on H² has norm 1/√(1 − \|z\|²).

**How the definition helps.** Evaluation at z pairs the coefficients with the sequence zⁿ, since f(z) = ∑ₙ≥₀ aₙzⁿ (our own). Cauchy–Schwarz bounds it by √(∑ₙ≥₀ \|z\|²ⁿ) = 1/√(1 − \|z\|²) on unit vectors (our own). Coefficients proportional to the conjugates of zⁿ attain equality (our own).

**Wikipedia:** [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “the associated holomorphic function f of Hᵖ is given by f(z)=∑ₙ₌₀∞ aₙ zⁿ, \|z\| &lt; 1.”

**Sources:** none listed.

### Inner multipliers preserve Hardy norms

**Remember:** An inner function is bounded and holomorphic on the disk with radial modulus 1 a.e., and the H² norm is √(sup of circular \|f\|² means).

*Rules out counterexamples.* MSC 30J05 (Inner functions of one complex variable), 30H10. arXiv math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An inner function is a bounded holomorphic disk function whose radial boundary values have modulus one almost everywhere. The H² norm of f is the square root of the supremum of its circular means of \|f\|².

**Problem.** Multiplication by an inner function preserves the H² norm.

**How the definition helps.** An inner function I has \|If\| = \|f\| almost everywhere on the circle, and the H² norm equals the L² norm of the radial boundary values (our own). So multiplication by I leaves the norm unchanged (our own). A bounded multiplier without unit boundary modulus, such as the constant 1/2, halves the norm instead (our own).

**Wikipedia:** [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “and its modulus is equal to 1 a.e.”

**Sources:** none listed.

### Disk quotients lower Blaschke degree

**Remember:** The hyperbolic difference quotient of holomorphic f at w is M(f(w), f(z))/M(w, z), where M(a, z) = (z−a)/(1−āz) sends a to 0 and d factors times \|c\|=1 form a Blaschke product.

*True by definition.* MSC 30J10 (Blaschke products), 30C80. arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The hyperbolic difference quotient of a holomorphic disk map f at w is M(f(w), f(z))/M(w, z), extended to z = w by its limit. Here M(a,z) = (z − a)/(1 − āz) is the disk automorphism sending a to zero. A finite Blaschke product of degree d is a constant of modulus one times d factors M(a,z).

**Problem.** For d ≥ 1, the hyperbolic difference quotient of a degree-d finite Blaschke product is a finite Blaschke product of degree d − 1.

**How the definition helps.** Composing with M(f(w), ·) gives a Blaschke product of the same degree d (Abate), and it vanishes at w. So it contains the factor M(w,z), and dividing removes exactly that factor (our own). The ordinary difference f(z) − f(w) need not keep unit modulus on the circle (our own).

**Paper or page:** [Multipoint Julia theorems](https://arxiv.org/abs/2101.03559v1). It says: “then B ∘ γ and γ ∘ B are still Blaschke products of the same degree d.”

**Sources:** none listed.

### Normalized Blaschke products converge

**Remember:** For a ≠ 0 in the unit disk, the normalized Blaschke factor bₐ(z) = (\|a\|/a)(a − z)/(1 − āz) vanishes only at a and satisfies bₐ(0) = \|a\| &gt; 0.

*Rules out counterexamples.* MSC 30J10 (Blaschke products). arXiv math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a nonzero point a of the unit disk, the normalized Blaschke factor is bₐ(z) = (\|a\|/a)(a − z)/(1 − āz). It vanishes only at a, and its phase is fixed by bₐ(0) = \|a\| &gt; 0.

**Problem.** For nonzero disk points a with ∑(1 − \|a\|) finite, the product of the factors bₐ converges uniformly on compact subsets. Its zeros are exactly these points, counted with repetition.

**How the definition helps.** The normalization gives \|1 − bₐ\| ≤ C(1 − \|a\|) on each smaller disk, with C depending only on the disk (our own). These bounds are summable when ∑(1 − \|a\|) is finite, so the infinite-product convergence theorem gives a holomorphic limit with no extra zeros (our own). Without the normalization, taking −bₐ for every factor makes the partial products alternate in sign at the center (our own).

**Wikipedia:** [Blaschke product](https://en.wikipedia.org/wiki/Blaschke_product). It says: “The Blaschke product B(z) defines a function analytic in the open unit disc and vanishing exactly at the points aₙ, with multiplicity counted.”

**Sources:** none listed.

### The three-point definition makes inverses of quasisymmetric maps quasisymmetric

**Remember:** A homeomorphism f is η-quasisymmetric for an increasing homeomorphism η on \[0, ∞) when d(f(x), f(y))/d(f(x), f(z)) ≤ η(d(x, y)/d(x, z)) for all distinct x, y, z.

*True by definition.* MSC 30L10 (Quasiconformal mappings in metric spaces), 30C65. arXiv math.MG, math.CV. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Let η be an increasing homeomorphism of \[0, ∞) onto itself. A homeomorphism f between metric spaces is η-quasisymmetric if d(f(x), f(y))/d(f(x), f(z)) ≤ η(d(x, y)/d(x, z)) for all distinct points x, y, z. This condition on all triples replaces the metric definition of a quasiconformal map, which only bounds how far the images of very small spheres are from round.

**Problem.** The inverse of an η-quasisymmetric homeomorphism is η′-quasisymmetric, with η′(t) = 1/η⁻¹(1/t). An η<sub>1</sub>-quasisymmetric map followed by an η<sub>2</sub>-quasisymmetric map is (η<sub>2</sub> ∘ η<sub>1</sub>)-quasisymmetric.

**How the definition helps.** Apply the inequality to the triple (x, z, y) and solve for d(x, y)/d(x, z); this gives the bound for the inverse in one line, and the composition rule is just as direct (our own). The definition of quasiconformal maps by very small spheres gives neither fact directly (our own). The work went into the theorem that a K-quasiconformal map between Euclidean domains is η-quasisymmetric on each ball B(x, r) for which B(x, 2r) lies in the domain, with η depending only on K and the dimension (our own).

**Wikipedia:** [Quasisymmetric map](https://en.wikipedia.org/wiki/Quasisymmetric_map). It says: “If f: X→Y is an invertible η-quasisymmetric map as above, then its inverse map is η′-quasisymmetric, where η′(t) = 1/η⁻¹(1/t).”

**Sources:**

- [P. Tukia, J. Väisälä, Quasisymmetric embeddings of metric spaces, Annales Academiae Scientiarum Fennicae Series A I Mathematica 5 (1980), 97–114](https://doi.org/10.5186/aasfm.1980.0531)

### Disjoint prime blocks factor moments

**Remember:** A Dirichlet polynomial is a finite sum A(s) = ∑ a(n) n⁻ˢ, supported on primes P when n's prime factors stay in P, with mean square averaging \|A(½+it)\|² on \[T, 2T\].

*Rules out counterexamples.* MSC 30B50 (Dirichlet series, exponential series and other series in one complex variable). arXiv math.NT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Dirichlet polynomial is a finite sum A(s) = ∑ a(n) n⁻ˢ over positive integers n. It is supported on a set of primes if a(n) = 0 unless every prime divisor of n lies in the set. Its mean square M(A) is the average of \|A(½+it)\|² over T ≤ t ≤ 2T.

**Problem.** Let A₁, …, Aₖ be Dirichlet polynomials supported on pairwise disjoint sets of primes, with k fixed. If no index of the product exceeds N and N/T tends to zero, then M(∏ Aⱼ) = (1 + O(N/T)) ∏ M(Aⱼ).

**How the definition helps.** Each index of the product splits uniquely among the disjoint prime sets, so the sum of squared coefficients factors exactly. The Dirichlet polynomial mean value theorem turns these sums into the time averages, with the stated error. Our own counterexample: two copies of 1 + √2·2⁻ˢ each have limiting mean square 2, but their product has 6, not 4.

**Paper or page:** [Freezing transition and moments of moments of the Riemann zeta function](https://arxiv.org/abs/2301.10634). It says: “such that aⱼ(n) vanishes unless n is composed of primes in Iⱼ.”

**Sources:**

- [Michael J. Curran, Freezing transition and moments of moments of the Riemann zeta function](https://arxiv.org/abs/2301.10634)

### Hardy spaces of Dirichlet series do not depend on the chosen group

**Remember:** A λ-Dirichlet group maps ℝ densely via continuous β into compact abelian G with χₙ(β(t)) = exp(−iλₙt), and ℋₚ(λ) takes Lᵖ(G) functions Fourier-supported on (χₙ) with norm ‖f‖ₚ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 30B50 (Dirichlet series, exponential series and other series in one complex variable), 42B30, 43A25. arXiv math.FA, math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A λ-Dirichlet group for a frequency sequence λ = (λₙ) is a compact abelian group G with a continuous homomorphism β from ℝ onto a dense subgroup. Each λₙ must have a character χₙ of G with χₙ(β(t)) = exp(−iλₙt) for all real t. The Hardy space ℋₚ(λ) holds the series ∑ aₙ exp(−λₙs) for which some f in Lᵖ(G) has Fourier coefficients aₙ at χₙ and zero elsewhere, normed by ‖f‖ₚ.

**Problem.** For 1 ≤ p ≤ ∞ and a frequency sequence λ, every λ-Dirichlet group gives the same space ℋₚ(λ). For λₙ = log n, the infinite torus realizes this space isometrically as its Hardy space.

**How the definition helps.** The characters pick out the same frequencies in every such group, and the independence theorem for Dirichlet groups identifies the Hardy spaces isometrically. For λₙ = log n, unique prime factorization makes each n a monomial in the coordinates of the infinite torus (our own). These monomials are exactly the Hardy spectrum of that torus (our own).

**Paper or page:** [Hardy spaces of general Dirichlet series - a survey](https://arxiv.org/abs/1902.02073v1), [Hardy spaces of general Dirichlet series - a survey](https://arxiv.org/abs/1902.02073v1). It says: “ℋₚ(λ) is independent of the chosen λ-Dirichlet group G.”

**Sources:**

- [Andreas Defant, Ingo Schoolmann, Hardy spaces of general Dirichlet series - a survey, arXiv:1902.02073 (2019), Banach Center Publ. 119 (2019) 123–149](https://arxiv.org/abs/1902.02073v1)

### A cross-ratio form of quasisymmetry reduces quasiconformality of the Douady–Earle extension to one point

**Remember:** A circle homeomorphism is quasi-Möbius if image cross-ratios have modulus at most c\|cross-ratio\|<sup>d</sup>, and its Douady–Earle extension is a Möbius-equivariant disc diffeomorphism.

*True by definition. Confidence: medium.* MSC 30C62 (Quasiconformal mappings in the complex plane), 30F60. arXiv math.CV. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A homeomorphism f of the unit circle is quasi-Möbius if there are constants c, d &gt; 0 with \|(f(z<sub>1</sub>), f(z<sub>2</sub>); f(z<sub>3</sub>), f(z<sub>4</sub>))\| ≤ c·\|(z<sub>1</sub>, z<sub>2</sub>; z<sub>3</sub>, z<sub>4</sub>)\|<sup>d</sup> for all distinct z<sub>1</sub>, z<sub>2</sub>, z<sub>3</sub>, z<sub>4</sub>, where (z<sub>1</sub>, z<sub>2</sub>; z<sub>3</sub>, z<sub>4</sub>) = (z<sub>1</sub> − z<sub>3</sub>)(z<sub>2</sub> − z<sub>4</sub>)/((z<sub>2</sub> − z<sub>3</sub>)(z<sub>1</sub> − z<sub>4</sub>)) is the cross-ratio. On the circle this is equivalent to quasisymmetry, which bounds ratios of distances between three points in the same way. The Douady–Earle extension E(f) is an extension of f to a diffeomorphism of the disc, built so that E(g ∘ f ∘ h) = g ∘ E(f) ∘ h for all Möbius maps g, h of the disc.

**Problem.** The Douady–Earle extension of a quasisymmetric homeomorphism of the circle is quasiconformal. This means that its Beltrami coefficient μ = F<sub>z</sub>̄/F<sub>z</sub>, where F = E(f), F<sub>z</sub> = (F<sub>x</sub> − i F<sub>y</sub>)/2 and F<sub>z</sub>̄ = (F<sub>x</sub> + i F<sub>y</sub>)/2, satisfies sup \|μ\| &lt; 1 on the disc; μ vanishes exactly where the map is conformal.

**How the definition helps.** Möbius maps preserve cross-ratios, so g ∘ f ∘ h is quasi-Möbius with the same constants c and d as f, and \|μ\| at any point of the disc equals \|μ\| at the origin for another map with the same constants that fixes 1, i and −i. The maps with fixed constants that fix these three points form a compact family by the Arzelà–Ascoli theorem, and \|μ(0)\| is a continuous function on it with values below 1, because each extension is a diffeomorphism with positive Jacobian, so its supremum is below 1. The work went into the uniform Hölder estimate that gives compactness, into the positivity of the Jacobian of the extension, and into the equivalence of the quasi-Möbius and quasisymmetric conditions (Väisälä).

**Wikipedia:** [Douady–Earle extension](https://en.wikipedia.org/wiki/Douady%E2%80%93Earle_extension). It says: “Since f is a quasi-Möbius homeomorphism the compositions g<sub>1</sub> ∘ f ∘ g<sub>2</sub> with g<sub>i</sub> Möbius transformations satisfy exactly the same estimates, since Möbius transformations preserve the cross ratio.”

**Sources:**

- [Adrien Douady, Clifford J. Earle, Conformally natural extension of homeomorphisms of the circle, Acta Mathematica 157 (1986), 23–48](https://doi.org/10.1007/BF02392590)
- [Jussi Väisälä, Quasimöbius maps, Journal d'Analyse Mathématique 44 (1984), 218–234](https://doi.org/10.1007/BF02790198)

### Beltrami disks interpolate quasiconformal maps

**Remember:** A normalized quasiconformal sphere homeomorphism fixes 0, 1, ∞ with f<sub>z</sub>̄ = μf<sub>z</sub> and ess sup \|μ\| &lt; 1, while a holomorphic motion varies injections f\_λ holomorphically in λ from f₀ = id.

*Makes the theorem clean to state or prove.* MSC 30C62 (Quasiconformal mappings in the complex plane). arXiv math.CV. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A normalized quasiconformal map is an orientation-preserving homeomorphism f of the sphere that fixes 0, 1 and ∞ and satisfies f<sub>z</sub>̄ = μf<sub>z</sub> almost everywhere. Here the derivatives are weak and locally square-integrable, and the Beltrami coefficient μ is measurable with essential supremum of \|μ\| below one. A holomorphic motion is a family of injections f\_λ indexed by the unit disk, with f₀ the identity and f\_λ(z) holomorphic in λ for each z.

**Problem.** Let f be a normalized quasiconformal map whose Beltrami coefficient μ has essential supremum k &gt; 0. Then f is the map at λ = k of some holomorphic motion of the sphere.

**How the definition helps.** By the measurable Riemann mapping theorem, each Beltrami coefficient belongs to exactly one normalized quasiconformal map (our own). So the coefficients λμ/k for \|λ\| &lt; 1, which are bounded by \|λ\|, give one normalized map for each λ (our own). These maps depend holomorphically on λ, which gives the motion (our own). Uniqueness makes them the identity at 0 and the given map at k (our own).

**Paper or page:** [Holomorphic motions, dimension, area and quasiconformal mappings](https://arxiv.org/abs/2302.07743v2). It says: “If F: ℂ → ℂ is a k-quasiconformal homeomorphism, then there exists a holomorphic motion f: 𝔻 × ℂ → ℂ such that fₖ = F.”

**Sources:**

- [Holomorphic motions, dimension, area and quasiconformal mappings](https://arxiv.org/abs/2302.07743v2)

### Extending a Beltrami coefficient by zero welds two discs along a quasisymmetric map

**Remember:** A Beltrami solution is a plane homeomorphism solving f<sub>z</sub>̄ = μf<sub>z</sub> with sup \|μ\| &lt; 1; a conformal welding writes φ = f<sub>1</sub>⁻¹ ∘ f<sub>2</sub> via conformal maps to the two sides of a Jordan curve.

*True by definition.* MSC 30C62 (Quasiconformal mappings in the complex plane), 30F60. arXiv math.CV. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A Beltrami coefficient is a measurable function μ on the plane with sup \|μ\| &lt; 1; it need not be continuous. A solution of the Beltrami equation f<sub>z</sub>̄ = μf<sub>z</sub>, where f<sub>z</sub> = (f<sub>x</sub> − i f<sub>y</sub>)/2 and f<sub>z</sub>̄ = (f<sub>x</sub> + i f<sub>y</sub>)/2, is a homeomorphism of the plane with locally square-integrable weak derivatives that satisfies the equation almost everywhere. A conformal welding of a circle homeomorphism φ is a pair of conformal maps, f<sub>1</sub> on \|z\| &lt; 1 and f<sub>2</sub> on \|z\| &gt; 1, onto the two sides of a Jordan curve, with φ = f<sub>1</sub>⁻¹ ∘ f<sub>2</sub> on the circle.

**Problem.** Every quasisymmetric homeomorphism φ of the unit circle has a conformal welding. Quasisymmetric means that φ distorts the ratio of the lengths of adjacent arcs of equal length by a bounded factor.

**How the definition helps.** Extend φ to a homeomorphism F of the disc whose Beltrami coefficient F<sub>z</sub>̄/F<sub>z</sub> is bounded away from 1 in absolute value, let μ be that coefficient inside the disc and 0 outside, and let G solve the Beltrami equation for μ. Then f<sub>2</sub> = G is conformal outside the disc and f<sub>1</sub> = G ∘ F⁻¹ is conformal inside, because G and F have the same coefficient there, and f<sub>1</sub>⁻¹ ∘ f<sub>2</sub> = F = φ on the circle by construction. The work went into the measurable Riemann mapping theorem, which allows μ to jump across the circle, and into the theorem of Beurling and Ahlfors that the extension F exists (our own).

**Wikipedia:** [Conformal welding](https://en.wikipedia.org/wiki/Conformal_welding), [Beltrami equation](https://en.wikipedia.org/wiki/Beltrami_equation). It says: “Now extend μ to a Beltrami coefficient on the whole of C by setting it equal to 0 for \|z\| ≥ 1. Let G be the corresponding solution of the Beltrami equation”

**Sources:**

- [Olli Lehto, Univalent Functions and Teichmüller Spaces, Graduate Texts in Mathematics 109, Springer (1987)](https://doi.org/10.1007/978-1-4613-8652-0)
- [O. Lehto, K. I. Virtanen, Quasiconformal Mappings in the Plane, second edition, Springer (1973)](https://doi.org/10.1007/978-3-642-65513-5)

### Infima preserve Harnack bounds

**Remember:** An inf-harmonic function is the infimum of a nonempty positive harmonic family; a holomorphic motion moves points holomorphically and injectively in disk parameter λ from id.

*Makes the theorem clean to state or prove.* MSC 30C62 (Quasiconformal mappings in the complex plane). arXiv math.CV. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An inf-harmonic function is the pointwise infimum of a nonempty family of positive harmonic functions. A holomorphic motion of a set starts at the identity, moves each point holomorphically with a disk parameter λ, and keeps distinct points distinct.

**Problem.** Fix 0 &lt; ρ &lt; 1, and let d(λ) be the diameter of the moved set in a holomorphic motion of a plane set with at least two points. If d(λ) &lt; M on \|λ\| &lt; ρ, then h(λ) = log(M/d(λ)) is inf-harmonic there, so h(0)/C ≤ h(λ) ≤ Ch(0) with C = (ρ+\|λ\|)/(ρ−\|λ\|).

**How the definition helps.** Since the diameter is the supremum of pairwise distances, h is the infimum of log(M/distance) over distinct moving pairs (our own). Each of these is positive harmonic, because the moving difference is holomorphic and never zero, so Harnack gives both bounds with one C (our own). Taking infima keeps both bounds (our own).

**Paper or page:** [Holomorphic motions, dimension, area and quasiconformal mappings](https://arxiv.org/abs/2302.07743v2). It says: “the map λ ↦ log(M/diam fλ(S)) is an inf-harmonic function on D(0,ρ).”

**Sources:**

- [Holomorphic motions, dimension, area and quasiconformal mappings](https://arxiv.org/abs/2302.07743v2)

### Solving the Beltrami equation by a power series in μ makes the solution holomorphic in μ

**Remember:** With Beurling transform T(f<sub>z</sub>̄) = f<sub>z</sub> and Cauchy transform C convolving with 1/(πz), compactly supported sup \|μ\| &lt; 1 yields Beltrami solution f(z) = z + C(μ + μTμ + μTμTμ + ⋯).

*True by definition. Confidence: medium.* MSC 30C62 (Quasiconformal mappings in the complex plane), 30F60, 42B20. arXiv math.CV, math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Beurling transform T is the singular integral operator with T(f<sub>z</sub>̄) = f<sub>z</sub>, where f<sub>z</sub> = (f<sub>x</sub> − i f<sub>y</sub>)/2 and f<sub>z</sub>̄ = (f<sub>x</sub> + i f<sub>y</sub>)/2; on L² it multiplies the Fourier transform by ζ̄/ζ, so it preserves the L² norm. For a measurable μ with compact support and sup \|μ\| &lt; 1, the solution of the Beltrami equation f<sub>z</sub>̄ = μf<sub>z</sub> with f(z) − z → 0 at ∞ is defined by the Neumann series f<sub>z</sub>̄ = μ + μTμ + μTμTμ + ⋯. Then f(z) = z + C(f<sub>z</sub>̄)(z), where the Cauchy transform C is convolution with 1/(πz) and inverts ∂/∂z̄.

**Problem.** If the Beltrami coefficient μ<sub>t</sub> depends holomorphically on a complex parameter t, then for each point z the value f<sub>t</sub>(z) of the normalized solution for μ<sub>t</sub> is a holomorphic function of t (Ahlfors and Bers). This is the fact used to give Teichmüller space, the space of marked complex structures on a surface, its complex structure.

**How the definition helps.** The n-th term of the series is homogeneous of degree n in μ, and for sup \|μ\| ≤ k &lt; 1 and support in a fixed compact set the series converges in L<sup>p</sup>, uniformly in μ, for each p &gt; 2 with k·‖T‖<sub>p</sub> &lt; 1, so the sum is holomorphic in μ; the Cauchy transform is linear, so the point values f(z) are holomorphic in μ too (our own). The work went into the Calderón–Zygmund theorem that T is bounded on L<sup>p</sup> with norm tending to 1 as p tends to 2, which gives convergence in some L<sup>p</sup> with p &gt; 2 and so a continuous f. The work also went into the proof that f is a homeomorphism and into the reduction of a general μ to one with compact support (our own).

**Wikipedia:** [Beltrami equation](https://en.wikipedia.org/wiki/Beltrami_equation), [Measurable Riemann mapping theorem](https://en.wikipedia.org/wiki/Measurable_Riemann_mapping_theorem). It says: “Hence h = (I−A)⁻¹Tμ, T\*h = (I−B)⁻¹μ where the right hand sides can be expanded as Neumann series.”

**Sources:**

- [Lars Ahlfors, Lipman Bers, Riemann's mapping theorem for variable metrics, Annals of Mathematics 72 (1960), 385–404](https://doi.org/10.2307/1970141)
- [Lars V. Ahlfors, Lectures on Quasiconformal Mappings, second edition, University Lecture Series 38, American Mathematical Society (2006)](https://doi.org/10.1090/ulect/038)

### Disk differences let Schwarz–Pick iterate

**Remember:** The hyperbolic difference quotient of disk map f at v is M(f(v), f(z))/M(v, z) extended by its limit at v, where M(a, z) = (z − a)/(1 − āz) sends a to 0.

*True by definition.* MSC 30C80 (Maximum principle, Schwarz's lemma, Lindelöf principle, analogues and generalizations; subordination). arXiv math.CV. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** The hyperbolic difference quotient of a holomorphic disk map f at v is M(f(v), f(z))/M(v, z), extended to z = v by its limit. Here M(a,z) = (z − a)/(1 − āz) is the disk automorphism sending a to zero. So both base points move to zero before dividing, which is the setting of Schwarz's lemma (our own).

**Problem.** Suppose f maps the disk holomorphically into itself and is not a bijection. Its hyperbolic difference quotient at any v never increases hyperbolic distance, the disk distance with length element 2\|dz\|/(1 − \|z\|²).

**How the definition helps.** Schwarz's lemma bounds the quotient's modulus by one, strictly when f is not a bijection, so the quotient maps the disk into itself (our own). Schwarz–Pick then applies to it with no new estimate (our own).

**Paper or page:** [Multipoint Julia theorems](https://arxiv.org/abs/2101.03559v1). It says: “Then ω(f\*(z,v),f\*(w,v)) ≤ ω(z,w) for all z, v, w ∈ 𝔻.”

**Sources:**

- [Marco Abate, Multipoint Julia theorems (2021)](https://arxiv.org/abs/2101.03559v1)

### Analytic capacity zero means removable for bounded holomorphic functions

**Remember:** For compact K, analytic capacity γ(K) is sup \|lim zf(z)\| as z → ∞ over holomorphic \|f\| ≤ 1 off K with f(∞) = 0; K is removable if bounded holomorphic maps on Ω ∖ K extend to Ω.

*True by definition.* MSC 30C85 (Capacity and harmonic measure in the complex plane), 30H05. arXiv math.CV. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For a compact plane set K, call f admissible if it is holomorphic off K with \|f\| ≤ 1 and f(∞) = 0. The analytic capacity γ(K) is the supremum, over admissible f, of the absolute value of the limit of z f(z) as z → ∞. K is removable if, for every open Ω ⊃ K, each bounded holomorphic function on Ω ∖ K extends holomorphically to Ω.

**Problem.** A compact set K in the plane is removable for bounded holomorphic functions exactly when its analytic capacity γ(K) is zero.

**How the definition helps.** If K is removable, each admissible f extends to a bounded entire function, constant by Liouville, so f = 0 and γ(K) = 0 (our own). If γ(K) = 0, testing a normalized multiple of (F(z)−F(a))/(z−a) shows each bounded F off K is constant (our own). A smooth cutoff and the Cauchy transform pass from this global statement to every Ω (our own).

**Wikipedia:** [Analytic capacity](https://en.wikipedia.org/wiki/Analytic_capacity). It says: “It is easy to see that K is removable if and only if γ(K) = 0. However, analytic capacity is a purely complex-analytic concept, and much more work needs to be done in order to obtain a more geometric characterization.”

**Sources:**

- [L. Ahlfors, Bounded analytic functions, Duke Mathematical Journal 14 (1947)](https://doi.org/10.1215/S0012-7094-47-01401-4)
- [X. Tolsa, Painlevé's problem and the semiadditivity of analytic capacity, Acta Mathematica 190 (2003)](https://doi.org/10.1007/BF02393237)

### Translation coordinates make centralizers commutative

**Remember:** A Koenigs coordinate is an injective holomorphic disk map h satisfying h(φ(z)) = h(z) + 1 for a disk injection φ with no interior fixed point, and φ's centralizer commutes with it.

*Makes the theorem clean to state or prove.* MSC 30D05 (Functional equations in the complex plane, iteration and composition of analytic functions of one complex variable), 37F50. arXiv math.CV, math.DS. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A Koenigs coordinate for φ is an injective holomorphic function h on the disk with h(φ(z)) = h(z) + 1, so φ becomes translation by one. Here φ is an injective holomorphic disk self-map with no interior fixed point. Its centralizer is the set of injective holomorphic disk self-maps that commute with φ.

**Problem.** Let τ be the circle point to which the iterates of φ converge, and let λ be the limit of (1 − \|φ(rτ)\|)/(1 − r) as r increases to one. If λ &lt; 1, or λ = 1 and successive iterates of a point approach each other hyperbolically, then any two members of the centralizer commute.

**How the definition helps.** Under these hypotheses each member of the centralizer also acts as a translation in the Koenigs coordinate (our own). Translations commute, so any two members commute (our own). The work lies in proving that first step (our own).

**Paper or page:** [Centralizers of non-elliptic univalent self-maps and the embeddability problem in the unit disc](https://arxiv.org/abs/2311.04134v3). It says: “In particular, the centralizer 𝒵(φ) is abelian.”

**Sources:**

- [Centralizers of non-elliptic univalent self-maps and the embeddability problem in the unit disc, Proposition 4.3](https://arxiv.org/abs/2311.04134v3)

### Invariant Beltrami coefficients make quasiconformal conjugates of Fuchsian groups Möbius

**Remember:** For a Fuchsian group Γ of discrete Möbius maps on D, a Γ-invariant Beltrami coefficient μ on D has sup \|μ\| &lt; 1 and μ(g(z))·ḡ′(z)/g′(z) = μ(z) for every g ∈ Γ.

*True by definition.* MSC 30F40 (Kleinian groups (aspects of compact Riemann surfaces and uniformization)), 30F60, 30C62. arXiv math.CV, math.GT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let Γ be a Fuchsian group, a discrete group of Möbius maps that preserve the unit disc D. A Beltrami coefficient for Γ is a measurable function μ on D with sup \|μ\| &lt; 1 and μ(g(z))·ḡ′(z)/g′(z) = μ(z) for every g in Γ, where ḡ′(z) is the complex conjugate of g′(z). The condition says that each g pulls μ back to itself, so μ is a Beltrami differential on the Riemann surface D/Γ.

**Problem.** Extend μ by 0 outside D, and let f be a homeomorphism of the sphere with locally square-integrable weak derivatives that solves the Beltrami equation f<sub>z</sub>̄ = μf<sub>z</sub> almost everywhere (a quasiconformal map); here f<sub>z</sub> = (f<sub>x</sub> − i f<sub>y</sub>)/2 and f<sub>z</sub>̄ = (f<sub>x</sub> + i f<sub>y</sub>)/2. Then f ∘ g ∘ f⁻¹ is a Möbius map for every g in Γ, so fΓf⁻¹ is a group of Möbius maps that preserves the Jordan curve f(∂D); such a group is called quasi-Fuchsian and such a curve a quasicircle.

**How the definition helps.** The invariance of μ says that f ∘ g has the same Beltrami coefficient as f, so f ∘ g is another solution of the same Beltrami equation. Solutions are unique up to composition with a Möbius map, so f ∘ g = α(g) ∘ f with α(g) a Möbius map. The work went into the measurable Riemann mapping theorem, which gives the solution f and its uniqueness when μ is only measurable; this is needed because μ jumps across the circle (our own).

**Wikipedia:** [Quasicircle](https://en.wikipedia.org/wiki/Quasicircle), [Beltrami equation](https://en.wikipedia.org/wiki/Beltrami_equation). It says: “If g is an element of Γ, then f(g(z)) gives another solution of the Beltrami equation, so that α(g) = f∘g∘f⁻¹ is a Möbius transformation.”

**Sources:**

- [Lipman Bers, Simultaneous uniformization, Bulletin of the American Mathematical Society 66 (1960), 94–97](https://doi.org/10.1090/S0002-9904-1960-10413-2)
- [Lars Ahlfors, Lipman Bers, Riemann's mapping theorem for variable metrics, Annals of Mathematics 72 (1960), 385–404](https://doi.org/10.2307/1970141)

### Quasiconformal deformations turn the Ahlfors finiteness theorem into a parameter count

**Remember:** A quasiconformal deformation of Kleinian group Γ, a discrete sphere Möbius group, conjugates Γ by quasiconformal φ whose Beltrami coefficient μ pulls back to itself under Γ.

*True by definition. Confidence: medium.* MSC 30F40 (Kleinian groups (aspects of compact Riemann surfaces and uniformization)), 30F60, 30C62. arXiv math.CV, math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let Γ be a Kleinian group, a discrete group of Möbius maps of the Riemann sphere, and let Ω be its region of discontinuity, the open set on which Γ acts properly discontinuously. A quasiconformal deformation of Γ is a group φ∘Γ∘φ<sup>−1</sup>, where φ is a quasiconformal homeomorphism of the sphere whose Beltrami coefficient μ = (∂φ/∂z̄)/(∂φ/∂z) satisfies μ(g(z))·conj(g′(z))/g′(z) = μ(z) for all g in Γ. Such coefficients supported on Ω are the same as Beltrami coefficients on the Riemann surface Ω/Γ, that is, new complex structures on it.

**Problem.** Let Γ be a Kleinian group generated by N elements, with region of discontinuity Ω. Then Ω/Γ has finitely many components, and each is of finite type: a compact Riemann surface with finitely many points removed.

**How the definition helps.** Each deformation is again a group of Möbius maps isomorphic to Γ, so it is fixed by the images of N generators and depends on at most 3N complex parameters, while infinitely many deformable components of Ω/Γ, or one component that is not of finite type, would supply infinitely many independent deformations (our own account of the dimension count behind Ahlfors's proof; the article gives only the statement). The work moved to the measurable Riemann mapping theorem and to the theorem that different complex structures on Ω/Γ give different groups, up to a discrete ambiguity. The count does not see components with no deformations, such as spheres with three punctures, and the exclusion of infinitely many of those needed the separate arguments of Greenberg and Bers (our own).

**Wikipedia:** [Ahlfors finiteness theorem](https://en.wikipedia.org/wiki/Ahlfors_finiteness_theorem). It says: “The Ahlfors finiteness theorem states that if Γ is a finitely-generated Kleinian group with region of discontinuity Ω, then Ω/Γ has a finite number of components, each of which is a compact Riemann surface with a finite number of points removed.”

**Sources:**

- [L. V. Ahlfors, Finitely generated Kleinian groups, American Journal of Mathematics 86 (1964), 413–429](https://doi.org/10.2307/2373173)
- [L. Greenberg, On a theorem of Ahlfors and conjugate subgroups of Kleinian groups, American Journal of Mathematics 89 (1967), 56–68](https://doi.org/10.2307/2373096)
- [L. Bers, On Ahlfors' finiteness theorem, American Journal of Mathematics 89 (1967), 1078–1082](https://doi.org/10.2307/2373419)

### The Bers slice is a bounded domain, so degenerate Kleinian groups exist on its boundary

**Remember:** The Bers slice of compact genus g ≥ 2 surface X holds quasi-Fuchsian groups with Jordan limit set giving mirror X and Y, embedded via Schwarzians in quadratic differentials on X.

*True by definition. Confidence: medium.* MSC 30F40 (Kleinian groups (aspects of compact Riemann surfaces and uniformization)), 30F60, 32G15. arXiv math.GT, math.CV. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Fix a compact Riemann surface X of genus g ≥ 2. By simultaneous uniformization, each marked Riemann surface Y of genus g gives a quasi-Fuchsian group, a discrete group of Möbius maps whose limit set is a Jordan curve, with X, up to mirror image, as the quotient of one side and Y as the quotient of the other. The Bers slice of X is the set of these groups; the Schwarzian derivative, a differential operator that vanishes on Möbius maps, applied to the map that uniformizes the X side, identifies it with an open set in the vector space of holomorphic quadratic differentials on X, of complex dimension 3g − 3.

**Problem.** Singly degenerate Kleinian groups exist. These are discrete groups of Möbius maps, isomorphic to the fundamental group of a closed surface, whose domain of discontinuity is a single simply connected region, so that one of the two sides of a quasi-Fuchsian group has disappeared.

**How the definition helps.** The slice is a bounded open set in ℂ<sup>3g−3</sup>, so it has boundary points, and each boundary point is still a faithful discrete representation of the surface group in which the X side survives as an invariant simply connected region (our own summary of Bers's indirect proof). By Bers's analysis of these boundary groups, a boundary group is singly degenerate unless some element has become parabolic, that is, conjugate to the translation z ↦ z + 1, and for each element this happens only on a proper analytic subset, the zero set of trace<sup>2</sup> − 4. Countably many such subsets have real dimension at most 2(3g − 3) − 2, so they cannot cover the boundary of a bounded domain (our own). The work moved to the Kraus–Nehari bound on Schwarzian derivatives of injective functions, which makes the slice bounded, to the theorem that limits of discrete faithful groups stay discrete and faithful, and to that analysis of boundary groups.

**Wikipedia:** [Kleinian group](https://en.wikipedia.org/wiki/Kleinian_group), [Bers slice](https://en.wikipedia.org/wiki/Bers_slice). It says: “The existence of degenerate Kleinian groups was first shown indirectly by Bers, and the first explicit example was found by Jørgensen.”

**Sources:**

- [L. Bers, On boundaries of Teichmüller spaces and on Kleinian groups: I, Annals of Mathematics 91 (1970), 570–600](https://doi.org/10.2307/1970638)

### Defining Teichmüller spaces by boundary maps puts every one inside the universal Teichmüller space

**Remember:** Universal Teichmüller space T(1) holds ℝ-boundary maps of quasiconformal H-maps fixing 0, 1, ∞, and T(G) keeps those w whose conjugates w ∘ g ∘ w⁻¹ remain Möbius for g ∈ G.

*True by definition. Confidence: medium.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 32G15, 30F35. arXiv math.CV, math.GT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The universal Teichmüller space T(1) is the set of boundary maps, on the real line, of quasiconformal self-maps of the upper half-plane H that fix 0, 1 and ∞; a quasiconformal map is a homeomorphism that distorts small circles to ellipses of bounded axis ratio. For a Fuchsian group G, a discrete group of Möbius maps of H, the space T(G) is the set of boundary maps of those quasiconformal maps w for which w ∘ g ∘ w⁻¹ is again a Möbius map for every g in G.

**Problem.** The universal Teichmüller space T(1) contains the Teichmüller space T(G) of every Fuchsian group G, and it is the Teichmüller space of the trivial group. In particular the Teichmüller space of every closed Riemann surface of genus at least 2 lies inside this one space.

**How the definition helps.** With this definition T(G) is cut out of T(1) by the compatibility condition, so the inclusion holds by definition. The work went into the proof that this T(G) is the usual Teichmüller space of the surface H/G, the space of its marked complex structures (our own). When H/G is compact, that proof shows that two compatible normalized quasiconformal maps have the same boundary values exactly when they give the same marked Riemann surface, that is, when the maps they induce from H/G are homotopic up to a conformal map between the targets (our own).

**Wikipedia:** [Universal Teichmüller space](https://en.wikipedia.org/wiki/Universal_Teichm%C3%BCller_space). It says: “universal Teichmüller space T(1) is a Teichmüller space containing the Teichmüller space T(G) of every Fuchsian group G. It was introduced by Bers (1965) as the set of boundary values of quasiconformal maps of the upper half-plane that fix 0, 1, and ∞.”

**Sources:**

- [Lipman Bers, Automorphic forms and general Teichmüller spaces, in Proceedings of the Conference on Complex Analysis (Minneapolis 1964), Springer (1965), 109–113](https://doi.org/10.1007/978-3-642-48016-4_11)
- [Lipman Bers, Uniformization, moduli, and Kleinian groups, Bulletin of the London Mathematical Society 4 (1972), 257–300](https://doi.org/10.1112/blms/4.3.257)

### Defining the Douady–Earle extension by conformal barycentres makes it commute with Möbius maps

**Remember:** The Douady–Earle extension E(f)(z) is the conformal barycentre w of the f-pushforward ν of harmonic measure from z, solving ∫ (ζ − w)/(1 − w̄ζ) dν(ζ) = 0.

*True by definition.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 30C62. arXiv math.CV, math.GT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let f be a homeomorphism of the unit circle and z a point of the open unit disc. Harmonic measure seen from z is the probability measure on the circle with density (1 − \|z\|²)/(2π\|z − ζ\|²) with respect to arc length, and f pushes it forward to a measure ν. The Douady–Earle extension E(f) sends z to the conformal barycentre of ν, the unique point w of the disc with ∫ (ζ − w)/(1 − w̄ζ) dν(ζ) = 0.

**Problem.** For all Möbius maps g and h that preserve the disc, E(g ∘ f ∘ h) = g ∘ E(f) ∘ h. So if f conjugates a Fuchsian group, a discrete group of such Möbius maps, into another one, then E(f) does the same inside the disc, and the Teichmüller space of every Fuchsian group, which parametrizes the marked complex structures on the quotient surface, is contractible.

**How the definition helps.** A Möbius map of the disc carries harmonic measure seen from z to harmonic measure seen from the image of z, and it carries barycentres to barycentres, so the identity holds by construction. The work went into the proof that the barycentre exists and is unique, that E(f) is a homeomorphism of the closed disc and a diffeomorphism inside, and that E(f) has bounded distortion when f distorts the ratio of the lengths of adjacent arcs of equal length by a bounded factor. Contractibility also uses that the distortion of E(f) depends continuously on f (our own).

**Wikipedia:** [Douady–Earle extension](https://en.wikipedia.org/wiki/Douady%E2%80%93Earle_extension). It says: “The extension has an important equivariance property: if the homeomorphism is composed on either side with a Möbius transformation preserving the unit circle the extension is also obtained by composition with the same Möbius transformation. Equivariant extensions have important applications in Teichmüller theory; for example, they lead to a quick proof of the contractibility of the Teichmüller space of a Fuchsian group.”

**Sources:**

- [Adrien Douady, Clifford J. Earle, Conformally natural extension of homeomorphisms of the circle, Acta Mathematica 157 (1986), 23–48](https://doi.org/10.1007/BF02392590)

### Earthquakes along measured laminations join any two hyperbolic structures

**Remember:** A measured lamination is a closed union of disjoint simple geodesics with a cross-measure; a left earthquake limits cuts along finitely many geodesics slid left and reglued.

*Makes the theorem clean to state or prove.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 57K20, 51M10. arXiv math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** On a hyperbolic surface, one with a metric of constant curvature −1, a simple left earthquake cuts along finitely many disjoint simple closed geodesics and glues back after it slides each cut to the left by a chosen distance. A measured lamination is a closed set that is a union of disjoint simple geodesics, with a measure across them. A left earthquake along a measured lamination is a limit of simple left earthquakes, with the measure in place of the distances.

**Problem.** For any two points x and y of the Teichmüller space of a closed surface of genus g ≥ 2, exactly one left earthquake takes x to y (Thurston). Teichmüller space is the space of hyperbolic metrics on the surface up to isotopy, a continuous deformation.

**How the definition helps.** Simple earthquakes alone cannot reach every point. There are countably many sets of disjoint curves, and each set gives a family with at most 3g − 3 sliding distances, but Teichmüller space has dimension 6g − 6 (our own count). Measured laminations are the limits of weighted curves; they fill the gaps, and then the statement is true with a unique answer. The work went into the proof of existence and uniqueness, which Kerckhoff was the first to publish.

**Wikipedia:** [Earthquake map](https://en.wikipedia.org/wiki/Earthquake_map), [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space). It says: “Thurston's earthquake theorem states that for any two points x, y of a Teichmüller space there is a unique left earthquake from x to y.”

**Sources:**

- [Steven P. Kerckhoff, The Nielsen realization problem, Annals of Mathematics 117 (1983), 235–265](https://doi.org/10.2307/2007076)

### Half-translation coordinates make Teichmüller maps affine stretches, so stretching traces a geodesic

**Remember:** A half-translation structure glues polygons by z ↦ ±z + c; a Teichmüller map stretches (e<sup>t</sup> x, e<sup>−t</sup> y), and Teichmüller distance is ½ log of the least homotopic dilatation.

*True by definition. Confidence: medium.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 30F30, 32G15. arXiv math.GT, math.CV. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A half-translation structure on a Riemann surface X presents it as plane polygons whose sides are glued in pairs by maps z ↦ ±z + c; this is the same as a holomorphic quadratic differential q on X that is not identically zero, equal to dz² in the polygon coordinate. A Teichmüller map is a homeomorphism between two such surfaces that in polygon coordinates is the affine stretch f<sub>t</sub>(x, y) = (e<sup>t</sup> x, e<sup>−t</sup> y); its dilatation, the axis ratio of the ellipses that it makes from circles, is e<sup>2\|t\|</sup>. The Teichmüller distance between two marked Riemann surfaces is ½ log K, where K is the least dilatation of a homeomorphism between them in the homotopy class that the markings give.

**Problem.** Let X be a closed Riemann surface of genus at least 2 with a half-translation structure, and let X<sub>t</sub> be the surface glued from the polygons of X stretched by f<sub>t</sub>, marked by f<sub>t</sub>. Then the Teichmüller distance between X<sub>s</sub> and X<sub>t</sub> is \|t − s\|, so t ↦ X<sub>t</sub> is a geodesic line in Teichmüller space.

**How the definition helps.** In polygon coordinates f<sub>t</sub> ∘ f<sub>s</sub>⁻¹ = f<sub>t−s</sub>, so the natural map from X<sub>s</sub> to X<sub>t</sub> is again an affine stretch of polygons, with dilatation e<sup>2\|t − s\|</sup> (our own). By Teichmüller's uniqueness theorem an affine stretch has the least dilatation in its homotopy class, so the distance is ½ log e<sup>2\|t − s\|</sup> = \|t − s\| (our own). The work went into that uniqueness theorem, a length–area argument in the flat metric \|q\| modelled on Grötzsch's argument for rectangles (our own). Teichmüller's existence theorem, which the quote states, is needed only for the converse that every geodesic arises in this way.

**Wikipedia:** [Translation surface](https://en.wikipedia.org/wiki/Translation_surface), [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space). It says: “there exists two polygons P,Q whose faces can be identified by half-translations to give flat surfaces with underlying Riemann surfaces isomorphic to X,Y respectively, and an affine map f of the plane sending P to Q which has the smallest distortion among the quasiconformal mappings in its isotopy class”

**Sources:**

- [Yoichi Imayoshi, Masahiko Taniguchi, An Introduction to Teichmüller Spaces, Springer (1992)](https://doi.org/10.1007/978-4-431-68174-8)

### Ideal triangles have no shape parameters, so shears alone are coordinates on Teichmüller space

**Remember:** An ideal triangle has its three hyperbolic vertices at infinity, and the shear on an ideal-triangulation edge is the signed distance its two adjacent triangles slide along it.

*True by definition.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 57K20, 51M10. arXiv math.GT. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** An ideal triangle is a triangle in the hyperbolic plane whose three vertices lie at infinity; all ideal triangles are congruent. Let S be a surface of genus g with k ≥ 1 punctures and 2g − 2 + k &gt; 0, with an ideal triangulation, a decomposition into triangles whose vertices are the punctures. A hyperbolic metric on S makes each triangle an ideal triangle, and the shear on an edge is the signed distance by which the two adjacent ideal triangles are slid against each other along that edge.

**Problem.** The shears on the 6g − 6 + 3k edges of an ideal triangulation identify the Teichmüller space of S, the space of marked complete hyperbolic metrics of finite area, with the linear subspace of ℝ<sup>6g−6+3k</sup> on which the shears around each puncture have sum zero. So this Teichmüller space is homeomorphic to ℝ<sup>6g−6+2k</sup>.

**How the definition helps.** All ideal triangles are congruent, so the pieces carry no parameters and the gluings alone fix the metric, with one real number for each edge. The metric is complete at a puncture exactly when the shears around it have sum zero, and these k linear conditions are independent (our own count; the quote speaks of one linear equation). The work went into the proof that each marked metric makes the triangulation geodesic in exactly one way. On the sphere with three punctures the conditions make all three shears zero, so it has one metric only (our own).

**Wikipedia:** [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Ideal triangle](https://en.wikipedia.org/wiki/Ideal_triangle). It says: “The parameters for such a structure are the translation lengths for each pair of sides of the triangles glued in the triangulation. There are 6g − 6 + 3k such parameters which can each take any value in ℝ, and the completeness of the structure corresponds to a linear equation and thus we get the right dimension 6g − 6 + 2k.”

**Sources:**

- [Francis Bonahon, Shearing hyperbolic surfaces, bending pleated surfaces and Thurston's symplectic form, Annales de la Faculté des sciences de Toulouse: Mathématiques 5 (1996) 233–297](https://doi.org/10.5802/afst.829)

### Lipschitz constants give Thurston's asymmetric distance its triangle inequality and its positivity

**Remember:** Thurston's asymmetric distance L(x, y) between hyperbolic metrics on S is the log infimum of Lipschitz constants over homeomorphisms from (S, x) to (S, y) isotopic to the identity.

*True by definition. Confidence: medium.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 57K20, 53C23. arXiv math.GT, math.MG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let x and y be two points of the Teichmüller space of a closed surface S of genus g ≥ 2, that is, two hyperbolic metrics on S up to isotopy. Let L(x, y) be the logarithm of the infimum of the Lipschitz constants of the homeomorphisms from (S, x) to (S, y) that are isotopic to the identity. A map has Lipschitz constant C when it multiplies no distance by more than C.

**Problem.** The function L satisfies L(x, z) ≤ L(x, y) + L(y, z), and L(x, y) &gt; 0 unless x = y, although L(x, y) and L(y, x) differ in general. Thurston proved that L(x, y) is also the logarithm of the supremum of ℓ\_α(y)/ℓ\_α(x) over the simple closed curves α, where ℓ\_α is the length of the closed geodesic in the class of α.

**How the definition helps.** Lipschitz constants multiply under composition, so the triangle inequality is immediate (our own). A map with constant C between surfaces of the same area 4π(g − 1) needs C ≥ 1, so L ≥ 0; if L(x, y) = 0, a limit of maps with constants tending to 1 (by the Arzelà–Ascoli theorem) is a 1-Lipschitz map of degree one, and such a map between surfaces of equal area is an isometry, so x = y (our own account of Thurston's argument). A map with constant C makes the geodesic of α at most C times longer, which gives one inequality of the length-ratio formula at once (our own). The work went into the other inequality, for which Thurston builds stretch maps that attain the supremum.

**Wikipedia:** [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space). It says: “There is a function similarly defined, using the Lipschitz constants of maps between hyperbolic surfaces instead of the quasiconformal dilatations, on T(S) × T(S), which is not symmetric.”

**Sources:**

- [Athanase Papadopoulos and Guillaume Théret, On Teichmüller's metric and Thurston's asymmetric metric on Teichmüller space, in Handbook of Teichmüller Theory, Volume I, European Mathematical Society (2007) 111–204](https://doi.org/10.4171/029-1/3)

### Recording only curve lengths lets the mapping class group act on Thurston's compactification

**Remember:** The Thurston compactification of T(S) is the closure of hyperbolic metrics sent, up to scale, to the shortest lengths across isotopy classes of simple closed curves on S.

*True by definition.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 57K20. arXiv math.GT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let 𝒮 be the set of simple closed curves, up to isotopy (continuous deformation), on a closed surface S of genus at least two. The Thurston compactification of the Teichmüller space T(S), the space of metrics of constant curvature −1 on S up to isotopy, is the closure of the image of the map that sends a metric to the function that gives the length of the shortest curve in each class of 𝒮, viewed up to scale. It uses no base point, while the older Bers compactification starts from a chosen point of T(S).

**Problem.** The action of the mapping class group on T(S) extends continuously to the Thurston compactification. Kerckhoff and Thurston showed that it does not always extend continuously to the Bers compactification.

**How the definition helps.** A mapping class, a homeomorphism of S up to isotopy, permutes the curves in 𝒮, so it permutes the coordinates of the space of functions on 𝒮, and that is a homeomorphism (our own argument). The length map respects the two actions, so the image of T(S) is an invariant set and its closure is invariant too. The work went into the proof that the length map is an embedding, and into the description of the added points as measured foliations up to scale.

**Wikipedia:** [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Thurston boundary](https://en.wikipedia.org/wiki/Thurston_boundary). It says: “Several of the earlier compactifications depend on the choice of a point in Teichmüller space so are not invariant under the modular group, which can be inconvenient. William Thurston later found a compactification without this disadvantage, which has become the most widely used compactification.”

**Sources:**

- [William P. Thurston, On the geometry and dynamics of diffeomorphisms of surfaces, Bulletin of the American Mathematical Society 19 (1988), 417–431](https://doi.org/10.1090/S0273-0979-1988-15685-6)
- [Steven P. Kerckhoff and William P. Thurston, Non-continuity of the action of the modular group at Bers' boundary of Teichmüller space, Inventiones Mathematicae 100 (1990), 25–47](https://doi.org/10.1007/BF01231179)

### Trace coordinates turn the once-punctured torus into the Markov surface x<sup>2</sup> + y<sup>2</sup> + z<sup>2</sup> = xyz

**Remember:** For a finite-area hyperbolic once-punctured torus, generators a, b give matrices A, B ∈ SL<sub>2</sub>(ℝ) with tr(ABA⁻¹B⁻¹) = −2 and trace coordinates x = tr A &gt; 0, y = tr B &gt; 0, z = tr AB.

*True by definition.* MSC 30F60 (Teichmüller theory for Riemann surfaces), 20H10, 11J06. arXiv math.GT, math.NT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The fundamental group of a torus with one puncture is free on two loops a and b, and the loop around the puncture is the commutator aba<sup>−1</sup>b<sup>−1</sup>. A complete hyperbolic metric of finite area on it gives matrices A and B in SL<sub>2</sub>(ℝ) for a and b, fixed up to conjugation and sign; the puncture is a cusp, an infinitely long thin end, and this makes the trace of the commutator of A and B equal to −2. The trace coordinates of the metric are x = tr A, y = tr B and z = tr AB, with the signs of A and B chosen so that x and y are positive.

**Problem.** The Teichmüller space of the once-punctured torus, the space of its marked complete hyperbolic metrics of finite area, is the set of real triples with x, y, z &gt; 2 and x<sup>2</sup> + y<sup>2</sup> + z<sup>2</sup> = xyz (Fricke). Because x = 2 cosh(ℓ<sub>a</sub>/2), and likewise for y and z, the lengths of the three closed geodesics in the classes of a, b and ab fix the metric.

**How the definition helps.** For all A and B in SL<sub>2</sub>, tr(A) tr(B) tr(AB) + tr(ABA<sup>−1</sup>B<sup>−1</sup>) + 2 = tr(A)<sup>2</sup> + tr(B)<sup>2</sup> + tr(AB)<sup>2</sup>, so the cusp condition is exactly the cubic equation. The work went into the converse: every such triple comes from an injective representation with discrete image, and the three traces fix the pair (A, B) up to conjugation (our own). A change of generators acts by maps such as (x, y, z) ↦ (x, y, xy − z), and these moves produce three times the Markov triples from the point (3, 3, 3) (our own).

**Wikipedia:** [Markov number](https://en.wikipedia.org/wiki/Markov_number), [Character variety](https://en.wikipedia.org/wiki/Character_variety). It says: “If X and Y are in SL<sub>2</sub>(ℂ), then tr(X) tr(Y) tr(XY) + tr(XYX<sup>−1</sup>Y<sup>−1</sup>) + 2 = tr(X)<sup>2</sup> + tr(Y)<sup>2</sup> + tr(XY)<sup>2</sup> so that if tr(XYX<sup>−1</sup>Y<sup>−1</sup>) = −2 then tr(X) tr(Y) tr(XY) = tr(X)<sup>2</sup> + tr(Y)<sup>2</sup> + tr(XY)<sup>2</sup>”

**Sources:**

- [Linda Keen, On Fricke moduli, in Advances in the Theory of Riemann Surfaces, Annals of Mathematics Studies 66, Princeton University Press (1971) 205–224](https://doi.org/10.1515/9781400822492-015)
- [Scott Wolpert, On the Kähler form of the moduli space of once punctured tori, Commentarii Mathematici Helvetici 58 (1983) 246–256](https://doi.org/10.1007/BF02564634)

### Linear local connectivity is exactly what quasisymmetric spheres need

**Remember:** A metric space is linearly locally connected if, for some λ ≥ 1 and all B(a, r), points in B(a, r) connect inside B(a, λr) and points outside B(a, r) connect outside B(a, r/λ).

*Makes the theorem clean to state or prove.* MSC 30L10 (Quasiconformal mappings in metric spaces), 54F65. arXiv math.CV, math.MG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A metric space is linearly locally connected (LLC) if, for some λ ≥ 1 and every ball B(a,r), two tests hold. Any two points in B(a,r) lie in a connected subset of B(a,λr). Any two points outside B(a,r) lie in a connected subset outside B(a,r/λ).

**Problem.** Let X be a metric 2-sphere that is Ahlfors 2-regular: every ball of radius r ≤ diam X has Hausdorff 2-measure comparable to r². Then X is quasisymmetrically equivalent to the round sphere exactly when X is linearly locally connected (Bonk and Kleiner).

**How the definition helps.** A quasisymmetric map distorts the ratios of distances from a point only by a controlled amount, so it keeps the LLC property with a changed constant (our own). The round sphere is LLC, so the condition is necessary (our own). The theorem says that, once area is Ahlfors 2-regular, nothing else is needed, and its hard direction builds the map from the space.

**Paper or page:** [Uniformization of metric surfaces: A survey](https://arxiv.org/abs/2505.02697v1). It says: “Let X be a metric 2-sphere that is Ahlfors 2-regular. Then there exists a quasisymmetric homeomorphism f: Ĉ → X if and only if X is LLC. The statement is quantitative.”

**Sources:**

- [Dimitrios Ntalampekos, Uniformization of metric surfaces: A survey, arXiv:2505.02697 (2025)](https://arxiv.org/abs/2505.02697v1)
- [Bonk, Kleiner, Quasisymmetric parametrizations of two-dimensional metric spheres, Inventiones mathematicae 150 (2002), 127–183](https://doi.org/10.1007/s00222-002-0233-z)

### Local reciprocality is exactly the condition for quasiconformal uniformization

**Remember:** A boundaryless metric surface is locally reciprocal if each point has a neighborhood U where every topological quadrilateral's opposite-side conformal moduli obey M₁M₂ ≤ κ &lt; ∞.

*Makes the theorem clean to state or prove.* MSC 30L10 (Quasiconformal mappings in metric spaces), 30F10. arXiv math.CV, math.MG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A metric surface without boundary is locally reciprocal if, near each point, the two conformal moduli of every quadrilateral have bounded product. Precisely, each point has a neighborhood U and a finite κ with M₁M₂ ≤ κ for every topological quadrilateral in U. Here M₁ and M₂ are the moduli of the curve families joining the two pairs of opposite sides inside it (our own).

**Problem.** A metric surface without boundary and with locally finite area admits quasiconformal uniformization by a complete constant-curvature Riemannian surface exactly when locally reciprocal. For simply connected surfaces, the model is the sphere, plane or disk.

**How the definition helps.** A quasiconformal map changes the modulus of a curve family by at most a fixed factor (our own). So quasiconformal images of Riemannian surfaces have locally bounded modulus products, and the condition is necessary (our own). The theorem says it is also sufficient, and its hard direction builds the map, as Rajala first did for metric spheres.

**Paper or page:** [Uniformization of metric surfaces: A survey](https://arxiv.org/abs/2505.02697v1), [Uniformization of metric surfaces: A survey](https://arxiv.org/abs/2505.02697v1). It says: “Then there exists a complete Riemannian surface (Z,g) of constant curvature that is homeomorphic to X and a quasiconformal map f: Z → X if and only if X is locally reciprocal.”

**Sources:**

- [Dimitrios Ntalampekos, Uniformization of metric surfaces: A survey, arXiv:2505.02697 (2025)](https://arxiv.org/abs/2505.02697v1)
- [Rajala, Uniformization of two-dimensional metric surfaces, Inventiones mathematicae 207 (2016), 1301–1375](https://doi.org/10.1007/s00222-016-0686-0)
