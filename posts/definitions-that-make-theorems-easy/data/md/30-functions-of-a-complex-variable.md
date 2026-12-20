### Euler’s formula turns trigonometric identities into exponent laws

**Remember:** Defining eⁱˣ = cos x + i sin x reduces angle-addition and De Moivre identities to eⁱˣeⁱʸ = eⁱ⁽ˣ⁺ʸ⁾.

*True by definition.* Rank \#8. MSC 30A99 (General properties of functions of one complex variable), 33B10, 01A50. arXiv math.CV, math.HO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For every real number x, the complex exponential on the imaginary axis is defined by Euler’s formula eⁱˣ = cos x + i sin x, extending to z = x + iy by eᶻ = eˣ(cos y + i sin y).

**Problem.** For all real angles x and y, cos(x + y) = cos x cos y − sin x sin y, sin(x + y) = sin x cos y + cos x sin y, and (cos x + i sin x)ⁿ = cos(nx) + i sin(nx) for every integer n.

**How the definition helps.** The law of exponents eⁱ⁽ˣ⁺ʸ⁾ = eⁱˣeⁱʸ and (eⁱˣ)ⁿ = eⁱⁿˣ turns trigonometric formulas into routine multiplication of complex numbers, separating real and imaginary parts (our own). The analytic work moves into showing that the power series for exp(iz) splits cleanly into the series for cos z and i sin z (our own).

**Wikipedia:** [Euler's formula](https://en.wikipedia.org/wiki/Euler%27s_formula). It says: “Euler's formula states that, for any real number x, one has e<sup>(ix)</sup> = cos x + i sin x, where e is the base of the natural logarithm, i is the imaginary unit, and cos and sin are the trigonometric functions cosine and sine respectively.”

**Sources:**

- L. Euler, Introductio in analysin infinitorum (1748)

### Conjugation makes the complex modulus multiplicative

**Remember:** Defining \|z\| = √(z z̄) with z̄ = x − iy turns \|zw\| = \|z\|\|w\| into a one-line conjugation identity.

*True by definition.* Rank \#315. MSC 30A99 (General properties of functions of one complex variable). arXiv math.CV. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The conjugate of z = x + iy is z̄ = x − iy. The modulus of z is \|z\| = √(z z̄), the nonnegative square root, which equals √(x² + y²).

**Problem.** For all complex numbers z and w, \|zw\| = \|z\|\|w\|.

**How the definition helps.** Conjugation respects products: the conjugate of zw is z̄ w̄, as multiplying out shows (our own). So \|zw\|² = (z z̄)(w w̄) = \|z\|²\|w\|² (our own). Taking nonnegative square roots gives \|zw\| = \|z\|\|w\| (our own).

**Wikipedia:** [Absolute value](https://en.wikipedia.org/wiki/Absolute_value). It says: “\|z\| = √(z · z̄).”

**Sources:** none listed.

### Slitting out the negative real axis makes log z holomorphic

**Remember:** Cutting out (−∞, 0\] restricts arg z to (−π, π), turning multi-valued log z into a holomorphic inverse of exp z.

*Rules out counterexamples.* Rank \#642. MSC 30A99 (General properties of functions of one complex variable), 30B40. arXiv math.CV. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The principal branch of the complex logarithm on ℂ \\ (−∞, 0\] is Log(z) = ln\|z\| + i Arg(z), where Arg(z) ∈ (−π, π) is the unique argument in that open interval.

**Problem.** On the slit plane ℂ \\ (−∞, 0\], Log(z) is single-valued and holomorphic with exp(Log(z)) = z and derivative (Log z)′ = 1/z, whereas no continuous logarithm exists on ℂ \\ {0}.

**How the definition helps.** Deleting the ray (−∞, 0\] prevents loops from winding around 0 and jumping Arg(z) by 2π, so continuity and the inverse-function derivative 1/z follow at once (our own). The hard work is choosing a branch cut that renders the domain simply connected without crossing the origin.

**Wikipedia:** [Complex logarithm](https://en.wikipedia.org/wiki/Complex_logarithm). It says: “A complex-valued function log : U → ℂ, defined on some subset U of the set ℂ\* of nonzero complex numbers, satisfying e<sup>log z</sup> = z for all z in U. ... There is no continuous complex logarithm function defined on all of ℂ\*.”

**Sources:**

- Ahlfors, Complex Analysis (3rd ed., 1979)

### Cauchy–Hadamard radius survives termwise differentiation

**Remember:** With R = 1/limsup \|aₙ\|<sup>(1/n)</sup>, differentiating ∑ aₙ(z−c)ⁿ multiplies by n<sup>(1/n)</sup> → 1, leaving R unchanged.

*True by definition.* Rank \#5718. MSC 30B10 (Power series (including lacunary series) in one complex variable), 40A30. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The radius of convergence of ∑ aₙ(z − c)ⁿ is 1/limsup \|aₙ\|<sup>(1/n)</sup>, with 1/0 = ∞ and 1/∞ = 0.

**Problem.** A complex power series and its termwise derivative have the same radius of convergence.

**How the definition helps.** The derivative times (z − c) has coefficients n aₙ, and n<sup>(1/n)</sup> → 1, so the limsup is unchanged (our own). Multiplying by z − c does not change convergence away from c (our own). By the Cauchy–Hadamard theorem, a series converges inside this radius and diverges outside it (our own).

**Paper or page:** [Radius of Convergence of Derivative of Complex Power Series](https://proofwiki.org/wiki/Radius_of_Convergence_of_Derivative_of_Complex_Power_Series). It says: “Then R = R′.”

**Sources:** none listed.

### Complex derivatives as i-linear maps give Cauchy–Riemann at once

**Remember:** A complex derivative is a real derivative L with L(ih) = iL(h), which reads off uₓ = vᵧ and uᵧ = −vₓ immediately.

*True by definition. Confidence: medium.* Rank \#185. MSC 30A05 (Monogenic and polygenic functions of one complex variable), 26B05. arXiv math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Identify ℂ with ℝ². Call f complex differentiable at z if it is real differentiable there and its derivative L, a real linear map, satisfies L(ih) = iL(h) for every h.

**Problem.** Let f = u + iv be complex differentiable at a point. Then ∂u/∂x = ∂v/∂y and ∂u/∂y = −∂v/∂x at that point.

**How the definition helps.** The two equations are the real and imaginary parts of L(i) = iL(1) (our own). Here L(1) = uₓ + ivₓ and L(i) = uᵧ + ivᵧ, while iL(1) = −vₓ + iuₓ (our own). This matches the difference-quotient definition because such an L is multiplication by L(1) (our own).

**Wikipedia:** [Cauchy–Riemann equations](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Riemann_equations). It says: “the partial derivatives of u and v exist and satisfy the Cauchy–Riemann equations at that point.”

**Paper or page:** [Cauchy-Riemann Equations/Necessary Condition](https://proofwiki.org/wiki/Cauchy-Riemann_Equations/Necessary_Condition). It says: “The following two equations, known as the Cauchy-Riemann equations, hold for the partial derivatives of u and v:”

**Sources:** none listed.

### Circle averages give Cauchy’s bounds on Taylor coefficients

**Remember:** Writing aₙ as the circle average of f(a+reⁱᶿ)e⁻ⁱⁿᶿ/rⁿ bounds \|aₙ\| ≤ M/rⁿ and proves Liouville at once.

*True by definition.* Rank \#568. MSC 30A10 (Inequalities in the complex plane), 30E20, 30B10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let f be holomorphic near the closed disk with center a and radius r &gt; 0. Define the nth Taylor coefficient of f at a as the average over θ of f(a + reⁱᶿ)exp(−inθ), divided by rⁿ (our own).

**Problem.** Suppose f is holomorphic near a closed disk centered at a, with radius r and largest boundary magnitude M. Its nth Taylor coefficient at a has magnitude at most M divided by the nth power of r.

**How the definition helps.** The factor exp(−inθ) has magnitude one, so each averaged value has magnitude at most M (our own). An average of such values has magnitude at most M, so the coefficient has magnitude at most M/rⁿ (our own proof). The real work is Cauchy’s integral formula, which shows that this average is the usual Taylor coefficient (our own).

**Wikipedia:** [Cauchy's integral formula](https://en.wikipedia.org/wiki/Cauchy%27s_integral_formula). It says: “then the coefficients aₙ satisfy Cauchy's estimate”

**Sources:** none listed.

### Wirtinger derivatives make holomorphic functions harmonic

**Remember:** Writing holomorphicity as ∂f/∂z̄ = ½(∂ₓ + i∂ᵧ)f = 0 factors Δ = 4 ∂²/∂z∂z̄, so Δf = 0 in one line.

*True by definition.* Rank \#1574. MSC 30A05 (Monogenic and polygenic functions of one complex variable), 31A05. arXiv math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Wirtinger derivatives are ∂/∂z̄ = ½(∂/∂x + i∂/∂y) and ∂/∂z = ½(∂/∂x − i∂/∂y). Call a continuously differentiable f holomorphic if ∂f/∂z̄ = 0, which is the Cauchy–Riemann equations in one line.

**Problem.** The real and imaginary parts of a holomorphic function are harmonic: their second partial derivatives in x and y sum to zero.

**How the definition helps.** Multiplying out shows that 4 ∂/∂z ∂/∂z̄ is the Laplacian ∂²/∂x² + ∂²/∂y², so the Laplacian of f is 4 ∂/∂z(∂f/∂z̄) = 0 (our own). Holomorphic functions have power series, so f has continuous second derivatives and the mixed partials agree (our own). The Laplacian is a real operator, so it also kills the real and imaginary parts (our own).

**Wikipedia:** [Wirtinger derivatives](https://en.wikipedia.org/wiki/Wirtinger_derivatives). It says: “The second Wirtinger derivative is also related with complex differentiation; ∂f/∂z̄ = 0 is equivalent to the Cauchy-Riemann equations in a complex form.”

**Paper or page:** [Real and Imaginary Parts of Holomorphic Function are Harmonic](https://proofwiki.org/wiki/Real_and_Imaginary_Parts_of_Holomorphic_Function_are_Harmonic). It says: “Then u and v are harmonic functions.”

**Sources:**

- [W. Wirtinger, Zur formalen Theorie der Funktionen von mehr komplexen Veränderlichen, Mathematische Annalen 97 (1927), 357–375](https://doi.org/10.1007/BF01447872)

### Harmonic conjugates turn harmonic maps into real parts of holomorphic ones

**Remember:** Defining v to satisfy u<sub>x</sub> = v<sub>y</sub> and u<sub>y</sub> = −v<sub>x</sub> packages any harmonic u on a simply connected domain as Re(u + iv).

*Makes the theorem clean to state or prove.* Rank \#3436. MSC 30A05 (Monogenic and polygenic functions of one complex variable), 31A05. arXiv math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A real-valued function v on an open set Ω ⊂ ℝ² is a harmonic conjugate of u if f = u + iv is holomorphic on Ω, equivalently v<sub>x</sub> = −u<sub>y</sub> and v<sub>y</sub> = u<sub>x</sub>.

**Problem.** Every harmonic function on a simply connected planar domain admits a harmonic conjugate unique up to an additive constant, so it is the real part of a holomorphic function.

**How the definition helps.** Laplace’s equation u<sub>xx</sub> + u<sub>yy</sub> = 0 says precisely that the 1-form −u<sub>y</sub> dx + u<sub>x</sub> dy is closed, so simple connectivity integrates it globally into v (our own). Once embedded as Re f, harmonic functions inherit the mean-value property, smoothness, and identity theorems from holomorphic functions.

**Wikipedia:** [Harmonic conjugate](https://en.wikipedia.org/wiki/Harmonic_conjugate). It says: “A real-valued function u(x,y) defined on a connected open set Ω ⊂ ℝ² is said to have a conjugate (function) v(x,y) if and only if they are respectively the real and imaginary parts of a holomorphic function f(z) of the complex variable z := x + iy ∈ Ω. Moreover, the conjugate of u, if it exists, is unique up to an additive constant.”

**Sources:**

- Ahlfors, Complex Analysis (3rd ed., 1979)

### Real differentiability makes the Cauchy–Riemann test sufficient

**Remember:** Requiring real differentiability (linear approximation up to o(\|h\|)) turns Cauchy–Riemann into a sufficient test.

*Rules out counterexamples.* Rank \#2545. MSC 30A05 (Monogenic and polygenic functions of one complex variable). arXiv math.CV. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A function f is real differentiable at z if some real linear map L approximates the increment f(z + h) − f(z). The error must be small compared with \|h\| as h → 0.

**Problem.** Write f = u + iv and suppose f is real differentiable at a point. There f has a complex derivative exactly when its partial derivatives satisfy uₓ = vᵧ and uᵧ = −vₓ.

**How the definition helps.** Real differentiability supplies the linear map L, and the equations say L is multiplication by uₓ + ivₓ, which is complex differentiability (our own proof). Partial derivatives alone are not enough: f(x + iy) = xy/√(x² + y²), with f(0) = 0, has zero partial derivatives at 0. Yet its difference quotient along the diagonal has opposite one-sided limits (our own example).

**Paper or page:** [Cauchy-Riemann Equations/Sufficient Condition](https://proofwiki.org/wiki/Cauchy-Riemann_Equations/Sufficient_Condition). It says: “u and v be differentiable in their entire domain”

**Sources:** none listed.

### Logarithmic coordinates make the maximum modulus convex on annuli

**Remember:** Plotting log M(r) against log r turns harmonicity of Re log(z<sup>a</sup> f(z)) into Hadamard’s three-circle convexity.

*True by definition.* Rank \#4190. MSC 30A10 (Inequalities in the complex plane), 30C80, 31A05. arXiv math.CV. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For f holomorphic on an annulus r<sub>1</sub> ≤ \|z\| ≤ r<sub>3</sub>, its circle maximum modulus is M(r) = max<sub>\|z\|=r</sub> \|f(z)\|, viewed logarithmically as log M(r) against log r.

**Problem.** Hadamard’s three-circle theorem states that log M(r) is a convex function of log r on \[r<sub>1</sub>, r<sub>3</sub>\], i.e. log(r<sub>3</sub>/r<sub>1</sub>) log M(r<sub>2</sub>) ≤ log(r<sub>3</sub>/r<sub>2</sub>) log M(r<sub>1</sub>) + log(r<sub>2</sub>/r<sub>1</sub>) log M(r<sub>3</sub>).

**How the definition helps.** Choosing real a so \|z<sup>a</sup> f(z)\| = r<sup>a</sup> \|f(z)\| shares the same maximum on \|z\| = r<sub>1</sub> and \|z\| = r<sub>3</sub> forces the interior maximum of log\|z<sup>a</sup> f(z)\| to lie below that common level, which rearranges directly into log-convexity. The hard work is noticing that scaling by real powers r<sup>a</sup> preserves subharmonicity of log\|f\|.

**Wikipedia:** [Hadamard three-circle theorem](https://en.wikipedia.org/wiki/Hadamard_three-circle_theorem). It says: “Let f(z) be a holomorphic function on the annulus r1 ≤ \|z\| ≤ r3. Let M(r) be the maximum of \|f(z)\| on the circle \|z\| = r. Then, log M(r) is a convex function of the logarithm log(r).”

**Sources:**

- Titchmarsh, The Theory of Functions (2nd ed., 1939)

### Cayley mapping bounds \|f\| on a disk purely by its real part

**Remember:** Mapping Re f ≤ A into the unit disk via w ↦ w/(2A − w) lets Schwarz’s lemma bound \|f\| by sup Re f alone.

*Makes the theorem clean to state or prove.* Rank \#7076. MSC 30A10 (Inequalities in the complex plane), 30C80. arXiv math.CV. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For f holomorphic on \|z\| ≤ R with Re f(z) ≤ A and f(0) = 0, the normalized Cayley-transformed map g(z) = f(z)/(2A − f(z)) maps the closed disk into the closed unit disk with g(0) = 0.

**Problem.** The Borel–Carathéodory theorem states that for 0 &lt; r &lt; R, max<sub>\|z\|≤r</sub> \|f(z)\| ≤ (2r/(R − r)) sup<sub>\|z\|=R</sub> Re f(z) + ((R + r)/(R − r)) \|f(0)\|.

**How the definition helps.** Because Re f ≤ A puts f(z) closer to 0 than to 2A, g(z) = f(z)/(2A − f(z)) satisfies \|g\| ≤ 1 and g(0) = 0, so Schwarz’s lemma gives \|g(z)\| ≤ r/R and solving back for \|f\| yields the inequality (our own). The hard work is finding the exact Möbius map converting a half-plane bound into a disk bound.

**Wikipedia:** [Borel–Carathéodory theorem](https://en.wikipedia.org/wiki/Borel%E2%80%93Carath%C3%A9odory_theorem). It says: “In mathematics, the Borel–Carathéodory theorem in complex analysis shows that an analytic function may be bounded by its real part. It is an application of the maximum modulus principle.”

**Sources:**

- Titchmarsh, The Theory of Functions (2nd ed., 1939)

### Power series make holomorphic functions infinitely differentiable

**Remember:** Defining analyticity by local convergent power series makes derivatives of every order exist term by term.

*True by definition.* Rank \#89. MSC 30B10 (Power series (including lacunary series) in one complex variable), 30E20. arXiv math.CV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A function on an open set is holomorphic if it has a complex derivative at every point. It is analytic if it equals a convergent power series near each point.

**Problem.** Every holomorphic function has complex derivatives of all orders, and those derivatives are holomorphic.

**How the definition helps.** A power series differentiates term by term into a power series with the same radius, so the derivative of an analytic function is analytic (our own). The step repeats for every order (our own). Cauchy’s integral formula shows that every holomorphic function is analytic.

**nLab:** [holomorphic function](https://ncatlab.org/nlab/show/holomorphic+function). It says: “The theorem that every continuously complex-differentiable function is analytic is soft and due to Augustin Cauchy; the theorem that every complex-differentiable function is continuously differentiable is hard and due essentially to Édouard Goursat”

**Paper or page:** [Holomorphic Function is Analytic](https://proofwiki.org/wiki/Holomorphic_Function_is_Analytic). It says: “Let f be a function holomorphic on some open ball D = B(a, r). Then f is complex analytic on D.”

**Sources:**

- [É. Goursat, Sur la définition générale des fonctions analytiques, d'après Cauchy, Transactions of the American Mathematical Society 1 (1900), 14–16](https://doi.org/10.1090/S0002-9947-1900-1500519-7)

### Zero triangle integrals make locally uniform limits holomorphic

**Remember:** Testing holomorphicity by zero integrals on solid triangles passes straight through uniform limits (Morera).

*True by definition.* Rank \#253. MSC 30B60 (Completeness problems, closure of a system of functions of one complex variable), 30E20. arXiv math.CV. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Call a continuous function on an open set holomorphic if its integral around the boundary of every solid triangle in the set is zero. By Goursat’s and Morera’s theorems, this agrees with the usual definition by a complex derivative at each point.

**Problem.** Let holomorphic functions converge uniformly on every compact subset of an open set. Their limit is holomorphic.

**How the definition helps.** Uniform convergence on each compact triangle boundary passes the zero integrals to the limit, and the limit is continuous (our own). So the limit is holomorphic in this sense, and Goursat’s and Morera’s theorems make it holomorphic in the usual sense (our own).

**Wikipedia:** [Morera's theorem](https://en.wikipedia.org/wiki/Morera%27s_theorem). It says: “This in fact characterizes holomorphy, i.e. f is holomorphic on D if and only if the above conditions hold.”

**Paper or page:** [Uniform Limit of Analytic Functions is Analytic](https://proofwiki.org/wiki/Uniform_Limit_of_Analytic_Functions_is_Analytic), [Morera's Theorem](https://proofwiki.org/wiki/Morera's_Theorem). It says: “Let ⟨fₙ⟩ converge locally uniformly to f on U. Then f is analytic.”

**Sources:**

- [É. Goursat, Sur la définition générale des fonctions analytiques, d'après Cauchy, Transactions of the American Mathematical Society 1 (1900), 14–16](https://doi.org/10.1090/S0002-9947-1900-1500519-7)

### A connected continuation domain makes analytic extensions unique

**Remember:** Demanding a connected open domain makes the coincidence set clopen, so any two analytic continuations agree.

*Rules out counterexamples.* Rank \#160. MSC 30B40 (Analytic continuation of functions of one complex variable), 30C15. arXiv math.CV. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let f be holomorphic on a nonempty open subset U of a domain D, a connected open set. A direct continuation of f to D is a holomorphic function on D equal to f on U.

**Problem.** Two direct analytic continuations of the same holomorphic function to the same domain coincide.

**How the definition helps.** Two continuations agree on the open set U, so the identity theorem makes them agree on all of the connected domain D (our own). Connectedness is needed: on two disjoint disks, two extensions can agree on the first disk and be different constants on the second (our own).

**nLab:** [analytic continuation](https://ncatlab.org/nlab/show/analytic+continuation). It says: “analytic continuation refers to the extension of the domain of an analytic function.”

**Paper or page:** [Uniqueness of Analytic Continuation](https://proofwiki.org/wiki/Uniqueness_of_Analytic_Continuation). It says: “Let V be connected.”

**Sources:** none listed.

### Splitting a Laurent series into two power series gives its annulus

**Remember:** Adding a series in z−a and one in 1/(z−a) intersects an inner disk with an outer complement into an annulus.

*True by definition.* Rank \#598. MSC 30B10 (Power series (including lacunary series) in one complex variable). arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Laurent series about a is a power series in z − a plus a power series in 1/(z − a) without constant term. It converges at z when both series converge there separately.

**Problem.** If a Laurent series about a converges on a nonempty open set, the interior of its convergence set away from a is an annulus. The inner radius may be zero and the outer radius infinite.

**How the definition helps.** The first series converges for \|z − a\| &lt; R and the second for 1/\|z − a\| &lt; 1/r, so together they give the annulus r &lt; \|z − a\| &lt; R (our own). Each radius comes from the convergence theorem for power series (our own). Separate convergence stops symmetric partial sums from hiding cancellation between the two series (our own).

**Wikipedia:** [Laurent series](https://en.wikipedia.org/wiki/Laurent_series). It says: “both the positive- and negative degree power series converge.”

**Sources:** none listed.

### Germs turn multivalued functions such as log z into true functions

**Remember:** Quotienting local holomorphic functions into germs makes multivalued functions single-valued on the germ space.

*Makes the theorem clean to state or prove.* Rank \#1263. MSC 30B40 (Analytic continuation of functions of one complex variable), 30F99. arXiv math.CV. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A germ at a point a is a holomorphic function near a, where two functions give the same germ if they agree near a. The germs of one function on a disk, taken at all points of the disk, form a basic open set. Each germ has one value, its value at its base point.

**Problem.** Analytic continuation of a germ gives a single-valued holomorphic function on its component of the space of germs. Examples include germs of log z and √z away from zero.

**How the definition helps.** Evaluation at the base point is a single-valued function on the space of germs (our own). On each basic open set the base point is a coordinate, and evaluation equals the function that defines the set, so it is holomorphic (our own). So different branches of log z are different germs, not different values of one function (our own).

**Wikipedia:** [Analytic continuation](https://en.wikipedia.org/wiki/Analytic_continuation), [Riemann surface](https://en.wikipedia.org/wiki/Riemann_surface). It says: “The idea of finding the maximal analytic continuation of a function in turn led to the development of the idea of Riemann surfaces.”

**Sources:**

- [H. Weyl, Die Idee der Riemannschen Fläche, Teubner, Leipzig, 1913](https://archive.org/details/dieideederrieman00weyluoft)

### Residue extraction turns implicit analytic equations into explicit series

**Remember:** Pulling back Cauchy’s coefficient integral along w = f(z) writes the inverse series of f directly as n-th derivatives.

*True by definition.* Rank \#3697. MSC 30B10 (Power series (including lacunary series) in one complex variable), 30E20, 41A58. arXiv math.CV, math.CO. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For f holomorphic near a with f(a) = b and f′(a) ≠ 0, its local analytic inverse g satisfies f(g(w)) = w, with Taylor coefficients \[w<sup>n</sup>\]g given by Cauchy’s contour integral (1/(2πi)) ∮ g(w)/(w − b)<sup>n+1</sup> dw.

**Problem.** The Lagrange inversion theorem states that the n-th Taylor coefficient of the inverse g (for n ≥ 1) is (1/n!) d<sup>n−1</sup>/dz<sup>n−1</sup> \[((z − a)/(f(z) − b))<sup>n</sup>\] evaluated at z = a.

**How the definition helps.** Integrating by parts and substituting w = f(z) transforms (1/(2πi)) ∮ g(w)/(w − b)<sup>n+1</sup> dw into (1/(2πin)) ∮ dz/(f(z) − b)<sup>n</sup>, whose residue at a is literally the (n−1)-st derivative formula (our own). The hard work is checking the simple winding of f around a tiny loop.

**Wikipedia:** [Lagrange inversion theorem](https://en.wikipedia.org/wiki/Lagrange_inversion_theorem). It says: “In mathematical analysis, the Lagrange inversion theorem, also known as the Lagrange–Bürmann formula, gives the Taylor series expansion of the inverse function of an analytic function. Lagrange inversion is a special case of the inverse function theorem.”

**Sources:**

- Henrici, Applied and Computational Complex Analysis, Vol. 1 (1974)

### Absolute convergence lets a power series change its center

**Remember:** Defining radius R by ∑\|a<sub>n</sub>\|r<sup>n</sup> &lt; ∞ lets Fubini reorder sums and re-expand around any interior point a.

*Makes the theorem clean to state or prove.* Rank \#180. MSC 30B10 (Power series (including lacunary series) in one complex variable). arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The radius of convergence R of ∑ aₙzⁿ is the supremum of the r ≥ 0 with ∑ \|aₙ\|rⁿ finite, or ∞ if there is no bound.

**Problem.** A power series with radius R has a power series about each point a with \|a\| &lt; R. The new series agrees with the old sum throughout \|z − a\| &lt; R − \|a\|.

**How the definition helps.** Write z = a + (z − a) and expand each aₙzⁿ by the binomial theorem (our own proof). The absolute values of all the resulting terms sum to ∑ \|aₙ\|rⁿ with r = \|a\| + \|z − a\| &lt; R, which is finite by the definition of R. So the series of all these terms converges absolutely, and the terms may be grouped by powers of z − a without changing the sum.

**Wikipedia:** [Power series](https://en.wikipedia.org/wiki/Power_series). It says: “The series converges absolutely inside its disc of convergence”

**Sources:**

- [Walter Rudin, Principles of Mathematical Analysis, 3rd ed. (1976), Theorem 8.4](https://www.lehman.edu/faculty/rbettiol/lehman_teaching/2020mat320/baby_Rudin.pdf)

### Conjugate reflection extends real-valued boundary maps across a line

**Remember:** Reflecting across ℝ by conj(f(z̄)) glues continuously, so Morera makes it holomorphic on the whole disk.

*Rules out counterexamples.* Rank \#9801. MSC 30B40 (Analytic continuation of functions of one complex variable), 30C35, 32H12. arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let f be holomorphic on the upper half of a disk centred on the real line. Its reflection is the function on the lower half that sends z to the conjugate of f(z̄).

**Problem.** If f extends continuously to the open diameter with real values there, then f and its reflection form one holomorphic function on the whole disk.

**How the definition helps.** A real number equals its conjugate, so real values on the diameter make f and its reflection join continuously (our own). Triangles that cross the diameter split into pieces with zero boundary integrals, so Morera’s theorem makes the glued function holomorphic (our own). Real values are needed: the square root on the upper half-disk centred at zero does not extend holomorphically across zero (our own).

**Wikipedia:** [Schwarz reflection principle](https://en.wikipedia.org/wiki/Schwarz_reflection_principle). It says: “which takes real values on the real axis.”

**Sources:** none listed.

### Möbius matrix products make continued-fraction recurrences automatic

**Remember:** Writing each step s<sub>k</sub>(w) = a<sub>k</sub>/(b<sub>k</sub> + w) as a 2×2 matrix turns continued-fraction convergents into matrix products.

*True by definition.* Rank \#1610. MSC 30B70 (Continued fractions; complex-analytic aspects), 40A15. arXiv math.CV, math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A generalized continued fraction b<sub>0</sub> + a<sub>1</sub>/(b<sub>1</sub> + a<sub>2</sub>/(b<sub>2</sub> + ⋯)) is represented by composing Möbius maps s<sub>k</sub>(w) = a<sub>k</sub>/(b<sub>k</sub> + w), whose n-th convergent A<sub>n</sub>/B<sub>n</sub> is the image of 0 under S<sub>n</sub> = s<sub>0</sub> ∘ s<sub>1</sub> ∘ ⋯ ∘ s<sub>n</sub>.

**Problem.** The numerators A<sub>n</sub> and denominators B<sub>n</sub> satisfy the three-term recurrence A<sub>n</sub> = b<sub>n</sub> A<sub>n−1</sub> + a<sub>n</sub> A<sub>n−2</sub>, B<sub>n</sub> = b<sub>n</sub> B<sub>n−1</sub> + a<sub>n</sub> B<sub>n−2</sub> and the determinant identity A<sub>n</sub> B<sub>n−1</sub> − A<sub>n−1</sub> B<sub>n</sub> = (−1)<sup>n−1</sup> a<sub>1</sub> ⋯ a<sub>n</sub>.

**How the definition helps.** Representing s<sub>k</sub> by the 2×2 matrix \[\[0, a<sub>k</sub>\], \[1, b<sub>k</sub>\]\] puts (A<sub>n</sub>, A<sub>n−1</sub>) and (B<sub>n</sub>, B<sub>n−1</sub>) into the product matrix, so the recurrence is matrix multiplication and the determinant formula is det(M<sub>1</sub> ⋯ M<sub>n</sub>) = ∏ det(M<sub>k</sub>) (our own). The hard work shifts to tracking nested value regions in ℂ̂ for convergence.

**Wikipedia:** [Continued fraction](https://en.wikipedia.org/wiki/Continued_fraction), [Convergence problem](https://en.wikipedia.org/wiki/Convergence_problem). It says: “In the analytic theory of continued fractions, the convergence problem is the determination of conditions on the partial numerators a<sub>i</sub> and partial denominators b<sub>i</sub> that are sufficient to guarantee the convergence of the infinite continued fraction.”

**Sources:**

- Jones &amp; Thron, Continued Fractions: Analytic Theory and Applications (1980)

### A Stolz sector keeps Abel’s boundary limit theorem valid

**Remember:** Restricting z to the wedge \|1−z\| ≤ M(1−\|z\|) avoids tangential blowup and preserves a power series’s boundary sum.

*Rules out counterexamples.* Rank \#7708. MSC 30B30 (Boundary behavior of power series in one complex variable; over-convergence), 30B10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** For M &gt; 1, the Stolz sector at 1 is the set of z in the open unit disk with \|1 − z\| ≤ M(1 − \|z\|). Near 1 it is shaped like a wedge, and its closure meets the unit circle only at 1.

**Problem.** Suppose a power series about zero converges at 1. Its values inside any fixed Stolz sector tend to that same sum as z approaches 1.

**How the definition helps.** After summation by parts, the error is at most small tail errors times the factor \|1 − z\|/(1 − \|z\|), plus a term that tends to zero (our own explanation). In the sector this factor is at most M. Outside a sector the limit can fail: a known series converges at 1 but is unbounded near boundary points arbitrarily close to 1.

**Wikipedia:** [Abel's theorem](https://en.wikipedia.org/wiki/Abel%27s_theorem). It says: “provided that z → 1 entirely within a single Stolz sector”

**Sources:** none listed.

### Maximizing \|f′(a)\| forces a Riemann map to be onto the disk

**Remember:** Any missed disk value lets a square-root trick boost \|f′(a)\|, so the derivative-maximizing injection is surjective.

*Makes the theorem clean to state or prove.* Rank \#725. MSC 30C35 (General theory of conformal mappings), 30C70, 30D45. arXiv math.CV. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Fix a point a in a simply connected plane domain other than the whole plane. Among injective holomorphic maps from the domain into the unit disk that send a to zero, an extremal map is one with the largest \|f′(a)\|.

**Problem.** An extremal map exists, and every extremal map is onto the disk. This gives a conformal equivalence between any proper simply connected plane domain and the disk.

**How the definition helps.** If an extremal map missed a value, recentering, taking a square root and recentering again would give another allowed map (our own). Schwarz’s lemma for the reverse squaring map shows that this new map has larger \|f′(a)\| (our own). A square root of z − b, for b outside the domain, gives one allowed map after inverting and rescaling (our own). Montel’s and Hurwitz’s theorems then give an injective maximizer, since the limiting derivative is nonzero (our own).

**Wikipedia:** [Riemann mapping theorem](https://en.wikipedia.org/wiki/Riemann_mapping_theorem). It says: “the desired mapping was obtained as the solution of an extremal problem.”

**Sources:** none listed.

### A mean square of Taylor terms rules out an interior maximum

**Remember:** Averaging \|f\|² on a circle gives ∑\|cₙ\|²r²ⁿ, which exceeds \|c₀\|² unless f is constant (maximum modulus).

*True by definition.* Rank \#869. MSC 30C80 (Maximum principle, Schwarz's lemma, Lindelöf principle, analogues and generalizations; subordination), 30B10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The mean square of a holomorphic function f on a circle of radius r about a point a is the average of \|f\|² over that circle. Near a, write f as its power series ∑ cₙ(z − a)ⁿ.

**Problem.** A nonconstant holomorphic function on a connected open set has no interior local maximum of its magnitude. If it extends continuously to a compact closure, its maximum magnitude is on the boundary.

**How the definition helps.** The mean square is \|f(a)\|² plus \|cₙ\|²r²ⁿ for each n ≥ 1, because the cross terms average to zero on the circle (our own proof). For a nonconstant function on a connected set, the identity theorem gives some cₙ ≠ 0 with n ≥ 1. Then the average of \|f\|² exceeds \|f(a)\|², so some nearby point has \|f\| larger than \|f(a)\| (our own proof).

**Paper or page:** [Maximum Modulus Principle](https://proofwiki.org/wiki/Maximum_Modulus_Principle). It says: “Then \|f\| does not have any maximum points in the interior of D.”

**Sources:** none listed.

### An interior accumulation point forces analytic functions to agree

**Remember:** Since power-series zeros are isolated, an interior limit point of f = g forces all Taylor terms to vanish.

*Rules out counterexamples.* Rank \#2062. MSC 30C15 (Zeros of polynomials, rational functions, and other analytic functions of one complex variable (e.g., zeros of functions with bounded Dirichlet integral)), 30B10, 26E05. arXiv math.CV, math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An accumulation point of a set S is a point a such that every disk about a contains a point of S other than a.

**Problem.** Let f and g be holomorphic on a connected open set D. If the set where f = g has an accumulation point in D, then f = g on all of D.

**How the definition helps.** At a, the difference f − g has a Taylor series, and a first nonzero term would make its zeros isolated near a, so all terms vanish (our own). Connectedness spreads this local agreement over the whole set (our own). The point must be inside: sin(1/z) on the punctured plane has zeros that gather only at the missing point zero (our own).

**Wikipedia:** [Identity theorem](https://en.wikipedia.org/wiki/Identity_theorem). It says: “if f = g on some S ⊆ D, where S has an accumulation point in D, then f = g on D.”

**Sources:** none listed.

### Signed zero and pole orders make the argument principle exact

**Remember:** Writing f(z) = (z−a)ⁿg(z) makes Res(f′/f, a) = n, so (1/2πi)∮ f′/f dz counts zeros minus poles exactly.

*Makes the theorem clean to state or prove.* Rank \#187. MSC 30C15 (Zeros of polynomials, rational functions, and other analytic functions of one complex variable (e.g., zeros of functions with bounded Dirichlet integral)), 30E20. arXiv math.CV. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Near a, write f(z) = (z − a)ⁿg(z) with n an integer and g holomorphic near a with g(a) ≠ 0. Then a is a zero of multiplicity n if n &gt; 0 and a pole of order −n if n &lt; 0.

**Problem.** Let f be meromorphic near a positively oriented, simple, closed, piecewise smooth contour C and its interior, with no zeros or poles on C. Then (1/(2πi)) ∮<sub>C</sub> (f′/f) dz equals the number of interior zeros minus the number of interior poles, counted with multiplicity.

**How the definition helps.** Near each zero or pole, f′/f = n/(z − a) + g′/g, so its residue is the signed order n (our own). The residue theorem adds these signed orders (our own).

**Wikipedia:** [Argument principle](https://en.wikipedia.org/wiki/Argument_principle). It says: “where Z and P denote respectively the number of zeros and poles of f inside the contour C, with each zero and pole counted as many times as its multiplicity and order, respectively, indicate.”

**Sources:** none listed.

### Factoring a zero gives a local power map and open mapping

**Remember:** Factoring f(z)−f(a) = (z−a)ᵐu(z) gives local coordinate wᵐ, so nonconstant maps send open sets to open sets.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2099. MSC 30C35 (General theory of conformal mappings), 30C15. arXiv math.CV. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The order m of f at a is the exponent in f(z) − f(a) = (z − a)ᵐu(z), where u is holomorphic near a and u(a) ≠ 0.

**Problem.** Let f be a nonconstant holomorphic function on a domain, with order m at a. Near a, a holomorphic coordinate w gives f(z) = f(a) + w(z)ᵐ, so f maps open sets to open sets.

**How the definition helps.** Since u is nonzero near a, it has a holomorphic mth root v on a small disk (our own). Set w(z) = (z − a)v(z), so f(z) = f(a) + w(z)ᵐ (our own). Since w′(a) = v(a) ≠ 0, the inverse function theorem makes w a local coordinate (our own). The power map sends disks about zero onto disks, so f maps open sets to open sets (our own).

**Wikipedia:** [Open mapping theorem (complex analysis)](https://en.wikipedia.org/wiki/Open_mapping_theorem_%28complex_analysis%29). It says: “it sends open subsets of U to open subsets of ℂ”

**Sources:** none listed.

### On the Riemann sphere, Möbius maps become bijections with two fixed points

**Remember:** Acting by GL₂(ℂ) on lines \[X:Y\] makes Möbius maps sphere bijections whose fixed points are eigenvectors.

*Makes the theorem clean to state or prove.* Rank \#75. MSC 30C10 (Polynomials and rational functions of one complex variable), 30F10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A point of the Riemann sphere is \[X:Y\], a nonzero complex pair up to common scaling, with ∞ = \[1:0\]. A Möbius transformation applies an invertible matrix with rows (a, b) and (c, d), sending \[X:Y\] to \[aX + bY : cX + dY\].

**Problem.** The Möbius transformations form a group of bijections. Every one except the identity has exactly two fixed points, counted with multiplicity.

**How the definition helps.** Composing and inverting the maps is multiplying and inverting the matrices, so the maps form a group of bijections (our own). A fixed point \[X:Y\] is an eigenvector, so it solves cX² + (d − a)XY − bY² = 0 (our own). This quadratic is zero only for the identity, and otherwise it has two projective roots counted with multiplicity (our own).

**Wikipedia:** [Möbius transformation](https://en.wikipedia.org/wiki/M%C3%B6bius_transformation). It says: “Thus a Möbius transformation is always a bijective holomorphic function from the Riemann sphere to the Riemann sphere.”

**Sources:** none listed.

### Strict boundary dominance keeps the integer zero count locked

**Remember:** Demanding \|g\| &lt; \|f\| on ∂K keeps f + t g nonzero on ∂K, so its continuous integer zero count cannot jump from t = 0 to 1.

*True by definition.* Rank \#1110. MSC 30C15 (Zeros of polynomials, rational functions, and other analytic functions of one complex variable (e.g., zeros of functions with bounded Dirichlet integral)), 30E20. arXiv math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For f, g holomorphic on a neighborhood of a closed region K bounded by a simple closed contour ∂K, g is strictly dominated by f on ∂K if \|g(z)\| &lt; \|f(z)\| for every z ∈ ∂K.

**Problem.** Rouché’s theorem states that if \|g(z)\| &lt; \|f(z)\| everywhere on ∂K, then f and f + g have the same number of zeros inside K, counted with multiplicity.

**How the definition helps.** Along the homotopy h<sub>t</sub> = f + t g (0 ≤ t ≤ 1), the triangle inequality \|h<sub>t</sub>\| ≥ \|f\| − t\|g\| &gt; 0 keeps h<sub>t</sub> zero-free on ∂K, so the argument-principle integral N(t) = (1/(2πi)) ∮ h<sub>t</sub>′/h<sub>t</sub> dz is continuous and integer-valued, hence constant (our own). The hard work is choosing the splitting f + g so the dominant term’s zeros are obvious.

**Wikipedia:** [Rouché's theorem](https://en.wikipedia.org/wiki/Rouch%C3%A9%27s_theorem). It says: “Rouché's theorem, named after Eugène Rouché, states that for any two complex-valued functions f and g holomorphic inside some region K with closed contour ∂K, if \|g(z)\| &lt; \|f(z)\| on ∂K, then f and f + g have the same number of zeros inside K, where each zero is counted as many times as its multiplicity.”

**Sources:**

- Ahlfors, Complex Analysis (3rd ed., 1979)

### Poincaré disk distance turns Schwarz–Pick into Schwarz’s lemma at zero

**Remember:** Defining d(a,z) = 2 artanh\|(z−a)/(1−āz)\| lets disk automorphisms move any point to 0 and apply Schwarz’s lemma.

*True by definition.* Rank \#1996. MSC 30C20 (Conformal mappings of special domains), 30C80, 30F45. arXiv math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a in the unit disk, the disk automorphism φₐ(z) = (z − a)/(1 − āz) moves a to zero, where ā is the conjugate of a. The Poincaré distance from a to z is 2 artanh\|φₐ(z)\|, so it measures how far z is from zero once a is moved to zero.

**Problem.** Every holomorphic self-map of the open unit disk decreases or preserves Poincaré distance. Equality at two distinct points forces the map to be a disk automorphism.

**How the definition helps.** After moving a and f(a) to zero by automorphisms, Schwarz’s lemma says the new map does not increase the distance from zero (our own). Equality at a point other than zero makes the centred map a rotation, so f is a disk automorphism (our own). The formula agrees with the distance defined by shortest hyperbolic path length (our own).

**Wikipedia:** [Schwarz lemma](https://en.wikipedia.org/wiki/Schwarz_lemma). It says: “decreases the distance of points in the Poincaré metric.”

**Sources:** none listed.

### Fixing a base point and direction makes the Riemann map unique

**Remember:** Normalizing f(a) = 0 and f′(a) &gt; 0 kills all disk automorphisms via Schwarz’s lemma, making Riemann maps unique.

*Rules out counterexamples.* Rank \#3673. MSC 30C35 (General theory of conformal mappings), 30C20. arXiv math.CV. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Fix a point a in a plane domain. A conformal bijection f from the domain to the unit disk is normalized if f(a) = 0 and f′(a) is a positive real number.

**Problem.** For every proper simply connected plane domain and every point a in it, exactly one normalized conformal bijection to the disk exists.

**How the definition helps.** If f and g are normalized, g∘f⁻¹ is a disk automorphism fixing zero, so Schwarz’s lemma makes it a rotation (our own). Its derivative at zero is positive, so the rotation is the identity (our own). Existence follows by moving a map from the Riemann mapping theorem so that a goes to zero and then rotating it (our own).

**Wikipedia:** [Riemann mapping theorem](https://en.wikipedia.org/wiki/Riemann_mapping_theorem). It says: “normalized such that f(a)=0 and f′(a)&gt;0.”

**Sources:** none listed.

### Requiring orientation makes conformal maps exactly the holomorphic ones

**Remember:** Conformal means real derivative is a positive rotation-scaling, i.e., a nonzero complex derivative.

*Rules out counterexamples.* Rank \#486. MSC 30C35 (General theory of conformal mappings). arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A plane map is conformal at a point if its real derivative there is a positive multiple of a rotation (our own). Such a linear map is multiplication by a nonzero complex number. The map is conformal on an open set if this holds at every point.

**Problem.** A map on an open set in the plane is conformal if and only if it is holomorphic with nowhere-zero derivative.

**How the definition helps.** Multiplication by a nonzero complex number is exactly a nonzero complex derivative, so the condition says f is holomorphic with nonzero derivative, and conversely (our own). Complex conjugation keeps unsigned angles but reverses orientation, so its derivative is not a multiple of a rotation (our own).

**Wikipedia:** [Conformal map](https://en.wikipedia.org/wiki/Conformal_map). It says: “If U is an open subset of the complex plane ℂ, then a function f:U→ℂ is conformal if and only if it is holomorphic and its derivative is everywhere non-zero on U.”

**Sources:** none listed.

### Möbius maps on complex lines compose by multiplying matrices

**Remember:** Defining the Riemann sphere as lines in ℂ² makes Möbius composition just 2×2 matrix multiplication.

*True by definition.* Rank \#124. MSC 30C20 (Conformal mappings of special domains), 51B10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Define the Riemann sphere as the set of complex lines through zero in ℂ². An invertible complex 2×2 matrix sends each such line to another line, and this action is its Möbius map.

**Problem.** Möbius maps form a group under composition. The map for AB is the map for B followed by the map for A.

**How the definition helps.** Applying B and then A to a line is the same as applying AB, so composition matches matrix multiplication (our own). The identity matrix fixes every line, and the inverse matrix gives the inverse map (our own).

**nLab:** [Moebius transformation](https://ncatlab.org/nlab/show/Moebius+transformation). It says: “Möbius transformations form a group under composition, isomorphic to the projective linear group”

**Wikipedia:** [Riemann sphere](https://en.wikipedia.org/wiki/Riemann_sphere). It says: “Since they act on projective coordinates, two matrices yield the same Möbius transformation if and only if they differ by a nonzero factor. The group of Möbius transformations is the projective linear group PGL(2,C).”

**Paper or page:** [Möbius Transformations form Group under Composition](https://proofwiki.org/wiki/Möbius_Transformations_form_Group_under_Composition). It says: “Let G be the set of Möbius transformations. Let ∘ denote the composition of mappings. Then (G, ∘) is a group.”

**Sources:** none listed.

### Uniform convergence stabilizes integer zero counts in Hurwitz’s theorem

**Remember:** Compact uniform limits lock circle winding counts, so limits of nonvanishing maps stay zero-free or collapse to 0.

*True by definition.* Rank \#1454. MSC 30C15 (Zeros of polynomials, rational functions, and other analytic functions of one complex variable (e.g., zeros of functions with bounded Dirichlet integral)), 30B60. arXiv math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A sequence (f<sub>n</sub>) of holomorphic functions on a connected open domain G converges locally uniformly to f if sup<sub>K</sub> \|f<sub>n</sub> − f\| → 0 on every compact subset K ⊂ G.

**Problem.** Hurwitz’s theorem states that if holomorphic functions f<sub>n</sub> converge locally uniformly on a domain G to a non-identically-zero limit f, then every zero of f of multiplicity m is approached by exactly m zeros of f<sub>n</sub>; in particular, a limit of nowhere-zero or injective holomorphic maps is either nowhere-zero/injective or constant.

**How the definition helps.** On a tiny circle around a zero z<sub>0</sub> of f where \|f\| ≥ δ &gt; 0, uniform convergence eventually forces \|f<sub>n</sub> − f\| &lt; \|f\|, so Rouché’s theorem locks the inside zero count of f<sub>n</sub> to m (our own). The hard work is the prior Weierstrass theorem that uniform limits of holomorphic functions remain holomorphic.

**Wikipedia:** [Hurwitz's theorem (complex analysis)](https://en.wikipedia.org/wiki/Hurwitz%27s_theorem_%28complex_analysis%29). It says: “In mathematics and in particular the field of complex analysis, Hurwitz's theorem is a theorem associating the zeroes of a sequence of holomorphic, compact locally uniformly convergent functions with that of their corresponding limit.”

**Sources:**

- Conway, Functions of One Complex Variable I (2nd ed., 1978)

### An ordered triple fixes a Möbius transformation

**Remember:** Viewing Möbius maps as PGL<sub>2</sub>(ℂ) acting on lines in ℂ² makes mapping any triple to (0, 1, ∞) unique at once.

*True by definition.* Rank \#243. MSC 30C20 (Conformal mappings of special domains), 30C10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** View points of the Riemann sphere as lines through the origin in ℂ². A Möbius transformation is the action of an invertible 2×2 complex matrix on these lines. Matrices that differ by a nonzero scalar give the same action.

**Problem.** For any two ordered triples of distinct points on the Riemann sphere, exactly one Möbius map sends the first triple to the second in order.

**How the definition helps.** Three distinct lines fix a basis up to one common scalar: choose vectors on the first two lines, scaled so their sum lies on the third (our own). Distinctness makes this choice unique up to a common factor (our own). The matrix that sends one such basis to the other is then unique up to scalar, and it is the required map (our own).

**nLab:** [Riemann sphere](https://ncatlab.org/nlab/show/Riemann+sphere). It says: “the complex projective line”

**Wikipedia:** [Möbius transformation](https://en.wikipedia.org/wiki/M%C3%B6bius_transformation). It says: “for any two ordered triples of distinct points, there is a unique map that takes one triple to the other”

**Sources:** none listed.

### Logarithmic derivatives place critical points in the root convex hull

**Remember:** Writing P′(z)/P(z) = ∑ 1/(z − r<sub>k</sub>) expresses any root of P′ as a positive-weight barycenter of the roots of P.

*True by definition.* Rank \#3107. MSC 30C15 (Zeros of polynomials, rational functions, and other analytic functions of one complex variable (e.g., zeros of functions with bounded Dirichlet integral)), 30C10, 26C10. arXiv math.CV, math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a complex polynomial P(z) = c ∏ (z − r<sub>k</sub>), its logarithmic derivative is P′(z)/P(z) = ∑ 1/(z − r<sub>k</sub>), and the convex hull of its roots is the smallest convex polygon containing all r<sub>k</sub>.

**Problem.** The Gauss–Lucas theorem states that every root of the derivative P′ lies inside the convex hull of the roots of P.

**How the definition helps.** At a zero z of P′ away from the roots of P, conjugating ∑ 1/(z − r<sub>k</sub>) = 0 gives ∑ (z − r<sub>k</sub>)/\|z − r<sub>k</sub>\|² = 0, which solves explicitly for z as a convex combination of the roots r<sub>k</sub> with positive weights 1/\|z − r<sub>k</sub>\|² (our own). No hard work remains once P′/P is expanded by the product rule.

**Wikipedia:** [Gauss–Lucas theorem](https://en.wikipedia.org/wiki/Gauss%E2%80%93Lucas_theorem). It says: “The theorem states that the roots of P′ all lie within the convex hull of the roots of P, that is the smallest convex polygon containing the roots of P.”

**Sources:**

- Marden, Geometry of Polynomials (2nd ed., 1966)

### Homogeneous polynomials count every preimage of a rational map

**Remember:** Writing a rational map as \[P(X,Y):Q(X,Y)\] of degree d lets every value equation have exactly d roots on the sphere.

*Makes the theorem clean to state or prove.* Rank \#249. MSC 30C10 (Polynomials and rational functions of one complex variable), 30D30. arXiv math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A point of the Riemann sphere is \[X:Y\], a nonzero pair of complex numbers up to common scaling, with ∞ = \[1:0\]. A rational map of degree d sends \[X:Y\] to \[P(X,Y):Q(X,Y)\], where P and Q are homogeneous of degree d with no common zero other than (0,0).

**Problem.** A nonconstant rational map of degree d takes each value exactly d times on the sphere, counting a root of order m as m preimages.

**How the definition helps.** The preimages of \[A:B\] are the roots of the single homogeneous equation BP − AQ = 0 of degree d (our own). This polynomial is not zero because the map is nonconstant (our own). A nonzero homogeneous polynomial of degree d in two variables splits over ℂ into d linear factors, counted with multiplicity, which include the point ∞ (our own).

**nLab:** [Riemann sphere](https://ncatlab.org/nlab/show/Riemann+sphere). It says: “the complex projective line”

**Wikipedia:** [Rational function](https://en.wikipedia.org/wiki/Rational_function). It says: “the maximum of the degrees of its constituent polynomials P and Q”

**Sources:** none listed.

### Schwarz–Christoffel derivatives turn polygon angles into power factors

**Remember:** Choosing f′(z) = C ∏ (z−xₖ)<sup>(αₖ/π−1)</sup> gives piecewise-constant argument on ℝ, mapping ℍ onto a polygon.

*Makes the theorem clean to state or prove.* Rank \#9165. MSC 30C30 (Schwarz-Christoffel-type mappings), 30C20, 65E10. arXiv math.CV, math.NA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Schwarz–Christoffel mapping from the upper half-plane ℍ onto a simple polygon with interior angles α₁, …, αₙ is an integral f(z) = A + C ∫ ∏ (ζ − xₖ)<sup>(αₖ/π − 1)</sup> dζ for real prevertices x₁ &lt; ⋯ &lt; xₙ.

**Problem.** Every conformal bijection from the upper half-plane onto the interior of a simple polygon has this explicit integral representation for suitable real prevertices xₖ and constants A, C.

**How the definition helps.** Along each interval between consecutive prevertices on ℝ, arg f′(x) is constant, so the image traces a straight edge, and passing xₖ jumps arg f′ by π − αₖ, turning the boundary by the exact exterior angle of the polygon (our own). The work moves into using Schwarz reflection across each straight side to continue f″/f′ meromorphically to the plane and determining the prevertices (our own).

**Wikipedia:** [Schwarz–Christoffel mapping](https://en.wikipedia.org/wiki/Schwarz%E2%80%93Christoffel_mapping). It says: “In complex analysis, a Schwarz–Christoffel mapping is a conformal map of the upper half-plane or the complex unit disk onto the interior of a simple polygon. Such a map is guaranteed to exist by the Riemann mapping theorem (stated by Bernhard Riemann in 1851); the Schwarz–Christoffel formula provides an explicit construction.”

**Sources:**

- T. A. Driscoll and L. N. Trefethen, Schwarz–Christoffel Mapping (2002)

### Principal parts turn sphere meromorphic functions into rational functions

**Remember:** Subtracting the finite negative-power Laurent principal parts leaves a bounded entire remainder, forcing rationality.

*Makes the theorem clean to state or prove.* Rank \#403. MSC 30D30 (Meromorphic functions of one complex variable (general theory)), 30F10, 30B10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The principal part of a meromorphic function at a pole is the finite sum of negative-power terms of its Laurent series. At infinity, use the coordinate w = 1/z, so the principal part there is a polynomial in z without constant term.

**Problem.** Every meromorphic function on the Riemann sphere equals a constant plus the sum of its principal parts, including the part at infinity. Hence it is rational.

**How the definition helps.** Subtracting all principal parts leaves a function holomorphic on the whole sphere, which is constant (our own). Each finite principal part is rational and the part at infinity is a polynomial, so the function is rational (our own). Compactness of the sphere ensures that there are only finitely many poles (our own).

**nLab:** [Laurent series](https://ncatlab.org/nlab/show/Laurent+series). It says: “if all but finitely many negatively indexed terms are zero.”

**Wikipedia:** [Riemann sphere](https://en.wikipedia.org/wiki/Riemann_sphere). It says: “the field of rational functions on the sphere”

**Sources:** none listed.

### Circle integrals make bounded isolated singularities removable

**Remember:** Shrinking the circle in cₙ = (1/2πi)∮ f(z)(z−a)⁻ⁿ⁻¹ dz kills every negative Laurent term when f is bounded.

*True by definition.* Rank \#2990. MSC 30D30 (Meromorphic functions of one complex variable (general theory)), 30E20. arXiv math.CV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let f be holomorphic on a punctured disk about a. Its Laurent coefficient of degree n is (1/(2πi)) ∮ f(z)(z − a)⁻ⁿ⁻¹ dz over a counterclockwise circle of radius r about a. Every small radius r gives the same value.

**Problem.** A holomorphic function on a punctured disk about a that is bounded near a extends holomorphically over a.

**How the definition helps.** If \|f\| ≤ M, the coefficient of degree −k, with k ≥ 1, has magnitude at most Mrᵏ for every small r, so it is zero (our own). Laurent’s theorem then writes f as a power series, which extends f across a (our own).

**Paper or page:** [Riemann Removable Singularities Theorem](https://proofwiki.org/wiki/Riemann_Removable_Singularities_Theorem). It says: “f is bounded in a deleted neighborhood of z₀.”

**Sources:** none listed.

### The Laurent principal part classifies isolated singularities

**Remember:** Zero, finitely many, or infinitely many negative Laurent terms classify removable, pole, and essential singularities.

*Makes the theorem clean to state or prove.* Rank \#333. MSC 30D30 (Meromorphic functions of one complex variable (general theory)), 30B10. arXiv math.CV. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let f be holomorphic on a disk with its centre a removed. The principal part of f at a is the sum of the negative-power terms of its Laurent series about a.

**Problem.** A zero principal part gives a removable singularity, and finitely many nonzero negative-power terms give a pole if any occur. Infinitely many nonzero negative-power terms give an essential singularity.

**How the definition helps.** If the principal part is zero, what remains is a Taylor series, which extends across a (our own). If its lowest exponent is −m, then (z − a)ᵐf is holomorphic and nonzero at a, so f has a pole (our own). With infinitely many terms neither can happen, since the Laurent expansion is unique (our own).

**Wikipedia:** [Laurent series](https://en.wikipedia.org/wiki/Laurent_series). It says: “the series of terms with negative degree”

**Paper or page:** [Existence of Laurent Series](https://proofwiki.org/wiki/Existence_of_Laurent_Series). It says: “Let f: B′(z₀, R) → ℂ be holomorphic.”

**Sources:** none listed.

### The limit test makes essential singularities have dense images

**Remember:** Calling a singularity essential when f has no finite or ∞ limit makes Casorati–Weierstrass a one-step inversion.

*Rules out counterexamples.* Rank \#9132. MSC 30D30 (Meromorphic functions of one complex variable (general theory)). arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An isolated singularity is essential if the function neither extends holomorphically across it nor tends to infinity there.

**Problem.** On every sufficiently small punctured disk about an essential singularity, the function takes values in every open disk in the complex plane.

**How the definition helps.** If f missed a disk of radius ε about b near the point, then 1/(f − b) would be bounded by 1/ε, so it would extend holomorphically (our own). A nonzero extension value would let f extend, and a zero value would make f tend to infinity (our own). The definition excludes both outcomes (our own).

**Paper or page:** [Weierstrass-Casorati Theorem](https://proofwiki.org/wiki/Weierstrass-Casorati_Theorem). It says: “Let f have an essential singularity at a.”

**Sources:** none listed.

### Local circle integrals make the residue theorem a boundary sum

**Remember:** Defining Res(f,a) as (1/2πi)∮ f dz on a tiny circle turns Cauchy’s theorem on a punctured domain into a sum.

*True by definition.* Rank \#693. MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane), 30D30. arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The residue of f at an isolated singularity a is 1/(2πi) times the integral of f around a small counterclockwise circle about a. Cauchy’s theorem makes the value independent of the radius.

**Problem.** Suppose f is holomorphic on and inside a piecewise smooth simple closed contour except for finitely many interior poles. The counterclockwise integral of f equals 2πi times the sum of their residues.

**How the definition helps.** Remove a small disk around each pole and apply Cauchy’s theorem to the region that is left (our own). Its boundary integral is zero, so the outer integral is the sum of the small circle integrals (our own). By the definition, each circle integral is 2πi times a residue (our own).

**Paper or page:** [Theorem 4.3. (Cauchy's residue theorem)](https://venhance.github.io/napkin/Napkin.pdf). It says: “1/(2πi) ∮γ f(z) dz = ∑\[pole p\] Wind(γ, p) Res(f; p)”

**Sources:** none listed.

### Winding numbers give one Cauchy integral formula for all turns

**Remember:** Defining winding number as (1/2πi)∮ dz/(z−a) handles arbitrary contour turns in one universal Cauchy formula.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#555. MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The winding number of a closed piecewise smooth path γ about a point a off γ is the integral of 1/(z − a) along γ, divided by 2πi. It counts signed turns around a, so a contour that turns twice counts twice.

**Problem.** Let γ be a closed contour in a disk where f is holomorphic, and let a lie in the disk off γ. The integral of f(z)/(z − a) along γ equals 2πi times f(a) times the winding number about a.

**How the definition helps.** Write f(z) = f(a) + (f(z) − f(a)); the second part divided by z − a extends holomorphically at a (our own proof). Cauchy’s theorem in the disk makes its integral zero, and the first part gives 2πi f(a) times the winding number (our own proof).

**Paper or page:** [Theorem 6.1. (Cauchy's integral formula)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Then for any point a in the interior of D, we have f(a) = (1/2πi) ∮γ f(z)/(z − a) dz.”

**Sources:** none listed.

### Zero winding around holes gives Cauchy’s theorem for any contour

**Remember:** Calling a loop null-homologous when its winding vanishes outside U yields Cauchy’s theorem on any domain.

*Rules out counterexamples.* Rank \#261. MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A closed contour in an open set U is null homologous in U when its winding number is zero around every point outside U. The winding number around a point counts the signed turns of the contour about that point.

**Problem.** If f is holomorphic on U, its integral around each null homologous contour in U is zero.

**How the definition helps.** Zero winding excludes loops that encircle a missing point, where f may be singular. In U = ℂ minus zero, the unit circle winds once around zero and the integral of 1/z is 2πi (our own calculation). The general Cauchy theorem proves that zero winding outside U suffices.

**Wikipedia:** [Cauchy's integral theorem](https://en.wikipedia.org/wiki/Cauchy%27s_integral_theorem). It says: “the Cauchy integral theorem does not apply here since f(z) = 1/z is not defined (and is certainly not holomorphic) at z = 0.”

**Paper or page:** [Cauchy-Goursat Theorem/Corollary 1](https://proofwiki.org/wiki/Cauchy-Goursat_Theorem/Corollary_1). It says: “Let Int C ⊆ U, where Int C denotes the interior of C.”

**Sources:**

- [L. V. Ahlfors, Complex Analysis, 3rd ed. (1979), chapter 4, §§4.3–4.5, including A. F. Beardon’s proof.](https://mccuan.math.gatech.edu/courses/6321/lars-ahlfors-complex-analysis-third-edition-mcgraw-hill-science_engineering_math-1979.pdf)

### Defining simple connectivity by primitives gives holomorphic logarithms

**Remember:** Assuming every holomorphic function has a primitive lets ∫ f′/f build a holomorphic logarithm of zero-free f.

*True by definition.* Rank \#4943. MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane), 30C35. arXiv math.CV. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Call a connected open set in the plane holomorphically simply connected if every holomorphic function on it has a holomorphic primitive. A primitive of f is a function whose derivative is f.

**Problem.** Every nowhere-zero holomorphic function f on a holomorphically simply connected set has a holomorphic logarithm g, meaning exp(g) = f.

**How the definition helps.** The definition gives a primitive h of f′/f. Then f exp(−h) has derivative zero, so by connectedness it is a nonzero constant c (our own). Choose b with exp(b) = c; then h + b is a logarithm of f (our own).

**Wikipedia:** [Riemann mapping theorem](https://en.wikipedia.org/wiki/Riemann_mapping_theorem). It says: “(3) ⇒ (4) by integrating f⁻¹ df/dz along γ from a to x to give a branch of the logarithm.”

**Paper or page:** [Existence of logarithms](https://venhance.github.io/napkin/Napkin.pdf). It says: “Let f : U → ℂ be holomorphic. Then f has a logarithm if and only if (1/(2πi)) ∮γ (f′/f) dz = 0 for every contour γ in U.”

**Sources:** none listed.

### The triangle test makes parameter integrals holomorphic

**Remember:** Defining holomorphy by zero triangle integrals lets Fubini prove parameter integrals ∫ f(z, t) dt are holomorphic.

*True by definition.* Rank \#3403. MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Call a continuous function on an open set holomorphic when its integral around the boundary of every solid triangle in the set is zero. Morera’s and Cauchy’s theorems show that this agrees with complex differentiability.

**Problem.** Let f(z, t) be jointly continuous on an open set of complex z times a compact real interval of t. If f is holomorphic in z for each t, its integral over t is holomorphic in z.

**How the definition helps.** Integrate each zero triangle integral over t and swap the order by Fubini’s theorem, using joint continuity on compact sets (our own proof). The parameter integral is continuous by uniform continuity on compact sets, so it passes the triangle test (our own proof).

**Wikipedia:** [Morera's theorem](https://en.wikipedia.org/wiki/Morera%27s_theorem). It says: “This in fact characterizes holomorphy, i.e. f is holomorphic on D if and only if the above conditions hold.”

**Sources:** none listed.

### Residues of 1-forms make all residues on the sphere sum to zero

**Remember:** Defining Res(f, ∞) via the 1-form −f(1/w)dw/w² makes every contour bound both sides, summing sphere residues to 0.

*Makes the theorem clean to state or prove.* Rank \#973. MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane), 30F30. arXiv math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The residue at infinity of f, holomorphic outside some disk, is the residue of the form f(z) dz at the point ∞ of the sphere. In the coordinate w = 1/z this form is −f(1/w) dw/w², so the residue is the coefficient of w⁻¹ in −f(1/w)/w².

**Problem.** Let f be holomorphic on the plane except at finitely many isolated singular points. Then the sum of all its residues, including the residue at infinity, is zero.

**How the definition helps.** One integral of f(z) dz over a large circle computes both sides, so the residues cancel (our own). Counterclockwise, the residue theorem gives 2πi times the sum of the finite residues (our own). In w = 1/z the same path circles zero clockwise, giving −2πi times the residue at infinity (our own).

**Wikipedia:** [Residue at infinity](https://en.wikipedia.org/wiki/Residue_at_infinity), [Residue (complex analysis)](https://en.wikipedia.org/wiki/Residue_%28complex_analysis%29). It says: “the reason that we consider instead −(1/z²) f(1/z) is that one does not take residues of functions, but of differential forms”

**Sources:** none listed.

### Symmetric principal values give real poles half a residue

**Remember:** Excising symmetric intervals (a − ε, a + ε) around simple real poles lets indented semicircles pick up half a residue.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4226. MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane). arXiv math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The principal value of a real-line integral removes an interval (a − ε, a + ε) centred at each real pole a. It then lets ε shrink to zero and the outer endpoints tend to ±∞.

**Problem.** Suppose a rational function decays at least as fast as 1/\|z\|² at infinity and each real pole is simple. Its principal value equals 2πi times the upper-half-plane residue sum plus πi times the real residue sum.

**How the definition helps.** Each centred gap is closed by a small upper semicircle, whose integral tends to −πi times the residue at a simple pole (our own). The residue theorem on the closed contour and the decay on the large semicircle give the rest (our own).

**Wikipedia:** [Cauchy principal value](https://en.wikipedia.org/wiki/Cauchy_principal_value). It says: “where the portion inside the disk of radius ε around the pole has been removed.”

**Paper or page:** [Residue at Simple Pole](https://proofwiki.org/wiki/Residue_at_Simple_Pole). It says: “Let f have a simple pole at a.”

**Sources:** none listed.

### Adding a point at infinity makes poles ordinary holomorphic points

**Remember:** Adding ∞ with chart 1/z turns poles into ordinary points and identifies rational maps with sphere endomorphisms.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#33. MSC 30F10 (Compact Riemann surfaces and uniformization), 30D30. arXiv math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Riemann sphere is the plane with one point ∞ added, with coordinate 1/z near ∞. So a map is holomorphic at a point it sends to ∞ when 1/f is holomorphic there.

**Problem.** Every rational function extends to a holomorphic map from the Riemann sphere to itself that sends its poles to ∞. Apart from the constant map to ∞, these are all the holomorphic maps from the sphere to itself.

**How the definition helps.** At each pole of a rational function f, 1/f is holomorphic, which is what the coordinate at ∞ requires (our own). At z = ∞, f(1/w) is again a rational function of w, so the same test applies there (our own). Conversely, a sphere map other than constant ∞ has finitely many poles by compactness (our own). Subtracting their rational principal parts leaves a holomorphic function on the compact sphere, which is constant (our own).

**Wikipedia:** [Riemann sphere](https://en.wikipedia.org/wiki/Riemann_sphere). It says: “For example, any rational function on the complex plane can be extended to a holomorphic function on the Riemann sphere, with the poles of the rational function mapping to infinity.”

**Sources:** none listed.

### Positive Jacobians of holomorphic transitions orient every Riemann surface

**Remember:** Every holomorphic transition has Jacobian \|f′\|² &gt; 0, giving every Riemann surface a canonical orientation at once.

*True by definition.* Rank \#226. MSC 30F99 (Riemann surfaces). arXiv math.CV, math.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A smooth surface is orientable when it has an atlas whose coordinate changes all have positive Jacobian determinant. A Riemann surface has an atlas whose coordinate changes are holomorphic bijections, so their real derivatives are multiplications by nonzero complex numbers.

**Problem.** Every Riemann surface is orientable.

**How the definition helps.** The complex atlas is already an oriented atlas. Multiplication by α, the nonzero complex derivative of a coordinate change, has real determinant \|α\|² &gt; 0.

**Wikipedia:** [Riemann surface](https://en.wikipedia.org/wiki/Riemann_surface). It says: “However, the real determinant of multiplication by a complex number α equals \|α\|², so the Jacobian of h has positive determinant. Consequently, the complex atlas is an oriented atlas.”

**Sources:** none listed.

### Exponential damping extends the maximum principle to unbounded sectors

**Remember:** Multiplying f by exp(−ε z<sup>β</sup>) crushes sub-exponential growth at ∞ so the maximum principle survives as ε → 0.

*Makes the theorem clean to state or prove.* Rank \#5891. MSC 30A10 (Inequalities in the complex plane), 30C80. arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** On an unbounded sector of opening π/α, a Phragmén–Lindelöf auxiliary factor is h\_ε(z) = exp(−ε z<sup>β</sup>) with β slightly smaller than α so Re(z<sup>β</sup>) ≥ c \|z\|<sup>β</sup> &gt; 0 throughout the sector.

**Problem.** The Phragmén–Lindelöf principle states that if f is holomorphic on a sector of opening π/α, bounded by M on its boundary, and grows slower than exp(C \|z\|<sup>β</sup>) for some β &lt; α, then \|f(z)\| ≤ M everywhere in the sector.

**How the definition helps.** On large truncated arcs of the sector, \|f h\_ε\| → 0, so the ordinary maximum modulus principle bounds \|f h\_ε\| ≤ M everywhere; letting ε → 0 recovers \|f\| ≤ M (our own). The hard work is matching the auxiliary exponent β strictly below the critical angle exponent α.

**Wikipedia:** [Phragmén–Lindelöf principle](https://en.wikipedia.org/wiki/Phragm%C3%A9n%E2%80%93Lindel%C3%B6f_principle). It says: “In complex analysis, the Phragmén–Lindelöf principle (or method), first formulated by Lars Edvard Phragmén (1863–1937) and Ernst Leonard Lindelöf (1870–1946) in 1908, is a technique which employs an auxiliary, parameterized function to prove the boundedness of a holomorphic function f on an unbounded domain Ω when an additional (usually mild) condition constraining the growth of \|f\| on Ω is given.”

**Sources:**

- Stein &amp; Shakarchi, Complex Analysis (2003)

### Disk sup-norm controls a polynomial’s derivative by its degree

**Remember:** Measuring a degree-n polynomial on the unit circle lets its n-th power dominate at ∞, yielding ‖P′‖<sub>∞</sub> ≤ n‖P‖<sub>∞</sub>.

*True by definition.* Rank \#11764. MSC 30A10 (Inequalities in the complex plane), 30C10. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a complex polynomial P of degree n, its unit-disk maximum modulus is ‖P‖<sub>∞</sub> = max<sub>\|z\|=1</sub> \|P(z)\|, matching the maximum on \|z\| ≤ 1 by the maximum modulus principle.

**Problem.** Bernstein’s inequality states that for every complex polynomial P of degree n, max<sub>\|z\|=1</sub> \|P′(z)\| ≤ n max<sub>\|z\|=1</sub> \|P(z)\|, with equality if and only if P(z) = α z<sup>n</sup>.

**How the definition helps.** Comparing P with c z<sup>n</sup> via Rouché’s theorem and Gauss–Lucas (or the Fejér interpolation kernel on roots of unity) converts the degree-n boundary growth of z<sup>n</sup> directly into the sharp factor n on P′ (our own). The hard work is keeping the constant sharp at n rather than losing a factor from Cauchy’s integral formula.

**Wikipedia:** [Bernstein's theorem (polynomials)](https://en.wikipedia.org/wiki/Bernstein%27s_theorem_%28polynomials%29). It says: “Then for every polynomial P(z) of degree n we have max<sub>\|z\|=1</sub> \|P′(z)\| ≤ n max<sub>\|z\|=1</sub> \|P(z)\| and equality holds if and only if P(z) = α z<sup>n</sup>.”

**Sources:**

- Rahman &amp; Schmeisser, Analytic Theory of Polynomials (2002)

### Continuity plus Cauchy–Riemann removes C¹ smoothness from holomorphy

**Remember:** Asking only continuity and pointwise Cauchy–Riemann equations already suffices for holomorphy without C¹ derivatives.

*Rules out counterexamples.* Rank \#10501. MSC 30A05 (Monogenic and polygenic functions of one complex variable). arXiv math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A continuous function f = u + iv on an open set Ω ⊂ ℂ satisfies the pointwise Cauchy–Riemann condition if the partial derivatives u<sub>x</sub>, u<sub>y</sub>, v<sub>x</sub>, v<sub>y</sub> exist everywhere in Ω and satisfy u<sub>x</sub> = v<sub>y</sub> and u<sub>y</sub> = −v<sub>x</sub>.

**Problem.** The Looman–Menchoff theorem states that every continuous function on an open planar set whose partial derivatives exist everywhere and satisfy the Cauchy–Riemann equations is holomorphic.

**How the definition helps.** Continuity rules out pathological counterexamples like exp(−1/z⁴) at 0, while the Baire category theorem finds a dense open set of uniform difference-quotient bounds where Morera’s theorem applies (our own). The hard work is upgrading pointwise partial derivatives to local integrability across the exceptional closed set.

**Wikipedia:** [Looman–Menchoff theorem](https://en.wikipedia.org/wiki/Looman%E2%80%93Menchoff_theorem). It says: “In the mathematical field of complex analysis, the Looman–Menchoff theorem states that a continuous complex-valued function defined in an open set of the complex plane is holomorphic if and only if it satisfies the Cauchy–Riemann equations.”

**Sources:**

- Narasimhan &amp; Nievergelt, Complex Analysis in One Variable (2001)

### Germs as a covering space make monodromy follow from path lifting

**Remember:** Local analytic germs form a sheaf space where continuation lifts homotopic paths to identical endpoints.

*True by definition. Confidence: medium.* Rank \#2188. MSC 30B40 (Analytic continuation of functions of one complex variable), 30F99. arXiv math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A germ at z is an analytic function near z, with two counted equal if they agree on some neighborhood of z. In the space of all germs, the germs of one analytic function on a disk form an open set that maps bijectively onto the disk. Continuing a germ along a path means lifting the path to this space (our own).

**Problem.** Let G be a simply connected open region in the plane. If a germ at a point of G continues along every path in G from that point, it extends to one holomorphic function on G.

**How the definition helps.** Continuation along a path is its lift, and lifts of nearby paths with fixed endpoints end at the same germ (our own). So the endpoint germ is constant along homotopies, and simple connectivity makes it path independent (our own). These germs agree locally, so they define one holomorphic function on G (our own).

**Wikipedia:** [Analytic continuation](https://en.wikipedia.org/wiki/Analytic_continuation), [Monodromy theorem](https://en.wikipedia.org/wiki/Monodromy_theorem). It says: “In the above language this means that if G is a simply connected domain, and S is a sheaf whose set of base points contains G, then there exists an analytic function f on G whose germs belong to S.”

**Paper or page:** [Uniqueness of Analytic Continuation](https://proofwiki.org/wiki/Uniqueness_of_Analytic_Continuation). It says: “Let F₁ and F₂ be analytic continuations of f to V. Then F₁ = F₂.”

**Sources:** none listed.

### Divergent reciprocal exponents characterize completeness of power systems

**Remember:** Testing a power system {x<sup>λ<sub>n</sub></sup>} against measures turns denseness into Blaschke non-vanishing, i.e., ∑ 1/λ<sub>n</sub> = ∞.

*True by definition.* Rank \#7591. MSC 30B60 (Completeness problems, closure of a system of functions of one complex variable), 41A30. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A sequence of exponents 0 &lt; λ<sub>1</sub> &lt; λ<sub>2</sub> &lt; ⋯ is complete in C(\[a, b\]) (0 &lt; a &lt; b) if finite linear combinations of {x<sup>λ<sub>n</sub></sup>} are uniformly dense.

**Problem.** The Müntz–Szász theorem states that {x<sup>λ<sub>n</sub></sup>} is dense in C(\[a, b\]) (and with 1 added, in C(\[0, b\])) if and only if ∑<sub>n=1</sub><sup>∞</sup> 1/λ<sub>n</sub> = ∞.

**How the definition helps.** By Hahn–Banach and Riesz representation, denseness fails iff some nonzero measure μ has Laplace–Mellin transform F(z) = ∫ x<sup>z</sup> dμ(x) vanishing at every λ<sub>n</sub>; because F is bounded on the right half-plane, Blaschke’s zero condition matches ∑ 1/λ<sub>n</sub> &lt; ∞ exactly (our own). The hard work is proving the converse when the sum converges.

**Wikipedia:** [Müntz–Szász theorem](https://en.wikipedia.org/wiki/M%C3%BCntz%E2%80%93Sz%C3%A1sz_theorem). It says: “The theorem, in a special case, states that a necessary and sufficient condition for the monomials x<sup>n</sup>, n ∈ S ⊂ ℕ to span a dense subset of the Banach space C\[a,b\] of all continuous functions with complex number values on the closed interval \[a,b\] with a &gt; 0, with the uniform norm, is that the sum ∑<sub>n∈S</sub> 1/n of the reciprocals, taken over S, should diverge.”

**Sources:**

- Rudin, Real and Complex Analysis (3rd ed., 1987)

### The abscissa of convergence gives every Dirichlet series a half-plane

**Remember:** The infimum σ<sub>c</sub> of Re(s) where ∑ aₙn⁻ˢ converges cuts ℂ into a right half-plane of holomorphicity.

*Makes the theorem clean to state or prove.* Rank \#721. MSC 30B50 (Dirichlet series, exponential series and other series in one complex variable), 11M41. arXiv math.CV, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The abscissa of convergence σ<sub>c</sub> of a Dirichlet series ∑<sub>n=1</sub><sup>∞</sup> aₙn⁻ˢ is the infimum of real numbers σ such that the series converges for Re(s) &gt; σ, taking −∞ if it converges everywhere and +∞ if nowhere.

**Problem.** Every Dirichlet series converges on the open half-plane Re(s) &gt; σ<sub>c</sub>, diverges on Re(s) &lt; σ<sub>c</sub>, and defines a holomorphic function on Re(s) &gt; σ<sub>c</sub> with uniform convergence on every compact subset.

**How the definition helps.** Summation by parts shows that convergence at a single point s₀ forces convergence in every Stolz wedge right of s₀, so the maximal open region of convergence is always a vertical half-plane bounded by Re(s) = σ<sub>c</sub> (our own). Unlike power series, conditional and absolute convergence can occupy distinct half-planes separated by a strip of width up to 1 (our own).

**Wikipedia:** [Dirichlet series](https://en.wikipedia.org/wiki/Dirichlet_series). It says: “In general σ is the abscissa of convergence of a Dirichlet series if it converges for Re(s) &gt; σ and diverges for Re(s) &lt; σ. This is the analogue for Dirichlet series of the radius of convergence for power series.”

**Sources:**

- G. H. Hardy and M. Riesz, The General Theory of Dirichlet's Series (1915)

### Independent Rademacher signs turn a circle of convergence into a natural boundary

**Remember:** Multiplying power-series terms by i.i.d. ±1 Rademacher signs makes continuability a tail event of probability 0.

*True by definition.* Rank \#8519. MSC 30B20 (Random power series in one complex variable), 60G15. arXiv math.CV, math.PR. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Given a power series ∑ a<sub>n</sub> z<sup>n</sup> of radius 1, its Rademacher randomization is ∑ ε<sub>n</sub> a<sub>n</sub> z<sup>n</sup> where (ε<sub>n</sub>) are independent uniform ±1 Rademacher variables; analytic continuation past a boundary arc depends only on the tail of (ε<sub>n</sub>).

**Problem.** By the Rademacher–Steinhaus theorem, if ∑ a<sub>n</sub> z<sup>n</sup> has radius of convergence 1, then almost surely the unit circle is a natural boundary for ∑ ε<sub>n</sub> a<sub>n</sub> z<sup>n</sup>.

**How the definition helps.** Because any finite prefix of a power series is an entire polynomial, continuability across a fixed arc is a tail event with probability 0 or 1 by Kolmogorov’s zero–one law; flipping signs on a subsequence would force continuation of the deterministic series if probability were 1 (our own). The hard work is covering the uncountable circle by countably many rational arcs.

**Wikipedia:** [Rademacher system](https://en.wikipedia.org/wiki/Rademacher_system), [Kolmogorov's zero–one law](https://en.wikipedia.org/wiki/Kolmogorov%27s_zero%E2%80%93one_law). It says: “Kolmogorov's zero–one law, named in honor of Andrey Nikolaevich Kolmogorov, specifies that a certain type of event, namely a tail event of independent σ-algebras, will either almost surely happen or almost surely not happen; that is, the probability of such an event occurring is zero or one.”

**Sources:**

- Kahane, Some Random Series of Functions (2nd ed., 1985)

### Diagonal dominance \|b<sub>n</sub>\| ≥ \|a<sub>n</sub>\| + 1 makes continued fractions converge absolutely

**Remember:** Demanding \|b<sub>n</sub>\| ≥ \|a<sub>n</sub>\| + 1 forces every Möbius step into the unit disk and makes convergent increments summable.

*Rules out counterexamples.* Rank \#11145. MSC 30B70 (Continued fractions; complex-analytic aspects), 40A15. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continued fraction K(a<sub>n</sub>/b<sub>n</sub>) satisfies the Śleszyński–Pringsheim condition if \|b<sub>n</sub>\| ≥ \|a<sub>n</sub>\| + 1 for every n ≥ 1, with convergents A<sub>n</sub>/B<sub>n</sub>.

**Problem.** The Śleszyński–Pringsheim theorem states that any continued fraction satisfying \|b<sub>n</sub>\| ≥ \|a<sub>n</sub>\| + 1 converges absolutely to a value x with \|x\| ≤ 1, meaning ∑ \|A<sub>n</sub>/B<sub>n</sub> − A<sub>n−1</sub>/B<sub>n−1</sub>\| &lt; ∞.

**How the definition helps.** The inequality \|b<sub>n</sub>\| ≥ \|a<sub>n</sub>\| + 1 makes each step map the closed unit disk into itself and forces \|B<sub>n</sub>\| − \|B<sub>n−1</sub>\| ≥ \|a<sub>n</sub>\|(\|B<sub>n−1</sub>\| − \|B<sub>n−2</sub>\|), telescoping the difference sum directly (our own). The hard work is establishing the monotone denominator-gap induction.

**Wikipedia:** [Śleszyński–Pringsheim theorem](https://en.wikipedia.org/wiki/%C5%9Aleszy%C5%84ski%E2%80%93Pringsheim_theorem). It says: “It states that if n is a positive integer and (a<sub>n</sub>), (b<sub>n</sub>) are sequences of real numbers such that \|b<sub>n</sub>\| ≥ \|a<sub>n</sub>\| + 1 for all n, then a<sub>1</sub>/(b<sub>1</sub> + a<sub>2</sub>/(b<sub>2</sub> + ⋯)) converges absolutely to a number x satisfying \|x\| ≤ 1.”

**Sources:**

- Lorentzen &amp; Waadeland, Continued Fractions with Applications (1992)

### Summatory weights expose mean squares of Dirichlet polynomials

**Remember:** Packaging coefficients as S(x) = ∑<sub>n≤x</sub> a(n) turns Dirichlet L² vertical-line means into Plancherel Mellin norms.

*Makes the theorem clean to state or prove.* Rank \#10964. MSC 30B50 (Dirichlet series, exponential series and other series in one complex variable), 44A15. arXiv math.NT, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The summatory function of a finite Dirichlet polynomial A(s) = ∑ a(n) exp(−s log n) is S(x), the sum of a(n) over n ≤ x.

**Problem.** For every σ &gt; 0, the integral of \|S(x)\|² x<sup>(−1−2σ)</sup> over x &gt; 0 equals 1/(2π) times the integral of \|A(σ+it)/(σ+it)\|² over real t.

**How the definition helps.** On the log scale the summatory function has Fourier transform A(σ+it)/(σ+it), so Plancherel’s theorem gives the identity (our own). Precisely, put F(u) = exp(−σu)S(exp u), so that x = exp u turns the left side into the integral of \|F(u)\|² (our own). Each a(n) contributes the integral of exp(−(σ+it)u) from log n to ∞ to the transform of F (our own). Plancherel’s theorem equates the square integrals of F and its transform, which brings the factor 1/(2π).

**nLab:** [Mellin transform](https://ncatlab.org/nlab/show/Mellin+transform). It says: “its Mellin transform is the function given by the integral expression”

**Paper or page:** [Helson's conjecture for smooth numbers](https://arxiv.org/abs/2511.03430). It says: “\\int \_0<sup>\\infty</sup> \\frac{\|\\sum <sub>1\\leqslant n \\leqslant x</sub> a<sub>n</sub>\|<sup>2}{x</sup><sup>1 + 2 \\sigma </sup>} \\,  dx \\,  = \\frac{1}{2\\pi } \\int <sub>-\\infty </sub><sup>\\infty </sup> \\biggl\| \\frac{A(\\sigma + i t)}{\\sigma + it} \\biggr\|<sup>2</sup> \\,  dt \\,  .”

**Sources:**

- [Seth Hardy, Max Wenqiang Xu, Helson's conjecture for smooth numbers](https://arxiv.org/abs/2511.03430)

### Hadamard exponent gaps turn the convergence circle into a natural boundary

**Remember:** Geometric gaps n<sub>k+1</sub>/nₖ ≥ λ &gt; 1 bar analytic continuation across any arc of the convergence circle.

*Rules out counterexamples.* Rank \#12165. MSC 30B30 (Boundary behavior of power series in one complex variable; over-convergence), 30B10. arXiv math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A power series ∑ aₖ z<sup>n<sub>k</sub></sup> with radius of convergence 1 has Hadamard gaps (is lacunary) if there is a constant λ &gt; 1 such that n<sub>k+1</sub>/nₖ ≥ λ for all k ≥ 1.

**Problem.** Hadamard’s gap theorem states that a power series with Hadamard gaps and radius of convergence 1 cannot be analytically continued across any arc of the unit circle; the unit circle is a natural boundary.

**How the definition helps.** Large exponent gaps prevent adjacent terms from cancelling after a conformal change of variable z = ½(wᵖ + wᵖ⁺¹) that pushes one boundary point outside the disk, forcing the expanded series to diverge if it could continue (our own). The gap ratio λ &gt; 1 cleanly excludes ordinary power series that continue past isolated poles on the circle (our own).

**Wikipedia:** [Lacunary function](https://en.wikipedia.org/wiki/Lacunary_function). It says: “A series can be lacunary in the sense of having Hadamard or Fabry gaps (or lacunae). They are associated with the Hadamard gap theorem and the Fabry gap theorem stating that a lacunary Taylor series cannot be analytically continued outside its disk of convergence.”

**Sources:**

- J. Hadamard, Essai sur l'étude des fonctions données par leur développement de Taylor (1892)

### Measurable Beltrami coefficients give the measurable Riemann map

**Remember:** Solving f<sub>z</sub>̄ = μf<sub>z</sub> in Sobolev space for measurable ‖μ‖∞ &lt; 1 produces quasiconformal uniformization for any μ.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#3094. MSC 30C62 (Quasiconformal mappings in the complex plane). arXiv math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A quasiconformal map here is an orientation-preserving homeomorphism f with locally square-integrable weak first derivatives that solves the Beltrami equation f<sub>z</sub>̄ = μf<sub>z</sub> almost everywhere. Here f<sub>z</sub> = (∂f/∂x − i ∂f/∂y)/2 and f<sub>z</sub>̄ = (∂f/∂x + i ∂f/∂y)/2. Because the derivatives are weak, μ need only be measurable with \|μ\| ≤ k almost everywhere, for some k &lt; 1.

**Problem.** Let D ≠ ℂ be a simply connected plane domain and μ a measurable function on D with ‖μ‖∞ &lt; 1. Then some quasiconformal homeomorphism of D onto the unit disc solves the Beltrami equation for μ.

**How the definition helps.** Weak derivatives give f<sub>z</sub>̄ = μf<sub>z</sub> a meaning for every measurable μ with ‖μ‖∞ &lt; 1, so the theorem can be stated for all of them (our own). The deep step solves the equation on the whole plane, with μ set to zero outside D (our own). The Riemann mapping theorem then carries the image of D onto the disc, and for μ = 0 the theorem is the Riemann mapping theorem (our own).

**Wikipedia:** [Quasiconformal mapping](https://en.wikipedia.org/wiki/Quasiconformal_mapping). It says: “suppose that μ : D → ℂ is Lebesgue measurable and satisfies ‖μ‖∞&lt;1. Then there is a quasiconformal homeomorphism f from D to the unit disk which is in the Sobolev space W1,2(D)”

**Sources:**

- [C. B. Morrey, On the solutions of quasi-linear elliptic partial differential equations, Transactions of the American Mathematical Society 43 (1938)](https://doi.org/10.1090/s0002-9947-1938-1501936-8)
- [L. Ahlfors and L. Bers, Riemann's Mapping Theorem for Variable Metrics, Annals of Mathematics 72 (1960)](https://doi.org/10.2307/1970141)

### The Bergman reproducing kernel turns L² holomorphic projection into an integral

**Remember:** Representing f(z) = ⟨f, K(·,z)⟩ turns L² holomorphic projection into a conformally covariant integral kernel.

*True by definition.* Rank \#1802. MSC 30C40 (Kernel functions in one complex variable and applications), 30H20, 45H05. arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On a planar domain D, the Bergman space A²(D) consists of square-integrable holomorphic functions, and its Bergman kernel K(z, ζ) is the unique function holomorphic in z and antiholomorphic in ζ such that f(z) = ∫<sub>D</sub> f(ζ) K(z, ζ) dA(ζ) for all f ∈ A²(D).

**Problem.** For any orthonormal basis {φₙ} of A²(D), K(z, ζ) = ∑ φₙ(z) conj(φₙ(ζ)) gives the orthogonal projection from L²(D) onto A²(D), and under any biholomorphism F: D₁ → D₂ it transforms by K₁(z, ζ) = K₂(F(z), F(ζ)) F′(z) conj(F′(ζ)).

**How the definition helps.** Area mean value bounds \|f(z)\| by ‖f‖<sub>L²</sub> on every compact disk, so point evaluation is continuous and Riesz representation produces K(z, ζ) canonically without choosing coordinates (our own). The change-of-variables Jacobian \|F′\|² transfers the inner product isometrically, forcing the kernel transformation law and reconstructing Riemann maps from K (our own).

**Wikipedia:** [Bergman kernel](https://en.wikipedia.org/wiki/Bergman_kernel), [Bergman space](https://en.wikipedia.org/wiki/Bergman_space). It says: “By the Riesz representation theorem, this functional can be represented as the inner product with an element of L<sup>2,h</sup>(D), which is to say that ev<sub>z</sub> f = ∫<sub>D</sub> f(ζ) conj(η<sub>z</sub>(ζ)) dμ(ζ). The Bergman kernel K is defined by K(z, ζ) = conj(η<sub>z</sub>(ζ)).”

**Sources:**

- S. Bergman, The Kernel Function and Conformal Mapping (1950)

### Normalizing schlicht maps forces every image to cover the 1/4-disk

**Remember:** Normalizing univalent disk maps to f(0) = 0, f′(0) = 1 lets an omitted value w produce \|a<sub>2</sub> + 1/w\| ≤ 2, forcing \|w\| ≥ 1/4.

*True by definition.* Rank \#4890. MSC 30C25 (Covering theorems in conformal mapping theory), 30C55. arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A normalized univalent (schlicht) map f: 𝔻 → ℂ satisfies f(0) = 0 and f′(0) = 1; omitting a value w ≠ 0 lets one form the shifted normalized univalent map g(z) = w f(z)/(w − f(z)).

**Problem.** The Koebe quarter theorem states that the image of every injective holomorphic map f: 𝔻 → ℂ contains the open disk of center f(0) and radius \|f′(0)\|/4, with 1/4 sharp for the Koebe function.

**How the definition helps.** Expanding g(z) = z + (a<sub>2</sub> + 1/w)z² + ⋯ and applying Bieberbach’s bound \|a<sub>2</sub>\| ≤ 2 to both f and g gives \|1/w\| ≤ \|a<sub>2</sub>\| + \|a<sub>2</sub> + 1/w\| ≤ 4, so \|w\| ≥ 1/4 immediately (our own). The hard work sits in proving \|a<sub>2</sub>\| ≤ 2 via Gronwall’s area theorem.

**Wikipedia:** [Koebe quarter theorem](https://en.wikipedia.org/wiki/Koebe_quarter_theorem). It says: “The image of an injective analytic function f : 𝔻 → ℂ from the unit disk 𝔻 onto a subset of the complex plane contains the disk whose center is f(0) and whose radius is \|f′(0)\|/4.”

**Sources:**

- Duren, Univalent Functions (1983)

### Jordan boundaries extend Riemann maps to closed-disk homeomorphisms

**Remember:** Requiring ∂Ω to be a simple closed Jordan curve rules out slits and combs, making the Riemann map a homeomorphism on 𝔻̄.

*Rules out counterexamples.* Rank \#4418. MSC 30C35 (General theory of conformal mappings), 30D40. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Jordan domain in ℂ is the bounded interior component of a Jordan curve, i.e., a topological embedding of the circle S¹ into ℂ.

**Problem.** Carathéodory’s theorem states that every conformal bijection from the open unit disk 𝔻 onto a Jordan domain Ω extends continuously to a homeomorphism from the closed disk 𝔻̄ onto Ω̄.

**How the definition helps.** A Jordan boundary is locally connected with every boundary point accessible uniquely from one side, so every prime end collapses to a single point and Wolff’s length-area bound forces oscillation to vanish at the circle (our own). The hard work is proving that small concentric arcs in 𝔻 map to short crosscuts separating Ω.

**Wikipedia:** [Carathéodory's theorem (conformal mapping)](https://en.wikipedia.org/wiki/Carath%C3%A9odory%27s_theorem_%28conformal_mapping%29). It says: “The theorem, published by Carathéodory in 1913, states that any conformal mapping sending the unit disk to some region in the complex plane bounded by a Jordan curve extends continuously to a homeomorphism from the unit circle onto the Jordan curve.”

**Sources:**

- Pommerenke, Boundary Behaviour of Conformal Maps (1992)

### The conformal PDE system makes every conformal map in ℝⁿ (n ≥ 3) Möbius

**Remember:** Writing conformality in ℝⁿ as Df<sup>T</sup> Df = \|det Df\|<sup>2/n</sup> I overdetermines the system for n ≥ 3, leaving only Möbius maps.

*True by definition.* Rank \#5895. MSC 30C65 (Quasiconformal mappings in ℝ<sup>n</sup>, other generalizations), 53C18. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A mapping f: Ω → ℝⁿ on a domain Ω ⊂ ℝⁿ (n ≥ 3) is conformal if it satisfies the nonlinear Cauchy–Riemann system Df<sup>T</sup> Df = \|det Df\|<sup>2/n</sup> I (in the smooth or weak Sobolev W<sup>1,n</sup><sub>loc</sub> sense).

**Problem.** Liouville’s theorem on conformal mappings states that for n ≥ 3, every conformal mapping on a domain of ℝⁿ is the restriction of a Möbius transformation—a composition of translations, dilations, orthogonal maps, and inversions.

**How the definition helps.** For n ≥ 3, vanishing of the Weyl conformal curvature tensor or computing third derivatives of the conformal factor λ = \|det Df\|<sup>1/n</sup> forces ∇²(λ<sup>−1</sup>) to be a scalar multiple of the identity, leaving only inversions and similarities (our own). The hard work in the modern Reshetnyak–Iwaniec theorem is removing C³ smoothness down to weak W<sup>1,n</sup><sub>loc</sub> maps.

**Wikipedia:** [Liouville's theorem (conformal mappings)](https://en.wikipedia.org/wiki/Liouville%27s_theorem_%28conformal_mappings%29). It says: “It states that every smooth conformal mapping on a domain of ℝⁿ, where n &gt; 2, can be expressed as a composition of translations, homotheties, orthogonal transformations and inversions: they are Möbius transformations (in n dimensions).”

**Sources:**

- Iwaniec &amp; Martin, Geometric Function Theory and Non-linear Analysis (2001)

### Harmonic measure turns conformal invariance into modulus bounds

**Remember:** Defining ω(z, E, D) as the harmonic solution for boundary indicator 1<sub>E</sub> makes log\|f\| bounds follow from comparison.

*Makes the theorem clean to state or prove.* Rank \#2917. MSC 30C85 (Capacity and harmonic measure in the complex plane), 31A15. arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a planar domain D and a boundary subset E ⊂ ∂D, the harmonic measure ω(z, E, D) is the value at z of the harmonic function on D with boundary values 1 on E and 0 on ∂D ∖ E (equivalently, the probability Brownian motion from z first hits ∂D inside E).

**Problem.** Nevanlinna’s two-constants theorem states that if f is holomorphic on D with \|f\| ≤ M everywhere and \|f\| ≤ m on E ⊂ ∂D, then log\|f(z)\| ≤ ω(z, E, D) log m + (1 − ω(z, E, D)) log M throughout D.

**How the definition helps.** Because log\|f\| is subharmonic and bounded above on ∂D by the harmonic combination of log m and log M weighted by ω, the maximum principle yields the inequality in one line (our own). Conformal invariance of harmonic functions immediately transfers explicit estimates from the disk or half-plane to arbitrary domains (our own).

**Wikipedia:** [Harmonic measure](https://en.wikipedia.org/wiki/Harmonic_measure). It says: “In the complex plane, harmonic measure can be used to estimate the modulus of an analytic function inside a domain D given bounds on the modulus on the boundary of the domain; a special case of this principle is Hadamard's three-circle theorem.”

**Sources:**

- J. B. Garnett and D. E. Marshall, Harmonic Measure (2005)

### Extremal length distortion gives Grötzsch’s rectangle bound at once

**Remember:** Defining K-quasiconformal by stretching extremal length ≤ K makes Grötzsch’s rectangle bound immediate.

*True by definition.* Rank \#4288. MSC 30C62 (Quasiconformal mappings in the complex plane), 30C75. arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The extremal length of a family Γ of curves in a plane domain is the supremum of L(ρ)²/A(ρ) over weights ρ ≥ 0 of finite positive area, where L(ρ) is the least ρ-length of a curve of Γ and A(ρ) = ∫ρ² dA is the ρ-area. A homeomorphism f between plane domains is K-quasiconformal if the extremal length of every curve family Γ is at most K times the extremal length of its image family f(Γ). The analytic definition instead asks that the derivative of f send small circles to ellipses with axis ratio at most K.

**Problem.** Let f be a K-quasiconformal map from an a × b rectangle onto an a′ × b′ rectangle that extends to a homeomorphism of the closed rectangles and sends each side to the matching side. Then (a/b)/K ≤ a′/b′ ≤ K(a/b), so no such map has a smaller dilatation than the affine stretch between the two rectangles (Grötzsch).

**How the definition helps.** The curves that join the two vertical sides have extremal length a/b, and f carries them to the curves that join the vertical sides of the image, so the definition gives a/b ≤ K·a′/b′ at once (our own). The curves that join the horizontal sides give the other bound in the same way (our own). The work went into the computation that the rectangle has extremal length a/b, which is Grötzsch's length–area argument, and into the theorem that this definition agrees with the analytic one, under which the affine stretch has K equal to the quotient of the two shapes (our own).

**Wikipedia:** [Quasiconformal mapping](https://en.wikipedia.org/wiki/Quasiconformal_mapping), [Extremal length](https://en.wikipedia.org/wiki/Extremal_length). It says: “A definition based on the notion of extremal length is as follows. If there is a finite K such that for every collection Γ of curves in D the extremal length of Γ is at most K times the extremal length of {f o γ : γ ∈ Γ}. Then f is K-quasiconformal.”

**Sources:**

- [Lars V. Ahlfors, Lectures on Quasiconformal Mappings, second edition, University Lecture Series 38, American Mathematical Society (2006)](https://doi.org/10.1090/ulect/038)
- [O. Lehto, K. I. Virtanen, Quasiconformal Mappings in the Plane, second edition, Springer (1973)](https://doi.org/10.1007/978-3-642-65513-5)

### Nonnegative omitted area gives Gronwall’s coefficient bound directly

**Remember:** Evaluating Green’s area integral on g(z) = z + ∑ b<sub>n</sub> z<sup>−n</sup> on \|z\| &gt; 1 makes omitted area π(1 − ∑ n\|b<sub>n</sub>\|²) ≥ 0.

*True by definition.* Rank \#8321. MSC 30C50 (Coefficient problems for univalent and multivalent functions of one complex variable), 30C55. arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The exterior univalent class Σ consists of injective holomorphic functions g(z) = z + b<sub>0</sub> + ∑<sub>n=1</sub><sup>∞</sup> b<sub>n</sub> z<sup>−n</sup> on {z ∈ ℂ : \|z\| &gt; 1}.

**Problem.** Gronwall’s area theorem states that every g ∈ Σ satisfies ∑<sub>n=1</sub><sup>∞</sup> n\|b<sub>n</sub>\|² ≤ 1; applying it to the odd square-root transform of a schlicht map immediately yields Bieberbach’s sharp bound \|a<sub>2</sub>\| ≤ 2.

**How the definition helps.** Green’s formula computes the positive Euclidean area enclosed by g(\|z\| = r) as π(r² − ∑ n\|b<sub>n</sub>\|² r<sup>−2n</sup>) ≥ 0 via Parseval orthogonality of e<sup>inθ</sup>, and letting r → 1⁺ gives the bound at once (our own). The hard work is noticing that passing to the exterior disk flips the sign so omitted area becomes an upper bound.

**Wikipedia:** [Area theorem (conformal mapping)](https://en.wikipedia.org/wiki/Area_theorem_%28conformal_mapping%29). It says: “In the mathematical theory of conformal mappings, the area theorem gives an inequality satisfied by the power series coefficients of certain conformal mappings. The theorem is called by that name, not because of its implications, but rather because the proof uses the notion of area.”

**Sources:**

- Duren, Univalent Functions (1983)

### Normalizing univalent maps makes the Bieberbach bound statable

**Remember:** Fixing f(0) = 0 and f′(0) = 1 puts injective disk maps in a compact class S where \|aₙ\| ≤ n holds (de Branges).

*Makes the theorem clean to state or prove.* Rank \#3831. MSC 30C55 (General theory of univalent and multivalent functions of one complex variable), 30C50. arXiv math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A schlicht function is a one-to-one holomorphic map of the unit disc with f(0) = 0 and f′(0) = 1. Its Taylor series is then z + a₂z² + a₃z³ + ⋯. Every one-to-one holomorphic g becomes schlicht as (g − g(0))/g′(0).

**Problem.** De Branges's theorem, once the Bieberbach conjecture, says that every schlicht function has \|aₙ\| ≤ n for all n ≥ 2. The Koebe function z/(1 − z)², with aₙ = n, shows that the bound is sharp.

**How the definition helps.** Without the normalization, scaling f by a constant would make the coefficients arbitrarily large, so no bound could hold (our own). With it, de Branges’s theorem gives \|aₙ\| ≤ n, and expanding the Koebe function gives aₙ = n (our own).

**Wikipedia:** [De Branges's theorem](https://en.wikipedia.org/wiki/De_Branges%27s_theorem), [Hurwitz's theorem (complex analysis)](https://en.wikipedia.org/wiki/Hurwitz%27s_theorem_%28complex_analysis%29). It says: “The statement concerns the Taylor coefficients aₙ of a univalent function, i.e., a one-to-one holomorphic function that maps the unit disk into the complex plane, normalized as is always possible so that a₀=0 and a₁=1.”

**Sources:**

- [L. de Branges, A proof of the Bieberbach conjecture, Acta Mathematica 154 (1985)](https://doi.org/10.1007/BF02392821)

### Negative curvature bounds generalize Schwarz–Pick to all hyperbolic surfaces

**Remember:** Defining curvature K(ρ) = −(Δ log ρ)/ρ² ≤ −1 lets the maximum principle force every holomorphic disk map to contract ρ.

*True by definition.* Rank \#8743. MSC 30C80 (Maximum principle, Schwarz's lemma, Lindelöf principle, analogues and generalizations; subordination), 30F45. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A conformal metric ds = ρ(w)\|dw\| on a Riemann surface has Gaussian curvature K = −(Δ log ρ)/ρ², where the Poincaré metric on 𝔻 has constant curvature −1.

**Problem.** The Schwarz–Ahlfors–Pick theorem states that any holomorphic map from the unit disk 𝔻 into a Riemann surface equipped with a conformal metric of curvature ≤ −1 is distance-nonincreasing relative to the Poincaré metric.

**How the definition helps.** At an interior maximum of the ratio u = (f\*ρ)/ρ\_𝔻 on a subdisk \|z\| &lt; r, subharmonicity Δ log u ≤ 0 translates directly into ρ\_𝔻² K(ρ\_𝔻) − (f\*ρ)² K(ρ) ≥ 0, which forces u ≤ 1 when K(ρ) ≤ −1 (our own). The hard work is constructing negatively curved ultrahyperbolic metrics on targets like ℂ \\ {0, 1} to deduce Picard’s theorem in a page.

**Wikipedia:** [Schwarz–Ahlfors–Pick theorem](https://en.wikipedia.org/wiki/Schwarz%E2%80%93Ahlfors%E2%80%93Pick_theorem). It says: “The Schwarz–Pick lemma states that every holomorphic function from the unit disk U to itself, or from the upper half-plane H to itself, will not increase the Poincaré distance between points. In 1938, Lars Ahlfors generalised the lemma to maps from the unit disk to other negatively curved surfaces.”

**Sources:**

- Ahlfors, Conformal Invariants (1973)

### Cross-ratio distortion gives the Schwarzian derivative its chain rule

**Remember:** Defining Sf via infinitesimal cross-ratio distortion makes Möbius maps vanish and yields the cocycle chain rule.

*True by definition. Confidence: medium.* Rank \#4992. MSC 30C45 (Special classes of univalent and multivalent functions of one complex variable (starlike, convex, bounded rotation, etc.)), 51B10, 37F34. arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Schwarzian of a locally injective holomorphic f measures how f distorts the cross-ratio of four nearby points. Let R = (z₃−z₁)(z₄−z₂)/((z₃−z₂)(z₄−z₁)) for distinct points, and let Rf be the same ratio of their images. Then Sf(z) is six times the limit of (Rf/R − 1)/((z₁−z₂)(z₃−z₄)) as all four points tend to z.

**Problem.** Where the holomorphic functions and the composite are defined and their derivatives are nonzero, S(f∘g) = ((Sf)∘g)·(g′)² + Sg. In particular, Möbius maps have zero Schwarzian wherever finite.

**How the definition helps.** The distortion ratio of f∘g is that of f at the image points times that of g, so first-order corrections add (our own). The term for f is divided by differences of image points, which brings the factor g′(z)² (our own). Möbius maps preserve cross-ratios, so their Schwarzian is zero (our own).

**Wikipedia:** [Schwarzian derivative](https://en.wikipedia.org/wiki/Schwarzian_derivative). It says: “This immediately yields the chain rule S(f∘g) = ((Sf)∘g)·(g′)² + Sg.”

**Sources:** none listed.

### Quadrilateral moduli make quasiconformal boundary maps quasisymmetric

**Remember:** Bounding quadrilateral moduli by K forces ℝ-boundary maps to keep adjacent ratios bounded (Beurling–Ahlfors).

*True by definition.* Rank \#10425. MSC 30C62 (Quasiconformal mappings in the complex plane), 30F60. arXiv math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A homeomorphism of the upper half-plane is K-quasiconformal if it changes the modulus of every quadrilateral by a factor between 1/K and K. Here a quadrilateral is a Jordan domain with four marked boundary points, and its modulus is the side ratio of the rectangle onto which it maps conformally. An increasing homeomorphism h of the real line is quasisymmetric if there is M ≥ 1 with 1/M ≤ (h(x + t) − h(x))/(h(x) − h(x − t)) ≤ M for all x and all t &gt; 0.

**Problem.** An increasing homeomorphism of the real line is the boundary map of a quasiconformal self-map of the upper half-plane that fixes ∞ exactly when it is quasisymmetric (Beurling and Ahlfors). In the disc model, the circle homeomorphisms induced by quasiconformal self-maps of the disc are exactly the quasisymmetric ones.

**How the definition helps.** The half-plane with marked points x − t, x, x + t and ∞ is a quadrilateral of modulus 1 by symmetry, and its image has marked points h(x − t), h(x), h(x + t) and ∞ and modulus between 1/K and K (our own). That modulus is an increasing function of the ratio in the definition of quasisymmetry, so the ratio is bounded in terms of K alone (our own). The work went into the converse, for which Beurling and Ahlfors write down an explicit quasiconformal extension of a quasisymmetric map, and into the fact that a quasiconformal self-map of the half-plane extends continuously to the boundary (our own).

**Wikipedia:** [Schwarzian derivative](https://en.wikipedia.org/wiki/Schwarzian_derivative), [Quasisymmetric map](https://en.wikipedia.org/wiki/Quasisymmetric_map). It says: “In fact the homeomorphisms of S¹ induced by quasiconformal self-maps of D are precisely the quasisymmetric homeomorphisms of S¹; these are exactly homeomorphisms which do not send four points with cross ratio 1/2 to points with cross ratio near 1 or 0.”

**Sources:**

- [A. Beurling, L. Ahlfors, The boundary correspondence under quasiconformal mappings, Acta Mathematica 96 (1956), 125–142](https://doi.org/10.1007/BF02392360)
- [Lars V. Ahlfors, Lectures on Quasiconformal Mappings, second edition, University Lecture Series 38, American Mathematical Society (2006)](https://doi.org/10.1090/ulect/038)

### Blaschke sums characterize bounded holomorphic zero sequences

**Remember:** Requiring ∑(1 − \|z<sub>n</sub>\|) &lt; ∞ captures the exact zero sets of nonzero bounded holomorphic functions on the disk.

*Rules out counterexamples.* Rank \#7906. MSC 30C15 (Zeros of polynomials, rational functions, and other analytic functions of one complex variable (e.g., zeros of functions with bounded Dirichlet integral)). arXiv math.CV. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A sequence (zₙ) in the unit disk satisfies the Blaschke condition when its points approach the circle fast (our own). Precisely, their total distance to it, ∑(1 − \|zₙ\|), is finite.

**Problem.** Count the points of a disk sequence with repetition. It is the complete zero list of a nonzero bounded holomorphic disk function exactly when it satisfies the Blaschke condition.

**How the definition helps.** Jensen’s formula bounds this sum for the zeros of a bounded function, and the condition makes the Blaschke product with those zeros converge (our own). The points 1 − 1/n have no limit inside the disk, yet no nonzero bounded function vanishes at all of them (our own).

**Paper or page:** [Translation-based completeness on compact intervals](https://arxiv.org/abs/2409.17563v1). It says: “Let F ∈ 𝒪(𝔻) ∖ {0} be bounded with zeros Z = {zₙ}ₙ∈ℕ. Then the Blaschke condition is satisfied: ∑ₙ∈ℕ 1 − \|zₙ\| &lt; ∞.”

**Sources:** none listed.

### Beltrami coefficients turn isothermal coordinates into a linear PDE

**Remember:** Writing a surface metric as λ\|dz + μ dz̄\|² turns finding conformal coordinates into solving w<sub>z</sub>̄ = μ w<sub>z</sub>.

*True by definition.* Rank \#7843. MSC 30C62 (Quasiconformal mappings in the complex plane), 53B20. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Write a Riemannian metric on a plane domain as ds² = E dx² + 2F dx dy + G dy² = λ\|dz + μ dz̄\|² with λ &gt; 0. The complex function μ = (E − G + 2iF)/(E + G + 2√(EG − F²)) is the Beltrami coefficient of the metric, and \|μ\| &lt; 1. Isothermal coordinates are coordinates (u, v) in which the metric is a positive function times du² + dv².

**Problem.** An orientation-preserving diffeomorphism w = u + iv gives isothermal coordinates for a smooth metric exactly when it solves the Beltrami equation w<sub>z</sub>̄ = μw<sub>z</sub>, where w<sub>z</sub> = (w<sub>x</sub> − i w<sub>y</sub>)/2 and w<sub>z</sub>̄ = (w<sub>x</sub> + i w<sub>y</sub>)/2. This equation has local solutions that are diffeomorphisms, so every Riemannian metric on a surface has isothermal coordinates near each point, and every oriented Riemannian surface is a Riemann surface.

**How the definition helps.** The pull-back of \|dw\|² is \|w<sub>z</sub>\|²·\|dz + (w<sub>z</sub>̄/w<sub>z</sub>) dz̄\|², so it is a positive multiple of the given metric exactly when w<sub>z</sub>̄/w<sub>z</sub> = μ. The unknown scale factor drops out, and a quadratic condition on the four partial derivatives of u and v becomes one complex linear equation. The work went into solving that equation: Gauss did it for real-analytic metrics, and Lichtenstein, building on Korn, for smooth and Hölder continuous ones. Morrey, and later Ahlfors and Bers, solved it for a μ that is only measurable, where the solutions are no longer coordinate charts in the usual sense.

**Wikipedia:** [Beltrami equation](https://en.wikipedia.org/wiki/Beltrami_equation), [Isothermal coordinates](https://en.wikipedia.org/wiki/Isothermal_coordinates). It says: “Thus, the local coordinate system given by a diffeomorphism f is isothermal just when f solves the Beltrami equation for μ(z).”

**Sources:**

- [Shiing-shen Chern, An elementary proof of the existence of isothermal parameters on a surface, Proceedings of the American Mathematical Society 6 (1955), 771–782](https://doi.org/10.1090/S0002-9939-1955-0074856-1)
- [Lars Ahlfors, Lipman Bers, Riemann's mapping theorem for variable metrics, Annals of Mathematics 72 (1960), 385–404](https://doi.org/10.2307/1970141)

### Fixing \|f′(0)\| = 1 guarantees a universal schlicht disk without injectivity

**Remember:** Maximizing (1 − \|z\|)\|f′(z)\| on 𝔻 isolates a near-linear subdisk, giving every \|f′(0)\| = 1 map a universal unramified disk.

*Makes the theorem clean to state or prove.* Rank \#8668. MSC 30C25 (Covering theorems in conformal mapping theory), 30C55. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For holomorphic f: 𝔻 → ℂ with \|f′(0)\| = 1, a schlicht disk of f is an open disk D ⊂ f(𝔻) on which some local inverse branch of f is defined; Bloch’s constant B is the infimum of maximal schlicht-disk radii over all such f.

**Problem.** Bloch’s theorem states that B &gt; 0: every holomorphic function on the unit disk with \|f′(0)\| = 1 maps some open subdomain univalently onto a disk of universal radius at least B (in fact B ≥ √3/4).

**How the definition helps.** Choosing z<sub>0</sub> maximizing (1 − \|z\|)\|f′(z)\| bounds \|f′\| uniformly on a half-radius subdisk around z<sub>0</sub>, so Taylor’s remainder is beaten by the linear term and Rouché yields an unramified disk of fixed radius (our own). The hard work is finding the sharp value of Bloch’s constant, which remains open.

**Wikipedia:** [Bloch's theorem (complex analysis)](https://en.wikipedia.org/wiki/Bloch%27s_theorem_%28complex_analysis%29). It says: “In complex analysis, a branch of mathematics, Bloch's theorem describes the behaviour of holomorphic functions defined on the unit disk. It gives a lower bound on the size of a disk in which an inverse to a holomorphic function exists.”

**Sources:**

- Conway, Functions of One Complex Variable I (2nd ed., 1978)

### Conformal radius measures planar domains and defines logarithmic capacity

**Remember:** Using \|f′(0)\| of a Riemann map f: 𝔻 → D defines conformal radius, whose reciprocal at ∞ is logarithmic capacity.

*True by definition.* Rank \#7816. MSC 30C85 (Capacity and harmonic measure in the complex plane), 30C35. arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The conformal radius of a simply connected planar domain D ≠ ℂ viewed from z ∈ D is \|f′(0)\|, where f: 𝔻 → D is a conformal bijection with f(0) = z. For a compact connected set K, its logarithmic capacity (or transfinite diameter) is the inverse of the conformal radius of ℂ̂ ∖ K viewed from ∞.

**Problem.** Conformal radius satisfies the Koebe comparison ¼ d(z, ∂D) ≤ r(z, D) ≤ 4 d(z, ∂D) and transforms by \|g′(z)\| under conformal maps, while logarithmic capacity is invariant under translations and scales linearly with K.

**How the definition helps.** Pulling back the derivative at 0 via the Riemann map builds conformal covariance straight into the definition, replacing brittle Euclidean inscribed radii with a distortion-controlled size (our own). The factor-of-4 comparison moves directly into the Koebe quarter theorem and Schwarz’s lemma (our own).

**Wikipedia:** [Conformal radius](https://en.wikipedia.org/wiki/Conformal_radius). It says: “In mathematics, the conformal radius is a way to measure the size of a simply connected planar domain D viewed from a point z in it. A closely related notion is the transfinite diameter or (logarithmic) capacity of a compact simply connected set D, which can be considered as the inverse of the conformal radius of the complement E = D<sup>c</sup> viewed from infinity.”

**Sources:**

- T. Ransford, Potential Theory in the Complex Plane (1995)

### Loewner chains turn growing domains into composing transition maps

**Remember:** Indexing injective disk maps fₜ by expanding images defines transitions φₛ,ₜ = fₜ⁻¹∘fₛ that compose as a flow.

*True by definition.* Rank \#12426. MSC 30C55 (General theory of univalent and multivalent functions of one complex variable). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Loewner chain is a family of injective holomorphic maps fₜ from the disk whose images grow with t. The transition from time s to t is φₛ,ₜ = fₜ⁻¹ ∘ fₛ, defined because the image of fₛ lies inside that of fₜ.

**Problem.** Fix three times s ≤ t ≤ r in a Loewner chain. Going from s to t and then to r gives the transition from s to r.

**How the definition helps.** φₜ,ᵣ ∘ φₛ,ₜ = fᵣ⁻¹ ∘ fₜ ∘ fₜ⁻¹ ∘ fₛ, and the middle pair cancels (our own). Image inclusion keeps every point in the domain of each inverse (our own). Deriving the same law from the Loewner equation needs uniqueness of its solutions (our own).

**Wikipedia:** [Loewner differential equation](https://en.wikipedia.org/wiki/Loewner_differential_equation). It says: “By uniqueness the mappings φₛ,ₜ have the following semigroup property”

**Sources:** none listed.

### Admissible densities make curve modulus countably subadditive

**Remember:** Defining mod Γ = inf ∫ρ² dA over ρ-length ≥ 1 densities makes subadditivity follow by summing ρ²<sub>k</sub>.

*True by definition.* Rank \#9148. MSC 30C70 (Extremal problems for conformal and quasiconformal mappings, variational methods), 31A15. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Borel density ρ ≥ 0 is admissible for a curve family if every locally rectifiable curve in the family has ρ-length at least one. The modulus of the family is the infimum of ∫ρ² dA over its admissible densities.

**Problem.** The modulus of a countable union of curve families is at most the sum of their moduli.

**How the definition helps.** The supremum of admissible densities ρᵢ is admissible for the union, and its square is at most ∑ρᵢ² (our own). Choosing ρᵢ admissible for Γᵢ with ∫ρᵢ² dA ≤ mod Γᵢ + ε/2ⁱ and letting ε tend to zero gives the bound (our own).

**Paper or page:** [Divergent geodesics in the Universal Teichmüller space](https://arxiv.org/abs/2307.02775v1). It says: “Subadditivity: mod(⋃ᵢ₌₁…∞ Γᵢ) ≤ ∑ᵢ₌₁…∞ mod(Γᵢ).”

**Sources:**

- [Divergent geodesics in the Universal Teichmüller space](https://arxiv.org/abs/2307.02775v1)

### Beltrami coefficients factor planar quasiregular maps (Stoilow)

**Remember:** Solving h<sub>z</sub>̄ = μh<sub>z</sub> for the Beltrami coefficient μ = f<sub>z</sub>̄/f<sub>z</sub> of quasiregular f makes f∘h⁻¹ holomorphic.

*True by definition. Confidence: medium.* Rank \#12781. MSC 30C62 (Quasiconformal mappings in the complex plane), 30C65. arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A quasiregular map on a plane domain is a non-constant continuous map f with locally square-integrable weak derivatives and \|f<sub>z</sub>̄\| ≤ k\|f<sub>z</sub>\| almost everywhere, for some k &lt; 1, where f<sub>z</sub> = (f<sub>x</sub> − i f<sub>y</sub>)/2 and f<sub>z</sub>̄ = (f<sub>x</sub> + i f<sub>y</sub>)/2; it need not be injective. Its Beltrami coefficient is μ = f<sub>z</sub>̄/f<sub>z</sub>, set to 0 where f<sub>z</sub> = 0. The injective quasiregular maps are the quasiconformal maps.

**Problem.** Every quasiregular map f on a plane domain is g ∘ h with h a quasiconformal homeomorphism and g holomorphic (Stoilow factorization). So quasiregular maps in the plane are open and discrete, like holomorphic functions: they send open sets to open sets, and the preimage of each point consists of isolated points.

**How the definition helps.** By the measurable Riemann mapping theorem there is a quasiconformal homeomorphism h with the same Beltrami coefficient μ as f, and then g = f ∘ h⁻¹ has Beltrami coefficient 0, so it is holomorphic by Weyl's lemma (our own). The map f = g ∘ h is open and discrete because g is. The work went into the measurable Riemann mapping theorem and into the chain rule for these weakly differentiable maps (our own); in higher dimensions there is no such factorization, and openness and discreteness is a hard theorem of Reshetnyak.

**Wikipedia:** [Quasiregular map](https://en.wikipedia.org/wiki/Quasiregular_map). It says: “The fundamental theorem about quasiregular maps was proved by Reshetnyak: Quasiregular maps are open and discrete. … every continuous open and discrete map of a plane domain to the plane can be pre-composed with a homeomorphism, so that the result is an analytic function. This is a theorem of Simion Stoilov.”

**Sources:**

- [Kari Astala, Tadeusz Iwaniec, Gaven Martin, Elliptic Partial Differential Equations and Quasiconformal Mappings in the Plane, Princeton University Press (2009)](https://doi.org/10.1515/9781400830114)
- [O. Lehto, K. I. Virtanen, Quasiconformal Mappings in the Plane, second edition, Springer (1973)](https://doi.org/10.1007/978-3-642-65513-5)

### Positive tangent turning characterizes convex univalent disk maps

**Remember:** Requiring Re(1 + z f″/f′) &gt; 0 forces image circle tangents to turn monotonically, characterizing convex conformal maps.

*True by definition.* Rank \#9190. MSC 30C45 (Special classes of univalent and multivalent functions of one complex variable (starlike, convex, bounded rotation, etc.)), 30C55. arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A univalent holomorphic map f on 𝔻 with f(0) = 0 and f′(0) = 1 is convex if its image f(𝔻) is a convex set; the turning rate of the tangent to f(r e<sup>iθ</sup>) is ∂/∂θ arg(i r e<sup>iθ</sup> f′(r e<sup>iθ</sup>)) = Re(1 + z f″(z)/f′(z)).

**Problem.** Study’s criterion states that a locally univalent map f on 𝔻 is univalent onto a convex domain if and only if Re(1 + z f″(z)/f′(z)) &gt; 0 everywhere on 𝔻, which implies \|a<sub>n</sub>\| ≤ 1 for all n.

**How the definition helps.** Differentiating the tangent angle along \|z\| = r writes boundary convexity directly as Re(1 + z f″/f′) &gt; 0, and Alexander’s correspondence z f′ connects every convex map to a starlike map (our own). The hard work is proving that convexity on every subcircle \|z\| = r is preserved under taking the limit r → 1.

**Wikipedia:** [Univalent function](https://en.wikipedia.org/wiki/Univalent_function). It says: “In mathematics, in the branch of complex analysis, a holomorphic function on an open subset of the complex plane is called univalent if it is injective.”

**Sources:**

- Duren, Univalent Functions (1983)

### Quasiconformal reflections extend quasidisc conformal maps to the sphere

**Remember:** A curve-fixing quasiconformal reflection R<sub>1</sub> extends any disk map f onto a quasidisc via R<sub>1</sub> ∘ f ∘ R<sub>0</sub>.

*True by definition.* Rank \#11863. MSC 30C62 (Quasiconformal mappings in the complex plane), 30C35. arXiv math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A quasicircle is the image of a circle under a quasiconformal homeomorphism of the Riemann sphere, that is, a homeomorphism that distorts small circles to ellipses of bounded axis ratio; a quasidisc is the inside of a quasicircle. A quasiconformal reflection in a Jordan curve is an orientation-reversing quasiconformal map of the sphere that is its own inverse, fixes each point of the curve and swaps the two sides.

**Problem.** Every conformal map f from the unit disc onto a quasidisc extends to a quasiconformal homeomorphism of the Riemann sphere. One extension is f(z) = R<sub>1</sub>(f(R<sub>0</sub>(z))) for \|z\| &gt; 1, where R<sub>0</sub>(z) = 1/z̄ and R<sub>1</sub> is a quasiconformal reflection in the boundary of the quasidisc.

**How the definition helps.** If the quasicircle is φ(unit circle) with φ quasiconformal, then R<sub>1</sub> = φ ∘ R<sub>0</sub> ∘ φ⁻¹ is a quasiconformal reflection, so reflections exist by the definition of a quasicircle. The formula R<sub>1</sub> ∘ f ∘ R<sub>0</sub> is then a composition of quasiconformal maps that agrees with f on the circle, because R<sub>0</sub> and R<sub>1</sub> fix their curves. The work went into the boundary behaviour of f and the fact that a homeomorphism that is quasiconformal off a circle is quasiconformal (our own), and into Ahlfors's converse that a Jordan curve with a quasiconformal reflection is a quasicircle.

**Wikipedia:** [Quasicircle](https://en.wikipedia.org/wiki/Quasicircle). It says: “Since the map R<sub>0</sub>(z) = 1/z̄ provides such a reflection for the unit circle, any quasicircle admits a quasiconformal reflection. Ahlfors (1963) proved that this property characterizes quasicircles.”

**Sources:**

- [Lars V. Ahlfors, Quasiconformal reflections, Acta Mathematica 109 (1963), 291–301](https://doi.org/10.1007/BF02391816)
- [Olli Lehto, Univalent Functions and Teichmüller Spaces, Graduate Texts in Mathematics 109, Springer (1987)](https://doi.org/10.1007/978-1-4613-8652-0)

### Subordination turns Schwarz’s lemma into integral-mean contractions

**Remember:** Writing f = g ∘ ω for disk self-map ω with ω(0)=0 makes Littlewood’s mean bounds follow from subharmonicity.

*True by definition.* Rank \#12779. MSC 30C80 (Maximum principle, Schwarz's lemma, Lindelöf principle, analogues and generalizations; subordination), 30H10. arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A holomorphic function f on the unit disk is subordinate to g (written f ≺ g) if f = g ∘ ω for some holomorphic self-map ω: 𝔻 → 𝔻 with ω(0) = 0.

**Problem.** Littlewood’s subordination theorem states that if f ≺ g on 𝔻, then for every 0 &lt; r &lt; 1 and every p &gt; 0, the circular p-th mean of \|f\| on \|z\| = r is at most that of \|g\|; in particular, composition with ω is a contraction on Hardy and Bergman spaces.

**How the definition helps.** Because \|g\|ᵖ is subharmonic, its least harmonic majorant u on \|z\| &lt; r pulls back via ω to a harmonic majorant u ∘ ω of \|f\|ᵖ with the same value at 0, so the mean-value theorem gives the inequality immediately (our own). Schwarz’s lemma ensures ω maps \|z\| &lt; r into \|z\| &lt; r so the comparison stays inside the same circle (our own).

**Wikipedia:** [Littlewood subordination theorem](https://en.wikipedia.org/wiki/Littlewood_subordination_theorem). It says: “It states that any holomorphic univalent self-mapping of the unit disk in the complex numbers that fixes 0 induces a contractive composition operator on various function spaces of holomorphic functions on the disk. These spaces include the Hardy spaces, the Bergman spaces and Dirichlet space.”

**Sources:**

- J. E. Littlewood, On inequalities in the theory of functions, Proc. London Math. Soc. 23 (1925)

### Nevanlinna’s criterion reduces starlike domains to positive real parts

**Remember:** Testing starlikeness by Re(z f′(z)/f(z)) &gt; 0 turns a geometric ray condition into positive harmonic functions.

*True by definition.* Rank \#11732. MSC 30C45 (Special classes of univalent and multivalent functions of one complex variable (starlike, convex, bounded rotation, etc.)), 30C50. arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A univalent function f on the unit disk with f(0) = 0 and f′(0) = 1 is starlike if its image contains the segment from 0 to w whenever it contains w.

**Problem.** Nevanlinna’s criterion states that f is univalent and starlike if and only if Re(z f′(z)/f(z)) &gt; 0 throughout the unit disk, which yields the Bieberbach coefficient bound \|aₙ\| ≤ n for all starlike functions in a few lines.

**How the definition helps.** Along \|z\| = r, the angular derivative ∂ arg f(reⁱᶿ)/∂θ equals Re(z f′/f), so positivity forces the image curve to wind monotonically around 0 without turning back (our own). Writing zf′/f = 1 + ∑ pₙzⁿ with positive real part gives \|pₙ\| ≤ 2 by Carathéodory’s lemma, and induction on n aₙ = ∑ pₖ aₙ₋ₖ gives \|aₙ\| ≤ n directly (our own).

**Wikipedia:** [Nevanlinna's criterion](https://en.wikipedia.org/wiki/Nevanlinna%27s_criterion). It says: “A univalent function h on the unit disk satisfying h(0) = 0 and h'(0) = 1 is starlike, i.e. has image invariant under multiplication by real numbers in \[0,1\], if and only if zh′(z)/h(z) has positive real part for \|z\| &lt; 1 and takes the value 1 at 0.”

**Sources:**

- R. Nevanlinna, Über die konforme Abbildung von Sterngebieten (1920)

### Allowing the limit infinity makes Montel’s omitted-values theorem true

**Remember:** Using spherical distance lets normal families converge to ∞, making any family omitting 3 values normal.

*Rules out counterexamples.* Rank \#3191. MSC 30D45 (Normal functions of one complex variable, normal families), 30D35, 37F44. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A family of meromorphic functions on a domain is normal if every sequence in it has a subsequence that converges uniformly on compact sets. Convergence is measured in the spherical distance, so a subsequence may converge to the constant ∞.

**Problem.** Montel's theorem says that a family of holomorphic functions on a domain, all omitting the same two complex values, is normal. Its meromorphic form says that omitting three points of the Riemann sphere is enough.

**How the definition helps.** Allowing the limit ∞ admits the sequence fₙ = n, which omits 0 and 1 for n ≥ 2 but has no finite limit (our own). Montel’s meromorphic theorem gives normality when all functions omit the same three sphere values. Holomorphic functions already omit ∞, so the same two finite omitted values suffice.

**Wikipedia:** [Normal family](https://en.wikipedia.org/wiki/Normal_family), [Montel's theorem](https://en.wikipedia.org/wiki/Montel%27s_theorem). It says: “For a family of holomorphic functions, this reduces to requiring two values omitted by viewing each function as a meromorphic function omitting the value infinity.”

**Sources:**

- [P. Montel, Sur les familles de fonctions analytiques qui admettent des valeurs exceptionnelles dans un domaine, Annales scientifiques de l'École normale supérieure 29 (1912)](https://doi.org/10.24033/asens.652)

### Counting infinity as a value unifies Picard’s theorems

**Remember:** Viewing meromorphic maps as holomorphic into the Riemann sphere treats poles as values, unifying Picard’s theorems.

*Makes the theorem clean to state or prove.* Rank \#1657. MSC 30D30 (Meromorphic functions of one complex variable (general theory)), 30D35. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A meromorphic function is a holomorphic map into the Riemann sphere, with 1/f as the coordinate near a pole. So ∞ is a value like any other. An isolated singularity is essential if the map has no holomorphic extension there into the sphere.

**Problem.** Near an essential singularity, a meromorphic function takes every point of the Riemann sphere infinitely often, with at most two exceptions. So a nonconstant entire function misses at most one complex value.

**How the definition helps.** Counting ∞ as a value, Great Picard’s theorem allows at most two omitted sphere values near an essential singularity (our own). A nonpolynomial entire function has an essential singularity at ∞ and already omits ∞, so it omits at most one finite value. A nonconstant polynomial takes every finite value by the fundamental theorem of algebra (our own).

**Wikipedia:** [Picard theorem](https://en.wikipedia.org/wiki/Picard_theorem). It says: “With this generalization, Little Picard Theorem follows from Great Picard Theorem because an entire function is either a polynomial or it has an essential singularity at infinity.”

**Sources:** none listed.

### Weierstrass elementary factors build an entire function for any zeros

**Remember:** Multiplying 1−z by exp(z + ⋯ + zⁿ/n) cancels Taylor terms up to zⁿ, forcing infinite zero products to converge.

*Makes the theorem clean to state or prove.* Rank \#3038. MSC 30D20 (Entire functions of one complex variable (general theory)), 30C15. arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Weierstrass’s elementary factors are E₀(z) = 1 − z and Eₙ(z) = (1 − z) exp(z + z²/2 + … + zⁿ/n) for n ≥ 1. Each vanishes only at z = 1.

**Problem.** For any sequence of nonzero complex numbers aₙ tending to infinity in modulus, some entire function has precisely those zeros with the listed multiplicities. Every nonzero entire function factors as zᵐ exp(g(z)) times an elementary-factor product over its nonzero zeros, with g entire.

**How the definition helps.** Each elementary factor satisfies \|1 − Eₙ(z)\| ≤ \|z\|ⁿ⁺¹ for \|z\| ≤ 1, so it stays near 1 when z is near 0. On each compact disk, eventually \|z/aₙ\| ≤ ½, so \|1 − Eₙ(z/aₙ)\| ≤ (½)ⁿ⁺¹ and the product converges with exactly the given zeros (our own). Dividing a given entire function by zᵐ and the product over its nonzero zeros leaves a zero-free entire function, which is exp(g) for some entire g (our own).

**Wikipedia:** [Weierstrass factorization theorem](https://en.wikipedia.org/wiki/Weierstrass_factorization_theorem). It says: “The necessity of additional terms in the product is demonstrated when one considers ∏ₙ(z−cₙ) where the sequence {cₙ} is not finite. It can never define an entire function, because the infinite product does not converge.”

**Sources:** none listed.

### Adding the proximity function makes Nevanlinna’s characteristic value-free

**Remember:** Pairing counting N(r,a) with proximity m(r,a) turns Jensen’s formula into T(r,f) = N(r,a)+m(r,a)+O(1) for every a.

*Makes the theorem clean to state or prove.* Rank \#3032. MSC 30D35 (Value distribution of meromorphic functions of one complex variable, Nevanlinna theory), 32H30. arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The counting function N(r, a) sums log(r/\|z\|) over the solutions z of f = a in 0 &lt; \|z\| &lt; r, with multiplicity. The proximity function m(r, a) is the mean over \|z\| = r of max(0, log(1/\|f − a\|)), or of max(0, log\|f\|) when a = ∞. Nevanlinna’s characteristic is T(r, f) = N(r, ∞) + m(r, ∞), and each solution at 0 adds log r to the counting function.

**Problem.** For every nonconstant meromorphic function f on the plane and every sphere value a, T(r,f) = N(r,a) + m(r,a) + O(1) as r grows.

**How the definition helps.** Jensen’s formula for f − a turns N(r, a) + m(r, a) into T(r, f) plus a bounded error, so the sum does not depend on a (our own). Counting alone does depend on a: eᶻ never takes 0, so N(r, 0) = 0 (our own example). But eᶻ comes very close to 0 on the left half of each circle, and m(r, 0) records this (our own example).

**Wikipedia:** [Nevanlinna theory](https://en.wikipedia.org/wiki/Nevanlinna_theory). It says: “the First Fundamental Theorem says that the sum N(r,a,f) + m(r,a,f), tends to infinity at the rate which is independent of a. The first Fundamental theorem is a simple consequence of Jensen's formula.”

**Sources:**

- [R. Nevanlinna, Zur Theorie der Meromorphen Funktionen, Acta Mathematica 46 (1925)](https://doi.org/10.1007/BF02543858)

### Jensen’s formula balances circle log-averages against interior zeros

**Remember:** Blaschke-stripping zeros makes log\|f\| harmonic, equating its circle mean to log\|f(0)\| + ∑ log(r/\|a<sub>k</sub>\|).

*True by definition.* Rank \#617. MSC 30D20 (Entire functions of one complex variable (general theory)), 30D35, 32A22. arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For f holomorphic on \|z\| ≤ r with f(0) ≠ 0 and zeros a<sub>1</sub>, …, a<sub>n</sub> inside \|z\| &lt; r, the Blaschke-stripped function g(z) = f(z) ∏ (r² − ā<sub>k</sub> z)/(r(z − a<sub>k</sub>)) has the same modulus on \|z\| = r and no zeros inside.

**Problem.** Jensen’s formula states that (1/(2π)) ∫<sub>0</sub><sup>2π</sup> log\|f(r e<sup>iθ</sup>)\| dθ = log\|f(0)\| + ∑<sub>k=1</sub><sup>n</sup> log(r/\|a<sub>k</sub>\|), directly bounding the zero-counting function of an entire function by its maximum modulus.

**How the definition helps.** Because g is zero-free, log\|g\| is harmonic on \|z\| ≤ r, so the mean-value property gives its circle average as log\|g(0)\| = log\|f(0)\| + ∑ log(r/\|a<sub>k</sub>\|), while \|g\| = \|f\| on \|z\| = r (our own). The hard work is handling zeros that lie right on the boundary circle \|z\| = r.

**Wikipedia:** [Jensen's formula](https://en.wikipedia.org/wiki/Jensen%27s_formula). It says: “In complex analysis, Jensen's formula relates the average magnitude of an analytic function on a circle with the number of its zeros inside the circle. The formula was introduced by Johan Jensen (1899) and forms an important statement in the study of entire functions.”

**Sources:**

- Ahlfors, Complex Analysis (3rd ed., 1979)

### The order of an entire function makes Hadamard’s factorization finite

**Remember:** Growth order ρ = inf{c : \|f(z)\| ≤ exp(\|z\|ᶜ)} bounds factor genus and exponential polynomial degree by ⌊ρ⌋.

*Makes the theorem clean to state or prove.* Rank \#5736. MSC 30D15 (Special classes of entire functions of one complex variable and growth estimates), 30D20. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The order of an entire function f is the infimum of the numbers c &gt; 0 with \|f(z)\| ≤ exp(\|z\|ᶜ) for all large \|z\|. The elementary factors are E₀(z) = 1 − z and Eₚ(z) = (1 − z) exp(z + z²/2 + … + zᵖ/p) for p ≥ 1.

**Problem.** Every nonzero entire function f of finite order ρ equals zᵐ exp(P(z)) ∏ Eₚ(z/aₖ), where the aₖ are the nonzero zeros of f with multiplicity. Here m ≥ 0, P is a polynomial of degree at most ρ, and one integer p with 0 ≤ p ≤ ρ serves for every factor.

**How the definition helps.** Finite order forces the exponent in Weierstrass’s product to be a polynomial and lets one degree p serve every zero. Jensen’s formula bounds the number of zeros in each disk, so the sum of \|aₖ\| to the power −(p + 1) converges (our own summary). A growth estimate on the quotient by the product then shows that its logarithm is a polynomial of degree at most ρ (our own summary).

**Wikipedia:** [Weierstrass factorization theorem](https://en.wikipedia.org/wiki/Weierstrass_factorization_theorem). It says: “A special case of the Weierstrass factorization theorem occurs for entire functions of finite order. In this case the pₙ can be taken independent of n and the function g(z) is a polynomial.”

**Sources:** none listed.

### Defining the Fatou set by normality splits dynamics into regular and chaotic

**Remember:** Defining the Fatou set by local normality of {fⁿ} makes total invariance and the chaos dichotomy immediate.

*True by definition.* Rank \#1013. MSC 30D05 (Functional equations in the complex plane, iteration and composition of analytic functions of one complex variable), 37F10. arXiv math.DS, math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a rational map f on the Riemann sphere, the Fatou set F(f) is the largest open set on which the iterates {fⁿ} form a normal family in the spherical metric, and its closed complement J(f) is the Julia set.

**Problem.** Both F(f) and J(f) are completely invariant under f and f⁻¹, have the same sets for every iterate fᵏ, and if deg(f) ≥ 2 then J(f) is nonempty and either all of the sphere or nowhere dense.

**How the definition helps.** Because normality is a local property preserved by pre- and post-composition with a continuous open map, complete invariance is immediate, and Montel’s omitted-values theorem forces every neighborhood of a Julia point to sweep out nearly the entire sphere (our own). The work moves into Montel’s theorem and classifying the connected components of the Fatou set (our own).

**Wikipedia:** [Julia set](https://en.wikipedia.org/wiki/Julia_set). It says: “Informally, the Fatou set of the function consists of values with the property that all nearby values behave similarly under repeated iteration of the function, and the Julia set consists of values such that an arbitrarily small perturbation can cause drastic changes in the sequence of iterated function values.”

**Sources:**

- J. Milnor, Dynamics in One Complex Variable (2006)

### Subtracting Taylor polynomials builds meromorphic maps with any poles

**Remember:** Subtracting a finite Taylor polynomial from each prescribed principal part forces ∑(P<sub>n</sub> − Q<sub>n</sub>) to converge globally.

*Makes the theorem clean to state or prove.* Rank \#4006. MSC 30D10 (Representations of entire functions of one complex variable by series and integrals), 30D30. arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given a discrete sequence of poles (a<sub>n</sub>) → ∞ in ℂ and principal parts P<sub>n</sub>(z) = ∑<sub>k=1</sub><sup>m<sub>n</sub></sup> c<sub>n,k</sub>/(z − a<sub>n</sub>)<sup>k</sup>, a Mittag-Leffler series replaces each P<sub>n</sub> with P<sub>n</sub> − Q<sub>n</sub>, where Q<sub>n</sub> is a high-degree Taylor truncation of P<sub>n</sub> about 0.

**Problem.** Mittag-Leffler’s theorem states that for any discrete set of points in ℂ (or any open planar domain) and any prescribed principal parts at those points, there exists a meromorphic function having exactly those poles and principal parts.

**How the definition helps.** Because P<sub>n</sub> is holomorphic on \|z\| &lt; \|a<sub>n</sub>\|, choosing Q<sub>n</sub> of high enough degree makes \|P<sub>n</sub>(z) − Q<sub>n</sub>(z)\| &lt; 2<sup>−n</sup> on \|z\| ≤ \|a<sub>n</sub>\|/2, so the sum converges uniformly on every compact set away from the poles (our own). The hard work on general open domains is replacing Taylor truncations by Runge pole-pushing.

**Wikipedia:** [Mittag-Leffler's theorem](https://en.wikipedia.org/wiki/Mittag-Leffler%27s_theorem). It says: “In complex analysis, Mittag-Leffler's theorem concerns the existence of meromorphic functions with prescribed poles. Conversely, it can be used to express any meromorphic function as a sum of partial fractions.”

**Sources:**

- Ahlfors, Complex Analysis (3rd ed., 1979)

### Normalized Nevanlinna deficiencies sum to at most two

**Remember:** Measuring missing values by δ(a) = 1 − limsup N(r,a)/T(r) turns the Second Main Theorem into ∑ δ(a) ≤ 2.

*Makes the theorem clean to state or prove.* Rank \#9503. MSC 30D35 (Value distribution of meromorphic functions of one complex variable, Nevanlinna theory). arXiv math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The deficiency δ(a) = 1 − limsup N(r, a)/T(r), as r → ∞, measures how far f falls short of taking the value a as often as its growth allows. Here N(r, a) counts solutions of f = a in \|z\| &lt; r with multiplicity, weighting z ≠ 0 by log(r/\|z\|) and z = 0 by log r. The characteristic T(r) is N(r, ∞) plus the mean over \|z\| = r of max(0, log\|f\|).

**Problem.** For a transcendental meromorphic function on the plane, the sum of the deficiencies of all sphere values is at most two.

**How the definition helps.** All deficiencies are shortfalls against the same T(r), so the Second Fundamental Theorem bounds their sum (our own). For finitely many values it bounds the summed shortfalls by 2T(r) plus an error that is small outside an exceptional set of radii (our own). So every finite subsum is at most two, and since the First Fundamental Theorem makes each deficiency nonnegative, the full sum is too (our own).

**Wikipedia:** [Nevanlinna theory](https://en.wikipedia.org/wiki/Nevanlinna_theory). It says: “The defect relation is one of the main corollaries”

**Sources:** none listed.

### Non-tangential approach gives almost-everywhere Hardy boundary limits

**Remember:** Approaching ζ in a wedge \|z−ζ\| ≤ M(1−\|z\|) guarantees almost-everywhere boundary limits for Hᵖ maps (Fatou).

*Rules out counterexamples. Confidence: medium.* Rank \#9107. MSC 30D40 (Cluster sets, prime ends, boundary behavior), 30H10, 31A20. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A path z(t) in the unit disk approaches a circle point ζ non-tangentially if it tends to ζ inside a wedge at ζ. This means that the ratio \|z(t) − ζ\|/(1 − \|z(t)\|) stays bounded along the path.

**Problem.** For 0 &lt; p &lt; ∞, let f be holomorphic on the disk with uniformly bounded circular means of \|f\|ᵖ. At almost every circle point, f tends to its radial boundary value along every non-tangential path.

**How the definition helps.** Inside a wedge the distance to ζ stays comparable to the distance to the circle (our own). There Fatou’s theorem gives limits almost everywhere in every wedge at once (our own). Tangential approach fails: Littlewood’s examples are bounded holomorphic functions with no limit along rotated tangent curves at almost every point (our own).

**Wikipedia:** [Fatou's theorem](https://en.wikipedia.org/wiki/Fatou%27s_theorem). It says: “Let f ∈ Hᵖ(𝔻). Then for almost all θ ∈ \[0,2π\], lim (t→1) f(γ(t)) = f₁(eⁱᶿ) for every non-tangential limit γ converging to eⁱᶿ, where f₁ is defined as above.”

**Sources:**

- [P. Fatou, Séries trigonométriques et séries de Taylor, Acta Mathematica 30 (1906)](https://doi.org/10.1007/BF02418579)

### Böttcher’s equation linearizes superattracting dynamics to w ↦ wⁿ

**Remember:** Solving F(h(z)) = F(z)<sup>n</sup> turns any order-n superattracting fixed point into z ↦ z<sup>n</sup> and defines external rays.

*True by definition.* Rank \#6624. MSC 30D05 (Functional equations in the complex plane, iteration and composition of analytic functions of one complex variable), 37F10. arXiv math.CV, math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Near a superattracting fixed point a of order n ≥ 2 where h(z) = a + c(z − a)<sup>n</sup> + O((z − a)<sup>n+1</sup>), a Böttcher coordinate is a local biholomorphism F with F(a) = 0 satisfying F(h(z)) = (F(z))<sup>n</sup>.

**Problem.** Böttcher’s theorem proves that a Böttcher coordinate always exists near any superattracting fixed point; for a monic polynomial at ∞, F extends to the basin of ∞, yielding the Green’s function and Douady–Hubbard external rays.

**How the definition helps.** Writing the conjugacy as the limit F(z) = lim<sub>k→∞</sub> (h<sup>∘k</sup>(z))<sup>{n</sup><sup>−k</sup>} turns the functional equation into a rapidly convergent infinite product of n<sup>−k</sup>-th roots (our own). The hard work is tracking where critical points obstruct global continuation of F across the Fatou basin.

**Wikipedia:** [Böttcher's equation](https://en.wikipedia.org/wiki/B%C3%B6ttcher%27s_equation). It says: “Böttcher's equation, named after Lucjan Böttcher, is the functional equation F(h(z)) = (F(z))<sup>n</sup> where h is a given analytic function with a superattracting fixed point of order n at a, with n ≥ 2.”

**Sources:**

- Milnor, Dynamics in One Complex Variable (3rd ed., 2006)

### Omitting 0 and 1 gives Schottky’s explicit modulus bound on the disk

**Remember:** Lifting a map omitting {0, 1} through the elliptic modular cover yields an explicit bound on \|f(z)\| from \|z\| and \|f(0)\|.

*Makes the theorem clean to state or prove.* Rank \#8962. MSC 30D45 (Normal functions of one complex variable, normal families), 30C80. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A holomorphic function f: 𝔻 → ℂ \\ {0, 1} omits two values and therefore lifts to a holomorphic map into the hyperbolic universal cover ℍ of ℂ \\ {0, 1}.

**Problem.** Schottky’s theorem bounds log\|f(z)\| ≤ ((1 + \|z\|)/(1 − \|z\|))(7 + max(0, log\|f(0)\|)) for every holomorphic f: 𝔻 → ℂ \\ {0, 1}, quantifying both Picard’s little theorem and Montel’s normality test.

**How the definition helps.** Applying Schwarz–Pick (or Ahlfors’s ultrahyperbolic metric on ℂ \\ {0, 1}) bounds the hyperbolic distance from f(0) to f(z) by the disk hyperbolic distance from 0 to z, which translates immediately into an explicit bound on log\|f(z)\| (our own). The hard work is constructing an explicit negatively curved metric or estimating the modular λ-function.

**Wikipedia:** [Schottky's theorem](https://en.wikipedia.org/wiki/Schottky%27s_theorem). It says: “Schottky's theorem, introduced by Schottky (1904) is a quantitative version of Picard's theorem. It states that for a holomorphic function f in the open unit disk that does not take the values 0 or 1, the value of \|f(z)\| can be bounded in terms of z and f(0).”

**Sources:**

- Ahlfors, Complex Analysis (3rd ed., 1979)

### Rescaling blow-ups turns Liouville properties into normality criteria

**Remember:** Rescaling near unbounded spherical derivatives extracts a nonconstant entire limit, proving Bloch’s principle.

*Makes the theorem clean to state or prove.* Rank \#11687. MSC 30D45 (Normal functions of one complex variable, normal families), 30D35. arXiv math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a family ℱ of meromorphic functions on a domain D, a Zalcman rescaling sequence has the form g<sub>n</sub>(ζ) = f<sub>n</sub>(z<sub>n</sub> + ρ<sub>n</sub> ζ) with z<sub>n</sub> → z<sub>0</sub> ∈ D and ρ<sub>n</sub> → 0⁺ chosen to normalize the spherical derivative g<sub>n</sub><sup>\#</sup>(0) = 1.

**Problem.** Zalcman’s lemma proves that ℱ fails to be normal on D if and only if some Zalcman rescaling sequence converges locally spherically uniformly on ℂ to a nonconstant meromorphic function g, making Bloch’s heuristic principle a theorem.

**How the definition helps.** By Marty’s theorem, non-normality gives exploding spherical derivatives; picking a near-maximum of (r − \|z\|) f<sub>n</sub><sup>\#</sup>(z) and zooming in by ρ<sub>n</sub> = 1/f<sub>n</sub><sup>\#</sup>(z<sub>n</sub>) keeps spherical derivatives uniformly bounded so Arzelà–Ascoli extracts a nonconstant global limit g (our own). The hard work is choosing z<sub>n</sub> so the rescaled derivative stays bounded on all expanding disks.

**Wikipedia:** [Bloch's principle](https://en.wikipedia.org/wiki/Bloch%27s_principle). It says: “Every proposition in whose statement the actual infinity occurs can be always considered a consequence, almost immediate, of a proposition where it does not occur, a proposition in finite terms. Thus, for example, according to this principle, Picard's theorem corresponds to Schottky's theorem.”

**Sources:**

- Zalcman, Normal Families: New Perspectives (1998)

### Prime ends give every conformal disk map a boundary correspondence

**Remember:** Grouping shrinking crosscut chains into prime ends restores a boundary bijection for every simply connected domain.

*Makes the theorem clean to state or prove.* Rank \#8237. MSC 30D40 (Cluster sets, prime ends, boundary behavior), 30C35, 31A20. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A crosscut of a domain is an open Jordan arc in it whose two distinct endpoints lie on the boundary. A chain is a sequence of crosscuts with disjoint closures, each separating its neighbours, whose spherical diameters tend to zero. A prime end is a class of chains, two chains being in one class when each eventually lies beyond every crosscut of the other.

**Problem.** Let f be a conformal bijection from the unit disc onto a simply connected domain B. Then f gives a bijection from the unit circle onto the prime ends of B.

**How the definition helps.** Prime ends separate approaches that boundary points merge, such as the two sides of a slit, so the correspondence can be one-to-one (our own). Carathéodory’s prime end theorem extends f to a homeomorphism from the closed disc onto B completed by its prime ends (our own). Restricting it to the circle gives the bijection (our own).

**Wikipedia:** [Prime end](https://en.wikipedia.org/wiki/Prime_end). It says: “If ƒ maps the unit disk conformally and one-to-one onto the domain B, it induces a one-to-one mapping between the points on the unit circle and the prime ends of B.”

**Sources:**

- [C. Carathéodory, Über die Begrenzung einfach zusammenhängender Gebiete, Mathematische Annalen 73 (1913)](https://doi.org/10.1007/BF01456699)

### Spherical area makes the Ahlfors–Shimizu characteristic rotation-invariant

**Remember:** Integrating normalized spherical image area A(t)/t gives a Nevanlinna characteristic invariant under sphere rotations.

*True by definition.* Rank \#11475. MSC 30D35 (Value distribution of meromorphic functions of one complex variable, Nevanlinna theory). arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Ahlfors–Shimizu characteristic of a meromorphic function measures growth by spherical area. Let A(t) be the spherical area of the image of \|z\| ≤ t, counted with multiplicity and divided by the area of the sphere. The characteristic at r is the integral of A(t)/t from 0 to r.

**Problem.** Postcomposing a meromorphic function by a rotation of the sphere preserves its Ahlfors–Shimizu characteristic exactly.

**How the definition helps.** A rotation of the sphere is an isometry, so it keeps spherical area and multiplicity, hence every A(t) (our own). The hard part, not needed here, compares this characteristic with Nevanlinna’s up to a bounded error (our own).

**Wikipedia:** [Nevanlinna theory](https://en.wikipedia.org/wiki/Nevanlinna_theory). It says: “is the spherical area of the image of the disc \|z\| ≤ t, counting multiplicity”

**Sources:** none listed.

### Imaginary exponential type below π forces integer-vanishing maps to zero

**Remember:** Bounding growth along the imaginary axis below e<sup>π\|y\|</sup> rules out sin(πz), forcing any f vanishing on ℕ to be 0.

*Rules out counterexamples.* Rank \#7084. MSC 30D15 (Special classes of entire functions of one complex variable and growth estimates), 30D20. arXiv math.CV. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An analytic function f on Re(z) ≥ 0 has exponential type τ overall and imaginary type c &lt; π if \|f(z)\| ≤ C e<sup>τ\|z\|</sup> on Re(z) ≥ 0 and \|f(iy)\| ≤ C e<sup>c\|y\|</sup> on the imaginary axis.

**Problem.** Carlson’s theorem states that if f is analytic on Re(z) ≥ 0 with finite exponential type, imaginary type c &lt; π, and f(n) = 0 for every integer n ≥ 0, then f ≡ 0 identically.

**How the definition helps.** The threshold c &lt; π sits strictly below the minimal integer-vanishing counterexample sin(πz) of imaginary type π, so dividing f(z) by sin(πz) (or applying Phragmén–Lindelöf to the indicator function) forces exponential decay to zero (our own). The hard work is controlling the ratio away from the integer poles.

**Wikipedia:** [Carlson's theorem](https://en.wikipedia.org/wiki/Carlson%27s_theorem). It says: “In mathematics, in the area of complex analysis, Carlson's theorem is a uniqueness theorem which was discovered by Fritz David Carlson. Informally, it states that two different analytic functions which do not grow very fast at infinity can not coincide at the integers.”

**Sources:**

- Boas, Entire Functions (1954)

### The Phragmén–Lindelöf indicator measures directional growth as a support function

**Remember:** Defining h<sub>f</sub>(θ) = lim sup r<sup>−ρ</sup> log\|f(r e<sup>iθ</sup>)\| turns directional growth of order-ρ entire maps into convex geometry.

*Makes the theorem clean to state or prove.* Rank \#4068. MSC 30D15 (Special classes of entire functions of one complex variable and growth estimates). arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For an entire function f of finite order ρ &gt; 0 and finite type, its Phragmén–Lindelöf indicator function is h<sub>f</sub>(θ) = lim sup<sub>r→∞</sub> r<sup>−ρ</sup> log\|f(r e<sup>iθ</sup>)\|.

**Problem.** The indicator h<sub>f</sub>(θ) is ρ-trigonometrically convex; for order ρ = 1 (exponential type), h<sub>f</sub>(θ) is literally the support function of a compact convex set—the conjugate indicator diagram governing the singularities of the Borel transform (Pólya’s theorem).

**How the definition helps.** Comparing f against exp(H(θ) z<sup>ρ</sup>) on narrow sectors via the Phragmén–Lindelöf principle immediately forces the three-ray trigonometric convexity inequality on h<sub>f</sub>(θ) (our own). The hard work is matching h<sub>f</sub>(θ) to the exact convex hull of singularities of the Borel transform.

**Wikipedia:** [Indicator function (complex analysis)](https://en.wikipedia.org/wiki/Indicator_function_%28complex_analysis%29). It says: “In the field of mathematics known as complex analysis, the indicator function of an entire function indicates the rate of growth of the function in different directions.”

**Sources:**

- Levin, Lectures on Entire Functions (1996)

### Bounded spherical derivatives characterize normal meromorphic families

**Remember:** Using spherical derivative 2\|f′\|/(1+\|f\|²) turns Arzelà–Ascoli equicontinuity into a direct local bound (Marty).

*Makes the theorem clean to state or prove.* Rank \#10335. MSC 30D45 (Normal functions of one complex variable, normal families). arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The spherical derivative 2\|f′\|/(1 + \|f\|²) of a meromorphic f measures how fast f stretches lengths when values lie on the unit sphere, with ∞ as a point. At a pole use the same formula for 1/f.

**Problem.** A family is normal if every sequence has a subsequence converging uniformly on compact sets in spherical distance. Marty’s theorem says a meromorphic family is normal exactly when its spherical derivatives have a common bound on each compact set.

**How the definition helps.** A common bound on spherical derivatives makes the family equicontinuous into the compact sphere, so the Arzelà–Ascoli theorem gives normality (our own). Conversely, near each point use a finite chart about the limit’s value and Cauchy’s derivative estimates (our own). On a small disk about 1 the family fₙ(z) = nz is normal, though its ordinary derivatives are unbounded (our own).

**Wikipedia:** [Normal family](https://en.wikipedia.org/wiki/Normal_family). It says: “Indeed, the expression on the left is the formula for the pull-back of the arclength element on the Riemann sphere to the complex plane via the inverse of stereographic projection.”

**Sources:** none listed.

### Excluding elliptic rotations makes all disk iterates converge

**Remember:** Excluding disk automorphisms conjugate to rotations forces all disk self-map iterates to one Denjoy–Wolff point.

*Rules out counterexamples.* Rank \#12827. MSC 30D05 (Functional equations in the complex plane, iteration and composition of analytic functions of one complex variable). arXiv math.CV. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An elliptic disk automorphism is a holomorphic bijection of the disk with an interior fixed point, the identity included. After a change of disk coordinates it is a rotation about zero.

**Problem.** Every holomorphic disk self-map other than an elliptic automorphism has iterates converging locally uniformly to a single point of the closed disk.

**How the definition helps.** Rotations are the only self-maps whose iterates do not settle: z ↦ −z alternates at every nonzero point, and the identity has no constant limit (our own). The Denjoy–Wolff theorem handles maps that are not automorphisms. The other automorphisms become translations or dilations in half-plane coordinates, whose iterates tend to one boundary point (our own).

**Wikipedia:** [Denjoy–Wolff theorem](https://en.wikipedia.org/wiki/Denjoy%E2%80%93Wolff_theorem). It says: “the iterates of f tend to z uniformly on compact subsets of D.”

**Sources:** none listed.

### One allowed pole per hole makes rational approximation universal on compacts

**Remember:** Placing one pole in each complementary component lets pole-pushing approximate any holomorphic map on K uniformly.

*True by definition.* Rank \#3842. MSC 30E10 (Approximation in the complex plane), 30E20, 41A20. arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given a compact set K ⊂ ℂ̂, a pole set A is admissible for K if A contains at least one point from every connected component of ℂ̂ \\ K.

**Problem.** Runge’s theorem states that every function holomorphic on an open neighborhood of K can be uniformly approximated on K by rational functions whose poles lie exclusively in A.

**How the definition helps.** Cauchy’s integral formula discretized into Riemann sums already gives rational approximants with poles on a surrounding contour off K, and expanding 1/(z − p) in powers of (p − q)/(z − q) pushes each pole step by step along a path inside its complementary component to the chosen point in A (our own). The hard work is chaining overlapping disks along paths in each component.

**Wikipedia:** [Runge's theorem](https://en.wikipedia.org/wiki/Runge%27s_theorem). It says: “Let K be a closed subset of ℂ ∪ {∞} and let f be a function which is holomorphic on an open set containing K. If A is a set containing at least one complex number from every connected component of (ℂ ∪ {∞}) \\ K, then there exists a sequence (r<sub>n</sub>) of rational functions which converges uniformly to f on K and such that all the poles of the functions (r<sub>n</sub>) are in A.”

**Sources:**

- Rudin, Real and Complex Analysis (3rd ed., 1987)

### Mergelyan’s algebra A(K) unifies Weierstrass and Runge polynomial approximation

**Remember:** Continuity on K plus holomorphy on int(K) suffices for uniform polynomial approximation when ℂ \\ K is connected.

*Rules out counterexamples.* Rank \#5523. MSC 30E10 (Approximation in the complex plane), 30H50. arXiv math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For a compact set K ⊂ ℂ, the uniform algebra A(K) consists of all continuous functions f: K → ℂ whose restriction to the interior int(K) is holomorphic.

**Problem.** Mergelyan’s theorem states that if ℂ \\ K is connected, then every function in A(K) is a uniform limit of polynomials on K, simultaneously subsuming both Weierstrass’s theorem (int K = ∅) and Runge’s theorem.

**How the definition helps.** Every uniform limit of polynomials must lie in A(K), and connectedness of ℂ \\ K rules out Cauchy-integral obstructions like 1/z on a circle, making A(K) the exact maximal target class (our own). The hard work is smoothing f via Tietze extension and solving a ∂̄-problem with uniform bounds on K.

**Wikipedia:** [Mergelyan's theorem](https://en.wikipedia.org/wiki/Mergelyan%27s_theorem). It says: “Let K be a compact subset of the complex plane ℂ such that ℂ \\ K is connected. Then, every continuous function f : K → ℂ, such that the restriction f to int(K) is holomorphic, can be approximated uniformly on K with polynomials.”

**Sources:**

- Rudin, Real and Complex Analysis (3rd ed., 1987)

### A connected complement lets polynomials approximate holomorphic maps

**Remember:** When ℂ ∖ K is connected, Runge can push every rational pole off to ∞, yielding uniform polynomial approximation.

*Rules out counterexamples.* Rank \#9211. MSC 30E10 (Approximation in the complex plane). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A compact plane set is full, or has no holes, if its complement is connected. Then every outside point can be joined to infinity without crossing the set.

**Problem.** Every function holomorphic near a full compact plane set can be uniformly approximated on that set by polynomials.

**How the definition helps.** Runge’s theorem approximates by rational functions with poles in each complementary component (our own), and a connected complement lets all poles sit at ∞, giving polynomials. The hole matters: on the unit circle the integral of 1/z is 2πi, while every polynomial integrates to zero (our own).

**Wikipedia:** [Runge's theorem](https://en.wikipedia.org/wiki/Runge%27s_theorem). It says: “Since rational functions with no poles except at infinity are simply polynomials”

**Sources:** none listed.

### Constant-phase contours turn oscillatory integrals into localized Gaussians

**Remember:** Deforming a contour onto Im g(z) = const through a saddle g′(z<sub>0</sub>) = 0 kills oscillations and isolates a Gaussian peak.

*Makes the theorem clean to state or prove.* Rank \#4608. MSC 30E15 (Asymptotic representations in the complex plane), 41A60. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a complex integral ∫<sub>C</sub> f(z) e<sup>λ g(z)</sup> dz with large λ &gt; 0, a steepest-descent contour C′ passes through a saddle point g′(z<sub>0</sub>) = 0 along the path where Im g(z) is constant and Re g(z) drops as fast as possible.

**Problem.** The method of steepest descent yields the leading asymptotic expansion ∫<sub>C</sub> f(z) e<sup>λ g(z)</sup> dz \~ f(z<sub>0</sub>) e<sup>λ g(z<sub>0</sub>)</sup> √(−2π/(λ g″(z<sub>0</sub>))) as λ → ∞.

**How the definition helps.** Cauchy’s theorem lets C deform freely to C′ without changing the integral; on C′, constant Im g eliminates phase cancellation so the integral becomes a real Laplace integral dominated by a tiny neighborhood of z<sub>0</sub> (our own). The hard work is verifying global deformability without crossing singularities or higher saddles.

**Wikipedia:** [Method of steepest descent](https://en.wikipedia.org/wiki/Method_of_steepest_descent). It says: “One version of the method of steepest descent deforms the contour of integration C into a new path integration C′ so that the following conditions hold: C′ passes through one or more zeros of the derivative g′(z), the imaginary part of g(z) is constant on C′.”

**Sources:**

- Miller, Applied Asymptotic Analysis (2006)

### The Cauchy principal value makes the boundary jump formula statable

**Remember:** Excising symmetric ε-arcs around z ∈ C isolates the singular integral so inside/outside limits jump by ±½φ(z).

*Makes the theorem clean to state or prove.* Rank \#9762. MSC 30E20 (Integration, integrals of Cauchy type, integral representations of analytic functions in the complex plane), 46F20, 26A42. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let z be a point of a smooth contour C. The Cauchy principal value of the integral of φ(ζ)/(ζ − z) over C deletes the arc where \|ζ − z\| &lt; ε, then lets ε decrease to zero.

**Problem.** Let C be a positively oriented smooth simple closed curve, φ analytic near C, and Φ(w) = (1/(2πi))∮ φ(ζ)/(ζ − w) dζ over C for w off C. At each z on C, the limits of Φ from inside and outside are (1/(2πi)) times the principal value at z, plus and minus ½φ(z).

**How the definition helps.** Subtracting φ(z) leaves an integrand regular at z, so it has the same limit from both sides (our own). The constant φ(z) contributes φ(z) inside and 0 outside, and half of φ(z) in the principal value, because the cut is symmetric about z (our own). So the two limits are the principal value term plus and minus ½φ(z), as the Sokhotski–Plemelj formulas state. The same computation on ℝ shows that 1/(x ± iε) tends distributionally to PV(1/x) ∓ iπδ₀ as ε decreases to zero (our own).

**Wikipedia:** [Sokhotski–Plemelj theorem](https://en.wikipedia.org/wiki/Sokhotski%E2%80%93Plemelj_theorem). It says: “The Sokhotski–Plemelj formulas relate the limiting boundary values of these two analytic functions at a point z on C and the Cauchy principal value P of the integral”

**Sources:**

- [J. Plemelj, Ein Ergänzungssatz zur Cauchyschen Integraldarstellung analytischer Funktionen, Randwerte betreffend, Monatshefte für Mathematik und Physik 19 (1908)](https://doi.org/10.1007/bf01736696)

### Stokes curves track where subdominant exponentials switch asymptotic series

**Remember:** Tracking rays where Re(g<sub>1</sub> − g<sub>2</sub>) = 0 or Im(g<sub>1</sub> − g<sub>2</sub>) = 0 explains why one analytic function changes series.

*Makes the theorem clean to state or prove.* Rank \#11525. MSC 30E15 (Asymptotic representations in the complex plane), 34M40. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For an analytic function approximated by combinations of exponentials e<sup>g<sub>j</sub>(z)</sup>, anti-Stokes curves are rays where Re(g<sub>1</sub> − g<sub>2</sub>) = 0 (equal magnitude) and Stokes curves are rays where Im(g<sub>1</sub> − g<sub>2</sub>) = 0 (maximal dominance gap).

**Problem.** The Stokes phenomenon explains how a single-valued entire function such as Airy’s Ai(z) displays different asymptotic expansions in different sectors: across a Stokes line the coefficient of a subdominant exponential jumps smoothly (Berry’s error-function smoothing) without breaking analyticity.

**How the definition helps.** Because standard Poincaré expansions drop exponentially small terms, a hidden subdominant term can switch multipliers on a Stokes curve where it is maximally invisible, only to surface as dominant after crossing an anti-Stokes line (our own). The hard work is computing exact Stokes multipliers via Borel–Laplace or monodromy.

**Wikipedia:** [Stokes phenomenon](https://en.wikipedia.org/wiki/Stokes_phenomenon). It says: “In complex analysis the Stokes phenomenon, discovered by Sir George Gabriel Stokes, is where the asymptotic behavior of functions can differ in different regions of the complex plane. What happens in Stokes phenomenon is that an asymptotic expansion in one region may contain an exponentially small contribution ... However, this exponentially small term can become exponentially large in another region of the complex plane.”

**Sources:**

- Olver, Asymptotics and Special Functions (1974)

### The Stieltjes transform turns real moment problems into half-plane maps

**Remember:** Packaging a positive measure μ as S(z) = ∫ dμ(t)/(t − z) turns moments m<sub>n</sub> into its asymptotic series at ∞.

*Makes the theorem clean to state or prove.* Rank \#10947. MSC 30E05 (Moment problems and interpolation problems in the complex plane), 44A60. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Stieltjes transform of a positive measure μ on \[0, ∞) is the holomorphic function S\_μ(z) = ∫<sub>0</sub><sup>∞</sup> dμ(t)/(t − z) on ℂ \\ \[0, ∞), which maps the upper half-plane ℍ into ℍ.

**Problem.** The Stieltjes moment sequence m<sub>n</sub> = ∫<sub>0</sub><sup>∞</sup> t<sup>n</sup> dμ(t) appears as the asymptotic expansion S\_μ(z) \~ −∑ m<sub>n</sub> z<sup>−n−1</sup>, turning existence and uniqueness of μ into Herglotz–Nevanlinna representation and Hankel positivity.

**How the definition helps.** Expanding 1/(t − z) = −∑ t<sup>n</sup>/z<sup>n+1</sup> converts moment integrals directly into Taylor coefficients at ∞, while Stieltjes inversion recovers μ from the boundary jump Im S\_μ(x + i0⁺)/π (our own). The hard work is characterizing determinacy via continued-fraction convergence.

**Wikipedia:** [Stieltjes transformation](https://en.wikipedia.org/wiki/Stieltjes_transformation), [Stieltjes moment problem](https://en.wikipedia.org/wiki/Stieltjes_moment_problem). It says: “The Stieltjes transformation S\_ρ(z) of a measure of density ρ on a real interval I is the function of the complex variable z defined outside I by the formula S\_ρ(z) = ∫<sub>I</sub> (ρ(t)/(t − z)) dt, z ∈ ℂ \\ I.”

**Sources:**

- Akhiezer, The Classical Moment Problem (1965)

### Cauchy transforms and logarithms split scalar Riemann–Hilbert jumps

**Remember:** Taking log g turns a zero-winding multiplicative jump into an additive jump solved by the Cauchy transform.

*True by definition. Confidence: medium.* Rank \#12393. MSC 30E25 (Boundary value problems in the complex plane), 45E05. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Cauchy transform of a smooth function ℓ on the counterclockwise unit circle is C(z) = (1/(2πi))∮ ℓ(ζ)/(ζ − z) dζ, for z off the circle. It is analytic inside and outside the circle.

**Problem.** Let g be a smooth nonzero function on the unit circle with winding number zero about 0. Then some nonvanishing analytic functions G₊ inside and G₋ outside the circle have boundary values with G₊/G₋ = g, and G₋ tends to one at infinity.

**How the definition helps.** Zero winding gives g a smooth logarithm ℓ, which turns the multiplicative jump into an additive one (our own). By the Sokhotski–Plemelj formula, the inside boundary value of the Cauchy transform C of ℓ minus the outside one is ℓ (our own). So G₊ = exp(C) inside and G₋ = exp(C) outside are nonvanishing with boundary ratio exp(ℓ) = g (our own). C tends to zero at infinity, so G₋ tends to one (our own).

**Wikipedia:** [Riemann–Hilbert problem](https://en.wikipedia.org/wiki/Riemann%E2%80%93Hilbert_problem). It says: “the Sokhotski–Plemelj theorem gives the solution.”

**Sources:** none listed.

### Divisors turn pole and zero bounds into the Riemann–Roch dimension formula

**Remember:** Encoding allowed poles as a sum D = ∑ nₚ·p turns meromorphic existence into ℓ(D) − ℓ(K − D) = deg(D) + 1 − g.

*Makes the theorem clean to state or prove.* Rank \#1723. MSC 30F10 (Compact Riemann surfaces and uniformization), 14H55. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A divisor on a compact Riemann surface X is a finite formal integer sum D = ∑ nₚ · p with degree deg(D) = ∑ nₚ. The space L(D) consists of meromorphic functions f on X whose divisor of zeros and poles satisfies (f) + D ≥ 0, with dimension ℓ(D).

**Problem.** The Riemann–Roch theorem states that on a compact Riemann surface of genus g with canonical divisor K (the divisor of any nonzero meromorphic 1-form), ℓ(D) − ℓ(K − D) = deg(D) + 1 − g for every divisor D.

**How the definition helps.** Packaging local pole orders and zero requirements into an additive group of divisors makes the obstruction to constructing meromorphic functions dual to holomorphic 1-forms in L(K − D) via residue pairing (our own). Immediately, any divisor with deg(D) &gt; g forces ℓ(D) ≥ 2, guaranteeing nonconstant meromorphic functions and algebraic embeddings (our own).

**Wikipedia:** [Riemann–Roch theorem](https://en.wikipedia.org/wiki/Riemann%E2%80%93Roch_theorem). It says: “A divisor D is an element of the free abelian group on the points of the surface. Equivalently, a divisor is a finite linear combination of points of the surface with integer coefficients. The Riemann–Roch theorem is an important theorem in mathematics for the computation of the dimension of the space of meromorphic functions with prescribed zeros and allowed poles.”

**Sources:**

- R. Miranda, Algebraic Curves and Riemann Surfaces (1995)

### Uniformization classifies every Riemann surface into three constant curvatures

**Remember:** Lifting any Riemann surface to its simply connected universal cover identifies it as a quotient of ℂ̂, ℂ, or 𝔻.

*Makes the theorem clean to state or prove.* Rank \#1267. MSC 30F10 (Compact Riemann surfaces and uniformization), 30F45, 32Q30. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Riemann surface is elliptic, parabolic, or hyperbolic according as its simply connected universal covering surface is biholomorphic to the Riemann sphere ℂ̂, the complex plane ℂ, or the open unit disk 𝔻.

**Problem.** The Koebe–Poincaré uniformization theorem states that every simply connected Riemann surface is biholomorphic to ℂ̂, ℂ, or 𝔻, so every Riemann surface admits a conformal metric of constant Gaussian curvature +1, 0, or −1.

**How the definition helps.** Once the universal cover is known to be ℂ̂, ℂ, or 𝔻, the deck transformations act as conformal automorphisms preserving the standard constant-curvature metric, which descends directly to the quotient surface (our own). The hard work is constructing a global harmonic Green’s function or conformal map on an arbitrary non-compact simply connected surface.

**Wikipedia:** [Uniformization theorem](https://en.wikipedia.org/wiki/Uniformization_theorem). It says: “In mathematics, the uniformization theorem states that every simply connected Riemann surface is conformally equivalent to one of three Riemann surfaces: the open unit disk, the complex plane, or the Riemann sphere.”

**Sources:**

- Ahlfors, Conformal Invariants (1973)

### Subharmonic Perron families solve the Dirichlet problem by taking a supremum

**Remember:** Relaxing harmonicity to sub-mean-value lets the supremum of subharmonic minorants solve Dirichlet’s problem.

*Makes the theorem clean to state or prove.* Rank \#4361. MSC 30F15 (Harmonic functions on Riemann surfaces), 31A05, 31B20. arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A continuous (or upper semicontinuous) function v on a domain is subharmonic if on every closed disk in the domain it lies at or below the harmonic function sharing its boundary values. The Perron solution for boundary data φ is u(z) = sup v(z) over all subharmonic v with limsup v ≤ φ on the boundary.

**Problem.** On any bounded domain or Riemann surface with bounded boundary data φ, the Perron upper envelope u is always harmonic inside the domain and attains φ(y) at every boundary point y admitting a barrier.

**How the definition helps.** Subharmonicity is preserved under finite maxima and Poisson replacement on any small disk, so an increasing sequence of lifted functions in the Perron family converges by Harnack’s theorem to a harmonic function equal to the supremum (our own). Boundary continuity separates cleanly into the local existence of a barrier superharmonic function (our own).

**Wikipedia:** [Perron method](https://en.wikipedia.org/wiki/Perron_method), [Subharmonic function](https://en.wikipedia.org/wiki/Subharmonic_function). It says: “The Perron solution is defined by taking the pointwise supremum over a family of functions S\_φ, u(x) = sup<sub>v ∈ S\_φ</sub> v(x) where S\_φ is the set of all subharmonic functions such that v(x) ≤ φ(x) on the boundary of the domain. The Perron solution u(x) is always harmonic.”

**Sources:**

- O. Perron, Eine neue Behandlung der ersten Randwertaufgabe für Δu = 0, Math. Z. 18 (1923)

### Ramification indices make the Riemann–Hurwitz formula an exact count

**Remember:** Recording local branching z ↦ zᵉ subtracts e−1 sheets at each branch point, giving χ(S′) = Nχ(S) − ∑(eₚ−1).

*Makes the theorem clean to state or prove.* Rank \#607. MSC 30F10 (Compact Riemann surfaces and uniformization), 14H30. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Near each point P′, a nonconstant holomorphic map π between compact Riemann surfaces looks like z ↦ zᵉ in suitable local coordinates. The number e = eₚ is the ramification index, the number of sheets meeting at P′, and π is ramified at P′ when e &gt; 1.

**Problem.** Let π be a nonconstant holomorphic map of degree N from S′ to S, so a typical point of S has N preimages. Then χ(S′) = N·χ(S) − Σ(eₚ − 1), summed over the points of S′, where χ = 2 − 2g is the Euler characteristic of a surface of genus g.

**How the definition helps.** Each ramification point merges e sheets into one point, so it removes e − 1 vertices from a lifted triangulation (our own). Lift a triangulation of S whose vertices include all branch values: each edge and face has N lifts (our own). Vertices minus edges plus faces then gives χ(S′) = Nχ(S) − Σ(eₚ − 1) (our own).

**Wikipedia:** [Riemann–Hurwitz formula](https://en.wikipedia.org/wiki/Riemann%E2%80%93Hurwitz_formula). It says: “What the Riemann–Hurwitz formula does is to add in a correction to allow for ramification (sheets coming together).”

**Sources:**

- [A. Hurwitz, Ueber Riemann'sche Flächen mit gegebenen Verzweigungspunkten, Mathematische Annalen 39 (1891)](https://doi.org/10.1007/bf01199469)

### Marking surfaces lets Teichmüller space quotient to moduli space

**Remember:** Tracking isotopy markings builds Teichmüller space so forgetting the marking divides by Mod(Σ) to moduli.

*True by definition.* Rank \#1540. MSC 30F60 (Teichmüller theory for Riemann surfaces). arXiv math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A point of Teichmüller space is a Riemann surface with a marking, an orientation-preserving homeomorphism from a fixed closed oriented surface Σ. Two marked surfaces are the same point when a holomorphic isomorphism carries one marking to the other up to isotopy. The mapping class group, the orientation-preserving homeomorphisms of Σ up to isotopy, acts by changing the marking.

**Problem.** In genus at least two, the quotient of Teichmüller space by the mapping class group is the moduli space of compact Riemann surfaces. The moduli space is the set of compact Riemann surfaces of that genus up to holomorphic isomorphism.

**How the definition helps.** Changing the marking by a mapping class makes any holomorphic isomorphism respect the markings (our own). So two points share an orbit exactly when their surfaces are isomorphic (our own). The deeper theorem gives each point a neighborhood modeled on a ball modulo a finite group, so the quotient is an orbifold (our own).

**nLab:** [Teichmüller theory](https://ncatlab.org/nlab/show/Teichm%C3%BCller+theory). It says: “Hence the Riemann moduli space is the orbifold quotient of Teichmüller space by the mapping class group of Σ.”

**Sources:** none listed.

### Quotienting by periods makes the Abel–Jacobi map path-independent

**Remember:** Defining the Jacobian modulo closed-loop periods cancels any loop difference between integration paths.

*True by definition.* Rank \#1701. MSC 30F30 (Differentials on Riemann surfaces). arXiv math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A period of a compact Riemann surface is a functional on its holomorphic differentials given by integration over a closed path. The Jacobian is the dual space of the holomorphic differentials modulo the periods. The Abel–Jacobi map sends a point to the class of integration along any path from a fixed base point.

**Problem.** The Abel–Jacobi map of a compact Riemann surface is independent of the integration path.

**How the definition helps.** Two paths with the same ends form a closed path, so their integrals differ by a period, which the quotient erases. The Riemann bilinear relations make the periods a lattice, so the Jacobian is a compact torus (our own).

**Wikipedia:** [Abel–Jacobi map](https://en.wikipedia.org/wiki/Abel%E2%80%93Jacobi_map). It says: “Thus the difference is erased in the passage to the quotient by Λ.”

**Sources:** none listed.

### Pants lengths and twists make Teichmüller space a (6g−6)-cell

**Remember:** Assigning length ℓᵢ &gt; 0 and twist τᵢ ∈ ℝ to 3g−3 pants curves identifies Teichmüller space with ℝ₊³ᵍ⁻³ × ℝ³ᵍ⁻³.

*True by definition.* Rank \#1169. MSC 30F60 (Teichmüller theory for Riemann surfaces), 57K20, 32G15. arXiv math.GT, math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Teichmüller space T(S) of a closed surface S of genus g ≥ 2 is the set of metrics of curvature −1 on S, where two metrics are the same point when a diffeomorphism that can be deformed to the identity carries one to the other. Fix 3g − 3 disjoint simple closed curves that cut S into pairs of pants, which are spheres with three holes. The Fenchel–Nielsen coordinates of a metric are, for each of these curves, the length of the closed geodesic in its homotopy class and a real number, the twist, that measures how far the two sides are rotated against each other along that geodesic.

**Problem.** For each pants decomposition, the Fenchel–Nielsen coordinates are a homeomorphism from T(S) onto (0, ∞)<sup>3g−3</sup> × ℝ<sup>3g−3</sup>. So the Teichmüller space of a closed surface of genus g ≥ 2 is homeomorphic to ℝ<sup>6g−6</sup>.

**How the definition helps.** A hyperbolic pair of pants is fixed by its three boundary lengths, so the lengths fix every piece and the twists fix every gluing (our own summary). Every choice of lengths and twists can be glued to a surface, so the map is onto (our own). The work went into the classification of hyperbolic pairs of pants by right-angled hexagons, and into the definition of the twist as a real number and not only as an angle. For a surface with k punctures the same method gives ℝ<sup>6g−6+2k</sup>.

**Wikipedia:** [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Fenchel–Nielsen coordinates](https://en.wikipedia.org/wiki/Fenchel%E2%80%93Nielsen_coordinates). It says: “In case of a closed surface of genus g there are 3g − 3 curves in a pants decomposition and we get 6g − 6 parameters, which is the dimension of T(S<sub>g</sub>). The Fenchel–Nielsen coordinates in fact define a homeomorphism T(S<sub>g</sub>) → \]0, +∞\[<sup>3g−3</sup> × ℝ<sup>3g−3</sup>.”

**Sources:**

- [Werner Fenchel and Jakob Nielsen, Discontinuous Groups of Isometries in the Hyperbolic Plane, edited by Asmus L. Schmidt, de Gruyter (2003)](https://doi.org/10.1515/9783110891355)
- [Yoichi Imayoshi and Masahiko Taniguchi, An Introduction to Teichmüller Spaces, Springer (1992)](https://doi.org/10.1007/978-4-431-68174-8)

### Cross-ratio distance makes real Möbius maps hyperbolic isometries

**Remember:** Defining hyperbolic distance by log cross-ratio with boundary endpoints makes PSL₂(ℝ) act by isometries.

*True by definition. Confidence: medium.* Rank \#699. MSC 30F45 (Conformal metrics (hyperbolic, Poincaré, distance functions)), 51M10. arXiv math.CV, math.MG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The hyperbolic distance between two distinct points p, q of the upper half-plane is the logarithm of a cross-ratio. Take the semicircle or vertical line through p and q that meets the real axis at right angles, with endpoints ordered a, p, q, b. The distance is log\|(q−a)(p−b)/((p−a)(q−b))\|, taking a limit when an endpoint is ∞, and zero when p = q.

**Problem.** Every Möbius map with real coefficients and positive determinant preserves hyperbolic distance in the upper half-plane.

**How the definition helps.** A real Möbius map with positive determinant keeps the half-plane, sends these lines to these lines in order, and preserves cross-ratios (our own). So the formula gives the same value before and after the map. This is our own half-plane version of the article's argument for the Klein model.

**Wikipedia:** [Cross-ratio](https://en.wikipedia.org/wiki/Cross-ratio), [Poincaré half-plane model](https://en.wikipedia.org/wiki/Poincar%C3%A9_half-plane_model). It says: “Since the cross-ratio is invariant under projective transformations, it follows that the hyperbolic distance is invariant under the projective transformations that preserve the conic C.”

**Sources:** none listed.

### Invariant Beltrami coefficients make simultaneous uniformization one map

**Remember:** Pulling μ back by Γ on ℍ and setting μ = 0 on ℍ⁻ conjugates Γ by one Beltrami solution into a quasi-Fuchsian group.

*True by definition.* Rank \#5481. MSC 30F40 (Kleinian groups (aspects of compact Riemann surfaces and uniformization)), 30F60, 30C62. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let Γ be a Fuchsian group, a discrete group of Möbius maps of the upper half-plane ℍ, with ℍ/Γ a closed surface of genus g ≥ 2. A Beltrami coefficient for Γ is a measurable function μ on the Riemann sphere with sup \|μ\| &lt; 1 and μ(γ(z))·conj(γ′(z))/γ′(z) = μ(z) for every γ in Γ, where conj is complex conjugation. A quasi-Fuchsian group is a group w∘Γ∘w<sup>−1</sup>, where w is a homeomorphism of the sphere that solves the Beltrami equation w<sub>z</sub>̄ = μ w<sub>z</sub>.

**Problem.** For any two marked Riemann surfaces X and Y of genus g ≥ 2 (Riemann surfaces identified up to isotopy with one reference surface), some quasi-Fuchsian group, unique up to conjugation by a Möbius map, acts on the two sides of a Jordan curve with quotients X and the mirror image of Y. So marked quasi-Fuchsian groups of genus g correspond to pairs of points of Teichmüller space, the space of such marked surfaces.

**How the definition helps.** The invariance rule says that w∘γ and w have the same Beltrami coefficient, so w∘γ∘w<sup>−1</sup> is conformal on the whole sphere and hence a Möbius map (our own wording). Choose μ on ℍ to describe X and μ on the lower half-plane to describe the mirror image of Y; then one solution w gives both surfaces at once, and the Jordan curve is the image of the real line (our own). The work moves into the measurable Riemann mapping theorem of Ahlfors and Bers, which is needed because this μ jumps across the real line. Uniqueness up to conjugation also uses the fact that a homeomorphism of the sphere that is conformal off a quasicircle is a Möbius map (our own).

**Wikipedia:** [Simultaneous uniformization theorem](https://en.wikipedia.org/wiki/Simultaneous_uniformization_theorem), [Beltrami equation](https://en.wikipedia.org/wiki/Beltrami_equation), [Quasicircle](https://en.wikipedia.org/wiki/Quasicircle). It says: “The quasi-Fuchsian group is essentially uniquely determined by the two Riemann surfaces, so the space of marked quasi-Fuchsian group of the first kind of some fixed genus g can be identified with the product of two copies of Teichmüller space of the same genus.”

**Sources:**

- [Lipman Bers, Simultaneous uniformization, Bulletin of the American Mathematical Society 66 (1960) 94–97](https://doi.org/10.1090/S0002-9904-1960-10413-2)
- [Lars Ahlfors and Lipman Bers, Riemann's mapping theorem for variable metrics, Annals of Mathematics 72 (1960) 385–404](https://doi.org/10.2307/1970141)

### Bers Schwarzians embed Teichmüller space in quadratic differentials

**Remember:** Recording the Schwarzian S(f) on ℍ⁻ of each Beltrami deformation embeds Teichmüller space openly in Q(X̄).

*True by definition.* Rank \#2180. MSC 30F60 (Teichmüller theory for Riemann surfaces), 32G15, 37F34. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Bers embedding gives a coordinate to each point of the Teichmüller space of a closed surface of genus g ≥ 2, the space of complex structures on the surface up to diffeomorphisms isotopic to the identity. Write a base surface as ℍ/Γ for a group Γ of Möbius maps of the upper half-plane ℍ, and let f be the homeomorphism of the sphere that solves the Beltrami equation f<sub>z</sub>̄ = μ f<sub>z</sub>, where μ is a Γ-invariant function on ℍ that describes the new complex structure and μ = 0 on the lower half-plane. The coordinate is the Schwarzian derivative S(f) = (f″/f′)′ − ½(f″/f′)<sup>2</sup> of f on the lower half-plane, where f is holomorphic.

**Problem.** The Bers embedding maps the Teichmüller space of genus g ≥ 2 injectively onto an open subset of the complex vector space of holomorphic quadratic differentials φ(z) dz<sup>2</sup> on the mirror image of the base surface, a space of dimension 3g − 3. So Teichmüller space is a complex manifold of dimension 3g − 3 with a single chart.

**How the definition helps.** The Schwarzian derivative ignores a Möbius map applied after f, and it gains the factor (γ′)<sup>2</sup> when a Möbius map γ is applied before f (our own). For γ in Γ the map f∘γ∘f<sup>−1</sup> is a Möbius map, so φ = S(f) satisfies φ(γ(z))·γ′(z)<sup>2</sup> = φ(z), which is the rule for a quadratic differential on the quotient surface (our own). The complex structure is then that of the vector space, and no charts need to be glued. The work moves into the measurable Riemann mapping theorem of Ahlfors and Bers, into the proof that the map is injective, and into the proof that its image is open (our own).

**Wikipedia:** [Schwarzian derivative](https://en.wikipedia.org/wiki/Schwarzian_derivative), [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Bers slice](https://en.wikipedia.org/wiki/Bers_slice). It says: “In this way, the Teichmüller space of S is realized as an open subspace of the finite-dimensional complex vector space of quadratic differentials on S.”

**Sources:**

- [Lipman Bers, Spaces of Riemann surfaces as bounded domains, Bulletin of the American Mathematical Society 66 (1960) 98–103](https://doi.org/10.1090/S0002-9904-1960-10415-6)
- [Lars Ahlfors and Lipman Bers, Riemann's mapping theorem for variable metrics, Annals of Mathematics 72 (1960) 385–404](https://doi.org/10.2307/1970141)
- [Lars Ahlfors and Georges Weill, A uniqueness theorem for Beltrami equations, Proceedings of the American Mathematical Society 13 (1962) 975–978](https://doi.org/10.1090/S0002-9939-1962-0148896-1)

### Holomorphic quadratic differentials form the cotangent space to Teichmüller space

**Remember:** Pairing q(z) dz² against Beltrami μ(z) dz̄/dz integrates intrinsically, making Q(X) the Teichmüller cotangent space.

*Makes the theorem clean to state or prove.* Rank \#2220. MSC 30F30 (Differentials on Riemann surfaces), 30F60, 37F34. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A holomorphic quadratic differential on a Riemann surface X is a holomorphic section q = q(z) dz² of the symmetric square of the holomorphic cotangent bundle, transforming by q(w)(dw/dz)² = q(z).

**Problem.** On a compact Riemann surface X of genus g ≥ 2, the space Q(X) of holomorphic quadratic differentials has complex dimension 3g − 3 (by Riemann–Roch) and pairs canonically via ∫<sub>X</sub> q μ dz ∧ dz̄ as the cotangent space to Teichmüller space at X.

**How the definition helps.** The transformation law of dz² cancels the transformation law of Beltrami differentials dz̄/dz to produce an intrinsic area form q μ \|dz\|², so pairing against infinitesimal quasiconformal deformations is coordinate-free (our own). The hard work is proving that infinitesimally trivial Beltrami differentials are precisely the annihilator of Q(X).

**Wikipedia:** [Quadratic differential](https://en.wikipedia.org/wiki/Quadratic_differential). It says: “In mathematics, a quadratic differential on a Riemann surface is a section of the symmetric square of the holomorphic cotangent bundle. The vector space of holomorphic quadratic differentials on a Riemann surface has a natural interpretation as the cotangent space to the Riemann moduli space, or Teichmüller space.”

**Sources:**

- Hubbard, Teichmüller Theory and Applications, Vol. 1 (2006)

### Unit-disk universal covers force entire maps into them constant

**Remember:** When a Riemann surface has universal cover 𝔻, any entire map lifts to ℂ → 𝔻 and must be constant.

*True by definition.* Rank \#5913. MSC 30F20 (Classification theory of Riemann surfaces). arXiv math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Riemann surface is hyperbolic when its universal cover, its simply connected covering surface, is the unit disk.

**Problem.** Every holomorphic map from the complex plane to a hyperbolic Riemann surface is constant.

**How the definition helps.** A map from ℂ lifts to the disk because ℂ is simply connected, and the lift is holomorphic because the cover has local holomorphic inverses (our own). The lift is a bounded entire function, so Liouville’s theorem makes it and the map constant (our own).

**Wikipedia:** [Uniformization theorem](https://en.wikipedia.org/wiki/Uniformization_theorem). It says: “those with the unit disk as universal cover ("hyperbolic")”

**Sources:** none listed.

### Harnack’s inequality turns monotone harmonic families into uniform limits

**Remember:** Bounding positive harmonic ratios u(x) ≤ C u(y) on compacts makes monotone harmonic sequences converge or blow up.

*True by definition.* Rank \#3090. MSC 30F15 (Harmonic functions on Riemann surfaces), 31A05. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On a connected domain or Riemann surface X, Harnack’s constant C(K) for a compact subset K ⊂ X is the smallest C ≥ 1 such that u(x) ≤ C u(y) for all x, y ∈ K and every positive harmonic function u on X.

**Problem.** Harnack’s theorem states that a monotone increasing sequence of harmonic functions on a connected Riemann surface either converges locally uniformly to a harmonic function or diverges to +∞ at every point.

**How the definition helps.** Applying Harnack’s inequality to the positive differences u<sub>n</sub> − u<sub>m</sub> forces Cauchy bounds on every compact set whenever u<sub>n</sub>(p) converges at a single point p (our own). The hard work is proving the disk inequality directly from the Poisson kernel bounds (1 − r)/(1 + r) ≤ P<sub>r</sub>(θ) ≤ (1 + r)/(1 − r) and chaining disks across K.

**Wikipedia:** [Harnack's inequality](https://en.wikipedia.org/wiki/Harnack%27s_inequality). It says: “In mathematics, Harnack's inequality is an inequality relating the values of a positive harmonic function at two points, introduced by A. Harnack (1887). Harnack's inequality is used to prove Harnack's theorem about the convergence of sequences of harmonic functions.”

**Sources:**

- Ahlfors &amp; Sario, Riemann Surfaces (1960)

### Jacobian weights make Poincaré series converge to automorphic forms

**Remember:** Weighting a Fuchsian group average by γ′(z)<sup>k</sup> = (cz + d)<sup>−2k</sup> forces convergence and creates holomorphic k-differentials.

*Makes the theorem clean to state or prove.* Rank \#9257. MSC 30F35 (Fuchsian groups and automorphic functions (aspects of compact Riemann surfaces and uniformization)), 11F11. arXiv math.CV, math.NT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a Fuchsian group Γ acting on ℍ and integer k ≥ 2, the Poincaré series of a bounded holomorphic function H is θ<sub>k</sub>(z) = ∑<sub>γ∈Γ</sub> (cz + d)<sup>−2k</sup> H(γ(z)).

**Problem.** For k ≥ 2, Poincaré series converge absolutely and locally uniformly on ℍ to holomorphic automorphic forms of weight 2k, whose ratios build meromorphic functions separating points on every compact Riemann surface ℍ/Γ.

**How the definition helps.** The chain rule makes (γ′)<sup>k</sup> satisfy the exact weight-2k cocycle law under group composition, while disjoint hyperbolic balls around an orbit bound ∑ \|γ′(z)\|² by finite Euclidean area in the disk model (our own). The hard work is verifying that the resulting series does not vanish identically.

**Wikipedia:** [Poincaré series (modular form)](https://en.wikipedia.org/wiki/Poincar%C3%A9_series_%28modular_form%29). It says: “The classical Poincaré series of weight 2k of a Fuchsian group Γ is defined by the series θ<sub>k</sub>(z) = ∑<sub>γ∈Γ\*</sub> (cz + d)<sup>−2k</sup> H((az + b)/(cz + d)). The latter Poincaré series converges absolutely and uniformly on compact sets (in the upper halfplane).”

**Sources:**

- Kra, Automorphic Forms and Kleinian Groups (1972)

### Holonomy matrices turn closed geodesic lengths into traces

**Remember:** Recording hyperbolic structures via ρ: π<sub>1</sub>(S) → PSL<sub>2</sub>(ℝ) turns geodesic length into 2 arccosh(\|tr ρ(α)\|/2).

*True by definition.* Rank \#2231. MSC 30F60 (Teichmüller theory for Riemann surfaces), 30F35, 20H10. arXiv math.GT, math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A marked hyperbolic metric on a closed surface S of genus g ≥ 2 has a holonomy representation ρ from the fundamental group π<sub>1</sub>(S) to PSL<sub>2</sub>(ℝ), the group of orientation-preserving isometries of the hyperbolic plane ℍ. This ρ is injective, its image is discrete, the surface is the quotient of ℍ by the image, and ρ is fixed up to conjugation. In this model, Teichmüller space is the set of these representations up to conjugation.

**Problem.** For each nontrivial element α of π<sub>1</sub>(S), the closed geodesic in the free homotopy class of α has length ℓ\_α = 2 arccosh(\|tr ρ(α)\|/2). So every length function ℓ\_α is a real-analytic function on Teichmüller space.

**How the definition helps.** On a closed surface every ρ(α) is a hyperbolic element: it translates along an invariant line, its axis, and the closed geodesic of α is the image of this axis (our own). So the length of that geodesic is the translation length L, and \|tr\| = 2 cosh(L/2). The absolute value of the trace does not change under conjugation or under the sign choice in PSL<sub>2</sub>(ℝ), so it is a function on Teichmüller space (our own). The work went into the uniformization theorem, which gives the holonomy, and into the proof that this model agrees with the model by marked Riemann surfaces.

**Wikipedia:** [Fuchsian group](https://en.wikipedia.org/wiki/Fuchsian_group), [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Fuchsian model](https://en.wikipedia.org/wiki/Fuchsian_model). It says: “If h is a hyperbolic element, the translation length L of its action in the upper half-plane is related to the trace of h as a 2×2 matrix by the relation \|tr h\| = 2 cosh(L/2).”

**Sources:**

- [Alan F. Beardon, The Geometry of Discrete Groups, Graduate Texts in Mathematics 91, Springer (1983)](https://doi.org/10.1007/978-1-4612-1146-4)
- [Yoichi Imayoshi and Masahiko Taniguchi, An Introduction to Teichmüller Spaces, Springer (1992)](https://doi.org/10.1007/978-4-431-68174-8)

### The Schwarzian makes projective structures an affine space

**Remember:** Measuring transition differences by the Schwarzian S(w∘z⁻¹) dz² makes projective structures affine over Q(X).

*True by definition.* Rank \#6247. MSC 30F30 (Differentials on Riemann surfaces), 57M50, 30F10. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A projective structure on a Riemann surface X is an atlas of holomorphic charts whose transition maps are Möbius maps. The Schwarzian derivative of a locally injective holomorphic function f is S(f) = (f″/f′)′ − (1/2)(f″/f′)<sup>2</sup>; it is zero exactly for Möbius maps and satisfies S(f∘g) = (S(f)∘g)·(g′)<sup>2</sup> + S(g). The difference of two projective structures is defined in each chart z of the first as S(w∘z<sup>−1</sup>) dz<sup>2</sup>, where w is a chart of the second.

**Problem.** The difference of two projective structures on X is a well-defined holomorphic quadratic differential on X, an expression q(z) dz<sup>2</sup> with q holomorphic that changes by the square of the derivative under a change of chart. Hence the projective structures on a compact Riemann surface of genus g ≥ 2 form an affine space over the vector space of holomorphic quadratic differentials, which has complex dimension 3g − 3.

**How the definition helps.** The composition rule does all the checking: a Möbius change of the chart w does not change S(w∘z<sup>−1</sup>), and a Möbius change of the chart z multiplies it by the square of a derivative, which is how a quadratic differential changes (our own; the article states the composition rule as a cocycle with values in quadratic differentials). The work moved to three other results. Uniformization gives one projective structure to start from. Solving S(w) = q locally, through the linear equation u″ + (q/2)u = 0 with w a quotient of two solutions, shows that every quadratic differential can be added, and the Riemann–Roch theorem gives the dimension 3g − 3 (our own).

**Wikipedia:** [Schwarzian derivative](https://en.wikipedia.org/wiki/Schwarzian_derivative). It says: “The identity S(f∘g) = g\_\*S(f) + S(g) is thus the analogue of a 1-cocycle for the pseudogroup of biholomorphisms with coefficients in holomorphic quadratic differentials.”

**Sources:**

- [R. C. Gunning, Special coordinate coverings of Riemann surfaces, Mathematische Annalen 170 (1967), 67–86](https://doi.org/10.1007/BF01362287)

### Right-angled hexagons make three cuffs fix a hyperbolic pair of pants

**Remember:** Cutting a hyperbolic pair of pants along three seams into two right-angled hexagons fixes it by three cuff lengths.

*True by definition.* Rank \#3798. MSC 30F60 (Teichmüller theory for Riemann surfaces), 51M10, 57K20. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A hyperbolic pair of pants is a sphere with three holes that carries a metric of constant curvature −1 in which the three boundary circles, called cuffs, are closed geodesics, that is, closed curves that are locally shortest. Its seams are the three shortest arcs that join the cuffs in pairs; each seam meets its two cuffs at right angles. The seams cut the pants into two hyperbolic hexagons whose six angles are right angles.

**Problem.** For every three positive numbers there is a hyperbolic pair of pants whose cuffs have these lengths, and it is unique up to isometry. When a length is allowed to be zero, the cuff becomes a cusp, an infinitely long thin end, and the sphere with three punctures has exactly one complete hyperbolic metric of finite area.

**How the definition helps.** A right-angled hexagon is fixed up to isometry by the lengths of three alternate sides, and every three positive lengths occur. The two hexagons share the three seams, so they are isometric, and each one contains half of every cuff (our own step). So the pants are the double of the hexagon whose alternate sides are half the cuff lengths. The work went into the existence and uniqueness of the seams and into the hexagon lemma, which is trigonometry in the hyperbolic plane.

**Wikipedia:** [Pair of pants (mathematics)](https://en.wikipedia.org/wiki/Pair_of_pants_%28mathematics%29). It says: “So we see that the pair of pants is the double of a right-angled hexagon along alternate sides. Since the isometry class of the hexagon is also uniquely determined by the lengths of the remaining sides, the classification of pants follows from that of hexagons.”

**Sources:**

- [John G. Ratcliffe, Foundations of Hyperbolic Manifolds, second edition, Graduate Texts in Mathematics 149, Springer (2006)](https://doi.org/10.1007/978-0-387-47322-2)
- [Werner Fenchel and Jakob Nielsen, Discontinuous Groups of Isometries in the Hyperbolic Plane, edited by Asmus L. Schmidt, de Gruyter (2003)](https://doi.org/10.1515/9783110891355)

### A holomorphic 1-form turns translation cone angles into zero orders

**Remember:** A zero of order k of ω = f(z)dz has cone angle 2π(k+1), so total excess angle equals 2π(2g−2) directly.

*True by definition.* Rank \#7059. MSC 30F30 (Differentials on Riemann surfaces), 32G15. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A translation surface can be defined as a compact Riemann surface X of genus g with a nonzero holomorphic 1-form ω, which in a local coordinate z is f(z) dz with f holomorphic. The other definition glues plane polygons along their sides by translations; its cone points, where corners meet with a total angle above 2π, are the zeros of ω.

**Problem.** The orders of the zeros of ω add up to 2g − 2. A zero of order k is a cone point of angle 2π(k + 1), so the cone angles of a translation surface of genus g exceed 2π by a total of 2π(2g − 2), and a translation surface with no cone point is a torus.

**How the definition helps.** With the 1-form definition the count is a standard fact: the zeros of a holomorphic 1-form, counted with their orders, form a canonical divisor, and the Riemann–Roch theorem gives every canonical divisor on a surface of genus g the degree 2g − 2. With the polygon definition one must cut the polygons into triangles, add up all the angles and use Euler's formula. The work goes into the Riemann–Roch theorem, and into the local fact that near a zero of order k the form is w<sup>k</sup> dw in a suitable coordinate w, which wraps k + 1 times around a flat disc (our own).

**Wikipedia:** [Translation surface](https://en.wikipedia.org/wiki/Translation_surface). It says: “Suppose that the surface X is a closed Riemann surface of genus g and that ω is a nonzero holomorphic 1-form on X, with zeroes of order d<sub>1</sub>, …, d<sub>m</sub>. Then the Riemann–Roch theorem implies that ∑<sub>j=1</sub><sup>m</sup> d<sub>j</sub> = 2g − 2.”

**Sources:** none listed.

### The ε-thin part separates short closed geodesics into disjoint collars

**Remember:** Isolating points of injectivity radius &lt; ε splits hyperbolic surfaces into disjoint collars and cusps.

*True by definition.* Rank \#8845. MSC 30F45 (Conformal metrics (hyperbolic, Poincaré, distance functions)), 30F35, 53C22. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a hyperbolic surface, the injectivity radius at a point is half the length of the shortest geodesic loop from the point back to itself that cannot be contracted. The ε-thin part of the surface is the set of points where the injectivity radius is less than ε, and the thick part is its complement.

**Problem.** There is a constant ε &gt; 0, the same for all surfaces, with this property: on every complete hyperbolic surface of finite area, each component of the ε-thin part is a neighbourhood of a cusp or an annulus around a closed geodesic shorter than 2ε. So closed geodesics shorter than 2ε do not cross themselves or each other, and a closed surface of genus g has at most 3g − 3 of them.

**How the definition helps.** By the Margulis lemma, the loops shorter than 2ε at one point generate a group that is nilpotent up to finite index, and in the fundamental group of a hyperbolic surface such a group is cyclic (our own step). Two short geodesics that cross would give two short loops at the crossing point that do not commute (our own). The number 3g − 3 is the largest number of disjoint simple closed curves on the surface of which no two are homotopic (our own). The work went into the Margulis lemma; for surfaces the collar lemma of Keen gives explicit annuli, and Buser's book gives the length bound 2 arcsinh 1.

**Wikipedia:** [Margulis lemma](https://en.wikipedia.org/wiki/Margulis_lemma). It says: “The thin part of M is the subset of points x ∈ M where the injectivity radius of M at x is less than ε, usually denoted M<sub>&lt;ε</sub>, and the thick part its complement, usually denoted M<sub>≥ε</sub>.”

**Sources:**

- [Linda Keen, Collars on Riemann surfaces, in Discontinuous Groups and Riemann Surfaces, Annals of Mathematics Studies 79, Princeton University Press (1974) 263–268](https://doi.org/10.1515/9781400881642-021)
- [Peter Buser, Geometry and Spectra of Compact Riemann Surfaces, Birkhäuser (1992, reprinted 2010)](https://doi.org/10.1007/978-0-8176-4992-0)

### Weierstrass non-gaps form a semigroup missing exactly g values

**Remember:** Defining non-gaps as pole orders of functions regular off p makes them add, while Riemann–Roch leaves g gaps.

*Makes the theorem clean to state or prove.* Rank \#10848. MSC 30F10 (Compact Riemann surfaces and uniformization), 14H55. arXiv math.CV. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Let p be a point of a compact Riemann surface. An integer n ≥ 1 is a non-gap at p if some meromorphic function has a pole of exact order n at p and no other poles. Zero also counts as a non-gap, because of the constants.

**Problem.** The non-gaps at any point of a compact Riemann surface contain zero and are closed under addition. Exactly g positive integers are missing, where g is the genus, or number of handles.

**How the definition helps.** Multiplying two such functions adds their pole orders at p and creates no other poles, so non-gaps are closed under addition (our own). The space of functions with no pole except one of order at most n at p grows by one dimension at each positive non-gap n, and only there (our own). So its dimension is one plus the number of non-gaps from 1 to n (our own). For large n Riemann–Roch gives dimension n + 1 − g, so exactly g of the numbers 1 to n are gaps (our own).

**Wikipedia:** [Weierstrass point](https://en.wikipedia.org/wiki/Weierstrass_point). It says: “Multiplication of functions gives the non-gaps a numerical semigroup structure”

**Sources:** none listed.

### Hyperbolic orbifold area turns Hurwitz’s 84(g−1) bound into division

**Remember:** Every automorphism is a hyperbolic isometry, so \|Aut(X)\| = Area(X)/Area(X/G) ≤ 4π(g−1)/(π/21) = 84(g−1).

*True by definition.* Rank \#9219. MSC 30F10 (Compact Riemann surfaces and uniformization), 14H37. arXiv math.CV, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A compact Riemann surface X of genus g ≥ 2 has exactly one metric of curvature −1 that fits its complex structure, the hyperbolic metric, and every holomorphic automorphism of X is an isometry of this metric. For a finite group G of automorphisms, the quotient X/G is a hyperbolic orbifold, a hyperbolic surface with finitely many cone points. Its area is the area of X divided by the order of G.

**Problem.** A compact Riemann surface of genus g ≥ 2 has at most 84(g − 1) holomorphic automorphisms (Hurwitz). The bound is attained exactly when the quotient is the sphere with three cone points of orders 2, 3 and 7.

**How the definition helps.** The automorphisms are isometries of the hyperbolic metric, so the order of G is the area 4π(g − 1) of X, from the Gauss–Bonnet theorem, divided by the area of the orbifold X/G. The area of an orientable hyperbolic orbifold of genus h with cone points of orders m<sub>i</sub> is 2π(2h − 2 + Σ(1 − 1/m<sub>i</sub>)), and its smallest value is π/21, for orders 2, 3 and 7 (our own statement of the arithmetic step). The work went into the uniformization theorem, which gives the hyperbolic metric, and into the Schwarz–Pick lemma, which makes every automorphism an isometry (our own).

**Wikipedia:** [Hurwitz's automorphisms theorem](https://en.wikipedia.org/wiki/Hurwitz%27s_automorphisms_theorem). It says: “By the Gauss–Bonnet theorem, the area of the surface is A(X) = − 2π χ(X) = 4π(g − 1). In order to make the automorphism group G of X as large as possible, we want the area of its fundamental domain D for this action to be as small as possible.”

**Sources:**

- [Adolf Hurwitz, Ueber algebraische Gebilde mit eindeutigen Transformationen in sich, Mathematische Annalen 41 (1893) 403–442](https://doi.org/10.1007/BF01443420)

### Orbit-distance inequalities make Dirichlet polygons convex domains

**Remember:** Intersecting half-planes d(z,z₀) &lt; d(z,gz₀) builds a geodesically convex fundamental domain for any Fuchsian group.

*True by definition.* Rank \#9597. MSC 30F35 (Fuchsian groups and automorphic functions (aspects of compact Riemann surfaces and uniformization)), 20H10, 51M10. arXiv math.GT, math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let Γ be a Fuchsian group, a discrete group of orientation-preserving isometries of the hyperbolic plane H, and let z<sub>0</sub> be a point that no element of Γ except the identity fixes. The Dirichlet polygon centred at z<sub>0</sub> is F = {z in H : d(z, z<sub>0</sub>) &lt; d(z, g z<sub>0</sub>) for every g ≠ 1 in Γ}, where d is the hyperbolic distance. It is the set of points that are strictly closer to z<sub>0</sub> than to any other point of the orbit of z<sub>0</sub>.

**Problem.** The Dirichlet polygon F is a convex fundamental domain for Γ. The geodesic segment between two points of F lies in F, no two points of F are in the same orbit, and the images of the closure of F under Γ cover H.

**How the definition helps.** For each g, the points closer to z<sub>0</sub> than to g z<sub>0</sub> form an open half-plane bounded by the perpendicular bisector of the segment from z<sub>0</sub> to g z<sub>0</sub>, so F is an intersection of half-planes and is convex with no calculation (our own). If z and h z were both in F with h ≠ 1, then d(z, z<sub>0</sub>) &lt; d(z, h<sup>−1</sup> z<sub>0</sub>) = d(h z, z<sub>0</sub>) &lt; d(h z, h z<sub>0</sub>) = d(z, z<sub>0</sub>), which is impossible (our own). The work moved to the discreteness of Γ. Because the orbit of z<sub>0</sub> has no accumulation point, every point of H has a nearest orbit point, and only finitely many bisectors meet a compact set, so the closed copies cover H and F has geodesic sides.

**Wikipedia:** [Fundamental polygon](https://en.wikipedia.org/wiki/Fundamental_polygon). It says: “This fundamental polygon is convex in that the geodesic joining any two points of the polygon is contained entirely inside the polygon.”

**Sources:**

- [H. Poincaré, Théorie des groupes fuchsiens, Acta Mathematica 1 (1882), 1–62](https://doi.org/10.1007/BF02592124)
- [A. F. Beardon, The Geometry of Discrete Groups, Graduate Texts in Mathematics 91, Springer (1983)](https://doi.org/10.1007/978-1-4612-1146-4)

### Disk-pairing Schottky groups are free with an explicit domain

**Remember:** Pairing 2g disjoint disks exterior-to-interior sets up ping-pong, giving freeness and the fundamental domain.

*True by definition.* Rank \#10772. MSC 30F40 (Kleinian groups (aspects of compact Riemann surfaces and uniformization)), 20H10, 20E05. arXiv math.GT, math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Schottky group of genus g is a group generated by Möbius maps T<sub>1</sub>, …, T<sub>g</sub> for which there are 2g disjoint Jordan curves A<sub>1</sub>, B<sub>1</sub>, …, A<sub>g</sub>, B<sub>g</sub> in the Riemann sphere, bounding 2g disjoint disks, such that T<sub>i</sub> maps the outside of A<sub>i</sub> onto the inside of B<sub>i</sub>. The inside of a curve is the disk that it bounds, and the outside is the other component of its complement. The domain of discontinuity of the group is the largest open subset of the sphere on which it acts properly discontinuously.

**Problem.** A Schottky group of genus g is discrete and is a free group on T<sub>1</sub>, …, T<sub>g</sub>. The common outside of the 2g curves is a fundamental domain for its action on its domain of discontinuity.

**How the definition helps.** The definition is the ping-pong configuration. A nontrivial reduced word in the T<sub>i</sub> and their inverses sends each point of the common outside into the disk that belongs to the letter applied last, so the word is not the identity and it moves the common outside off itself (our own summary). This gives freeness, discreteness and the disjointness of the translates of the common outside at once. The work went into showing that these translates fill the domain of discontinuity, and into the converse, Maskit's theorem that a finitely generated Kleinian group is a Schottky group if it is free, has only loxodromic nontrivial elements (none of finite order and none parabolic) and has a nonempty domain of discontinuity.

**Wikipedia:** [Schottky group](https://en.wikipedia.org/wiki/Schottky_group), [Ping-pong lemma](https://en.wikipedia.org/wiki/Ping-pong_lemma). It says: “A fundamental domain for the action of a Schottky group G on its regular points Ω(G) in the Riemann sphere is given by the exterior of the Jordan curves defining it.”

**Sources:**

- [Friedrich Schottky, Ueber die conforme Abbildung mehrfach zusammenhängender ebener Flächen (1877)](https://doi.org/10.1515/crll.1877.83.300)
- [Bernard Maskit, A characterization of Schottky groups (1967)](https://doi.org/10.1007/BF02788719)

### Dianalytic atlases extend conformal geometry to non-orientable Klein surfaces

**Remember:** Allowing both holomorphic and antiholomorphic transitions extends Riemann surfaces to bordered and unoriented ones.

*True by definition.* Rank \#12479. MSC 30F50 (Klein surfaces), 14P25. arXiv math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Klein surface is a surface (possibly non-orientable and possibly with boundary) equipped with a dianalytic atlas—charts into ℂ or the closed upper half-plane whose transition maps are holomorphic or antiholomorphic on each component.

**Problem.** Every Klein surface carries a well-defined notion of unoriented angle and admits a canonical double cover by a Riemann surface with an antiholomorphic involution, realizing real algebraic curves analytically.

**How the definition helps.** Permitting antiholomorphic transitions keeps unsigned angles invariant while dropping the orientation constraint that barred Möbius strips, Klein bottles, and bordered domains (our own). Doubling the orientation choices over each chart produces the canonical Riemann-surface double cover automatically (our own).

**Wikipedia:** [Klein surface](https://en.wikipedia.org/wiki/Klein_surface). It says: “In mathematics, a Klein surface is a dianalytic manifold of complex dimension 1. Klein surfaces may have a boundary and need not be orientable. Klein surfaces generalize Riemann surfaces. While the latter are used to study algebraic curves over the complex numbers analytically, the former are used to study algebraic curves over the real numbers analytically.”

**Sources:**

- N. L. Alling and N. Greenleaf, Foundations of the Theory of Klein Surfaces (1971)

### Testing by dual functionals makes weak holomorphy imply Banach analyticity

**Remember:** Requiring φ ∘ f to be scalar holomorphic for every φ ∈ X\* automatically yields norm-convergent power series in X.

*True by definition.* Rank \#5789. MSC 30G30 (Other generalizations of analytic functions (including abstract-valued functions)), 46G20. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A map f: Ω → X into a complex Banach space X is weakly holomorphic if φ ∘ f: Ω → ℂ is holomorphic for every bounded linear functional φ ∈ X\*, and strongly holomorphic if its norm difference quotient converges at each point.

**Problem.** Dunford’s theorem states that a Banach-space-valued function is weakly holomorphic if and only if it is strongly holomorphic, admitting Bochner–Cauchy integral formulas and norm-convergent Taylor series.

**How the definition helps.** Scalar Cauchy estimates bound φ on difference quotients for each φ ∈ X\*, so the uniform boundedness principle bounds the difference quotients in norm, upgrading weak holomorphy directly to norm-differentiability (our own). The hard work sits in applying Banach–Steinhaus twice across compact circles.

**Wikipedia:** [Bochner integral](https://en.wikipedia.org/wiki/Bochner_integral), [Hahn–Banach theorem](https://en.wikipedia.org/wiki/Hahn%E2%80%93Banach_theorem). It says: “The Bochner integral provides the mathematical foundation for extensions of basic integral transforms into more abstract spaces, vector-valued functions, and operator spaces.”

**Sources:**

- Rudin, Functional Analysis (2nd ed., 1991)

### Quasiregular maps keep openness and discreteness in ℝⁿ without injectivity

**Remember:** Dropping injectivity from W<sup>1,n</sup><sub>loc</sub> maps with \|Df\|<sup>n</sup> ≤ K J<sub>f</sub> preserves openness, discreteness, and Picard.

*Makes the theorem clean to state or prove.* Rank \#12117. MSC 30G12 (Finely holomorphic functions and topological function theory), 30C65. arXiv math.CV, math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A continuous map f ∈ W<sup>1,n</sup><sub>loc</sub>(Ω, ℝⁿ) is K-quasiregular if \|Df(x)\|<sup>n</sup> ≤ K J<sub>f</sub>(x) almost everywhere for some constant K ≥ 1.

**Problem.** Reshetnyak’s theorem shows that every nonconstant quasiregular map in ℝⁿ is discrete and open, and Rickman’s theorem generalizes Picard’s theorem: a K-quasiregular map ℝⁿ → ℝⁿ omits at most q(n, K) finite values.

**How the definition helps.** The distortion inequality makes log\|f\| a solution of the conformally invariant n-Laplacian A-harmonic equation, giving maximum principles and modulus bounds that generalize planar topological function theory (our own). The hard work is proving Reshetnyak’s discreteness-openness and Rickman’s finite omitted-value bound.

**Wikipedia:** [Quasiregular map](https://en.wikipedia.org/wiki/Quasiregular_map). It says: “In the mathematical field of analysis, quasiregular maps are a class of continuous maps between Euclidean spaces ℝⁿ of the same dimension or, more generally, between Riemannian manifolds of the same dimension, which share some of the basic properties with holomorphic functions of one complex variable.”

**Sources:**

- Rickman, Quasiregular Mappings (1993)

### The Cauchy–Fueter operator rescues quaternionic holomorphy from collapsing

**Remember:** Replacing quaternionic difference quotients (only linear maps!) with ∂<sub>0</sub> + i∂<sub>1</sub> + j∂<sub>2</sub> + k∂<sub>3</sub> = 0 restores Cauchy’s formula.

*Rules out counterexamples.* Rank \#11798. MSC 30G35 (Functions of hypercomplex variables and generalized variables). arXiv math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A smooth quaternion-valued function f on an open set in ℍ ≅ ℝ⁴ is left Fueter-regular if it is annihilated by the Cauchy–Fueter operator ∂<sub>x0</sub> f + i ∂<sub>x1</sub> f + j ∂<sub>x2</sub> f + k ∂<sub>x3</sub> f = 0.

**Problem.** Whereas naive quaternionic differentiability collapses to affine maps a q + b, Fueter-regular functions form a rich class of harmonic maps satisfying a 4D Cauchy integral theorem, Cauchy integral formula, and Liouville theorem.

**How the definition helps.** Because the Cauchy–Fueter operator factors the 4D Laplacian Δ = D̄ D, every Fueter-regular function is harmonic and Stokes’s theorem on 3-spheres produces the exact quaternionic Cauchy kernel q̄/\|q\|⁴ (our own). The hard work is adapting Laurent expansions without commutativity.

**Wikipedia:** [Quaternionic analysis](https://en.wikipedia.org/wiki/Quaternionic_analysis). It says: “As with complex and real analysis, it is possible to study the concepts of analyticity, holomorphy, harmonicity and conformality in the context of quaternions. Unlike the complex numbers and like the reals, the four notions do not coincide.”

**Sources:**

- Sudbery, Quaternionic Analysis (1979)

### Dirac operators lift Cauchy–Riemann and Cauchy’s formula to ℝⁿ

**Remember:** Factoring Δ = −D² in a Clifford algebra defines monogenic functions Df = 0 that inherit Cauchy’s integral formula.

*True by definition.* Rank \#11190. MSC 30G35 (Functions of hypercomplex variables and generalized variables), 15A66, 32A30. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** In the Clifford algebra over ℝⁿ with generators satisfying eᵢeⱼ + eⱼeᵢ = −2δᵢⱼ, the Euclidean Dirac operator is D = ∑ eᵢ ∂/∂xᵢ, and a Clifford-valued function f is left-monogenic when Df = 0.

**Problem.** Every monogenic function has harmonic components and satisfies a higher-dimensional Cauchy integral theorem and Cauchy integral formula using the fundamental solution E(x) = cₙ x / \|x\|ⁿ of D.

**How the definition helps.** Because the Clifford anticommutation relations make D² = −Δ, every solution of Df = 0 is automatically harmonic, and Stokes’s theorem applied to D turns the fundamental solution E(x) into a boundary-reproducing Cauchy kernel (our own). In dimension 2, D reduces directly to the Cauchy–Riemann operator ∂/∂z̄ (our own).

**Wikipedia:** [Clifford analysis](https://en.wikipedia.org/wiki/Clifford_analysis). It says: “Clifford analysis, using Clifford algebras named after William Kingdon Clifford, is the study of Dirac operators, and Dirac type operators in analysis and geometry, together with their applications. The most basic example of a Dirac operator is the Cauchy–Riemann operator.”

**Sources:**

- F. Brackx, R. Delanghe, and F. Sommen, Clifford Analysis (1982)

### Circle packings realize every planar graph as a discrete conformal map

**Remember:** Replacing smooth conformality by tangent-circle combinatorics makes every planar graph conformally realizable.

*Makes the theorem clean to state or prove.* Rank \#11057. MSC 30G25 (Discrete analytic functions), 52C26. arXiv math.CV, math.MG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A circle packing in the plane is a collection of circles with disjoint interiors whose tangency graph has one vertex per circle and one edge per tangent pair.

**Problem.** The Koebe–Andreev–Thurston circle packing theorem states that every finite simple connected planar graph is the tangency graph of a circle packing in the plane, unique up to Möbius maps when the graph is a triangulation, and refined packings approximate the Riemann map (Rodin–Sullivan).

**How the definition helps.** Encoding discrete conformality by circle tangencies reduces mapping existence to adjusting radii until angle sums around every interior vertex equal 2π, solved by a discrete maximum principle and Perron-style relaxation (our own). The combinatorial rigidity of tangency circles mirrors the rigidity of conformal mappings (our own).

**Wikipedia:** [Circle packing theorem](https://en.wikipedia.org/wiki/Circle_packing_theorem). It says: “A circle packing is a collection of circles whose union is connected and whose interiors are disjoint. The circle packing theorem states that every finite connected simple planar graph G has a circle packing in the plane whose intersection graph is isomorphic to G.”

**Sources:**

- K. Stephenson, Introduction to Circle Packing: The Theory of Discrete Analytic Functions (2005)

### Path-independent complex difference quotients define Borel monogenic maps

**Remember:** Asking for a single finite derivative along a closed set A ⊂ ℂ extends Cauchy uniqueness beyond open domains.

*Makes the theorem clean to state or prove.* Rank \#12995. MSC 30G30 (Other generalizations of analytic functions (including abstract-valued functions)), 30A05. arXiv math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A complex function f on a subset A ⊂ ℂ is monogenic at ζ ∈ A if the difference quotient (f(z) − f(ζ))/(z − ζ) tends to a single finite limit as z → ζ through A.

**Problem.** Borel’s theory of monogenic functions shows that monogenic classes on nowhere-dense compact sets with controlled pole decay retain Taylor-series uniqueness (quasi-analyticity) despite having no open domain of holomorphy.

**How the definition helps.** Keeping the single-derivative requirement on a closed set A preserves local linear approximation and Cauchy-type integral representations over Swiss-cheese boundaries (our own). The hard work is bounding the Cauchy integral remainder when poles cluster densely outside A.

**Wikipedia:** [Monogenic function](https://en.wikipedia.org/wiki/Monogenic_function). It says: “More precisely, a function f(z) defined on A ⊆ ℂ is called monogenic at ζ ∈ A, if f′(ζ) exists and is finite, with f′(ζ) = lim<sub>z→ζ</sub> (f(z) − f(ζ))/(z − ζ). Alternatively, it can be defined as the above limit having the same value for all paths.”

**Sources:**

- Borel, Leçons sur les fonctions monogènes uniformes d'une variable complexe (1917)

### Split-complex holomorphy factors 1D wave solutions over ℝ ⊕ ℝ

**Remember:** Adjoining j² = +1 splits z = x + jy into null coordinates (x + y, x − y), turning wave equations into split holomorphy.

*True by definition.* Rank \#5012. MSC 30G35 (Functions of hypercomplex variables and generalized variables). arXiv math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Over the split-complex (motor) algebra D = {x + jy : j² = +1}, a function f = u + jv is split-holomorphic if it satisfies the hyperbolic Cauchy–Riemann equations u<sub>x</sub> = v<sub>y</sub> and u<sub>y</sub> = v<sub>x</sub>.

**Problem.** The ring isomorphism x + jy ↦ (x + y, x − y) into ℝ ⊕ ℝ identifies split-holomorphic functions with pairs of real differentiable functions (F(x + y), G(x − y)), yielding d’Alembert’s general solution of the 1D wave equation u<sub>xx</sub> − u<sub>yy</sub> = 0.

**How the definition helps.** Switching to the idempotent basis e₊ = (1 + j)/2, e₋ = (1 − j)/2 decouples the hyperbolic Cauchy–Riemann system into ∂/∂(x − y) F = 0 and ∂/∂(x + y) G = 0 instantly (our own). The algebra’s zero divisors explain why split-holomorphic maps lack complex rigidity.

**Wikipedia:** [Motor variable](https://en.wikipedia.org/wiki/Motor_variable), [Split-complex number](https://en.wikipedia.org/wiki/Split-complex_number). It says: “The ring isomorphism D → ℝ², x + yj ↦ (x − y, x + y) is an isometry of quadratic spaces. Functions of a motor variable provide a context to extend real analysis and provide compact representation of mappings of the plane.”

**Sources:**

- Sobczyk, The Hyperbolic Number Plane (1995)

### Idempotent splitting decomposes bicomplex holomorphic maps into pairs on ℂ

**Remember:** Writing bicomplex numbers via idempotents e<sub>1</sub>, e<sub>2</sub> splits bicomplex holomorphy into two independent holomorphic maps on ℂ.

*True by definition.* Rank \#8650. MSC 30G35 (Functions of hypercomplex variables and generalized variables), 32A30. arXiv math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The commutative algebra 𝔹ℂ of bicomplex numbers consists of pairs w + jz (w, z ∈ ℂ, j² = −1, ij = ji) with orthogonal idempotents e<sub>1</sub> = (1 + ij)/2 and e<sub>2</sub> = (1 − ij)/2 satisfying e<sub>1</sub> + e<sub>2</sub> = 1 and e<sub>1</sub> e<sub>2</sub> = 0.

**Problem.** Via the isomorphism 𝔹ℂ ≅ ℂ ⊕ ℂ, a bicomplex function F = F<sub>1</sub> e<sub>1</sub> + F<sub>2</sub> e<sub>2</sub> is bicomplex-holomorphic if and only if F<sub>1</sub> and F<sub>2</sub> are ordinary holomorphic functions of the two complex coordinates separately, transferring Cauchy’s theorem and Runge’s theorem directly to 𝔹ℂ.

**How the definition helps.** Because e<sub>1</sub> and e<sub>2</sub> multiply componentwise, the bicomplex difference quotient decomposes cleanly into two independent complex difference quotients on the two idempotent factors (our own). The hard work is tracking domains that are not Cartesian products in idempotent coordinates.

**Wikipedia:** [Bicomplex number](https://en.wikipedia.org/wiki/Bicomplex_number). It says: “The bicomplex numbers form a commutative algebra over ℂ of dimension two that is isomorphic to the direct sum of algebras ℂ ⊕ ℂ.”

**Sources:**

- Luna-Elizarrarás, Shapiro, Struppa &amp; Vajiac, Bicomplex Holomorphic Functions (2015)

### Inner multipliers classify every shift-invariant subspace of H²

**Remember:** Projecting 1 onto a shift-invariant subspace M ⊂ H² isolates an inner generator θ with M = θ H² (Beurling’s theorem).

*True by definition.* Rank \#5462. MSC 30H10 (Hardy spaces), 47A15, 47B37. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A closed subspace M ⊂ H²(𝔻) is shift-invariant if z M ⊂ M; a wandering vector θ ∈ M ⊖ zM is orthogonal to all its forward shifts z<sup>n</sup> θ (n ≥ 1).

**Problem.** Beurling’s theorem states that every nonzero closed shift-invariant subspace M of H²(𝔻) has the exact form M = θ H² for an inner function θ unique up to a unimodular constant.

**How the definition helps.** Orthogonality of θ to z<sup>n</sup> θ for all n ≥ 1 says all nonzero Fourier coefficients of \|θ\|² vanish, forcing \|θ\| = 1 a.e. (so θ is inner!), and then M = θ H² follows by checking orthogonal complements (our own). The hard work is ensuring M ⊖ zM is nonzero by factoring out any common zero at the origin.

**Wikipedia:** [Beurling–Lax theorem](https://en.wikipedia.org/wiki/Beurling%E2%80%93Lax_theorem). It says: “In mathematics, the Beurling–Lax theorem is a theorem due to Beurling (1948) and Lax (1959) which characterizes the shift-invariant subspaces of the Hardy space H²(𝔻, ℂ). It states that each such space is of the form θ H²(𝔻, ℂ), for some inner function θ.”

**Sources:**

- Nikolski, Operators, Functions, and Systems (2002)

### Defining H² by ℓ² Taylor modes gives the exact evaluation norm

**Remember:** Norming ∑ aₙzⁿ by √(∑\|aₙ\|²) lets Cauchy–Schwarz evaluate the point-evaluation norm as 1/√(1−\|z\|²) immediately.

*True by definition.* Rank \#5941. MSC 30H10 (Hardy spaces), 42A16. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** H² consists of the analytic functions f(z) = ∑ₙ≥₀ aₙzⁿ on the unit disk with square-summable coefficients, normed by √(∑ₙ≥₀ \|aₙ\|²) (our own). Equivalently, it consists of the boundary functions in L² of normalized circle measure whose negative Fourier coefficients vanish.

**Problem.** For \|z\| &lt; 1, the evaluation functional f ↦ f(z) on H² has norm 1/√(1 − \|z\|²).

**How the definition helps.** Evaluation at z pairs the coefficients with the sequence zⁿ, since f(z) = ∑ₙ≥₀ aₙzⁿ (our own). Cauchy–Schwarz bounds it by √(∑ₙ≥₀ \|z\|²ⁿ) = 1/√(1 − \|z\|²) on unit vectors (our own). Coefficients proportional to the conjugates of zⁿ attain equality (our own).

**Wikipedia:** [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “the associated holomorphic function f of Hᵖ is given by f(z)=∑ₙ₌₀∞ aₙ zⁿ, \|z\| &lt; 1.”

**Sources:** none listed.

### Carleson boundary-box bounds characterize Hardy-space measure embeddings

**Remember:** Requiring μ(𝔻 ∩ B<sub>r</sub>(p)) ≤ C r on boundary balls characterizes exact boundedness of the embedding H<sup>p</sup>(𝔻) → L<sup>p</sup>(𝔻, μ).

*True by definition.* Rank \#3813. MSC 30H05 (Spaces of bounded analytic functions of one complex variable), 30H10. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A positive Borel measure μ on the unit disk 𝔻 is a Carleson measure if there exists C &gt; 0 such that μ(𝔻 ∩ B<sub>r</sub>(p)) ≤ C r for every boundary point p ∈ ∂𝔻 and radius r &gt; 0.

**Problem.** Carleson’s embedding theorem states that for 0 &lt; p &lt; ∞, ∫\_𝔻 \|f\|<sup>p</sup> dμ ≤ C′ ‖f‖<sub>H<sup>p</sup></sub><sup>p</sup> holds for all f ∈ H<sup>p</sup> if and only if μ is a Carleson measure—the key engine behind Carleson’s corona and interpolation theorems.

**How the definition helps.** Testing the embedding on normalized Szegő/Cauchy kernels k<sub>a</sub>(z) = (1 − \|a\|²)<sup>1/p</sup>/(1 − āz)<sup>2/p</sup> immediately forces the Carleson box bound, while the converse bounds μ({\|f\| &gt; λ}) by the non-tangential maximal function (our own). The hard work is proving the Whitney covering estimate converting tent-box bounds into weak-L<sup>p</sup> control.

**Wikipedia:** [Carleson measure](https://en.wikipedia.org/wiki/Carleson_measure). It says: “The measure μ is said to be a Carleson measure if there exists a constant C &gt; 0 such that, for every point p ∈ ∂Ω and every radius r &gt; 0, μ(Ω ∩ 𝔹<sub>r</sub>(p)) ≤ C σ(∂Ω ∩ 𝔹<sub>r</sub>(p)).”

**Sources:**

- Garnett, Bounded Analytic Functions (rev. ed., 2007)

### Area integrability makes Bergman spaces complete Banach spaces

**Remember:** Area L<sup>p-integrability</sup> plus the mean-value property bounds sup<sub>K</sub> \|f\| ≤ C<sub>K</sub> ‖f‖<sub>L<sup>p</sup></sub>, making A<sup>p</sup>(D) closed in L<sup>p</sup>(D).

*True by definition.* Rank \#2827. MSC 30H20 (Bergman spaces and Fock spaces), 30C40, 46E20. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For 0 &lt; p &lt; ∞ and a planar domain D, the Bergman space A<sup>p</sup>(D) consists of all holomorphic functions f on D with finite area norm ‖f‖<sub>A<sup>p</sup></sub> = (∫<sub>D</sub> \|f(z)\|<sup>p</sup> dA(z))<sup>1/p</sup> &lt; ∞.

**Problem.** For every 1 ≤ p &lt; ∞, A<sup>p</sup>(D) is a closed Banach subspace of L<sup>p</sup>(D), because L<sup>p-convergence</sup> implies uniform convergence on compact subsets of D.

**How the definition helps.** Averaging subharmonic \|f\|<sup>p</sup> over a small disk B(z, r) ⊂ D bounds \|f(z)\|<sup>p</sup> ≤ (π r²)⁻¹ ‖f‖<sub>A<sup>p</sup></sub><sup>p</sup>, so any L<sup>p-Cauchy</sup> sequence of holomorphic maps is locally uniformly Cauchy and converges to a holomorphic function (our own). The hard work in Bergman theory is understanding zero sets and invariant subspaces, which are vastly wilder than in H<sup>p</sup>.

**Wikipedia:** [Bergman space](https://en.wikipedia.org/wiki/Bergman_space). It says: “The Bergman spaces are Banach spaces for 0 &lt; p &lt; ∞, which is a consequence of the following estimate that is valid on compact subsets K of D: sup<sub>z∈K</sub> \|f(z)\| ≤ C<sub>K</sub> ‖f‖<sub>L<sup>p</sup>(D)</sub>. Convergence of a sequence of holomorphic functions in L<sup>p</sup>(D) thus implies compact convergence, and so the limit function is also holomorphic.”

**Sources:**

- Hedenmalm, Korenblum &amp; Zhu, Theory of Bergman Spaces (2000)

### The disk algebra A(𝔻) anchors uniform algebras on the closed disk

**Remember:** Intersecting H<sup>∞</sup>(𝔻) with C(𝔻̄) gives the uniform algebra A(𝔻), whose spectrum is 𝔻̄ and Shilov boundary is S¹.

*True by definition.* Rank \#3443. MSC 30H50 (Algebras of analytic functions of one complex variable), 46J15. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The disk algebra A(𝔻) = H<sup>∞</sup>(𝔻) ∩ C(𝔻̄) consists of all continuous functions on the closed unit disk that are holomorphic on 𝔻, equipped with the supremum norm ‖f‖<sub>∞</sub> = max<sub>𝔻̄</sub> \|f\|.

**Problem.** A(𝔻) is a commutative Banach algebra whose maximal ideal space is 𝔻̄, whose Shilov boundary is S¹, and which is a maximal closed subalgebra of C(S¹) (Wermer’s maximality theorem).

**How the definition helps.** Because polynomials are dense in A(𝔻) (via dilations f(rz) and Taylor sums), every multiplicative linear functional is determined by its value λ = φ(z) ∈ 𝔻̄, identifying the spectrum with 𝔻̄ immediately (our own). The hard work in Wermer’s theorem is using the F. and M. Riesz theorem to show any strictly larger subalgebra of C(S¹) is all of C(S¹).

**Wikipedia:** [Disk algebra](https://en.wikipedia.org/wiki/Disk_algebra). It says: “In mathematics, specifically in functional and complex analysis, the disk algebra A(𝔻) is the set of holomorphic functions f : 𝔻 → ℂ that extend to a continuous function on the closure of 𝔻. Given the uniform norm ‖f‖ = max{\|f(z)\| : z ∈ 𝔻̄}, by construction, it becomes a uniform algebra and a commutative Banach algebra.”

**Sources:**

- Hoffman, Banach Spaces of Analytic Functions (1962)

### Vanishing negative Fourier modes make a circle measure absolutely continuous

**Remember:** Requiring μ̂(n) = 0 for all n &lt; 0 forces the Poisson integral of μ into H¹, ruling out any singular part of μ.

*Rules out counterexamples.* Rank \#6452. MSC 30H10 (Hardy spaces), 42A50, 43A17. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A complex Borel measure μ on the unit circle S¹ is an analytic measure if its negative Fourier–Stieltjes coefficients μ̂(n) = (1/(2π)) ∫<sub>0</sub><sup>2π</sup> e<sup>−inθ</sup> dμ(θ) vanish for all n &lt; 0.

**Problem.** The F. and M. Riesz theorem states that every analytic measure on S¹ is absolutely continuous with respect to Lebesgue measure dθ (and its density belongs to H¹).

**How the definition helps.** Vanishing negative modes make the Poisson integral of μ a holomorphic function f in H¹(𝔻), whose radial limits f\* ∈ L¹(S¹) already recover f—so μ = f\* dθ/(2π) with zero singular part (our own). The hard work is proving the H¹ boundary-value representation by factoring f = g h into two H² functions.

**Wikipedia:** [F. and M. Riesz theorem](https://en.wikipedia.org/wiki/F._and_M._Riesz_theorem). It says: “More precisely, it states that if the Fourier–Stieltjes coefficients of μ satisfy μ̂<sub>n</sub> = (1/(2π)) ∫<sub>0</sub><sup>2π</sup> e<sup>−inθ</sup> μ(dθ) = 0, for all n &lt; 0, then μ is absolutely continuous with respect to dθ.”

**Sources:**

- Rudin, Real and Complex Analysis (3rd ed., 1987)

### Gaussian weighting makes d/dz the exact adjoint of multiplication by z

**Remember:** Weighting entire functions by π⁻¹ e<sup>−\|z\|²</sup> dA makes {z<sup>n</sup>/√n!} orthonormal and turns d/dz into the adjoint of z·.

*True by definition.* Rank \#7949. MSC 30H20 (Bergman spaces and Fock spaces), 46E22, 32A37. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Segal–Bargmann (Fock) space ℱ²(ℂ) consists of all entire functions F with finite Gaussian-weighted norm ‖F‖² = (1/π) ∫\_ℂ \|F(z)\|² e<sup>−\|z\|²</sup> dA(z) &lt; ∞.

**Problem.** In ℱ²(ℂ), the monomials z<sup>n</sup>/√n! form an orthonormal basis, the reproducing kernel is e<sup>z w̄</sup>, and differentiation d/dz and multiplication by z are mutual Hilbert-space adjoints realizing the canonical commutation relation \[d/dz, z\] = I.

**How the definition helps.** Integrating by parts against e<sup>−\|z\|²</sup> pulls ∂/∂z̄ onto the Gaussian weight to produce −z̄, directly yielding ⟨z F, G⟩ = ⟨F, G′⟩ and normalizing ‖z<sup>n‖²</sup> = n! (our own). The hard work is proving that the Bargmann transform is a unitary isomorphism from L²(ℝ) onto ℱ²(ℂ).

**Wikipedia:** [Segal–Bargmann space](https://en.wikipedia.org/wiki/Segal%E2%80%93Bargmann_space). It says: “In mathematics, the Segal–Bargmann space (for Irving Segal and Valentine Bargmann), also known as the Bargmann space or Bargmann–Fock space, is the space of holomorphic functions F in n complex variables satisfying the square-integrability condition ‖F‖² := π<sup>−n</sup> ∫<sub>ℂⁿ</sub> \|F(z)\|² exp(−\|z\|²) dz &lt; ∞.”

**Sources:**

- Zhu, Analysis on Fock Spaces (2012)

### Fatou radial limits identify H<sup>∞</sup>(𝔻) isometrically inside L<sup>∞</sup>(S¹)

**Remember:** Taking a.e. radial limits f\*(e<sup>iθ</sup>) embeds H<sup>∞</sup>(𝔻) isometrically onto boundary functions with zero negative Fourier modes.

*Makes the theorem clean to state or prove.* Rank \#11132. MSC 30H05 (Spaces of bounded analytic functions of one complex variable), 30H10. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For f ∈ H<sup>p</sup>(𝔻) (1 ≤ p ≤ ∞), its Fatou boundary function is the radial limit f\*(e<sup>iθ</sup>) = lim<sub>r→1⁻</sub> f(r e<sup>iθ</sup>), defined almost everywhere on S¹.

**Problem.** Fatou’s theorem and Poisson recovery identify H<sup>p</sup>(𝔻) (1 ≤ p ≤ ∞) isometrically with the closed subspace of L<sup>p</sup>(S¹) whose negative Fourier coefficients vanish.

**How the definition helps.** Representing f as the Poisson integral of f\* turns interior sup- and L<sup>p-norms</sup> into boundary norms by Young’s convolution inequality, while Cauchy’s theorem kills all negative Fourier modes (our own). The hard work is proving almost-everywhere radial convergence via the Hardy–Littlewood maximal function.

**Wikipedia:** [Fatou's theorem](https://en.wikipedia.org/wiki/Fatou%27s_theorem). It says: “In mathematics, specifically in complex analysis, Fatou's theorem, named after Pierre Fatou, is a statement concerning holomorphic functions on the unit disk and their pointwise extension to the boundary of the disk.”

**Sources:**

- Garnett, Bounded Analytic Functions (rev. ed., 2007)

### Toeplitz compression on H² turns winding numbers into Fredholm indices

**Remember:** Compressing multiplication M<sub>g</sub> onto H² gives T<sub>g</sub> = P M<sub>g</sub>\|<sub>H²</sub>, whose Fredholm index equals minus the winding number of g.

*True by definition.* Rank \#2954. MSC 30H10 (Hardy spaces), 47B35, 45F15. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For g ∈ L<sup>∞</sup>(S¹), the Toeplitz operator T<sub>g</sub> on H²(S¹) is the compression T<sub>g</sub> f = P(g f), where P: L²(S¹) → H²(S¹) is the orthogonal Szegő projection.

**Problem.** Gohberg–Krein’s index theorem states that for continuous g on S¹, T<sub>g</sub> is Fredholm if and only if g never vanishes on S¹, in which case ind(T<sub>g</sub>) = dim ker T<sub>g</sub> − dim coker T<sub>g</sub> = −wind(g, 0).

**How the definition helps.** For g(z) = z<sup>k</sup>, T<sub>z<sup>k</sup></sub> is literally the k-fold unilateral shift of index −k; continuity lets any nonvanishing symbol deform homotopically to z<sup>k</sup> while staying Fredholm, locking the integer index to −wind(g, 0) (our own). The hard work is showing compactness of the semi-commutator T<sub>f</sub> T<sub>g</sub> − T<sub>fg</sub> for continuous symbols.

**Wikipedia:** [Toeplitz operator](https://en.wikipedia.org/wiki/Toeplitz_operator). It says: “In operator theory, a Toeplitz operator is the compression of a multiplication operator on the circle to the Hardy space. Theorem: If g is continuous, then T<sub>g</sub> − λ is Fredholm if and only if λ is not in the set g(S¹). If it is Fredholm, its index is minus the winding number of the curve traced out by g with respect to the origin.”

**Sources:**

- Douglas, Banach Algebra Techniques in Operator Theory (2nd ed., 1998)

### Finite image area makes the Dirichlet space conformally invariant

**Remember:** Defining 𝒟(f) = (1/π) ∬ \|f′\|² dA measures image area with multiplicity, making 𝒟(f) invariant under all conformal maps.

*True by definition.* Rank \#10000. MSC 30H20 (Bergman spaces and Fock spaces), 30C40. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Dirichlet space 𝒟(Ω) consists of holomorphic functions f on Ω ⊂ ℂ with finite Dirichlet integral 𝒟(f) = (1/π) ∬\_Ω \|f′(z)\|² dA(z) &lt; ∞, which on 𝔻 equals ∑<sub>n=1</sub><sup>∞</sup> n\|a<sub>n</sub>\|².

**Problem.** The Dirichlet seminorm 𝒟(f) is strictly invariant under biholomorphisms of Ω, embeds continuously into H²(𝔻) and VMOA, and turns 𝒟(𝔻) into a reproducing-kernel Hilbert space whose boundary exceptional sets are controlled by logarithmic capacity.

**How the definition helps.** Under any conformal change of variables w = φ(z), the Jacobian \|φ′(z)\|² cancels the chain-rule factor \|(f ∘ φ)′\|² = \|f′(φ)\|² \|φ′\|², making the area integral identically invariant (our own). The hard work is characterizing Carleson measures for 𝒟(𝔻) via logarithmic capacity (Stegenga’s theorem).

**Wikipedia:** [Dirichlet space](https://en.wikipedia.org/wiki/Dirichlet_space). It says: “In mathematics, the Dirichlet space on the domain Ω ⊆ ℂ, 𝒟(Ω), is the reproducing kernel Hilbert space of holomorphic functions, contained within the Hardy space H²(Ω), for which the Dirichlet integral, defined by 𝒟(f) := (1/π) ∬\_Ω \|f′(z)\|² dA is finite.”

**Sources:**

- El-Fallah, Kellay, Mashreghi &amp; Ransford, A Primer on the Dirichlet Space (2014)

### The Hilbert transform splits L<sup>p</sup>(S¹) into analytic and co-analytic Hardy parts

**Remember:** Shifting Fourier modes by −i sgn(n) defines the conjugate operator H, making the Riesz projection ½(I + iH) bounded on L<sup>p</sup>.

*Makes the theorem clean to state or prove.* Rank \#2368. MSC 30H10 (Hardy spaces), 42A50. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Hilbert transform (harmonic conjugation operator) H sends a real boundary function u on ℝ or S¹ to the boundary value of its harmonic conjugate, acting on Fourier frequencies by multiplying by −i sgn(ξ).

**Problem.** Marcel Riesz’s theorem states that H—and hence the analytic Riesz projection P\_+ from L<sup>p</sup> onto H<sup>p—is</sup> bounded on L<sup>p</sup> for every 1 &lt; p &lt; ∞ (failing at p = 1 and p = ∞).

**How the definition helps.** On Fourier modes, ½(I + iH) kills negative frequencies and keeps positive ones, so L<sup>p-boundedness</sup> of H immediately gives a direct-sum splitting L<sup>p</sup> = H<sup>p</sup> ⊕ H̄<sup>p</sup><sub>0</sub> (our own). The hard work is proving the L<sup>p</sup> bound via Cauchy’s theorem on (u + iHu)<sup>2k</sup> and Riesz–Thorin interpolation.

**Wikipedia:** [Hilbert transform](https://en.wikipedia.org/wiki/Hilbert_transform). It says: “The Hilbert transform has a particularly simple representation in the frequency domain: It imparts a phase shift of ±90° (π/2 radians) to every frequency component of a function, the sign of the shift depending on the sign of the frequency.”

**Sources:**

- Duren, Theory of H<sup>p</sup> Spaces (1970)

### The Shilov boundary locates the minimal maximum-modulus set of an algebra

**Remember:** Intersecting all closed sets where every Gelfand transform attains its maximum uniquely isolates the Shilov boundary.

*True by definition.* Rank \#4150. MSC 30H50 (Algebras of analytic functions of one complex variable), 46J10, 47L75. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a commutative Banach algebra 𝒜 with maximal ideal space Δ(𝒜), a closed subset F ⊂ Δ(𝒜) is a boundary if max<sub>F</sub> \|x̂\| = max<sub>Δ(𝒜)</sub> \|x̂\| for every x ∈ 𝒜; the Shilov boundary is the intersection S of all closed boundaries.

**Problem.** Shilov’s theorem proves that this intersection S is itself a closed boundary—the unique minimal closed set supporting the maximum modulus principle (e.g., S¹ for A(𝔻), and the distinguished torus (S¹)<sup>n</sup> for the polydisk algebra).

**How the definition helps.** Defining S as the intersection of all boundaries makes minimality automatic, and compactness of Δ(𝒜) plus local peak-point arguments show S itself still achieves every maximum (our own). The hard work is using Zorn’s lemma and Banach-algebra ideal theory to show finite intersections of boundaries remain boundaries.

**Wikipedia:** [Shilov boundary](https://en.wikipedia.org/wiki/Shilov_boundary). It says: “In functional analysis, the Shilov boundary is the smallest closed subset of the structure space of a commutative Banach algebra where an analog of the maximum modulus principle holds.”

**Sources:**

- Gamelin, Uniform Algebras (1969)

### Szegő’s theorem ties Toeplitz determinants to outer-function geometric means

**Remember:** Outer factorization evaluates inf<sub>p∈zH²</sub> ∫\|1 − p\|² w dθ = exp(∫ log w dθ), governing Toeplitz determinants.

*True by definition.* Rank \#8499. MSC 30H10 (Hardy spaces), 47B35. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a nonnegative integrable weight w on S¹, its n×n Toeplitz matrix T<sub>n</sub>(w) has entries ŵ(j − k) (0 ≤ j, k &lt; n), and its geometric mean is G(w) = exp((1/(2π)) ∫<sub>0</sub><sup>2π</sup> log w(e<sup>iθ</sup>) dθ).

**Problem.** Szegő’s first limit theorem states that det T<sub>n</sub>(w)<sup>1/n</sup> → G(w) as n → ∞, which is nonzero if and only if log w ∈ L¹(S¹) (the exact condition for an outer factor of modulus √w).

**How the definition helps.** The ratio det T<sub>n+1</sub>(w)/det T<sub>n</sub>(w) equals the L²(w)-distance squared from 1 to span{z, …, z<sup>n}</sup>, whose limit over all z H² is evaluated in one line by Jensen’s inequality and outer factorization of w = \|h\|² (our own). The hard work is refining the ratio into Szegő’s strong second-order constant.

**Wikipedia:** [Szegő limit theorems](https://en.wikipedia.org/wiki/Szeg%C5%91_limit_theorems). It says: “In mathematical analysis, the Szegő limit theorems describe the asymptotic behaviour of the determinants of large Toeplitz matrices. They were first proved by Gábor Szegő.”

**Sources:**

- Simon, Orthogonal Polynomials on the Unit Circle (2005)

### Möbius-invariant area weights build the analytic Besov scale B<sub>p</sub>

**Remember:** Integrating ((1 − \|z\|²)\|f′\|)<sup>p</sup> against the Möbius-invariant measure (1 − \|z\|²)<sup>−2</sup> dA creates a Möbius-invariant scale.

*True by definition.* Rank \#5603. MSC 30H25 (Besov spaces and Q<sub>p</sub>-spaces), 46E35. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For 1 &lt; p &lt; ∞, the analytic Besov space B<sub>p</sub>(𝔻) consists of holomorphic functions f on 𝔻 with finite seminorm (∫\_𝔻 ((1 − \|z\|²)\|f′(z)\|)<sup>p</sup> (1 − \|z\|²)<sup>−2</sup> dA(z))<sup>1/p</sup> &lt; ∞, matching the boundary Besov regularity B<sup>1/p</sup><sub>p,p</sub>(S¹).

**Problem.** Every B<sub>p</sub>(𝔻) (1 &lt; p ≤ ∞) is a Möbius-invariant Banach space interpolating continuously between the Dirichlet space B<sub>2</sub> = 𝒟 and the Bloch space B<sub>∞</sub> = ℬ, and duality pairs B<sub>p</sub> with B<sub>q</sub> under the Dirichlet pairing.

**How the definition helps.** Because both (1 − \|z\|²)\|f′(z)\| and the hyperbolic area element (1 − \|z\|²)<sup>−2</sup> dA are invariant under every disk automorphism, the B<sub>p</sub> seminorm is automatically Möbius-invariant (our own). The hard work is proving the boundary Besov difference-modulus equivalence and characterizing Hankel operators in Schatten classes S<sub>p</sub> via B<sub>p</sub>.

**Wikipedia:** [Besov space](https://en.wikipedia.org/wiki/Besov_space). It says: “In mathematics, the Besov space (named after Oleg Vladimirovich Besov) B<sup>s</sup><sub>p,q</sub>(ℝ) is a complete quasinormed space which is a Banach space when 1 ≤ p, q ≤ ∞. These spaces serve to generalize more elementary function spaces such as Sobolev spaces and are effective at measuring regularity properties of functions.”

**Sources:**

- Zhu, Operator Theory in Function Spaces (2nd ed., 2007)

### Harmonic majorants make Hardy membership pull back under disk covers

**Remember:** Defining H<sup>p</sup> by harmonic majorants of \|f\|<sup>p</sup> makes Hardy membership immediately invariant under holomorphic covers.

*True by definition. Confidence: medium.* Rank \#10393. MSC 30H10 (Hardy spaces). arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A holomorphic disk function f is in the Hardy space with exponent p &gt; 0 when \|f\|ᵖ has a harmonic majorant, a harmonic function above it. This is equivalent to the usual definition by bounded circular means of \|f\|ᵖ (our own).

**Problem.** Let π map the disk onto a plane domain as a holomorphic covering, meaning it has separate inverse branches over each small neighborhood. At fixed p &gt; 0, every holomorphic disk map into that domain belongs to the Hardy space exactly when π does.

**How the definition helps.** A harmonic majorant pulls back along holomorphic maps (our own). If harmonic u ≥ \|π\|ᵖ, each map f into the domain lifts as f = π∘g, and harmonic u∘g ≥ \|f\|ᵖ (our own). The lift exists because the disk is simply connected, and π itself gives the converse (our own).

**Paper or page:** [The Hardy number and the Bergman number of a planar domain are equal](https://arxiv.org/abs/2409.09150v2). It says: “Let D ⊂ ℂ be a hyperbolic domain with universal covering map f<sub>D</sub> : 𝔻 → D. Then, for all α &gt; −1, h(D) = h(f<sub>D</sub>)”

**Sources:**

- [Dimitrios Betsakos, Francisco J. Cruz-Zamorano, The Hardy number and the Bergman number of a planar domain are equal (2024)](https://arxiv.org/abs/2409.09150v2)

### Symmetric second differences make the Zygmund class conjugation-invariant

**Remember:** Replacing first differences by \|f(θ + h) − 2f(θ) + f(θ − h)\| ≤ C\|h\| gives a class preserved by harmonic conjugation.

*Rules out counterexamples.* Rank \#10961. MSC 30H40 (Zygmund spaces), 42A50. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A continuous function f on S¹ belongs to the Zygmund class Λ\_\* if its symmetric second differences satisfy \|f(e<sup>i(θ+h)</sup>) − 2f(e<sup>iθ</sup>) + f(e<sup>i(θ−h)</sup>)\| ≤ C\|h\| uniformly; for analytic f on 𝔻, this is equivalent to sup\_𝔻 (1 − \|z\|²)\|f″(z)\| &lt; ∞.

**Problem.** Zygmund’s theorem states that while Lipschitz continuity (α = 1) fails to be preserved by harmonic conjugation, the Zygmund class Λ\_\* is invariant under conjugation and consists precisely of primitives of Bloch functions.

**How the definition helps.** Symmetric second differences cancel linear odd singularities of the Hilbert kernel 1/t at 0, and differentiating once identifies the analytic Zygmund condition (1 − \|z\|²)\|f″\| ≤ C literally with f′ ∈ ℬ (our own). The hard work is proving the equivalence between boundary second differences and interior second-derivative growth.

**Wikipedia:** [Modulus of continuity](https://en.wikipedia.org/wiki/Modulus_of_continuity), [Hölder condition](https://en.wikipedia.org/wiki/H%C3%B6lder_condition). It says: “In mathematical analysis, a modulus of continuity is a function ω : \[0, ∞\] → \[0, ∞\] used to measure quantitatively the uniform continuity of functions. For instance, the modulus ω(t) := k t describes the k-Lipschitz functions, the moduli ω(t) := k t<sup>α</sup> describe the Hölder continuity.”

**Sources:**

- Zygmund, Trigonometric Series (3rd ed., 2002)

### Boundary modulus determines outer functions up to a phase

**Remember:** Defining outer functions as exp(H) with Re H = Poisson(log φ) fixes them uniquely from \|f\| on S¹ up to \|c\| = 1.

*Rules out counterexamples.* Rank \#11935. MSC 30H10 (Hardy spaces). arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** An outer function is exp(H), where H is holomorphic on the disk and Re H is the Poisson integral of log φ. Here φ is positive almost everywhere on the unit circle, with log φ integrable.

**Problem.** Two outer functions on the disk with equal boundary modulus almost everywhere differ by a constant of modulus one. The statement fails for zero-free bounded holomorphic functions in general.

**How the definition helps.** The Poisson integral of log φ has radial limit log φ almost everywhere, so φ is the boundary modulus of the outer function (our own). Equal boundary moduli therefore give the same Re H, so the exponents differ by an imaginary constant and the functions by a constant phase (our own). The zero-free bounded function exp(−(1+z)/(1−z)) is nonconstant but has boundary modulus 1 almost everywhere, like the constant 1 (our own).

**Wikipedia:** [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “some positive measurable function φ on the unit circle such that log(φ) is integrable on the circle”

**Sources:** none listed.

### Uniform pseudohyperbolic separation characterizes H∞ interpolation

**Remember:** Requiring ∏<sub>m≠n</sub> \|(zₙ−zₘ)/(1−z̄ₘzₙ)\| ≥ δ &gt; 0 characterizes H∞ interpolating sequences on 𝔻 (Carleson).

*Makes the theorem clean to state or prove.* Rank \#12528. MSC 30H05 (Spaces of bounded analytic functions of one complex variable). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A sequence (zₙ) in the unit disk is uniformly separated if some δ &gt; 0 satisfies ∏ₘ≠ₙ d(zₙ,zₘ) ≥ δ for every n. Here d(z,w) = \|(z−w)/(1−w̄z)\| is the pseudohyperbolic distance. So no point is crowded by the others, even when all their distances are multiplied together.

**Problem.** Call (zₙ) interpolating if every bounded sequence (wₙ) has a bounded holomorphic f on the disk with f(zₙ) = wₙ for all n. A sequence in the disk is interpolating exactly when it is uniformly separated.

**How the definition helps.** Carleson's interpolation theorem gives the equivalence, and uniform separation is the condition it names (our own). It excludes crowding pairs such as 1−2⁻ⁿ and 1−2⁻ⁿ+4⁻ⁿ for n ≥ 2 (our own). Assigning 0 and 1 on each pair contradicts Schwarz–Pick for any bounded interpolant, after rescaling it into the disk (our own).

**Paper or page:** [Random Interpolating Sequences in the Polydisc and the Unit Ball](https://arxiv.org/abs/2012.05381v4). It says: “A sequence Z in 𝔻 is uniformly separated if and only if it is weakly separated and the measure μ<sub>Z</sub> := ∑ₙ∈ℕ (1 − \|zₙ\|²) δ<sub>z</sub>ₙ is a Carleson measure for H²(𝔻).”

**Sources:**

- [Lennart Carleson, An Interpolation Problem for Bounded Analytic Functions](https://doi.org/10.2307/2372840)

### Uniform log⁺ integrability defines the Smirnov class and bans singular denominators

**Remember:** Upgrading bounded log⁺ means to uniform integrability removes singular inner denominators and restores boundary L<sup>p</sup> control.

*Rules out counterexamples.* Rank \#12951. MSC 30H15 (Nevanlinna spaces and Smirnov spaces), 30J15. arXiv math.CV. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A function f in the Nevanlinna class belongs to the Smirnov class N⁺(𝔻) if the family of functions {θ ↦ log⁺\|f(r e<sup>iθ</sup>)\| : 0 &lt; r &lt; 1} is uniformly integrable on S¹.

**Problem.** Smirnov’s theorem states that f ∈ N⁺ if and only if its canonical factorization has no singular inner factor in the denominator; consequently, any f ∈ N⁺ whose boundary values f\* lie in L<sup>p</sup>(S¹) automatically belongs to H<sup>p</sup>(𝔻).

**How the definition helps.** Singular inner reciprocals like exp((1 + z)/(1 − z)) blow up along a single radius while having \|f\*\| = 1 a.e., breaking uniform integrability; banning them ensures the least harmonic majorant of log⁺\|f\| is purely a Poisson integral (our own). The hard work is matching uniform integrability to absence of a singular part in the boundary measure.

**Wikipedia:** [Bounded type (mathematics)](https://en.wikipedia.org/wiki/Bounded_type_%28mathematics%29). It says: “A function is of bounded type in a region Ω if and only if f is analytic on Ω and log⁺\|f(z)\| has a harmonic majorant on Ω, where log⁺(x) = max\[0, log(x)\]. The Nevanlinna class includes all the Hardy classes.”

**Sources:**

- Duren, Theory of H<sup>p</sup> Spaces (1970)

### Vanishing weighted derivatives isolate the little Bloch space as polynomial closure

**Remember:** Requiring (1 − \|z\|²)\|f′(z)\| → 0 as \|z\| → 1 defines ℬ<sub>0</sub>, the exact Bloch-norm closure of all polynomials.

*True by definition.* Rank \#11686. MSC 30H30 (Bloch spaces). arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The little Bloch space ℬ<sub>0</sub> consists of all holomorphic functions f on 𝔻 such that lim<sub>\|z\|→1⁻</sub> (1 − \|z\|²)\|f′(z)\| = 0, equipped with the Bloch norm \|f(0)\| + sup\_𝔻 (1 − \|z\|²)\|f′(z)\|.

**Problem.** The little Bloch space ℬ<sub>0</sub> is a separable closed subspace of ℬ equal to the Bloch-norm closure of polynomials, and its bidual ℬ<sub>0</sub>\*\* is isometrically isomorphic to the full Bloch space ℬ.

**How the definition helps.** For f ∈ ℬ<sub>0</sub>, the dilations f<sub>r</sub>(z) = f(rz) satisfy ‖f<sub>r</sub> − f‖\_ℬ → 0 because the boundary tail vanishes uniformly, and each f<sub>r</sub> is approximated by its Taylor polynomials (our own). The hard work is identifying the dual of ℬ<sub>0</sub> with Bergman space A¹ to obtain ℬ<sub>0</sub>\*\* ≅ ℬ.

**Wikipedia:** [Bloch space](https://en.wikipedia.org/wiki/Bloch_space). It says: “In the mathematical field of complex analysis, the Bloch space, named after French mathematician André Bloch and denoted ℬ, is the space of holomorphic functions f defined on the open unit disc 𝔻 in the complex plane, such that the function (1 − \|z\|²)\|f′(z)\| is bounded.”

**Sources:**

- Zhu, Operator Theory in Function Spaces (2nd ed., 2007)

### Weighting derivatives by 1 − \|z\|² makes the Bloch seminorm Möbius-invariant

**Remember:** Measuring a disk map by sup (1−\|z\|²)\|f′(z)\| cancels disk-automorphism factors into a Möbius-invariant Banach space.

*True by definition.* Rank \#13116. MSC 30H30 (Bloch spaces), 30C55. arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Bloch space ℬ consists of holomorphic functions f on the open unit disk with finite Bloch seminorm ‖f‖<sub>ℬ,0</sub> = sup<sub>\|z\|&lt;1</sub> (1 − \|z\|²)\|f′(z)\|, normed by \|f(0)\| + ‖f‖<sub>ℬ,0</sub>.

**Problem.** The Bloch seminorm is invariant under every holomorphic automorphism φ of the unit disk, ℬ is a Banach space containing H∞ and log g′ for every univalent map g, and \|f(z)\| grows at most logarithmically in 1/(1 − \|z\|).

**How the definition helps.** Because any disk automorphism φ satisfies (1 − \|z\|²)\|φ′(z)\| = 1 − \|φ(z)\|², the chain rule cancels the distortion factor identically inside (1 − \|z\|²)\|(f ∘ φ)′(z)\| (our own). Integrating \|f′(z)\| ≤ C/(1 − \|z\|²) along a radius immediately gives the sharp logarithmic growth bound (our own).

**Wikipedia:** [Bloch space](https://en.wikipedia.org/wiki/Bloch_space). It says: “The Bloch space is the space of holomorphic functions f defined on the open unit disc D in the complex plane, such that the function (1 − \|z\|²)\|f′(z)\| is bounded. It is a type of Banach space, with the norm defined by ‖f‖ = \|f(0)\| + sup<sub>z ∈ D</sub> (1 − \|z\|²)\|f′(z)\|.”

**Sources:**

- J. M. Anderson, J. Clunie, and Ch. Pommerenke, On Bloch functions and normal functions, J. Reine Angew. Math. 270 (1974)

### Inner–outer factorization separates boundary modulus from zeros and singularities

**Remember:** Factoring f = θ · O into unimodular inner θ and zero-free outer O isolates boundary size in O and zeros/singularities in θ.

*True by definition.* Rank \#7101. MSC 30J05 (Inner functions of one complex variable), 30H10. arXiv math.CV. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a nonzero function f ∈ H<sup>p</sup>(𝔻), its outer factor is O<sub>f</sub>(z) = exp((1/(2π)) ∫<sub>0</sub><sup>2π</sup> ((e<sup>iθ</sup> + z)/(e<sup>iθ</sup> − z)) log\|f\*(e<sup>iθ</sup>)\| dθ) and its inner factor is the quotient θ = f/O<sub>f</sub>.

**Problem.** The Riesz–Smirnov inner–outer factorization theorem states that every nonzero f ∈ H<sup>p</sup>(𝔻) (0 &lt; p ≤ ∞) factors uniquely (up to a unit constant) as f = θ · O with θ inner and O ∈ H<sup>p</sup> outer sharing the exact same boundary modulus \|O\*\| = \|f\*\| a.e.

**How the definition helps.** Dividing f by O<sub>f</sub> cancels the boundary modulus to 1 a.e. while the Poisson harmonic majorant of log\|f\| guarantees \|θ\| ≤ 1 on 𝔻, making θ inner at once (our own). The hard work is proving log\|f\*\| ∈ L¹(S¹) via Jensen’s formula so O<sub>f</sub> is well-defined.

**Wikipedia:** [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “In complex analysis, the Hardy spaces (or Hardy classes) H<sup>p</sup> are spaces of holomorphic functions on the unit disk or upper half plane. They were introduced by Frigyes Riesz (Riesz 1923), who named them after G. H. Hardy.”

**Sources:**

- Garnett, Bounded Analytic Functions (rev. ed., 2007)

### Herglotz–Riesz turns positive real parts on the disk into positive measures

**Remember:** Integrating the Herglotz kernel (e<sup>iθ</sup> + z)/(e<sup>iθ</sup> − z) against positive circle measures builds all maps with Re f &gt; 0.

*True by definition.* Rank \#7859. MSC 30J05 (Inner functions of one complex variable), 31A05. arXiv math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Herglotz integral of a finite positive Borel measure μ on S¹ is f(z) = ∫<sub>S¹</sub> ((e<sup>iθ</sup> + z)/(e<sup>iθ</sup> − z)) dμ(θ) + i c (c ∈ ℝ), whose real part is the Poisson integral of μ.

**Problem.** The Herglotz–Riesz representation theorem states that a holomorphic function f on 𝔻 satisfies Re f(z) ≥ 0 everywhere if and only if it is the Herglotz integral of a unique finite positive measure μ on S¹ (plus an imaginary constant).

**How the definition helps.** The real part of (e<sup>iθ</sup> + z)/(e<sup>iθ</sup> − z) is literally the positive Poisson kernel P<sub>r</sub>(θ − φ), so positivity of μ gives Re f ≥ 0 at once; conversely, positive harmonic functions have constant L¹ circle integrals Re f(0), giving a weak-\* limit measure μ (our own). The hard work is weak-\* compactness of probability measures on S¹.

**Wikipedia:** [Positive harmonic function](https://en.wikipedia.org/wiki/Positive_harmonic_function). It says: “In mathematics, a positive harmonic function on the unit disc in the complex numbers is characterized as the Poisson integral of a finite positive measure on the circle. This result, the Herglotz-Riesz representation theorem, was proved independently by Gustav Herglotz and Frigyes Riesz in 1911. It can be used to give a related formula and characterization for any holomorphic function on the unit disc with positive real part.”

**Sources:**

- Rudin, Real and Complex Analysis (3rd ed., 1987)

### The Schur algorithm encodes holomorphic disk self-maps as continued parameters

**Remember:** Iterating f<sub>n+1</sub>(z) = (1/z)(f<sub>n</sub>(z) − γ<sub>n</sub>)/(1 − γ̄<sub>n</sub> f<sub>n</sub>(z)) encodes every Schur function as a sequence of disk parameters.

*True by definition.* Rank \#9339. MSC 30J05 (Inner functions of one complex variable), 30E05. arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Schur class 𝒮 consists of all holomorphic functions f: 𝔻 → 𝔻̄; given f<sub>0</sub> = f, the Schur algorithm records γ<sub>n</sub> = f<sub>n</sub>(0) ∈ 𝔻̄ and sets f<sub>n+1</sub>(z) = (1/z)(f<sub>n</sub>(z) − γ<sub>n</sub>)/(1 − γ̄<sub>n</sub> f<sub>n</sub>(z)) while \|γ<sub>n</sub>\| &lt; 1.

**Problem.** Schur’s theorem establishes a bijection between the Schur class 𝒮 and sequences of Schur parameters (γ<sub>n</sub>) in 𝔻 (terminating at \|γ<sub>d</sub>\| = 1 precisely for finite Blaschke products of degree d), solving Carathéodory–Fejér coefficient interpolation constructively.

**How the definition helps.** By Schwarz’s lemma, dividing out the Möbius shift sending γ<sub>n</sub> to 0 maps 𝒮 back into 𝒮 and strips one Taylor coefficient at each step, halting at a unimodular constant iff f is a finite Blaschke product (our own). The hard work is reconstructing f from an infinite sequence (γ<sub>n</sub>) via normal families.

**Wikipedia:** [Schur class](https://en.wikipedia.org/wiki/Schur_class), [Schur algorithm](https://en.wikipedia.org/wiki/Schur_algorithm). It says: “In complex analysis, the Schur class is the set of holomorphic functions f(z) defined on the open unit disk 𝔻 = {z ∈ ℂ : \|z\| &lt; 1} and satisfying \|f(z)\| ≤ 1.”

**Sources:**

- Simon, Orthogonal Polynomials on the Unit Circle (2005)

### Unit boundary modulus makes inner functions preserve Hardy norms

**Remember:** An inner function is bounded holomorphic with \|I\| = 1 a.e. on S¹, so multiplying by I is an isometry on every Hᵖ.

*True by definition.* Rank \#9880. MSC 30J05 (Inner functions of one complex variable), 30H10. arXiv math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An inner function is a bounded holomorphic disk function whose radial boundary values have modulus one almost everywhere. For 1 ≤ p &lt; ∞, the Hardy norm of f is the pth root of the supremum of its circular means of \|f\|ᵖ.

**Problem.** Multiplying by any inner function preserves every Hardy norm with 1 ≤ p &lt; ∞.

**How the definition helps.** An inner function I has \|If\| = \|f\| almost everywhere on the circle, and the Hardy norm equals the Lᵖ norm of the radial boundary values (our own). So multiplying by I leaves the norm unchanged (our own). The product is still holomorphic with bounded circular means, because I is bounded, so it lies in the space (our own).

**Wikipedia:** [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “exists for almost all θ and its modulus is equal to 1 a.e.”

**Sources:** none listed.

### Chaining holomorphic disks defines the Kobayashi hyperbolic metric

**Remember:** Taking the infimum of Poincaré lengths over chains of holomorphic disks into X makes nondegeneracy imply Picard’s theorem.

*True by definition.* Rank \#9591. MSC 30J05 (Inner functions of one complex variable), 32Q45. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Kobayashi pseudodistance k<sub>X</sub>(p, q) is the infimum of ∑ ρ(a<sub>i</sub>, b<sub>i</sub>) over all finite chains of holomorphic disks f<sub>i</sub>: 𝔻 → X linking p to q via f<sub>i</sub>(a<sub>i</sub>) and f<sub>i</sub>(b<sub>i</sub>); X is Kobayashi hyperbolic if k<sub>X</sub> is a true metric.

**Problem.** Every holomorphic map F: X → Y contracts k, and every holomorphic map ℂ → X into a Kobayashi hyperbolic space X is constant (generalizing Liouville and Picard’s little theorem, since ℂ \\ {0, 1} is hyperbolic).

**How the definition helps.** Postcomposing any chain of disks in X by F yields a chain of equal Poincaré length in Y, giving contraction at once; since k\_ℂ ≡ 0 (arbitrary scaling sends 𝔻 onto huge balls), any holomorphic map ℂ → X collapses to a point when k<sub>X</sub> separates points (our own). The hard work is Brody’s lemma characterizing hyperbolicity of compact manifolds by the absence of entire curves.

**Wikipedia:** [Kobayashi metric](https://en.wikipedia.org/wiki/Kobayashi_metric). It says: “Kobayashi hyperbolic manifolds are an important class of complex manifolds, defined by the property that the Kobayashi pseudometric is a metric. Kobayashi hyperbolicity of a complex manifold X implies that every holomorphic map from the complex line ℂ to X is constant.”

**Sources:**

- Kobayashi, Hyperbolic Complex Spaces (1998)

### Phase-normalizing Blaschke factors makes infinite products converge

**Remember:** Scaling each zero factor by \|a\|/a so bₐ(0) = \|a\| &gt; 0 forces ∏ bₐ to converge whenever ∑(1−\|a\|) &lt; ∞.

*Rules out counterexamples.* Rank \#10115. MSC 30J10 (Blaschke products). arXiv math.CV. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a nonzero point a of the unit disk, the normalized Blaschke factor is bₐ(z) = (\|a\|/a)(a − z)/(1 − āz). It vanishes only at a, and its phase is fixed by bₐ(0) = \|a\| &gt; 0.

**Problem.** For nonzero disk points a with ∑(1 − \|a\|) finite, the product of the factors bₐ converges uniformly on compact subsets. Its zeros are exactly these points, counted with repetition.

**How the definition helps.** The normalization gives \|1 − bₐ\| ≤ C(1 − \|a\|) on each smaller disk, with C depending only on the disk (our own). These bounds are summable when ∑(1 − \|a\|) is finite, so the infinite-product convergence theorem gives a holomorphic limit with no extra zeros (our own). Without the normalization, taking −bₐ for every factor makes the partial products alternate in sign at the center (our own).

**Wikipedia:** [Blaschke product](https://en.wikipedia.org/wiki/Blaschke_product). It says: “The Blaschke product B(z) defines a function analytic in the open unit disc and vanishing exactly at the points aₙ, with multiplicity counted.”

**Sources:** none listed.

### Proper holomorphic disk self-maps are precisely finite Blaschke products

**Remember:** Requiring \|f(z)\| → 1 as \|z\| → 1 forces finitely many zeros, so dividing by their Blaschke product leaves a unit constant.

*True by definition.* Rank \#8815. MSC 30J10 (Blaschke products), 30C10. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A holomorphic self-map f: 𝔻 → 𝔻 is proper if preimages of compact subsets of 𝔻 are compact—equivalently, \|f(z)\| → 1 whenever \|z\| → 1.

**Problem.** Fatou’s characterization states that a holomorphic map f: 𝔻 → 𝔻 is proper if and only if f is a finite Blaschke product e<sup>iθ</sup> ∏<sub>k=1</sub><sup>d</sup> (z − a<sub>k</sub>)/(1 − ā<sub>k</sub> z).

**How the definition helps.** Because \|f(z)\| → 1 near ∂𝔻, f has only finitely many zeros a<sub>1</sub>, …, a<sub>d</sub> in 𝔻; dividing f by the finite Blaschke product B with those zeros makes f/B and B/f both holomorphic with boundary modulus 1, so the maximum modulus principle forces f/B to be a constant of modulus 1 (our own). No hard work remains once the maximum principle is applied both ways.

**Wikipedia:** [Blaschke product](https://en.wikipedia.org/wiki/Blaschke_product). It says: “In complex analysis, a Blaschke product is a bounded analytic function in the open unit disc constructed to have zeros at a finite or infinite sequence of prescribed complex numbers a<sub>0</sub>, a<sub>1</sub>, … inside the unit disc, with the property that the magnitude of the function is constant along the boundary of the disc.”

**Sources:**

- Garcia, Mashreghi &amp; Ross, Finite Blaschke Products and Their Connections (2018)

### Maximizing disk-map distances defines the smallest Schwarz-contracted metric

**Remember:** Taking c<sub>X</sub>(p, q) = sup<sub>f: X → 𝔻</sub> ρ(f(p), f(q)) makes every holomorphic map automatically contract the Carathéodory distance.

*True by definition.* Rank \#10029. MSC 30J05 (Inner functions of one complex variable), 32F45. arXiv math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Carathéodory pseudodistance between points p, q of a complex domain X is c<sub>X</sub>(p, q) = sup{ρ(f(p), f(q)) : f: X → 𝔻 holomorphic}, where ρ is the Poincaré distance on 𝔻.

**Problem.** Every holomorphic map F: X → Y is distance-nonincreasing for the Carathéodory metric, c\_𝔻 = ρ by Schwarz–Pick, and c<sub>X</sub> is the smallest pseudodistance on X with this Schwarz-contraction property.

**How the definition helps.** Precomposing any test map f: Y → 𝔻 with F: X → Y produces a valid test map f ∘ F: X → 𝔻, so the supremum over X is at least that over Y in one line (our own). The hard work is deciding when c<sub>X</sub> is complete or nondegenerate (bounded holomorphic functions must separate points).

**Wikipedia:** [Carathéodory metric](https://en.wikipedia.org/wiki/Carath%C3%A9odory_metric). It says: “In mathematics, the Carathéodory metric is a metric defined on the open unit ball of a complex Banach space that has many similar properties to the Poincaré metric of hyperbolic geometry.”

**Sources:**

- Krantz, Complex Analysis: The Geometric Viewpoint (2nd ed., 2004)

### Singular circle measures build all zero-free inner functions

**Remember:** Exponentiating −Herglotz(μ) for a singular positive circle measure μ classifies every zero-free inner function.

*True by definition.* Rank \#11101. MSC 30J15 (Singular inner functions of one complex variable), 30J05. arXiv math.CV. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A singular inner function on the unit disk is S\_μ(z) = exp(−∫<sub>S¹</sub> ((eⁱᶿ + z)/(eⁱᶿ − z)) dμ(θ)), where μ is a finite positive Borel measure on S¹ singular with respect to Lebesgue measure.

**Problem.** Every inner function factors uniquely (up to a unit constant) as a Blaschke product times a singular inner function, completing the canonical factorization f = c · B · S\_μ · O of every nonzero Hardy-space function.

**How the definition helps.** If I is a zero-free inner function, then −log\|I\| is positive and harmonic on 𝔻, so the Herglotz–Riesz theorem represents it as the Poisson integral of a positive circle measure μ whose absolutely continuous part vanishes because \|I\| = 1 a.e. (our own). Separating zeros into B and singular boundary decay into S\_μ makes the remaining factor outer (our own).

**Wikipedia:** [Positive harmonic function](https://en.wikipedia.org/wiki/Positive_harmonic_function), [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “In mathematics, a positive harmonic function on the unit disc in the complex numbers is characterized as the Poisson integral of a finite positive measure on the circle. This result, the Herglotz-Riesz representation theorem, was proved independently by Gustav Herglotz and Frigyes Riesz in 1911.”

**Sources:**

- K. Hoffman, Banach Spaces of Analytic Functions (1962)

### Hyperbolic difference quotients lower finite Blaschke degree by one

**Remember:** Dividing M(f(w), f(z)) by M(w, z) strips one factor from a degree-d Blaschke product, enabling degree induction.

*True by definition.* Rank \#11284. MSC 30J10 (Blaschke products), 30C80. arXiv math.CV. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The hyperbolic difference quotient of a holomorphic disk map f at w is M(f(w), f(z))/M(w, z), extended to z = w by its limit. Here M(a,z) = (z − a)/(1 − āz) is the disk automorphism sending a to zero. A finite Blaschke product of degree d is a constant of modulus one times d factors M(a,z).

**Problem.** For d ≥ 1, the hyperbolic difference quotient of a degree-d finite Blaschke product is a finite Blaschke product of degree d − 1.

**How the definition helps.** Composing with M(f(w), ·) gives a Blaschke product of the same degree d (Abate), and it vanishes at w. So it contains the factor M(w,z), and dividing removes exactly that factor (our own). The ordinary difference f(z) − f(w) need not keep unit modulus on the circle (our own).

**Paper or page:** [Multipoint Julia theorems](https://arxiv.org/abs/2101.03559v1). It says: “then B ∘ γ and γ ∘ B are still Blaschke products of the same degree d.”

**Sources:** none listed.

### Hypercyclic vectors unify universal entire functions as dense operator orbits

**Remember:** Defining a hypercyclic vector by dense orbit {T<sup>n</sup> f} unifies Birkhoff’s shift and MacLane’s derivative universal functions.

*Makes the theorem clean to state or prove.* Rank \#10340. MSC 30K15 (Universal functions of one complex variable), 47A16. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** On a Fréchet space such as ℋ(ℂ) of entire functions, a continuous linear operator T is hypercyclic if some vector f ∈ ℋ(ℂ) has an orbit {T<sup>n</sup> f : n ≥ 0} dense in ℋ(ℂ) (uniformly on compact sets).

**Problem.** Both translation T<sub>a</sub> f(z) = f(z + a) (Birkhoff) and differentiation D f = f′ (MacLane) are hypercyclic on ℋ(ℂ), producing universal entire functions whose translates or derivatives approximate every entire function uniformly on compacts.

**How the definition helps.** Viewing universality as a dense orbit of a linear operator replaces ad-hoc inductive constructions with Birkhoff’s transitivity theorem and the Hypercyclicity Criterion (our own). The hard work is verifying topological transitivity via Runge approximation on disjoint compact disks.

**Wikipedia:** [Hypercyclic operator](https://en.wikipedia.org/wiki/Hypercyclic_operator). It says: “In mathematics, especially functional analysis, a hypercyclic operator on a topological vector space X is a continuous linear operator T : X → X such that there is a vector x ∈ X for which the sequence {T<sup>n</sup> x : n = 0, 1, 2, …} is dense in the whole space X.”

**Sources:**

- Grosse-Erdmann &amp; Peris Manguillot, Linear Chaos (2011)

### Translation shifts produce Birkhoff’s universal entire function on ℂ

**Remember:** Shifting a disk far past itself lets Runge’s theorem prescribe f(z + a<sub>n</sub>) freely, building Birkhoff’s universal entire map.

*True by definition.* Rank \#12492. MSC 30K15 (Universal functions of one complex variable), 30E10. arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a nonzero complex step a ≠ 0, the translation (shift) operator T<sub>a</sub> on ℋ(ℂ) sends an entire function f(z) to f(z + a).

**Problem.** Birkhoff’s universality theorem (1929) states that there exists an entire function f whose translates {f(z + n) : n ∈ ℕ} are dense in ℋ(ℂ) with respect to uniform convergence on compact sets.

**How the definition helps.** For large n, the shifted disk D<sub>R</sub> + n is disjoint from D<sub>R</sub>, so their union has connected complement and Runge’s theorem finds a single polynomial close to 0 on D<sub>R</sub> and close to any target polynomial on D<sub>R</sub> + n (our own). Summing a rapidly decaying series of such Runge polynomials produces Birkhoff’s function.

**Wikipedia:** [Shift operator](https://en.wikipedia.org/wiki/Shift_operator), [Hypercyclic operator](https://en.wikipedia.org/wiki/Hypercyclic_operator). It says: “In mathematics, and in particular functional analysis, the shift operator, also known as the translation operator, is an operator that takes a function x ↦ f(x) to its translation x ↦ f(x + a).”

**Sources:**

- Birkhoff, Démonstration d'un théorème élémentaire sur les fonctions entières (1929)

### Composition operators turn escaping disk automorphisms into universal maps

**Remember:** Defining C\_φ(f) = f ∘ φ makes Seidel–Walsh compositional universality exactly hypercyclicity of C\_φ on ℋ(𝔻).

*Makes the theorem clean to state or prove.* Rank \#4623. MSC 30K20 (Compositional universality), 47B33. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Given a holomorphic self-map φ: Ω → Ω, the composition operator C\_φ: ℋ(Ω) → ℋ(Ω) acts by C\_φ(f) = f ∘ φ; compositional universality asks for f ∈ ℋ(Ω) whose orbit {f ∘ φ<sup>∘n</sup>} is dense in ℋ(Ω).

**Problem.** The Seidel–Walsh and Bernal-González–Montes-Rodríguez theorem characterizes hypercyclicity of C\_φ on ℋ(Ω): an injective symbol φ yields compositional universality if and only if φ is run-away (every compact K eventually escapes K under φ<sup>∘n</sup>).

**How the definition helps.** Once φ<sup>∘n</sup>(K) becomes disjoint from K and both remain holomorphically convex, Runge’s theorem approximates independent targets on K and φ<sup>∘n</sup>(K) simultaneously, making C\_φ topologically transitive (our own). The hard work on multiply connected domains is controlling complementary holes along the orbit.

**Wikipedia:** [Composition operator](https://en.wikipedia.org/wiki/Composition_operator). It says: “In mathematics, the composition operator C\_φ with symbol φ is a linear operator defined by the rule C\_φ(f) = f ∘ φ. The domain of a composition operator can be taken more narrowly, as some Banach space, often consisting of holomorphic functions: for example, some Hardy space or Bergman space.”

**Sources:**

- Shapiro, Composition Operators and Classical Function Theory (1993)

### Baire category turns universal holomorphic functions into residual sets

**Remember:** Expressing universality as ⋂<sub>j,k</sub> ⋃<sub>n</sub> {‖T<sub>n</sub> f − p<sub>j</sub>‖ &lt; 1/k} proves existence and genericity at once via Baire category.

*Makes the theorem clean to state or prove.* Rank \#6081. MSC 30K15 (Universal functions of one complex variable), 54E52. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In a separable Fréchet space ℋ(Ω) of holomorphic functions with countable dense targets (p<sub>j</sub>), the universal elements for a family (T<sub>n</sub>) form the G\_δ set ⋂<sub>j,k≥1</sub> ⋃<sub>n≥1</sub> {f : d(T<sub>n</sub> f, p<sub>j</sub>) &lt; 1/k}.

**Problem.** The Universality Criterion (Birkhoff transitivity) shows that if each approximation union is dense, then universal holomorphic functions not only exist but form a dense G\_δ (comeagre) subset of ℋ(Ω).

**How the definition helps.** Writing universality as a countable intersection of open sets lets the Baire category theorem bypass explicit series construction entirely: checking density for one target p<sub>j</sub> at a time suffices (our own). The hard work is proving that each single-target approximation set is dense in ℋ(Ω).

**Wikipedia:** [Baire category theorem](https://en.wikipedia.org/wiki/Baire_category_theorem), [Universal function](https://en.wikipedia.org/wiki/Universal_function). It says: “The theorem has two forms, each of which gives sufficient conditions for a topological space to be a Baire space (a topological space such that the intersection of countably many dense open sets is still dense). In mathematics, a universal function is one that contains subregions that approximate every holomorphic function to arbitrary accuracy.”

**Sources:**

- Grosse-Erdmann, Universal Families and Hypercyclic Operators (1999)

### Schröder eigenfunctions forbid compositional universality at interior fixed points

**Remember:** An interior fixed point φ(a) = a makes δ<sub>a</sub> an eigenvector of C\_φ\*, locking f(φ<sup>∘n</sup>(a)) = f(a) and killing density.

*Rules out counterexamples.* Rank \#8498. MSC 30K20 (Compositional universality), 30D05. arXiv math.CV, math.DS. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a holomorphic self-map φ with a fixed point a, Schröder’s equation Ψ ∘ φ = s Ψ identifies eigenvectors of the composition operator C\_φ, while point evaluation δ<sub>a</sub>(f) = f(a) satisfies C\_φ\* δ<sub>a</sub> = δ<sub>a</sub>.

**Problem.** No composition operator C\_φ whose symbol φ has an interior fixed point can be hypercyclic or compositionally universal on ℋ(Ω) or H²(𝔻); any universal symbol must be fixed-point-free in Ω.

**How the definition helps.** Because the adjoint C\_φ\* fixes the nonzero continuous functional δ<sub>a</sub>, every iterate satisfies (C\_φ<sup>n</sup> f)(a) = f(a), trapping the entire orbit inside a single closed hyperplane and making density impossible (our own). More generally, any eigenvalue of the adjoint T\* obstructs hypercyclicity of T.

**Wikipedia:** [Schröder's equation](https://en.wikipedia.org/wiki/Schr%C3%B6der%27s_equation). It says: “Schröder's equation is an eigenvalue equation for the composition operator C<sub>h</sub> that sends a function f to f(h(·)). If a is a fixed point of h, meaning h(a) = a, then either Ψ(a) = 0 (or ∞) or s = 1.”

**Sources:**

- Shapiro, Composition Operators and Classical Function Theory (1993)

### Topological mixing guarantees universal orbits along every subsequence

**Remember:** Requiring T<sup>n</sup>(U) ∩ V ≠ ∅ for all large n (not just one n) makes every subsequence {T<sup>n<sub>k</sub></sup>} stay universal.

*True by definition.* Rank \#11408. MSC 30K15 (Universal functions of one complex variable), 47A16. arXiv math.CV, math.DS. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A continuous operator T on ℋ(Ω) is topologically mixing if for every pair of nonempty open sets U, V ⊂ ℋ(Ω), there exists N such that T<sup>n</sup>(U) ∩ V ≠ ∅ for all n ≥ N.

**Problem.** Every topologically mixing operator on a separable Fréchet space of holomorphic functions is hereditarily hypercyclic: every increasing subsequence (T<sup>n<sub>k</sub></sup>) shares a dense G\_δ set of universal holomorphic functions.

**How the definition helps.** Strengthening existence of one hitting time n to all sufficiently large n ≥ N forces any subsequence (n<sub>k</sub>) to hit V eventually, so Birkhoff transitivity applies to every subsequence simultaneously (our own). The hard work is proving that dense subspaces of vectors converging to 0 under T<sup>n</sup> and a right inverse S<sup>n</sup> imply mixing.

**Wikipedia:** [Mixing (mathematics)](https://en.wikipedia.org/wiki/Mixing_%28mathematics%29). It says: “Several different definitions for mixing exist, including strong mixing, weak mixing and topological mixing, with the last not requiring a measure to be defined.”

**Sources:**

- Grosse-Erdmann &amp; Peris Manguillot, Linear Chaos (2011)

### Abel conjugation reduces parabolic compositional universality to shifts

**Remember:** Solving α(φ(z)) = α(z) + 1 conjugates any parabolic disk automorphism to z ↦ z + 1, turning C\_φ into Birkhoff’s shift.

*True by definition.* Rank \#10672. MSC 30K20 (Compositional universality), 30D05. arXiv math.CV, math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a fixed-point-free parabolic automorphism φ of 𝔻, an Abel coordinate is a biholomorphism α from 𝔻 onto the right half-plane (or ℂ-strip) satisfying Abel’s equation α(φ(z)) = α(z) + 1.

**Problem.** Because Abel conjugation intertwines C\_φ with the translation operator T<sub>1</sub> on half-plane holomorphic functions, every parabolic (and hyperbolic) disk automorphism induces a hypercyclic composition operator on ℋ(𝔻) and H²(𝔻).

**How the definition helps.** Intertwining C\_φ with translation T<sub>1</sub> turns iterated composition f ∘ φ<sup>∘n</sup> directly into horizontal shifts g(w + n), immediately transferring Birkhoff’s escaping-compact Runge argument to disk automorphisms (our own). The hard work in Hardy space H² is checking that weighted norm bounds survive under the conformal conjugation.

**Wikipedia:** [Abel equation](https://en.wikipedia.org/wiki/Abel_equation). It says: “The Abel equation, named after Niels Henrik Abel, is a type of functional equation of the form f(h(x)) = h(x + 1) or α(f(x)) = α(x) + 1. The forms are equivalent when α is invertible. h or α control the iteration of f.”

**Sources:**

- Shapiro, Composition Operators and Classical Function Theory (1993)

### Closed invariant subspaces obstruct universal holomorphic orbits

**Remember:** Proper closed invariant subspaces trap orbits, making hypercyclicity impossible in finite dimensions.

*True by definition.* Rank \#3958. MSC 30K15 (Universal functions of one complex variable), 47A15. arXiv math.CV, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a bounded operator T on a Banach or Fréchet space X, a nonzero vector x is cyclic if span{T<sup>n</sup> x} is dense, and hypercyclic if the unspanned orbit {T<sup>n</sup> x} itself is dense; T has no nontrivial closed invariant subset iff every nonzero vector is hypercyclic.

**Problem.** Comparing universal orbits against invariant subspaces shows no finite-dimensional operator is hypercyclic, while Read’s infinite-dimensional counterexample constructs a Banach-space operator where every nonzero vector is hypercyclic.

**How the definition helps.** If T leaves a proper closed subspace M invariant, any orbit starting in M is trapped forever inside M and can never be universal; in finite dimensions, every operator has an eigenvector or invariant plane, ruling out hypercyclicity at once (our own). The hard work is constructing operators whose every nonzero orbit escapes all proper closed subsets.

**Wikipedia:** [Invariant subspace problem](https://en.wikipedia.org/wiki/Invariant_subspace_problem), [Hypercyclic operator](https://en.wikipedia.org/wiki/Hypercyclic_operator). It says: “In the field of mathematics known as functional analysis, the invariant subspace problem is a problem asking whether every bounded operator on a complex Banach space sends some non-trivial closed subspace to itself. There is no hypercyclic operator in finite-dimensional spaces.”

**Sources:**

- Bayart &amp; Matheron, Dynamics of Linear Operators (2009)

### Universal Taylor series pack every continuous target into one partial-sum orbit

**Remember:** Asking partial sums of one power series to be dense in target maps lets Baire category build universal series.

*Makes the theorem clean to state or prove.* Rank \#13087. MSC 30K05 (Universal Taylor series in one complex variable), 30B10. arXiv math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A universal Taylor series is a power series ∑<sub>n=1</sub><sup>∞</sup> aₙzⁿ whose sequence of partial sums S<sub>N</sub>(z) = ∑<sub>n=1</sub><sup>N</sup> aₙzⁿ is uniformly dense in a target space of functions—classically all continuous functions on \[−1, 1\] vanishing at 0, or in the complex plane all holomorphic functions on every compact set K with connected complement outside the disk of convergence.

**Problem.** Fekete’s and Nestoridis’s theorems show that universal Taylor series exist—and in fact form a dense G\_δ (residual) set in the space of holomorphic functions on the unit disk.

**How the definition helps.** Phrasing universality as density of a countable family of partial sums turns existence into a Baire category intersection of open dense sets, each verified on a single polynomial target by Runge’s approximation theorem (our own). The analytic work moves into Runge’s theorem for compact sets with connected complement (our own).

**Wikipedia:** [Universal Taylor series](https://en.wikipedia.org/wiki/Universal_Taylor_series). It says: “A universal Taylor series is a formal power series ∑<sub>n=1</sub><sup>∞</sup> a<sub>n</sub> x<sup>n</sup>, such that for every continuous function h on \[−1, 1\], if h(0) = 0, then there exists an increasing sequence (λ<sub>n</sub>) of positive integers such that lim<sub>n→∞</sub> ‖∑<sub>k=1</sub><sup>λ<sub>n</sub></sup> a<sub>k</sub> x<sup>k</sup> − h(x)‖ = 0.”

**Sources:**

- V. Nestoridis, Universal Taylor series, Ann. Inst. Fourier 46 (1996) 1293–1306

### Poincaré inequalities on balls anchor first-order calculus on metric spaces

**Remember:** Bounding ball oscillation ⨍<sub>B</sub> \|u − u<sub>B</sub>\| by r (⨍<sub>λB</sub> g<sup>p</sup>)<sup>1/p</sup> powers Sobolev and Rademacher calculus on metric spaces.

*Makes the theorem clean to state or prove.* Rank \#3306. MSC 30L15 (Inequalities in metric spaces), 46E35. arXiv math.MG, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A doubling metric measure space (X, d, μ) supports a (1, p)-Poincaré inequality (is a PI space) if every measurable u and upper gradient g satisfy ⨍<sub>B</sub> \|u − u<sub>B</sub>\| dμ ≤ C r (⨍<sub>λB</sub> g<sup>p</sup> dμ)<sup>1/p</sup> on every ball B of radius r.

**Problem.** In every PI space, Sobolev–Poincaré embeddings hold, quasiconformal maps are automatically quasisymmetric (Heinonen–Koskela), and Cheeger’s theorem equips X with finite-dimensional differentiable charts where Lipschitz maps are differentiable a.e.

**How the definition helps.** Pairing an upper gradient g (\|u(γ(b)) − u(γ(a))\| ≤ ∫\_γ g ds) with the ball Poincaré inequality guarantees abundant curve families connecting points across scales without needing linear structure (our own). The hard work is building Cheeger’s measurable cotangent bundle purely from doubling and the Poincaré inequality.

**Wikipedia:** [Poincaré inequality](https://en.wikipedia.org/wiki/Poincar%C3%A9_inequality). It says: “When Ω is a ball, the above inequality is called a (p, p)-Poincaré inequality; for more general domains Ω, the above is more familiarly known as a Sobolev inequality. The inequality allows one to obtain bounds on a function using bounds on its derivatives and the geometry of its domain of definition.”

**Sources:**

- Heinonen, Koskela, Shanmugalingam &amp; Tyson, Sobolev Spaces on Metric Measure Spaces (2015)

### Distance differences embed every metric space isometrically into ℓ<sup>∞</sup>

**Remember:** Mapping x ↦ (y ↦ d(x, y) − d(x<sub>0</sub>, y)) embeds any metric space isometrically into the Banach space ℓ<sup>∞</sup>(X).

*True by definition.* Rank \#5288. MSC 30L05 (Geometric embeddings of metric spaces), 54E35, 51K05. arXiv math.MG, math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given a metric space (X, d) and basepoint x<sub>0</sub> ∈ X, the Kuratowski map Φ: X → C<sub>b</sub>(X) ⊂ ℓ<sup>∞</sup>(X) sends x to the bounded 1-Lipschitz function Φ(x)(y) = d(x, y) − d(x<sub>0</sub>, y).

**Problem.** The Kuratowski embedding theorem states that Φ is an isometric embedding of every metric space into a Banach space (and into a closed subset of a convex set, giving metric completions and injective hulls).

**How the definition helps.** By the reverse triangle inequality, \|Φ(x)(y) − Φ(x′)(y)\| = \|d(x, y) − d(x′, y)\| ≤ d(x, x′) for every y, with exact equality achieved at y = x′, making the isometry a two-line check (our own). Subtracting d(x<sub>0</sub>, y) simply keeps Φ(x) bounded when X has infinite diameter.

**Wikipedia:** [Kuratowski embedding](https://en.wikipedia.org/wiki/Kuratowski_embedding). It says: “If (X, d) is a metric space, x<sub>0</sub> is a point in X, and C<sub>b</sub>(X) denotes the Banach space of all bounded continuous real-valued functions on X with the supremum norm, then the map Φ : X → C<sub>b</sub>(X) defined by Φ(x)(y) = d(x, y) − d(x<sub>0</sub>, y) for all x, y ∈ X is an isometry.”

**Sources:**

- Heinonen, Lectures on Analysis on Metric Spaces (2001)

### Hilbert geometry extends Lipschitz maps with zero constant loss

**Remember:** Intersecting target balls B(f(x<sub>i</sub>), L‖x − x<sub>i</sub>‖) extends any Hilbert-space L-Lipschitz map with the exact same constant L.

*Makes the theorem clean to state or prove.* Rank \#5367. MSC 30L05 (Geometric embeddings of metric spaces), 46B20. arXiv math.MG, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A map f: U → H<sub>2</sub> from a subset U of a Hilbert space H<sub>1</sub> to a Hilbert space H<sub>2</sub> is L-Lipschitz if ‖f(x) − f(y)‖ ≤ L ‖x − y‖ for all x, y ∈ U.

**Problem.** Kirszbraun’s theorem states that every L-Lipschitz map from a subset of a Hilbert space into a Hilbert space extends to an L-Lipschitz map on the entire space without enlarging L (a property that fails in general Banach spaces).

**How the definition helps.** Adding one new point x reduces to showing the closed balls B̄(f(x<sub>i</sub>), L‖x − x<sub>i</sub>‖) have nonempty intersection, which follows from the parallelogram law and Helly-type convex separation in Hilbert space, then Zorn’s lemma finishes the extension (our own). The hard work is proving the finite-intersection property using inner-product inequalities.

**Wikipedia:** [Kirszbraun theorem](https://en.wikipedia.org/wiki/Kirszbraun_theorem). It says: “In mathematics, specifically real analysis and functional analysis, the Kirszbraun theorem states that if U is a subset of some Hilbert space H<sub>1</sub>, and H<sub>2</sub> is another Hilbert space, and f : U → H<sub>2</sub> is a Lipschitz-continuous map, then there is a Lipschitz-continuous map F : H<sub>1</sub> → H<sub>2</sub> that extends f and has the same Lipschitz constant as f.”

**Sources:**

- Federer, Geometric Measure Theory (1969)

### The metric derivative gives every Lipschitz curve an a.e. speed in any metric space

**Remember:** Defining \|γ′\|(t) = lim<sub>s→t</sub> d(γ(s), γ(t))/\|s − t\| measures curve speed without vectors and recovers arc length as ∫ \|γ′\| dt.

*True by definition.* Rank \#6002. MSC 30L15 (Inequalities in metric spaces), 28A75. arXiv math.MG, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a curve γ: \[a, b\] → (X, d) in an arbitrary metric space, its metric derivative at t is \|γ′\|(t) = lim<sub>s→t</sub> d(γ(s), γ(t))/\|s − t\| whenever this limit exists.

**Problem.** Kirchheim’s metric Rademacher theorem proves that for every Lipschitz (or absolutely continuous) curve γ in any metric space, \|γ′\|(t) exists almost everywhere and the arc length of γ equals ∫<sub>a</sub><sup>b</sup> \|γ′\|(t) dt.

**How the definition helps.** Using Kuratowski’s isometric embedding into ℓ<sup>∞</sup> (or countable dense distance functions d(γ(t), x<sub>k</sub>)) reduces metric speed to Lebesgue differentiation of countably many real Lipschitz functions (our own). The hard work is verifying that the supremum over countably many distance derivatives equals the true two-sided limit a.e.

**Wikipedia:** [Metric derivative](https://en.wikipedia.org/wiki/Metric_derivative). It says: “In mathematics, the metric derivative is a notion of derivative appropriate to parametrized paths in metric spaces. It generalizes the notion of 'speed' or 'absolute velocity' to spaces which have a notion of distance (i.e. metric spaces) but not direction (such as vector spaces).”

**Sources:**

- Ambrosio &amp; Tilli, Topics on Analysis in Metric Spaces (2004)

### Assouad dimension quantifies uniform covering across all metric scales

**Remember:** Bounding r-covers of every R-ball by C(R/r)<sup>s</sup> simultaneously across all scales r &lt; R pinpoints bi-Lipschitz embeddability.

*True by definition.* Rank \#7940. MSC 30L05 (Geometric embeddings of metric spaces), 28A80, 31E05. arXiv math.MG, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Assouad dimension dim<sub>A</sub>(X) of a metric space X is the infimum of exponents s ≥ 0 such that every ball of radius R can be covered by at most C (R/r)<sup>s</sup> balls of radius r for all 0 &lt; r &lt; R.

**Problem.** A metric space is doubling if and only if its Assouad dimension is finite, and dim<sub>A</sub>(X) is the exact sharp invariant governing quasisymmetric and snowflaked bi-Lipschitz embeddings into ℝ<sup>d</sup>.

**How the definition helps.** Requiring the power law (R/r)<sup>s</sup> uniformly at every center x and every pair of scales r &lt; R prevents local dimension blow-ups that Hausdorff dimension misses, making finiteness equivalent to a single halving constant M (our own). The hard work is tracking how Assouad dimension transforms under quasisymmetric maps.

**Wikipedia:** [Assouad dimension](https://en.wikipedia.org/wiki/Assouad_dimension), [Doubling space](https://en.wikipedia.org/wiki/Doubling_space). It says: “In mathematics — specifically, in fractal geometry — the Assouad dimension is a definition of fractal dimension for subsets of a metric space. As well as being used to study fractals, the Assouad dimension has also been used to study quasiconformal mappings and embeddability problems.”

**Sources:**

- Heinonen, Lectures on Analysis on Metric Spaces (2001)

### The doubling constant controls bi-Lipschitz embeddings of snowflaked metrics

**Remember:** Requiring every ball to be covered by ≤ M half-radius balls makes every snowflaked power d<sup>ε</sup> embed in ℝᵈ (Assouad).

*Makes the theorem clean to state or prove.* Rank \#11774. MSC 30L05 (Geometric embeddings of metric spaces), 54E35. arXiv math.MG, math.CV. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A metric space (X, d) is doubling with constant M if every ball B(x, r) can be covered by at most M balls of radius r/2.

**Problem.** Assouad’s embedding theorem states that a metric space (X, d) is doubling if and only if for every 0 &lt; ε &lt; 1, the snowflaked metric space (X, d<sup>ε</sup>) admits a bi-Lipschitz embedding into some Euclidean space ℝᵈ.

**How the definition helps.** The uniform covering bound M bounds the chromatic number of every r-separated net, letting multiscale bump coordinates separate points at every scale simultaneously once snowflaking d<sup>ε</sup> creates geometric room between scales (our own). Without snowflaking (ε = 1), doubling spaces like the Heisenberg group can fail to embed bi-Lipschitzly in any ℝᵈ (our own).

**Wikipedia:** [Doubling space](https://en.wikipedia.org/wiki/Doubling_space). It says: “In mathematics, a metric space X with metric d is said to be doubling if there is some doubling constant M &gt; 0 such that for any x ∈ X and r &gt; 0, it is possible to cover the ball B(x, r) with the union of at most M balls of radius r/2. Assouad's Theorem states that, for an M-doubling metric space X, if we give it the metric d(x, y)<sup>ε</sup> for some 0 &lt; ε &lt; 1, then there is an L-bi-Lipschitz map f: X → ℝ<sup>d</sup>.”

**Sources:**

- P. Assouad, Plongements lipschitziens dans ℝⁿ, Bull. Soc. Math. France 111 (1983) 429–448

### Three-point quasisymmetry closes under inverses and composition

**Remember:** Bounding d(f(x),f(y))/d(f(x),f(z)) ≤ η(d(x,y)/d(x,z)) makes inverses and compositions stay quasisymmetric directly.

*True by definition.* Rank \#12121. MSC 30L10 (Quasiconformal mappings in metric spaces), 30C65. arXiv math.MG, math.CV. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Let η be an increasing homeomorphism of \[0, ∞) onto itself. A homeomorphism f between metric spaces is η-quasisymmetric if d(f(x), f(y))/d(f(x), f(z)) ≤ η(d(x, y)/d(x, z)) for all distinct points x, y, z. This condition on all triples replaces the metric definition of a quasiconformal map, which only bounds how far the images of very small spheres are from round.

**Problem.** The inverse of an η-quasisymmetric homeomorphism is η′-quasisymmetric, with η′(t) = 1/η⁻¹(1/t). An η<sub>1</sub>-quasisymmetric map followed by an η<sub>2</sub>-quasisymmetric map is (η<sub>2</sub> ∘ η<sub>1</sub>)-quasisymmetric.

**How the definition helps.** Apply the inequality to the triple (x, z, y) and solve for d(x, y)/d(x, z); this gives the bound for the inverse in one line, and the composition rule is just as direct (our own). The definition of quasiconformal maps by very small spheres gives neither fact directly (our own). The work went into the theorem that a K-quasiconformal map between Euclidean domains is η-quasisymmetric on each ball B(x, r) for which B(x, 2r) lies in the domain, with η depending only on K and the dimension (our own).

**Wikipedia:** [Quasisymmetric map](https://en.wikipedia.org/wiki/Quasisymmetric_map). It says: “If f: X→Y is an invertible η-quasisymmetric map as above, then its inverse map is η′-quasisymmetric, where η′(t) = 1/η⁻¹(1/t).”

**Sources:**

- [P. Tukia, J. Väisälä, Quasisymmetric embeddings of metric spaces, Annales Academiae Scientiarum Fennicae Series A I Mathematica 5 (1980), 97–114](https://doi.org/10.5186/aasfm.1980.0531)

### Brownian Loewner driving generates conformally invariant scaling limits

**Remember:** Driving Loewner’s differential equation by √κ B<sub>t</sub> turns conformal invariance plus Markov domain growth into one parameter κ.

*Makes the theorem clean to state or prove.* Rank \#3431. MSC 30C55 (General theory of univalent and multivalent functions of one complex variable), 60J67. arXiv math.CV, math.PR. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Chordal Schramm–Loewner evolution SLE\_κ solves ∂<sub>t</sub> g<sub>t</sub>(z) = 2/(g<sub>t</sub>(z) − √κ B<sub>t</sub>) on the upper half-plane, where B<sub>t</sub> is standard Brownian motion and g<sub>t</sub> maps the complement of the growing random hull onto ℍ.

**Problem.** Schramm’s theorem shows that the one-parameter family SLE\_κ (κ &gt; 0) comprises the only random non-self-crossing curves obeying conformal invariance and the domain Markov property, capturing scaling limits of percolation (κ = 6), loop-erased random walk (κ = 2), and Ising interfaces (κ = 3).

**How the definition helps.** Because stationary independent increments of the real driving function U<sub>t</sub> are the exact Loewner translation of the domain Markov property, continuity forces U<sub>t</sub> = √κ B<sub>t</sub> (our own). The hard work is proving that the growing hulls are generated by continuous curves and matching lattice observables to SLE martingales.

**Wikipedia:** [Schramm–Loewner evolution](https://en.wikipedia.org/wiki/Schramm%E2%80%93Loewner_evolution). It says: “In probability theory, the Schramm–Loewner evolution with parameter κ, also known as stochastic Loewner evolution (SLE\_κ), is a family of random planar curves that have been proven to be the scaling limit of a variety of two-dimensional lattice models in statistical mechanics.”

**Sources:**

- Lawler, Conformally Invariant Processes in the Plane (2005)

### Extending a Beltrami coefficient by zero welds discs along a quasisymmetry

**Remember:** Extending a disk map’s Beltrami coefficient μ by 0 outside 𝔻 solves conformal welding in one Beltrami solve.

*True by definition.* Rank \#10354. MSC 30C62 (Quasiconformal mappings in the complex plane), 30F60. arXiv math.CV. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A Beltrami coefficient is a measurable function μ on the plane with sup \|μ\| &lt; 1; it need not be continuous. A solution of the Beltrami equation f<sub>z</sub>̄ = μf<sub>z</sub>, where f<sub>z</sub> = (f<sub>x</sub> − i f<sub>y</sub>)/2 and f<sub>z</sub>̄ = (f<sub>x</sub> + i f<sub>y</sub>)/2, is a homeomorphism of the plane with locally square-integrable weak derivatives that satisfies the equation almost everywhere. A conformal welding of a circle homeomorphism φ is a pair of conformal maps, f<sub>1</sub> on \|z\| &lt; 1 and f<sub>2</sub> on \|z\| &gt; 1, onto the two sides of a Jordan curve, with φ = f<sub>1</sub>⁻¹ ∘ f<sub>2</sub> on the circle.

**Problem.** Every quasisymmetric homeomorphism φ of the unit circle has a conformal welding. Quasisymmetric means that φ distorts the ratio of the lengths of adjacent arcs of equal length by a bounded factor.

**How the definition helps.** Extend φ to a homeomorphism F of the disc whose Beltrami coefficient F<sub>z</sub>̄/F<sub>z</sub> is bounded away from 1 in absolute value, let μ be that coefficient inside the disc and 0 outside, and let G solve the Beltrami equation for μ. Then f<sub>2</sub> = G is conformal outside the disc and f<sub>1</sub> = G ∘ F⁻¹ is conformal inside, because G and F have the same coefficient there, and f<sub>1</sub>⁻¹ ∘ f<sub>2</sub> = F = φ on the circle by construction. The work went into the measurable Riemann mapping theorem, which allows μ to jump across the circle, and into the theorem of Beurling and Ahlfors that the extension F exists (our own).

**Wikipedia:** [Conformal welding](https://en.wikipedia.org/wiki/Conformal_welding), [Beltrami equation](https://en.wikipedia.org/wiki/Beltrami_equation). It says: “Now extend μ to a Beltrami coefficient on the whole of C by setting it equal to 0 for \|z\| ≥ 1. Let G be the corresponding solution of the Beltrami equation”

**Sources:**

- [Olli Lehto, Univalent Functions and Teichmüller Spaces, Graduate Texts in Mathematics 109, Springer (1987)](https://doi.org/10.1007/978-1-4613-8652-0)
- [O. Lehto, K. I. Virtanen, Quasiconformal Mappings in the Plane, second edition, Springer (1973)](https://doi.org/10.1007/978-3-642-65513-5)

### Neumann series in the Beurling transform make Beltrami solutions holomorphic

**Remember:** Expanding f(z) = z + C(μ + μTμ + ⋯) via the Beurling L² isometry makes Beltrami solutions holomorphic in μ.

*True by definition. Confidence: medium.* Rank \#9829. MSC 30C62 (Quasiconformal mappings in the complex plane), 30F60, 42B20. arXiv math.CV, math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Beurling transform T is the singular integral operator with T(f<sub>z</sub>̄) = f<sub>z</sub>, where f<sub>z</sub> = (f<sub>x</sub> − i f<sub>y</sub>)/2 and f<sub>z</sub>̄ = (f<sub>x</sub> + i f<sub>y</sub>)/2; on L² it multiplies the Fourier transform by ζ̄/ζ, so it preserves the L² norm. For a measurable μ with compact support and sup \|μ\| &lt; 1, the solution of the Beltrami equation f<sub>z</sub>̄ = μf<sub>z</sub> with f(z) − z → 0 at ∞ is defined by the Neumann series f<sub>z</sub>̄ = μ + μTμ + μTμTμ + ⋯. Then f(z) = z + C(f<sub>z</sub>̄)(z), where the Cauchy transform C is convolution with 1/(πz) and inverts ∂/∂z̄.

**Problem.** If the Beltrami coefficient μ<sub>t</sub> depends holomorphically on a complex parameter t, then for each point z the value f<sub>t</sub>(z) of the normalized solution for μ<sub>t</sub> is a holomorphic function of t (Ahlfors and Bers). This is the fact used to give Teichmüller space, the space of marked complex structures on a surface, its complex structure.

**How the definition helps.** The n-th term of the series is homogeneous of degree n in μ, and for sup \|μ\| ≤ k &lt; 1 and support in a fixed compact set the series converges in L<sup>p</sup>, uniformly in μ, for each p &gt; 2 with k·‖T‖<sub>p</sub> &lt; 1, so the sum is holomorphic in μ; the Cauchy transform is linear, so the point values f(z) are holomorphic in μ too (our own). The work went into the Calderón–Zygmund theorem that T is bounded on L<sup>p</sup> with norm tending to 1 as p tends to 2, which gives convergence in some L<sup>p</sup> with p &gt; 2 and so a continuous f. The work also went into the proof that f is a homeomorphism and into the reduction of a general μ to one with compact support (our own).

**Wikipedia:** [Beltrami equation](https://en.wikipedia.org/wiki/Beltrami_equation), [Measurable Riemann mapping theorem](https://en.wikipedia.org/wiki/Measurable_Riemann_mapping_theorem). It says: “Hence h = (I−A)⁻¹Tμ, T\*h = (I−B)⁻¹μ where the right hand sides can be expanded as Neumann series.”

**Sources:**

- [Lars Ahlfors, Lipman Bers, Riemann's mapping theorem for variable metrics, Annals of Mathematics 72 (1960), 385–404](https://doi.org/10.2307/1970141)
- [Lars V. Ahlfors, Lectures on Quasiconformal Mappings, second edition, University Lecture Series 38, American Mathematical Society (2006)](https://doi.org/10.1090/ulect/038)

### Zero analytic capacity means removable for bounded holomorphic maps

**Remember:** Defining γ(K) = sup\|lim zf(z)\| over bounded holomorphic maps off K makes γ(K) = 0 equivalent to removability.

*True by definition.* Rank \#13120. MSC 30C85 (Capacity and harmonic measure in the complex plane), 30H05. arXiv math.CV. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For a compact plane set K, call f admissible if it is holomorphic off K with \|f\| ≤ 1 and f(∞) = 0. The analytic capacity γ(K) is the supremum, over admissible f, of the absolute value of the limit of z f(z) as z → ∞. K is removable if, for every open Ω ⊃ K, each bounded holomorphic function on Ω ∖ K extends holomorphically to Ω.

**Problem.** A compact set K in the plane is removable for bounded holomorphic functions exactly when its analytic capacity γ(K) is zero.

**How the definition helps.** If K is removable, each admissible f extends to a bounded entire function, constant by Liouville, so f = 0 and γ(K) = 0 (our own). If γ(K) = 0, testing a normalized multiple of (F(z)−F(a))/(z−a) shows each bounded F off K is constant (our own). A smooth cutoff and the Cauchy transform pass from this global statement to every Ω (our own).

**Wikipedia:** [Analytic capacity](https://en.wikipedia.org/wiki/Analytic_capacity). It says: “It is easy to see that K is removable if and only if γ(K) = 0. However, analytic capacity is a purely complex-analytic concept, and much more work needs to be done in order to obtain a more geometric characterization.”

**Sources:**

- [L. Ahlfors, Bounded analytic functions, Duke Mathematical Journal 14 (1947)](https://doi.org/10.1215/S0012-7094-47-01401-4)
- [X. Tolsa, Painlevé's problem and the semiadditivity of analytic capacity, Acta Mathematica 190 (2003)](https://doi.org/10.1007/BF02393237)

### Allowing unbounded measurable K(x) defines maps of finite distortion

**Remember:** Relaxing constant K to measurable K(x) in \|Df\|² ≤ K(x) J<sub>f</sub> extends quasiconformal regularity to degenerate PDEs.

*Makes the theorem clean to state or prove.* Rank \#13092. MSC 30C65 (Quasiconformal mappings in ℝ<sup>n</sup>, other generalizations), 30C62. arXiv math.CV, math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A mapping f ∈ W<sup>1,1</sup><sub>loc</sub>(Ω, ℝ²) has finite distortion if its Jacobian determinant J(x, f) is locally integrable, does not change sign, and satisfies \|Df(x)\|² ≤ K(x)\|J(x, f)\| almost everywhere for some measurable K(x) ≥ 1.

**Problem.** Mappings of finite distortion with exponentially integrable K(x) remain continuous, open, and discrete, and satisfy a Stoïlow factorization and degenerate Beltrami existence theory.

**How the definition helps.** Replacing uniform ellipticity K ∈ L<sup>∞</sup> with pointwise finiteness K(x) &lt; ∞ (and exponential integrability) preserves modulus distortion bounds up to logarithmic factors (our own). The hard work is proving the Jacobian integrability and Caccioppoli estimates without a uniform ellipticity constant.

**Wikipedia:** [Distortion (mathematics)](https://en.wikipedia.org/wiki/Distortion_%28mathematics%29). It says: “A mapping f : Ω → ℝ² from an open domain in the plane to the plane has finite distortion at a point x ∈ Ω if f is in the Sobolev space W<sup>1,1</sup><sub>loc</sub>(Ω, ℝ²), the Jacobian determinant J(x, f) is locally integrable and does not change sign in Ω, and there is a measurable function K(x) ≥ 1 such that \|Df(x)\|² ≤ K(x)\|J(x, f)\| almost everywhere.”

**Sources:**

- Astala, Iwaniec &amp; Martin, Elliptic Partial Differential Equations and Quasiconformal Mappings in the Plane (2009)

### Ahlfors covering theory turns Nevanlinna’s defect bound into Euler characteristic

**Remember:** Measuring an almost-covering surface by average sheet number S and boundary length L derives Picard from Euler’s formula.

*Makes the theorem clean to state or prove.* Rank \#12915. MSC 30D35 (Value distribution of meromorphic functions of one complex variable, Nevanlinna theory), 30F10. arXiv math.CV. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For a finite bordered covering surface F over the sphere S², Ahlfors defines its mean covering number S = Area(F)/Area(S²) and relative boundary length L, measuring how closely F approximates a true closed covering.

**Problem.** Ahlfors’s covering surface theorem bounds the Euler characteristic ρ(F) ≥ −2S − h L, yielding his Five Islands theorem and a purely geometric proof of Nevanlinna’s Second Main Theorem.

**How the definition helps.** Counting sheets over disjoint Jordan islands on S² and applying Gauss–Bonnet/Riemann–Hurwitz up to boundary error h L forces almost every island to be covered univalently when L/S → 0 (our own). The hard work is proving the uniform boundary-length error constant h independently of the branched cover.

**Wikipedia:** [Ahlfors theory](https://en.wikipedia.org/wiki/Ahlfors_theory). It says: “Ahlfors theory is a mathematical theory invented by Lars Ahlfors as a geometric counterpart of the Nevanlinna theory. It can be considered as a generalization of the basic properties of covering maps to the maps which are 'almost coverings' in some well defined sense.”

**Sources:**

- Ahlfors, Zur Theorie der Überlagerungsflächen (1935)

### Koenigs translation coordinates make disk-map centralizers commutative

**Remember:** Conjugating φ to translation h(φ(z)) = h(z) + 1 turns commuting disk maps into commuting translations.

*Makes the theorem clean to state or prove.* Rank \#12434. MSC 30D05 (Functional equations in the complex plane, iteration and composition of analytic functions of one complex variable), 37F50. arXiv math.CV, math.DS. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A Koenigs coordinate for φ is an injective holomorphic function h on the disk with h(φ(z)) = h(z) + 1, so φ becomes translation by one. Here φ is an injective holomorphic disk self-map with no interior fixed point. Its centralizer is the set of injective holomorphic disk self-maps that commute with φ.

**Problem.** Let τ be the circle point to which the iterates of φ converge, and let λ be the limit of (1 − \|φ(rτ)\|)/(1 − r) as r increases to one. If λ &lt; 1, or λ = 1 and successive iterates of a point approach each other hyperbolically, then any two members of the centralizer commute.

**How the definition helps.** Under these hypotheses each member of the centralizer also acts as a translation in the Koenigs coordinate (our own). Translations commute, so any two members commute (our own). The work lies in proving that first step (our own).

**Paper or page:** [Centralizers of non-elliptic univalent self-maps and the embeddability problem in the unit disc](https://arxiv.org/abs/2311.04134v3). It says: “In particular, the centralizer 𝒵(φ) is abelian.”

**Sources:**

- [Centralizers of non-elliptic univalent self-maps and the embeddability problem in the unit disc, Proposition 4.3](https://arxiv.org/abs/2311.04134v3)

### Denjoy–Carleman growth bounds extend Taylor uniqueness beyond analyticity

**Remember:** Bounding \|f⁽ᵏ⁾\| ≤ C<sup>k+1</sup> Mₖ defines classes where Taylor-series uniqueness holds iff ∑ Mₖ/M<sub>k+1</sub> diverges.

*Makes the theorem clean to state or prove.* Rank \#12267. MSC 30D60 (Quasi-analytic and other classes of functions of one complex variable), 26E10. arXiv math.CV, math.CA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** For a log-convex positive sequence M = (Mₖ), the Denjoy–Carleman class C<sub>M</sub>(\[a, b\]) consists of smooth functions satisfying \|f⁽ᵏ⁾(x)\| ≤ C<sup>k+1</sup> Mₖ for some C and all k ≥ 0. The class is quasi-analytic if f⁽ᵏ⁾(x₀) = 0 for all k forces f ≡ 0.

**Problem.** The Denjoy–Carleman theorem states that C<sub>M</sub>(\[a, b\]) is quasi-analytic if and only if ∑<sub>k=0</sub><sup>∞</sup> Mₖ/M<sub>k+1</sub> = ∞ (equivalently ∑ Mₖ<sup>-1/k</sup> = ∞), strictly generalizing real analytic functions (Mₖ = k!).

**How the definition helps.** Controlling derivative growth by a sequence Mₖ translates Taylor-series vanishing into rapid decay of the Fourier–Laplace transform in the complex plane, where the divergence test decides whether a nonzero function can vanish to infinite order (our own). The analytic work moves into Paley–Wiener / Carleman logarithmic-integral estimates on a half-plane (our own).

**Wikipedia:** [Quasi-analytic function](https://en.wikipedia.org/wiki/Quasi-analytic_function). It says: “The Denjoy–Carleman class C<sub>M</sub><sup>n</sup>(U) is said to be quasi-analytic when the only function in it having all its partial derivatives equal to zero at a point is the function identically equal to zero.”

**Sources:**

- T. Carleman, Les fonctions quasi-analytiques (1926)

### Projective curve lengths extend mapping classes to Thurston’s boundary

**Remember:** Compactifying T(S) by projective curve lengths extends the mapping class group action continuously to the boundary.

*True by definition.* Rank \#6295. MSC 30F60 (Teichmüller theory for Riemann surfaces), 57K20. arXiv math.GT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let 𝒮 be the set of simple closed curves, up to isotopy (continuous deformation), on a closed surface S of genus at least two. The Thurston compactification of the Teichmüller space T(S), the space of metrics of constant curvature −1 on S up to isotopy, is the closure of the image of the map that sends a metric to the function that gives the length of the shortest curve in each class of 𝒮, viewed up to scale. It uses no base point, while the older Bers compactification starts from a chosen point of T(S).

**Problem.** The action of the mapping class group on T(S) extends continuously to the Thurston compactification. Kerckhoff and Thurston showed that it does not always extend continuously to the Bers compactification.

**How the definition helps.** A mapping class, a homeomorphism of S up to isotopy, permutes the curves in 𝒮, so it permutes the coordinates of the space of functions on 𝒮, and that is a homeomorphism (our own argument). The length map respects the two actions, so the image of T(S) is an invariant set and its closure is invariant too. The work went into the proof that the length map is an embedding, and into the description of the added points as measured foliations up to scale.

**Wikipedia:** [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Thurston boundary](https://en.wikipedia.org/wiki/Thurston_boundary). It says: “Several of the earlier compactifications depend on the choice of a point in Teichmüller space so are not invariant under the modular group, which can be inconvenient. William Thurston later found a compactification without this disadvantage, which has become the most widely used compactification.”

**Sources:**

- [William P. Thurston, On the geometry and dynamics of diffeomorphisms of surfaces, Bulletin of the American Mathematical Society 19 (1988), 417–431](https://doi.org/10.1090/S0273-0979-1988-15685-6)
- [Steven P. Kerckhoff and William P. Thurston, Non-continuity of the action of the modular group at Bers' boundary of Teichmüller space, Inventiones Mathematicae 100 (1990), 25–47](https://doi.org/10.1007/BF01231179)

### Earthquakes along measured laminations join any two hyperbolic structures

**Remember:** Sliding and regluing along weighted disjoint geodesics joins any two points of Teichmüller space uniquely.

*Makes the theorem clean to state or prove.* Rank \#6336. MSC 30F60 (Teichmüller theory for Riemann surfaces), 57K20, 51M10. arXiv math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** On a hyperbolic surface, one with a metric of constant curvature −1, a simple left earthquake cuts along finitely many disjoint simple closed geodesics and glues back after it slides each cut to the left by a chosen distance. A measured lamination is a closed set that is a union of disjoint simple geodesics, with a measure across them. A left earthquake along a measured lamination is a limit of simple left earthquakes, with the measure in place of the distances.

**Problem.** For any two points x and y of the Teichmüller space of a closed surface of genus g ≥ 2, exactly one left earthquake takes x to y (Thurston). Teichmüller space is the space of hyperbolic metrics on the surface up to isotopy, a continuous deformation.

**How the definition helps.** Simple earthquakes alone cannot reach every point. There are countably many sets of disjoint curves, and each set gives a family with at most 3g − 3 sliding distances, but Teichmüller space has dimension 6g − 6 (our own count). Measured laminations are the limits of weighted curves; they fill the gaps, and then the statement is true with a unique answer. The work went into the proof of existence and uniqueness, which Kerckhoff was the first to publish.

**Wikipedia:** [Earthquake map](https://en.wikipedia.org/wiki/Earthquake_map), [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space). It says: “Thurston's earthquake theorem states that for any two points x, y of a Teichmüller space there is a unique left earthquake from x to y.”

**Sources:**

- [Steven P. Kerckhoff, The Nielsen realization problem, Annals of Mathematics 117 (1983), 235–265](https://doi.org/10.2307/2007076)

### Quasiconformal deformations turn Ahlfors finiteness into a parameter count

**Remember:** Deforming a finitely generated Kleinian group by invariant Beltrami coefficients bounds Ω/Γ via finite dimensions.

*True by definition. Confidence: medium.* Rank \#13125. MSC 30F40 (Kleinian groups (aspects of compact Riemann surfaces and uniformization)), 30F60, 30C62. arXiv math.CV, math.GT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let Γ be a Kleinian group, a discrete group of Möbius maps of the Riemann sphere, and let Ω be its region of discontinuity, the open set on which Γ acts properly discontinuously. A quasiconformal deformation of Γ is a group φ∘Γ∘φ<sup>−1</sup>, where φ is a quasiconformal homeomorphism of the sphere whose Beltrami coefficient μ = (∂φ/∂z̄)/(∂φ/∂z) satisfies μ(g(z))·conj(g′(z))/g′(z) = μ(z) for all g in Γ. Such coefficients supported on Ω are the same as Beltrami coefficients on the Riemann surface Ω/Γ, that is, new complex structures on it.

**Problem.** Let Γ be a Kleinian group generated by N elements, with region of discontinuity Ω. Then Ω/Γ has finitely many components, and each is of finite type: a compact Riemann surface with finitely many points removed.

**How the definition helps.** Each deformation is again a group of Möbius maps isomorphic to Γ, so it is fixed by the images of N generators and depends on at most 3N complex parameters, while infinitely many deformable components of Ω/Γ, or one component that is not of finite type, would supply infinitely many independent deformations (our own account of the dimension count behind Ahlfors's proof; the article gives only the statement). The work moved to the measurable Riemann mapping theorem and to the theorem that different complex structures on Ω/Γ give different groups, up to a discrete ambiguity. The count does not see components with no deformations, such as spheres with three punctures, and the exclusion of infinitely many of those needed the separate arguments of Greenberg and Bers (our own).

**Wikipedia:** [Ahlfors finiteness theorem](https://en.wikipedia.org/wiki/Ahlfors_finiteness_theorem). It says: “The Ahlfors finiteness theorem states that if Γ is a finitely-generated Kleinian group with region of discontinuity Ω, then Ω/Γ has a finite number of components, each of which is a compact Riemann surface with a finite number of points removed.”

**Sources:**

- [L. V. Ahlfors, Finitely generated Kleinian groups, American Journal of Mathematics 86 (1964), 413–429](https://doi.org/10.2307/2373173)
- [L. Greenberg, On a theorem of Ahlfors and conjugate subgroups of Kleinian groups, American Journal of Mathematics 89 (1967), 56–68](https://doi.org/10.2307/2373096)
- [L. Bers, On Ahlfors' finiteness theorem, American Journal of Mathematics 89 (1967), 1078–1082](https://doi.org/10.2307/2373419)

### Multiplicative seminorms make non-Archimedean Berkovich spaces path-connected

**Remember:** Adding bounded multiplicative seminorms on Tate algebras fills the gaps of ℂ<sub>p</sub>, turning disks into connected trees.

*Makes the theorem clean to state or prove.* Rank \#6194. MSC 30G06 (Non-Archimedean function theory), 32P05, 14T25. arXiv math.CV, math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The Berkovich spectrum ℳ(A) of a non-Archimedean Banach algebra A (such as the Tate algebra K⟨z⟩) is the space of all bounded multiplicative seminorms on A, carrying the weakest topology making every evaluation \|f\| continuous.

**Problem.** Unlike classical totally disconnected p-adic disks, the Berkovich unit disk ℳ(K⟨z⟩) is a compact, Hausdorff, locally path-connected tree supporting a genuine topological maximum modulus principle and potential theory.

**How the definition helps.** Including sup-norms over closed subdisks (type II/III points) continuously connects all classical points up to the Gauss point, eliminating total disconnectedness without losing algebraic structure (our own). The hard work is classifying all four Berkovich point types and building the Laplacian on the resulting tree.

**Wikipedia:** [Berkovich space](https://en.wikipedia.org/wiki/Berkovich_space). It says: “When k is a complete non-Archimedean field, we have that k is totally disconnected. In such a case, if we continue with the same definition as in the complex case, we wouldn't get a good analytic theory. Berkovich gave a definition which gives nice analytic spaces over such k, and also gives back the usual definition over ℂ.”

**Sources:**

- Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields (1990)

### Bers–Vekua pseudoanalytic functions inherit holomorphic zero behavior

**Remember:** Relaxing ∂f/∂z̄ = 0 to af + bf̄ keeps isolated zeros and the argument principle via similarity f = eˢF.

*True by definition.* Rank \#12651. MSC 30G20 (Generalizations of Bers and Vekua type (pseudoanalytic, p-analytic, etc.)), 35J46. arXiv math.CV, math.AP. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A Bers–Vekua pseudoanalytic (generalized analytic) function on a planar domain satisfies the perturbed Cauchy–Riemann equation ∂f/∂z̄ = a(z)f + b(z)f̄ with bounded (or Lᵖ, p &gt; 2) coefficients a and b.

**Problem.** The Bers–Vekua similarity principle states that every pseudoanalytic function factors as f(z) = e<sup>s(z)</sup> F(z) with s continuous and F holomorphic, so pseudoanalytic functions inherit isolated zeros, unique continuation, and the argument principle.

**How the definition helps.** Rewriting the equation as ∂f/∂z̄ = (a + b f̄/f)f and solving ∂s/∂z̄ = a + b f̄/f via the Cauchy–Pompeiu integral kills the zero-order perturbation, leaving F = e⁻ˢf strictly holomorphic (our own). All qualitative zero-counting theorems of complex analysis then transfer immediately from F to f (our own).

**Wikipedia:** [Pseudoanalytic function](https://en.wikipedia.org/wiki/Pseudoanalytic_function). It says: “In mathematics, pseudoanalytic functions are functions introduced by Lipman Bers (1950, 1951, 1953, 1956) that generalize analytic functions and satisfy a weakened form of the Cauchy–Riemann equations.”

**Sources:**

- I. N. Vekua, Generalized Analytic Functions (1962)
- L. Bers, Theory of Pseudo-Analytic Functions (1953)

### The corona condition decides unit-ideal generation in H∞

**Remember:** Pointwise separation \|f₁\| + ⋯ + \|fₙ\| ≥ δ on 𝔻 guarantees ∑ fⱼgⱼ = 1 in H∞ and makes 𝔻 dense in Spec(H∞).

*Makes the theorem clean to state or prove.* Rank \#13166. MSC 30H80 (Corona theorems), 30H05. arXiv math.CV, math.FA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** In the Banach algebra H∞ of bounded holomorphic functions on the unit disk, functions f₁, …, fₙ satisfy the corona condition if inf<sub>z ∈ 𝔻</sub> (\|f₁(z)\| + ⋯ + \|fₙ(z)\|) = δ &gt; 0. The corona of H∞ is the complement of the closure of 𝔻 inside the maximal ideal space of H∞.

**Problem.** Carleson’s corona theorem states that the corona of H∞ is empty: equivalently, f₁, …, fₙ generate the unit ideal of H∞ (∑ fⱼgⱼ = 1 for some gⱼ ∈ H∞) if and only if they satisfy the corona condition.

**How the definition helps.** By Gelfand theory, a tuple fails to generate the unit ideal iff it vanishes at some maximal ideal, so density of 𝔻 in the maximal ideal space is equivalent to testing non-vanishing on 𝔻 alone (our own). Solving the Bezout equation ∑ fⱼgⱼ = 1 moves the work into Carleson measures and a bounded ∂̄-problem on the disk (our own).

**Wikipedia:** [Corona theorem](https://en.wikipedia.org/wiki/Corona_theorem). It says: “The complement of the closure of D in S was called the corona by Newman (1959), and the corona theorem states that the corona is empty, or in other words the open unit disc D is dense in the spectrum. A more elementary formulation is that elements f<sub>1</sub>, ..., f<sub>n</sub> generate the unit ideal of H<sup>∞</sup> if and only if there is some δ &gt; 0 such that \|f<sub>1</sub>\| + ⋯ + \|f<sub>n</sub>\| ≥ δ everywhere in the unit ball.”

**Sources:**

- L. Carleson, Interpolations by bounded analytic functions and the corona problem, Ann. of Math. 76 (1962) 547–559

### Hermite–Biehler kernels build de Branges Hilbert spaces of entire functions

**Remember:** Weighting entire maps by \|E\|⁻¹ for \|E(z̄)\| &lt; \|E(z)\| on ℍ builds a reproducing space modeling symmetric operators.

*Makes the theorem clean to state or prove.* Rank \#11087. MSC 30H45 (de Branges-Rovnyak spaces), 46E22, 46C07. arXiv math.CV, math.FA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Given an entire Hermite–Biehler function E satisfying \|E(z̄)\| &lt; \|E(z)\| for Im z &gt; 0, the de Branges space ℋ(E) consists of entire functions F such that F/E and F\#/E belong to H²(ℍ), normed by ∫\_ℝ \|F(t)/E(t)\|² dt.

**Problem.** Every de Branges space is a reproducing-kernel Hilbert space whose nested chain of de Branges subspaces is totally ordered by inclusion, providing canonical models for symmetric operators and inspiring de Branges’s proof of the Bieberbach conjecture.

**How the definition helps.** Requiring \|E(z̄)\| &lt; \|E(z)\| makes E\#/E an inner function on ℍ, turning ℋ(E) into an isometric image of the model space K\_θ = H² ⊖ θ H² with explicit reproducing kernel (E(z)E(w̄)̄ − E\#(z)E\#(w̄)̄)/(2πi(w̄ − z)) (our own). The hard work is proving the total ordering theorem for de Branges subspaces.

**Wikipedia:** [De Branges space](https://en.wikipedia.org/wiki/De_Branges_space). It says: “In mathematics, a de Branges space (sometimes written De Branges space) is a concept in functional analysis and is constructed from a de Branges function. The concept is named after Louis de Branges who proved numerous results regarding these spaces, especially as Hilbert spaces, and used those results to prove the Bieberbach conjecture.”

**Sources:**

- de Branges, Hilbert Spaces of Entire Functions (1968)

### Möbius shifts turn almost every inner function into a Blaschke product

**Remember:** Post-composing an inner map u by (u − a)/(1 − āu) strips its singular factor off a capacity-zero set of a ∈ 𝔻 (Frostman).

*Makes the theorem clean to state or prove.* Rank \#13297. MSC 30J15 (Singular inner functions of one complex variable), 30J10. arXiv math.CV. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** For an inner function u on 𝔻 and a ∈ 𝔻, the Frostman shift of u is the inner function u<sub>a</sub>(z) = (u(z) − a)/(1 − ā u(z)).

**Problem.** Frostman’s theorem states that for every inner function u, the Frostman shift u<sub>a</sub> is a Blaschke product for every a ∈ 𝔻 outside a set of logarithmic capacity zero; hence Blaschke products are uniformly dense in the set of all inner functions.

**How the definition helps.** Averaging log\|(u(r e<sup>iθ</sup>) − a)/(1 − ā u(r e<sup>iθ</sup>))\| against a Frostman measure supported on any positive-capacity exceptional set of a’s forces the Green potential to vanish as r → 1⁻, ruling out a singular inner factor (our own). The hard work is Frostman’s lemma linking positive capacity to a finite-energy probability measure.

**Wikipedia:** [Frostman lemma](https://en.wikipedia.org/wiki/Frostman_lemma), [Blaschke product](https://en.wikipedia.org/wiki/Blaschke_product). It says: “In mathematics, Frostman's lemma provides a convenient tool for estimating the Hausdorff dimension of sets; specifically, the dimension of fractals. It is named after Otto Frostman.”

**Sources:**

- Garnett, Bounded Analytic Functions (rev. ed., 2007)

### Euler-product independence lifts Voronin universality jointly to L-functions

**Remember:** Independent prime phases p<sup>−it</sup> let vertical shifts of non-equivalent Dirichlet L-functions approximate tuples jointly.

*Makes the theorem clean to state or prove.* Rank \#7567. MSC 30K10 (Universal Dirichlet series in one complex variable), 11M41. arXiv math.CV, math.NT. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** Dirichlet L-functions L(s, χ<sub>1</sub>), …, L(s, χ<sub>r</sub>) are jointly universal in ½ &lt; Re(s) &lt; 1 if for any tuple of zero-free functions (f<sub>1</sub>, …, f<sub>r</sub>) continuous on K and holomorphic on int(K) (ℂ \\ K connected), vertical shifts L(s + it, χ<sub>j</sub>) approximate all f<sub>j</sub> simultaneously with positive lower density.

**Problem.** Bagchi’s and Voronin’s joint universality theorem states that Dirichlet L-functions attached to pairwise non-equivalent characters are jointly universal, immediately proving their functional independence over ℂ.

**How the definition helps.** Because log p are linearly independent over ℚ, Kronecker’s theorem makes the prime phases (p<sup>−it</sup>) equidistributed on an infinite torus, letting orthornormal character twists decouple the Euler-product logarithms into independent Pechersky rearrangements (our own). The hard work is passing from finite Euler products to the full L-functions in L²-mean.

**Wikipedia:** [Zeta function universality](https://en.wikipedia.org/wiki/Zeta_function_universality), [Dirichlet series](https://en.wikipedia.org/wiki/Dirichlet_series). It says: “In mathematics, the universality of zeta functions is the remarkable ability of the Riemann zeta function and other similar functions (such as the Dirichlet L-functions) to approximate arbitrary non-vanishing holomorphic functions arbitrarily well.”

**Sources:**

- Steuding, Value-Distribution of L-Functions (2007)

### Voronin universality makes vertical zeta shifts approximate all zero-free maps

**Remember:** Requiring targets to be zero-free on compacts in ½ &lt; Re(s) &lt; 1 lets shifts ζ(s + iτ) approximate all of them.

*Rules out counterexamples.* Rank \#12856. MSC 30K10 (Universal Dirichlet series in one complex variable), 11M06. arXiv math.NT, math.CV. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Dirichlet series L(s) is universal in a vertical strip if for every compact set K with connected complement in the strip, every continuous nonvanishing function f on K that is holomorphic in the interior, and every ε &gt; 0, the shifts τ with sup<sub>s ∈ K</sub> \|L(s + iτ) − f(s)\| &lt; ε have positive lower density.

**Problem.** Voronin’s universality theorem states that the Riemann zeta function ζ(s) is universal in the right half of the critical strip ½ &lt; Re(s) &lt; 1; moreover, ζ(s) is free of zeros there (the Riemann hypothesis) if and only if ζ can uniformly approximate itself with no zero-free restriction.

**How the definition helps.** Requiring f ≠ 0 lets one take log f and match the Euler product ∑<sub>p</sub> −log(1 − p⁻ˢ⁻ⁱᶿ) by choosing independent prime phases p⁻ⁱτ via Kronecker’s theorem and a Hilbert-space rearrangement lemma (our own). Excluding zeros is essential because Hurwitz’s theorem would force nearby zeta shifts to acquire zeros (our own).

**Wikipedia:** [Zeta function universality](https://en.wikipedia.org/wiki/Zeta_function_universality). It says: “In mathematics, the universality of zeta functions is the remarkable ability of the Riemann zeta function and other similar functions (such as the Dirichlet L-functions) to approximate arbitrary non-vanishing holomorphic functions arbitrarily well. The function f is not allowed to have any zeros on U.”

**Sources:**

- S. M. Voronin, Theorem on the universality of the Riemann zeta-function, Izv. Akad. Nauk SSSR Ser. Mat. 39 (1975)

### Linear local connectivity characterizes quasisymmetric 2-spheres

**Remember:** Requiring controlled inside/outside ball connectivity makes an Ahlfors 2-regular sphere quasisymmetric to S².

*Makes the theorem clean to state or prove.* Rank \#12854. MSC 30L10 (Quasiconformal mappings in metric spaces), 54F65. arXiv math.CV, math.MG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A metric space is linearly locally connected (LLC) if, for some λ ≥ 1 and every ball B(a,r), two tests hold. Any two points in B(a,r) lie in a connected subset of B(a,λr). Any two points outside B(a,r) lie in a connected subset outside B(a,r/λ).

**Problem.** Let X be a metric 2-sphere that is Ahlfors 2-regular: every ball of radius r ≤ diam X has Hausdorff 2-measure comparable to r². Then X is quasisymmetrically equivalent to the round sphere exactly when X is linearly locally connected (Bonk and Kleiner).

**How the definition helps.** A quasisymmetric map distorts the ratios of distances from a point only by a controlled amount, so it keeps the LLC property with a changed constant (our own). The round sphere is LLC, so the condition is necessary (our own). The theorem says that, once area is Ahlfors 2-regular, nothing else is needed, and its hard direction builds the map from the space.

**Paper or page:** [Uniformization of metric surfaces: A survey](https://arxiv.org/abs/2505.02697v1). It says: “Let X be a metric 2-sphere that is Ahlfors 2-regular. Then there exists a quasisymmetric homeomorphism f: Ĉ → X if and only if X is LLC. The statement is quantitative.”

**Sources:**

- [Dimitrios Ntalampekos, Uniformization of metric surfaces: A survey, arXiv:2505.02697 (2025)](https://arxiv.org/abs/2505.02697v1)
- [Bonk, Kleiner, Quasisymmetric parametrizations of two-dimensional metric spheres, Inventiones mathematicae 150 (2002), 127–183](https://doi.org/10.1007/s00222-002-0233-z)

### Local reciprocality characterizes quasiconformal metric uniformization

**Remember:** Bounding the product M₁M₂ of opposite quadrilateral moduli locally is exact for uniformizing metric surfaces.

*Makes the theorem clean to state or prove.* Rank \#13254. MSC 30L10 (Quasiconformal mappings in metric spaces), 30F10. arXiv math.CV, math.MG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A metric surface without boundary is locally reciprocal if, near each point, the two conformal moduli of every quadrilateral have bounded product. Precisely, each point has a neighborhood U and a finite κ with M₁M₂ ≤ κ for every topological quadrilateral in U. Here M₁ and M₂ are the moduli of the curve families joining the two pairs of opposite sides inside it (our own).

**Problem.** A metric surface without boundary and with locally finite area admits quasiconformal uniformization by a complete constant-curvature Riemannian surface exactly when locally reciprocal. For simply connected surfaces, the model is the sphere, plane or disk.

**How the definition helps.** A quasiconformal map changes the modulus of a curve family by at most a fixed factor (our own). So quasiconformal images of Riemannian surfaces have locally bounded modulus products, and the condition is necessary (our own). The theorem says it is also sufficient, and its hard direction builds the map, as Rajala first did for metric spheres.

**Paper or page:** [Uniformization of metric surfaces: A survey](https://arxiv.org/abs/2505.02697v1), [Uniformization of metric surfaces: A survey](https://arxiv.org/abs/2505.02697v1). It says: “Then there exists a complete Riemannian surface (Z,g) of constant curvature that is homeomorphic to X and a quasiconformal map f: Z → X if and only if X is locally reciprocal.”

**Sources:**

- [Dimitrios Ntalampekos, Uniformization of metric surfaces: A survey, arXiv:2505.02697 (2025)](https://arxiv.org/abs/2505.02697v1)
- [Rajala, Uniformization of two-dimensional metric surfaces, Inventiones mathematicae 207 (2016), 1301–1375](https://doi.org/10.1007/s00222-016-0686-0)
