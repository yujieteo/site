### Defining cosh and sinh by exponentials makes their addition laws algebra

**Remember:** For real t, cosh t = (eᵗ + e⁻ᵗ)/2 and sinh t = (eᵗ − e⁻ᵗ)/2 are the even and odd parts of eᵗ.

*True by definition. Confidence: medium.* MSC 33B10 (Exponential and trigonometric functions), 26A09. arXiv math.CA. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For every real t, cosh t and sinh t are the even and odd parts of eᵗ: cosh t = (eᵗ + e⁻ᵗ)/2 and sinh t = (eᵗ − e⁻ᵗ)/2.

**Problem.** For real x and y, sinh(x + y) = sinh x cosh y + cosh x sinh y.

**How the definition helps.** The definition turns each product on the right into products of exponentials, which the law eˣeʸ = eˣ⁺ʸ combines (our own). Expanding cancels the mixed terms eˣ⁻ʸ and eʸ⁻ˣ and leaves (eˣ⁺ʸ − e⁻ˣ⁻ʸ)/2 = sinh(x + y).

**Wikipedia:** [Hyperbolic functions](https://en.wikipedia.org/wiki/Hyperbolic_functions). It says: “sinh(x + y) = sinh x cosh y + cosh x sinh y”

**Sources:**

- [James McMahon, Hyperbolic Functions, John Wiley and Sons (1896).](https://archive.org/details/hyperbolicfuncti031883mbp)

### Exponential sums make hyperbolic sine and cosine swap derivatives

**Remember:** Hyperbolic cosine and sine are the even and odd parts of exp(x), namely cosh x = (exp(x) + exp(−x))/2 and sinh x = (exp(x) − exp(−x))/2.

*True by definition.* MSC 33B10 (Exponential and trigonometric functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The hyperbolic cosine and sine are the even and odd parts of exp(x): cosh x = (exp(x) + exp(−x))/2 and sinh x = (exp(x) − exp(−x))/2.

**Problem.** The derivative of cosh x is sinh x. The derivative of sinh x is cosh x.

**How the definition helps.** Differentiating exp(−x) gives −exp(−x), so differentiation flips the sign between the two terms and swaps the two formulas (our own).

**Paper or page:** [Derivative of Hyperbolic Cosine](https://proofwiki.org/wiki/Derivative_of_Hyperbolic_Cosine). It says: “d(cosh x)/dx = sinh x”

**Sources:** none listed.

### Nonnegative inputs pick the plus root for inverse hyperbolic cosine

**Remember:** For x ≥ 1, arcosh x is the unique t ≥ 0 solving cosh t = (eᵗ + e⁻ᵗ)/2 = x.

*Rules out counterexamples.* MSC 33B10 (Exponential and trigonometric functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For x ≥ 1, arcosh x is the unique t ≥ 0 with cosh t = x, where cosh t = (eᵗ + e⁻ᵗ)/2.

**Problem.** For x ≥ 1, arcosh x = ln(x + √(x² − 1)).

**How the definition helps.** The condition t ≥ 0 means eᵗ ≥ 1, which picks the larger root of a quadratic. With y = eᵗ, cosh t = x becomes y² − 2xy + 1 = 0, so y = x + √(x² − 1) (our own). Without the condition, both 1 and −1 solve cosh t = cosh 1.

**Wikipedia:** [Inverse hyperbolic functions](https://en.wikipedia.org/wiki/Inverse_hyperbolic_functions). It says: “arcosh x = ln(x + √(x² − 1))”

**Sources:** none listed.

### Polar form gives the exact periods of the complex exponential

**Remember:** For real x and y, exp(x + iy) = eˣ(cos y + i sin y), so x sets the radius eˣ and y sets the angle.

*True by definition. Confidence: medium.* MSC 33B10 (Exponential and trigonometric functions). arXiv math.CV. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For real x and y, define exp(x + iy) = eˣ(cos y + i sin y). The real part x sets the distance eˣ from zero, and the imaginary part y sets the angle.

**Problem.** The complex exponential maps onto the nonzero complex numbers. Two inputs give the same output exactly when they differ by an integer multiple of 2πi.

**How the definition helps.** Every nonzero w has a distance r &gt; 0 and an angle, so x = ln r and y equal to that angle give exp(x + iy) = w (our own). The distance fixes x exactly and the angle fixes y up to whole turns, so two inputs agree exactly when they differ by 2πik (our own).

**Paper or page:** [Period of Complex Exponential Function](https://proofwiki.org/wiki/Period_of_Complex_Exponential_Function). It says: “exp(z + 2kπi) = exp z”

**Sources:** none listed.

### The arctangent integral gives the Gregory series for π

**Remember:** The function arctan x is defined as the integral from 0 to x of 1/(1 + t²).

*True by definition.* MSC 33B10 (Exponential and trigonometric functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Define arctan x as the integral from 0 to x of 1/(1 + t²).

**Problem.** For \|x\| ≤ 1, arctan x = x − x³/3 + x⁵/5 − ⋯. At x = 1 this gives π/4 = 1 − 1/3 + 1/5 − ⋯.

**How the definition helps.** Integrating the finite geometric sum 1 − t² + ⋯ + (−t²)ᴺ term by term gives the partial series (our own). The leftover integral is at most \|x\|²ᴺ⁺³/(2N + 3) ≤ 1/(2N + 3) for \|x\| ≤ 1, so it tends to zero (our own). This integral is the inverse of tangent because its derivative is 1/(1 + x²) (our own).

**Paper or page:** [Gregory Series](https://proofwiki.org/wiki/Gregory_Series). It says: “θ = tan θ − ⅓ tan³ θ + ⅕ tan⁵ θ − ⋯”

**Sources:** none listed.

### The chosen cosine branch fixes the sign of its inverse derivative

**Remember:** Define arccos x as the unique angle in \[0, π\] with cosine x, where sine is positive except at the endpoints.

*Rules out counterexamples.* MSC 33B10 (Exponential and trigonometric functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Define arccos x as the unique angle in \[0, π\] whose cosine is x. On this interval sine is positive except at the two ends.

**Problem.** For −1 &lt; x &lt; 1, the derivative of arccos x is −1/√(1 − x²).

**How the definition helps.** Since sin(arccos x) &gt; 0 for −1 &lt; x &lt; 1, the inverse rule gives derivative −1/sin(arccos x) = −1/√(1 − x²). Choosing angles in \[−π, 0\] instead would make sine negative and the slope +1 at zero (our own).

**Wikipedia:** [Inverse trigonometric functions](https://en.wikipedia.org/wiki/Inverse_trigonometric_functions). It says: “This means that θ could be either π/2 or −π/2.”

**Sources:** none listed.

### Unit-circle coordinates give the Pythagorean identity

**Remember:** Turning θ radians around x² + y² = 1 from (1, 0), counterclockwise for positive θ, lands at (cos θ, sin θ).

*True by definition.* MSC 33B10 (Exponential and trigonometric functions), 97G60. arXiv math.CA, math.HO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Turn through θ radians from (1,0) around the unit circle x² + y² = 1, counterclockwise for positive θ. The endpoint is (cos θ, sin θ).

**Problem.** For every real angle θ, cos²θ + sin²θ = 1.

**How the definition helps.** The point (cos θ, sin θ) lies on the circle x² + y² = 1, so the identity is the circle’s equation. For acute angles, the triangle definition gives the same values because the hypotenuse has length 1.

**Wikipedia:** [Trigonometric functions](https://en.wikipedia.org/wiki/Trigonometric_functions). It says: “And since the equation x²+y²=1 holds for all points P = (x,y) on the unit circle, this definition of cosine and sine also satisfies the Pythagorean identity.”

**Paper or page:** [Sum of Squares of Sine and Cosine](https://proofwiki.org/wiki/Sum_of_Squares_of_Sine_and_Cosine). It says: “cos² x + sin² x = 1 where sin and cos are sine and cosine.”

**Sources:** none listed.

### Unit-circle coordinates make sine and cosine periodic

**Remember:** Traveling signed distance θ from (1, 0) along the unit circle, positive counterclockwise, gives cos θ and sin θ as the horizontal and vertical coordinates.

*True by definition.* MSC 33B10 (Exponential and trigonometric functions), 97G60. arXiv math.CA, math.HO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Start at (1, 0) and travel a signed distance θ along the unit circle, with positive distance measured counterclockwise. Define cos θ as the horizontal coordinate of the endpoint and sin θ as the vertical coordinate.

**Problem.** For every real θ and every integer k, sin(θ + 2πk) = sin θ and cos(θ + 2πk) = cos θ.

**How the definition helps.** Travelling one more circumference, 2π, returns to the same point of the unit circle, so both coordinates repeat. Any whole number k of extra turns does the same.

**Wikipedia:** [Trigonometric functions](https://en.wikipedia.org/wiki/Trigonometric_functions). It says: “the points A, B, C, D, and E are the same for two angles whose difference is an integer multiple of 2π. Thus trigonometric functions are periodic functions with period 2π.”

**Sources:** none listed.

### One Lambert branch gives uniqueness

**Remember:** The principal Lambert branch W₀ is the inverse of w ↦ w exp(w) restricted to w ≥ −1, where it increases strictly from −1/e to ∞.

*Rules out counterexamples.* MSC 33E20 (Other functions defined by series and integrals). arXiv math.CA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The principal Lambert branch W₀ is the inverse of w ↦ w exp(w) on w ≥ −1, where this function strictly increases from −1/e to infinity (our own).

**Problem.** For every x ≥ −1/e, the equation w exp(w) = x has exactly one real solution with w ≥ −1. It is W₀(x).

**How the definition helps.** For w &gt; −1 the derivative exp(w)(1 + w) is positive, so each x ≥ −1/e has exactly one preimage with w ≥ −1 (our own). Without the restriction, x = −2 exp(−2) also has the solution w = −2 on the other branch (our own).

**nLab:** [Lambert W-function](https://ncatlab.org/nlab/show/Lambert+W-function). It says: “In complex analysis, the Lambert W-function is a multi-branched function inverse to the function f(z) = zeᶻ.”

**Wikipedia:** [Lambert W function](https://en.wikipedia.org/wiki/Lambert_W_function). It says: “When dealing with real numbers only, the two branches W₀ and W₋₁ suffice”

**Sources:**

- [R. M. Corless et al., On the Lambert W function (1996)](https://doi.org/10.1007/bf02124750)

### An exponential average makes sinc entire

**Remember:** Normalized sinc(z) is the average of exp(2πizt) over t in \[−½, ½\], an integral with no division.

*True by definition.* MSC 33B10 (Exponential and trigonometric functions). arXiv math.CV. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Define normalized sinc(z) as the average of exp(2πizt) over t in \[−½, ½\], an integral with no division.

**Problem.** Normalized sinc is entire, meaning complex differentiable everywhere, and has value 1 at zero.

**How the definition helps.** An average of exp(2πizt) over a bounded interval is entire, because it expands as a power series that converges on every bounded set of z (our own). At z = 0 the integrand is 1, so the average is 1. For z ≠ 0, integrating gives sin(πz)/(πz).

**Wikipedia:** [Sinc function](https://en.wikipedia.org/wiki/Sinc_function). It says: “The normalized sinc function is the Fourier transform of the rectangular function with no scaling.”

**Sources:** none listed.

### An open strip makes the principal logarithm holomorphic

**Remember:** The principal logarithm inverts the exponential on the open strip −π &lt; Im z &lt; π, which exp maps one-to-one onto the plane minus the ray (−∞, 0\].

*Rules out counterexamples.* MSC 33B10 (Exponential and trigonometric functions). arXiv math.CV. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The principal logarithm is the inverse of the exponential restricted to the open strip −π &lt; Im z &lt; π. The exponential maps this strip one-to-one onto the slit plane, which is the plane minus the ray (−∞, 0\].

**Problem.** The principal logarithm is holomorphic on the slit plane and its derivative is 1/z.

**How the definition helps.** On the strip the exponential is a bijection onto the slit plane with nonzero derivative exp z, so the complex inverse function theorem gives derivative 1/z (our own proof). Removing the ray removes the jump: at −1 the limits from above and below would be iπ and −iπ (our own example).

**Wikipedia:** [Complex logarithm](https://en.wikipedia.org/wiki/Complex_logarithm). It says: “There is no continuous complex logarithm function defined on all of ℂ∗.”

**Paper or page:** [Theorem 6.2. (Branch cut functions)](https://venhance.github.io/napkin/Napkin.pdf). It says: “There exist holomorphic functions”

**Sources:** none listed.

### Defining π through the exponential gives Euler’s identity

**Remember:** π is the least positive real number t where exp(it) = −1.

*True by definition.* MSC 33B10 (Exponential and trigonometric functions), 26A09. arXiv math.CA, math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Define π as the least positive real t with exp(it) = −1, where i² = −1.

**Problem.** exp(iπ) = −1. Also, exp(z + 2πi) = exp(z) for every complex number z.

**How the definition helps.** Euler’s identity is the condition that defines π, and squaring it gives exp(2πi) = 1, so the addition law gives the period. The work is to show that such a least t exists. The nLab does this by showing that t ↦ exp(it) covers the whole circle.

**nLab:** [pi](https://ncatlab.org/nlab/show/pi). It says: “We may define π to be the least positive t such that φ(t) = −1”

**Sources:** none listed.

### Exponential definitions make the cosine product-to-sum rule algebra

**Remember:** For real x, cos x is the average of the opposite exponentials exp(ix) and exp(−ix).

*True by definition.* MSC 33B10 (Exponential and trigonometric functions), 30D20. arXiv math.CA, math.CV. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For real x, cos x is the average of the opposite exponentials exp(ix) and exp(−ix), where i² = −1.

**Problem.** For all real a and b, 2 cos a cos b = cos(a − b) + cos(a + b).

**How the definition helps.** Multiplying two such averages gives four exponentials, with exponents ±i(a + b) and ±i(a − b) by the addition law. Pairing opposite exponents gives cos(a + b) + cos(a − b) with the factor 2 (our own calculation).

**nLab:** [trigonometric function](https://ncatlab.org/nlab/show/trigonometric+function). It says: “The most useful modern approach to cos and sin comes from taking Euler's formula as a working definition”

**Wikipedia:** [Euler's formula](https://en.wikipedia.org/wiki/Euler%27s_formula). It says: “Euler's formula, the definitions of the trigonometric functions and the standard identities for exponentials are sufficient to easily derive most trigonometric identities.”

**Sources:** none listed.

### Hyperbola coordinates give the identity cosh²t − sinh²t = 1

**Remember:** On the right branch of x² − y² = 1, (cosh t, sinh t) is the point whose hyperbolic sector from (1, 0) has signed area t/2.

*True by definition.* MSC 33B10 (Exponential and trigonometric functions), 26A09. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let P be the point on the right branch of the hyperbola x² − y² = 1 whose hyperbolic sector has signed area t/2. The sector lies between the hyperbola and the segments from the origin to (1, 0) and to P, with area negative below the axis. Define cosh t and sinh t as the coordinates x and y of P.

**Problem.** For every real t, cosh²t − sinh²t = 1.

**How the definition helps.** The point (cosh t, sinh t) lies on x² − y² = 1 by construction. To link this to exponentials, writing the area as an integral of 1/u shows x + y = eᵗ (our own).

**Wikipedia:** [Hyperbolic functions](https://en.wikipedia.org/wiki/Hyperbolic_functions). It says: “Just as the points (cos t, sin t) form a circle with a unit radius, the points (cosh t, sinh t) form the right half of the unit hyperbola.”

**Sources:** none listed.

### Logarithms modulo full turns turn every product into a sum

**Remember:** The logarithm of a nonzero complex w is the class of all z with exp z = w, which differ by integer multiples of 2πi.

*True by definition.* MSC 33B10 (Exponential and trigonometric functions). arXiv math.CV. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The logarithm of a nonzero complex number w is the class of all z with exp z = w. Any two members of the class differ by an integer multiple of 2πi.

**Problem.** The logarithm class of a product is the sum of the logarithm classes of its nonzero factors.

**How the definition helps.** If exp z = w and exp z′ = w′, then exp(z + z′) = ww′, and changing either choice adds only a multiple of 2πi (our own proof). With principal values only, two angles of 3π/4 add to 3π/2, which is outside (−π, π\] (our own example).

**Wikipedia:** [Complex logarithm](https://en.wikipedia.org/wiki/Complex_logarithm). It says: “the two sides can differ by an integer multiple of 2πi”

**Sources:** none listed.

### One complex product gives both trigonometric addition laws

**Remember:** Define cos t and sin t as the real and imaginary parts of exp(it), where i² = −1.

*True by definition.* MSC 33B10 (Exponential and trigonometric functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Define cos t and sin t as the real and imaginary parts of exp(it), where i² = −1, so that multiplying exponentials adds the angles.

**Problem.** For real a and b, cos(a + b) = cos a cos b − sin a sin b. Also, sin(a + b) = sin a cos b + cos a sin b.

**How the definition helps.** Expanding exp(i(a + b)) = exp(ia)exp(ib) gives (cos a cos b − sin a sin b) + i(sin a cos b + cos a sin b). The real and imaginary parts give the two laws (our own proof). The work lies in the exponential addition law.

**Paper or page:** [Euler's Formula/Real Domain](https://proofwiki.org/wiki/Euler's_Formula/Real_Domain). It says: “eⁱᶿ = cos θ + i sin θ”

**Sources:** none listed.

### The exponential definition makes de Moivre’s formula an exponent law

**Remember:** For real x, cos x and sin x are the real and imaginary parts of exp(ix), so cos x + i sin x = exp(ix).

*True by definition.* MSC 33B10 (Exponential and trigonometric functions), 97F50. arXiv math.CV, math.HO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For real x, define cos x and sin x as the real and imaginary parts of exp(ix), where i² = −1, so cos x + i sin x = exp(ix).

**Problem.** For every integer n and real x, (cos x + i sin x)ⁿ = cos nx + i sin nx.

**How the definition helps.** The exponential definition makes the formula the integer power law exp(ix)ⁿ = exp(inx). Repeated multiplication proves this for positive n, and both sides equal one for n = 0. Taking reciprocals proves it for negative n because exp(−ix) = 1/exp(ix) (our own explanation).

**nLab:** [trigonometric function](https://ncatlab.org/nlab/show/trigonometric+function). It says: “In other words: exp(i t) = cos(t) + i sin(t) (Euler).”

**Wikipedia:** [De Moivre's formula](https://en.wikipedia.org/wiki/De_Moivre%27s_formula). It says: “One can derive de Moivre's formula using Euler's formula and the exponential law for integer powers”

**Sources:** none listed.

### The first cosine zero locates all the other zeros

**Remember:** π is twice the first positive zero of cos t, defined as the real part of exp(it) for real t.

*True by definition.* MSC 33B10 (Exponential and trigonometric functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Define π as twice the first positive zero of cos t, the real part of exp(it) for real t.

**Problem.** The real zeros of cosine are exactly (n + ½)π, where n ranges over all integers.

**How the definition helps.** Cosine has no zero in (−π/2, π/2), by the choice of the first zero and evenness. Since exp(iπ/2) = ±i, exp(iπ) = −1, so shifting by π negates cosine. Translating that interval by multiples of π leaves only the points (n + ½)π as zeros (our own).

**Paper or page:** [Zeroes of Sine and Cosine/Cosine](https://proofwiki.org/wiki/Zeroes_of_Sine_and_Cosine/Cosine). It says: “x = (n + ½)π for some n ∈ ℤ.”

**Sources:** none listed.

### A centered beta integral gives gamma duplication

**Remember:** For x, y &gt; 0, the beta function B(x, y) is ∫₀¹ tˣ⁻¹(1 − t)ʸ⁻¹ dt, which also equals Γ(x)Γ(y)/Γ(x + y).

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For x, y &gt; 0, the beta function B(x,y) = ∫₀¹ tˣ⁻¹(1 − t)ʸ⁻¹ dt also equals Γ(x)Γ(y)/Γ(x + y). At equal arguments its integrand is (t(1 − t))ˣ⁻¹, which is symmetric about t = ½.

**Problem.** For x &gt; 0, Γ(x)Γ(x + ½) = 2¹⁻²ˣ √π Γ(2x).

**How the definition helps.** Centering at ½ with t = (1 + u)/2 turns t(1 − t) into (1 − u²)/4. Symmetry and v = u² then give B(x,x) = 2¹⁻²ˣB(½,x) (our own). The beta–gamma identity and Γ(½) = √π turn this into the formula.

**nLab:** [Euler beta function](https://ncatlab.org/nlab/show/Euler+beta+function). It says: “B(x,y) = ∫₀¹ tˣ⁻¹ (1 − t)ʸ⁻¹ dt = Γ(x)Γ(y)/Γ(x + y)”

**Sources:** none listed.

### Defining beta as a gamma quotient makes beta products telescope

**Remember:** For x, y &gt; 0, the beta function B(x, y) is defined as the gamma quotient Γ(x)Γ(y)/Γ(x + y).

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For positive x and y, define Β(x, y) as the gamma quotient Γ(x)Γ(y)/Γ(x + y).

**Problem.** For positive x, y, z, Β(x, y)Β(x + y, z) = Β(x, y + z)Β(y, z).

**How the definition helps.** Each side becomes Γ(x)Γ(y)Γ(z)/Γ(x + y + z) after the middle gamma factor cancels (our own). With Euler’s integral, the identity needs a change of variables in a double integral. The work moves to the theorem that the quotient equals Euler’s integral.

**Paper or page:** [Beta Function expressed using Gamma Functions](https://proofwiki.org/wiki/Beta_Function_expressed_using_Gamma_Functions). It says: “Β(x, y) = Γ(x) Γ(y)/Γ(x + y)”

**Sources:** none listed.

### Defining beta by gamma quotients gives its recurrence at once

**Remember:** For positive x and y, B(x, y) is defined as the gamma quotient Γ(x)Γ(y)/Γ(x + y).

*True by definition. Confidence: medium.* MSC 33B15 (Gamma, beta and polygamma functions), 26A42. arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For x, y &gt; 0, define B(x, y) as the gamma quotient Γ(x)Γ(y)/Γ(x + y).

**Problem.** For x, y &gt; 0, B(x + 1, y) = x B(x, y)/(x + y).

**How the definition helps.** Raising x by one raises the arguments of Γ(x) and Γ(x + y) by one (our own). The gamma recurrence Γ(s + 1) = sΓ(s) then multiplies the numerator by x and the denominator by x + y.

**Wikipedia:** [Beta function](https://en.wikipedia.org/wiki/Beta_function). It says: “Β(z₁,z₂) = Γ(z₁)Γ(z₂)/Γ(z₁ + z₂)”

**Sources:** none listed.

### Euler’s limit definition gives Γ(x + 1) = xΓ(x) at every non-pole

**Remember:** For complex x ∉ {0, −1, −2, …}, Euler's Γ(x) is the limit as k → ∞ of k! kˣ⁻¹/\[x(x + 1)⋯(x + k − 1)\].

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For complex x other than 0, −1, −2, …, Euler defines Γ(x) as the limit, as k → ∞, of k! kˣ⁻¹/\[x(x + 1)⋯(x + k − 1)\].

**Problem.** For every complex x other than 0, −1, −2, …, Γ(x + 1) = xΓ(x).

**How the definition helps.** The finite expression at x + 1 is the one at x times kx/(x + k), and this factor tends to x (our own proof). The work lies in showing that the limit exists and equals the gamma integral on the right half-plane.

**nLab:** [Gamma function](https://ncatlab.org/nlab/show/Gamma+function). It says: “the Gamma function satisfies the following translation formula”

**Sources:** none listed.

### Log convexity gives Gauss's gamma multiplication law

**Remember:** Γ is the unique positive log-convex function on (0, ∞) satisfying Γ(1) = 1 and Γ(x + 1) = xΓ(x).

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Define Γ as the only positive function on (0, ∞) with convex logarithm, Γ(1) = 1 and Γ(x + 1) = xΓ(x). So any positive log-convex function with this recurrence is a constant multiple of Γ.

**Problem.** Fix an integer m ≥ 2 and a real number x &gt; 0. The product of Γ((x + j)/m) for j = 0,…,m − 1 equals (√(2π))ᵐ⁻¹ m⁽½⁻ˣ⁾ Γ(x).

**How the definition helps.** Multiplied by mˣ, the product is positive and log-convex and satisfies the recurrence, so it is a constant multiple of Γ (our own proof). Shifting x by one cancels all but two gamma factors and multiplies it by x. Stirling’s formula supplies the constant.

**nLab:** [Gamma function](https://ncatlab.org/nlab/show/Gamma+function). It says: “\\prod<sub>j=0</sub><sup>N-1</sup> \\Gamma\\left(z+\\tfrac{j}{N}\\right) = (2\\pi)<sup>{\\tfrac{1}{2}</sup>(N-1)} \\cdot N<sup>{\\tfrac{1}{2}-Nz}</sup> \\cdot \\Gamma(Nz).”

**Sources:** none listed.

### Shifting the gamma integral exposes its poles and residues

**Remember:** For Re z &gt; 0, Γ(z) = ∫₀<sup>∞</sup> tᶻ⁻¹ exp(−t) dt; for z ∉ {0, −1, …}, Γ(z) = Γ(z + m)/\[z(z + 1)⋯(z + m − 1)\] with m ≥ 1 and Re(z + m) &gt; 0.

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For Re z &gt; 0, Γ(z) = ∫₀<sup>∞</sup> tᶻ⁻¹ exp(−t) dt. Elsewhere, Γ(z) is Γ(z + m) divided by z(z + 1)⋯(z + m − 1), for any positive integer m with Re(z + m) &gt; 0. This defines Γ(z) except where a factor vanishes.

**Problem.** The only poles of Γ are at −n for integers n ≥ 0, and all are simple. The residue at −n is (−1)ⁿ/n!.

**How the definition helps.** Near −n, take m = n + 1, so that only the factor z + n vanishes (our own). The numerator tends to Γ(1) = 1, and the other factors tend to (−1)ⁿn! (our own). The work is to prove the integral is analytic and that different shifts agree, by the recurrence.

**Paper or page:** [Residue of Gamma Function](https://proofwiki.org/wiki/Residue_of_Gamma_Function). It says: “Res Γ(−n) = (−1)ⁿ/n!”

**Sources:** none listed.

### The beta integral evaluates powers of sine and cosine

**Remember:** For x, y &gt; 0, the beta function is B(x, y) = ∫₀¹ tˣ⁻¹(1 − t)ʸ⁻¹ dt.

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For x, y &gt; 0, the beta function B(x,y) = ∫₀¹ tˣ⁻¹(1 − t)ʸ⁻¹ dt integrates a power of t times a power of 1 − t.

**Problem.** For p, q &gt; −1, the integral over \[0, π/2\] of sin θ to the power p times cos θ to the power q equals ½B((p + 1)/2, (q + 1)/2).

**How the definition helps.** With t = sin²θ, the two powers become powers of sine and cosine, since 1 − t = cos²θ and dt = 2 sin θ cos θ dθ. Matching exponents gives x = (p + 1)/2 and y = (q + 1)/2 (our own).

**nLab:** [Euler beta function](https://ncatlab.org/nlab/show/Euler+beta+function). It says: “B(x,y) = ∫₀¹ tˣ⁻¹ (1 − t)ʸ⁻¹ dt = Γ(x)Γ(y)/Γ(x + y)”

**Sources:** none listed.

### The beta integral makes two shifted values add back

**Remember:** For x, y &gt; 0, the beta function B(x, y) is defined as ∫₀¹ tˣ⁻¹(1 − t)ʸ⁻¹ dt.

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For x, y &gt; 0, the beta function is B(x,y) = ∫₀¹ tˣ⁻¹(1 − t)ʸ⁻¹ dt.

**Problem.** For positive x and y, B(x + 1,y) + B(x,y + 1) = B(x,y).

**How the definition helps.** Raising x by one multiplies the integrand by t, and raising y by one multiplies it by 1 − t. Since t + (1 − t) = 1, the two integrals add to B(x,y).

**Paper or page:** [Beta Function of x+1 with y plus Beta Function of x with y+1](https://proofwiki.org/wiki/Beta_Function_of_x+1_with_y_plus_Beta_Function_of_x_with_y+1). It says: “Β(x + 1,y) + Β(x,y + 1) = Β(x,y)”

**Sources:** none listed.

### The gamma integral gives its half value from the Gaussian

**Remember:** For x &gt; 0, the gamma function is defined by the integral Γ(x) = ∫₀<sup>∞</sup> tˣ⁻¹ exp(−t) dt.

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For x &gt; 0, Γ(x) = ∫₀<sup>∞</sup> tˣ⁻¹ exp(−t) dt.

**Problem.** Γ(½) = √π.

**How the definition helps.** At x = ½ the integrand is exp(−t)/√t, and t = u² cancels the root, giving Γ(½) = 2∫₀<sup>∞</sup> exp(−u²) du (our own). The Gaussian integral then gives √π, for example by squaring it and using polar coordinates (our own).

**Paper or page:** [Gamma Function of One Half](https://proofwiki.org/wiki/Gamma_Function_of_One_Half). It says: “Γ(½) = √π”

**Sources:** none listed.

### The gamma integral makes its logarithm convex

**Remember:** For x &gt; 0, Γ(x) is the integral ∫₀<sup>∞</sup> tˣ⁻¹ exp(−t) dt, whose integrand is exponential in x.

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For x &gt; 0, Γ(x) = ∫₀<sup>∞</sup> tˣ⁻¹ exp(−t) dt, an integral of the functions tˣ⁻¹ = exp((x − 1) ln t), which are exponential in x.

**Problem.** The logarithm of Γ is convex on (0,∞). Its graph lies below every line segment joining two points on the graph.

**How the definition helps.** At a weighted average λx + (1 − λ)y, the integrand is the product of the x and y integrands raised to the powers λ and 1 − λ. Hölder’s inequality then bounds Γ(λx + (1 − λ)y) by Γ(x) to the power λ times Γ(y) to the power 1 − λ. Taking logarithms gives convexity.

**Paper or page:** [Log of Gamma Function is Convex on Positive Reals](https://proofwiki.org/wiki/Log_of_Gamma_Function_is_Convex_on_Positive_Reals). It says: “Then the composite mapping ln ∘ Γ is a convex function.”

**Sources:**

- [Walter Rudin, Principles of Mathematical Analysis, third edition (1976), Theorem 8.18(c).](https://www.lehman.edu/faculty/rbettiol/lehman_teaching/2020mat320/baby_Rudin.pdf)

### The gamma product rules out zeros of gamma

**Remember:** For all complex z, 1/Γ(z) is z exp(γz) times the product over n ≥ 1 of (1 + z/n)exp(−z/n), where γ is the Euler–Mascheroni constant.

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Define 1/Γ(z) by the Weierstrass product z exp(γz) times the product over n ≥ 1 of (1 + z/n)exp(−z/n), which is finite at every complex z. Here γ is the Euler–Mascheroni constant.

**Problem.** The gamma function has no zeros wherever it is defined in the complex plane.

**How the definition helps.** Wherever Γ is defined, it is 1 over a finite nonzero value of this product, so it cannot vanish. The work is to prove that the product converges and agrees with 1 over Euler’s integral on the right half-plane (our own).

**Paper or page:** [Zeroes of Gamma Function](https://proofwiki.org/wiki/Zeroes_of_Gamma_Function). It says: “The Gamma function is never equal to 0.”

**Sources:** none listed.

### The gamma quotient makes beta symmetric

**Remember:** For x, y &gt; 0, the beta function B(x, y) is the gamma quotient Γ(x)Γ(y)/Γ(x + y).

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For x, y &gt; 0, define B(x,y) as the gamma quotient Γ(x)Γ(y)/Γ(x + y).

**Problem.** For positive x and y, B(x,y) = B(y,x).

**How the definition helps.** Swapping x and y swaps the two factors of the numerator and leaves x + y unchanged. With Euler’s integral ∫₀¹ tˣ⁻¹(1 − t)ʸ⁻¹ dt instead, identifying the two definitions needs a double integral (our own).

**Paper or page:** [Commutativity of Parameters of Beta Function](https://proofwiki.org/wiki/Commutativity_of_Parameters_of_Beta_Function). It says: “Β(x,y) = Β(y,x)”

**Sources:** none listed.

### The logarithmic gamma derivative extends the harmonic recurrence

**Remember:** For x ≥ 0, H(x) is γ + Γ′(x + 1)/Γ(x + 1), the logarithmic derivative of Γ at x + 1 shifted by Euler–Mascheroni's γ.

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions), 39B22. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For x ≥ 0, define H(x) = γ + Γ′(x + 1)/Γ(x + 1), the logarithmic derivative of the gamma function at x + 1 shifted by the Euler–Mascheroni constant γ.

**Problem.** The extension satisfies H(x+1)−H(x) = 1/(x+1) for all x ≥ 0. It agrees with the harmonic numbers at every nonnegative integer.

**How the definition helps.** Differentiating log Γ(t + 1) = log t + log Γ(t) turns the gamma recurrence into H(x + 1) − H(x) = 1/(x + 1) (our own). Since Γ(1) = 1 and Γ′(1) = −γ, H(0) = 0. The recurrence then gives every harmonic number.

**Paper or page:** [Extension of Harmonic Number to Non-Integer Argument](https://proofwiki.org/wiki/Extension_of_Harmonic_Number_to_Non-Integer_Argument). It says: “H(x) = γ + Γ′(x+1)/Γ(x+1)”

**Sources:** none listed.

### The polygamma integral fixes signs

**Remember:** For x &gt; 0 and integer n ≥ 1, the polygamma function is ψₙ(x) = −∫₀¹ uˣ⁻¹(log u)ⁿ/(1 − u) du.

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For x &gt; 0 and an integer n ≥ 1, the polygamma function is ψₙ(x) = −∫₀¹ uˣ⁻¹(log u)ⁿ/(1 − u) du.

**Problem.** For each integer n ≥ 1, f(x) = (−1)ⁿ⁺¹ψₙ(x) is completely monotone on x &gt; 0. Its kth derivative has sign (−1)ᵏ for every integer k ≥ 0.

**How the definition helps.** The integrand of f is uˣ⁻¹\|log u\|ⁿ/(1 − u) ≥ 0, and each derivative adds a factor log u ≤ 0 (our own). Integrable bounds on compact x-intervals justify differentiating under the integral (our own). The main work is to match the integral to the corresponding derivative of log Γ (our own).

**Paper or page:** [Integral Form of Polygamma Function/Corollary](https://proofwiki.org/wiki/Integral_Form_of_Polygamma_Function/Corollary). It says: “ψₙ(z) = −∫₀¹ uᶻ⁻¹ (ln u)ⁿ/(1 − u) du”

**Sources:** none listed.

### Working with 1/Γ gives a gamma product formula with no exceptions

**Remember:** The reciprocal gamma function R is 1/Γ extended by 0 at the poles 0, −1, −2, … of Γ, making R entire.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CV. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The reciprocal gamma function R is 1/Γ, extended by the value zero at the poles 0, −1, −2, …, which makes it entire.

**Problem.** For every complex z, R(z) equals z exp(γz) times the product over n ≥ 1 of (1 + z/n)exp(−z/n), with γ the Euler–Mascheroni constant. Also R(z)R(1 − z) = sin(πz)/π for every z (our own).

**How the definition helps.** Working with R removes the poles, so both formulas hold with no exceptions. The Weierstrass product gives the first identity, zeros included. Euler’s reflection formula gives the second away from integers, and continuity extends it (our own explanation).

**Wikipedia:** [Reciprocal gamma function](https://en.wikipedia.org/wiki/Reciprocal_gamma_function). It says: “Since the gamma function is meromorphic and nonzero everywhere in the complex plane, its reciprocal is an entire function.”

**Sources:** none listed.

### Poisson arrival times make the regularized incomplete gamma a Poisson probability

**Remember:** For integer n ≥ 1 and x ≥ 0, regularized incomplete gamma Q(n, x) is the probability the nth rate-one Poisson arrival comes after time x.

*True by definition.* MSC 33B20 (Incomplete beta and gamma functions (error functions, probability integral, Fresnel integrals)), 60G55. arXiv math.CA, math.PR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let n be a positive integer and x ≥ 0. Define the regularized incomplete gamma function Q(n, x) as the probability that the nth arrival of a rate-one Poisson process comes after time x.

**Problem.** For each positive integer n and x ≥ 0, Q(n, x) equals the probability that a Poisson variable with mean x is less than n.

**How the definition helps.** The nth arrival comes after time x exactly when fewer than n arrivals have happened by time x (our own). That count is Poisson with mean x, so the probabilities agree. The work moves to showing that the nth arrival time has density tⁿ⁻¹exp(−t)/(n − 1)!, which matches the integral definition (our own).

**Wikipedia:** [Incomplete gamma function](https://en.wikipedia.org/wiki/Incomplete_gamma_function). It says: “When s is an integer, Q(s + 1, λ) is the cumulative distribution function for Poisson random variables”

**Sources:** none listed.

### Reversing the interval complements incomplete beta

**Remember:** For a, b &gt; 0 and 0 ≤ x ≤ 1, the regularized incomplete beta Iₓ(a, b) is the fraction of ∫₀¹ tᵃ⁻¹(1 − t)ᵇ⁻¹ dt lying over \[0, x\].

*True by definition.* MSC 33B20 (Incomplete beta and gamma functions (error functions, probability integral, Fresnel integrals)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a, b &gt; 0 and 0 ≤ x ≤ 1. The regularized incomplete beta function Iₓ(a,b) is the fraction of the beta integral ∫₀¹ tᵃ⁻¹(1 − t)ᵇ⁻¹ dt that lies over \[0, x\].

**Problem.** For 0 ≤ x ≤ 1, the two fractions satisfy Iₓ(a,b) + I₁₋ₓ(b,a) = 1.

**How the definition helps.** Substituting t ↦ 1 − t swaps a and b, maps the leftover piece \[x, 1\] onto \[0, 1 − x\], and keeps the total integral (our own). So I₁₋ₓ(b,a) is the fraction over \[x, 1\], and the two fractions add to 1.

**Wikipedia:** [Beta function](https://en.wikipedia.org/wiki/Beta_function). It says: “Iₓ(a,b) = 1 − I₁₋ₓ(b,a)”

**Sources:** none listed.

### Even powers give dilogarithm duplication

**Remember:** For \|z\| &lt; 1, the dilogarithm Li₂(z) is the sum over n ≥ 1 of zⁿ/n².

*True by definition.* MSC 33B30 (Higher logarithm functions). arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For \|z\| &lt; 1, the dilogarithm Li₂(z) is the sum over n ≥ 1 of zⁿ/n².

**Problem.** For \|z\| &lt; 1, Li₂(z) + Li₂(−z) = ½ Li₂(z²).

**How the definition helps.** Adding the series at z and −z cancels the odd powers and doubles the even ones (our own). The term z²ⁿ gets 2/(2n)² = 1/(2n²), which is half the nth term of Li₂(z²) (our own).

**nLab:** [dilogarithm](https://ncatlab.org/nlab/show/dilogarithm). It says: “Euler's dilogarithm is a complex-valued function Li₂ given by the series”

**Paper or page:** [Dilogarithm of Square](https://proofwiki.org/wiki/Dilogarithm_of_Square). It says: “Li₂(z) + Li₂(−z) = ½ Li₂(z²)”

**Sources:** none listed.

### Differentiating Gauss’s series shifts parameters

**Remember:** For \|z\| &lt; 1 and c ∉ {0, −1, …}, Gauss's ₂F₁(a, b; c; z) sums (a)ₙ(b)ₙ zⁿ / ((c)ₙ n!) over n ≥ 0 using rising factorials.

*True by definition.* MSC 33C05 (Classical hypergeometric functions, \_2F<sub>1</sub>). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For \|z\| &lt; 1 and c not a nonpositive integer, ₂F₁(a,b;c;z) is the power series with coefficient (a)ₙ(b)ₙ/((c)ₙ n!) at degree n. Here (a)ₙ = a(a + 1)⋯(a + n − 1), with (a)₀ = 1, so (a)ₙ = a·(a + 1)ₙ₋₁.

**Problem.** For \|z\| &lt; 1 and c not a nonpositive integer, the derivative of ₂F₁(a,b;c;z) is (ab/c) ₂F₁(a+1,b+1;c+1;z).

**How the definition helps.** Differentiating zⁿ/n! gives zⁿ⁻¹/(n − 1)!, and each rising product splits off its first factor (our own). Pulling out a, b and c leaves ab/c times the series for ₂F₁(a + 1, b + 1; c + 1; z).

**Paper or page:** [Derivative of Gaussian Hypergeometric Function](https://proofwiki.org/wiki/Derivative_of_Gaussian_Hypergeometric_Function). It says: “dF(a,b;c;x)/dx = (ab/c) F(a+1,b+1;c+1;x)”

**Sources:** none listed.

### Euler’s integral gives Gauss summation

**Remember:** For real a, c &gt; b &gt; 0, and convergent real z ≤ 1, Euler's ₂F₁(a, b; c; z) averages (1 − zt)⁻ᵃ using density proportional to tᵇ⁻¹(1 − t)ᶜ⁻ᵇ⁻¹ on (0, 1).

*True by definition.* MSC 33C05 (Classical hypergeometric functions, \_2F<sub>1</sub>). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For real a and c &gt; b &gt; 0, Euler’s integral defines ₂F₁(a,b;c;z) as an average of (1 − zt)⁻ᵃ over t in (0,1). The average uses the density proportional to tᵇ⁻¹(1 − t)ᶜ⁻ᵇ⁻¹, for real z ≤ 1 where the integral converges.

**Problem.** Take real a, b and c with c &gt; b &gt; 0 and c − a − b &gt; 0. Then ₂F₁(a,b;c;1) = Γ(c)Γ(c − a − b)/(Γ(c − a)Γ(c − b)).

**How the definition helps.** At z = 1, the factor (1 − t)⁻ᵃ merges with the density’s power of 1 − t, so the average becomes B(b, c − a − b)/B(b, c − b) (our own). The identity B(u,v) = Γ(u)Γ(v)/Γ(u + v) gives the formula. The remaining work identifies the integral with the series and justifies the limit at one.

**Paper or page:** [Gauss's Hypergeometric Theorem](https://proofwiki.org/wiki/Gauss's_Hypergeometric_Theorem), [Euler's Integral Representation of Hypergeometric Function](https://proofwiki.org/wiki/Euler's_Integral_Representation_of_Hypergeometric_Function). It says: “F(a,b;c;1) = Γ(c)Γ(c − a − b)/(Γ(c − a)Γ(c − b))”

**Sources:** none listed.

### Bessel functions of the second kind restore independence at integers

**Remember:** The second-kind Bessel function Y(ν, x) is \[cos(πν)J(ν, x) − J(−ν, x)\]/sin(πν) for noninteger ν, and its limit in ν at integers.

*Rules out counterexamples.* MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>). arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For noninteger ν, the Bessel function of the second kind is Y(ν,x) = \[cos(πν)J(ν,x) − J(−ν,x)\]/sin(πν), where J is the first-kind Bessel function. At integer ν, take the limit in ν.

**Problem.** For every real ν, J(ν,x) and Y(ν,x) are independent solutions of Bessel's equation on x &gt; 0. Neither is a constant multiple of the other.

**How the definition helps.** This choice makes the Wronskian JY′ − J′Y equal 2/(πx) for every ν (our own). The Wronskian is never zero, so J and Y are independent for every ν, integers included (our own argument). At integer orders J(−n,x) = (−1)ⁿJ(n,x), so the pair J(ν,x), J(−ν,x) fails there. The work lies in the Wronskian formula and the limit in ν.

**Wikipedia:** [Bessel function](https://en.wikipedia.org/wiki/Bessel_function). It says: “This means that the two solutions are no longer linearly independent.”

**Sources:** none listed.

### One generating function gives the Bessel order recurrence

**Remember:** For integer n, the Bessel function Jₙ(x) is the coefficient of tⁿ in the Laurent expansion of exp((x/2)(t − 1/t)).

*True by definition.* MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For integer n, Jₙ(x) is the coefficient of tⁿ in the Laurent expansion of the generating function exp((x/2)(t − 1/t)).

**Problem.** For integer n and real x, 2nJₙ(x) = x\[Jₙ₋₁(x) + Jₙ₊₁(x)\].

**How the definition helps.** Applying t times the t derivative multiplies the generating function by (x/2)(t + 1/t) and multiplies the coefficient of tⁿ by n (our own). Comparing coefficients gives nJₙ = (x/2)(Jₙ₋₁ + Jₙ₊₁) (our own). The work is to justify termwise differentiation and identify the coefficients with the Bessel series (our own).

**Paper or page:** [Recurrence Formula for Bessel Function of the First Kind](https://proofwiki.org/wiki/Recurrence_Formula_for_Bessel_Function_of_the_First_Kind). It says: “Jₙ₊₁(x) = (2n/x)Jₙ(x) − Jₙ₋₁(x)”

**Sources:**

- [E. T. Whittaker and G. N. Watson, A Course of Modern Analysis, chapter XVII, “Bessel Functions,” pp. 355–385.](https://doi.org/10.1017/CBO9780511608759.018)

### The Bessel generating function expands a plane wave

**Remember:** For integer n, Jₙ(x) is the tⁿ coefficient, allowing negative powers, in the Laurent expansion of exp((x/2)(t − 1/t)).

*True by definition.* MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For integer n, Jₙ(x) is the coefficient of tⁿ, with negative powers allowed, in the Laurent expansion of exp((x/2)(t − 1/t)).

**Problem.** For real x and θ, exp(ix cos θ) is the sum of iⁿJₙ(x) exp(inθ) over all integers n. Here i² = −1.

**How the definition helps.** Setting t = i exp(iθ) gives t − 1/t = 2i cos θ, so the generating function becomes exp(ix cos θ) (our own). Each tⁿ becomes iⁿexp(inθ), which gives the stated sum (our own). The work is to identify the coefficients with Bessel solutions and show absolute convergence on \|t\| = 1 (our own).

**Wikipedia:** [Bessel function](https://en.wikipedia.org/wiki/Bessel_function). It says: “Another important relation for integer orders is the Jacobi–Anger expansion”

**Sources:** none listed.

### The Bessel generating function gives J₋ₙ = (−1)ⁿJₙ by one substitution

**Remember:** For integer n, Jₙ(x) is the tⁿ coefficient in the Laurent series of exp((x/2)(t − 1/t)), which is invariant under t ↦ −1/t.

*True by definition. Confidence: medium.* MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For integer n, Jₙ(x) is the coefficient of tⁿ, with negative powers allowed, in the Laurent series of exp((x/2)(t − 1/t)). This function does not change when t is replaced by −1/t.

**Problem.** For every integer n, J₋ₙ(x) = (−1)ⁿJₙ(x).

**How the definition helps.** Replacing t by −1/t sends tⁿ to (−1)ⁿt⁻ⁿ, so comparing coefficients gives J₋ₙ = (−1)ⁿJₙ (our own). From the series definition, one must instead show the first n terms vanish because 1/Γ is zero at nonpositive integers. The work moves to showing the coefficients equal the series, by multiplying the series for exp(xt/2) and exp(−x/(2t)).

**Wikipedia:** [Bessel function](https://en.wikipedia.org/wiki/Bessel_function). It says: “is often defined via a Laurent series for a generating function:”

**Sources:** none listed.

### The Bessel integral gives a uniform bound of one

**Remember:** For integer n, the Bessel function Jₙ(x) is the average of cos(nθ − x sin θ) over θ ∈ \[0, π\].

*True by definition.* MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For integer n, Jₙ(x) is the average of cos(nθ − x sin θ) over θ in \[0, π\], an average of values between −1 and 1.

**Problem.** For every integer n and real x, \|Jₙ(x)\| ≤ 1.

**How the definition helps.** An average of values in \[−1, 1\] stays in \[−1, 1\]. The work is to identify this average with the Bessel power series, by the integral representation theorem (our own).

**Paper or page:** [Integral Representation of Bessel Function of the First Kind/Integer Order](https://proofwiki.org/wiki/Integral_Representation_of_Bessel_Function_of_the_First_Kind/Integer_Order). It says: “Jₙ(x) = (1/π) ∫₀ to π cos(nθ − x sin θ) dθ”

**Sources:**

- [E. T. Whittaker and G. N. Watson, A Course of Modern Analysis, chapter XVII, “Bessel Functions,” pp. 355–385.](https://doi.org/10.1017/CBO9780511608759.018)

### The Bessel series turns order one half into sine

**Remember:** The first-kind Bessel function of order ½ is the sum over m ≥ 0 of (−1)ᵐ(x/2) to the power 2m + ½ divided by m! Γ(m + 3/2).

*True by definition.* MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>), 33B15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The first-kind Bessel function of order ½ is the sum over m ≥ 0 of (−1)ᵐ(x/2) to the power 2m + ½, divided by m! Γ(m + 3/2). Its gamma values at half integers are rational multiples of √π (our own).

**Problem.** For x &gt; 0, the first-kind Bessel function of order ½ equals √(2/(πx)) sin x.

**How the definition helps.** Using Γ(½) = √π and Γ(s + 1) = sΓ(s) gives m! Γ(m + 3/2) = (2m + 1)! √π/2²ᵐ⁺¹ (our own). So the coefficient of x to the power 2m + ½ is (−1)ᵐ√(2/π)/(2m + 1)!, which is √(2/(πx)) times the sine series (our own).

**Wikipedia:** [Bessel function](https://en.wikipedia.org/wiki/Bessel_function). It says: “There are simple closed-form expressions for the Bessel functions of half-integer order in terms of the standard trigonometric functions”

**Sources:**

- [E. T. Whittaker and G. N. Watson, A Course of Modern Analysis, chapter XVII, “Bessel Functions,” pp. 355–385.](https://doi.org/10.1017/CBO9780511608759.018)

### Weighted differentiation lowers Bessel order

**Remember:** For integer n ≥ 0, the Bessel function Jₙ(x) is the everywhere convergent sum over m ≥ 0 of (−1)ᵐ(x/2)²ᵐ⁺ⁿ/(m!(m + n)!).

*True by definition.* MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For an integer n ≥ 0, the Bessel function Jₙ(x) is the everywhere convergent series of (−1)ᵐ(x/2)²ᵐ⁺ⁿ/(m!(m+n)!) over m ≥ 0. Multiplied by xⁿ, each term is a constant times the power x²ᵐ⁺²ⁿ divided by (m+n)!.

**Problem.** For integers n ≥ 1, the derivative of xⁿJₙ(x) equals xⁿJₙ₋₁(x).

**How the definition helps.** Differentiating x²ᵐ⁺²ⁿ brings down 2(m+n), which cancels against (m+n)! to leave (m+n−1)! (our own). The result is, term by term, the series for xⁿJₙ₋₁(x). Termwise differentiation is valid because the series converges everywhere.

**Paper or page:** [Derivative of x<sup>n</sup> by Bessel Function of the First Kind of Order n of x](https://proofwiki.org/wiki/Derivative_of_x^n_by_Bessel_Function_of_the_First_Kind_of_Order_n_of_x), [Series Expansion of Bessel Function of the First Kind](https://proofwiki.org/wiki/Series_Expansion_of_Bessel_Function_of_the_First_Kind). It says: “d(xⁿ Jₙ(x))/dx = xⁿ Jₙ₋₁(x)”

**Sources:** none listed.

### Chebyshev angles give the derivative

**Remember:** For integer n ≥ 1 and 0 &lt; θ &lt; π, the Chebyshev polynomials satisfy Tₙ(cos θ) = cos(nθ) and Uₙ₋₁(cos θ) = sin(nθ)/sin θ.

*True by definition.* MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For an integer n ≥ 1 and 0 &lt; θ &lt; π, the Chebyshev polynomial Tₙ is the polynomial with Tₙ(cos θ) = cos(nθ). The Chebyshev polynomial of the second kind Uₙ₋₁ is the polynomial with Uₙ₋₁(cos θ) = sin(nθ)/sin θ.

**Problem.** For n ≥ 1, the derivative of Tₙ is n Uₙ₋₁.

**How the definition helps.** Differentiate Tₙ(cos θ) = cos(nθ) in θ: the chain rule gives sin θ·Tₙ′(cos θ) = n sin(nθ), so Tₙ′(cos θ) = nUₙ₋₁(cos θ) (our own). Two polynomials that agree on (−1,1) are equal, so the identity holds for every x (our own).

**Wikipedia:** [Chebyshev polynomials](https://en.wikipedia.org/wiki/Chebyshev_polynomials). It says: “dTₙ/dx = n Uₙ₋₁”

**Sources:** none listed.

### Derivatives give preceding Hermite polynomials

**Remember:** The Hermite polynomial Hₙ(x) is n! times the coefficient of tⁿ in exp(2tx − t²).

*True by definition.* MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Hermite polynomial Hₙ(x) is n! times the coefficient of tⁿ in the generating function exp(2tx − t²), a function whose x-derivative is 2t times itself.

**Problem.** For n ≥ 1, the derivative of the nth Hermite polynomial is 2n times the preceding polynomial.

**How the definition helps.** Differentiating the generating function in x multiplies it by 2t, which moves every coefficient up one power of t (our own). Comparing coefficients of tⁿ gives Hₙ′/n! = 2Hₙ₋₁/(n−1)!, so Hₙ′ = 2nHₙ₋₁.

**Paper or page:** [Generating Function for Hermite Polynomials](https://proofwiki.org/wiki/Generating_Function_for_Hermite_Polynomials), [Recurrence Formula for Hermite Polynomials using Derivative](https://proofwiki.org/wiki/Recurrence_Formula_for_Hermite_Polynomials_using_Derivative). It says: “dHₙ(x)/dx = 2n Hₙ₋₁(x)”

**Sources:** none listed.

### Rodrigues's derivatives make Legendre polynomials orthogonal

**Remember:** The Legendre polynomial Pₙ is the nth derivative of (x² − 1)ⁿ divided by 2ⁿn!, where (x² − 1)ⁿ has order-n zeros at ±1.

*True by definition.* MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** By Rodrigues's formula, the Legendre polynomial Pₙ is the nth derivative of (x² − 1)ⁿ divided by 2ⁿn!. Since (x² − 1)ⁿ has zeros of order n at ±1, all its derivatives of order below n vanish at both endpoints.

**Problem.** The integral of a Legendre polynomial times any lower-degree polynomial over \[−1,1\] is zero.

**How the definition helps.** Integrate by parts n times to move every derivative onto the lower-degree polynomial q (our own). The boundary terms vanish because the derivatives of (x² − 1)ⁿ of order below n are zero at ±1 (our own). The nth derivative of q is zero, so the integral is zero.

**nLab:** [Legendre polynomial](https://ncatlab.org/nlab/show/Legendre+polynomial). It says: “The Legendre polynomials form a complete system of orthogonal polynomials on the interval \[−1,1\]”

**Sources:** none listed.

### Rodrigues's formula reduces the Legendre norm to one beta integral

**Remember:** The Legendre polynomial Pₙ is the nth derivative of (x² − 1)ⁿ divided by 2ⁿn!, with leading coefficient (2n)!/(2ⁿ(n!)²).

*True by definition.* MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** By Rodrigues's formula, the Legendre polynomial Pₙ is the nth derivative of (x² − 1)ⁿ divided by 2ⁿn!. So (x² − 1)ⁿ vanishes to order n at ±1, and Pₙ has leading coefficient (2n)!/(2ⁿ(n!)²).

**Problem.** The integral of the square of the degree n Legendre polynomial over \[−1,1\] equals 2/(2n + 1).

**How the definition helps.** Write one copy of Pₙ by Rodrigues's formula and integrate by parts n times; the boundary terms vanish at ±1 (our own). The nth derivative of the other copy is the constant n! times its leading coefficient. What remains is a multiple of the integral of (1 − x²)ⁿ, which t = (1 + x)/2 turns into a beta integral.

**Paper or page:** [Length of Legendre Polynomial](https://proofwiki.org/wiki/Length_of_Legendre_Polynomial). It says: “‖Pₙ(x)‖ := √(2/(2n + 1))”

**Sources:** none listed.

### Rodrigues’s formula makes Hermite polynomials orthogonal by integration by parts

**Remember:** The nth Hermite polynomial Hₙ(x) is (−1)ⁿ exp(x²/2) times the nth derivative of the Gaussian exp(−x²/2).

*True by definition.* MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** By Rodrigues’s formula, the nth Hermite polynomial is Hₙ(x) = (−1)ⁿ exp(x²/2) times the nth derivative of exp(−x²/2). So the weight exp(−x²/2) times Hₙ is exactly ± the nth derivative of the Gaussian.

**Problem.** For the weight exp(−x²/2) on the real line, Hₙ is orthogonal to every polynomial q of degree below n.

**How the definition helps.** The weighted integral of Hₙ times q is ± the integral of q times the nth derivative of the Gaussian. Integration by parts n times moves every derivative onto q, and the boundary terms vanish because the Gaussian decays fast (our own). The nth derivative of q is zero, since q has degree below n.

**nLab:** [Hermite polynomial](https://ncatlab.org/nlab/show/Hermite+polynomial). It says: “where exp(−) denotes the exponential function and d/dxⁿ denotes the nth derivative with respect to x”

**Sources:** none listed.

### The cosine definition gives Chebyshev roots and bounds

**Remember:** For integer n ≥ 0, the Chebyshev polynomial Tₙ satisfies Tₙ(cos θ) = cos(nθ) for all real θ, with cos θ strictly decreasing on \[0, π\].

*True by definition.* MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)), 26C10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For each integer n ≥ 0, the Chebyshev polynomial Tₙ is the polynomial with Tₙ(cos θ) = cos(nθ) for every real θ. As θ runs over \[0,π\], x = cos θ runs once over \[−1,1\], strictly decreasing.

**Problem.** For n ≥ 1, Tₙ has the n distinct roots cos((2k − 1)π/(2n)), for k = 1, …, n, all between −1 and 1. Also \|Tₙ(x)\| ≤ 1 for every x between −1 and 1.

**How the definition helps.** Every value of Tₙ on \[−1,1\] is a cosine, so \|Tₙ\| ≤ 1 there. cos(nθ) vanishes at θ = (2k − 1)π/(2n) for k = 1, …, n, which give n distinct roots x = cos θ in (−1,1). The angle-addition formulas give Tₙ₊₁ = 2xTₙ − Tₙ₋₁, so Tₙ has degree n and no other roots.

**Wikipedia:** [Chebyshev polynomials](https://en.wikipedia.org/wiki/Chebyshev_polynomials). It says: “Using the trigonometric definition and the fact that cos((2k+1)π/2) = 0, one can show that the roots of Tₙ are”

**Sources:** none listed.

### The cosine definition makes Chebyshev polynomials compose by multiplying indices

**Remember:** For integer n ≥ 0, the Chebyshev polynomial Tₙ satisfies Tₙ(cos θ) = cos(nθ) for every real θ, multiplying the angle θ by n.

*True by definition.* MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For each integer n ≥ 0, the Chebyshev polynomial Tₙ is the polynomial with Tₙ(cos θ) = cos(nθ) for every real θ. In the coordinate x = cos θ, it multiplies the angle by n.

**Problem.** For nonnegative integers m and n, Tₘ(Tₙ(x)) = Tₘₙ(x) for every real x.

**How the definition helps.** Multiplying the angle by n and then by m multiplies it by mn: Tₘ(Tₙ(cos θ)) = Tₘ(cos(nθ)) = cos(mnθ) = Tₘₙ(cos θ). The two polynomials agree on \[−1,1\], so they are equal.

**Wikipedia:** [Chebyshev polynomials](https://en.wikipedia.org/wiki/Chebyshev_polynomials). It says: “The trigonometric definitions of Tₙ and Uₙ imply the composition or nesting properties: Tₘₙ(x) = Tₘ(Tₙ(x)),”

**Sources:** none listed.

### The generating function makes the Legendre recurrence a coefficient comparison

**Remember:** The Legendre polynomial Pₙ(x) is the tⁿ coefficient of G = (1 − 2xt + t²)⁻¹ᐟ², which satisfies (1 − 2xt + t²)∂G/∂t = (x − t)G.

*True by definition.* MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Legendre polynomial Pₙ(x) is the coefficient of tⁿ in the generating function G = (1 − 2xt + t²)⁻¹ᐟ². This function satisfies the first-order equation (1 − 2xt + t²)∂G/∂t = (x − t)G (our own).

**Problem.** For n ≥ 1, (n + 1)Pₙ₊₁(x) = (2n + 1)xPₙ(x) − nPₙ₋₁(x).

**How the definition helps.** Comparing coefficients of tⁿ in this equation gives the recurrence directly (our own). The left side gives (n+1)Pₙ₊₁ − 2nxPₙ + (n−1)Pₙ₋₁, and the right side gives xPₙ − Pₙ₋₁.

**nLab:** [Legendre polynomial](https://ncatlab.org/nlab/show/Legendre+polynomial). It says: “Alternatively they can be defined via a generating function:”

**Sources:** none listed.

### The Legendre generating function expands the point mass potential

**Remember:** The Legendre polynomial Pₙ(u) is the tⁿ coefficient of (1 − 2tu + t²)⁻¹ᐟ², the reciprocal distance for vectors of lengths 1 and t at angle cosine u.

*True by definition.* MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Legendre polynomial Pₙ(u) is the coefficient of tⁿ in (1 − 2tu + t²)⁻¹ᐟ². Here 1 − 2tu + t² is the squared distance from a unit vector to a vector of length t whose angle with it has cosine u (our own).

**Problem.** Let two points be at distances a and r from the origin with 0 &lt; a &lt; r. For their angle θ at the origin, their reciprocal distance equals the sum of Pₙ(cos θ)(a/r)ⁿ/r over n ≥ 0.

**How the definition helps.** By the cosine rule, the distance between the points is r√(1 − 2tu + t²) with t = a/r and u = cos θ (our own). Its reciprocal is the generating function divided by r, and the series converges because \|u\| ≤ 1 and 0 &lt; t &lt; 1.

**Wikipedia:** [Legendre polynomials](https://en.wikipedia.org/wiki/Legendre_polynomials). It says: “The left-hand side of the equation is the generating function for the Legendre polynomials.”

**Sources:** none listed.

### The Legendre generating function gives both endpoint values

**Remember:** The Legendre polynomial Pₙ(x) is the tⁿ coefficient of (1 − 2tx + t²)⁻¹ᐟ², whose radicand becomes (1 ∓ t)² at x = ±1.

*True by definition.* MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Legendre polynomial Pₙ(x) is the coefficient of tⁿ in (1 − 2tx + t²)⁻¹ᐟ². At x = ±1 the quantity under the root is the perfect square (1 ∓ t)² (our own).

**Problem.** The Legendre polynomial of degree n has value 1 at x = 1 and (−1) to power n at x = −1.

**How the definition helps.** At x = 1 the generating function is 1/(1 − t) = ∑tⁿ, so Pₙ(1) = 1 for every n (our own). At x = −1 it is 1/(1 + t) = ∑(−t)ⁿ, so Pₙ(−1) = (−1)ⁿ (our own).

**Paper or page:** [Particular Values of Legendre Polynomials/-1](https://proofwiki.org/wiki/Particular_Values_of_Legendre_Polynomials/-1). It says: “Pₙ(−1) = (−1)ⁿ”

**Sources:** none listed.

### Homogeneous harmonic polynomials give the spherical Laplacian eigenvalues

**Remember:** A spherical harmonic Y of degree ℓ is the unit-sphere restriction of a harmonic degree-ℓ homogeneous polynomial p in three variables, so p = r<sup>ℓ</sup> Y.

*True by definition.* MSC 33C55 (Spherical harmonics), 35J05. arXiv math.AP. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A spherical harmonic of degree ℓ is the restriction Y to the unit sphere of a suitable polynomial p in three variables. The polynomial p must be harmonic, Δp = 0, and homogeneous of degree ℓ. So p is the ℓth power of the radius r times Y.

**Problem.** On the two-dimensional unit sphere, the spherical Laplacian sends each spherical harmonic of degree ℓ to itself times −ℓ(ℓ + 1).

**How the definition helps.** In polar coordinates, Δ = ∂²/∂r² + (2/r)∂/∂r + (1/r²)Δ<sub>S</sub>, where Δ<sub>S</sub> is the spherical Laplacian (our own). On the ℓth power of r times Y, the radial part gives ℓ(ℓ + 1) times the (ℓ − 2)th power of r times Y (our own). Since Δp = 0, the spherical part must give −ℓ(ℓ + 1)Y (our own).

**Wikipedia:** [Spherical harmonics](https://en.wikipedia.org/wiki/Spherical_harmonics). It says: “spherical harmonics of degree ℓ are eigenfunctions of the Laplace–Beltrami operator with eigenvalue −ℓ(ℓ+1).”

**Sources:** none listed.

### The q-gamma product telescopes under shifts

**Remember:** For 0 &lt; q &lt; 1 and x &gt; 0, the q-gamma function is (1 − q)¹⁻ˣ times the product of (1 − qⁿ⁺¹)/(1 − qⁿ⁺ˣ) over n ≥ 0.

*True by definition.* MSC 33D05 (q-gamma functions, q-beta functions and integrals), 39A10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Fix 0 &lt; q &lt; 1 and x &gt; 0. The q-gamma function is (1 − q)¹⁻ˣ times the infinite product of (1 − qⁿ⁺¹)/(1 − qⁿ⁺ˣ) over n ≥ 0.

**Problem.** Increasing x by one multiplies the q-gamma function by (1−qˣ)/(1−q).

**How the definition helps.** Shifting x to x + 1 removes the denominator factor 1 − qˣ, so the product gains the factor 1 − qˣ (our own). The prefactor gains 1/(1 − q), which gives the stated ratio. Both products converge to nonzero limits, so the cancellation is valid.

**Wikipedia:** [q-gamma function](https://en.wikipedia.org/wiki/q-gamma_function). It says: “The q-gamma function satisfies the functional equation”

**Sources:** none listed.

### The q-gamma shift telescopes

**Remember:** For 0 &lt; q &lt; 1 and x &gt; 0, the q-gamma function Γ<sub>q</sub>(x) is (1 − q)¹⁻ˣ times the product of (1 − qⁿ⁺¹)/(1 − qⁿ⁺ˣ) over integers n ≥ 0.

*True by definition.* MSC 33D05 (q-gamma functions, q-beta functions and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Fix 0 &lt; q &lt; 1 and x &gt; 0. The q-gamma function Γ₍q₎(x) is (1 − q)¹⁻ˣ times the product of (1 − qⁿ⁺¹)/(1 − qⁿ⁺ˣ) over integers n ≥ 0.

**Problem.** For x &gt; 0, the q-gamma value at x + 1 is the value at x multiplied by (1 − qˣ)/(1 − q).

**How the definition helps.** Replacing x by x + 1 shifts the denominator factors one place, so the product loses only the denominator factor 1 − qˣ (our own). The prefactor contributes 1/(1 − q) (our own). Both products converge to nonzero limits, so the cancellation is valid (our own).

**Wikipedia:** [Q-gamma function](https://en.wikipedia.org/wiki/Q-gamma_function). It says: “Γ₍q₎(x+1) = (1−qˣ)/(1−q) Γ₍q₎(x) = \[x\]₍q₎ Γ₍q₎(x)”

**Sources:** none listed.

### A symmetric lattice sum makes the Weierstrass function even

**Remember:** For a lattice Λ generated over ℤ by two complex numbers of non-real ratio and z ∉ Λ, the Weierstrass function is ℘(z) = 1/z² + ∑(1/(z − λ)² − 1/λ²) over nonzero λ ∈ Λ.

*True by definition.* MSC 33E05 (Elliptic functions and integrals), 30D30. arXiv math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A lattice Λ is the set of all integer combinations of two complex numbers with non-real ratio. The Weierstrass function of Λ is ℘(z) = 1/z² + ∑(1/(z − λ)² − 1/λ²), summed over nonzero λ in Λ, for z outside Λ. The sum converges absolutely, and λ ↦ −λ maps the set of nonzero λ to itself.

**Problem.** The Weierstrass function satisfies ℘(−z) = ℘(z) off the lattice.

**How the definition helps.** Replacing z by −z turns the λ term into the −λ term, since 1/(−z − λ)² = 1/(z + λ)², and leaves 1/z² unchanged (our own). Absolute convergence allows this rearrangement (our own).

**Paper or page:** [Weierstrass's Elliptic Function is Even in z](https://proofwiki.org/wiki/Weierstrass's_Elliptic_Function_is_Even_in_z). It says: “That is, Weierstrass's elliptic function is even in z.”

**Sources:** none listed.

### Carlson’s first integral is symmetric

**Remember:** For x, y, z &gt; 0, Carlson’s first symmetric elliptic integral is half the integral from 0 to ∞ of 1/√((t + x)(t + y)(t + z)).

*True by definition.* MSC 33E05 (Elliptic functions and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For positive x, y and z, Carlson’s first symmetric elliptic integral is half the integral from 0 to ∞ of 1/√((t+x)(t+y)(t+z)). The three inputs enter only through this product.

**Problem.** Carlson’s first symmetric elliptic integral has the same value after any permutation of x, y and z.

**How the definition helps.** A product does not change when its factors trade places, so the integrand and the integral are unchanged under any permutation of x, y and z (our own).

**Wikipedia:** [Carlson symmetric form](https://en.wikipedia.org/wiki/Carlson_symmetric_form). It says: “The value of Rꜰ(x,y,z) is the same for any permutation of its arguments”

**Sources:**

- [B. C. Carlson, Numerical computation of real or complex elliptic integrals (1995)](https://doi.org/10.1007/bf02198293)

### Elliptic functions take every value equally often modulo periods

**Remember:** An elliptic function is a meromorphic function on ℂ with two periods of non-real ratio, whose integer lattice lets one period parallelogram capture all values.

*Makes the theorem clean to state or prove.* MSC 33E05 (Elliptic functions and integrals), 30D30, 30E20. arXiv math.CV. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An elliptic function is a meromorphic function f on ℂ with two periods whose ratio is not real, and their integer combinations form its period lattice. To count values modulo the lattice, count them in one period parallelogram, whose opposite edges are lattice translates of each other (our own).

**Problem.** A nonconstant elliptic function takes every value on the sphere equally often modulo a chosen period lattice, counting multiplicities.

**How the definition helps.** Shift the parallelogram so that its edges avoid poles and solutions of f(z) = b (our own). By periodicity the integrals of f′/(f − b) over opposite edges cancel, so the argument principle makes the number of solutions equal the number of poles (our own). So every finite value b, and ∞, is taken as often as the pole count (our own).

**Wikipedia:** [Elliptic function](https://en.wikipedia.org/wiki/Elliptic_function). It says: “takes on every value the same number of times”

**Sources:** none listed.

### Two independent periods force pole-free elliptic functions to be constant

**Remember:** An elliptic function is a meromorphic function on ℂ with two periods of non-real ratio, so every point shifts by a period into one compact closed parallelogram.

*Rules out counterexamples.* MSC 33E05 (Elliptic functions and integrals), 30D30. arXiv math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An elliptic function is a meromorphic function on ℂ with two periods whose ratio is not real. So every point of the plane is a lattice shift of a point in one closed period parallelogram, which is compact.

**Problem.** An elliptic function that is holomorphic on the whole plane is constant.

**How the definition helps.** A holomorphic elliptic function is continuous on the compact parallelogram, so it is bounded there, and periodicity makes it bounded everywhere. Liouville’s theorem then makes it constant (our own argument). The nonconstant entire function eᶻ has periods only in 2πiℤ, so one period is not enough.

**Wikipedia:** [Elliptic function](https://en.wikipedia.org/wiki/Elliptic_function). It says: “A holomorphic elliptic function is bounded since it takes on all of its values on the fundamental domain which is compact.”

**Sources:** none listed.

### Euler’s product gives the Gamma reflection formula by cancellation

**Remember:** Euler’s product defines Γ(z) for z ∈ ℂ ∖ {0, −1, −2, …} as 1/z times the product of (1 + 1/n)ᶻ/(1 + z/n) over n ≥ 1.

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Euler’s product defines Γ(z) as 1/z times the product of (1 + 1/n)ᶻ/(1 + z/n) over n ≥ 1. It is valid for every complex z other than 0, −1, −2, ….

**Problem.** For every noninteger complex z, Γ(z)Γ(1 − z) = π/sin(πz).

**How the definition helps.** In Γ(z)Γ(−z) the powers (1 + 1/n)ᶻ and (1 + 1/n)⁻ᶻ cancel, leaving −1/z² times the product of 1/(1 − z²/n²). With Γ(1 − z) = −zΓ(−z), this gives 1/(Γ(z)Γ(1 − z)) = z times the product of 1 − z²/n² over n ≥ 1. Euler’s sine product identifies this with sin(πz)/π.

**Wikipedia:** [Gamma function](https://en.wikipedia.org/wiki/Gamma_function). It says: “With Euler's infinite product Γ(z) = (1/z) ∏ₙ₌₁<sup>∞</sup> (1+1/n)ᶻ/(1 + z/n) compute”

**Sources:** none listed.

### Multivariate gamma half-steps telescope

**Remember:** For integer p ≥ 1 and a &gt; (p − 1)/2, the multivariate gamma function Γₚ(a) is π<sup>(p(p−1)/4)</sup> times the product of Γ(a − j/2) for j = 0, …, p − 1.

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Fix an integer p ≥ 1 and a &gt; (p − 1)/2. The multivariate gamma function Γₚ(a) is π to the power p(p − 1)/4 times the product of Γ(a − j/2) for j = 0, …, p − 1. Its arguments a, a − ½, …, a − (p − 1)/2 are spaced by halves.

**Problem.** The ratio of the multivariate gamma function at a + ½ to its value at a is Γ(a + ½)/Γ(a − (p − 1)/2).

**How the definition helps.** Replacing a by a + ½ moves the list of arguments one place (our own). It adds the factor Γ(a + ½) at the top and drops Γ(a − (p − 1)/2) at the bottom (our own). All other factors and the power of π stay the same (our own).

**Wikipedia:** [Multivariate gamma function](https://en.wikipedia.org/wiki/Multivariate_gamma_function). It says: “It has two equivalent definitions. One is given as the following integral over the p × p positive-definite real matrices”

**Sources:** none listed.

### A strip fixes polylogarithm inversion

**Remember:** The polylogarithm Liₙ(z) sums zᵏ/kⁿ for \|z\| &lt; 1 and continues to ℂ ∖ \[1, ∞), while z ∉ \[0, ∞) uniquely fixes x with z = exp(2πix) and 0 &lt; Re x &lt; 1.

*Rules out counterexamples.* MSC 33B30 (Higher logarithm functions), 11M35. arXiv math.CA, math.NT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The polylogarithm Liₙ(z) is the sum of zᵏ/kⁿ over k ≥ 1 for \|z\| &lt; 1, continued analytically to the plane cut along \[1, ∞). For z off the nonnegative real axis, let x be the unique number with z = exp(2πix) and 0 &lt; Re x &lt; 1. This x is the logarithm of z, divided by 2πi, chosen in a strip.

**Problem.** Let n ≥ 1 be an integer and Bₙ the nth Bernoulli polynomial. For z off the nonnegative real axis and x chosen in the strip, Liₙ(z) + (−1)ⁿLiₙ(1/z) = −(2πi)ⁿBₙ(x)/n!.

**How the definition helps.** The right side depends on x, while the left side depends only on z, so one logarithm must be fixed (our own). For example, x = 1/4 and x = 5/4 give the same z, but B₂ takes values there that differ by 1/2 (our own). With x fixed, the identity follows from the Hurwitz functional equation at 1 − n, where ζ(1 − n, x) = −Bₙ(x)/n (our own).

**Wikipedia:** [Polylogarithm](https://en.wikipedia.org/wiki/Polylogarithm). It says: “For positive integer polylogarithm orders s, the Hurwitz zeta function ζ(1−s, x) reduces to Bernoulli polynomials, ζ(1−n, x) = −Bₙ(x) / n”

**Sources:**

- [Alfred Jonquière, Note sur la série (1889), pp. 142–152](https://www.numdam.org/item/BSMF_1889__17__142_1/)

### Clausen values give tetrahedron volumes

**Remember:** Lobachevsky’s Λ(θ) integrates −log\|2 sin t\| on \[0, θ\], and Bloch–Wigner’s D(z) is the ideal hyperbolic tetrahedron volume for ∞, 0, 1, z signed by Im z.

*True by definition.* MSC 33B30 (Higher logarithm functions), 51M10. arXiv math.CA, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Lobachevsky function Λ(θ) is the integral of −log\|2 sin t\| from 0 to θ. The Bloch–Wigner dilogarithm D(z) is the signed volume of the ideal tetrahedron with vertices ∞, 0, 1, z in hyperbolic 3-space. The sign of D(z) is the sign of Im z.

**Problem.** For Im z&gt;0, let α, β and γ be the arguments of z, 1/(1−z) and 1−1/z. The Bloch–Wigner dilogarithm satisfies 2D(z)=D(exp(2iα))+D(exp(2iβ))+D(exp(2iγ)).

**How the definition helps.** For Im z &gt; 0 the tetrahedron has dihedral angles α, β and γ, and Milnor’s formula gives its volume as Λ(α) + Λ(β) + Λ(γ) (our own argument). On the unit circle, D(exp(2iθ)) is the sum of sin(2nθ)/n² over n ≥ 1, which is the Fourier series of 2Λ(θ). Substituting each angle gives the identity.

**Wikipedia:** [Clausen function](https://en.wikipedia.org/wiki/Clausen_function). It says: “The Lobachevsky function Λ or Л is essentially the same function with a change of variable”

**Sources:**

- [Don Zagier, The Dilogarithm Function (2007)](https://maths.dur.ac.uk/users/herbert.gangl/dilog.pdf)

### Dilogarithms control Euler product asymptotics

**Remember:** For 0 &lt; a &lt; 1, the dilogarithm Li₂(a) integrates −log(1 − u)/u on \[0, a\], or equivalently −log(1 − a exp(−t)) over t ≥ 0.

*True by definition.* MSC 33B30 (Higher logarithm functions), 33D05. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For 0 &lt; a &lt; 1, the dilogarithm Li₂(a) is the integral of −log(1 − u)/u from 0 to a. The substitution u = a exp(−t) writes it as the integral of −log(1 − a exp(−t)) over t ≥ 0.

**Problem.** Let 0 &lt; a &lt; 1. As h tends to zero through positive values, the product of 1 − a exp(−kh) over integers k ≥ 0 is asymptotic to √(1 − a) exp(−Li₂(a)/h).

**How the definition helps.** The logarithm of the product is the sum of log(1 − a exp(−kh)) over k ≥ 0, and h times this sum is a Riemann sum for −Li₂(a). The Euler–Maclaurin formula refines this Riemann sum: the logarithm of the product is −Li₂(a)/h + ½log(1 − a) + O(h) (our own). The remainder is O(h) because the integrand has an integrable second derivative. Exponentiating gives the result.

**Paper or page:** [Evaluation of beta integrals of Ramanujan type and integral representations for bilateral hypergeometric series](https://arxiv.org/abs/2411.03574v1). It says: “Let a ∈ ℂ ∖ \[1,∞). Then (a;q)∞ ∼ (1−a)¹⁄² exp(−u⁻¹ Li(a)), where Li denotes the dilogarithm function”

**Sources:**

- [Howard Cohl and Hans Volkmer, Evaluation of beta integrals of Ramanujan type and integral representations for bilateral hypergeometric series (2024)](https://arxiv.org/abs/2411.03574v1)

### Equal angles maximize dilogarithm volume

**Remember:** For Λ(θ) integrating −log\|2 sin t\| on \[0, θ\] and Im z &gt; 0, Bloch–Wigner D(z) is Λ(α) + Λ(β) + Λ(γ) over the angles of triangle 0, 1, z.

*True by definition.* MSC 33B30 (Higher logarithm functions), 51M10. arXiv math.CA, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Lobachevsky function Λ(θ) is the integral of −log\|2 sin t\| from 0 to θ. For Im z &gt; 0, let α, β and γ be the angles of the triangle with vertices 0, 1 and z. The Bloch–Wigner dilogarithm D(z) is Λ(α) + Λ(β) + Λ(γ), which is the volume of the ideal hyperbolic tetrahedron with vertices ∞, 0, 1, z.

**Problem.** The Bloch–Wigner dilogarithm D has a unique maximum on the upper half-plane, at z = (1 + i√3)/2.

**How the definition helps.** As a function of the angles, D is zero when one angle is 0, since Λ(π − θ) = −Λ(θ), and D is positive inside (our own proof). So the maximum is at an interior critical point (our own proof). Since Λ′(θ) = −log\|2 sin θ\|, the critical point equates the three sines, and positive angles summing to π then all equal π/3. The triangle is then equilateral, so z = (1 + i√3)/2.

**Paper or page:** [The Andersen-Kashaev volume conjecture for FAMED geometric triangulations](https://arxiv.org/abs/2410.10776v1). It says: “Let T be an ideal tetrahedron in ℍ³ with complex shape structure z. Then, its volume is given by Vol(T) = D(z)”

**Sources:**

- [Don Zagier, The Dilogarithm Function (2007)](https://maths.dur.ac.uk/users/herbert.gangl/dilog.pdf)

### Gamma normalization removes order poles

**Remember:** For z ∉ \[1, ∞) and Re s &gt; 0, the order-s polylogarithm Liₛ(z) is 1/Γ(s) times the integral of tˢ⁻¹ z/(exp(t) − z) over t &gt; 0.

*True by definition. Confidence: medium.* MSC 33B30 (Higher logarithm functions). arXiv math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For z outside \[1,∞) and Re s &gt; 0, the polylogarithm Liₛ(z) of order s is 1/Γ(s) times the integral of tˢ⁻¹z/(exp(t) − z) over t &gt; 0.

**Problem.** For each z outside \[1,∞), the polylogarithm Liₛ(z) extends to an entire function of the order s.

**How the definition helps.** The integral continues to all complex s with at most simple poles at s = 0, −1, −2, …, and 1/Γ(s) is zero exactly there (our own). So the factor 1/Γ(s) cancels every possible pole, and Liₛ(z) is entire in s (our own). To continue the integral, subtract more and more Taylor terms of z/(exp(t) − z) at t = 0 (our own). Each subtracted monomial gives one simple pole at a nonpositive integer (our own).

**Wikipedia:** [Polylogarithm](https://en.wikipedia.org/wiki/Polylogarithm). It says: “This converges for Re(s) &gt; 0 and all z except for z real and ≥ 1.”

**Sources:** none listed.

### Matching parity recovers Dirichlet values

**Remember:** For Liₙ(z) = ∑ zᵏ/kⁿ over k ≥ 1, the Clausen function Pₙ(z) on \|z\| = 1 with n ≥ 2 takes Re Liₙ(z) for odd n and Im Liₙ(z) for even n.

*Rules out counterexamples. Confidence: medium.* MSC 33B30 (Higher logarithm functions), 11M06. arXiv math.NT, math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The polylogarithm Liₙ(z) is the sum of zᵏ/kⁿ over k ≥ 1. For n ≥ 2 and \|z\| = 1, the Clausen function Pₙ(z) is Re Liₙ(z) for odd n and Im Liₙ(z) for even n. So Pₙ(exp(iθ)) is the cosine series Σcos(kθ)/kⁿ for odd n and the sine series Σsin(kθ)/kⁿ for even n.

**Problem.** Let χ be a primitive Dirichlet character modulo N with χ(−1) = (−1)ⁿ⁻¹, and let τ be the Gauss sum Σχ̄(a)exp(2πia/N). Then the sum of χ̄(a)Pₙ(exp(2πia/N)) over residues a modulo N is τL(n,χ) for odd n and −iτL(n,χ) for even n.

**How the definition helps.** Pₙ has the same parity in θ as χ, and the discarded half of Liₙ has the opposite parity. So pairing residues a and −a cancels the discarded half (our own argument). Expanding Liₙ then leaves the Gauss sum χ(k)τ at each index k, which gives τL(n,χ) up to the factor −i for even n. Without matching, n = 3 and the odd character modulo 4 give the sum zero although L(3,χ) is positive.

**Paper or page:** [Clean Single-Valued Polylogarithms](https://arxiv.org/abs/2104.04344v2). It says: “where Clₙ(α) ≔ ℜₙ(Liₙ(eⁱᵅ)) denotes the Clausen function.”

**Sources:**

- [Don Zagier, Polylogarithms, Dedekind zeta functions, and the algebraic K-theory of fields (1990)](https://people.mpim-bonn.mpg.de/zagier/files/scanned/PolylogsDedekindZetaAndKTheory/fulltext.pdf)
- [Steven Charlton, Claude Duhr and Herbert Gangl, Clean Single-Valued Polylogarithms (2021)](https://arxiv.org/abs/2104.04344v2)

### Nested integrals expose branch changes

**Remember:** Starting from Li₁(z) = −log(1 − z), the polylogarithm Liₙ(z) integrates Liₙ₋₁(t)/t from 0 to z and continues along paths avoiding 0 and 1.

*True by definition.* MSC 33B30 (Higher logarithm functions). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The polylogarithms Liₙ are defined near zero by nested integrals. Li₁(z) is −log(1 − z), and for n &gt; 1, Liₙ(z) is the integral of Liₙ₋₁(t)dt/t from 0 to z. Each Liₙ continues analytically along every path that avoids 0 and 1 (our own).

**Problem.** Start at 1/2 on the principal branch and follow the circle centered at 1 through 1/2 once counterclockwise. Near the starting point, the polylogarithm Liₙ changes by −2πi(log z)ⁿ⁻¹/(n − 1)! for every integer n ≥ 1, with the principal logarithm.

**How the definition helps.** Because Liₙ′(z) = Liₙ₋₁(z)/z, the change of Liₙ around the loop is the integral of the change of Liₙ₋₁ against dt/t, plus a constant (our own). Around the loop, Li₁ = −log(1 − z) changes by −2πi (our own). Each integration against dt/t turns a change c(log z)ᵏ/k! into c(log z)ᵏ⁺¹/(k+1)! plus a constant (our own). Shrinking the loop toward z = 1 fixes each constant at zero (our own).

**nLab:** [iterated integral](https://ncatlab.org/nlab/show/iterated+integral). It says: “expression involving nested integrals”

**Sources:**

- [Richard M. Hain, Classical Polylogarithms (1994)](https://doi.org/10.1090/pspum/055.2/1265550)

### Ordered simplices give shuffle products

**Remember:** Along a path γ avoiding a₁,…,aₙ, the iterated integral integrates ∏ γ′(tⱼ)/(γ(tⱼ) − aⱼ) over 0 &lt; t₁ &lt; ⋯ &lt; tₙ &lt; 1, and shuffles interleave words keeping each word’s order.

*True by definition.* MSC 33B30 (Higher logarithm functions), 11M32. arXiv math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let γ be a piecewise smooth path on \[0,1\] that avoids the points a₁, …, aₙ. The iterated integral of the word a₁…aₙ along γ integrates the product of γ′(tⱼ)/(γ(tⱼ) − aⱼ) over times t₁ &lt; ⋯ &lt; tₙ in (0,1). A shuffle of two words interleaves their letters and keeps the order of each word (our own).

**Problem.** The product of the iterated integrals of two words along γ equals the sum of the iterated integrals of all shuffles of the two words.

**How the definition helps.** The product of two iterated integrals is one integral over a product of two ordered sets of times (our own). Sorting all the times splits this domain into one ordered region per shuffle, up to boundaries of measure zero (our own). Fubini’s theorem then turns the product into the sum over shuffles (our own).

**Paper or page:** [Duality on symmetric multiple polylogarithms](https://arxiv.org/abs/2411.08711). It says: “(Shuffle product formula) Iγ(w ⧢ w′) = Iγ(w)Iγ(w′).”

**Sources:**

- [Kuo-Tsai Chen, Iterated path integrals (1977)](https://doi.org/10.1090/S0002-9904-1977-14320-6)

### Tetrahedron volume proves five-term cancellation

**Remember:** Sending three of four distinct points at hyperbolic infinity to ∞, 0, 1 gives the fourth as their shape, whose Bloch–Wigner D is their signed ideal tetrahedron volume.

*True by definition.* MSC 33B30 (Higher logarithm functions), 51M10. arXiv math.CA, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Take four distinct points on the sphere at infinity of hyperbolic 3-space. Their shape is the fourth point after a fractional linear map sends the first three to ∞, 0, 1. The Bloch–Wigner dilogarithm D of the shape is the signed volume of their ideal tetrahedron, with sign given by the vertex order.

**Problem.** Take five distinct ordered points on the sphere at infinity, omit each point in turn, and take D of the shape of the remaining four points. The alternating sum of these five values is zero.

**How the definition helps.** The five tetrahedra with one point omitted form the oriented boundary of a 4-simplex, so their signed volumes cancel (our own proof). Concretely, cone each oriented face to one interior point: every face occurs twice with opposite signs. A separate volume computation gives the analytic formula D(z) = Im Li₂(z) + arg(1 − z) log\|z\|.

**Paper or page:** [The Andersen-Kashaev volume conjecture for FAMED geometric triangulations](https://arxiv.org/abs/2410.10776v1). It says: “Let T be an ideal tetrahedron in ℍ³ with complex shape structure z. Then, its volume is given by Vol(T) = D(z) = D((z−1)/z) = D(1/(1−z)).”

**Sources:**

- [Don Zagier, The Dilogarithm Function (2007)](https://maths.dur.ac.uk/users/herbert.gangl/dilog.pdf)

### The dilogarithm correction cancels its jump

**Remember:** For z ∉ {0} ∪ \[1, ∞), the Bloch–Wigner dilogarithm is D(z) = Im Li₂(z) + arg(1 − z) log\|z\| with Li₂ = ∑ zⁿ/n² continued off \[1, ∞) and arg between −π and π.

*Makes the theorem clean to state or prove.* MSC 33B30 (Higher logarithm functions). arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Bloch–Wigner dilogarithm is D(z) = Im Li₂(z) + arg(1 − z) log\|z\|, for z outside 0 and \[1,∞). Here Li₂ is the dilogarithm Σzⁿ/n², continued analytically to the plane cut along \[1,∞), and arg lies between −π and π.

**Problem.** The Bloch–Wigner dilogarithm extends to a single-valued continuous real function on the complex plane.

**How the definition helps.** Above and below a point x &gt; 1, Im Li₂ tends to ±π log x and the added term arg(1 − z) log\|z\| tends to ∓π log x (our own). So the two jumps across the cut cancel, and D extends continuously with D(x) = 0 there (our own). Near 0 and 1 the added term tends to zero and Li₂ has finite limits.

**nLab:** [dilogarithm](https://ncatlab.org/nlab/show/dilogarithm). It says: “The Bloch–Wigner dilogarithm is defined by D(z) ≔ Im(Li₂(z)) + arg(1−z) log\|z\|.”

**Wikipedia:** [Dilogarithm](https://en.wikipedia.org/wiki/Dilogarithm). It says: “D(z) = Im Li₂(z) + arg(1−z) log\|z\|.”

**Sources:**

- [Don Zagier, The Dilogarithm Function (2007)](https://doi.org/10.1007/978-3-540-30308-4_1)

### The product formula for the quantum dilogarithm gives the pentagon identity in three lines

**Remember:** The quantum dilogarithm is the product of 1 − qⁿx over n ≥ 0, so replacing x by qx removes the factor 1 − x.

*True by definition.* MSC 33B30 (Higher logarithm functions), 05A30, 17B37. arXiv math.QA, math-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let q be a complex number with \|q\| &lt; 1, or a formal variable. The quantum dilogarithm is the infinite product ϕ(x) = (1 − x)(1 − qx)(1 − q²x)⋯. Removing the first factor gives ϕ(x) = (1 − x)ϕ(qx). The name comes from the limit q → 1: log ϕ(x) = −∑ xᵏ/(k(1 − qᵏ)), which is close to −Li₂(x)/(1 − q), where Li₂(x) = ∑ xᵏ/k² is the dilogarithm.

**Problem.** Let u and v be variables that do not commute and satisfy uv = qvu, and work with power series in u and v. Then ϕ(v)ϕ(u) = ϕ(u)ϕ(−vu)ϕ(v) (Faddeev and Kashaev). This is the pentagon identity: two factors on one side and three on the other.

**How the definition helps.** The relation uv = qvu gives u f(v) = f(qv) u for every power series f. With ϕ(v) = (1 − v)ϕ(qv) this gives ϕ(v) u ϕ(v)⁻¹ = (1 − v)u = u − vu. So conjugation by ϕ(v) sends ϕ(u) to ϕ(u − vu). The terms a = u and b = −vu satisfy ab = qba, and for such a pair ϕ(a)ϕ(b) = ϕ(a + b), which is Schützenberger's identity. So ϕ(v)ϕ(u)ϕ(v)⁻¹ = ϕ(u)ϕ(−vu), and this is the claim (our own account of the standard proof). The work is Schützenberger's identity, a form of the q-binomial theorem for variables that do not commute. As q → 1 the pentagon identity becomes the five-term relation of the dilogarithm, and that limit needs more analysis (our own remark).

**Wikipedia:** [Quantum dilogarithm](https://en.wikipedia.org/wiki/Quantum_dilogarithm). It says: “Let u,v be "q-commuting variables", that is elements of a suitable noncommutative algebra satisfying Weyl's relation uv=qvu. Then, the quantum dilogarithm satisfies Schützenberger's identity ϕ(u)ϕ(v)=ϕ(u+v), Faddeev-Volkov's identity ϕ(v)ϕ(u)=ϕ(u+v−vu), and Faddeev-Kashaev's identity ϕ(v)ϕ(u)=ϕ(u)ϕ(−vu)ϕ(v).”

**Sources:**

- [L. D. Faddeev and R. M. Kashaev, Quantum dilogarithm, Modern Phys. Lett. A 9 (1994), 427–434](https://doi.org/10.1142/S0217732394000447)

### Reflection gives Pfaff’s transformation

**Remember:** For real z &lt; 1 and 0 &lt; b &lt; c, Gauss’s F(a,b;c;z) averages (1 − zt)⁻ᵃ over (0, 1) under the beta density proportional to tᵇ⁻¹(1 − t)ᶜ⁻ᵇ⁻¹.

*True by definition.* MSC 33C05 (Classical hypergeometric functions, \_2F<sub>1</sub>). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let a be complex, z &lt; 1 real and 0 &lt; b &lt; c real. Euler’s integral defines the Gauss hypergeometric function F(a,b;c;z) as the average of (1 − zt)⁻ᵃ over 0 &lt; t &lt; 1. The average uses the beta density, which is proportional to tᵇ⁻¹(1 − t)ᶜ⁻ᵇ⁻¹.

**Problem.** For these parameters, Pfaff’s transformation holds: F(a,b;c;z) = (1 − z)⁻ᵃ F(a,c − b;c;z/(z − 1)).

**How the definition helps.** Reflecting t to 1 − t swaps the two exponents of the beta density, which turns b into c − b. After reflection, 1 − z(1 − t) = (1 − z)(1 − tz/(z − 1)), with both factors positive (our own). So the integrand splits as (1 − z)⁻ᵃ times (1 − tz/(z − 1))⁻ᵃ, and the remaining average is F(a,c − b;c;z/(z − 1)). The remaining work identifies Euler’s integral with the Gauss series.

**Wikipedia:** [Hypergeometric function](https://en.wikipedia.org/wiki/Hypergeometric_function). It says: “₂F₁(a,b;c;z) = (1−z)⁻ᵃ ₂F₁(a,c−b;c;z/(z−1))”

**Sources:** none listed.

### Regularizing Gauss removes parameter poles

**Remember:** For \|z\| &lt; 1 and complex a, b, c, the regularized Gauss series sums (a)ₙ(b)ₙ zⁿ / (n! Γ(c + n)), replacing (c)ₙ in ₂F₁ with Γ(c + n).

*True by definition.* MSC 33C05 (Classical hypergeometric functions, \_2F<sub>1</sub>). arXiv math.CV. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For \|z\| &lt; 1 and complex a, b, c, the regularized Gauss series is the power series with coefficient (a)ₙ(b)ₙ/(n!·Γ(c + n)) at zⁿ. Here (a)ₙ = a(a + 1)⋯(a + n − 1) and (a)₀ = 1. The ordinary Gauss series ₂F₁ has (c)ₙ in place of Γ(c + n).

**Problem.** For fixed a and b and \|z\| &lt; 1, the regularized Gauss series is an entire function of c. The ordinary Gauss series ₂F₁ need not exist at c = 0, −1, −2 and so on.

**How the definition helps.** The reciprocal of the gamma function is entire, so each coefficient is an entire function of c (our own proof). On compact sets of c, the coefficient ratio (a + n)(b + n)/((n + 1)(c + n)) tends uniformly to one. So the series converges locally uniformly in c for \|z\| &lt; 1 and is entire in c. For a = b = 1 and 0 &lt; z &lt; 1, the ordinary series has a pole at c = 0 (our own example).

**Wikipedia:** [Hypergeometric function](https://en.wikipedia.org/wiki/Hypergeometric_function). It says: “Dividing by the value Γ(c) of the gamma function, we have the limit”

**Sources:** none listed.

### Airy’s contour gives its equation

**Remember:** The Airy function Ai(z) is 1/(2πi) times the integral of exp(t³/3 − zt) from ∞ at angle −π/3 to ∞ at angle π/3, where t³ &lt; 0.

*True by definition.* MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>). arXiv math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Airy function Ai(z) is 1/(2πi) times the integral of exp(t³/3 − zt) along a path from infinity at angle −π/3 to infinity at angle π/3. On both rays t³ is negative real, so the integrand decays fast at both ends.

**Problem.** The Airy function satisfies Ai″(z) = z Ai(z) for every complex z.

**How the definition helps.** Applying Ai″ − zAi to the integral gives the integral of (t² − z)exp(t³/3 − zt), which is the t-derivative of exp(t³/3 − zt) (our own proof). Its integral is the difference of the end values, which is zero by the decay. The decay also justifies differentiating under the integral.

**nLab:** [Airy function](https://ncatlab.org/nlab/show/Airy+function). It says: “y″(x) − x · y(x) = 0”

**Wikipedia:** [Airy function](https://en.wikipedia.org/wiki/Airy_function). It says: “where the integral is over a path C starting at the point at infinity with argument −π/3 and ending at the point at infinity with argument π/3.”

**Sources:** none listed.

### The Bessel integral gives order log-convexity

**Remember:** For x &gt; 0 and real ν, the modified Bessel function K\_ν(x) is half the integral over ℝ of exp(−x cosh t + νt).

*True by definition.* MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For x &gt; 0 and real ν, the modified Bessel function K of order ν at x is half the integral over all real t of exp(−x cosh t + νt). The order ν enters only through the factor exp(νt) of a positive integrand.

**Problem.** For each x &gt; 0, the logarithm of K at x is convex in the real order ν.

**How the definition helps.** At an intermediate order (1 − s)ν + sμ, the integrand is the weighted geometric mean of the integrands for ν and μ (our own). Hölder’s inequality then gives K((1 − s)ν + sμ) ≤ K(ν)¹⁻ˢK(μ)ˢ for 0 &lt; s &lt; 1, which is log-convexity.

**Wikipedia:** [Bessel function](https://en.wikipedia.org/wiki/Bessel_function). It says: “K₍α₎(x) = ∫₀∞ exp(−x cosh t) cosh αt dt.”

**Sources:** none listed.

### Beta reflection gives Kummer’s transformation

**Remember:** For real 0 &lt; a &lt; b, Kummer’s function M(a, b, z) is the mean of exp(zt) on (0, 1) under the beta density proportional to tᵃ⁻¹(1 − t)ᵇ⁻ᵃ⁻¹.

*True by definition.* MSC 33C15 (Confluent hypergeometric functions, Whittaker functions, \_1F<sub>1</sub>). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For real 0 &lt; a &lt; b, Kummer’s function M(a,b,z) is the mean of exp(zt) under the beta density on (0,1) proportional to tᵃ⁻¹(1 − t)ᵇ⁻ᵃ⁻¹.

**Problem.** For real 0 &lt; a &lt; b and complex z, Kummer’s transformation holds: M(a,b,z) = exp(z) M(b − a,b,−z). The identity extends to all complex a and b, except b = 0, −1, −2 and so on.

**How the definition helps.** Reflecting t to 1 − t swaps the exponents a − 1 and b − a − 1 of the density and turns exp(zt) into exp(z)exp(−zt). So after reflection the density is the one for b − a, and the mean is exp(z)M(b − a,b,−z) (our own proof). Expanding the exponential and integrating gives the power series definition. Analytic continuation extends the identity to complex parameters wherever both sides are defined.

**Wikipedia:** [Confluent hypergeometric function](https://en.wikipedia.org/wiki/Confluent_hypergeometric_function). It says: “Kummer's functions are also related by Kummer's transformations”

**Sources:** none listed.

### Distributional differentiation gives moment recurrences

**Remember:** For a linear polynomial functional u, u′(f) = −u(f′) and (φu)(f) = u(φf), with Pearson equation (φu)′ = ψu for φ(x) = ax² + bx + c, ψ(x) = px + q.

*True by definition.* MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A polynomial functional u is a linear map from polynomials to numbers. Its derivative u′ and its product φu with a polynomial φ act on the test polynomial f: u′(f) = −u(f′) and (φu)(f) = u(φf). The Pearson equation is (φu)′ = ψu, with φ(x) = ax² + bx + c and ψ(x) = px + q.

**Problem.** Write mₙ = u(xⁿ), and read ncmₙ₋₁ as zero at n = 0. The Pearson equation holds exactly when (na + p)mₙ₊₁ + (nb + q)mₙ + ncmₙ₋₁ = 0 for every integer n ≥ 0.

**How the definition helps.** By the two rules, the Pearson equation says u(φf′ + ψf) = 0 for every polynomial f. Take f = xⁿ: then φf′ + ψf = (na + p)xⁿ⁺¹ + (nb + q)xⁿ + ncxⁿ⁻¹, and applying u gives the recurrence (our own). Powers of x span the polynomials, so by linearity the recurrence for all n gives the equation back.

**Paper or page:** [Classical orthogonal polynomials revisited](https://arxiv.org/abs/2110.00401v1). It says: “satisfies the distributional differential equation”

**Sources:**

- [K. Castillo, J. Petronilho. Classical orthogonal polynomials revisited](https://arxiv.org/abs/2110.00401v1)

### Rodrigues’s formula makes the Jacobi reflection symmetry a change of variable

**Remember:** Rodrigues’s formula defines the Jacobi polynomial P(n; α, β)(x) on (−1, 1) as (−1)ⁿ/(2ⁿn!w) times the nth derivative of w(1 − x²)ⁿ for w = (1 − x)ᵅ(1 + x)ᵝ, α, β &gt; −1.

*True by definition.* MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let w(x) = (1 − x)ᵅ(1 + x)ᵝ with α, β &gt; −1. Rodrigues’s formula defines the Jacobi polynomial P(n; α, β)(x) on (−1,1) as (−1)ⁿ/(2ⁿn!w(x)) times the nth derivative of w(x)(1 − x²)ⁿ.

**Problem.** For α, β &gt; −1, P(n; α, β)(−x) = (−1)ⁿP(n; β, α)(x).

**How the definition helps.** Replacing x by −x swaps 1 − x and 1 + x, so it swaps α and β in w and leaves (1 − x²)ⁿ unchanged (our own). Each of the n derivatives picks up a factor −1, which gives the sign (−1)ⁿ (our own). The two polynomials agree on (−1,1), so they agree everywhere.

**Wikipedia:** [Jacobi polynomials](https://en.wikipedia.org/wiki/Jacobi_polynomials). It says: “An equivalent definition is given by Rodrigues' formula:”

**Sources:** none listed.

### The generating function makes the Gegenbauer derivative rule one differentiation

**Remember:** For λ &gt; 0, the Gegenbauer polynomial C(n; λ)(x) is the tⁿ coefficient in the generating function (1 − 2xt + t²)<sup>-λ</sup>.

*True by definition.* MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For λ &gt; 0, the Gegenbauer polynomial C(n; λ)(x) is the coefficient of tⁿ in the expansion of (1 − 2xt + t²) raised to the power −λ. This power of 1 − 2xt + t² is the generating function for λ.

**Problem.** For n ≥ 1 and λ &gt; 0, the derivative of C(n; λ) is 2λ·C(n − 1; λ + 1).

**How the definition helps.** The x-derivative of the generating function for λ is 2λt times the generating function for λ + 1 (our own). Comparing coefficients of tⁿ gives the derivative of C(n; λ) as 2λ·C(n − 1; λ + 1) (our own).

**Wikipedia:** [Gegenbauer polynomials](https://en.wikipedia.org/wiki/Gegenbauer_polynomials). It says: “The polynomials can be defined in terms of their generating function:”

**Sources:** none listed.

### Defining spherical harmonics by harmonic polynomials makes each degree rotation invariant

**Remember:** A degree n spherical harmonic is a degree n homogeneous polynomial in x, y, z with zero Laplacian, restricted to the unit sphere.

*True by definition.* MSC 33C55 (Spherical harmonics). arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A degree n spherical harmonic is the restriction to the unit sphere of a harmonic polynomial in x, y, z that is homogeneous of degree n. Harmonic means that the Laplacian of the polynomial is zero.

**Problem.** For each n, every rotation of the sphere maps degree n spherical harmonics to degree n spherical harmonics.

**How the definition helps.** Both conditions survive rotation: a rotated homogeneous polynomial keeps its degree, and the Laplacian commutes with rotations (our own). So composing a degree n spherical harmonic with a rotation gives another one (our own). With the coordinate formulas in associated Legendre functions, the same fact needs the addition theorem or Wigner’s rotation matrices (our own).

**Wikipedia:** [Spherical harmonics](https://en.wikipedia.org/wiki/Spherical_harmonics). It says: “The spherical harmonics can be expressed as the restriction to the unit sphere of certain polynomial functions”

**Sources:** none listed.

### Mellin powers shift Meijer parameters

**Remember:** Meijer’s G-function integrates exp(s log z)/(2πi) times (∏<sub>j≤m</sub> Γ(b<sub>j</sub> − s) ∏<sub>j≤n</sub> Γ(1 − a<sub>j</sub> + s)) / (∏<sub>j&gt;m</sub> Γ(1 − b<sub>j</sub> + s) ∏<sub>j&gt;n</sub> Γ(a<sub>j</sub> − s)) over an admissible s-contour.

*True by definition.* MSC 33C60 (Hypergeometric integrals and functions defined by them (E, G, H and I functions)). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Meijer’s G-function is 1/(2πi) times an integral over s, along an admissible contour, of exp(s log z) times a quotient of gamma functions. The numerator is the product of Γ(bⱼ − s) for j ≤ m and Γ(1 − aⱼ + s) for j ≤ n. The denominator is the product of Γ(1 − bⱼ + s) for j &gt; m and Γ(aⱼ − s) for j &gt; n.

**Problem.** Fix a branch of log z. Then exp(h log z) times Meijer’s G-function equals the G-function with h added to every parameter aⱼ and bⱼ, wherever the integrals converge.

**How the definition helps.** Each parameter aⱼ or bⱼ appears only through its difference with s, for example in Γ(bⱼ − s) = Γ((bⱼ + h) − (s + h)). Multiplying by exp(h log z) turns exp(s log z) into exp((s + h) log z) (our own). Substituting s′ = s + h therefore adds h to every aⱼ and bⱼ in the gamma factors, and moves the path by h. The work lies in establishing the contour representation and its convergence.

**Wikipedia:** [Meijer G-function](https://en.wikipedia.org/wiki/Meijer_G-function). It says: “a functional equation that allows to liberate from a G-function”

**Sources:** none listed.

### Coincident Appell arguments give Gauss

**Remember:** For c &gt; a &gt; 0, real b, b′, and \|x\|, \|y\| &lt; 1, Appell’s F₁(a; b, b′; c; x, y) averages principal (1 − xt)<sup>-b</sup>(1 − yt)<sup>-b′</sup> under the beta density ∝ t<sup>a−1</sup>(1 − t)<sup>c−a−1</sup> on (0, 1).

*True by definition.* MSC 33C65 (Appell, Horn and Lauricella functions). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let c &gt; a &gt; 0 and b, b′ be real, and let \|x\|, \|y\| &lt; 1. Appell’s function F₁(a;b,b′;c;x,y) is the mean of (1 − xt) to the power −b times (1 − yt) to the power −b′ under the beta density. This density on (0,1) is proportional to tᵃ⁻¹(1 − t)ᶜ⁻ᵃ⁻¹, and the powers are principal powers.

**Problem.** Under these conditions, Appell’s function with two equal arguments is a Gauss hypergeometric function: F₁(a;b,b′;c;x,x) = ₂F₁(b + b′,a;c;x).

**How the definition helps.** With y = x the integrand is (1 − xt) to the power −(b + b′) (our own). Euler’s integral says that the mean of this power under the same beta density is ₂F₁(b + b′,a;c;x) (our own). The remaining work shows that the mean in the definition, called Picard’s integral, matches the double series for F₁ (our own).

**Wikipedia:** [Appell series](https://en.wikipedia.org/wiki/Appell_series). It says: “discovered that Appell's F₁ can also be written as a one-dimensional Euler-type integral”

**Sources:**

- [Émile Picard, Sur une extension aux fonctions de deux variables du problème de Riemann relatif aux fonctions hypergéométriques (1881)](https://www.numdam.org/item/ASENS_1881_2_10__305_0/)

### Geometric products give q-gamma multiplication

**Remember:** For 0 &lt; q &lt; 1 and x &gt; 0, the q-gamma function Γ<sub>q</sub>(x) is (1 − q)<sup>1−x</sup> ∏<sub>k≥0</sub> (1 − q<sup>k+1</sup>)/(1 − q<sup>k+x</sup>).

*True by definition.* MSC 33D05 (q-gamma functions, q-beta functions and integrals), 39A13. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let 0 &lt; q &lt; 1 and x &gt; 0. The q-gamma function Γ<sub>q</sub>(x) is (1 − q)⁽¹⁻ˣ⁾ times the infinite product of (1 − qᵏ⁺¹)/(1 − qᵏ⁺ˣ) over k ≥ 0.

**Problem.** Fix an integer n ≥ 2 and put r = qⁿ. Then Γ<sub>q</sub>(nx)·Γ<sub>r</sub>(1/n)⋯Γ<sub>r</sub>((n−1)/n) = \[(1−r)/(1−q)\]⁽ⁿˣ⁻¹⁾·Γ<sub>r</sub>(x)Γ<sub>r</sub>(x+1/n)⋯Γ<sub>r</sub>(x+(n−1)/n).

**How the definition helps.** Write the index k of the product for Γ<sub>q</sub>(nx) as k = nj + i with 0 ≤ i &lt; n. The denominator factor 1 − qᵏ⁺ⁿˣ becomes 1 − rʲ⁺ˣ⁺ⁱᐟⁿ, a denominator factor of Γ<sub>r</sub>(x + i/n) (our own derivation). The powers of 1 − q and 1 − r give the factor that depends on x, and evaluation at x = 1/n fixes the remaining constant. Convergence justifies the regrouping.

**Wikipedia:** [q-gamma function](https://en.wikipedia.org/wiki/q-gamma_function). It says: “Γq(nx)Γr(1/n)Γr(2/n)⋯Γr((n−1)/n) = ((1−qⁿ)/(1−q))⁽ⁿˣ⁻¹⁾ Γr(x)Γr(x+1/n)⋯Γr(x+(n−1)/n), r = qⁿ”

**Sources:** none listed.

### One product shift proves the q-binomial theorem

**Remember:** For a, q ∈ ℂ with 0 &lt; \|q\| &lt; 1, the q-binomial series has z<sup>n</sup> coefficient ∏<sub>0≤j&lt;n</sub> (1 − aq<sup>j</sup>)/(1 − q<sup>j+1</sup>), and F(z) = ∏<sub>j≥0</sub> (1 − aq<sup>j</sup> z)/(1 − q<sup>j</sup> z) for \|z\| &lt; 1.

*True by definition.* MSC 33D15 (Basic hypergeometric functions in one variable, \_rφ<sub>s</sub>). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let a and q be complex with 0 &lt; \|q\| &lt; 1. For \|z\| &lt; 1, let F(z) be the infinite product of (1 − aqʲz)/(1 − qʲz) over j ≥ 0. The q-binomial series is the power series whose coefficient of zⁿ is the product of (1 − aqʲ)/(1 − qʲ⁺¹) over 0 ≤ j &lt; n.

**Problem.** On \|z\| &lt; 1, the infinite product F(z) equals the q-binomial series.

**How the definition helps.** Replacing z by qz shifts every factor one place, so F(z) and F(qz) differ only by the first factor (1 − az)/(1 − z). This gives (1 − z)F(z) = (1 − az)F(qz) (our own). Comparing coefficients of zⁿ gives cₙ(1 − qⁿ) = cₙ₋₁(1 − aqⁿ⁻¹), starting with F(0) = 1. The product converges uniformly on compact subsets of the disk, so F has a power series there.

**Wikipedia:** [Basic hypergeometric series](https://en.wikipedia.org/wiki/Basic_hypergeometric_series). It says: “₁φ₀(a;q,z) = (az;q)∞/(z;q)∞”

**Sources:** none listed.

### A theta shift reindexes terms

**Remember:** For Im τ &gt; 0 and z ∈ ℂ, the Jacobi theta function θ(z, τ) is ∑<sub>n∈ℤ</sub> exp(πin²τ + 2πinz).

*True by definition.* MSC 33E05 (Elliptic functions and integrals). arXiv math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For τ in the upper half-plane and complex z, the Jacobi theta function θ(z,τ) is the sum of exp(πin²τ + 2πinz) over all integers n.

**Problem.** The Jacobi theta function obeys θ(z + 1,τ) = θ(z,τ) and θ(z + τ,τ) = exp(−πiτ − 2πiz) θ(z,τ).

**How the definition helps.** Shifting z by τ turns the nth term into exp(−πiτ − 2πiz) times the (n + 1)th term. So the τ shift gives the factor exp(−πiτ − 2πiz) times the sum reindexed from n to n + 1 (our own). Reindexing is allowed because the sum converges absolutely (our own). The unit shift multiplies each term by exp(2πin) = 1 (our own).

**nLab:** [Jacobi theta function](https://ncatlab.org/nlab/show/Jacobi+theta+function). It says: “The fundamental example of theta functions is the Jacobi theta function given by”

**Paper or page:** [Kronecker theta function and a decomposition theorem for theta functions I](https://arxiv.org/abs/2012.01670v1). It says: “θ₃(z\|τ) = θ₃(z+π\|τ) = q¹ᐟ² e²ⁱᶻ θ₃(z+πτ\|τ)”

**Sources:** none listed.

### Arithmetic–geometric means evaluate elliptic integrals

**Remember:** The arithmetic–geometric mean of positive a and b is the common limit of repeatedly replacing them with (a + b)/2 and √(ab).

*Makes the theorem clean to state or prove.* MSC 33E05 (Elliptic functions and integrals). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The arithmetic–geometric mean of positive numbers a and b is the common limit of repeatedly replacing them by (a + b)/2 and √(ab).

**Problem.** For 0 ≤ k &lt; 1, let K(k) be the complete elliptic integral of 1/√(1 − k² sin²t) over 0 ≤ t ≤ π/2. Then K(k) = π/(2M), where M is the arithmetic–geometric mean of 1 and √(1 − k²).

**How the definition helps.** By Landen’s transformation, one such step does not change the integral of 1/√(a²cos²t + b²sin²t) over \[0,π/2\]. Starting from a = 1 and b = √(1 − k²), that integral is K(k), and it is the same at every step. Both means tend to M, and every integrand is bounded by 1/b for the initial b, so dominated convergence makes the limit (π/2)/M (our own limit argument).

**Wikipedia:** [Landen's transformation](https://en.wikipedia.org/wiki/Landen%27s_transformation). It says: “In the limit, the integrand becomes a constant, so that integration is trivial”

**Sources:** none listed.

### Elliptic gamma factors cancel under inversion

**Remember:** For 0 &lt; \|p\|, \|q\| &lt; 1, the elliptic gamma function Γ(z; p, q) is the meromorphic product ∏<sub>m,n≥0</sub> (1 − p<sup>m+1</sup>q<sup>n+1</sup>/z)/(1 − p<sup>m</sup> q<sup>n</sup> z) on z ≠ 0.

*True by definition.* MSC 33E05 (Elliptic functions and integrals), 33D65. arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For nonzero p, q with \|p\|, \|q\| &lt; 1, the elliptic gamma function Γ(z;p,q) is the product over m, n ≥ 0 of (1 − pᵐ⁺¹qⁿ⁺¹/z)/(1 − pᵐqⁿz). It is a meromorphic function of z ≠ 0.

**Problem.** The elliptic gamma function satisfies Γ(z;p,q)·Γ(pq/z;p,q) = 1, as meromorphic functions of z ≠ 0.

**How the definition helps.** Replacing z by pq/z turns each numerator into the matching denominator and back. So the product at pq/z is the reciprocal of the product at z, factor by factor (our own calculation). The work lies in proving that the double product converges away from its poles.

**Wikipedia:** [Elliptic gamma function](https://en.wikipedia.org/wiki/Elliptic_gamma_function). It says: “Γ(z;p,q) = 1/Γ(pq/z;p,q)”

**Sources:**

- [S. N. M. Ruijsenaars, First order analytic difference equations and integrable quantum systems (1997)](https://doi.org/10.1063/1.531809)

### Lattice sums give Weierstrass scaling

**Remember:** For a lattice Λ spanned over ℤ by two ℝ-independent complex numbers and z ∉ Λ, Weierstrass’s ℘(z; Λ) is z⁻² + ∑\_{λ∈Λ∖{0}} ((z − λ)⁻² − λ⁻²).

*True by definition.* MSC 33E05 (Elliptic functions and integrals). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A lattice Λ is the set of integer combinations of two complex numbers that are independent over ℝ. For z outside Λ, the Weierstrass function ℘(z; Λ) is z⁻² plus the sum of (z − λ)⁻² − λ⁻² over nonzero λ in Λ.

**Problem.** For every nonzero complex number c, the Weierstrass function satisfies ℘(cz; cΛ) = ℘(z; Λ)/c².

**How the definition helps.** Every term of the sum is homogeneous of degree −2 in z and λ together. So replacing z by cz and Λ by cΛ multiplies every term by 1/c² (our own). Absolute convergence away from the lattice allows the two sums to be compared term by term.

**Wikipedia:** [Weierstrass elliptic function](https://en.wikipedia.org/wiki/Weierstrass_elliptic_function). It says: “℘ is a homogeneous function in that”

**Sources:** none listed.

### One mean step gives Landen’s identity

**Remember:** With M(a, b) the arithmetic–geometric mean of a, b &gt; 0—the common limit of iterating (a + b)/2 and √(ab)—K(k) = π/(2M(1, √(1 − k²))) for 0 &lt; k &lt; 1.

*True by definition.* MSC 33E05 (Elliptic functions and integrals). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The arithmetic–geometric mean M(a,b) of positive numbers a and b is the common limit of repeatedly replacing them by (a + b)/2 and √(ab). For 0 &lt; k &lt; 1, define K(k) = π/(2M(1,√(1 − k²))). Gauss showed that K(k) is the integral of 1/√(1 − k² sin²θ) over \[0,π/2\].

**Problem.** Write h = √(1 − k²). Then K(k) = 2K((1 − h)/(1 + h))/(1 + h).

**How the definition helps.** One step does not change the arithmetic–geometric mean, and scaling both inputs scales it (our own). One step sends 1 and h to A = (1 + h)/2 and √h, so scaling gives M(1,h) = A·M(1, √h/A) (our own). With u = (1 − h)/(1 + h), one has √(1 − u²) = √h/A, so K(k) = K(u)/A, which is the identity.

**Wikipedia:** [Arithmetic–geometric mean](https://en.wikipedia.org/wiki/Arithmetic%E2%80%93geometric_mean). It says: “K(k) = π/(2M(1,√(1−k²))).”

**Sources:** none listed.

### Sigma factors give Weierstrass differences

**Remember:** For a lattice Λ spanned over ℤ by two ℝ-independent complex numbers, Weierstrass’s sigma function σ(u) is u ∏\_{λ∈Λ∖{0}} (1 − u/λ)exp(u/λ + u²/(2λ²)).

*Makes the theorem clean to state or prove.* MSC 33E05 (Elliptic functions and integrals). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let Λ be a lattice, the set of integer combinations of two complex numbers independent over ℝ. The Weierstrass sigma function σ(u) is u times the product over nonzero λ in Λ of (1 − u/λ)exp(u/λ + u²/(2λ²)).

**Problem.** Let ℘ be the Weierstrass function of Λ, the even Λ-periodic meromorphic function with poles only at lattice points and ℘(u) − 1/u² → 0 at 0. For v outside Λ, ℘(u) − ℘(v) = −σ(u + v)σ(u − v)/(σ(u)²σ(v)²), as meromorphic functions of u.

**How the definition helps.** The sigma function is entire and odd, with simple zeros exactly at the lattice points. So the quotient −σ(u + v)σ(u − v)/(σ(u)²σ(v)²) has zeros at ±v and double poles at lattice points, counted with multiplicity like ℘(u) − ℘(v) (our own proof). The period formulas of σ make it elliptic, so its ratio to ℘(u) − ℘(v) is a pole-free elliptic function and hence constant. Both have leading term 1/u² at u = 0, so the constant is one.

**Wikipedia:** [Weierstrass elliptic function](https://en.wikipedia.org/wiki/Weierstrass_elliptic_function). It says: “℘(u)−℘(v)=−σ(u+v)σ(u−v)/(σ(u)²σ(v)²).”

**Sources:** none listed.

### Subtracting 1/λ² makes the Weierstrass ℘ series converge without a constant

**Remember:** For a lattice Λ spanned over ℤ by two ℝ-independent complex numbers, the Weierstrass function is ℘(z) = 1/z² + ∑\_{λ∈Λ∖{0}} (1/(z − λ)² − 1/λ²).

*Makes the theorem clean to state or prove.* MSC 33E05 (Elliptic functions and integrals), 30D30. arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let Λ be a lattice, the set of integer combinations of two complex numbers independent over ℝ. The Weierstrass function is ℘(z) = 1/z² + ∑(1/(z − λ)² − 1/λ²), summed over nonzero λ in Λ.

**Problem.** The Weierstrass function ℘ is even, has every λ in Λ as a period, and has a double pole at each lattice point. It satisfies (℘′)² = 4℘³ − g₂℘ − g₃, where g₂ = 60∑λ⁻⁴ and g₃ = 140∑λ⁻⁶ over nonzero λ in Λ.

**How the definition helps.** Subtracting 1/λ² makes each term of size about 1/\|λ\|³ for large λ, so the series converges absolutely and locally uniformly off Λ. Convergence makes evenness and the double poles visible term by term, and ℘′ = −2∑1/(z − λ)³ is periodic by reindexing (our own proof). So a lattice shift adds a constant to ℘, which is zero by evenness at the half-period. The Laurent expansion at 0 makes (℘′)² − 4℘³ + g₂℘ + g₃ entire, periodic and zero at 0, so Liouville’s theorem makes it zero.

**Wikipedia:** [Weierstrass elliptic function](https://en.wikipedia.org/wiki/Weierstrass_elliptic_function), [Elliptic function](https://en.wikipedia.org/wiki/Elliptic_function). It says: “It is constructed in such a way that it has a pole of order two at every lattice point. The term −1/λ² is there to make the series convergent.”

**Sources:** none listed.

### Theta quotients avoid amplitude branches

**Remember:** Jacobi’s sn, cn, dn(u) scale θ₁/θ₄, θ₂/θ₄, θ₃/θ₄ at πu/(2K) with nome exp(−πK′/K) to sn′(0) = cn(0) = dn(0) = 1, where K(m) = ∫₀<sup>π/2</sup> dt/√(1 − m sin²t), K′ = K(1 − m), 0 &lt; m &lt; 1.

*True by definition.* MSC 33E05 (Elliptic functions and integrals). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Jacobi’s elliptic functions sn, cn and dn of u are defined as constant multiples of θ₁/θ₄, θ₂/θ₄ and θ₃/θ₄, quotients of Jacobi theta series, which are entire functions. Each theta series is evaluated at πu/(2K) with nome exp(−πK′/K), and the constants make sn′(0) = 1 and cn(0) = dn(0) = 1. Here 0 &lt; m &lt; 1, K is the integral of 1/√(1 − m sin²t) from 0 to π/2, and K′ uses 1 − m.

**Problem.** Jacobi’s elliptic functions sn, cn and dn are single-valued meromorphic functions of u on the whole complex plane.

**How the definition helps.** A quotient of two entire functions is single-valued and meromorphic, so the claim holds at once. The amplitude definition instead inverts an elliptic integral and must choose a branch (our own comparison). The real work is to show that the quotients agree with the amplitude functions on the real line.

**Wikipedia:** [Jacobi elliptic functions](https://en.wikipedia.org/wiki/Jacobi_elliptic_functions). It says: “Equivalently, Jacobi's elliptic functions can be defined in terms of the theta functions.”

**Sources:** none listed.

### Theta series solve heat equations

**Remember:** With Jacobi’s θ(z, τ) = ∑<sub>n∈ℤ</sub> exp(πin²τ + 2πinz) for Im τ &gt; 0, u(x, t) = θ(x, 4πit) weights exp(2πinx) by exp(−4π²n²t) on the circumference-1 circle for t &gt; 0.

*True by definition.* MSC 33E05 (Elliptic functions and integrals), 35K05. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Jacobi theta function θ(z,τ) is the sum of exp(πin²τ + 2πinz) over all integers n, for Im τ &gt; 0. For x on the circle of circumference one and t &gt; 0, put u(x,t) = θ(x, 4πit), so the Fourier mode exp(2πinx) carries the weight exp(−4π²n²t).

**Problem.** The function u solves the heat equation: its time derivative equals its second space derivative for t &gt; 0. As t decreases to zero, u tends to the point mass at 0, tested against smooth periodic functions.

**How the definition helps.** The weight exp(−4π²n²t) has time derivative −4π²n² times itself, which matches the second space derivative of exp(2πinx). Exponential decay in n justifies differentiating the series term by term for t &gt; 0. As t → 0 every weight tends to one, so Fourier inversion gives the point mass at 0.

**nLab:** [Jacobi theta function](https://ncatlab.org/nlab/show/Jacobi+theta+function). It says: “The fundamental example of theta functions is the Jacobi theta function given by”

**Wikipedia:** [Theta function](https://en.wikipedia.org/wiki/Theta_function). It says: “The Jacobi theta function is the fundamental solution of the one-dimensional heat equation with spatially periodic boundary conditions.”

**Sources:** none listed.

### Two periods forbid lone simple poles

**Remember:** An elliptic function is meromorphic on ℂ with two ℝ-independent periods ω₁, ω₂, and a period parallelogram has vertices p, p + ω₁, p + ω₁ + ω₂, p + ω₂.

*Rules out counterexamples.* MSC 33E05 (Elliptic functions and integrals). arXiv math.CV. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An elliptic function is a meromorphic function on ℂ that repeats under two shifts ω₁ and ω₂ that are linearly independent over the real numbers. A period parallelogram has vertices p, p + ω₁, p + ω₁ + ω₂ and p + ω₂, for some point p.

**Problem.** An elliptic function cannot have exactly one pole per period parallelogram if that pole is simple.

**How the definition helps.** An elliptic function takes the same values on opposite edges of a period parallelogram. So when the edges avoid poles, opposite edge integrals cancel, and the residue theorem makes the enclosed residues sum to zero (our own proof). A single simple pole has nonzero residue, so it cannot occur alone. The singly periodic cot z has one simple pole per period strip (our own counterexample).

**Wikipedia:** [Elliptic function](https://en.wikipedia.org/wiki/Elliptic_function). It says: “Every elliptic function has finitely many poles in ℂ/Λ and the sum of its residues is zero.”

**Sources:** none listed.

### Weierstrass coordinates generate elliptic functions

**Remember:** For a lattice Λ = ℤω₁ + ℤω₂ of ℝ-independent ω₁, ω₂ ∈ ℂ, Weierstrass’s ℘ is the even Λ-periodic meromorphic function with double poles exactly at Λ and ℘(z) − 1/z² → 0 as z → 0.

*Makes the theorem clean to state or prove.* MSC 33E05 (Elliptic functions and integrals), 30F10. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a lattice Λ, the set of all integer combinations of two complex numbers independent over the reals. Its Weierstrass function ℘ is the even Λ-periodic meromorphic function with double poles exactly at Λ and with ℘(z) − 1/z² → 0 as z → 0.

**Problem.** Every elliptic function for Λ, that is every Λ-periodic meromorphic function on ℂ, is a rational expression in ℘ and ℘′.

**How the definition helps.** The function ℘ takes each value only at the points ±z modulo Λ, and its derivative ℘′ is odd. Every elliptic function is an even one plus ℘′ times an even one, since the odd part divided by ℘′ is even (our own). Because ℘ identifies only z and −z, an even elliptic function is a meromorphic function of ℘ on the Riemann sphere. A meromorphic function on the sphere is rational.

**Wikipedia:** [Elliptic function](https://en.wikipedia.org/wiki/Elliptic_function). It says: “Every elliptic function with respect to a given period lattice Λ can be expressed as a rational function in terms of ℘ and ℘′.”

**Sources:** none listed.

### A Gaussian contour makes reciprocal gamma entire

**Remember:** For σ &gt; 0 and w = σ + it, the reciprocal gamma function 1/Γ(z) is (1/π) ∫<sub>-∞</sub><sup>∞</sup> w<sup>1−2z</sup> exp(w²) dt using the principal logarithm of w.

*True by definition.* MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix σ &gt; 0 and put w = σ + it for real t. Define the reciprocal gamma function 1/Γ(z) as 1/π times the integral over all real t of w¹⁻²ᶻexp(w²). The power w¹⁻²ᶻ uses the principal logarithm of w.

**Problem.** The reciprocal gamma function is entire, meaning that it is complex differentiable everywhere.

**How the definition helps.** Since \|exp(w²)\| = exp(σ² − t²) is a Gaussian in t, it beats the power growth of w¹⁻²ᶻ uniformly for z in a compact set (our own proof). The integrand is entire in z, so the integral is entire (our own proof). The hard part is to show that this integral equals the reciprocal of the usual gamma function (our own account).

**Paper or page:** [A Unifying Integral Representation of the Gamma Function and Its Reciprocal](https://arxiv.org/abs/2506.12112v1). It says: “1/Γ(z) = (1/π)G(z), ∀ z ∈ ℂ”

**Sources:**

- [Peter Reinhard Hansen and Chen Tong, A Unifying Integral Representation of the Gamma Function and Its Reciprocal, Theorem 1](https://arxiv.org/abs/2506.12112v1)

### Bernoulli corrections preserve distribution

**Remember:** For n ≥ 2 and 0 &lt; \|z\| &lt; 1, Zagier’s single-valued P<sub>n</sub>(z) is the real or imaginary part for odd or even n of ∑<sub>0≤k&lt;n</sub> B<sub>k</sub>(2 log\|z\|)<sup>k</sup> Li<sub>n−k</sub>(z)/k! with B₁ = −1/2, extended off 0, 1.

*True by definition. Confidence: medium.* MSC 33B30 (Higher logarithm functions), 11G55. arXiv math.CA, math.NT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** For 0 &lt; \|z\| &lt; 1, form the sum of Bₖ(2 log\|z\|)ᵏLiₙ₋ₖ(z)/k! over 0 ≤ k &lt; n, with Bernoulli numbers Bₖ and B₁ = −1/2. For n ≥ 2, Zagier’s single-valued polylogarithm Pₙ(z) is the real part of this sum for odd n and the imaginary part for even n. It extends to a single-valued real-analytic function away from 0 and 1, with continuous limits there.

**Problem.** For integers n,m≥2 and nonzero complex z, Pₙ(zᵐ) equals mⁿ⁻¹ times the sum of Pₙ(ωz) over all mth roots of unity ω.

**How the definition helps.** The polylogarithm distribution law says that Liₛ(zᵐ) is mˢ⁻¹ times the sum of Liₛ(ωz) over the mth roots of unity ω (our own). So in term k, log\|zᵐ\| = m log\|z\| gives mᵏ and the law gives mⁿ⁻ᵏ⁻¹, a total factor mⁿ⁻¹ (our own). Inside the unit disk this proves the identity term by term (our own). The single-valued continuation then carries it to all nonzero z (our own).

**nLab:** [polylogarithm](https://ncatlab.org/nlab/show/polylogarithm). It says: “Polylogarithms Liₙ(x) generalize dilogarithms.”

**Paper or page:** [Clean Single-Valued Polylogarithms](https://arxiv.org/abs/2104.04344v2). It says: “For any $x\\in \\mathbb {C}\\setminus \\{ 0,1\\} $ and any $n\\in \\mathbb {Z}<sub>&gt;1</sub>$, we have\\begin{gather\*}  I<sup>{\\mathrm{csv}}</sup><sub>n</sub>(x) = 2 (-1)<sup>n</sup> \\Bigg\[P<sub>n</sub>(x) +\\frac{1}{n}\\sum <sub>k=1</sub><sup>\\lceil n/2\\rceil -1</sup>(n-2k-1) \\frac{\\log <sup>2k</sup>\|x\|<sup>2}{</sup>(2k+1)!} P<sub>n-2k</sub>(x)\\Bigg\]. \\end{gather\*}”

**Sources:**

- [Don Zagier, Polylogarithms, Dedekind zeta functions, and the algebraic K-theory of fields (1990)](https://people.mpim-bonn.mpg.de/zagier/files/scanned/PolylogsDedekindZetaAndKTheory/fulltext.pdf)
- [Steven Charlton, Claude Duhr and Herbert Gangl, Clean Single-Valued Polylogarithms (2021)](https://arxiv.org/abs/2104.04344v2)

### Clean polylogarithms give Clausen values

**Remember:** For n &gt; 1, z ≠ 0, 1, and H = log\|z\|², the clean single-valued polylogarithm is 2(−1)<sup>n</sup>(P<sub>n</sub>(z) + ∑<sub>1≤k&lt;(n−1)/2</sub> (n − 2k − 1)H<sup>2k</sup> P<sub>n−2k</sub>(z)/(n(2k + 1)!)), using Zagier’s P<sub>j</sub>.

*True by definition.* MSC 33B30 (Higher logarithm functions), 11G55. arXiv math.NT, math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Zagier’s single-valued polylogarithm Pⱼ(z) is the real part of Liⱼ(z) for odd j, or the imaginary part for even j, plus terms with a factor log\|z\|. For integer n &gt; 1 and z ≠ 0, 1, the clean single-valued polylogarithm of z is 2(−1)ⁿ times the sum of Pₙ(z) and correction terms. The correction terms are (n − 2k − 1)H²ᵏPₙ₋₂ₖ(z)/(n(2k + 1)!) for integers 1 ≤ k &lt; (n − 1)/2, with H = log\|z\|².

**Problem.** At a root of unity z = exp(iθ) other than 1, the clean single-valued polylogarithm of z equals 2(−1)ⁿClₙ(θ). Here the Clausen function Clₙ(θ) is the real part of Liₙ(z) for odd n and the imaginary part for even n.

**How the definition helps.** On the unit circle H = 0, so every correction term vanishes and the clean single-valued polylogarithm is 2(−1)ⁿPₙ(z) (our own calculation). The terms of Pₙ with a factor log\|z\| vanish there too, so Pₙ(z) is the real or imaginary part of Liₙ(z) alone. That part is Clₙ(θ).

**Paper or page:** [Clean Single-Valued Polylogarithms](https://arxiv.org/abs/2104.04344v2). It says: “Then Iₙᶜˢᵛ(ξ(N)ᵃ) = 2(−1)ⁿ Clₙ(2πa/N)”

**Sources:**

- [Steven Charlton, Claude Duhr and Herbert Gangl, Clean Single-Valued Polylogarithms (2021)](https://arxiv.org/abs/2104.04344v2)

### Cross ratios organize fiber identities

**Remember:** With Bloch–Wigner’s D(z) = Im Li₂(z) + arg(1 − z) log\|z\| extended continuously to the Riemann sphere, V(a, b, c, d) applies D to the cross ratio (a − c)(b − d)/((a − d)(b − c)).

*Makes the theorem clean to state or prove.* MSC 33B30 (Higher logarithm functions), 39B32. arXiv math.CA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Bloch–Wigner dilogarithm is D(z) = Im Li₂(z) + arg(1 − z) log\|z\|, extended continuously to the Riemann sphere. For four distinct points a, b, c, d of the Riemann sphere, V(a,b,c,d) is D of their cross ratio (a − c)(b − d)/((a − d)(b − c)). When one point is ∞, the cross ratio is a limit.

**Problem.** Let φ be a rational map of degree n ≥ 1, let A, B, C, D be distinct, and fix a with φ(a) = A. Then the sum of V(a,b,c,d) over all preimages b, c, d of B, C, D, counted with multiplicity, is nV(A,B,C,D).

**How the definition helps.** Gangl’s Theorem 2.1 supplies the equality, from the generalized functional equation of the dilogarithm. The definition of V adds one formula that holds for every choice of targets, including ∞ (our own explanation).

**nLab:** [cross ratio](https://ncatlab.org/nlab/show/cross+ratio). It says: “The cross ratio (A,B;C,D) is then the image of D under this isomorphism.”

**Sources:**

- [Herbert Gangl, Functional equations for higher logarithms (2003)](https://maths.dur.ac.uk/users/herbert.gangl/feq_polylogs.pdf)
- [Don Zagier, The Dilogarithm Function (2007)](https://maths.dur.ac.uk/users/herbert.gangl/dilog.pdf)

### Dilogarithm endpoints give Mahler measure

**Remember:** On the unit circle, the Bloch–Wigner dilogarithm D(exp(iθ)) is ∫₀<sup>θ</sup> −log\|1 − exp(it)\| dt.

*True by definition.* MSC 33B30 (Higher logarithm functions), 11R06. arXiv math.NT, math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a point exp(iθ) of the unit circle, the Bloch–Wigner dilogarithm D(exp(iθ)) is the integral of −log\|1 − exp(it)\| from 0 to θ.

**Problem.** The logarithmic Mahler measure of 1 + x + y is the mean of log\|1 + x + y\| on the torus \|x\| = \|y\| = 1. It equals D(exp(iπ/3))/π.

**How the definition helps.** Jensen's formula averages out y and leaves the mean over x of max(0, log\|1+x\|) (our own proof). After x ↦ −x this is an integral of log\|1−exp(it)\| over t in \[π/3, 5π/3\], so it equals D(exp(iπ/3)) − D(exp(5iπ/3)). The two endpoint values are opposite, and dividing by 2π gives D(exp(iπ/3))/π.

**Wikipedia:** [Mahler measure](https://en.wikipedia.org/wiki/Mahler_measure). It says: “m(1+x+y) = 3√3/(4π) L(χ₋₃,2)”

**Sources:**

- [Chris Smyth, Appendix 1 in David W. Boyd, Speculations concerning the range of Mahler’s measure (1981)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/S000843950006570X)
- [David W. Boyd and Fernando Rodriguez-Villegas, Mahler’s Measure and the Dilogarithm (I) (2002)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/85ADE50E3B3E825FDF7B5D9C174E44FC/S0008414X00028728a.pdf/mahleras_measure_and_the_dilogarithm_i.pdf)

### Exterior products test dilogarithm identities

**Remember:** For nonzero rational functions ℂ(X)× on a smooth complex curve X, Λ²ℂ(X)× is generated by slot-multiplicative u ∧ v with u ∧ u = 0, and f ≠ 0, 1 has symbol (1 − f) ∧ f.

*True by definition. Confidence: medium.* MSC 33B30 (Higher logarithm functions), 39B32, 11G55. arXiv math.CA, math.NT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let ℂ(X)× be the group of nonzero rational functions on a smooth complex curve X. Its exterior square Λ²ℂ(X)× is generated by symbols u ∧ v that are multiplicative in each slot and alternating, so u ∧ u = 0. The symbol of a rational function f other than 0 and 1 is (1 − f) ∧ f.

**Problem.** Let D(z) = Im Li₂(z) + arg(1 − z) log\|z\| be the Bloch–Wigner dilogarithm. If integers aⱼ satisfy Σaⱼ(1 − fⱼ) ∧ fⱼ = 0, then ΣaⱼD(fⱼ) is locally constant where no fⱼ is 0, 1 or ∞.

**How the definition helps.** The map u ∧ v ↦ log\|u\| d arg v − log\|v\| d arg u sends the symbol (1 − f) ∧ f to −dD(f) (our own). A sum of symbols that is zero maps to zero, so d(ΣaⱼD(fⱼ)) = 0 and the sum is locally constant (our own proof). The map is well defined because it is alternating and additive in each slot. Differentiating D(z) = Im Li₂(z) + arg(1 − z) log\|z\| gives the image of (1 − f) ∧ f.

**nLab:** [dilogarithm](https://ncatlab.org/nlab/show/dilogarithm). It says: “The Bloch–Wigner dilogarithm is defined by D(z) ≔ Im(Li₂(z)) + arg(1−z) log\|z\|.”

**Sources:**

- [Don Zagier, The Dilogarithm Function (2007)](https://maths.dur.ac.uk/users/herbert.gangl/dilog.pdf)

### Logarithm sheets resolve Rogers monodromy

**Remember:** On ℂ∖{0,1}’s cover (z, p, q) with p, q ∈ ℤ continuously gluing log z + pπi and qπi − log(1 − z), extended Rogers R = Li₂(z) + log(z)log(1 − z)/2 + πi(p log(1 − z) + q log z)/2 − π²/6.

*True by definition.* MSC 33B30 (Higher logarithm functions), 11G55, 57K31. arXiv math.CA, math.GT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The logarithm cover of ℂ∖{0,1} consists of triples (z, p, q) with integers p and q. It is glued so that log z + pπi and −log(1 − z) + qπi are continuous, where log and Li₂ below are principal branches. The extended Rogers dilogarithm is R(z,p,q) = Li₂(z) + log(z)log(1 − z)/2 + πi(p log(1 − z) + q log z)/2 − π²/6.

**Problem.** The extended Rogers dilogarithm R is continuous across the cuts, as a function on the logarithm cover with values in ℂ/π²ℤ.

**How the definition helps.** Crossing a cut changes a logarithm and its sheet index together, and the p and q terms cancel every jump that depends on z (our own account of Neumann's cut calculation). Across the negative axis only an integer multiple of qπ² is left. Across (1,∞) only an integer multiple of pπ² is left.

**nLab:** [Bloch group](https://ncatlab.org/nlab/show/Bloch+group). It says: “Accordingly H₃ᵍʳᵖ(♭ PSL(2,ℂ), ℤ) itself is also called the extended Bloch group”

**Sources:**

- [Walter D. Neumann, Extended Bloch group and the Cheeger–Chern–Simons class (2004)](https://msp.org/gt/2004/8-1/gt-v8-n1-p10-p.pdf)

### Rogers complements simplify cluster sums

**Remember:** With Rogers’s L(u) = Li₂(u) + log(u)log(1 − u)/2 on (0, 1) and u = y/(1 + y), a cluster step is negative if its min-tropical monomial has nonpositive exponents, not all zero.

*Makes the theorem clean to state or prove.* MSC 33B30 (Higher logarithm functions), 13F60. arXiv math.CA. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Rogers dilogarithm is L(u) = Li₂(u) + log(u)log(1 − u)/2 for 0 &lt; u &lt; 1. Along a sequence of cluster mutations, each step gives u = y/(1 + y), where y is the mutated coefficient at positive initial values. A step is negative when its tropical monomial, computed with minimum in place of addition, has nonpositive exponents, not all zero.

**Problem.** Suppose the mutations return the initial matrix and coefficient variables up to the same permutation. Then the sum of L(u) over the steps that are not negative, minus the sum of L(1 − u) over the negative steps, is zero.

**How the definition helps.** The Rogers dilogarithm satisfies L(u) + L(1 − u) = π²/6. The periodic mutation theorem says the sum of L(u) over all steps is π²/6 times the number of negative steps. On each negative step L(u) = π²/6 − L(1 − u), so moving each π²/6 across leaves the signed sum zero (our own explanation).

**nLab:** [dilogarithm](https://ncatlab.org/nlab/show/dilogarithm). It says: “the Bloch group, CFT, Liouville gravity, hyperbolic geometry and cluster transformations”

**Wikipedia:** [Dilogarithm](https://en.wikipedia.org/wiki/Dilogarithm). It says: “Abel's functional equation or five-term relation”

**Sources:**

- [Rinat M. Kashaev and Tomoki Nakanishi, Classical and Quantum Dilogarithm Identities (2011)](https://sigma-journal.com/2011/102/)

### Rogers coordinates telescope a series

**Remember:** For Rogers’s L(t) = Li₂(t) + log(t)log(1 − t)/2 on (0, 1) with L(0) = 0, the five-term step sends (x, y) to (x(1 − y)/(1 − xy), y(1 − x)/(1 − xy)).

*True by definition.* MSC 33B30 (Higher logarithm functions), 39B32. arXiv math.CA, math.NT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Rogers dilogarithm is L(t) = Li₂(t) + log(t)log(1 − t)/2 for 0 &lt; t &lt; 1, with L(0) = 0. The five-term step sends a pair (x,y) to (x′,y′), where x′ = x(1 − y)/(1 − xy) and y′ = y(1 − x)/(1 − xy).

**Problem.** For 0 &lt; b &lt; a &lt; 1, start at (x₀,y₀) = (a,b) and apply the five-term step repeatedly to get (xₙ,yₙ). The sum of L(xₙyₙ) over integers n ≥ 0 is L(a) + L(b) − L((a − b)/(1 − b)).

**How the definition helps.** The five-term relation says L(x) + L(y) = L(xy) + L(x′) + L(y′). So the sum of L(xₙyₙ) over n &lt; N telescopes to L(a) + L(b) − L(x<sub>N</sub>) − L(y<sub>N</sub>) (our own). Both coordinates decrease, and (1 − xₙ)/(1 − yₙ) stays equal to (1 − a)/(1 − b). The limit pair is fixed by the step, so yₙ → 0 and xₙ → (a − b)/(1 − b), with L(0) = 0.

**Wikipedia:** [Dilogarithm](https://en.wikipedia.org/wiki/Dilogarithm). It says: “L(x)+L(y)=L(xy)+L(x(1−y)/(1−xy))+L(y(1−x)/(1−xy)).”

**Paper or page:** [A Dilogarithm Series and a Generalization of a Theorem of Bridgeman](https://arxiv.org/abs/2410.21619v2). It says: “The terms xₙ and yₙ satisfy the recurrence relations xₙ₊₁ = xₙ(1−yₙ)/(1−xₙyₙ), and yₙ₊₁ = yₙ(1−xₙ)/(1−xₙyₙ).”

**Sources:**

- [Chance Sanford, A Dilogarithm Series and a Generalization of a Theorem of Bridgeman (Integers, 2025)](https://arxiv.org/abs/2410.21619v2)

### Trilogarithm corrections make sums constant

**Remember:** For A = log\|z\| and B = log\|1 − z\| with Li<sub>n</sub> = ∑ z<sup>k</sup>/k<sup>n</sup>, Zagier’s single-valued trilogarithm P₃(z) = Re Li₃(z) − A Re Li₂(z) − A²B/3 extends real-analytically across \[1, ∞).

*True by definition. Confidence: medium.* MSC 33B30 (Higher logarithm functions), 11G55. arXiv math.CA, math.NT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let A = log\|z\| and B = log\|1 − z\|. Zagier’s single-valued trilogarithm is P₃(z) = Re Li₃(z) − A Re Li₂(z) − A²B/3, extended real-analytically across the cut \[1,∞). Here Liₙ is the polylogarithm Σzᵏ/kⁿ, continued analytically.

**Problem.** Zagier’s single-valued trilogarithm satisfies P₃(z) + P₃(1 − z) + P₃(1 − 1/z) = ζ(3) for z ∉ {0,1}.

**How the definition helps.** The derivative of P₃ is −D(z) d arg z + (A/3)(B dA − A dB), where D(z) = Im Li₂(z) + arg(1 − z) log\|z\| is the Bloch–Wigner dilogarithm (our own). Since D(1 − z) = −D(z) and D(1 − 1/z) = D(z), the angle terms of the three derivatives cancel, and the log terms sum to zero (our own). So the sum is constant, and letting z → 0 with P₃(1/z) = P₃(z) gives the constant ζ(3) (our own).

**nLab:** [polylogarithm](https://ncatlab.org/nlab/show/polylogarithm). It says: “Polylogarithms Liₙ(x) generalize dilogarithms.”

**Sources:**

- [Don Zagier, Polylogarithms, Dedekind zeta functions, and the algebraic K-theory of fields (1990)](https://people.mpim-bonn.mpg.de/zagier/files/scanned/PolylogsDedekindZetaAndKTheory/fulltext.pdf)

### Normalized convolution joins parameters

**Remember:** Normalized finite free multiplicative convolution of degree ≤ n polynomials with constant term 1 divides the product of their x<sup>k</sup> coefficients by (−1)<sup>k</sup> binom(n, k).

*True by definition.* MSC 33C20 (Generalized hypergeometric series, \_pF<sub>q</sub>). arXiv math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take two polynomials of degree at most n with constant term one. Their finite free multiplicative convolution, normalized to constant term one, has xᵏ coefficient equal to the product of their xᵏ coefficients divided by Bₖ = (−1)ᵏ binom(n,k). A hypergeometric polynomial with upper parameter −n has xᵏ coefficient (−n)ₖ/k! times a ratio of rising factorials (a)ₖ of its other upper and lower parameters (our own).

**Problem.** Take two terminating hypergeometric polynomials, each with upper parameter −n, whose lower rising products are nonzero up to degree n. Their convolution is the hypergeometric polynomial with upper parameter −n and the two remaining parameter lists joined.

**How the definition helps.** Each xᵏ coefficient of a hypergeometric polynomial with upper parameter −n contains Bₖ = (−n)ₖ/k! once (our own). The product of two such coefficients contains Bₖ twice, and the convolution removes one copy. What remains is the coefficient of the hypergeometric polynomial with both parameter lists joined.

**Paper or page:** [Zeros of generalized hypergeometric polynomials via finite free convolution. Applications to multiple orthogonality](https://arxiv.org/abs/2404.11479v2). It says: “then their n-th free multiplicative convolution is given by”

**Sources:**

- [Andrei Martinez-Finkelshtein, Rafael Morales, Daniel Perales. Zeros of generalized hypergeometric polynomials via finite free convolution. Applications to multiple orthogonality](https://arxiv.org/abs/2404.11479v2)

### Divided differences clear Uvarov denominators

**Remember:** A Uvarov change replaces a matrix measure μ on ℝ by ν with dν(x)R(x) = L(x)dμ(x) for polynomial matrices L, R; its Cauchy transform integrates entries against 1/(z − x).

*True by definition.* MSC 33C47 (Other special orthogonal polynomials and functions), 42C05. arXiv math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Uvarov change replaces a matrix measure μ on the real line by a matrix measure ν with dν(x)R(x) = L(x)dμ(x), for polynomial matrices L and R. The Cauchy transform of a matrix measure at z integrates each entry against 1/(z − x).

**Problem.** For z outside both supports, the new Cauchy transform times R(z) equals L(z) times the old one plus a polynomial matrix. This needs finite moments up to the degrees of L and R, and the polynomial has degree below the larger of them.

**How the definition helps.** Each divided difference (R(z) − R(x))/(z − x) is a polynomial in z and x. Write R(z) = R(x) + (R(z) − R(x)) inside the integral and use the measure relation (our own). This gives L(z) times the old Cauchy transform plus integrals of divided differences of L and R, which are polynomials in z (our own). Their degree is below the larger of the degrees of L and R.

**Paper or page:** [Uvarov Perturbations for Multiple Orthogonal Polynomials of the Mixed Type on the Step-Line](https://arxiv.org/abs/2510.13754v1). It says: “induces a matrix linear spectral transformation of the form”

**Sources:**

- [Manuel Mañas, Miguel Rojas. Uvarov Perturbations for Multiple Orthogonal Polynomials of the Mixed Type on the Step-Line](https://arxiv.org/abs/2510.13754v1)

### Double shifts detect Wronskian zeros

**Remember:** For finite-moment measures μ₁, …, μᵣ, n = (n₁, …, nᵣ) summing to N is normal when a unique monic degree-N polynomial is orthogonal to polynomials of degree &lt; nⱼ in each μⱼ.

*Makes the theorem clean to state or prove.* MSC 33C47 (Other special orthogonal polynomials and functions), 42C05. arXiv math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let μ₁,…,μᵣ be measures with finite moments, and let n = (n₁,…,nᵣ) be a list of counts with sum N. The list n is normal when exactly one monic polynomial of degree N is orthogonal to 1, x, …, x<sup>(nⱼ−1)</sup> in each μⱼ. Equivalently, no nonzero polynomial of degree below N meets these N conditions (our own).

**Problem.** Let n be a normal list, and let n + eⱼ, which adds one to count j, also be normal. The Wronskian of their two polynomials vanishes at z exactly when multiplying every measure by (x − z)² destroys normality of n.

**How the definition helps.** Normality makes the polynomials for n and n + eⱼ a basis of the polynomials of degree at most N+1 that meet the conditions for n (our own proof). Their Wronskian vanishes at z exactly when a nonzero combination has a double zero at z. Dividing it by (x−z)² gives a nonzero solution of degree below N for the measures (x−z)²μⱼ, which is exactly a loss of normality.

**Paper or page:** [Zeros of Multiple Orthogonal Polynomials: Location and Interlacing](https://arxiv.org/abs/2503.15122v1). It says: “Assume n and n + eⱼ are normal for μ.”

**Sources:**

- [Rostyslav Kozhan, Marcus Vaktnäs. Zeros of Multiple Orthogonal Polynomials: Location and Interlacing](https://arxiv.org/abs/2503.15122v1)

### Separate intervals locate orthogonal zeros

**Remember:** For positive finite-moment μ₁, …, μᵣ infinitely supported in disjoint closed ℝ-intervals, the Angelesco polynomial is monic of degree ∑ nⱼ and μⱼ-orthogonal to polynomials of degree &lt; nⱼ.

*Rules out counterexamples.* MSC 33C47 (Other special orthogonal polynomials and functions). arXiv math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take positive measures μ₁,…,μᵣ with all moments finite and infinite supports in disjoint closed real intervals. Their Angelesco polynomial P is monic of degree n₁ + ⋯ + nᵣ and, for each j, orthogonal in μⱼ to every polynomial of degree below nⱼ.

**Problem.** The polynomial has exactly nⱼ simple zeros inside interval j for each j.

**How the definition helps.** Separate intervals let us count sign changes for each measure without counting any root twice (our own). In interval j, let Q be the product of the linear factors at the interior sign changes of P. Then PQ has constant sign there and nonzero integral, so orthogonality forces Q to have degree at least nⱼ. With two identical uniform measures on \[−1,1\] and index (1,1), x² − 1/3 meets both conditions but has two roots there (our own).

**Paper or page:** [Zeros of Multiple Orthogonal Polynomials: Location and Interlacing](https://arxiv.org/abs/2503.15122). It says: “Then Pₙ has exactly nⱼ zeros on each Γ̊ⱼ, and each zero is simple.”

**Sources:**

- [Rostyslav Kozhan and Marcus Vaktnäs, Zeros of Multiple Orthogonal Polynomials: Location and Interlacing](https://arxiv.org/abs/2503.15122)

### Shifted measures detect zeros

**Remember:** For finite-moment measures μ₁, …, μᵣ, n = (n₁, …, nᵣ) summing to N is normal when exactly one monic degree-N polynomial is orthogonal to polynomials of degree &lt; nⱼ in each μⱼ.

*Makes the theorem clean to state or prove.* MSC 33C47 (Other special orthogonal polynomials and functions), 42C05. arXiv math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let μ₁,…,μᵣ be measures with finite moments, and let n = (n₁,…,nᵣ) be a list of counts with sum N. The list n is normal when exactly one monic polynomial P of degree N is orthogonal to 1, x, …, x<sup>(nⱼ−1)</sup> in each μⱼ. Equivalently, no nonzero polynomial of degree below N meets these conditions (our own).

**Problem.** For a normal list, z is a root of its polynomial exactly when multiplying each measure by x − z destroys normality.

**How the definition helps.** If the list is not normal for the measures (x − z)μⱼ, some nonzero Q of degree below N meets their conditions (our own proof). Then (x − z)Q meets the original conditions, so it is a multiple of P by uniqueness, and P(z) = 0 (our own proof). Conversely, if P(z) = 0, then P/(x − z) meets the modified conditions and has degree below N.

**Paper or page:** [Zeros of Multiple Orthogonal Polynomials: Location and Interlacing](https://arxiv.org/abs/2503.15122v1). It says: “Let n be normal with respect to μ.”

**Sources:**

- [Rostyslav Kozhan, Marcus Vaktnäs. Zeros of Multiple Orthogonal Polynomials: Location and Interlacing](https://arxiv.org/abs/2503.15122v1)

### Macdonald operators give orthogonality

**Remember:** The first Macdonald operator sums xᵢ ↦ qxᵢ weighted by ∏<sub>j≠i</sub>(txᵢ − xⱼ)/(xᵢ − xⱼ); for generic q, t, P\_λ is its symmetric E\_λ-eigenpolynomial with m\_λ coefficient 1.

*True by definition.* MSC 33D52 (Basic orthogonal polynomials and functions associated with root systems (Macdonald polynomials, etc.)). arXiv math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The first Macdonald operator in N variables sums the q-shifts xᵢ ↦ qxᵢ, each weighted by the product of (txᵢ − xⱼ)/(xᵢ − xⱼ) over j ≠ i. For a partition λ with at most N parts, put E\_λ = ∑ᵢ q<sup>(λᵢ)</sup>t<sup>(N−i)</sup>, with λ padded by zeros. For generic q and t, the Macdonald polynomial P\_λ is the symmetric eigenpolynomial with eigenvalue E\_λ in which the monomial symmetric polynomial m\_λ has coefficient one.

**Problem.** For generic q and t, distinct partitions λ and μ have different eigenvalues E\_λ and E\_μ. Then P\_λ and P\_μ are orthogonal for the Macdonald inner product, a certain inner product on symmetric polynomials that depends on q and t.

**How the definition helps.** Eigenvectors of a self-adjoint operator with different eigenvalues are orthogonal, because (E\_λ − E\_μ)⟨P\_λ,P\_μ⟩ = 0. The first Macdonald operator is self-adjoint for the Macdonald inner product, and that fact is the real work. Distinct partitions give distinct E\_λ for generic q and t, because the coefficient of each power t<sup>(N−i)</sup> records the part λᵢ (our own argument).

**Wikipedia:** [Macdonald polynomials](https://en.wikipedia.org/wiki/Macdonald_polynomials). It says: “for an algebra of commuting self-adjoint operators with 1-dimensional eigenspaces”

**Sources:** none listed.

### Balanced parameters give elliptic ratios

**Remember:** With θ(x; p) = ∏<sub>j≥0</sub> (1 − xp<sup>j</sup>)(1 − p<sup>j+1</sup>/x) for 0 &lt; \|p\| &lt; 1, a theta ratio of equally many θ(ax; p) over θ(bx; p) with a, b ≠ 0 is balanced when ∏ a = ∏ b.

*Rules out counterexamples.* MSC 33E05 (Elliptic functions and integrals), 33D15. arXiv math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For 0 &lt; \|p\| &lt; 1, the theta function θ(x;p) is the product of (1 − xpʲ)(1 − pʲ⁺¹/x) over j ≥ 0. A theta ratio has equally many factors θ(ax;p) above and θ(bx;p) below, with all a and b nonzero. The ratio is balanced when the product of the a’s equals the product of the b’s.

**Problem.** A balanced theta ratio is unchanged when x is replaced by px. So it is a meromorphic function on the complex torus formed by identifying each nonzero x with px.

**How the definition helps.** The theta function satisfies θ(px;p) = −θ(x;p)/x. So replacing x by px multiplies each factor by −1/(ax) or −1/(bx), and equal counts leave only the multiplier ∏b/∏a (our own). Balance makes this multiplier one. Without balance, θ(2x;p)/θ(3x;p) gains a factor of 3/2 (our own).

**Wikipedia:** [Elliptic hypergeometric series](https://en.wikipedia.org/wiki/Elliptic_hypergeometric_series). It says: “the ratio cₙ/cₙ₋₁ is an elliptic function of n”

**Sources:**

- [S. Ole Warnaar, Summation and transformation formulas for elliptic hypergeometric series (2002)](https://doi.org/10.1007/s00365-002-0501-6)

### Nonmatching multipliers make residues decisive

**Remember:** For q = exp(2πiτ) with Im τ &gt; 0, a quasi-periodic meromorphic f satisfies f(z + π) = f(z) and f(z + πτ) = exp(−2iy)f(z) with exp(2iy) ≠ qⁿ for all n ∈ ℤ.

*Rules out counterexamples.* MSC 33E05 (Elliptic functions and integrals). arXiv math.CV. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Fix τ with Im τ &gt; 0 and put q = exp(2πiτ). A meromorphic function f is quasi-periodic with multiplier exp(−2iy) if f(z + π) = f(z) and f(z + πτ) = exp(−2iy)f(z). We assume that exp(2iy) ≠ qⁿ for every integer n.

**Problem.** A quasi-periodic function with such a multiplier and only simple poles is determined by the locations and residues of its poles in one period parallelogram.

**How the definition helps.** Two functions with the same pole data differ by a pole-free function with the same multiplier, which π-periodicity makes a series of terms cₙexp(2inz) (our own). The shift by πτ multiplies term n by qⁿ, never by exp(−2iy), so every cₙ vanishes. At y = 0 the claim fails, because adding a constant keeps the pole data.

**Paper or page:** [Kronecker theta function and a decomposition theorem for theta functions I](https://arxiv.org/abs/2012.01670v1). It says: “where e²ⁱʸ ≠ qⁿ for n ∈ ℤ.”

**Sources:**

- [Zhi-Guo Liu, Kronecker theta function and a decomposition theorem for theta functions I, Theorem 1.7](https://arxiv.org/abs/2012.01670v1)

### Orbital residues decide elliptic summability up to two terms

**Remember:** For s with ks ≠ 0 for k ≥ 1, an orbital residue sums (z − a)⁻ᵏ coefficients over one orbit, and summable means g(z + s) − g(z) for elliptic g.

*Makes the theorem clean to state or prove. Confidence: low.* MSC 33E05 (Elliptic functions and integrals), 39A10, 14K20. arXiv math.NT, math.CV. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a shift s on a complex torus with ks ≠ 0 for every positive integer k, so each orbit of shifts is infinite. An orbital residue of an elliptic function is the sum of its coefficients of (z − a)⁻ᵏ over the poles a in one orbit, for one k ≥ 1. An elliptic function is summable if it equals g(z + s) − g(z) for an elliptic function g.

**Problem.** Let ζ be the Weierstrass zeta function, with ζ′ = −℘, and fix the normalization that the source calls an analytic pinning. All orbital residues of an elliptic f vanish exactly when f is summable plus a + b(ζ(z + s) − ζ(z)) for constants a and b.

**How the definition helps.** A summable function g(z + s) − g(z) has all orbital residues zero, since the shift only slides poles along orbits (our own). The cited corollary with analytic pinning proves the converse, with a constant and a multiple of ζ(z + s) − ζ(z) as the only extra terms.

**Paper or page:** [Summability of Elliptic Functions via Residues](https://arxiv.org/abs/2503.22770). It says: “Dreyfus, Hardouin, Roques, and Singer introduced a notion of elliptic orbital residues, which altogether serve as a partial obstruction to summability for elliptic functions with respect to the shift by a non-torsion point over an elliptic curve.”

**Sources:**

- [Matthew Babbitt, Summability of Elliptic Functions via Residues, arXiv:2503.22770 (2025)](https://arxiv.org/abs/2503.22770)
