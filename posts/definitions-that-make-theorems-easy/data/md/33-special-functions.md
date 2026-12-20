### Unit-circle coordinates give the Pythagorean identity

**Remember:** Putting (cos θ, sin θ) on the unit circle x² + y² = 1 makes cos²θ + sin²θ = 1 automatic.

*True by definition.* Rank \#864. MSC 33B10 (Exponential and trigonometric functions), 97G60. arXiv math.CA, math.HO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Turn through θ radians from (1,0) around the unit circle x² + y² = 1, counterclockwise for positive θ. The endpoint is (cos θ, sin θ).

**Problem.** For every real angle θ, cos²θ + sin²θ = 1.

**How the definition helps.** The point (cos θ, sin θ) lies on the circle x² + y² = 1, so the identity is the circle’s equation. For acute angles, the triangle definition gives the same values because the hypotenuse has length 1.

**Wikipedia:** [Trigonometric functions](https://en.wikipedia.org/wiki/Trigonometric_functions). It says: “And since the equation x²+y²=1 holds for all points P = (x,y) on the unit circle, this definition of cosine and sine also satisfies the Pythagorean identity.”

**Paper or page:** [Sum of Squares of Sine and Cosine](https://proofwiki.org/wiki/Sum_of_Squares_of_Sine_and_Cosine). It says: “cos² x + sin² x = 1 where sin and cos are sine and cosine.”

**Sources:** none listed.

### Normalizing the Gaussian integral makes erf an entire probability law

**Remember:** Defining erf(z) = (2/√π) ∫₀<sup>z</sup> exp(−t²) dt makes it odd, entire, and directly equal to P(\|Y\| ≤ x).

*True by definition.* Rank \#6174. MSC 33B20 (Incomplete beta and gamma functions (error functions, probability integral, Fresnel integrals)), 60E05. arXiv math.CA, math.PR. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The error function is the normalized Gaussian integral erf(z) = (2/√π) ∫₀<sup>z</sup> exp(−t²) dt along any path in ℂ from 0 to z.

**Problem.** The function erf is entire and odd, approaches 1 as x → +∞, and for a normal variable Y with mean 0 and standard deviation 1/√2 gives P(−x ≤ Y ≤ x) = erf(x) for x ≥ 0.

**How the definition helps.** Because exp(−t²) is holomorphic everywhere on ℂ, the contour integral is path-independent and defines an entire odd function; the factor 2/√π normalizes the Gaussian integral ∫₀<sup>∞</sup> exp(−t²) dt = √π/2 so erf(∞) = 1 and scales the normal density directly to erf(x) (our own). The analytical work lies in evaluating the Gaussian integral once.

**Wikipedia:** [Error function](https://en.wikipedia.org/wiki/Error_function). It says: “the error function (also called the Gauss error function), often denoted by erf, is the function erf(z) = (2/√π) ∫₀<sup>z</sup> e<sup>(−t²)</sup> dt. The integral here is a complex contour integral which is path-independent because exp(−t²) is holomorphic on the whole complex plane ℂ.”

**Sources:**

- M. Abramowitz and I. A. Stegun, Handbook of Mathematical Functions (1964)

### Exponential even and odd parts make hyperbolic addition laws algebra

**Remember:** Defining cosh and sinh as the even and odd parts of eᵗ turns their addition laws into eˣeʸ = eˣ⁺ʸ.

*True by definition. Confidence: medium.* Rank \#10162. MSC 33B10 (Exponential and trigonometric functions), 26A09. arXiv math.CA. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For every real t, cosh t and sinh t are the even and odd parts of eᵗ: cosh t = (eᵗ + e⁻ᵗ)/2 and sinh t = (eᵗ − e⁻ᵗ)/2.

**Problem.** For real x and y, sinh(x + y) = sinh x cosh y + cosh x sinh y.

**How the definition helps.** The definition turns each product on the right into products of exponentials, which the law eˣeʸ = eˣ⁺ʸ combines (our own). Expanding cancels the mixed terms eˣ⁻ʸ and eʸ⁻ˣ and leaves (eˣ⁺ʸ − e⁻ˣ⁻ʸ)/2 = sinh(x + y).

**Wikipedia:** [Hyperbolic functions](https://en.wikipedia.org/wiki/Hyperbolic_functions). It says: “sinh(x + y) = sinh x cosh y + cosh x sinh y”

**Sources:**

- [James McMahon, Hyperbolic Functions, John Wiley and Sons (1896).](https://archive.org/details/hyperbolicfuncti031883mbp)

### Restricting w exp(w) to w ≥ −1 gives a unique principal Lambert branch

**Remember:** Restricting w ↦ weʷ to w ≥ −1 makes it strictly increasing, giving a unique real inverse W₀(x).

*Rules out counterexamples.* Rank \#13146. MSC 33E20 (Other functions defined by series and integrals). arXiv math.CA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The principal Lambert branch W₀ is the inverse of w ↦ w exp(w) on w ≥ −1, where this function strictly increases from −1/e to infinity (our own).

**Problem.** For every x ≥ −1/e, the equation w exp(w) = x has exactly one real solution with w ≥ −1. It is W₀(x).

**How the definition helps.** For w &gt; −1 the derivative exp(w)(1 + w) is positive, so each x ≥ −1/e has exactly one preimage with w ≥ −1 (our own). Without the restriction, x = −2 exp(−2) also has the solution w = −2 on the other branch (our own).

**nLab:** [Lambert W-function](https://ncatlab.org/nlab/show/Lambert+W-function). It says: “In complex analysis, the Lambert W-function is a multi-branched function inverse to the function f(z) = zeᶻ.”

**Wikipedia:** [Lambert W function](https://en.wikipedia.org/wiki/Lambert_W_function). It says: “When dealing with real numbers only, the two branches W₀ and W₋₁ suffice”

**Sources:**

- [R. M. Corless et al., On the Lambert W function (1996)](https://doi.org/10.1007/bf02124750)

### One complex exponential product gives both trig addition laws

**Remember:** Defining cos t and sin t as Re and Im of exp(it) turns both addition laws into eⁱᵃeⁱᵇ = eⁱ⁽ᵃ⁺ᵇ⁾.

*True by definition.* Rank \#781. MSC 33B10 (Exponential and trigonometric functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Define cos t and sin t as the real and imaginary parts of exp(it), where i² = −1, so that multiplying exponentials adds the angles.

**Problem.** For real a and b, cos(a + b) = cos a cos b − sin a sin b. Also, sin(a + b) = sin a cos b + cos a sin b.

**How the definition helps.** Expanding exp(i(a + b)) = exp(ia)exp(ib) gives (cos a cos b − sin a sin b) + i(sin a cos b + cos a sin b). The real and imaginary parts give the two laws (our own proof). The work lies in the exponential addition law.

**Paper or page:** [Euler's Formula/Real Domain](https://proofwiki.org/wiki/Euler's_Formula/Real_Domain). It says: “eⁱᶿ = cos θ + i sin θ”

**Sources:** none listed.

### Bohr–Mollerup log-convexity gives Gauss's multiplication law

**Remember:** Characterizing Γ by log-convexity and Γ(x + 1) = xΓ(x) proves Gauss's multiplication law by uniqueness.

*True by definition.* Rank \#1006. MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** Define Γ as the only positive function on (0, ∞) with convex logarithm, Γ(1) = 1 and Γ(x + 1) = xΓ(x). So any positive log-convex function with this recurrence is a constant multiple of Γ.

**Problem.** Fix an integer m ≥ 2 and a real number x &gt; 0. The product of Γ((x + j)/m) for j = 0,…,m − 1 equals (√(2π))ᵐ⁻¹ m⁽½⁻ˣ⁾ Γ(x).

**How the definition helps.** Multiplied by mˣ, the product is positive and log-convex and satisfies the recurrence, so it is a constant multiple of Γ (our own proof). Shifting x by one cancels all but two gamma factors and multiplies it by x. Stirling’s formula supplies the constant.

**nLab:** [Gamma function](https://ncatlab.org/nlab/show/Gamma+function). It says: “\\prod<sub>j=0</sub><sup>N-1</sup> \\Gamma\\left(z+\\tfrac{j}{N}\\right) = (2\\pi)<sup>{\\tfrac{1}{2}</sup>(N-1)} \\cdot N<sup>{\\tfrac{1}{2}-Nz}</sup> \\cdot \\Gamma(Nz).”

**Sources:** none listed.

### Inverting exp on an open strip makes the principal logarithm holomorphic

**Remember:** Inverting exp on the open strip \|Im z\| &lt; π gives a single-valued holomorphic log on ℂ ∖ (−∞, 0\].

*Rules out counterexamples.* Rank \#1900. MSC 33B10 (Exponential and trigonometric functions). arXiv math.CV. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The principal logarithm is the inverse of the exponential restricted to the open strip −π &lt; Im z &lt; π. The exponential maps this strip one-to-one onto the slit plane, which is the plane minus the ray (−∞, 0\].

**Problem.** The principal logarithm is holomorphic on the slit plane and its derivative is 1/z.

**How the definition helps.** On the strip the exponential is a bijection onto the slit plane with nonzero derivative exp z, so the complex inverse function theorem gives derivative 1/z (our own proof). Removing the ray removes the jump: at −1 the limits from above and below would be iπ and −iπ (our own example).

**Wikipedia:** [Complex logarithm](https://en.wikipedia.org/wiki/Complex_logarithm). It says: “There is no continuous complex logarithm function defined on all of ℂ∗.”

**Paper or page:** [Theorem 6.2. (Branch cut functions)](https://venhance.github.io/napkin/Napkin.pdf). It says: “There exist holomorphic functions”

**Sources:** none listed.

### Working with 1/Γ gives an entire product formula with no exceptions

**Remember:** Extending 1/Γ by 0 at poles 0, −1, … makes it entire and turns its Weierstrass product pole-free.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#3957. MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CV. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The reciprocal gamma function R is 1/Γ, extended by the value zero at the poles 0, −1, −2, …, which makes it entire.

**Problem.** For every complex z, R(z) equals z exp(γz) times the product over n ≥ 1 of (1 + z/n)exp(−z/n), with γ the Euler–Mascheroni constant. Also R(z)R(1 − z) = sin(πz)/π for every z (our own).

**How the definition helps.** Working with R removes the poles, so both formulas hold with no exceptions. The Weierstrass product gives the first identity, zeros included. Euler’s reflection formula gives the second away from integers, and continuity extends it (our own explanation).

**Wikipedia:** [Reciprocal gamma function](https://en.wikipedia.org/wiki/Reciprocal_gamma_function). It says: “Since the gamma function is meromorphic and nonzero everywhere in the complex plane, its reciprocal is an entire function.”

**Sources:** none listed.

### Shifting the gamma integral exposes its simple poles and residues

**Remember:** Continuing Γ(z) via Γ(z + m)/\[z⋯(z + m − 1)\] immediately reveals simple poles at −n with residue (−1)ⁿ/n!.

*True by definition.* Rank \#4565. MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For Re z &gt; 0, Γ(z) = ∫₀<sup>∞</sup> tᶻ⁻¹ exp(−t) dt. Elsewhere, Γ(z) is Γ(z + m) divided by z(z + 1)⋯(z + m − 1), for any positive integer m with Re(z + m) &gt; 0. This defines Γ(z) except where a factor vanishes.

**Problem.** The only poles of Γ are at −n for integers n ≥ 0, and all are simple. The residue at −n is (−1)ⁿ/n!.

**How the definition helps.** Near −n, take m = n + 1, so that only the factor z + n vanishes (our own). The numerator tends to Γ(1) = 1, and the other factors tend to (−1)ⁿn! (our own). The work is to prove the integral is analytic and that different shifts agree, by the recurrence.

**Paper or page:** [Residue of Gamma Function](https://proofwiki.org/wiki/Residue_of_Gamma_Function). It says: “Res Γ(−n) = (−1)ⁿ/n!”

**Sources:** none listed.

### Euler's gamma integral makes log Γ convex at once

**Remember:** Writing Γ(x) = ∫₀<sup>∞</sup> tˣ⁻¹e⁻ᵗ dt lets Hölder's inequality prove log-convexity in one line.

*True by definition.* Rank \#6398. MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For x &gt; 0, Γ(x) = ∫₀<sup>∞</sup> tˣ⁻¹ exp(−t) dt, an integral of the functions tˣ⁻¹ = exp((x − 1) ln t), which are exponential in x.

**Problem.** The logarithm of Γ is convex on (0,∞). Its graph lies below every line segment joining two points on the graph.

**How the definition helps.** At a weighted average λx + (1 − λ)y, the integrand is the product of the x and y integrands raised to the powers λ and 1 − λ. Hölder’s inequality then bounds Γ(λx + (1 − λ)y) by Γ(x) to the power λ times Γ(y) to the power 1 − λ. Taking logarithms gives convexity.

**Paper or page:** [Log of Gamma Function is Convex on Positive Reals](https://proofwiki.org/wiki/Log_of_Gamma_Function_is_Convex_on_Positive_Reals). It says: “Then the composite mapping ln ∘ Γ is a convex function.”

**Sources:**

- [Walter Rudin, Principles of Mathematical Analysis, third edition (1976), Theorem 8.18(c).](https://www.lehman.edu/faculty/rbettiol/lehman_teaching/2020mat320/baby_Rudin.pdf)

### A centered beta integral gives Legendre's gamma duplication formula

**Remember:** Symmetry of B(x, x) = ∫₀¹ (t(1 − t))ˣ⁻¹ dt about t = ½ folds into Legendre's gamma duplication law.

*True by definition.* Rank \#8932. MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For x, y &gt; 0, the beta function B(x,y) = ∫₀¹ tˣ⁻¹(1 − t)ʸ⁻¹ dt also equals Γ(x)Γ(y)/Γ(x + y). At equal arguments its integrand is (t(1 − t))ˣ⁻¹, which is symmetric about t = ½.

**Problem.** For x &gt; 0, Γ(x)Γ(x + ½) = 2¹⁻²ˣ √π Γ(2x).

**How the definition helps.** Centering at ½ with t = (1 + u)/2 turns t(1 − t) into (1 − u²)/4. Symmetry and v = u² then give B(x,x) = 2¹⁻²ˣB(½,x) (our own). The beta–gamma identity and Γ(½) = √π turn this into the formula.

**nLab:** [Euler beta function](https://ncatlab.org/nlab/show/Euler+beta+function). It says: “B(x,y) = ∫₀¹ tˣ⁻¹ (1 − t)ʸ⁻¹ dt = Γ(x)Γ(y)/Γ(x + y)”

**Sources:** none listed.

### The digamma function extends the harmonic recurrence continuously

**Remember:** Taking H(x) = γ + Γ′(x + 1)/Γ(x + 1) turns Γ(x + 1) = xΓ(x) into H(x + 1) − H(x) = 1/(x + 1).

*True by definition.* Rank \#12819. MSC 33B15 (Gamma, beta and polygamma functions), 39B22. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For x ≥ 0, define H(x) = γ + Γ′(x + 1)/Γ(x + 1), the logarithmic derivative of the gamma function at x + 1 shifted by the Euler–Mascheroni constant γ.

**Problem.** The extension satisfies H(x+1)−H(x) = 1/(x+1) for all x ≥ 0. It agrees with the harmonic numbers at every nonnegative integer.

**How the definition helps.** Differentiating log Γ(t + 1) = log t + log Γ(t) turns the gamma recurrence into H(x + 1) − H(x) = 1/(x + 1) (our own). Since Γ(1) = 1 and Γ′(1) = −γ, H(0) = 0. The recurrence then gives every harmonic number.

**Paper or page:** [Extension of Harmonic Number to Non-Integer Argument](https://proofwiki.org/wiki/Extension_of_Harmonic_Number_to_Non-Integer_Argument). It says: “H(x) = γ + Γ′(x+1)/Γ(x+1)”

**Sources:** none listed.

### Averaging exp(2πizt) over \[−½, ½\] makes sinc entire

**Remember:** Defining sinc(z) as ∫ exp(2πizt) dt over \[−½, ½\] removes division by z and makes sinc entire.

*True by definition.* Rank \#12974. MSC 33B10 (Exponential and trigonometric functions). arXiv math.CV. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Define normalized sinc(z) as the average of exp(2πizt) over t in \[−½, ½\], an integral with no division.

**Problem.** Normalized sinc is entire, meaning complex differentiable everywhere, and has value 1 at zero.

**How the definition helps.** An average of exp(2πizt) over a bounded interval is entire, because it expands as a power series that converges on every bounded set of z (our own). At z = 0 the integrand is 1, so the average is 1. For z ≠ 0, integrating gives sin(πz)/(πz).

**Wikipedia:** [Sinc function](https://en.wikipedia.org/wiki/Sinc_function). It says: “The normalized sinc function is the Fourier transform of the rectangular function with no scaling.”

**Sources:** none listed.

### Poisson arrival times turn incomplete gamma into a tail probability

**Remember:** Defining Q(n, x) as P(nth rate-1 arrival &gt; x) equates it directly to P(Poisson(x) &lt; n).

*True by definition.* Rank \#13080. MSC 33B20 (Incomplete beta and gamma functions (error functions, probability integral, Fresnel integrals)), 60G55. arXiv math.CA, math.PR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let n be a positive integer and x ≥ 0. Define the regularized incomplete gamma function Q(n, x) as the probability that the nth arrival of a rate-one Poisson process comes after time x.

**Problem.** For each positive integer n and x ≥ 0, Q(n, x) equals the probability that a Poisson variable with mean x is less than n.

**How the definition helps.** The nth arrival comes after time x exactly when fewer than n arrivals have happened by time x (our own). That count is Poisson with mean x, so the probabilities agree. The work moves to showing that the nth arrival time has density tⁿ⁻¹exp(−t)/(n − 1)!, which matches the integral definition (our own).

**Wikipedia:** [Incomplete gamma function](https://en.wikipedia.org/wiki/Incomplete_gamma_function). It says: “When s is an integer, Q(s + 1, λ) is the cumulative distribution function for Poisson random variables”

**Sources:** none listed.

### Reversing \[0, 1\] proves incomplete beta complementation

**Remember:** Defining Iₓ(a, b) as the \[0, x\] share of the beta integral makes t ↦ 1 − t prove Iₓ(a, b) + I₁₋ₓ(b, a) = 1.

*True by definition.* Rank \#13323. MSC 33B20 (Incomplete beta and gamma functions (error functions, probability integral, Fresnel integrals)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Fix a, b &gt; 0 and 0 ≤ x ≤ 1. The regularized incomplete beta function Iₓ(a,b) is the fraction of the beta integral ∫₀¹ tᵃ⁻¹(1 − t)ᵇ⁻¹ dt that lies over \[0, x\].

**Problem.** For 0 ≤ x ≤ 1, the two fractions satisfy Iₓ(a,b) + I₁₋ₓ(b,a) = 1.

**How the definition helps.** Substituting t ↦ 1 − t swaps a and b, maps the leftover piece \[x, 1\] onto \[0, 1 − x\], and keeps the total integral (our own). So I₁₋ₓ(b,a) is the fraction over \[x, 1\], and the two fractions add to 1.

**Wikipedia:** [Beta function](https://en.wikipedia.org/wiki/Beta_function). It says: “Iₓ(a,b) = 1 − I₁₋ₓ(b,a)”

**Sources:** none listed.

### The polygamma integral makes alternating derivative signs obvious

**Remember:** Writing ψₙ(x) = −∫₀¹ uˣ⁻¹(log u)ⁿ/(1 − u) du gives a signed integrand whose x-derivatives alternate.

*True by definition.* Rank \#13390. MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For x &gt; 0 and an integer n ≥ 1, the polygamma function is ψₙ(x) = −∫₀¹ uˣ⁻¹(log u)ⁿ/(1 − u) du.

**Problem.** For each integer n ≥ 1, f(x) = (−1)ⁿ⁺¹ψₙ(x) is completely monotone on x &gt; 0. Its kth derivative has sign (−1)ᵏ for every integer k ≥ 0.

**How the definition helps.** The integrand of f is uˣ⁻¹\|log u\|ⁿ/(1 − u) ≥ 0, and each derivative adds a factor log u ≤ 0 (our own). Integrable bounds on compact x-intervals justify differentiating under the integral (our own). The main work is to match the integral to the corresponding derivative of log Γ (our own).

**Paper or page:** [Integral Form of Polygamma Function/Corollary](https://proofwiki.org/wiki/Integral_Form_of_Polygamma_Function/Corollary). It says: “ψₙ(z) = −∫₀¹ uᶻ⁻¹ (ln u)ⁿ/(1 − u) du”

**Sources:** none listed.

### Harmonic homogeneous polynomials give spherical Laplacian eigenvalues

**Remember:** Restricting harmonic degree-ℓ polynomials p = r<sup>ℓ</sup> Y to S² forces Δ<sub>S</sub> Y = −ℓ(ℓ + 1)Y immediately.

*True by definition.* Rank \#1211. MSC 33C55 (Spherical harmonics), 35J05, 42C10. arXiv math.AP, math.CA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A spherical harmonic of degree ℓ is the restriction Y to the unit sphere of a suitable polynomial p in three variables. The polynomial p must be harmonic, Δp = 0, and homogeneous of degree ℓ. So p is the ℓth power of the radius r times Y.

**Problem.** On the two-dimensional unit sphere, the spherical Laplacian sends each spherical harmonic of degree ℓ to itself times −ℓ(ℓ + 1).

**How the definition helps.** In polar coordinates, Δ = ∂²/∂r² + (2/r)∂/∂r + (1/r²)Δ<sub>S</sub>, where Δ<sub>S</sub> is the spherical Laplacian (our own). On the ℓth power of r times Y, the radial part gives ℓ(ℓ + 1) times the (ℓ − 2)th power of r times Y (our own). Since Δp = 0, the spherical part must give −ℓ(ℓ + 1)Y (our own).

**Wikipedia:** [Spherical harmonics](https://en.wikipedia.org/wiki/Spherical_harmonics). It says: “spherical harmonics of degree ℓ are eigenfunctions of the Laplace–Beltrami operator with eigenvalue −ℓ(ℓ+1).”

**Sources:** none listed.

### Euler's beta-average integral evaluates Gauss's ₂F₁ at z = 1

**Remember:** Writing ₂F₁(a, b; c; z) as a beta average of (1 − zt)⁻ᵃ collapses z = 1 to one beta quotient.

*True by definition.* Rank \#2356. MSC 33C05 (Classical hypergeometric functions, \_2F<sub>1</sub>). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For real a and c &gt; b &gt; 0, Euler’s integral defines ₂F₁(a,b;c;z) as an average of (1 − zt)⁻ᵃ over t in (0,1). The average uses the density proportional to tᵇ⁻¹(1 − t)ᶜ⁻ᵇ⁻¹, for real z ≤ 1 where the integral converges.

**Problem.** Take real a, b and c with c &gt; b &gt; 0 and c − a − b &gt; 0. Then ₂F₁(a,b;c;1) = Γ(c)Γ(c − a − b)/(Γ(c − a)Γ(c − b)).

**How the definition helps.** At z = 1, the factor (1 − t)⁻ᵃ merges with the density’s power of 1 − t, so the average becomes B(b, c − a − b)/B(b, c − b) (our own). The identity B(u,v) = Γ(u)Γ(v)/Γ(u + v) gives the formula. The remaining work identifies the integral with the series and justifies the limit at one.

**Paper or page:** [Gauss's Hypergeometric Theorem](https://proofwiki.org/wiki/Gauss's_Hypergeometric_Theorem), [Euler's Integral Representation of Hypergeometric Function](https://proofwiki.org/wiki/Euler's_Integral_Representation_of_Hypergeometric_Function). It says: “F(a,b;c;1) = Γ(c)Γ(c − a − b)/(Γ(c − a)Γ(c − b))”

**Sources:** none listed.

### The cosine definition gives Chebyshev roots and uniform bounds

**Remember:** Defining Tₙ(cos θ) = cos(nθ) makes all n roots cos((2k−1)π/(2n)) and the bound \|Tₙ(x)\| ≤ 1 immediate.

*True by definition.* Rank \#2847. MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)), 26C10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For each integer n ≥ 0, the Chebyshev polynomial Tₙ is the polynomial with Tₙ(cos θ) = cos(nθ) for every real θ. As θ runs over \[0,π\], x = cos θ runs once over \[−1,1\], strictly decreasing.

**Problem.** For n ≥ 1, Tₙ has the n distinct roots cos((2k − 1)π/(2n)), for k = 1, …, n, all between −1 and 1. Also \|Tₙ(x)\| ≤ 1 for every x between −1 and 1.

**How the definition helps.** Every value of Tₙ on \[−1,1\] is a cosine, so \|Tₙ\| ≤ 1 there. cos(nθ) vanishes at θ = (2k − 1)π/(2n) for k = 1, …, n, which give n distinct roots x = cos θ in (−1,1). The angle-addition formulas give Tₙ₊₁ = 2xTₙ − Tₙ₋₁, so Tₙ has degree n and no other roots.

**Wikipedia:** [Chebyshev polynomials](https://en.wikipedia.org/wiki/Chebyshev_polynomials). It says: “Using the trigonometric definition and the fact that cos((2k+1)π/2) = 0, one can show that the roots of Tₙ are”

**Sources:** none listed.

### A three-term recurrence characterizes orthogonal polynomials

**Remember:** Monic polynomials obeying pₙ₊₁ = (x − cₙ)pₙ − dₙpₙ₋₁ with dₙ &gt; 0 are orthogonal for a positive measure.

*Makes the theorem clean to state or prove.* Rank \#3305. MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)), 42C05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A monic polynomial sequence satisfies a Favard three-term recurrence if p₀ = 1, p₁ = x − c₀, and pₙ₊₁(x) = (x − cₙ)pₙ(x) − dₙpₙ₋₁(x) with real cₙ and dₙ &gt; 0.

**Problem.** Favard's theorem states that any sequence obeying such a three-term recurrence is orthogonal with respect to a positive linear functional (and positive Borel measure when moments are determinate), and conversely.

**How the definition helps.** The recurrence defines multiplication by x as a symmetric tridiagonal Jacobi operator on the basis {pₙ}, so inductively defining a linear functional L with L(1) = 1 and L(pₙ) = 0 for n ≥ 1 forces orthogonality and positivity L(pₙ²) = d₁⋯dₙ &gt; 0 (our own). Realizing L as an integral against a measure uses the Hamburger moment theorem.

**Wikipedia:** [Favard's theorem](https://en.wikipedia.org/wiki/Favard%27s_theorem). It says: “Favard's theorem, also called the Shohat–Favard theorem, states that a sequence of polynomials satisfying a suitable three-term recurrence relation is a sequence of orthogonal polynomials.”

**Sources:**

- T. S. Chihara, An Introduction to Orthogonal Polynomials (1978)

### Rational term ratios unify all generalized hypergeometric series \_pF<sub>q</sub>

**Remember:** Defining \_pF<sub>q</sub> by term ratios rational in n unifies special functions and fixes convergence from p vs q + 1.

*True by definition.* Rank \#4029. MSC 33C20 (Generalized hypergeometric series, \_pF<sub>q</sub>). arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A generalized hypergeometric series \_pF<sub>q</sub>(a₁,…,aₚ; b₁,…,b<sub>q</sub>; z) is a power series ∑ cₙ zⁿ whose successive ratio cₙ₊₁/cₙ = ∏(aᵢ + n)/\[(n + 1)∏(bⱼ + n)\] is a rational function of n.

**Problem.** The ratio test immediately decides convergence for every \_pF<sub>q</sub>: entire when p ≤ q, radius 1 when p = q + 1, and divergent for z ≠ 0 unless terminating when p &gt; q + 1.

**How the definition helps.** Because cₙ₊₁/cₙ is explicitly a rational function of degree p − q − 1 in n, its large-n asymptotics are n<sup>(p−q−1)</sup> by inspection, proving the radius of convergence in one line (our own). Factoring arbitrary rational term ratios into linear Pochhammer factors shows every hypergeometric-type function fits this single notation.

**Wikipedia:** [Generalized hypergeometric function](https://en.wikipedia.org/wiki/Generalized_hypergeometric_function). It says: “a generalized hypergeometric series is a power series in which the ratio of successive coefficients indexed by n is a rational function of n.”

**Sources:**

- W. N. Bailey, Generalized Hypergeometric Series (1935)

### The Christoffel–Darboux kernel collapses orthogonal projection sums

**Remember:** Defining Kₙ(x, y) = ∑ p<sub>k</sub>(x)p<sub>k</sub>(y)/h<sub>k</sub> makes the three-term recurrence telescope projection into one quotient.

*True by definition.* Rank \#4084. MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)), 42C05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For orthogonal polynomials p<sub>k</sub> with squared norms h<sub>k</sub> = ∫ p<sub>k</sub>² dμ, the degree-n Christoffel–Darboux reproducing kernel is Kₙ(x, y) = ∑<sub>k=0</sub><sup>n</sup> p<sub>k</sub>(x) p<sub>k</sub>(y) / h<sub>k</sub>.

**Problem.** Integrating against Kₙ(x, y) dμ(y) projects onto polynomials of degree ≤ n, and Kₙ(x, y) collapses to the two-term ratio (kₙ / (hₙ k<sub>n+1</sub>)) \[p<sub>n+1</sub>(x) pₙ(y) − pₙ(x) p<sub>n+1</sub>(y)\] / (x − y).

**How the definition helps.** Multiplying Kₙ(x, y) by (x − y) and substituting the three-term recurrence for x p<sub>k</sub>(x) and y p<sub>k</sub>(y) cancels all interior terms in a telescoping sum (our own). Defining the weighted sum Kₙ packages orthogonality and the recurrence into one closed reproducing kernel.

**Wikipedia:** [Christoffel–Darboux formula](https://en.wikipedia.org/wiki/Christoffel%E2%80%93Darboux_formula). It says: “each probability distribution μ defines a series of functions Kₙ(x, y) := ∑<sub>j=0</sub><sup>n</sup> f<sub>j</sub>(x) f<sub>j</sub>(y) / h<sub>j</sub>, n = 0, 1, … which are called the Christoffel–Darboux kernels.”

**Sources:**

- G. Szegő, Orthogonal Polynomials (1939)

### Rodrigues's formula makes Legendre polynomials orthogonal

**Remember:** Defining Pₙ as (x² − 1)ⁿ differentiated n times makes n integrations by parts kill every lower degree.

*True by definition.* Rank \#4627. MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** By Rodrigues's formula, the Legendre polynomial Pₙ is the nth derivative of (x² − 1)ⁿ divided by 2ⁿn!. Since (x² − 1)ⁿ has zeros of order n at ±1, all its derivatives of order below n vanish at both endpoints.

**Problem.** The integral of a Legendre polynomial times any lower-degree polynomial over \[−1,1\] is zero.

**How the definition helps.** Integrate by parts n times to move every derivative onto the lower-degree polynomial q (our own). The boundary terms vanish because the derivatives of (x² − 1)ⁿ of order below n are zero at ±1 (our own). The nth derivative of q is zero, so the integral is zero.

**nLab:** [Legendre polynomial](https://ncatlab.org/nlab/show/Legendre+polynomial). It says: “The Legendre polynomials form a complete system of orthogonal polynomials on the interval \[−1,1\]”

**Sources:** none listed.

### Rodrigues's formula makes Hermite polynomials Gaussian-orthogonal

**Remember:** Writing e⁻ˣ²/² Hₙ(x) as ±(e⁻ˣ²/²)⁽ⁿ⁾ makes n integrations by parts prove Gaussian orthogonality.

*True by definition.* Rank \#5202. MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** By Rodrigues’s formula, the nth Hermite polynomial is Hₙ(x) = (−1)ⁿ exp(x²/2) times the nth derivative of exp(−x²/2). So the weight exp(−x²/2) times Hₙ is exactly ± the nth derivative of the Gaussian.

**Problem.** For the weight exp(−x²/2) on the real line, Hₙ is orthogonal to every polynomial q of degree below n.

**How the definition helps.** The weighted integral of Hₙ times q is ± the integral of q times the nth derivative of the Gaussian. Integration by parts n times moves every derivative onto q, and the boundary terms vanish because the Gaussian decays fast (our own). The nth derivative of q is zero, since q has degree below n.

**nLab:** [Hermite polynomial](https://ncatlab.org/nlab/show/Hermite+polynomial). It says: “where exp(−) denotes the exponential function and d/dxⁿ denotes the nth derivative with respect to x”

**Sources:** none listed.

### The Bessel Laurent generating function expands a plane wave

**Remember:** Defining Jₙ(x) as the tⁿ coefficient of exp((x/2)(t − 1/t)) yields Jacobi–Anger at t = i exp(iθ).

*True by definition.* Rank \#5272. MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For integer n, Jₙ(x) is the coefficient of tⁿ, with negative powers allowed, in the Laurent expansion of exp((x/2)(t − 1/t)).

**Problem.** For real x and θ, exp(ix cos θ) is the sum of iⁿJₙ(x) exp(inθ) over all integers n. Here i² = −1.

**How the definition helps.** Setting t = i exp(iθ) gives t − 1/t = 2i cos θ, so the generating function becomes exp(ix cos θ) (our own). Each tⁿ becomes iⁿexp(inθ), which gives the stated sum (our own). The work is to identify the coefficients with Bessel solutions and show absolute convergence on \|t\| = 1 (our own).

**Wikipedia:** [Bessel function](https://en.wikipedia.org/wiki/Bessel_function). It says: “Another important relation for integer orders is the Jacobi–Anger expansion”

**Sources:** none listed.

### The Legendre generating function expands a point-mass potential

**Remember:** Defining Pₙ(u) as the tⁿ coefficient of (1 − 2tu + t²)⁻¹ᐟ² expands reciprocal distance into multipoles.

*True by definition.* Rank \#6469. MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Legendre polynomial Pₙ(u) is the coefficient of tⁿ in (1 − 2tu + t²)⁻¹ᐟ². Here 1 − 2tu + t² is the squared distance from a unit vector to a vector of length t whose angle with it has cosine u (our own).

**Problem.** Let two points be at distances a and r from the origin with 0 &lt; a &lt; r. For their angle θ at the origin, their reciprocal distance equals the sum of Pₙ(cos θ)(a/r)ⁿ/r over n ≥ 0.

**How the definition helps.** By the cosine rule, the distance between the points is r√(1 − 2tu + t²) with t = a/r and u = cos θ (our own). Its reciprocal is the generating function divided by r, and the series converges because \|u\| ≤ 1 and 0 &lt; t &lt; 1.

**Wikipedia:** [Legendre polynomials](https://en.wikipedia.org/wiki/Legendre_polynomials). It says: “The left-hand side of the equation is the generating function for the Legendre polynomials.”

**Sources:** none listed.

### The Hankel Bessel transform diagonalizes radial Fourier analysis

**Remember:** Integrating f(r) against J\_ν(kr) r dr makes the radial transform self-inverse and diagonalizes Bessel's ODE.

*True by definition.* Rank \#6546. MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>), 44A15, 42B10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For order ν ≥ −½, the Hankel (Fourier–Bessel) transform of f(r) on (0, ∞) is F\_ν(k) = ∫₀<sup>∞</sup> f(r) J\_ν(kr) r dr, expanding f into scaled Bessel functions J\_ν(kr) of fixed order ν.

**Problem.** Under mild integrability conditions, the Hankel transform is its own inverse, f(r) = ∫₀<sup>∞</sup> F\_ν(k) J\_ν(kr) k dk, and converts Bessel's radial differential operator into multiplication by −k².

**How the definition helps.** Integrating by parts against Bessel's equation turns the radial operator into −k² directly, while viewing J\_ν(kr) as the radial part of a plane wave in polar coordinates transfers Fourier inversion to self-reciprocity of the Hankel transform (our own). The analytical work lies in proving the Bessel orthogonality completeness relation.

**Wikipedia:** [Hankel transform](https://en.wikipedia.org/wiki/Hankel_transform). It says: “In mathematics, the Hankel transform expresses any given function f(r) as the weighted sum of an infinite number of Bessel functions of the first kind Jν(kr).”

**Sources:**

- G. N. Watson, A Treatise on the Theory of Bessel Functions (1944)

### Regularity on \[−1, 1\] quantizes associated Legendre indices

**Remember:** Demanding solutions of the general Legendre ODE stay nonsingular at ±1 forces integer ℓ ≥ \|m\| ≥ 0.

*Rules out counterexamples.* Rank \#7250. MSC 33C55 (Spherical harmonics), 33C45. arXiv math.CA, math-ph. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The associated Legendre polynomials P\_ℓᵐ(x) are the canonical nonzero solutions of ((1 − x²) y′)′ + \[ℓ(ℓ + 1) − m²/(1 − x²)\] y = 0 that remain nonsingular on the closed interval \[−1, 1\].

**Problem.** Nontrivial solutions nonsingular on \[−1, 1\] exist only when ℓ and m are integers with 0 ≤ \|m\| ≤ ℓ, yielding the polar factors of every spherical harmonic.

**How the definition helps.** The endpoints x = ±1 are regular singular points where generic solutions blow up logarithmically or algebraically unless the Frobenius series terminates (our own). Enforcing regularity at both poles simultaneously quantizes the separation constants ℓ and m into discrete integers.

**Wikipedia:** [Associated Legendre polynomials](https://en.wikipedia.org/wiki/Associated_Legendre_polynomials). It says: “This equation has nonzero solutions that are nonsingular on \[−1, 1\] only if ℓ and m are integers with 0 ≤ m ≤ ℓ, or with trivially equivalent negative values.”

**Sources:**

- F. W. J. Olver et al., NIST Handbook of Mathematical Functions (2010)

### Polar Jacobi separation makes Zernike polynomials orthogonal on the disk

**Remember:** Multiplying radial Jacobi polynomials Rₙᵐ(ρ) by angular cos(mφ), sin(mφ) factors unit-disk orthogonality.

*True by definition.* Rank \#7317. MSC 33C50 (Orthogonal polynomials and functions in several variables expressible in terms of special functions in one variable), 33C45. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Zernike polynomials on the unit disk {(ρ, φ) : 0 ≤ ρ ≤ 1} are products of radial polynomials Rₙᵐ(ρ) = (−1)<sup>((n−m)/2)</sup> ρᵐ P\_((n−m)/2)<sup>(m, 0)</sup>(1 − 2ρ²) and angular harmonics cos(mφ) or sin(mφ), for n ≥ m ≥ 0 with n − m even (our own).

**Problem.** The Zernike polynomials form a complete orthogonal polynomial basis on the unit disk under area measure ρ dρ dφ, cleanly separating optical wavefront aberrations by radial order and azimuthal frequency.

**How the definition helps.** Separating into polar coordinates factors the disk integral ∫₀¹∫₀<sup>(2π)</sup> ρ dρ dφ into an angular Fourier integral (enforcing m = m′) and a radial integral whose substitution u = 1 − 2ρ² reduces directly to one-variable Jacobi orthogonality (our own). Choosing the parity condition n − m even ensures every basis function is a genuine polynomial in Cartesian coordinates (x, y).

**Wikipedia:** [Zernike polynomials](https://en.wikipedia.org/wiki/Zernike_polynomials). It says: “In mathematics, the Zernike polynomials are a sequence of polynomials that are orthogonal on the unit disk.”

**Sources:**

- M. Born and E. Wolf, Principles of Optics (1999)
- C. F. Dunkl and Y. Xu, Orthogonal Polynomials of Several Variables (2014)

### Rodrigues's formula makes Laguerre polynomials orthogonal on \[0, ∞)

**Remember:** Defining Lₙ(x) = (eˣ/n!) dⁿ/dxⁿ(xⁿe⁻ˣ) makes n integrations by parts kill every lower degree on \[0, ∞).

*True by definition.* Rank \#8995. MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The nth Laguerre polynomial is defined by Rodrigues's formula Lₙ(x) = (eˣ/n!) (dⁿ/dxⁿ)(e⁻ˣ xⁿ) for integers n ≥ 0.

**Problem.** With weight e⁻ˣ on \[0, ∞), Lₙ is orthogonal to every polynomial of degree below n, and ∫₀<sup>∞</sup> Lₘ(x)Lₙ(x)e⁻ˣ dx = δₘₙ.

**How the definition helps.** Multiplying Lₙ by e⁻ˣ cancels the prefactor and leaves an exact nth derivative of xⁿe⁻ˣ, whose derivatives of order below n vanish at both 0 and ∞ (our own). Integrating by parts n times against any polynomial q of degree below n differentiates q to zero.

**Wikipedia:** [Laguerre polynomials](https://en.wikipedia.org/wiki/Laguerre_polynomials). It says: “a polynomial sequence which may be defined by the Rodrigues formula, Lₙ(x) = (eˣ/n!) dⁿ/dxⁿ(e⁻ˣ xⁿ) ... They are orthogonal polynomials with respect to an inner product ⟨f, g⟩ = ∫₀<sup>∞</sup> f(x)g(x)e⁻ˣ dx.”

**Sources:**

- G. Szegő, Orthogonal Polynomials (1939)

### Differentiating Gauss's ₂F₁ series shifts all three parameters by one

**Remember:** Using rising factorials (a)ₙ(b)ₙ/(c)ₙ in ₂F₁ turns termwise differentiation into a +1 shift of a, b, c.

*True by definition.* Rank \#9059. MSC 33C05 (Classical hypergeometric functions, \_2F<sub>1</sub>). arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For \|z\| &lt; 1 and c not a nonpositive integer, ₂F₁(a,b;c;z) is the power series with coefficient (a)ₙ(b)ₙ/((c)ₙ n!) at degree n. Here (a)ₙ = a(a + 1)⋯(a + n − 1), with (a)₀ = 1, so (a)ₙ = a·(a + 1)ₙ₋₁.

**Problem.** For \|z\| &lt; 1 and c not a nonpositive integer, the derivative of ₂F₁(a,b;c;z) is (ab/c) ₂F₁(a+1,b+1;c+1;z).

**How the definition helps.** Differentiating zⁿ/n! gives zⁿ⁻¹/(n − 1)!, and each rising product splits off its first factor (our own). Pulling out a, b and c leaves ab/c times the series for ₂F₁(a + 1, b + 1; c + 1; z).

**Paper or page:** [Derivative of Gaussian Hypergeometric Function](https://proofwiki.org/wiki/Derivative_of_Gaussian_Hypergeometric_Function). It says: “dF(a,b;c;x)/dx = (ab/c) F(a+1,b+1;c+1;x)”

**Sources:** none listed.

### Bessel Y\_ν restores a second independent solution at integer orders

**Remember:** Taking Y\_ν = \[cos(πν)J\_ν − J₋\_ν\]/sin(πν) and its limit at integers preserves independence for all ν.

*Rules out counterexamples.* Rank \#9669. MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>). arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For noninteger ν, the Bessel function of the second kind is Y(ν,x) = \[cos(πν)J(ν,x) − J(−ν,x)\]/sin(πν), where J is the first-kind Bessel function. At integer ν, take the limit in ν.

**Problem.** For every real ν, J(ν,x) and Y(ν,x) are independent solutions of Bessel's equation on x &gt; 0. Neither is a constant multiple of the other.

**How the definition helps.** This choice makes the Wronskian JY′ − J′Y equal 2/(πx) for every ν (our own). The Wronskian is never zero, so J and Y are independent for every ν, integers included (our own argument). At integer orders J(−n,x) = (−1)ⁿJ(n,x), so the pair J(ν,x), J(−ν,x) fails there. The work lies in the Wronskian formula and the limit in ν.

**Wikipedia:** [Bessel function](https://en.wikipedia.org/wiki/Bessel_function). It says: “This means that the two solutions are no longer linearly independent.”

**Sources:** none listed.

### Bessel's integral representation gives the uniform bound \|Jₙ(x)\| ≤ 1

**Remember:** Writing Jₙ(x) as the average of cos(nθ − x sin θ) on \[0, π\] immediately bounds \|Jₙ(x)\| ≤ 1 everywhere.

*True by definition.* Rank \#10372. MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>). arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For integer n, Jₙ(x) is the average of cos(nθ − x sin θ) over θ in \[0, π\], an average of values between −1 and 1.

**Problem.** For every integer n and real x, \|Jₙ(x)\| ≤ 1.

**How the definition helps.** An average of values in \[−1, 1\] stays in \[−1, 1\]. The work is to identify this average with the Bessel power series, by the integral representation theorem (our own).

**Paper or page:** [Integral Representation of Bessel Function of the First Kind/Integer Order](https://proofwiki.org/wiki/Integral_Representation_of_Bessel_Function_of_the_First_Kind/Integer_Order). It says: “Jₙ(x) = (1/π) ∫₀ to π cos(nθ − x sin θ) dθ”

**Sources:**

- [E. T. Whittaker and G. N. Watson, A Course of Modern Analysis, chapter XVII, “Bessel Functions,” pp. 355–385.](https://doi.org/10.1017/CBO9780511608759.018)

### Complex Hankel combinations diagonalize outgoing cylindrical waves

**Remember:** Forming H\_α<sup>(1,2)</sup> = J\_α ± iY\_α separates Bessel solutions into pure outgoing and incoming waves e<sup>(±ix)</sup>.

*True by definition.* Rank \#10936. MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>), 35J05. arXiv math.CA, math.AP. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Hankel functions of the first and second kind are the complex linear combinations H\_α<sup>(1)</sup>(x) = J\_α(x) + iY\_α(x) and H\_α<sup>(2)</sup>(x) = J\_α(x) − iY\_α(x) of Bessel functions.

**Problem.** As x → +∞, H\_α<sup>(1)</sup>(x) and H\_α<sup>(2)</sup>(x) have single-exponential asymptotics √(2/(πx)) exp(±i(x − απ/2 − π/4)), representing pure outward- and inward-propagating cylindrical waves.

**How the definition helps.** Just as e<sup>(±ix)</sup> = cos x ± i sin x diagonalizes phase shifts, pairing J\_α and Y\_α cancels one exponential branch and isolates a single factor exp(±ix) (our own). Finding the phase constants uses steepest descent on the Hankel contour integral.

**Wikipedia:** [Bessel function](https://en.wikipedia.org/wiki/Bessel_function). It says: “The Hankel functions are used to express outward- and inward-propagating cylindrical-wave solutions of the cylindrical wave equation, respectively”

**Sources:**

- G. N. Watson, A Treatise on the Theory of Bessel Functions (1922)

### Writing K(k) as (π/2) ₂F₁(½, ½; 1; k²) puts elliptic integrals in Gauss's ODE

**Remember:** Identifying K(k) = (π/2) ₂F₁(½, ½; 1; k²) hands elliptic periods Gauss's ODE and analytic continuation.

*True by definition.* Rank \#12079. MSC 33C75 (Elliptic integrals as hypergeometric functions), 33E05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For \|k\| &lt; 1, the complete elliptic integral of the first kind K(k) = ∫₀<sup>(π/2)</sup> dθ/√(1 − k²sin²θ) is expressed as the hypergeometric series (π/2) ₂F₁(½, ½; 1; k²).

**Problem.** As a function of m = k², K satisfies the hypergeometric Picard–Fuchs equation m(1 − m)K″ + (1 − 2m)K′ − ¼K = 0 and inherits all ₂F₁ transformation formulas.

**How the definition helps.** Expanding (1 − k²sin²θ)⁻¹ᐟ² by the binomial series and integrating sin²ⁿθ via Wallis's formula gives (π/2) ∑ \[(½)ₙ/n!\]² k²ⁿ = (π/2) ₂F₁(½, ½; 1; k²) directly (our own). Once written as ₂F₁, the differential equation and modular transformations follow from general hypergeometric theory.

**Wikipedia:** [Elliptic integral](https://en.wikipedia.org/wiki/Elliptic_integral). It says: “In terms of the Gauss hypergeometric function, the complete elliptic integral of the first kind can be expressed as”

**Sources:**

- E. T. Whittaker and G. N. Watson, A Course of Modern Analysis (1927)

### Euler's product expansion yields a sparse pentagonal recurrence for partitions

**Remember:** Expanding the Euler product (x; x)<sub>∞</sub> = ∑ (−1)<sup>k</sup> x<sup>(k(3k−1)/2)</sup> gives an O(√n)-term recurrence for p(n).

*True by definition.* Rank \#1949. MSC 33D90 (Applications of basic hypergeometric functions), 05A17, 11P81. arXiv math.CO, math.NT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Euler's function ϕ(x) = (x; x)<sub>∞</sub> = ∏<sub>n=1</sub><sup>∞</sup> (1 − xⁿ) is the reciprocal of the integer partition generating function ∑<sub>n≥0</sub> p(n) xⁿ.

**Problem.** Euler's pentagonal number theorem expands ∏<sub>n=1</sub><sup>∞</sup> (1 − xⁿ) = ∑<sub>k=−∞</sub><sup>∞</sup> (−1)<sup>k</sup> x<sup>(k(3k−1)/2)</sup>, giving p(n) = ∑<sub>k≠0</sub> (−1)<sup>(k−1)</sup> p(n − k(3k − 1)/2).

**How the definition helps.** Because the partition generating function is literally 1/ϕ(x), multiplying (∑ p(n) xⁿ) by the sparse pentagonal series for ϕ(x) equates all coefficients of xⁿ (n ≥ 1) to zero, yielding an O(√n)-term recurrence (our own). The product-to-series identity follows in one line from Jacobi's triple product or Franklin's involution.

**Wikipedia:** [Pentagonal number theorem](https://en.wikipedia.org/wiki/Pentagonal_number_theorem). It says: “In mathematics, Euler's pentagonal number theorem relates the product and series representations of the Euler function. It states that ∏<sub>n=1</sub><sup>∞</sup> (1 − xⁿ) = ∑<sub>k=−∞</sub><sup>∞</sup> (−1)<sup>k</sup> x<sup>(k(3k−1)/2)</sup>”

**Sources:**

- G. H. Hardy and E. M. Wright, An Introduction to the Theory of Numbers (2008)

### Counting 𝔽<sub>q</sub>-subspaces makes Gaussian binomial coefficients integer polynomials

**Remember:** Interpreting \[n choose k\]<sub>q</sub> as the count of k-subspaces of 𝔽<sub>q</sub>ⁿ makes integrality and q-Pascal recurrences obvious.

*True by definition.* Rank \#2898. MSC 33D15 (Basic hypergeometric functions in one variable, \_rφ<sub>s</sub>), 05A30, 51E20. arXiv math.CO, math.CA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Gaussian binomial coefficient \[n choose k\]<sub>q</sub> is the ratio (q; q)ₙ / \[(q; q)<sub>k</sub> (q; q)<sub>n−k</sub>\], whose value at every prime power q counts the k-dimensional subspaces of 𝔽<sub>q</sub>ⁿ.

**Problem.** Every Gaussian binomial coefficient is a polynomial in q with nonnegative integer coefficients, satisfies \[n choose k\]<sub>q</sub> = q<sup>k</sup> \[n − 1 choose k\]<sub>q</sub> + \[n − 1 choose k − 1\]<sub>q</sub>, and tends to binom(n, k) as q → 1.

**How the definition helps.** Counting ordered independent k-tuples in 𝔽<sub>q</sub>ⁿ and dividing by \|GL<sub>k</sub>(𝔽<sub>q</sub>)\| yields the exact q-Pochhammer ratio, while splitting k-subspaces according to whether they lie inside a fixed hyperplane proves the q-Pascal recurrence and polynomiality by induction (our own). Positivity of every coefficient is witnessed by Schubert-cell counts.

**Wikipedia:** [Gaussian binomial coefficient](https://en.wikipedia.org/wiki/Gaussian_binomial_coefficient). It says: “The Gaussian binomial coefficient, written as \[n k\]q or (n k)q, is a polynomial in q with integer coefficients, whose value when q is set to a prime power counts the number of subspaces of dimension k in a vector space of dimension n over 𝔽q”

**Sources:**

- R. P. Stanley, Enumerative Combinatorics, Vol. 1 (2012)

### Geometric mesh summation makes Jackson's q-integral telescope D<sub>q</sub>

**Remember:** Summing (1 − q) a ∑<sub>k≥0</sub> q<sup>k</sup> f(a q<sup>k</sup>) over a geometric mesh turns the q-fundamental theorem into telescoping.

*True by definition.* Rank \#5781. MSC 33D60 (Basic hypergeometric integrals and functions defined by them), 33D05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For 0 &lt; q &lt; 1, the Jackson integral (q-integral) of f on \[0, a\] is the geometric series ∫₀<sup>a</sup> f(x) d<sub>q</sub> x = (1 − q) a ∑<sub>k=0</sub><sup>∞</sup> q<sup>k</sup> f(a q<sup>k</sup>) (our own).

**Problem.** Whenever F is continuous at 0, the Jackson integral inverts the q-derivative: ∫₀<sup>a</sup> (D<sub>q</sub> F)(x) d<sub>q</sub> x = F(a) − F(0), and Jackson integration defines the q-beta integral directly as a basic hypergeometric sum.

**How the definition helps.** Substituting D<sub>q</sub> F(a q<sup>k</sup>) = \[F(a q<sup>k</sup>) − F(a q<sup>(k+1)</sup>)\] / \[(1 − q) a q<sup>k</sup>\] cancels the prefactor (1 − q) a q<sup>k</sup> in every term, leaving the telescoping sum ∑ \[F(a q<sup>k</sup>) − F(a q<sup>(k+1)</sup>)\] = F(a) − F(0) (our own). Convergence reduces to ordinary geometric-series decay.

**Wikipedia:** [Jackson integral](https://en.wikipedia.org/wiki/Jackson_integral). It says: “In q-analog theory, the Jackson integral or q-integral is a series in the theory of special functions that expresses the operation inverse to q-differentiation.”

**Sources:**

- G. Gasper and M. Rahman, Basic Hypergeometric Series (2004)
- V. Kac and P. Cheung, Quantum Calculus (2002)

### The q-Pochhammer symbol turns q-shifts into single linear factors

**Remember:** Defining (a; q)<sub>n</sub> = ∏<sub>k&lt;n</sub> (1 − aqᵏ) turns index shifts into single factors and extends analytically to (a; q)<sub>∞</sub>.

*True by definition.* Rank \#6615. MSC 33D15 (Basic hypergeometric functions in one variable, \_rφ<sub>s</sub>), 05A30. arXiv math.CA, math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The q-Pochhammer symbol is (a; q)<sub>n</sub> = ∏<sub>k=0</sub><sup>n−1</sup> (1 − aqᵏ) with (a; q)<sub>0</sub> = 1, and for \|q\| &lt; 1 its infinite limit is (a; q)<sub>∞</sub> = ∏<sub>k≥0</sub> (1 − aqᵏ).

**Problem.** For \|q\| &lt; 1, (a; q)<sub>n</sub> = (a; q)<sub>∞</sub>/(aqⁿ; q)<sub>∞</sub> extends (a; q)<sub>n</sub> analytically to all complex n, and (qˣ; q)<sub>n</sub>/(1 − q)ⁿ → (x)<sub>n</sub> as q → 1.

**How the definition helps.** Because the infinite product splits at index n into the first n factors times the tail starting at aqⁿ, dividing (a; q)<sub>∞</sub> by (aqⁿ; q)<sub>∞</sub> recovers (a; q)<sub>n</sub> and immediately defines it for noninteger n (our own). Absolute convergence on \|q\| &lt; 1 comes from ∑ \|aqᵏ\| &lt; ∞.

**Wikipedia:** [Q-Pochhammer symbol](https://en.wikipedia.org/wiki/Q-Pochhammer_symbol). It says: “the q-Pochhammer symbol, also called the q-shifted factorial, is the product (a; q)<sub>n</sub> = ∏<sub>k=0</sub><sup>n−1</sup> (1 − aqᵏ) ... Unlike the ordinary Pochhammer symbol, the q-Pochhammer symbol can be extended to an infinite product: (a; q)<sub>∞</sub> = ∏<sub>k=0</sub><sup>∞</sup> (1 − aqᵏ).”

**Sources:**

- G. Gasper and M. Rahman, Basic Hypergeometric Series (2004)

### Multiplicative scaling defines the q-derivative and yields \[n\]<sub>q</sub> x<sup>(n−1)</sup>

**Remember:** Replacing the limit by D<sub>q</sub> f(x) = (f(qx) − f(x))/((q − 1)x) turns D<sub>q</sub> xⁿ directly into \[n\]<sub>q</sub> x<sup>(n−1)</sup>.

*True by definition.* Rank \#8230. MSC 33D05 (q-gamma functions, q-beta functions and integrals), 39A13. arXiv math.CA, math.QA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For q ≠ 1, the q-derivative (Jackson derivative) of f is the finite multiplicative difference quotient D<sub>q</sub> f(x) = (f(qx) − f(x)) / ((q − 1) x) (our own).

**Problem.** The q-derivative sends xⁿ to \[(qⁿ − 1)/(q − 1)\] x<sup>(n−1)</sup> = \[n\]<sub>q</sub> x<sup>(n−1)</sup>, satisfies the twisted Leibniz rule D<sub>q</sub>(fg)(x) = f(qx) D<sub>q</sub> g(x) + g(x) D<sub>q</sub> f(x), and converges to f′(x) as q → 1.

**How the definition helps.** Factoring qⁿ − 1 by q − 1 directly produces the q-integer \[n\]<sub>q</sub> without taking any limit, and adding and subtracting f(qx)g(x) proves the twisted product rule in one line (our own). The definition turns q-special-function differential equations into algebraic q-difference equations.

**Wikipedia:** [Q-derivative](https://en.wikipedia.org/wiki/Q-derivative). It says: “In mathematics, in the area of combinatorics and quantum calculus, the q-derivative, or Jackson derivative, is a q-analog of the ordinary derivative, introduced by Frank Hilton Jackson. It is the inverse of Jackson's q-integration.”

**Sources:**

- V. Kac and P. Cheung, Quantum Calculus (2002)

### Block-splitting 𝔽<sub>q</sub><sup>(m+n)</sup> proves the q-Vandermonde summation

**Remember:** Splitting 𝔽<sub>q</sub><sup>(m+n)</sup> into m- and n-blocks proves \[m+n choose k\]<sub>q</sub> = ∑ \[m choose k−j\]<sub>q</sub> \[n choose j\]<sub>q</sub> q<sup>(j(m−k+j))</sup>.

*True by definition.* Rank \#9127. MSC 33D15 (Basic hypergeometric functions in one variable, \_rφ<sub>s</sub>), 05A30. arXiv math.CO, math.CA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The q-Vandermonde identity expresses \[m + n choose k\]<sub>q</sub> as ∑<sub>j</sub> \[m choose k − j\]<sub>q</sub> \[n choose j\]<sub>q</sub> q<sup>(j(m − k + j))</sup>, equivalently evaluating a terminating ₂φ₁(q<sup>(−n)</sup>, b; c; q, q) series (our own).

**Problem.** For all nonnegative integers m, n, k, \[m + n choose k\]<sub>q</sub> = ∑<sub>j</sub> \[m choose k − j\]<sub>q</sub> \[n choose j\]<sub>q</sub> q<sup>(j(m − k + j))</sup>.

**How the definition helps.** Fix an m-dimensional subspace W ⊂ 𝔽<sub>q</sub><sup>(m+n)</sup>; classifying each k-subspace V by dim(V ∩ W) = k − j chooses the intersection in \[m choose k − j\]<sub>q</sub> ways, the projection in 𝔽<sub>q</sub><sup>(m+n)</sup>/W in \[n choose j\]<sub>q</sub> ways, and the linear lifting map in q<sup>(j(m − k + j))</sup> ways (our own). Holding for all prime powers q forces equality as polynomials in q.

**Wikipedia:** [Q-Vandermonde identity](https://en.wikipedia.org/wiki/Q-Vandermonde_identity). It says: “In mathematics, in the field of combinatorics, the q-Vandermonde identity is a q-analogue of the Chu–Vandermonde identity.”

**Sources:**

- G. E. Andrews, The Theory of Partitions (1976)

### Reciprocal q-Pochhammer products pair the two q-exponentials

**Remember:** Defining e<sub>q</sub>(z) = 1/(z; q)<sub>∞</sub> and E<sub>q</sub>(z) = (−z; q)<sub>∞</sub> makes e<sub>q</sub>(z)E<sub>q</sub>(−z) = 1 and D<sub>q</sub> eigenfunctions immediate.

*True by definition.* Rank \#12106. MSC 33D15 (Basic hypergeometric functions in one variable, \_rφ<sub>s</sub>). arXiv math.CA, math.QA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For \|q\| &lt; 1, the two classical q-exponentials are e<sub>q</sub>(z) = 1/(z; q)<sub>∞</sub> (for \|z\| &lt; 1) and E<sub>q</sub>(z) = (−z; q)<sub>∞</sub>, the eigenfunctions of the q-derivative.

**Problem.** The two q-exponentials satisfy the reciprocal law e<sub>q</sub>(z)E<sub>q</sub>(−z) = 1, and e<sub>q</sub>((1 − q)z) is fixed by the q-derivative D<sub>q</sub>.

**How the definition helps.** Writing both functions as infinite products makes e<sub>q</sub>(z)E<sub>q</sub>(−z) = (z; q)<sub>∞</sub>/(z; q)<sub>∞</sub> = 1 a one-line cancellation, while shifting z ↦ qz pulls out 1 − z to give the D<sub>q</sub> eigenfunction equation (our own). Expanding them into q-series uses the q-binomial theorem.

**Wikipedia:** [Q-exponential](https://en.wikipedia.org/wiki/Q-exponential). It says: “a q-exponential is a q-analog of the exponential function, namely the eigenfunction of a q-derivative. ... e<sub>q</sub>(z) is the q-exponential corresponding to the classical q-derivative”

**Sources:**

- G. Gasper and M. Rahman, Basic Hypergeometric Series (2004)

### The q-gamma infinite product telescopes under shifts by one

**Remember:** Defining Γ<sub>q</sub>(x) as (1 − q)¹⁻ˣ ∏ (1 − qⁿ⁺¹)/(1 − qⁿ⁺ˣ) makes Γ<sub>q</sub>(x + 1)/Γ<sub>q</sub>(x) telescope to \[x\]<sub>q</sub>.

*True by definition.* Rank \#12662. MSC 33D05 (q-gamma functions, q-beta functions and integrals), 39A10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Fix 0 &lt; q &lt; 1 and x &gt; 0. The q-gamma function is (1 − q)¹⁻ˣ times the infinite product of (1 − qⁿ⁺¹)/(1 − qⁿ⁺ˣ) over n ≥ 0.

**Problem.** Increasing x by one multiplies the q-gamma function by (1−qˣ)/(1−q).

**How the definition helps.** Shifting x to x + 1 removes the denominator factor 1 − qˣ, so the product gains the factor 1 − qˣ (our own). The prefactor gains 1/(1 − q), which gives the stated ratio. Both products converge to nonzero limits, so the cancellation is valid.

**Wikipedia:** [q-gamma function](https://en.wikipedia.org/wiki/q-gamma_function). It says: “The q-gamma function satisfies the functional equation”

**Sources:** none listed.

### Compact period parallelograms force pole-free elliptic functions constant

**Remember:** Two ℝ-independent periods map ℂ onto one compact parallelogram, so any pole-free elliptic function is bounded.

*Rules out counterexamples.* Rank \#4146. MSC 33E05 (Elliptic functions and integrals), 30D30. arXiv math.CV. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An elliptic function is a meromorphic function on ℂ with two periods whose ratio is not real. So every point of the plane is a lattice shift of a point in one closed period parallelogram, which is compact.

**Problem.** An elliptic function that is holomorphic on the whole plane is constant.

**How the definition helps.** A holomorphic elliptic function is continuous on the compact parallelogram, so it is bounded there, and periodicity makes it bounded everywhere. Liouville’s theorem then makes it constant (our own argument). The nonconstant entire function eᶻ has periods only in 2πiℤ, so one period is not enough.

**Wikipedia:** [Elliptic function](https://en.wikipedia.org/wiki/Elliptic_function). It says: “A holomorphic elliptic function is bounded since it takes on all of its values on the fundamental domain which is compact.”

**Sources:** none listed.

### Struve's canonical forcing solves the inhomogeneous Bessel equation

**Remember:** Defining H\_α(x) via Bessel's ODE forced by 4(x/2)<sup>(α+1)</sup>/(√π Γ(α+½)) yields a closed particular solution.

*True by definition.* Rank \#12140. MSC 33E20 (Other functions defined by series and integrals), 33C10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The Struve function H\_α(x) is the canonical particular solution of the inhomogeneous Bessel differential equation x² y″ + x y′ + (x² − α²) y = 4 (x/2)<sup>(α+1)</sup> / (√π Γ(α + ½)).

**Problem.** Every solution of the power-forced Bessel equation splits into c₁ J\_α(x) + c₂ Y\_α(x) + H\_α(x), and H\_α − Y\_α decays monotonically along the positive real axis like an inverse power series.

**How the definition helps.** Choosing the exact gamma normalization on the right-hand side makes the power series of H\_α mirror J\_α with half-integer shifted indices and match the elementary integral ∫₀<sup>(π/2)</sup> sin(x cos θ) sin<sup>(2α)</sup> θ dθ (our own). Subtracting Y\_α cancels the oscillating Bessel tail cleanly.

**Wikipedia:** [Struve function](https://en.wikipedia.org/wiki/Struve_function). It says: “In mathematics, the Struve functions Hα(x), are solutions y(x) of the non-homogeneous Bessel's differential equation”

**Sources:**

- G. N. Watson, A Treatise on the Theory of Bessel Functions (1944)

### Splitting J\_ν(x e<sup>(3πi/4)</sup>) into Kelvin functions solves real skin-effect ODEs

**Remember:** Taking Re and Im of J\_ν(x e<sup>(3πi/4)</sup>) as ber\_ν, bei\_ν solves the real fourth-order skin-effect ODE directly.

*True by definition.* Rank \#12838. MSC 33E20 (Other functions defined by series and integrals), 33C10. arXiv math.CA, math-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For real x, the Kelvin functions ber\_ν(x) and bei\_ν(x) are the real and imaginary parts of J\_ν(x e<sup>(3πi/4)</sup>), while ker\_ν(x) and kei\_ν(x) are the real and imaginary parts of e<sup>(−νπi/2)</sup> K\_ν(x e<sup>(πi/4)</sup>).

**Problem.** The four Kelvin functions form a real fundamental basis for the fourth-order radial equation (Δ\_ν)² y + y = 0 governing alternating-current skin effect and elastic plates on foundations.

**How the definition helps.** Since (e<sup>(3πi/4)</sup>)² = −i, rotating the Bessel argument by 3π/4 turns Bessel's second-order operator into Δ\_ν y = i y, whose square is Δ\_ν² y = −y; taking real and imaginary parts yields real solutions immediately (our own). All recurrence and asymptotic formulas inherit directly from J\_ν and K\_ν.

**Wikipedia:** [Kelvin functions](https://en.wikipedia.org/wiki/Kelvin_functions). It says: “In applied mathematics, the Kelvin functions berν(x) and beiν(x) are the real and imaginary parts, respectively, of Jν(x e<sup>(3πi/4)</sup>), where x is real, and Jν(z), is the νth order Bessel function of the first kind.”

**Sources:**

- M. Abramowitz and I. A. Stegun, Handbook of Mathematical Functions (1964)

### Carlson's symmetric elliptic integral makes all arguments interchangeable

**Remember:** Defining R<sub>F</sub>(x, y, z) via ∫₀<sup>∞</sup> dt/√((t + x)(t + y)(t + z)) builds full S₃ symmetry straight into the integrand.

*True by definition.* Rank \#13256. MSC 33E05 (Elliptic functions and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For positive x, y and z, Carlson’s first symmetric elliptic integral is half the integral from 0 to ∞ of 1/√((t+x)(t+y)(t+z)). The three inputs enter only through this product.

**Problem.** Carlson’s first symmetric elliptic integral has the same value after any permutation of x, y and z.

**How the definition helps.** A product does not change when its factors trade places, so the integrand and the integral are unchanged under any permutation of x, y and z (our own).

**Wikipedia:** [Carlson symmetric form](https://en.wikipedia.org/wiki/Carlson_symmetric_form). It says: “The value of Rꜰ(x,y,z) is the same for any permutation of its arguments”

**Sources:**

- [B. C. Carlson, Numerical computation of real or complex elliptic integrals (1995)](https://doi.org/10.1007/bf02198293)

### Rational Padé approximants capture poles beyond Taylor convergence disks

**Remember:** Matching a power series to order m + n with P<sub>m</sub>/Q<sub>n</sub> lets denominator zeros model poles past the Taylor disk.

*True by definition.* Rank \#3365. MSC 33F05 (Numerical approximation and evaluation of special functions), 41A21, 65D15. arXiv math.NA, math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The \[m/n\] Padé approximant of a formal power series f(x) is the rational function P<sub>m</sub>(x)/Q<sub>n</sub>(x) (deg P<sub>m</sub> ≤ m, deg Q<sub>n</sub> ≤ n, Q<sub>n</sub>(0) = 1) whose Taylor expansion matches f(x) through order m + n (our own).

**Problem.** Padé approximants accelerate convergence of special-function series, approximate meromorphic functions accurately past the disk of Taylor convergence, and align with continued-fraction convergents.

**How the definition helps.** Solving the linear system Q<sub>n</sub>(x) f(x) − P<sub>m</sub>(x) = O(x<sup>(m+n+1)</sup>) spends n degrees of freedom on denominator roots that explicitly mimic nearby poles of f(x), removing the singularity barrier that traps truncated Taylor polynomials (our own). Computing coefficients reduces to one small Toeplitz linear solve.

**Wikipedia:** [Padé approximant](https://en.wikipedia.org/wiki/Pad%C3%A9_approximant). It says: “The Padé approximant often gives better approximation of the function than truncating its Taylor series, and it may still work where the Taylor series does not converge.”

**Sources:**

- G. A. Baker and P. Graves-Morris, Padé Approximants (1996)

### The tridiagonal Jacobi matrix turns Gaussian quadrature into eigenanalysis

**Remember:** Symmetrizing the three-term recurrence into a tridiagonal Jacobi matrix turns quadrature nodes into eigenvalues.

*True by definition.* Rank \#4699. MSC 33F05 (Numerical approximation and evaluation of special functions), 65D32, 33C45. arXiv math.NA, math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** In the Golub–Welsch algorithm, the symmetric tridiagonal Jacobi matrix J<sub>n</sub> packs the three-term recurrence coefficients of the orthonormal polynomials p₀, …, p<sub>n−1</sub> along its diagonal and off-diagonals.

**Problem.** The n Gaussian quadrature nodes are the eigenvalues of J<sub>n</sub>, and each weight equals μ₀ times the squared first component of the corresponding unit eigenvector, computable stably in O(n²) operations.

**How the definition helps.** Rewriting the three-term recurrence x p(x) = J<sub>n</sub> p(x) + β<sub>n</sub> p<sub>n</sub>(x) e<sub>n</sub> immediately shows that p<sub>n</sub>(x<sub>j</sub>) = 0 holds if and only if x<sub>j</sub> is an eigenvalue of J<sub>n</sub> with eigenvector p(x<sub>j</sub>) (our own). Normalizing that eigenvector recovers the Christoffel weights directly from its first entry p₀(x<sub>j</sub>).

**Wikipedia:** [Gaussian quadrature](https://en.wikipedia.org/wiki/Gaussian_quadrature). It says: “The zeros xj of the polynomials up to degree n, which are used as nodes for the Gaussian quadrature can be found by computing the eigenvalues of this matrix. This procedure is known as Golub–Welsch algorithm.”

**Sources:**

- G. H. Golub and J. H. Welsch, Calculation of Gauss quadrature rules, Math. Comp. (1969)

### Running a recurrence backward makes minimal Bessel solutions dominant

**Remember:** Starting from tail values at M ≫ N and stepping backward turns recessive Bessel solutions dominant and stable.

*True by definition.* Rank \#7384. MSC 33F05 (Numerical approximation and evaluation of special functions), 33C10, 65D20. arXiv math.NA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Miller's recurrence algorithm computes a rapidly decreasing (minimal) solution a₀, …, a<sub>N</sub> of a three-term recurrence by picking M ≫ N, initializing a<sub>M</sub> = 1, a<sub>M+1</sub> = 0, running the recurrence backward to 0, and rescaling by a known normalization.

**Problem.** Backward recurrence stably computes J<sub>n</sub>(x) and I<sub>n</sub>(x) to high precision whereas forward recurrence fails catastrophically due to exponential contamination by the growing solution Y<sub>n</sub>(x) or K<sub>n</sub>(x).

**How the definition helps.** Reversing index direction swaps which solution grows and which decays: rounding errors along the growing K<sub>n</sub> mode shrink exponentially as the index decreases, leaving a pure multiple of the minimal solution I<sub>n</sub> (our own). One global normalization identity (such as I₀ + 2∑ I<sub>k</sub> = e<sup>x</sup>) removes the arbitrary scale factor.

**Wikipedia:** [Miller's recurrence algorithm](https://en.wikipedia.org/wiki/Miller%27s_recurrence_algorithm). It says: “Miller's recurrence algorithm is a procedure for the backward calculation of a rapidly decreasing solution of a three-term recurrence relation developed by J. C. P. Miller. ... Miller's algorithm provides a numerically stable procedure to obtain the decreasing solution.”

**Sources:**

- W. Gautschi, Computational aspects of three-term recurrence relations, SIAM Rev. (1967)

### Chebyshev equioscillation drives Remez exchange for minimax approximations

**Remember:** Characterizing best L<sup>∞</sup> approximations by alternating equal extrema lets Remez exchange converge quadratically.

*True by definition.* Rank \#8300. MSC 33F05 (Numerical approximation and evaluation of special functions), 41A50, 65D15. arXiv math.NA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Remez exchange algorithm maintains a reference set of n + 2 points on \[a, b\], solves for the degree-n polynomial whose error alternates with equal magnitude ±E on that set, and swaps in the true error extrema.

**Problem.** The iteration converges to the unique minimax (best uniform L<sup>∞</sup>) polynomial approximation of a continuous special function on \[a, b\], the standard way numerical libraries tabulate special functions.

**How the definition helps.** By Chebyshev's equioscillation theorem, a degree-n polynomial is L<sup>∞</sup>-optimal if and only if its error achieves its maximum magnitude at n + 2 alternating points; encoding that exact condition as an (n + 2) × (n + 2) linear system turns global minimax optimization into rapid point-exchange updates (our own).

**Wikipedia:** [Remez algorithm](https://en.wikipedia.org/wiki/Remez_algorithm). It says: “The Remez algorithm or Remez exchange algorithm, published by Evgeny Yakovlevich Remez in 1934, is an iterative algorithm used to find simple approximations to functions, specifically, approximations by functions in a Chebyshev space that are the best in the uniform norm L∞ sense.”

**Sources:**

- L. N. Trefethen, Approximation Theory and Approximation Practice (2013)

### Euler's infinite product gives the gamma reflection formula

**Remember:** Multiplying Euler's products for Γ(z) and Γ(1 − z) cancels powers and leaves π/sin(πz).

*True by definition.* Rank \#4364. MSC 33B15 (Gamma, beta and polygamma functions). arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Euler’s product defines Γ(z) as 1/z times the product of (1 + 1/n)ᶻ/(1 + z/n) over n ≥ 1. It is valid for every complex z other than 0, −1, −2, ….

**Problem.** For every noninteger complex z, Γ(z)Γ(1 − z) = π/sin(πz).

**How the definition helps.** In Γ(z)Γ(−z) the powers (1 + 1/n)ᶻ and (1 + 1/n)⁻ᶻ cancel, leaving −1/z² times the product of 1/(1 − z²/n²). With Γ(1 − z) = −zΓ(−z), this gives 1/(Γ(z)Γ(1 − z)) = z times the product of 1 − z²/n² over n ≥ 1. Euler’s sine product identifies this with sin(πz)/π.

**Wikipedia:** [Gamma function](https://en.wikipedia.org/wiki/Gamma_function). It says: “With Euler's infinite product Γ(z) = (1/z) ∏ₙ₌₁<sup>∞</sup> (1+1/n)ᶻ/(1 + z/n) compute”

**Sources:** none listed.

### Ideal tetrahedron volume proves the five-term dilogarithm identity

**Remember:** Reading D(z) as signed ideal hyperbolic tetrahedron volume turns 5-term cancellation into cutting one polytope.

*True by definition.* Rank \#6010. MSC 33B30 (Higher logarithm functions), 51M10. arXiv math.CA, math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Take four distinct points on the sphere at infinity of hyperbolic 3-space. Their shape is the fourth point after a fractional linear map sends the first three to ∞, 0, 1. The Bloch–Wigner dilogarithm D of the shape is the signed volume of their ideal tetrahedron, with sign given by the vertex order.

**Problem.** Take five distinct ordered points on the sphere at infinity, omit each point in turn, and take D of the shape of the remaining four points. The alternating sum of these five values is zero.

**How the definition helps.** The five tetrahedra with one point omitted form the oriented boundary of a 4-simplex, so their signed volumes cancel (our own proof). Concretely, cone each oriented face to one interior point: every face occurs twice with opposite signs. A separate volume computation gives the analytic formula D(z) = Im Li₂(z) + arg(1 − z) log\|z\|.

**Paper or page:** [The Andersen-Kashaev volume conjecture for FAMED geometric triangulations](https://arxiv.org/abs/2410.10776v1). It says: “Let T be an ideal tetrahedron in ℍ³ with complex shape structure z. Then, its volume is given by Vol(T) = D(z) = D((z−1)/z) = D(1/(1−z)).”

**Sources:**

- [Don Zagier, The Dilogarithm Function (2007)](https://maths.dur.ac.uk/users/herbert.gangl/dilog.pdf)

### Adding arg(1 − z) log\|z\| makes the Bloch–Wigner dilogarithm single-valued

**Remember:** Correcting Im Li₂(z) by arg(1 − z) log\|z\| cancels the branch jump across \[1, ∞) cleanly.

*Makes the theorem clean to state or prove.* Rank \#7645. MSC 33B30 (Higher logarithm functions). arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Bloch–Wigner dilogarithm is D(z) = Im Li₂(z) + arg(1 − z) log\|z\|, for z outside 0 and \[1,∞). Here Li₂ is the dilogarithm Σzⁿ/n², continued analytically to the plane cut along \[1,∞), and arg lies between −π and π.

**Problem.** The Bloch–Wigner dilogarithm extends to a single-valued continuous real function on the complex plane.

**How the definition helps.** Above and below a point x &gt; 1, Im Li₂ tends to ±π log x and the added term arg(1 − z) log\|z\| tends to ∓π log x (our own). So the two jumps across the cut cancel, and D extends continuously with D(x) = 0 there (our own). Near 0 and 1 the added term tends to zero and Li₂ has finite limits.

**nLab:** [dilogarithm](https://ncatlab.org/nlab/show/dilogarithm). It says: “The Bloch–Wigner dilogarithm is defined by D(z) ≔ Im(Li₂(z)) + arg(1−z) log\|z\|.”

**Wikipedia:** [Dilogarithm](https://en.wikipedia.org/wiki/Dilogarithm). It says: “D(z) = Im Li₂(z) + arg(1−z) log\|z\|.”

**Sources:**

- [Don Zagier, The Dilogarithm Function (2007)](https://doi.org/10.1007/978-3-540-30308-4_1)

### The infinite-product quantum dilogarithm gives the pentagon identity

**Remember:** Defining ϕ(x) = ∏<sub>n≥0</sub>(1 − qⁿx) gives ϕ(x) = (1 − x)ϕ(qx) and proves the pentagon identity in three lines.

*True by definition.* Rank \#8544. MSC 33B30 (Higher logarithm functions), 05A30, 17B37. arXiv math.QA, math-ph. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For \|q\| &lt; 1 or formal q, the quantum dilogarithm is the infinite product ϕ(x) = ∏<sub>n≥0</sub> (1 − qⁿx). Pulling out the n = 0 factor gives ϕ(x) = (1 − x)ϕ(qx).

**Problem.** Let u and v be variables that do not commute and satisfy uv = qvu, and work with power series in u and v. Then ϕ(v)ϕ(u) = ϕ(u)ϕ(−vu)ϕ(v) (Faddeev and Kashaev). This is the pentagon identity: two factors on one side and three on the other.

**How the definition helps.** The relation uv = qvu gives u f(v) = f(qv) u for every power series f. With ϕ(v) = (1 − v)ϕ(qv) this gives ϕ(v) u ϕ(v)⁻¹ = (1 − v)u = u − vu. So conjugation by ϕ(v) sends ϕ(u) to ϕ(u − vu). The terms a = u and b = −vu satisfy ab = qba, and for such a pair ϕ(a)ϕ(b) = ϕ(a + b), which is Schützenberger's identity. So ϕ(v)ϕ(u)ϕ(v)⁻¹ = ϕ(u)ϕ(−vu), and this is the claim (our own account of the standard proof). The work is Schützenberger's identity, a form of the q-binomial theorem for variables that do not commute. As q → 1 the pentagon identity becomes the five-term relation of the dilogarithm, and that limit needs more analysis (our own remark).

**Wikipedia:** [Quantum dilogarithm](https://en.wikipedia.org/wiki/Quantum_dilogarithm). It says: “Let u,v be "q-commuting variables", that is elements of a suitable noncommutative algebra satisfying Weyl's relation uv=qvu. Then, the quantum dilogarithm satisfies Schützenberger's identity ϕ(u)ϕ(v)=ϕ(u+v), Faddeev-Volkov's identity ϕ(v)ϕ(u)=ϕ(u+v−vu), and Faddeev-Kashaev's identity ϕ(v)ϕ(u)=ϕ(u)ϕ(−vu)ϕ(v).”

**Sources:**

- [L. D. Faddeev and R. M. Kashaev, Quantum dilogarithm, Modern Phys. Lett. A 9 (1994), 427–434](https://doi.org/10.1142/S0217732394000447)

### Nested integrals expose polylogarithm monodromy around 1

**Remember:** Defining Liₙ(z) = ∫₀<sup>z</sup> Liₙ₋₁(t) dt/t from −log(1 − z) lets induction read off monodromy around 1.

*True by definition.* Rank \#9891. MSC 33B30 (Higher logarithm functions). arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The polylogarithms Liₙ are defined near zero by nested integrals. Li₁(z) is −log(1 − z), and for n &gt; 1, Liₙ(z) is the integral of Liₙ₋₁(t)dt/t from 0 to z. Each Liₙ continues analytically along every path that avoids 0 and 1 (our own).

**Problem.** Start at 1/2 on the principal branch and follow the circle centered at 1 through 1/2 once counterclockwise. Near the starting point, the polylogarithm Liₙ changes by −2πi(log z)ⁿ⁻¹/(n − 1)! for every integer n ≥ 1, with the principal logarithm.

**How the definition helps.** Because Liₙ′(z) = Liₙ₋₁(z)/z, the change of Liₙ around the loop is the integral of the change of Liₙ₋₁ against dt/t, plus a constant (our own). Around the loop, Li₁ = −log(1 − z) changes by −2πi (our own). Each integration against dt/t turns a change c(log z)ᵏ/k! into c(log z)ᵏ⁺¹/(k+1)! plus a constant (our own). Shrinking the loop toward z = 1 fixes each constant at zero (our own).

**nLab:** [iterated integral](https://ncatlab.org/nlab/show/iterated+integral). It says: “expression involving nested integrals”

**Sources:**

- [Richard M. Hain, Classical Polylogarithms (1994)](https://doi.org/10.1090/pspum/055.2/1265550)

### Vandermonde-weighted beta integrals evaluate Selberg's integral in gamma products

**Remember:** Weighting the n-cube beta integral by ∏ \|t<sub>i</sub> − t<sub>j</sub>\|<sup>(2γ)</sup> preserves symmetry so the integral factors into 3n gammas.

*True by definition.* Rank \#2562. MSC 33C70 (Other hypergeometric functions and integrals in several variables), 33B15, 60B20. arXiv math.CA, math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Selberg integral Sₙ(α, β, γ) integrates ∏<sub>i=1</sub><sup>n</sup> t<sub>i</sub><sup>(α−1)</sup> (1 − t<sub>i</sub>)<sup>(β−1)</sup> ∏<sub>1≤i&lt;j≤n</sub> \|t<sub>i</sub> − t<sub>j</sub>\|<sup>(2γ)</sup> over the unit n-cube \[0, 1\]ⁿ (our own).

**Problem.** Whenever the integral converges, Sₙ(α, β, γ) evaluates in closed form as ∏<sub>j=0</sub><sup>n−1</sup> Γ(α + jγ) Γ(β + jγ) Γ(1 + (j + 1)γ) / \[Γ(α + β + (n + j − 1)γ) Γ(1 + γ)\].

**How the definition helps.** Keeping the factor ∏ \|t<sub>i</sub> − t<sub>j</sub>\|<sup>(2γ)</sup> symmetric and homogeneous lets the integral satisfy clean shift recurrences in α, β, γ (via Aomoto's integration by parts or Anderson's beta-interlacing induction), collapsing an n-dimensional integral to a product of 1D beta evaluations (our own). The key insight is that the exact Vandermonde exponent 2γ retains complete integrability.

**Wikipedia:** [Selberg integral](https://en.wikipedia.org/wiki/Selberg_integral). It says: “In mathematics, the Selberg integral is a generalization of Euler beta function to n dimensions introduced by Atle Selberg.”

**Sources:**

- P. J. Forrester and S. O. Warnaar, The importance of the Selberg integral, Bull. AMS (2008)

### Riemann's P-symbol turns Kummer's 24 solutions into Möbius swaps

**Remember:** Encoding three singular points and six exponents in Riemann's P-symbol turns Kummer's 24 solutions into swaps.

*Makes the theorem clean to state or prove.* Rank \#4952. MSC 33C05 (Classical hypergeometric functions, \_2F<sub>1</sub>), 34M35. arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Riemann's differential equation is the unique second-order Fuchsian ODE with three regular singular points a, b, c on the Riemann sphere and local exponents (α, α′), (β, β′), (γ, γ′) summing to 1; its solution space is denoted by Riemann's P-symbol.

**Problem.** Applying the 6 Möbius permutations of {0, 1, ∞} and exponent rescalings yields Kummer's 24 hypergeometric solutions, Pfaff's formula, and Euler's transformation by permuting columns and rows.

**How the definition helps.** Because the three singular points and six exponents uniquely determine the Fuchsian equation, any Möbius change of variable or power-factor rescaling acts purely on the 3×3 table of positions and exponents (our own). Proving that the singular points and Fuchs relation uniquely pin down the ODE is the algebraic heart of Riemann's paper.

**Wikipedia:** [Riemann's differential equation](https://en.wikipedia.org/wiki/Riemann%27s_differential_equation). It says: “Applying Möbius transformations will adjust the positions of the regular singular points, while other transformations (see below) can change the exponents at the regular singular points, subject to the exponents adding up to 1.”

**Sources:**

- B. Riemann, Beiträge zur Theorie der durch die Gauss'sche Reihe F(α, β, γ, x) darstellbaren Functionen (1857)

### Airy's contour integral satisfies Ai″(z) = z Ai(z) at once

**Remember:** Integrating exp(t³/3 − zt) along decay rays makes Ai″ − z Ai the integral of a total t-derivative.

*True by definition.* Rank \#7720. MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>). arXiv math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Airy function Ai(z) is 1/(2πi) times the integral of exp(t³/3 − zt) along a path from infinity at angle −π/3 to infinity at angle π/3. On both rays t³ is negative real, so the integrand decays fast at both ends.

**Problem.** The Airy function satisfies Ai″(z) = z Ai(z) for every complex z.

**How the definition helps.** Applying Ai″ − zAi to the integral gives the integral of (t² − z)exp(t³/3 − zt), which is the t-derivative of exp(t³/3 − zt) (our own proof). Its integral is the difference of the end values, which is zero by the decay. The decay also justifies differentiating under the integral.

**nLab:** [Airy function](https://ncatlab.org/nlab/show/Airy+function). It says: “y″(x) − x · y(x) = 0”

**Wikipedia:** [Airy function](https://en.wikipedia.org/wiki/Airy_function). It says: “where the integral is over a path C starting at the point at infinity with argument −π/3 and ending at the point at infinity with argument π/3.”

**Sources:** none listed.

### Beta-integral reflection proves Pfaff's ₂F₁ transformation at once

**Remember:** Averaging (1 − zt)<sup>(−a)</sup> over a beta law makes t ↦ 1 − t yield Pfaff's transformation in one substitution.

*True by definition.* Rank \#7790. MSC 33C05 (Classical hypergeometric functions, \_2F<sub>1</sub>). arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let a be complex, z &lt; 1 real and 0 &lt; b &lt; c real. Euler’s integral defines the Gauss hypergeometric function F(a,b;c;z) as the average of (1 − zt)⁻ᵃ over 0 &lt; t &lt; 1. The average uses the beta density, which is proportional to tᵇ⁻¹(1 − t)ᶜ⁻ᵇ⁻¹.

**Problem.** For these parameters, Pfaff’s transformation holds: F(a,b;c;z) = (1 − z)⁻ᵃ F(a,c − b;c;z/(z − 1)).

**How the definition helps.** Reflecting t to 1 − t swaps the two exponents of the beta density, which turns b into c − b. After reflection, 1 − z(1 − t) = (1 − z)(1 − tz/(z − 1)), with both factors positive (our own). So the integrand splits as (1 − z)⁻ᵃ times (1 − tz/(z − 1))⁻ᵃ, and the remaining average is F(a,c − b;c;z/(z − 1)). The remaining work identifies Euler’s integral with the Gauss series.

**Wikipedia:** [Hypergeometric function](https://en.wikipedia.org/wiki/Hypergeometric_function). It says: “₂F₁(a,b;c;z) = (1−z)⁻ᵃ ₂F₁(a,c−b;c;z/(z−1))”

**Sources:** none listed.

### Contracting four 3-j symbols gives Wigner 6-j symbols tetrahedral symmetry

**Remember:** Symmetrizing Racah coefficients as a 6-j contraction of four 3-j symbols makes tetrahedral symmetry manifest.

*True by definition.* Rank \#7853. MSC 33C80 (Connections of hypergeometric functions with groups and algebras, and related topics), 33C20, 81R05. arXiv math-ph, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Wigner's 6-j symbol {j₁ j₂ j₃; j₄ j₅ j₆} is the signed sum over magnetic indices of products of four Wigner 3-j symbols, differing from Racah's recoupling coefficient W(j₁ j₂ j₅ j₄; j₃ j₆) only by the phase (−1)<sup>(j₁+j₂+j₄+j₅)</sup>.

**Problem.** The 6-j symbol is invariant under all 24 permutations of the edges of a tetrahedron (plus Regge symmetries) and evaluates as a balanced terminating ₄F₃(1) hypergeometric series.

**How the definition helps.** Packing the four triangular couplings symmetrically onto the four faces of a tetrahedron eliminates the asymmetric normalization factors of Clebsch–Gordan and Racah W-coefficients (our own). The remaining algebraic work is identifying the contracted sum with a single balanced ₄F₃(1).

**Wikipedia:** [6-j symbol](https://en.wikipedia.org/wiki/6-j_symbol). It says: “They are closely related to the Racah W-coefficients, which are used for recoupling 3 angular momenta, although Wigner 6-j symbols have higher symmetry and therefore provide a more efficient means of storing the recoupling coefficients.”

**Sources:**

- A. R. Edmonds, Angular Momentum in Quantum Mechanics (1957)

### The Schwarz triangle ratio maps the upper half-plane to arc triangles

**Remember:** Taking the ratio of two ₂F₁ solutions makes the Schwarzian rational and maps H onto a circular-arc triangle.

*True by definition.* Rank \#8604. MSC 33C05 (Classical hypergeometric functions, \_2F<sub>1</sub>), 30C20, 30F35. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Schwarz triangle function s(z) is the ratio y₁(z)/y₂(z) of two linearly independent solutions of Gauss's hypergeometric differential equation with real exponent differences (our own). Equivalently, it is the conformal map sending the upper half-plane onto a triangle bounded by circular arcs or line segments.

**Problem.** When the triangle's interior angles are π/p, π/q, π/r for positive integers (or ∞), the inverse of s(z) extends by reflection to a single-valued automorphic function for the triangle group.

**How the definition helps.** Because the ratio of two solutions of a second-order Fuchsian ODE determines the ODE up to Möbius transformations, analytic continuation around 0, 1, ∞ acts by circular reflections across the triangle sides (our own). When the angles divide π, reflected triangles tile without overlap so the inverse is single-valued; the work lies in verifying the local exponent angles at the three singular points.

**Wikipedia:** [Schwarz triangle function](https://en.wikipedia.org/wiki/Schwarz_triangle_function). It says: “When that triangle is a non-overlapping Schwarz triangle, i.e. a Möbius triangle, the inverse of the Schwarz triangle function is a single-valued automorphic function for that triangle's triangle group.”

**Sources:**

- Z. Nehari, Conformal Mapping (1952)
- M. Yoshida, Fuchsian Differential Equations (1987)

### Parameter balance c = a + b + ½ turns ₂F₁² into Clausen's ₃F₂

**Remember:** Setting c = a + b + ½ lets ₂F₁(a, b; c; x)² satisfy the ₃F₂ ODE, giving positivity of hypergeometric sums.

*True by definition.* Rank \#9372. MSC 33C20 (Generalized hypergeometric series, \_pF<sub>q</sub>), 33C05. arXiv math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Clausen's balanced parameter choice fixes the lower parameter of Gauss's hypergeometric series to c = a + b + ½, pairing ₂F₁(a, b; a + b + ½; x) with the generalized series ₃F₂(2a, 2b, a + b; a + b + ½, 2a + 2b; x).

**Problem.** For \|x\| &lt; 1, \[₂F₁(a, b; a + b + ½; x)\]² = ₃F₂(2a, 2b, a + b; a + b + ½, 2a + 2b; x), forcing the ₃F₂ value to be nonnegative whenever a, b, x are real.

**How the definition helps.** With c = a + b + ½, the third-order linear ODE satisfied by the square of a ₂F₁ solution collapses to the exact ₃F₂ hypergeometric differential equation with matching initial derivatives at x = 0 (our own). Because the left side is a real square, positivity follows immediately—powering inequalities like Askey–Gasper.

**Wikipedia:** [Clausen's formula](https://en.wikipedia.org/wiki/Clausen%27s_formula). It says: “Clausen's formula, found by Thomas Clausen (1828), expresses the square of a Gaussian hypergeometric series as a generalized hypergeometric series. ... In particular, it gives conditions for a hypergeometric series to be positive.”

**Sources:**

- G. E. Andrews, R. Askey, and R. Roy, Special Functions (1999)

### Quadratic-grid ₄F₃ Racah polynomials make discrete duality manifest

**Remember:** Evaluating balanced ₄F₃(−n, n+α+β+1, −x, x+γ+δ+1; …; 1) on a quadratic grid makes n and x self-dual.

*True by definition.* Rank \#9950. MSC 33C47 (Other special orthogonal polynomials and functions), 33C20. arXiv math.CA, math.QA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Racah polynomials pₙ(λ(x)) are defined on the quadratic lattice λ(x) = x(x + γ + δ + 1) by the terminating balanced series ₄F₃(−n, n + α + β + 1, −x, x + γ + δ + 1; α + 1, γ + 1, β + δ + 1; 1).

**Problem.** Racah polynomials satisfy finite discrete orthogonality equivalent to the orthogonality of Racah 6-j recoupling coefficients and sit atop the finite discrete Askey scheme.

**How the definition helps.** Using the symmetric quadratic grid λ(x) = x(x + γ + δ + 1) puts the degree pair (−n, n + α + β + 1) and the grid pair (−x, x + γ + δ + 1) on identical footing inside ₄F₃(1) (our own). That symmetry makes bispectrality and duality between the three-term recurrence and second-order difference equation immediate.

**Wikipedia:** [Racah polynomials](https://en.wikipedia.org/wiki/Racah_polynomials). It says: “Racah polynomials are orthogonal polynomials named after Giulio Racah, as their orthogonality relations are equivalent to his orthogonality relations for Racah coefficients.”

**Sources:**

- J. A. Wilson, Some hypergeometric orthogonal polynomials, SIAM J. Math. Anal. (1980)

### Beta reflection proves Kummer's confluent ₁F₁ transformation

**Remember:** Averaging exp(zt) over a Beta(a, b − a) density turns t ↦ 1 − t into M(a, b, z) = eᶻM(b − a, b, −z).

*True by definition.* Rank \#10567. MSC 33C15 (Confluent hypergeometric functions, Whittaker functions, \_1F<sub>1</sub>). arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For real 0 &lt; a &lt; b, Kummer’s function M(a,b,z) is the mean of exp(zt) under the beta density on (0,1) proportional to tᵃ⁻¹(1 − t)ᵇ⁻ᵃ⁻¹.

**Problem.** For real 0 &lt; a &lt; b and complex z, Kummer’s transformation holds: M(a,b,z) = exp(z) M(b − a,b,−z). The identity extends to all complex a and b, except b = 0, −1, −2 and so on.

**How the definition helps.** Reflecting t to 1 − t swaps the exponents a − 1 and b − a − 1 of the density and turns exp(zt) into exp(z)exp(−zt). So after reflection the density is the one for b − a, and the mean is exp(z)M(b − a,b,−z) (our own proof). Expanding the exponential and integrating gives the power series definition. Analytic continuation extends the identity to complex parameters wherever both sides are defined.

**Wikipedia:** [Confluent hypergeometric function](https://en.wikipedia.org/wiki/Confluent_hypergeometric_function). It says: “Kummer's functions are also related by Kummer's transformations”

**Sources:** none listed.

### Zonal spherical functions turn addition theorems into group convolution

**Remember:** Realizing special functions as K-bi-invariant matrix entries on G/K turns addition laws into group multiplication.

*True by definition.* Rank \#10633. MSC 33C80 (Connections of hypergeometric functions with groups and algebras, and related topics), 43A90. arXiv math.RT, math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a locally compact group G with compact subgroup K, a zonal spherical function is the matrix coefficient φ(g) = ⟨π(g)v, v⟩ of a unit K-invariant vector v in an irreducible representation π of G.

**Problem.** Whenever (G, K) is a Gelfand pair, zonal spherical functions satisfy the product formula ∫<sub>K</sub> φ(xky) dk = φ(x)φ(y), yielding addition theorems for Legendre, Bessel, and Jacobi functions uniformly.

**How the definition helps.** Averaging π(k) over K projects onto the one-dimensional K-invariant line spanned by v, so ⟨π(x)P<sub>K</sub> π(y)v, v⟩ splits immediately into ⟨π(x)v, v⟩⟨π(y)v, v⟩ (our own). Showing that the K-bi-invariant convolution algebra is commutative guarantees the one-dimensional K-fixed space.

**Wikipedia:** [Zonal spherical function](https://en.wikipedia.org/wiki/Zonal_spherical_function). It says: “a zonal spherical function or often just spherical function is a function on a locally compact group G with compact subgroup K (often a maximal compact subgroup) that arises as the matrix coefficient of a K-invariant vector in an irreducible representation of G.”

**Sources:**

- S. Helgason, Groups and Geometric Analysis (1984)

### Terminating ₃F₂(1) Hahn polynomials unify finite discrete orthogonality

**Remember:** Defining Qₙ(x; α, β, N) = ₃F₂(−n, −x, n+α+β+1; α+1, −N+1; 1) unifies Krawtchouk, Meixner, and Charlier.

*True by definition.* Rank \#11099. MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)), 33C20. arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For integers 0 ≤ n ≤ N and parameters α, β &gt; −1, the Hahn polynomials are defined by the terminating hypergeometric series Qₙ(x; α, β, N) = ₃F₂(−n, −x, n + α + β + 1; α + 1, −N + 1; 1).

**Problem.** Hahn polynomials are orthogonal on {0, 1, …, N} under the hypergeometric weight and specialize by parameter limits to Krawtchouk, Meixner, Charlier, discrete Chebyshev, and Jacobi polynomials.

**How the definition helps.** Placing both −n and −x in the upper parameters makes the series terminate as a polynomial of degree n in x while encoding the finite difference equation on {0, …, N} directly (our own). Sending N or α, β to limits drops parameters one by one to recover the entire Hahn class.

**Wikipedia:** [Hahn polynomials](https://en.wikipedia.org/wiki/Hahn_polynomials). It says: “Hahn polynomials are defined in terms of generalized hypergeometric functions by Qₙ(x; α, β, N) = ₃F₂(−n, −x, n + α + β + 1; α + 1, −N + 1; 1) for n = 0, 1, …, N.”

**Sources:**

- R. Koekoek, P. A. Lesky, and R. F. Swarttouw, Hypergeometric Orthogonal Polynomials and Their q-Analogues (2010)

### Weighted Mellin–Barnes gamma poles close Fox's H-function under powers

**Remember:** Allowing positive slopes A<sub>j</sub>, B<sub>j</sub> in Mellin–Barnes gamma poles keeps Fox's H closed under powers z<sup>c</sup>.

*True by definition.* Rank \#11157. MSC 33C60 (Hypergeometric integrals and functions defined by them (E, G, H and I functions)), 44A15. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Fox's H-function H<sub>p,q</sub><sup>m,n</sup>(z) is the Mellin–Barnes contour integral (1/(2πi)) ∫<sub>L</sub> \[∏<sub>j=1</sub><sup>m</sup> Γ(b<sub>j</sub> + B<sub>j</sub> s) ∏<sub>j=1</sub><sup>n</sup> Γ(1 − a<sub>j</sub> − A<sub>j</sub> s)\] / \[∏<sub>j=m+1</sub><sup>q</sup> Γ(1 − b<sub>j</sub> − B<sub>j</sub> s) ∏<sub>j=n+1</sub><sup>p</sup> Γ(a<sub>j</sub> + A<sub>j</sub> s)\] z<sup>(−s)</sup> ds, with positive scaling parameters A<sub>j</sub>, B<sub>j</sub>.

**Problem.** Replacing z by z<sup>c</sup> (c &gt; 0), taking Mellin transforms, or applying fractional integrals maps every Fox H-function to another Fox H-function with explicitly rescaled parameters.

**How the definition helps.** Unlike Meijer's G-function where all slopes equal 1, letting arbitrary positive A<sub>j</sub>, B<sub>j</sub> sit beside s means substituting s = c u simply rescales every slope by c (our own). The hard work sits in verifying contour separation of left and right gamma pole families.

**Wikipedia:** [Fox H-function](https://en.wikipedia.org/wiki/Fox_H-function). It says: “In mathematics, the Fox H-function H(z) is a generalization of the Meijer G-function and the Fox–Wright function introduced by Charles Fox (1961). It is defined by the Mellin–Barnes integral”

**Sources:**

- A. M. Mathai, R. K. Saxena, and H. J. Haubold, The H-Function: Theory and Applications (2010)

### Balanced ₄F₃ Wilson polynomials crown the classical Askey scheme

**Remember:** Defining Wilson polynomials as (a+b)ₙ(a+c)ₙ(a+d)ₙ ₄F₃ makes them symmetric in a, b, c, d atop the Askey scheme.

*True by definition.* Rank \#11553. MSC 33C47 (Other special orthogonal polynomials and functions), 33C45. arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Wilson polynomials are pₙ(t²; a, b, c, d) = (a + b)ₙ(a + c)ₙ(a + d)ₙ ₄F₃(−n, n + a + b + c + d − 1, a + it, a − it; a + b, a + c, a + d; 1).

**Problem.** Wilson polynomials are symmetric in all four parameters (a, b, c, d), orthogonal on (0, ∞) against a Barnes gamma-product weight, and specialize by limits to Jacobi, Hahn, Laguerre, Hermite, and Charlier polynomials.

**How the definition helps.** The prefactor (a + b)ₙ(a + c)ₙ(a + d)ₙ balances Whipple's ₄F₃ transformation so permuting a, b, c, d leaves pₙ invariant, while the four free parameters let confluent limits descend through every family in the Askey scheme (our own). Proving orthogonality uses Barnes's second lemma.

**Wikipedia:** [Wilson polynomials](https://en.wikipedia.org/wiki/Wilson_polynomials). It says: “Wilson polynomials are a family of orthogonal polynomials introduced by James Wilson that generalize Jacobi polynomials, Hahn polynomials, and Charlier polynomials.”

**Sources:**

- J. A. Wilson, Some hypergeometric orthogonal polynomials, SIAM J. Math. Anal. 11 (1980)

### Gegenbauer's generating function makes differentiation a parameter shift

**Remember:** Defining Cₙ<sup>(λ)</sup>(x) via (1 − 2xt + t²)<sup>(−λ)</sup> turns x-differentiation directly into 2λ Cₙ₋₁<sup>(λ+1)</sup>(x).

*True by definition.* Rank \#11601. MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For λ &gt; 0, the Gegenbauer polynomial C(n; λ)(x) is the coefficient of tⁿ in the expansion of (1 − 2xt + t²) raised to the power −λ. This power of 1 − 2xt + t² is the generating function for λ.

**Problem.** For n ≥ 1 and λ &gt; 0, the derivative of C(n; λ) is 2λ·C(n − 1; λ + 1).

**How the definition helps.** The x-derivative of the generating function for λ is 2λt times the generating function for λ + 1 (our own). Comparing coefficients of tⁿ gives the derivative of C(n; λ) as 2λ·C(n − 1; λ + 1) (our own).

**Wikipedia:** [Gegenbauer polynomials](https://en.wikipedia.org/wiki/Gegenbauer_polynomials). It says: “The polynomials can be defined in terms of their generating function:”

**Sources:** none listed.

### Shared total-index Pochhammer factors collapse Lauricella F<sub>D</sub> to one integral

**Remember:** Coupling variables only via (a)<sub>∑i<sub>k</sub></sub>/(c)<sub>∑i<sub>k</sub></sub> collapses n-variable Lauricella F<sub>D</sub> to one beta integral.

*True by definition.* Rank \#12250. MSC 33C65 (Appell, Horn and Lauricella functions), 33C05. arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Lauricella's fourth multivariable hypergeometric series F<sub>D</sub><sup>(n)</sup>(a, b₁, …, bₙ; c; x₁, …, xₙ) sums \[(a)<sub>i₁+…+iₙ</sub> / (c)<sub>i₁+…+iₙ</sub>\] ∏<sub>k=1</sub><sup>n</sup> ((b<sub>k</sub>)<sub>i<sub>k</sub></sub> x<sub>k</sub><sup>i<sub>k</sub></sup> / i<sub>k</sub>!) for \|x<sub>k</sub>\| &lt; 1.

**Problem.** For Re(c) &gt; Re(a) &gt; 0, the n-variable series F<sub>D</sub><sup>(n)</sup> admits a single one-dimensional Euler integral representation proportional to ∫₀¹ t<sup>(a−1)</sup> (1 − t)<sup>(c−a−1)</sup> ∏<sub>k=1</sub><sup>n</sup> (1 − x<sub>k</sub> t)^(−b<sub>k</sub>) dt.

**How the definition helps.** Because the variables couple only through the beta ratio (a)<sub>∑i<sub>k</sub></sub>/(c)<sub>∑i<sub>k</sub></sub> = ∫₀¹ t^(a+∑i<sub>k</sub>−1)(1 − t)<sup>(c−a−1)</sup> dt / B(a, c − a), exchanging sum and integral factors the series into n independent binomial series ∏ (1 − x<sub>k</sub> t)^(−b<sub>k</sub>) (our own). Analytic continuation beyond \|x<sub>k</sub>\| &lt; 1 then follows directly from the 1D integral.

**Wikipedia:** [Lauricella hypergeometric series](https://en.wikipedia.org/wiki/Lauricella_hypergeometric_series). It says: “In 1893 Giuseppe Lauricella defined and studied four hypergeometric series FA, FB, FC, FD of three variables. ... These functions can be extended to other values of the variables x1, x2, x3 by means of analytic continuation.”

**Sources:**

- H. Exton, Multiple Hypergeometric Functions and Applications (1976)

### Whittaker's normal form makes confluent solutions even in μ

**Remember:** Gauge-scaling Kummer's ODE to w″ + (−¼ + κ/z + (¼ − μ²)/z²)w = 0 makes W<sub>κ,μ</sub> visibly even in μ.

*True by definition.* Rank \#12463. MSC 33C15 (Confluent hypergeometric functions, Whittaker functions, \_1F<sub>1</sub>). arXiv math.CA, math.RT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Whittaker's functions M<sub>κ,μ</sub>(z) and W<sub>κ,μ</sub>(z) multiply Kummer's confluent solutions M and U by exp(−z/2) z<sup>(μ+1/2)</sup> to solve the first-derivative-free equation w″ + (−¼ + κ/z + (¼ − μ²)/z²)w = 0.

**Problem.** At fixed κ and z, the decaying Whittaker solution W<sub>κ,μ</sub>(z) is an even function of μ: W<sub>κ,−μ</sub>(z) = W<sub>κ,μ</sub>(z).

**How the definition helps.** Removing the first-derivative term leaves μ appearing solely as μ², so Whittaker's equation is invariant under μ ↦ −μ, and the unique solution with asymptotic decay e<sup>(−z/2)</sup> z<sup>κ</sup> as z → +∞ must be unchanged when μ flips sign (our own). Showing uniqueness of the recessive solution at the irregular point ∞ carries the analytic weight.

**Wikipedia:** [Whittaker function](https://en.wikipedia.org/wiki/Whittaker_function). It says: “a Whittaker function is a special solution of Whittaker's equation, a modified form of the confluent hypergeometric equation introduced by Whittaker (1903) to make the formulas involving the solutions more symmetric. ... The Whittaker function W<sub>κ,μ</sub>(z) is the same as those with opposite values of μ”

**Sources:**

- E. T. Whittaker, An expression of certain known functions as generalized hypergeometric functions, Bull. AMS 10 (1904)

### Rodrigues's formula makes Jacobi reflection a sign swap

**Remember:** Defining Pₙ<sup>(α,β)</sup> via n derivatives of (1 − x)<sup>(α+n)</sup>(1 + x)<sup>(β+n)</sup> turns x ↦ −x into swapping α and β.

*True by definition.* Rank \#12497. MSC 33C45 (Orthogonal polynomials and functions of hypergeometric type (Jacobi, Laguerre, Hermite, Askey scheme, etc.)). arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let w(x) = (1 − x)ᵅ(1 + x)ᵝ with α, β &gt; −1. Rodrigues’s formula defines the Jacobi polynomial P(n; α, β)(x) on (−1,1) as (−1)ⁿ/(2ⁿn!w(x)) times the nth derivative of w(x)(1 − x²)ⁿ.

**Problem.** For α, β &gt; −1, P(n; α, β)(−x) = (−1)ⁿP(n; β, α)(x).

**How the definition helps.** Replacing x by −x swaps 1 − x and 1 + x, so it swaps α and β in w and leaves (1 − x²)ⁿ unchanged (our own). Each of the n derivatives picks up a factor −1, which gives the sign (−1)ⁿ (our own). The two polynomials agree on (−1,1), so they agree everywhere.

**Wikipedia:** [Jacobi polynomials](https://en.wikipedia.org/wiki/Jacobi_polynomials). It says: “An equivalent definition is given by Rodrigues' formula:”

**Sources:** none listed.

### Meijer's Mellin–Barnes contour turns powers z<sup>h</sup> into parameter shifts

**Remember:** Defining Meijer's G as a Mellin–Barnes gamma-ratio integral turns multiplying by z<sup>h</sup> into shifting s ↦ s − h.

*True by definition.* Rank \#12527. MSC 33C60 (Hypergeometric integrals and functions defined by them (E, G, H and I functions)). arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Meijer’s G-function is 1/(2πi) times an integral over s, along an admissible contour, of exp(s log z) times a quotient of gamma functions. The numerator is the product of Γ(bⱼ − s) for j ≤ m and Γ(1 − aⱼ + s) for j ≤ n. The denominator is the product of Γ(1 − bⱼ + s) for j &gt; m and Γ(aⱼ − s) for j &gt; n.

**Problem.** Fix a branch of log z. Then exp(h log z) times Meijer’s G-function equals the G-function with h added to every parameter aⱼ and bⱼ, wherever the integrals converge.

**How the definition helps.** Each parameter aⱼ or bⱼ appears only through its difference with s, for example in Γ(bⱼ − s) = Γ((bⱼ + h) − (s + h)). Multiplying by exp(h log z) turns exp(s log z) into exp((s + h) log z) (our own). Substituting s′ = s + h therefore adds h to every aⱼ and bⱼ in the gamma factors, and moves the path by h. The work lies in establishing the contour representation and its convergence.

**Wikipedia:** [Meijer G-function](https://en.wikipedia.org/wiki/Meijer_G-function). It says: “a functional equation that allows to liberate from a G-function”

**Sources:** none listed.

### The cosh integral makes modified Bessel K\_ν log-convex in order

**Remember:** Writing K\_ν(x) = ½ ∫\_ℝ exp(−x cosh t + νt) dt isolates ν linearly in the exponent for Hölder's inequality.

*True by definition.* Rank \#13294. MSC 33C10 (Bessel and Airy functions, cylinder functions, \_0F<sub>1</sub>). arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For x &gt; 0 and real ν, the modified Bessel function K of order ν at x is half the integral over all real t of exp(−x cosh t + νt). The order ν enters only through the factor exp(νt) of a positive integrand.

**Problem.** For each x &gt; 0, the logarithm of K at x is convex in the real order ν.

**How the definition helps.** At an intermediate order (1 − s)ν + sμ, the integrand is the weighted geometric mean of the integrands for ν and μ (our own). Hölder’s inequality then gives K((1 − s)ν + sμ) ≤ K(ν)¹⁻ˢK(μ)ˢ for 0 &lt; s &lt; 1, which is log-convexity.

**Wikipedia:** [Bessel function](https://en.wikipedia.org/wiki/Bessel_function). It says: “K₍α₎(x) = ∫₀∞ exp(−x cosh t) cosh αt dt.”

**Sources:** none listed.

### Appell's Euler integral collapses equal arguments to Gauss's ₂F₁

**Remember:** Averaging (1 − xt)⁻ᵇ(1 − yt)⁻ᵇ′ against a beta weight collapses x = y straight into Euler's ₂F₁ integral.

*True by definition.* Rank \#13357. MSC 33C65 (Appell, Horn and Lauricella functions). arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let c &gt; a &gt; 0 and b, b′ be real, and let \|x\|, \|y\| &lt; 1. Appell’s function F₁(a;b,b′;c;x,y) is the mean of (1 − xt) to the power −b times (1 − yt) to the power −b′ under the beta density. This density on (0,1) is proportional to tᵃ⁻¹(1 − t)ᶜ⁻ᵃ⁻¹, and the powers are principal powers.

**Problem.** Under these conditions, Appell’s function with two equal arguments is a Gauss hypergeometric function: F₁(a;b,b′;c;x,x) = ₂F₁(b + b′,a;c;x).

**How the definition helps.** With y = x the integrand is (1 − xt) to the power −(b + b′) (our own). Euler’s integral says that the mean of this power under the same beta density is ₂F₁(b + b′,a;c;x) (our own). The remaining work shows that the mean in the definition, called Picard’s integral, matches the double series for F₁ (our own).

**Wikipedia:** [Appell series](https://en.wikipedia.org/wiki/Appell_series). It says: “discovered that Appell's F₁ can also be written as a one-dimensional Euler-type integral”

**Sources:**

- [Émile Picard, Sur une extension aux fonctions de deux variables du problème de Riemann relatif aux fonctions hypergéométriques (1881)](https://www.numdam.org/item/ASENS_1881_2_10__305_0/)

### Regularizing Gauss's ₂F₁ by 1/Γ(c) removes poles in c

**Remember:** Replacing (c)ₙ with Γ(c + n) in ₂F₁ turns the series into an entire function of the parameter c.

*True by definition.* Rank \#13498. MSC 33C05 (Classical hypergeometric functions, \_2F<sub>1</sub>). arXiv math.CV. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For \|z\| &lt; 1 and complex a, b, c, the regularized Gauss series is the power series with coefficient (a)ₙ(b)ₙ/(n!·Γ(c + n)) at zⁿ. Here (a)ₙ = a(a + 1)⋯(a + n − 1) and (a)₀ = 1. The ordinary Gauss series ₂F₁ has (c)ₙ in place of Γ(c + n).

**Problem.** For fixed a and b and \|z\| &lt; 1, the regularized Gauss series is an entire function of c. The ordinary Gauss series ₂F₁ need not exist at c = 0, −1, −2 and so on.

**How the definition helps.** The reciprocal of the gamma function is entire, so each coefficient is an entire function of c (our own proof). On compact sets of c, the coefficient ratio (a + n)(b + n)/((n + 1)(c + n)) tends uniformly to one. So the series converges locally uniformly in c for \|z\| &lt; 1 and is entire in c. For a = b = 1 and 0 &lt; z &lt; 1, the ordinary series has a pole at c = 0 (our own example).

**Wikipedia:** [Hypergeometric function](https://en.wikipedia.org/wiki/Hypergeometric_function). It says: “Dividing by the value Γ(c) of the gamma function, we have the limit”

**Sources:** none listed.

### Partition generating functions turn Rogers–Ramanujan q-series into mod-5 bijections

**Remember:** Reading q<sup>(n²)</sup>/(q; q)ₙ as Durfee-square partitions turns Rogers–Ramanujan into a mod-5 partition identity.

*True by definition.* Rank \#1647. MSC 33D90 (Applications of basic hypergeometric functions), 11P84, 05A17. arXiv math.NT, math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The first Rogers–Ramanujan identity equates the basic hypergeometric series ∑<sub>n=0</sub><sup>∞</sup> q<sup>(n²)</sup> / (q; q)ₙ to the infinite product ∏<sub>k=0</sub><sup>∞</sup> \[(1 − q<sup>(5k+1)</sup>)(1 − q<sup>(5k+4)</sup>)\]<sup>(−1)</sup> (and its companion has q<sup>(n²+n)</sup> against parts ≡ ±2 mod 5) (our own).

**Problem.** For every integer N ≥ 0, the number of partitions of N into parts differing by at least 2 equals the number of partitions of N into parts congruent to 1 or 4 modulo 5.

**How the definition helps.** Writing n² = 1 + 3 + ⋯ + (2n − 1) plus a partition of at most n parts from 1/(q; q)ₙ interprets the sum side directly as partitions with gap ≥ 2, while geometric-series expansion reads the product side as parts ≡ ±1 (mod 5) (our own). The analytical proof then sits cleanly in q-series (via Bailey chains or Jacobi's triple product).

**Wikipedia:** [Rogers–Ramanujan identities](https://en.wikipedia.org/wiki/Rogers%E2%80%93Ramanujan_identities). It says: “In mathematics, the Rogers–Ramanujan identities are two identities related to basic hypergeometric series and integer partitions.”

**Sources:**

- G. E. Andrews, The Theory of Partitions (1976)

### Deforming s<sub>i</sub>² = 1 to (T<sub>i</sub> − q)(T<sub>i</sub> + 1) = 0 defines the Iwahori–Hecke algebra

**Remember:** Replacing Coxeter involution s<sub>i</sub>² = 1 by (T<sub>i</sub> − q)(T<sub>i</sub> + 1) = 0 turns braid relations into a q-group algebra.

*True by definition.* Rank \#3631. MSC 33D80 (Connections of basic hypergeometric functions with quantum groups, Chevalley groups, p-adic groups, Hecke algebras, and related topics), 20C08. arXiv math.RT, math.QA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Iwahori–Hecke algebra H<sub>q</sub>(W) of a Coxeter group W is the quotient of the braid group algebra by the quadratic deformation relation (T<sub>i</sub> − q)(T<sub>i</sub> + 1) = 0 for each simple generator T<sub>i</sub> (our own).

**Problem.** H<sub>q</sub>(W) has the same basis dimension \|W\| as the group algebra of W, controls q-orthogonal polynomials of root systems via affine Hecke representations, and produces knot invariants such as the Jones polynomial.

**How the definition helps.** Keeping the braid relations intact while deforming only s<sub>i</sub>² = 1 to T<sub>i</sub>² = (q − 1)T<sub>i</sub> + q ensures a canonical basis T<sub>w</sub> indexed by W with clean q-multiplication rules (our own). Adding lattice translations produces the affine Hecke algebra whose Demazure–Lusztig operators generate Macdonald and Koornwinder polynomials.

**Wikipedia:** [Iwahori–Hecke algebra](https://en.wikipedia.org/wiki/Iwahori%E2%80%93Hecke_algebra). It says: “In mathematics, the Iwahori–Hecke algebra, or Hecke algebra, named for Erich Hecke and Nagayoshi Iwahori, is a deformation of the group algebra of a Coxeter group. The Hecke algebra can also be viewed as a q-analog of the group algebra of a Coxeter group.”

**Sources:**

- J. E. Humphreys, Reflection Groups and Coxeter Groups (1990)

### A Bailey pair feeds Bailey's lemma to generate infinite chains of q-identities

**Remember:** Encoding βₙ = ∑ α<sub>r</sub>/((q; q)<sub>n−r</sub>(aq; q)<sub>n+r</sub>) lets Bailey's lemma iterate one seed into Rogers–Ramanujan.

*True by definition.* Rank \#5510. MSC 33D15 (Basic hypergeometric functions in one variable, \_rφ<sub>s</sub>), 11P84. arXiv math.NT, math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Two sequences (αₙ, βₙ) form a Bailey pair relative to a if βₙ = ∑<sub>r=0</sub><sup>n</sup> α<sub>r</sub> / \[(q; q)<sub>n−r</sub> (aq; q)<sub>n+r</sub>\] for all n ≥ 0 (our own).

**Problem.** Bailey's lemma produces a new Bailey pair (α′ₙ, β′ₙ) from any given pair (αₙ, βₙ), so iterating from the unit seed δ<sub>n,0</sub> generates an infinite Bailey chain of q-series identities including the Rogers–Ramanujan identities.

**How the definition helps.** By fixing the lower-triangular q-Pochhammer kernel relating α and β, summing against a balanced ₆φ₅ kernel preserves the exact Bailey-pair relation while introducing two free parameters ρ₁, ρ₂ (our own). The analytical engine is Whipple's / Saalschütz's q-summation applied once in Bailey's lemma.

**Wikipedia:** [Bailey pair](https://en.wikipedia.org/wiki/Bailey_pair). It says: “In mathematics, a Bailey pair is a pair of sequences satisfying certain relations, and a Bailey chain is a sequence of Bailey pairs.”

**Sources:**

- G. E. Andrews, q-Series: Their Development and Application in Analysis, Number Theory, Combinatorics, Physics, and Computer Algebra (1986)

### One q-shift proves Cauchy's q-binomial theorem

**Remember:** Shifting z ↦ qz in F(z) = (az; q)<sub>∞</sub>/(z; q)<sub>∞</sub> gives (1 − z)F(z) = (1 − az)F(qz) and fixes every coefficient.

*True by definition.* Rank \#6089. MSC 33D15 (Basic hypergeometric functions in one variable, \_rφ<sub>s</sub>). arXiv math.CA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let a and q be complex with 0 &lt; \|q\| &lt; 1. For \|z\| &lt; 1, let F(z) be the infinite product of (1 − aqʲz)/(1 − qʲz) over j ≥ 0. The q-binomial series is the power series whose coefficient of zⁿ is the product of (1 − aqʲ)/(1 − qʲ⁺¹) over 0 ≤ j &lt; n.

**Problem.** On \|z\| &lt; 1, the infinite product F(z) equals the q-binomial series.

**How the definition helps.** Replacing z by qz shifts every factor one place, so F(z) and F(qz) differ only by the first factor (1 − az)/(1 − z). This gives (1 − z)F(z) = (1 − az)F(qz) (our own). Comparing coefficients of zⁿ gives cₙ(1 − qⁿ) = cₙ₋₁(1 − aqⁿ⁻¹), starting with F(0) = 1. The product converges uniformly on compact subsets of the disk, so F has a power series there.

**Wikipedia:** [Basic hypergeometric series](https://en.wikipedia.org/wiki/Basic_hypergeometric_series). It says: “₁φ₀(a;q,z) = (az;q)∞/(z;q)∞”

**Sources:** none listed.

### Rogers's continuous q-ultraspherical ₂φ₁ realizes the A₁ Macdonald family

**Remember:** Defining Cₙ(cos θ; β \| q) via ₂φ₁(q<sup>(−n)</sup>, β; …) gives a product generating function and A₁ Macdonald polynomials.

*True by definition.* Rank \#9432. MSC 33D45 (Basic orthogonal polynomials and functions (Askey-Wilson polynomials, etc.)), 33D52. arXiv math.CA, math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Rogers (continuous q-ultraspherical) polynomials are defined at x = cos θ by Cₙ(x; β \| q) = \[(β; q)ₙ / (q; q)ₙ\] e<sup>(inθ)</sup> ₂φ₁(q<sup>(−n)</sup>, β; β<sup>(−1)</sup> q<sup>(1−n)</sup>; q, q β<sup>(−1)</sup> e<sup>(−2iθ)</sup>).

**Problem.** Rogers polynomials are orthogonal on \[−1, 1\], possess the infinite-product generating function ∑ Cₙ(cos θ; β \| q) tⁿ = (β e<sup>(iθ)</sup> t, β e<sup>(−iθ)</sup> t; q)<sub>∞</sub> / (e<sup>(iθ)</sup> t, e<sup>(−iθ)</sup> t; q)<sub>∞</sub>, and equal the A₁ affine Macdonald polynomials.

**How the definition helps.** Rewriting the generating product via two copies of Cauchy's q-binomial theorem immediately reads off the ₂φ₁ coefficients and linearizes products C<sub>m</sub> C<sub>n</sub> with positive connection coefficients (our own). Those linearization identities powered Rogers's original proof of the Rogers–Ramanujan identities.

**Wikipedia:** [Rogers polynomials](https://en.wikipedia.org/wiki/Rogers_polynomials). It says: “They are q-analogs of ultraspherical polynomials, and are the Macdonald polynomials for the special case of the A1 affine root system.”

**Sources:**

- R. Askey and M. E. H. Ismail, A generalization of ultraspherical polynomials (1983)

### Summing over all integers ℤ unifies bilateral basic hypergeometric series

**Remember:** Dropping the n ≥ 0 cutoff to sum over all n ∈ ℤ unifies q-binomial and Jacobi triple product inside ₁ψ₁.

*Makes the theorem clean to state or prove.* Rank \#10004. MSC 33D15 (Basic hypergeometric functions in one variable, \_rφ<sub>s</sub>), 33C20. arXiv math.CA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A bilateral hypergeometric series ∑<sub>n=−∞</sub><sup>∞</sup> aₙ sums over all integers n ∈ ℤ with successive term ratio a<sub>n+1</sub>/aₙ a rational function of n (or of qⁿ in the basic bilateral series \_rψ<sub>s</sub>).

**Problem.** Ramanujan's bilateral ₁ψ₁ summation evaluates ∑<sub>n=−∞</sub><sup>∞</sup> \[(a; q)ₙ / (b; q)ₙ\] zⁿ as an explicit infinite q-Pochhammer ratio, specializing directly to both Cauchy's q-binomial theorem and Jacobi's triple product.

**How the definition helps.** Ordinary series \_rφ<sub>s</sub> force a hidden lower parameter q so terms vanish for n &lt; 0; removing that cutoff restores translation invariance n ↦ n + 1 on ℤ, letting a single q-difference equation evaluate the full bilateral sum (our own). Specialization at b = q recovers the one-sided q-binomial series immediately.

**Wikipedia:** [Bilateral hypergeometric series](https://en.wikipedia.org/wiki/Bilateral_hypergeometric_series). It says: “In mathematics, a bilateral hypergeometric series is a series ∑<sub>n=−∞</sub><sup>∞</sup> aₙ summed over all integers n such that the ratio a<sub>n+1</sub>/aₙ of two consecutive terms is a rational function of n.”

**Sources:**

- G. Gasper and M. Rahman, Basic Hypergeometric Series (2004)

### Balanced ₄φ₃ q-Racah polynomials crown the finite discrete q-Askey scheme

**Remember:** Putting a balanced ₄φ₃ on the q-quadratic grid q<sup>(−x)</sup> + γδ q<sup>(x+1)</sup> makes discrete q-orthogonality self-dual.

*True by definition.* Rank \#10689. MSC 33D45 (Basic orthogonal polynomials and functions (Askey-Wilson polynomials, etc.)), 33D80. arXiv math.CA, math.QA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The q-Racah polynomials Rₙ(μ(x); α, β, γ, δ \| q) are terminating balanced ₄φ₃(q<sup>(−n)</sup>, αβ q<sup>(n+1)</sup>, q<sup>(−x)</sup>, γδ q<sup>(x+1)</sup>; αq, βδq, γq; q, q) polynomials in the q-quadratic coordinate μ(x) = q<sup>(−x)</sup> + γδ q<sup>(x+1)</sup> (our own).

**Problem.** q-Racah polynomials satisfy finite discrete orthogonality on {0, 1, …, N}, recover every finite discrete family in the q-Askey scheme by limits, and realize U<sub>q</sub>(sl₂) quantum 6-j recoupling symbols.

**How the definition helps.** Symmetrizing the upper parameters into matching pairs (q<sup>(−n)</sup>, αβ q<sup>(n+1)</sup>) and (q<sup>(−x)</sup>, γδ q<sup>(x+1)</sup>) puts degree n and lattice point x in exact duality (our own). Thus the three-term recurrence in n and the second-order q-difference equation in x are literally transposes of one another.

**Wikipedia:** [Q-Racah polynomials](https://en.wikipedia.org/wiki/Q-Racah_polynomials). It says: “In mathematics, the q-Racah polynomials are a family of basic hypergeometric orthogonal polynomials in the basic Askey scheme, introduced by Askey &amp; Wilson (1979).”

**Sources:**

- R. Askey and J. Wilson, A set of orthogonal polynomials that generalize the Racah coefficients or 6-j symbols, SIAM J. Math. Anal. (1979)

### Term ratios rational in qⁿ define basic hypergeometric series \_rφ<sub>s</sub>

**Remember:** Defining \_rφ<sub>s</sub> by term ratios rational in qⁿ with the extra q-quadratic factor preserves confluence and q → 1.

*True by definition.* Rank \#11217. MSC 33D15 (Basic hypergeometric functions in one variable, \_rφ<sub>s</sub>). arXiv math.CA, math.QA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A basic hypergeometric series \_rφ<sub>s</sub> is a power series whose ratio of successive terms is a rational function of qⁿ, weighted by \[(-1)ⁿ q<sup>(n(n−1)/2)</sup>\]<sup>(1+s−r)</sup> so the series remains invariant under parameter limits.

**Problem.** Basic hypergeometric series satisfy Heine's transformations and recover every classical generalized hypergeometric series \_rF<sub>s</sub> in the limit q → 1.

**How the definition helps.** Expressing the rational ratio in qⁿ through q-Pochhammer symbols makes q-difference equations algebraic and ensures sending a parameter to ∞ cleanly drops r by 1 via the quadratic q-power factor (our own). Controlling analyticity as q → 1 requires uniform tail bounds.

**Wikipedia:** [Basic hypergeometric series](https://en.wikipedia.org/wiki/Basic_hypergeometric_series). It says: “A series xₙ is called hypergeometric if the ratio of successive terms xₙ₊₁/xₙ is a rational function of n. If the ratio of successive terms is a rational function of qⁿ, then the series is called a basic hypergeometric series.”

**Sources:**

- G. Gasper and M. Rahman, Basic Hypergeometric Series (2004)

### Grouping q-gamma product residues gives the q-multiplication law

**Remember:** Splitting the infinite product for Γ<sub>q</sub>(nx) into mod-n index classes proves Gauss's q-multiplication law.

*True by definition.* Rank \#11258. MSC 33D05 (q-gamma functions, q-beta functions and integrals), 39A13. arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let 0 &lt; q &lt; 1 and x &gt; 0. The q-gamma function Γ<sub>q</sub>(x) is (1 − q)⁽¹⁻ˣ⁾ times the infinite product of (1 − qᵏ⁺¹)/(1 − qᵏ⁺ˣ) over k ≥ 0.

**Problem.** Fix an integer n ≥ 2 and put r = qⁿ. Then Γ<sub>q</sub>(nx)·Γ<sub>r</sub>(1/n)⋯Γ<sub>r</sub>((n−1)/n) = \[(1−r)/(1−q)\]⁽ⁿˣ⁻¹⁾·Γ<sub>r</sub>(x)Γ<sub>r</sub>(x+1/n)⋯Γ<sub>r</sub>(x+(n−1)/n).

**How the definition helps.** Write the index k of the product for Γ<sub>q</sub>(nx) as k = nj + i with 0 ≤ i &lt; n. The denominator factor 1 − qᵏ⁺ⁿˣ becomes 1 − rʲ⁺ˣ⁺ⁱᐟⁿ, a denominator factor of Γ<sub>r</sub>(x + i/n) (our own derivation). The powers of 1 − q and 1 − r give the factor that depends on x, and evaluation at x = 1/n fixes the remaining constant. Convergence justifies the regrouping.

**Wikipedia:** [q-gamma function](https://en.wikipedia.org/wiki/q-gamma_function). It says: “Γq(nx)Γr(1/n)Γr(2/n)⋯Γr((n−1)/n) = ((1−qⁿ)/(1−q))⁽ⁿˣ⁻¹⁾ Γr(x)Γr(x+1/n)⋯Γr(x+(n−1)/n), r = qⁿ”

**Sources:** none listed.

### Setting Askey–Wilson parameters to zero yields continuous q-Hermite polynomials

**Remember:** Taking 2x Hₙ(x\|q) = H<sub>n+1</sub>(x\|q) + (1 − qⁿ) H<sub>n−1</sub>(x\|q) defines the base continuous q-Askey polynomials.

*True by definition.* Rank \#11297. MSC 33D45 (Basic orthogonal polynomials and functions (Askey-Wilson polynomials, etc.)), 33D15. arXiv math.CA, math.PR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The continuous q-Hermite polynomials Hₙ(x \| q) are the parameter-free basic orthogonal polynomials generated by 2x Hₙ(x \| q) = H<sub>n+1</sub>(x \| q) + (1 − qⁿ) H<sub>n−1</sub>(x \| q) with H₀ = 1, H₁ = 2x (our own).

**Problem.** Hₙ(cos θ \| q) are orthogonal on \[−1, 1\] against \|(e<sup>(2iθ)</sup>; q)<sub>∞</sub>\|² / √(1 − x²), interpolate between Chebyshev polynomials (q = 0) and Hermite polynomials (q → 1), and sit at the base of the continuous q-Askey scheme.

**How the definition helps.** Stripping away all four parameters (a = b = c = d = 0) reduces the Askey–Wilson recurrence to the single coefficient 1 − qⁿ, making its generating function 1 / (t e<sup>(iθ)</sup>, t e<sup>(−iθ)</sup>; q)<sub>∞</sub> immediate from the q-binomial theorem (our own). In free and q-deformed probability, this weight is the q-Gaussian law.

**Wikipedia:** [Continuous q-Hermite polynomials](https://en.wikipedia.org/wiki/Continuous_q-Hermite_polynomials). It says: “In mathematics, the continuous q-Hermite polynomials are a family of basic hypergeometric orthogonal polynomials in the basic Askey scheme.”

**Sources:**

- R. Koekoek, P. A. Lesky, and R. F. Swarttouw, Hypergeometric Orthogonal Polynomials and Their q-Analogues (2010)

### Gaussian-weighted Rogers–Szegő polynomials orthogonalize on the unit circle

**Remember:** Setting hₙ(x; q) = ∑ \[n choose k\]q x<sup>k</sup> gives unit-circle orthogonality and h{n+1} = (1 + x)hₙ + x(qⁿ − 1)h<sub>n−1</sub>.

*True by definition.* Rank \#11915. MSC 33D45 (Basic orthogonal polynomials and functions (Askey-Wilson polynomials, etc.)), 42C05. arXiv math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Rogers–Szegő polynomials are defined by hₙ(x; q) = ∑<sub>k=0</sub><sup>n</sup> \[(q; q)ₙ / ((q; q)<sub>k</sub> (q; q)<sub>n−k</sub>)\] x<sup>k</sup> = ∑<sub>k=0</sub><sup>n</sup> \[n choose k\]<sub>q</sub> x<sup>k</sup>.

**Problem.** Rogers–Szegő polynomials satisfy h<sub>n+1</sub>(x; q) = (1 + x) hₙ(x; q) + x(qⁿ − 1) h<sub>n−1</sub>(x; q), are orthogonal on the unit circle against the Jacobi theta weight, and link directly to continuous q-Hermite polynomials.

**How the definition helps.** Substituting the q-Pascal recurrence into the definition ∑ \[n choose k\]<sub>q</sub> x<sup>k</sup> proves the three-term recurrence in two lines, while Cauchy's q-binomial theorem factors the generating function as 1 / ((t; q)<sub>∞</sub> (xt; q)<sub>∞</sub>) (our own). Evaluating on the circle via Jacobi's triple product delivers unit-circle orthogonality.

**Wikipedia:** [Rogers–Szegő polynomials](https://en.wikipedia.org/wiki/Rogers%E2%80%93Szeg%C5%91_polynomials). It says: “The Rogers-Szegő polynomials satisfy the recurrence relation h<sub>n+1</sub>(x; q) = (1 + x) hₙ(x; q) + x(qⁿ − 1) h<sub>n−1</sub>(x; q) with h₀(x; q) = 1 and h₁(x; q) = 1 + x.”

**Sources:**

- G. Szegő, Ein Beitrag zur Theorie der Thetafunktionen (1926)

### Little q-Jacobi ₂φ₁ polynomials orthogonalize on the geometric lattice {q<sup>k}</sup>

**Remember:** Defining pₙ(x; a, b; q) = ₂φ₁(q<sup>(−n)</sup>, abq<sup>(n+1)</sup>; aq; q, qx) makes geometric-lattice orthogonality match SU<sub>q</sub>(2).

*True by definition.* Rank \#12273. MSC 33D45 (Basic orthogonal polynomials and functions (Askey-Wilson polynomials, etc.)), 33D80. arXiv math.CA, math.QA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For 0 &lt; q &lt; 1 and 0 &lt; aq &lt; 1, bq &lt; 1, the little q-Jacobi polynomials are defined by pₙ(x; a, b; q) = ₂φ₁(q<sup>(−n)</sup>, ab q<sup>(n+1)</sup>; aq; q, qx) (our own).

**Problem.** Little q-Jacobi polynomials are orthogonal on the discrete geometric points x = q<sup>k</sup> (k ≥ 0) under the q-beta weight (bq; q)<sub>k</sub> (aq)<sup>k</sup> / (q; q)<sub>k</sub> and give the matrix elements of irreducible representations of quantum SU<sub>q</sub>(2).

**How the definition helps.** Using the simplest terminating ₂φ₁ with argument qx pairs naturally with Jackson's q-integral over {q<sup>k}</sup>, so q-summation by parts makes the second-order q-difference operator symmetric on the discrete lattice (our own). Sending q → 1 collapses the geometric points onto \[0, 1\] and recovers classical Jacobi polynomials.

**Wikipedia:** [Little q-Jacobi polynomials](https://en.wikipedia.org/wiki/Little_q-Jacobi_polynomials). It says: “In mathematics, the little q-Jacobi polynomials pₙ(x; a, b; q) are a family of basic hypergeometric orthogonal polynomials in the basic Askey scheme, introduced by Hahn (1949).”

**Sources:**

- T. H. Koornwinder, Representations of the twisted SU(2) quantum group and some q-hypergeometric orthogonal polynomials, Indag. Math. (1989)

### Subtracting 1/λ² makes Weierstrass ℘ converge and satisfy its cubic ODE

**Remember:** Subtracting 1/λ² from 1/(z − λ)² makes ℘ converge on ℂ ∖ Λ and forces (℘′)² = 4℘³ − g₂℘ − g₃.

*Makes the theorem clean to state or prove.* Rank \#1389. MSC 33E05 (Elliptic functions and integrals), 30D30. arXiv math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let Λ be a lattice, the set of integer combinations of two complex numbers independent over ℝ. The Weierstrass function is ℘(z) = 1/z² + ∑(1/(z − λ)² − 1/λ²), summed over nonzero λ in Λ.

**Problem.** The Weierstrass function ℘ is even, has every λ in Λ as a period, and has a double pole at each lattice point. It satisfies (℘′)² = 4℘³ − g₂℘ − g₃, where g₂ = 60∑λ⁻⁴ and g₃ = 140∑λ⁻⁶ over nonzero λ in Λ.

**How the definition helps.** Subtracting 1/λ² makes each term of size about 1/\|λ\|³ for large λ, so the series converges absolutely and locally uniformly off Λ. Convergence makes evenness and the double poles visible term by term, and ℘′ = −2∑1/(z − λ)³ is periodic by reindexing (our own proof). So a lattice shift adds a constant to ℘, which is zero by evenness at the half-period. The Laurent expansion at 0 makes (℘′)² − 4℘³ + g₂℘ + g₃ entire, periodic and zero at 0, so Liouville’s theorem makes it zero.

**Wikipedia:** [Weierstrass elliptic function](https://en.wikipedia.org/wiki/Weierstrass_elliptic_function), [Elliptic function](https://en.wikipedia.org/wiki/Elliptic_function). It says: “It is constructed in such a way that it has a pole of order two at every lattice point. The term −1/λ² is there to make the series convergent.”

**Sources:** none listed.

### Reindexing Jacobi's theta series gives its quasi-periodicity at once

**Remember:** Summing exp(πin²τ + 2πinz) over all n ∈ ℤ turns z ↦ z + τ into shifting n ↦ n + 1.

*True by definition.* Rank \#1692. MSC 33E05 (Elliptic functions and integrals). arXiv math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For τ in the upper half-plane and complex z, the Jacobi theta function θ(z,τ) is the sum of exp(πin²τ + 2πinz) over all integers n.

**Problem.** The Jacobi theta function obeys θ(z + 1,τ) = θ(z,τ) and θ(z + τ,τ) = exp(−πiτ − 2πiz) θ(z,τ).

**How the definition helps.** Shifting z by τ turns the nth term into exp(−πiτ − 2πiz) times the (n + 1)th term. So the τ shift gives the factor exp(−πiτ − 2πiz) times the sum reindexed from n to n + 1 (our own). Reindexing is allowed because the sum converges absolutely (our own). The unit shift multiplies each term by exp(2πin) = 1 (our own).

**nLab:** [Jacobi theta function](https://ncatlab.org/nlab/show/Jacobi+theta+function). It says: “The fundamental example of theta functions is the Jacobi theta function given by”

**Paper or page:** [Kronecker theta function and a decomposition theorem for theta functions I](https://arxiv.org/abs/2012.01670v1). It says: “θ₃(z\|τ) = θ₃(z+π\|τ) = q¹ᐟ² e²ⁱᶻ θ₃(z+πτ\|τ)”

**Sources:** none listed.

### Forbidding movable branch points singles out the six Painlevé transcendents

**Remember:** Requiring all movable singularities of a nonlinear 2nd-order ODE to be poles isolates six Painlevé equations.

*Rules out counterexamples.* Rank \#1753. MSC 33E17 (Painlevé-type functions), 34M55, 37J65. arXiv math.CA, nlin.SI. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A differential equation in the complex plane has the Painlevé property if every movable singularity (whose location depends on initial conditions) is at most a pole, with no movable branch points or essential singularities.

**Problem.** Up to Möbius transformations, every second-order nonlinear ODE y″ = R(y′, y, z) with the Painlevé property reduces either to classical/elliptic equations or to one of the six irreducible Painlevé equations P<sub>I</sub> through P<sub>VI</sub>.

**How the definition helps.** Movable branch points destroy global single-valuedness of nonlinear special functions; ruling them out acts as a rigid integrability filter that classifies all canonical nonlinear special functions into six families (our own). The classification work lies in Painlevé and Gambier's local Frobenius/α-method analysis.

**Wikipedia:** [Painlevé transcendents](https://en.wikipedia.org/wiki/Painlev%C3%A9_transcendents). It says: “In mathematics, Painlevé transcendents are solutions to certain nonlinear second-order ordinary differential equations in the complex plane with the Painlevé property (the only movable singularities are poles), but which are not generally solvable in terms of elementary functions.”

**Sources:**

- E. L. Ince, Ordinary Differential Equations (1926)
- P. A. Clarkson, Painlevé equations—nonlinear special functions (2006)

### Weierstrass ℘ and ℘′ generate every elliptic function for the lattice

**Remember:** Splitting any elliptic function into even and odd parts expresses it rationally in ℘ and ℘′.

*Makes the theorem clean to state or prove.* Rank \#3150. MSC 33E05 (Elliptic functions and integrals), 30F10. arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Fix a lattice Λ, the set of all integer combinations of two complex numbers independent over the reals. Its Weierstrass function ℘ is the even Λ-periodic meromorphic function with double poles exactly at Λ and with ℘(z) − 1/z² → 0 as z → 0.

**Problem.** Every elliptic function for Λ, that is every Λ-periodic meromorphic function on ℂ, is a rational expression in ℘ and ℘′.

**How the definition helps.** The function ℘ takes each value only at the points ±z modulo Λ, and its derivative ℘′ is odd. Every elliptic function is an even one plus ℘′ times an even one, since the odd part divided by ℘′ is even (our own). Because ℘ identifies only z and −z, an even elliptic function is a meromorphic function of ℘ on the Riemann sphere. A meromorphic function on the sphere is rational.

**Wikipedia:** [Elliptic function](https://en.wikipedia.org/wiki/Elliptic_function). It says: “Every elliptic function with respect to a given period lattice Λ can be expressed as a rational function in terms of ℘ and ℘′.”

**Sources:** none listed.

### Jacobi's theta series solves the periodic heat equation term by term

**Remember:** Putting u(x, t) = θ(x, 4πit) weights mode exp(2πinx) by exp(−4π²n²t), solving u<sub>t</sub> = u<sub>xx</sub> at once.

*True by definition.* Rank \#6847. MSC 33E05 (Elliptic functions and integrals), 35K05. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Jacobi theta function θ(z,τ) is the sum of exp(πin²τ + 2πinz) over all integers n, for Im τ &gt; 0. For x on the circle of circumference one and t &gt; 0, put u(x,t) = θ(x, 4πit), so the Fourier mode exp(2πinx) carries the weight exp(−4π²n²t).

**Problem.** The function u solves the heat equation: its time derivative equals its second space derivative for t &gt; 0. As t decreases to zero, u tends to the point mass at 0, tested against smooth periodic functions.

**How the definition helps.** The weight exp(−4π²n²t) has time derivative −4π²n² times itself, which matches the second space derivative of exp(2πinx). Exponential decay in n justifies differentiating the series term by term for t &gt; 0. As t → 0 every weight tends to one, so Fourier inversion gives the point mass at 0.

**nLab:** [Jacobi theta function](https://ncatlab.org/nlab/show/Jacobi+theta+function). It says: “The fundamental example of theta functions is the Jacobi theta function given by”

**Wikipedia:** [Theta function](https://en.wikipedia.org/wiki/Theta_function). It says: “The Jacobi theta function is the fundamental solution of the one-dimensional heat equation with spatially periodic boundary conditions.”

**Sources:** none listed.

### Prolate spheroidal eigenfunctions commute with the finite Fourier transform

**Remember:** Separating the Laplacian in prolate spheroidal coordinates yields ODE eigenfunctions commuting with band-limiting.

*True by definition.* Rank \#6915. MSC 33E10 (Lamé, Mathieu, and spheroidal wave functions), 42A38, 94A12. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Prolate spheroidal wave functions (PSWFs) are the regular eigenfunctions of the Sturm–Liouville differential operator obtained by separating the Helmholtz/Laplace equation in prolate spheroidal coordinates.

**Problem.** PSWFs are simultaneously the eigenfunctions of the time- and band-limiting finite Fourier integral operator, giving the optimal orthogonal basis for maximally concentrating bandlimited signals in time.

**How the definition helps.** Because the prolate spheroidal differential operator commutes identically with the finite Fourier kernel ∫<sub>−1</sub><sup>1</sup> e<sup>(icxt)</sup> (·) dt and has simple eigenvalues, both operators share the exact same orthogonal eigenbasis (our own). Computing optimal signal concentration thus reduces from an ill-conditioned integral operator to a well-conditioned Sturm–Liouville ODE.

**Wikipedia:** [Prolate spheroidal wave function](https://en.wikipedia.org/wiki/Prolate_spheroidal_wave_function). It says: “In mathematics, prolate spheroidal wave functions (PSWFs) are eigenfunctions of the Laplacian in prolate spheroidal coordinates, adapted to boundary conditions on certain ellipsoids of revolution”

**Sources:**

- D. Slepian and H. O. Pollak, Prolate spheroidal wave functions, Fourier analysis and uncertainty I, Bell Syst. Tech. J. (1961)

### The arithmetic–geometric mean evaluates complete elliptic integrals

**Remember:** Iterating (a + b)/2 and √(ab) leaves I(a, b) = ∫ dt/√(a²cos²t + b²sin²t) invariant, giving K(k) = π/(2M(1, k′)).

*Makes the theorem clean to state or prove.* Rank \#8677. MSC 33E05 (Elliptic functions and integrals). arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The arithmetic–geometric mean of positive numbers a and b is the common limit of repeatedly replacing them by (a + b)/2 and √(ab).

**Problem.** For 0 ≤ k &lt; 1, let K(k) be the complete elliptic integral of 1/√(1 − k² sin²t) over 0 ≤ t ≤ π/2. Then K(k) = π/(2M), where M is the arithmetic–geometric mean of 1 and √(1 − k²).

**How the definition helps.** By Landen’s transformation, one such step does not change the integral of 1/√(a²cos²t + b²sin²t) over \[0,π/2\]. Starting from a = 1 and b = √(1 − k²), that integral is K(k), and it is the same at every step. Both means tend to M, and every integrand is bounded by 1/b for the initial b, so dominated convergence makes the limit (π/2)/M (our own limit argument).

**Wikipedia:** [Landen's transformation](https://en.wikipedia.org/wiki/Landen%27s_transformation). It says: “In the limit, the integrand becomes a constant, so that integration is trivial”

**Sources:** none listed.

### Imaginary-argument Whittaker forms isolate Coulomb wave phase shifts

**Remember:** Expressing radial 1/r wavefunctions via confluent functions at 2iρ isolates the logarithmic Coulomb phase shift.

*True by definition.* Rank \#10063. MSC 33E15 (Other wave functions), 33C15, 81Q05. arXiv math-ph, math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Coulomb wave functions F<sub>L</sub>(η, ρ) and G<sub>L</sub>(η, ρ) are the regular and irregular real solutions of the radial Coulomb wave equation d²w/dρ² + \[1 − 2η/ρ − L(L + 1)/ρ²\] w = 0, expressed via confluent hypergeometric or Whittaker functions of imaginary argument 2iρ.

**Problem.** As ρ → ∞, the normalized Coulomb waves behave asymptotically as sin(ρ − η ln(2ρ) − Lπ/2 + σ<sub>L</sub>) and cos(⋯), cleanly separating the long-range 1/r logarithmic phase distortion from short-range scattering phase shifts.

**How the definition helps.** Mapping the radial Schrödinger equation to Kummer's/Whittaker's confluent equation at z = −2iρ transfers known confluent connection formulas and asymptotics directly to F<sub>L</sub> and G<sub>L</sub> (our own). Defining F<sub>L</sub> by regularity at ρ = 0 fixes the Coulomb phase shift σ<sub>L</sub> = arg Γ(L + 1 + iη) uniquely.

**Wikipedia:** [Coulomb wave function](https://en.wikipedia.org/wiki/Coulomb_wave_function). It says: “In mathematics, a Coulomb wave function is a solution of the Coulomb wave equation, named after Charles-Augustin de Coulomb. They are used to describe the behavior of charged particles in a Coulomb potential and can be written in terms of confluent hypergeometric functions or Whittaker functions of imaginary argument.”

**Sources:**

- M. Abramowitz and I. A. Stegun, Handbook of Mathematical Functions (1964)

### Linear gamma steps in Fox–Wright ₚΨ<sub>q</sub> unify Mittag-Leffler and \_pF<sub>q</sub>

**Remember:** Replacing unit shifts in \_pF<sub>q</sub> by Γ(a<sub>i</sub> + A<sub>i</sub> n) unifies Mittag-Leffler, Wright, and hypergeometric series.

*True by definition.* Rank \#11650. MSC 33E20 (Other functions defined by series and integrals), 33E12, 33C60. arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Fox–Wright function ₚΨ<sub>q</sub>(\[(a<sub>i</sub>, A<sub>i</sub>)\]; \[(b<sub>j</sub>, B<sub>j</sub>)\]; z) is the power series ∑<sub>n=0</sub><sup>∞</sup> \[∏<sub>i=1</sub><sup>p</sup> Γ(a<sub>i</sub> + A<sub>i</sub> n) / ∏<sub>j=1</sub><sup>q</sup> Γ(b<sub>j</sub> + B<sub>j</sub> n)\] zⁿ / n! with real scaling steps A<sub>i</sub>, B<sub>j</sub>.

**Problem.** The Fox–Wright series specializes to generalized hypergeometric \_pF<sub>q</sub> when A<sub>i</sub> = B<sub>j</sub> = 1, to Mittag-Leffler E<sub>α,β</sub> when p = q = 1, and sits directly inside Fox's H-function with controlled fractional-calculus asymptotics.

**How the definition helps.** Allowing arbitrary step multipliers A<sub>i</sub>, B<sub>j</sub> inside the gamma factors keeps the series a single Mellin–Barnes residue sum while determining its convergence radius and exponential order directly from Δ = ∑ B<sub>j</sub> − ∑ A<sub>i</sub> (our own). Fractional derivatives simply shift the additive parameters a<sub>i</sub>, b<sub>j</sub>.

**Wikipedia:** [Fox–Wright function](https://en.wikipedia.org/wiki/Fox%E2%80%93Wright_function). It says: “In mathematics, the Fox–Wright function (also known as Fox–Wright Psi function, not to be confused with Wright Omega function) is a generalisation of the generalised hypergeometric function pFq(z)”

**Sources:**

- A. A. Kilbas, H. M. Srivastava, and J. J. Trujillo, Theory and Applications of Fractional Differential Equations (2006)

### Replacing k! by Γ(αk + β) makes Mittag-Leffler the fractional exponential

**Remember:** Defining E<sub>α,β</sub>(z) = ∑ zᵏ/Γ(αk + β) makes E\_α(λt<sup>α</sup>) the exact eigenfunction of the Caputo derivative D<sup>α</sup>.

*True by definition.* Rank \#12557. MSC 33E12 (Mittag-Leffler functions and generalizations), 26A33, 34A08. arXiv math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For Re α &gt; 0 and complex β, the Mittag-Leffler function is the entire Maclaurin series E<sub>α,β</sub>(z) = ∑<sub>k≥0</sub> zᵏ/Γ(αk + β), with E\_α = E<sub>α,1</sub>.

**Problem.** For 0 &lt; α ≤ 1, y(t) = E\_α(λt<sup>α</sup>) solves the fractional relaxation equation D<sup>α</sup> y = λy with y(0) = 1, and its Laplace transform is s<sup>(α−1)</sup>/(s<sup>α</sup> − λ).

**How the definition helps.** Because the Caputo fractional derivative sends t<sup>(αk)</sup>/Γ(αk + 1) to t<sup>(α(k−1))</sup>/Γ(α(k−1) + 1) and kills the constant term, differentiating E\_α(λt<sup>α</sup>) termwise shifts the index by one and multiplies by λ (our own). Termwise differentiation is justified because E<sub>α,β</sub> is entire of order 1/α.

**Wikipedia:** [Mittag-Leffler function](https://en.wikipedia.org/wiki/Mittag-Leffler_function). It says: “The one-parameter Mittag-Leffler function, introduced by Gösta Mittag-Leffler in 1903, can be defined by the Maclaurin series E\_α(z) = ∑<sub>k=0</sub><sup>∞</sup> zᵏ/Γ(αk + 1) ... This class of functions are important in the theory of the fractional calculus.”

**Sources:**

- R. Gorenflo, A. A. Kilbas, F. Mainardi, and S. V. Rogosin, Mittag-Leffler Functions, Related Topics and Applications (2014)

### Weierstrass's entire sigma product factors differences ℘(u) − ℘(v)

**Remember:** Encoding lattice zeros in the Weierstrass product σ(u) matches zeros and poles of ℘(u) − ℘(v) cleanly.

*Makes the theorem clean to state or prove.* Rank \#12739. MSC 33E05 (Elliptic functions and integrals). arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let Λ be a lattice, the set of integer combinations of two complex numbers independent over ℝ. The Weierstrass sigma function σ(u) is u times the product over nonzero λ in Λ of (1 − u/λ)exp(u/λ + u²/(2λ²)).

**Problem.** Let ℘ be the Weierstrass function of Λ, the even Λ-periodic meromorphic function with poles only at lattice points and ℘(u) − 1/u² → 0 at 0. For v outside Λ, ℘(u) − ℘(v) = −σ(u + v)σ(u − v)/(σ(u)²σ(v)²), as meromorphic functions of u.

**How the definition helps.** The sigma function is entire and odd, with simple zeros exactly at the lattice points. So the quotient −σ(u + v)σ(u − v)/(σ(u)²σ(v)²) has zeros at ±v and double poles at lattice points, counted with multiplicity like ℘(u) − ℘(v) (our own proof). The period formulas of σ make it elliptic, so its ratio to ℘(u) − ℘(v) is a pole-free elliptic function and hence constant. Both have leading term 1/u² at u = 0, so the constant is one.

**Wikipedia:** [Weierstrass elliptic function](https://en.wikipedia.org/wiki/Weierstrass_elliptic_function). It says: “℘(u)−℘(v)=−σ(u+v)σ(u−v)/(σ(u)²σ(v)²).”

**Sources:** none listed.

### Defining Jacobi sn, cn, dn as theta quotients avoids amplitude branches

**Remember:** Writing sn, cn, dn as ratios of entire theta functions makes them single-valued meromorphic on all of ℂ.

*True by definition.* Rank \#12755. MSC 33E05 (Elliptic functions and integrals). arXiv math.CA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Jacobi's elliptic functions sn(u), cn(u), and dn(u) are defined as scaled ratios θ₁/θ₄, θ₂/θ₄, and θ₃/θ₄ of entire Jacobi theta functions evaluated at πu/(2K) with nome q = exp(−πK′/K), normalized so sn′(0) = cn(0) = dn(0) = 1.

**Problem.** Jacobi’s elliptic functions sn, cn and dn are single-valued meromorphic functions of u on the whole complex plane.

**How the definition helps.** A quotient of two entire functions is single-valued and meromorphic, so the claim holds at once. The amplitude definition instead inverts an elliptic integral and must choose a branch (our own comparison). The real work is to show that the quotients agree with the amplitude functions on the real line.

**Wikipedia:** [Jacobi elliptic functions](https://en.wikipedia.org/wiki/Jacobi_elliptic_functions). It says: “Equivalently, Jacobi's elliptic functions can be defined in terms of the theta functions.”

**Sources:** none listed.

### A genus-2 Weierstrass product extends superfactorials via Barnes G

**Remember:** Giving G(1 + z) order-k zeros at −k via a genus-2 product makes G entire with G(z + 1) = Γ(z)G(z).

*True by definition.* Rank \#13132. MSC 33E20 (Other functions defined by series and integrals), 33B15. arXiv math.CA, math.NT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Barnes G-function is the entire function defined by the Weierstrass product G(1 + z) = (2π)<sup>(z/2)</sup> exp(−(z + z²(1 + γ))/2) ∏<sub>k≥1</sub> (1 + z/k)<sup>k</sup> exp(z²/(2k) − z).

**Problem.** Barnes G is an entire function of order two satisfying G(1) = 1 and G(z + 1) = Γ(z)G(z), so G(n + 2) = 0! 1! ⋯ n! interpolates the superfactorials.

**How the definition helps.** Placing a zero of multiplicity k at each negative integer −k ensures that the ratio G(z + 1)/G(z) has simple zeros at 0, −1, −2, … matching 1/Γ(z), and the genus-2 exponential factors force absolute convergence on all of ℂ (our own). Matching the quadratic exponential prefactor uses the Weierstrass product for 1/Γ.

**Wikipedia:** [Barnes G-function](https://en.wikipedia.org/wiki/Barnes_G-function). It says: “the Barnes G-function G(z) is a function that is an extension of superfactorials to the complex numbers. ... Formally, the Barnes G-function is defined in the following Weierstrass product form”

**Sources:**

- E. W. Barnes, The theory of the G-function, Quart. J. Pure Appl. Math. 31 (1900)

### Elliptic-coordinate separation reduces periodic waves to Mathieu's ODE

**Remember:** Separating Helmholtz in elliptic coordinates reduces periodic waves to Mathieu's y″ + (a − 2q cos 2x)y = 0.

*True by definition.* Rank \#13207. MSC 33E10 (Lamé, Mathieu, and spheroidal wave functions), 34B30. arXiv math.CA, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Mathieu functions are the π- or 2π-periodic (and Floquet quasi-periodic) solutions of Mathieu's differential equation y″ + (a − 2q cos 2x)y = 0, parametrized by characteristic values a = aₙ(q), bₙ(q).

**Problem.** The Helmholtz equation on an elliptical domain separates into angular and radial Mathieu equations, and the characteristic curves aₙ(q), bₙ(q) partition the (q, a)-plane into exact stability and instability bands.

**How the definition helps.** Passing to elliptic coordinates turns the elliptical boundary into a coordinate curve and reduces the Laplacian to the single periodic potential 2q cos 2x, whose symmetry splits solutions into even/odd Fourier series and Floquet bands (our own). Locating the band-edge eigenvalues aₙ(q), bₙ(q) uses Hill's determinant or Sturm–Liouville theory.

**Wikipedia:** [Mathieu function](https://en.wikipedia.org/wiki/Mathieu_function). It says: “Mathieu functions, sometimes called angular Mathieu functions, are solutions of Mathieu's differential equation d²y/dx² + (a − 2q cos(2x))y = 0, where a, q are real-valued parameters.”

**Sources:**

- N. W. McLachlan, Theory and Application of Mathieu Functions (1947)

### The elliptic gamma double product satisfies inversion by factor pairing

**Remember:** Defining Γ(z; p, q) = ∏ (1 − pᵐ⁺¹qⁿ⁺¹/z)/(1 − pᵐqⁿz) swaps numerator and denominator under z ↦ pq/z.

*True by definition.* Rank \#13474. MSC 33E05 (Elliptic functions and integrals), 33D65. arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For nonzero p, q with \|p\|, \|q\| &lt; 1, the elliptic gamma function Γ(z;p,q) is the product over m, n ≥ 0 of (1 − pᵐ⁺¹qⁿ⁺¹/z)/(1 − pᵐqⁿz). It is a meromorphic function of z ≠ 0.

**Problem.** The elliptic gamma function satisfies Γ(z;p,q)·Γ(pq/z;p,q) = 1, as meromorphic functions of z ≠ 0.

**How the definition helps.** Replacing z by pq/z turns each numerator into the matching denominator and back. So the product at pq/z is the reciprocal of the product at z, factor by factor (our own calculation). The work lies in proving that the double product converges away from its poles.

**Wikipedia:** [Elliptic gamma function](https://en.wikipedia.org/wiki/Elliptic_gamma_function). It says: “Γ(z;p,q) = 1/Γ(pq/z;p,q)”

**Sources:**

- [S. N. M. Ruijsenaars, First order analytic difference equations and integrable quantum systems (1997)](https://doi.org/10.1063/1.531809)

### A Wilf–Zeilberger pair proves hypergeometric sum identities by telescoping

**Remember:** Exhibiting a WZ pair with F(n + 1, k) − F(n, k) = G(n, k + 1) − G(n, k) turns sum proofs into one rational check.

*True by definition.* Rank \#2122. MSC 33F10 (Symbolic computation of special functions (Gosper and Zeilberger algorithms, etc.)), 05A19, 39A70. arXiv math.CO, cs.SC. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Two hypergeometric functions F(n, k) and G(n, k) form a Wilf–Zeilberger (WZ) pair if F(n + 1, k) − F(n, k) = G(n, k + 1) − G(n, k), with rational certificate R = G/F and G(n, k) → 0 as \|k\| → ∞.

**Problem.** Whenever (F, G) is a WZ pair, the sum S(n) = ∑<sub>k</sub> F(n, k) is independent of n, certifying ∑<sub>k</sub> F(n, k) = ∑<sub>k</sub> F(0, k) with a one-line rational verification.

**How the definition helps.** Summing F(n + 1, k) − F(n, k) = G(n, k + 1) − G(n, k) over all integers k telescopes the right-hand side to zero, proving S(n + 1) = S(n) immediately; dividing the WZ equation by F makes verification pure rational algebra (our own). Discovering the certificate R is automated by Gosper's and Zeilberger's algorithms.

**Wikipedia:** [Wilf–Zeilberger pair](https://en.wikipedia.org/wiki/Wilf%E2%80%93Zeilberger_pair). It says: “a Wilf–Zeilberger pair, or WZ pair, is a pair of functions that can be used to certify certain combinatorial identities. ... Gosper's algorithm provides a method to find a function's WZ counterpart”

**Sources:**

- H. S. Wilf and D. Zeilberger, Rational functions certify combinatorial identities, J. AMS 3 (1990)

### Polynomial-coefficient ODEs make holonomic special functions closed

**Remember:** Defining holonomic functions by finite-rank D-ideals makes sums, products, and creative telescoping closed.

*Makes the theorem clean to state or prove.* Rank \#2620. MSC 33F10 (Symbolic computation of special functions (Gosper and Zeilberger algorithms, etc.)), 32C38. arXiv math.CA, cs.SC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A smooth function is holonomic (or D-finite in one variable) if it satisfies a system of linear homogeneous differential equations with polynomial coefficients whose solution D-module has minimal dimension.

**Problem.** Holonomic functions are closed under addition, multiplication, algebraic substitution, and definite integration/summation, enabling algorithmic creative telescoping for special-function identities.

**How the definition helps.** Because the derivatives of a D-finite function span a finite-dimensional vector space over the field of rational functions, the derivatives of a sum or product lie in the finite-dimensional direct sum or tensor product, forcing a new polynomial-coefficient ODE by linear dependence (our own). Proving closure under definite integration uses Bernstein's theorem on holonomic D-modules.

**Wikipedia:** [Holonomic function](https://en.wikipedia.org/wiki/Holonomic_function). It says: “a holonomic function is a smooth function of several variables that is a solution of a system of linear homogeneous differential equations with polynomial coefficients and satisfies a suitable dimension condition in terms of D-modules theory. ... Holonomic functions can also be described as differentiably finite functions, also known as D-finite functions.”

**Sources:**

- D. Zeilberger, A holonomic systems approach to special functions identities, J. Comput. Appl. Math. 32 (1990)

### Gosper–Petkovšek normal form decides all hypergeometric recurrence solutions

**Remember:** Factoring term ratios into z·(a/b)·(c(n+1)/c(n)) lets Petkovšek's algorithm find every hypergeometric solution.

*True by definition.* Rank \#5577. MSC 33F10 (Symbolic computation of special functions (Gosper and Zeilberger algorithms, etc.)), 39A06, 68W30. arXiv cs.SC, math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Petkovšek's algorithm (Hyper) writes any candidate hypergeometric term's ratio r(n) = t(n + 1)/t(n) in canonical form z · \[a(n)/b(n)\] · \[c(n + 1)/c(n)\] with gcd(a(n), b(n + k)) = 1 for all k ≥ 0, then tests the finitely many monic factors a, b of the recurrence's trailing and leading coefficients (our own).

**Problem.** Given any homogeneous linear recurrence with polynomial coefficients, Petkovšek's algorithm computes a complete basis of hypergeometric solutions or proves that no closed-form hypergeometric solution exists.

**How the definition helps.** The shift-coprime condition forces a(n) and b(n) to divide the trailing and leading polynomial coefficients of the recurrence, leaving only finitely many pairs (a, b) and characteristic roots z, each reducing the unknown polynomial c(n) to a bounded-degree linear system (our own).

**Wikipedia:** [Petkovšek's algorithm](https://en.wikipedia.org/wiki/Petkov%C5%A1ek%27s_algorithm). It says: “Petkovšek's algorithm (also Hyper) is a computer algebra algorithm that computes a basis of hypergeometric terms solution of its input linear recurrence equation with polynomial coefficients.”

**Sources:**

- M. Petkovšek, H. S. Wilf, and D. Zeilberger, A = B (1996)

### Iterated skew Ore algebras unify differential, shift, and q-difference elimination

**Remember:** Packaging ∂, S, and q-shifts into one skew polynomial ring A\[∂; σ, δ\] unifies holonomic closure and telescoping.

*Makes the theorem clean to state or prove.* Rank \#6983. MSC 33F10 (Symbolic computation of special functions (Gosper and Zeilberger algorithms, etc.)), 16S36, 68W30. arXiv cs.SC, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An Ore algebra is an iterated skew polynomial ring A\[∂₁; σ₁, δ₁\]⋯\[∂<sub>r</sub>; σ<sub>r</sub>, δ<sub>r</sub>\] where each operator satisfies the commutation rule ∂ a = σ(a) ∂ + δ(a) for an endomorphism σ and σ-derivation δ (our own).

**Problem.** Differential operators (σ = id, δ = d/dx), shift operators (σ(n) = n + 1, δ = 0), and q-dilation operators (σ(x) = qx, δ = 0) all obey the same noncommutative Gröbner-basis and elimination algorithms.

**How the definition helps.** Abstracting the single twisted commutation law ∂ a = σ(a) ∂ + δ(a) puts ordinary differential equations, recurrence relations, and q-difference equations into one uniform algebraic framework (our own). Creative telescoping, closure under sums and products, and factoring then run by one generic engine.

**Wikipedia:** [Ore algebra](https://en.wikipedia.org/wiki/Ore_algebra). It says: “In computer algebra, an Ore algebra is a special kind of iterated Ore extension that can be used to represent linear functional operators, including linear differential and/or recurrence operators.”

**Sources:**

- F. Chyzak and B. Salvy, Non-commutative elimination in Ore algebras proves multivariate identities, J. Symb. Comput. (1998)

### Rational successive ratios let Gosper's algorithm decide hypergeometric sums

**Remember:** Restricting summands to hypergeometric terms reduces indefinite summation ∑ a(k) to one polynomial equation.

*Makes the theorem clean to state or prove.* Rank \#7917. MSC 33F10 (Symbolic computation of special functions (Gosper and Zeilberger algorithms, etc.)), 05A19, 39A70. arXiv math.CO, cs.SC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A sequence a(n) is a hypergeometric term if a(n + 1)/a(n) is a rational function of n; Gosper's algorithm factors this ratio as \[p(n + 1)/p(n)\]·\[q(n)/r(n + 1)\] with gcd(q(n), r(n + j)) = 1 for all j ≥ 1.

**Problem.** A hypergeometric term a(n) has a hypergeometric antidifference S(n) with S(n + 1) − S(n) = a(n) if and only if a single linear polynomial equation p(n) = q(n)f(n + 1) − r(n)f(n) has a polynomial solution f(n).

**How the definition helps.** Factoring out integer-shifted common factors guarantees the denominator of the rational certificate S(n)/a(n) must divide p(n), forcing the unknown numerator f(n) to be a polynomial of bounded degree (our own). Bounding deg f turns the decision problem into finite linear algebra.

**Wikipedia:** [Gosper's algorithm](https://en.wikipedia.org/wiki/Gosper%27s_algorithm). It says: “Gosper's algorithm, due to Bill Gosper, is a procedure for finding sums of hypergeometric terms that are themselves hypergeometric terms. That is: suppose one has a(1) + ... + a(n) = S(n) − S(0), where S(n) is a hypergeometric term (i.e., S(n + 1)/S(n) is a rational function of n)”

**Sources:**

- M. Petkovšek, H. S. Wilf, and D. Zeilberger, A = B (1996)

### Shifting Stirling's base point turns Γ(z) into Lanczos's rapid rational series

**Remember:** Shifting Stirling's base to (z + g + ½)<sup>(z+½)</sup> lets Chebyshev expansion compute Γ(z) rapidly in \~10 terms.

*True by definition.* Rank \#9497. MSC 33F05 (Numerical approximation and evaluation of special functions), 33B15, 65D20. arXiv math.NA, math.CA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Lanczos approximation writes Γ(z + 1) = √(2π) (z + g + ½)<sup>(z+½)</sup> e<sup>(−(z+g+½))</sup> A<sub>g</sub>(z), where the correction series A<sub>g</sub>(z) = c₀ + ∑<sub>k=1</sub><sup>N</sup> c<sub>k</sub> / (z + k) is obtained by projecting a shifted exponential onto Chebyshev polynomials (our own).

**Problem.** For Re(z) &gt; 0, truncating A<sub>g</sub>(z) to roughly 10 precomputed rational terms evaluates Γ(z) uniformly to full double-precision accuracy with explicit error bounds.

**How the definition helps.** Unlike Stirling's divergent asymptotic series, shifting the saddle point by g + ½ makes the residual integrand analytic and rapidly decaying on \[0, 1\], so its Chebyshev expansion converges geometrically and transforms directly into partial fractions c<sub>k</sub> / (z + k) (our own).

**Wikipedia:** [Lanczos approximation](https://en.wikipedia.org/wiki/Lanczos_approximation). It says: “In mathematics, the Lanczos approximation is a method for computing the gamma function numerically, published by Cornelius Lanczos in 1964. It is a practical alternative to the more popular Stirling's approximation for calculating the gamma function with fixed precision.”

**Sources:**

- C. Lanczos, A precision approximation of the gamma function, J. SIAM Numer. Anal. (1964)

### Contiguous hypergeometric relations build Gauss's continued fraction

**Remember:** Iterating contiguous relations fᵢ₋₁ − fᵢ = kᵢ z fᵢ₊₁ expands ₂F₁ ratios as continued fractions on ℂ ∖ \[1, ∞).

*True by definition.* Rank \#12923. MSC 33F05 (Numerical approximation and evaluation of special functions), 30B70. arXiv math.CA, math.NA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Gauss's continued fraction expands the ratio ₂F₁(a, b + 1; c + 1; z)/₂F₁(a, b; c; z) (and its ₁F₁, ₀F₁ confluences) by repeatedly applying linear contiguous relations fᵢ₋₁ − fᵢ = kᵢ z fᵢ₊₁.

**Problem.** While the ₂F₁ power series converges only for \|z\| &lt; 1, Gauss's continued fraction converges to the analytic continuation of the ratio throughout the cut plane ℂ ∖ \[1, ∞).

**How the definition helps.** Dividing each three-term contiguous relation by fᵢ rewrites fᵢ/fᵢ₋₁ = 1/(1 + kᵢ z (fᵢ₊₁/fᵢ)), generating the continued fraction algebraically in one step (our own). Proving uniform convergence on compact subsets of ℂ ∖ \[1, ∞) away from poles is Van Vleck's theorem.

**Wikipedia:** [Gauss's continued fraction](https://en.wikipedia.org/wiki/Gauss%27s_continued_fraction). It says: “Gauss's continued fraction is a particular class of continued fractions derived from hypergeometric functions. ... Outside the circle, the continued fraction represents the analytic continuation of the function to the complex plane with the positive real axis, from +1 to the point at infinity removed.”

**Sources:**

- H. S. Wall, Analytic Theory of Continued Fractions (1948)

### Root-system weights generalize Jacobi polynomials to Heckman–Opdam

**Remember:** Orthogonalizing Weyl-invariant exponentials on a root-system weight lifts Jack and Jacobi to all root systems.

*True by definition.* Rank \#9011. MSC 33C67 (Hypergeometric functions associated with root systems), 33C52, 22E30. arXiv math.RT, math.CA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a root system R with Weyl-invariant multiplicities k\_α ≥ 0, Heckman–Opdam polynomials P\_λ(x; k) are the unique Weyl-invariant trigonometric polynomials with leading monomial e<sup>λ</sup> that are orthogonal with respect to the root-system weight ∏<sub>α∈R</sub> \|e<sup>(α/2)</sup> − e<sup>(−α/2)</sup>\|<sup>(2k\_α)</sup> (our own).

**Problem.** Heckman–Opdam polynomials unify classical Jacobi polynomials (rank 1), Jack polynomials (type A), and spherical functions on compact symmetric spaces as joint eigenfunctions of commuting differential operators.

**How the definition helps.** Building Weyl-group invariance and the root-product weight directly into the inner product makes the Calogero–Moser–Sutherland Laplacian symmetric and triangular on dominant weights, forcing simultaneous diagonalization (our own). The analytical depth lies in constructing the full commutative ring of higher shift and differential operators.

**Wikipedia:** [Heckman–Opdam polynomials](https://en.wikipedia.org/wiki/Heckman%E2%80%93Opdam_polynomials). It says: “In mathematics, Heckman–Opdam polynomials, rarely called Jacobi polynomials, are orthogonal polynomials in several variables associated to root systems. ... They generalize Jack polynomials when the root system is of type A.”

**Sources:**

- G. Heckman and H. Schlichtkrull, Harmonic Analysis and Special Functions on Symmetric Spaces (1994)

### Zonal polynomial series extend hypergeometric functions to matrix arguments

**Remember:** Expanding matrix \_pF<sub>q</sub> over partitions in zonal polynomials C\_κ(X) makes invariant matrix integrals termwise.

*True by definition.* Rank \#10381. MSC 33C70 (Other hypergeometric functions and integrals in several variables), 62H10, 60B20. arXiv math.CA, math.ST. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** For a symmetric m × m matrix X, the hypergeometric function of a matrix argument ₚF<sub>q</sub>(a₁, …, a<sub>p</sub>; b₁, …, b<sub>q</sub>; X) sums \[(a₁)\_κ ⋯ (a<sub>p</sub>)\_κ / ((b₁)\_κ ⋯ (b<sub>q</sub>)\_κ)\] C\_κ(X) / k! over all partitions κ of k ≥ 0, where C\_κ(X) are orthogonally invariant zonal polynomials (our own).

**Problem.** Matrix-argument hypergeometric functions depend only on the eigenvalues of X, stay invariant under orthogonal conjugation, and evaluate multivariate Wishart and extreme-eigenvalue integrals in closed series.

**How the definition helps.** Because zonal polynomials C\_κ(X) are symmetric polynomials in the eigenvalues of X that average cleanly under O(m) integration—∫ C\_κ(X H Y Hᵀ) dH = C\_κ(X) C\_κ(Y) / C\_κ(I)—every invariant matrix integral splits term by term (our own). The hard work lies in establishing the splitting property of zonal polynomials.

**Wikipedia:** [Hypergeometric function of a matrix argument](https://en.wikipedia.org/wiki/Hypergeometric_function_of_a_matrix_argument). It says: “In mathematics, the hypergeometric function of a matrix argument is a generalization of the classical hypergeometric series. It is a function defined by an infinite summation which can be used to evaluate certain multivariate integrals.”

**Sources:**

- R. J. Muirhead, Aspects of Multivariate Statistical Theory (1982)

### Adding root reflections makes Dunkl operators commute like ∂/∂xᵢ

**Remember:** Adding Coxeter divided-difference reflections to ∂/∂xᵢ yields commuting Dunkl operators generalizing derivatives.

*True by definition.* Rank \#11845. MSC 33C52 (Orthogonal polynomials and functions associated with root systems), 33C80. arXiv math.CA, math.RT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a Coxeter group G with positive roots R⁺ and G-invariant multiplicities k<sub>v</sub>, the Dunkl operator is Tᵢ f(x) = ∂f/∂xᵢ + ∑<sub>v∈R⁺</sub> k<sub>v</sub> vᵢ \[f(x) − f(xσ<sub>v</sub>)\]/⟨x, v⟩.

**Problem.** Despite the nonlocal reflection terms, Dunkl operators commute pairwise, TᵢTⱼ = TⱼTᵢ, and yield a Coxeter-invariant Laplacian and intertwining map to ordinary partial derivatives.

**How the definition helps.** G-invariance of the multiplicity function k<sub>v</sub> makes the cross-terms between distinct reflections cancel on every rank-2 root subsystem, leaving \[Tᵢ, Tⱼ\] = 0 just like partial derivatives (our own). Checking the rank-2 cancellation and constructing the Dunkl intertwiner carry the algebraic work.

**Wikipedia:** [Dunkl operator](https://en.wikipedia.org/wiki/Dunkl_operator). It says: “the Dunkl operator is defined by: Tᵢ f(x) = ∂f/∂xᵢ(x) + ∑<sub>v∈R⁺</sub> k<sub>v</sub> \[f(x) − f(xσ<sub>v</sub>)\]/⟨x, v⟩ vᵢ ... One of Dunkl's major results was that Dunkl operators 'commute,' that is, they satisfy Tᵢ(Tⱼf(x)) = Tⱼ(Tᵢf(x)) just as partial derivatives do.”

**Sources:**

- C. F. Dunkl, Differential-difference operators associated to reflection groups, Trans. AMS 311 (1989)

### One parameter α unifies Schur and zonal polynomials as Jack polynomials

**Remember:** Deforming Laplace–Beltrami by α defines Jack polynomials unifying Schur (α = 1) and zonal (α = 2).

*True by definition.* Rank \#12108. MSC 33C52 (Orthogonal polynomials and functions associated with root systems), 05E05. arXiv math.CO, math.CA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For α &gt; 0 and each partition λ, the Jack polynomial J\_λ<sup>(α)</sup>(x) is the unique symmetric polynomial triangular in the monomial basis and orthogonal for the α-deformed Hall inner product (equivalently an eigenfunction of the Sekiguchi–Debiard operator).

**Problem.** Jack polynomials specialize to Schur polynomials at α = 1, zonal polynomials at α = 2, and elementary/monomial symmetric functions at α → 0, ∞, while unifying Selberg-type constant-term integrals.

**How the definition helps.** Encoding the single coupling parameter α into the self-adjoint Laplace–Beltrami operator produces one unified orthogonal eigenbasis whose eigenvalues separate partitions and continuously deform classical symmetric functions (our own). Proving integrality and combinatorial formulas for the coefficients uses Stanley's and Knop–Sahi's theorems.

**Wikipedia:** [Jack function](https://en.wikipedia.org/wiki/Jack_function). It says: “The Jack polynomial is a homogeneous, symmetric polynomial which generalizes the Schur and zonal polynomials, and is in turn generalized by the Heckman–Opdam polynomials and Macdonald polynomials.”

**Sources:**

- R. P. Stanley, Some combinatorial properties of Jack symmetric functions, Adv. Math. 77 (1989)

### Disjoint support intervals separate all zeros of Angelesco polynomials

**Remember:** Supporting μ₁, …, μᵣ on disjoint intervals lets sign-change counts force nⱼ simple zeros in each interval.

*Rules out counterexamples.* Rank \#13524. MSC 33C47 (Other special orthogonal polynomials and functions). arXiv math.CA. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Take positive measures μ₁,…,μᵣ with all moments finite and infinite supports in disjoint closed real intervals. Their Angelesco polynomial P is monic of degree n₁ + ⋯ + nᵣ and, for each j, orthogonal in μⱼ to every polynomial of degree below nⱼ.

**Problem.** The polynomial has exactly nⱼ simple zeros inside interval j for each j.

**How the definition helps.** Separate intervals let us count sign changes for each measure without counting any root twice (our own). In interval j, let Q be the product of the linear factors at the interior sign changes of P. Then PQ has constant sign there and nonzero integral, so orthogonality forces Q to have degree at least nⱼ. With two identical uniform measures on \[−1,1\] and index (1,1), x² − 1/3 meets both conditions but has two roots there (our own).

**Paper or page:** [Zeros of Multiple Orthogonal Polynomials: Location and Interlacing](https://arxiv.org/abs/2503.15122). It says: “Then Pₙ has exactly nⱼ zeros on each Γ̊ⱼ, and each zero is simple.”

**Sources:**

- [Rostyslav Kozhan and Marcus Vaktnäs, Zeros of Multiple Orthogonal Polynomials: Location and Interlacing](https://arxiv.org/abs/2503.15122)

### Commuting Macdonald difference operators force Macdonald orthogonality

**Remember:** Defining P\_λ as the eigenpolynomial of the self-adjoint q-shift operator D₁ forces orthogonality across λ.

*True by definition.* Rank \#2452. MSC 33D52 (Basic orthogonal polynomials and functions associated with root systems (Macdonald polynomials, etc.)). arXiv math.CA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The first Macdonald operator D₁ sums q-shifts xᵢ ↦ qxᵢ weighted by ∏<sub>j≠i</sub> (txᵢ − xⱼ)/(xᵢ − xⱼ). For generic q, t and each partition λ, the Macdonald polynomial P\_λ is the unique symmetric eigenpolynomial of D₁ with leading monomial m\_λ and eigenvalue E\_λ = ∑ᵢ q<sup>(λᵢ)</sup>t<sup>(N−i)</sup>.

**Problem.** For generic q and t, distinct partitions λ and μ have different eigenvalues E\_λ and E\_μ. Then P\_λ and P\_μ are orthogonal for the Macdonald inner product, a certain inner product on symmetric polynomials that depends on q and t.

**How the definition helps.** Eigenvectors of a self-adjoint operator with different eigenvalues are orthogonal, because (E\_λ − E\_μ)⟨P\_λ,P\_μ⟩ = 0. The first Macdonald operator is self-adjoint for the Macdonald inner product, and that fact is the real work. Distinct partitions give distinct E\_λ for generic q and t, because the coefficient of each power t<sup>(N−i)</sup> records the part λᵢ (our own argument).

**Wikipedia:** [Macdonald polynomials](https://en.wikipedia.org/wiki/Macdonald_polynomials). It says: “for an algebra of commuting self-adjoint operators with 1-dimensional eigenspaces”

**Sources:** none listed.

### Affine Weyl denominators unify infinite q-products as Macdonald identities

**Remember:** Writing the Weyl denominator law for affine root systems unifies Jacobi's triple product and Dyson's eta powers.

*True by definition.* Rank \#2933. MSC 33D67 (Basic hypergeometric functions associated with root systems), 17B67, 33D15. arXiv math.RT, math.CO. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Macdonald's identities equate the infinite product over positive roots of an affine root system to an alternating sum over its affine Weyl group, generalizing Weyl's finite denominator formula.

**Problem.** Specializing Macdonald's identity to the lowest affine root systems yields Jacobi's triple product, Watson's quintuple product, Winquist's identity, and Dyson's formulas for powers of Dedekind's η-function.

**How the definition helps.** Viewing q-series exponents as affine root-lattice shifts turns mysterious sparse power-series cancellations into the sign-alternating orbit of the affine Weyl group acting on the Weyl vector ρ (our own). Kac and Moody showed the identity is the character of the trivial representation of an affine Kac–Moody algebra.

**Wikipedia:** [Macdonald identities](https://en.wikipedia.org/wiki/Macdonald_identities). It says: “In mathematics, the Macdonald identities are some infinite product identities associated to affine root systems, introduced by Ian Macdonald (1972). ... Kac (1974) and Moody (1975) pointed out that the Macdonald identities are the analogs of the Weyl denominator formula for affine Kac–Moody algebras”

**Sources:**

- I. G. Macdonald, Affine root systems and Dedekind's η-function, Invent. Math. (1972)

### Harmonic weak Maass completions give Ramanujan's mock theta functions modularity

**Remember:** Defining a mock modular form as the holomorphic part of a harmonic weak Maass form explains mock theta modularity.

*Makes the theorem clean to state or prove.* Rank \#3995. MSC 33D90 (Applications of basic hypergeometric functions), 11F37, 33D15. arXiv math.NT, math.HO. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A mock modular form is the holomorphic part of a harmonic weak Maass form on the upper half-plane, and a mock theta function is a weight-½ mock modular form whose shadow is a unary theta series.

**Problem.** Adding an explicit non-holomorphic Eichler period integral to Ramanujan's q-hypergeometric mock theta functions restores exact modular transformation laws under SL₂(ℤ) subgroups, explaining their theta-like asymptotics at roots of unity.

**How the definition helps.** Ramanujan's original q-series lack modularity on their own; viewing them inside the larger space of harmonic weak Maass forms identifies the exact missing non-holomorphic shadow whose differential operator vanishes (our own). Zwegers's Appell–Lerch sum construction then delivers the completions explicitly.

**Wikipedia:** [Mock modular form](https://en.wikipedia.org/wiki/Mock_modular_form). It says: “In mathematics, a mock modular form is the holomorphic part of a harmonic weak Maass form, and a mock theta function is essentially a mock modular form of weight 1/2. ... Sander Zwegers discovered that adding certain non-holomorphic functions to them turns them into harmonic weak Maass forms.”

**Sources:**

- S. Zwegers, Mock Theta Functions, PhD thesis, Utrecht University (2002)
- K. Bringmann, A. Folsom, K. Ono, and L. Rolen, Harmonic Maass Forms and Mock Modular Forms (2017)

### Double affine Hecke algebras prove Macdonald's constant-term conjecture

**Remember:** Combining affine Weyl reflections and q-shifts in Cherednik's DAHA proves Macdonald's constant-term conjecture.

*Makes the theorem clean to state or prove.* Rank \#5301. MSC 33D80 (Connections of basic hypergeometric functions with quantum groups, Chevalley groups, p-adic groups, Hecke algebras, and related topics), 33D52. arXiv math.QA, math.RT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A double affine Hecke algebra (DAHA, or Cherednik algebra) is a quadratic Hecke quotient of the group algebra of the double affine braid group, combining affine Weyl generators with dual lattice translations.

**Problem.** Representing a DAHA by q-difference-reflection operators yields nonsymmetric Macdonald polynomials and proves Macdonald's constant-term, norm, and evaluation conjectures for all reduced root systems.

**How the definition helps.** Inside the DAHA, the Dunkl–Cherednik operators commute and satisfy an explicit SL₂(ℤ) duality symmetry that interchanges variables and spectral parameters, reducing the constant-term and duality identities to algebraic shift relations (our own). Constructing the faithful polynomial representation and shift operators is Cherednik's breakthrough.

**Wikipedia:** [Double affine Hecke algebra](https://en.wikipedia.org/wiki/Double_affine_Hecke_algebra). It says: “a double affine Hecke algebra, or Cherednik algebra, is an algebra containing the Hecke algebra of an affine Weyl group, given as the quotient of the group ring of a double affine braid group. They were introduced by Cherednik, who used them to prove Macdonald's constant term conjecture for Macdonald polynomials.”

**Sources:**

- I. Cherednik, Double Affine Hecke Algebras (2005)

### BCₙ root-system symmetries define five-parameter Koornwinder polynomials

**Remember:** Attaching five parameters to the root orbits of (C∨ₙ, Cₙ) unifies all classical root-system Macdonald families.

*True by definition.* Rank \#6425. MSC 33D67 (Basic hypergeometric functions associated with root systems), 33D52. arXiv math.QA, math.RT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Macdonald–Koornwinder polynomial P\_λ in n variables for partition λ is the unique Laurent polynomial invariant under permutations and inversions x<sub>i</sub> ↦ x<sub>i</sub><sup>(−1)</sup>, with leading monomial x<sup>λ</sup>, orthogonal under the five-parameter (C∨ₙ, Cₙ) affine root-system weight.

**Problem.** Koornwinder polynomials satisfy Macdonald's norm, evaluation, and duality conjectures, are simultaneously diagonalized by van Diejen's commuting q-difference operators, and contain Macdonald polynomials for every classical root system as limits.

**How the definition helps.** Working with the non-reduced affine root system (C∨ₙ, Cₙ) provides five independent root-orbit parameters (a, b, c, d, t), giving enough freedom to recover types A, B, C, D and rank-1 Askey–Wilson by specialization (our own). The deep work lies in verifying commutativity of van Diejen's difference operators via affine Hecke algebras.

**Wikipedia:** [Koornwinder polynomials](https://en.wikipedia.org/wiki/Koornwinder_polynomials). It says: “They are the Macdonald polynomials attached to the non-reduced affine root system of type (C∨n, Cn), and in particular satisfy analogues of Macdonald's conjectures. In addition Jan Felipe van Diejen showed that the Macdonald polynomials associated to any classical root system can be expressed as limits or special cases of Macdonald-Koornwinder polynomials”

**Sources:**

- T. H. Koornwinder, Askey–Wilson polynomials for root systems of type BC, Contemp. Math. (1992)
- I. G. Macdonald, Affine Hecke Algebras and Orthogonal Polynomials (2003)

### Four-parameter ₄φ₃ Askey–Wilson polynomials crown the q-Askey scheme

**Remember:** Defining Askey–Wilson pₙ(cos θ) via balanced ₄φ₃ makes all four parameters symmetric atop the q-Askey scheme.

*True by definition.* Rank \#7340. MSC 33D45 (Basic orthogonal polynomials and functions (Askey-Wilson polynomials, etc.)), 33D15. arXiv math.CA, math.QA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** With x = cos θ, the Askey–Wilson polynomials are pₙ(x; a, b, c, d \| q) = a⁻ⁿ (ab, ac, ad; q)<sub>n</sub> ₄φ₃(q⁻ⁿ, abcdqⁿ⁻¹, ae<sup>(iθ)</sup>, ae<sup>(−iθ)</sup>; ab, ac, ad; q, q).

**Problem.** Askey–Wilson polynomials are symmetric in (a, b, c, d), orthogonal on \[−1, 1\] for an explicit q-product weight, and contain the entire one-variable q-Askey and classical Askey schemes as limits.

**How the definition helps.** Sears's balanced ₄φ₃ transformation balances the prefactor a⁻ⁿ(ab, ac, ad; q)<sub>n</sub> so every permutation of a, b, c, d preserves pₙ, while the four parameters correspond to the four root orbits of the rank-1 affine root system (C₁<sup>∨</sup>, C₁) (our own). Evaluating their orthogonality norm requires the Askey–Wilson integral.

**Wikipedia:** [Askey–Wilson polynomials](https://en.wikipedia.org/wiki/Askey%E2%80%93Wilson_polynomials). It says: “the Askey–Wilson polynomials (or q-Wilson polynomials) are a family of orthogonal polynomials introduced by Richard Askey and James A. Wilson as q-analogs of the Wilson polynomials. They include many of the other orthogonal polynomials in 1 variable as special or limiting cases, described in the Askey scheme.”

**Sources:**

- R. Askey and J. Wilson, Some basic hypergeometric orthogonal polynomials that generalize Jacobi polynomials, Mem. AMS 319 (1985)

### Extracting the constant term of a q-Laurent product yields the q-Dyson identity

**Remember:** Extracting the constant term of ∏(x<sub>i</sub>/x<sub>j</sub>; q)<sub>a<sub>i</sub></sub>(q x<sub>j</sub>/x<sub>i</sub>; q)<sub>a<sub>j</sub></sub> yields one closed q-multinomial ratio.

*True by definition.* Rank \#8250. MSC 33D70 (Other basic hypergeometric functions and integrals in several variables), 05A30. arXiv math.CO, math.CA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Andrews's q-Dyson constant-term functional extracts the coefficient of x₁⁰ ⋯ xₙ⁰ in the multivariable Laurent polynomial ∏<sub>1≤i&lt;j≤n</sub> (x<sub>i</sub>/x<sub>j</sub>; q)<sub>a<sub>i</sub></sub> (q x<sub>j</sub>/x<sub>i</sub>; q)<sub>a<sub>j</sub></sub> (our own).

**Problem.** By the Zeilberger–Bressoud theorem (q-Dyson conjecture), this constant term equals the closed q-multinomial coefficient (q; q)<sub>a₁+…+aₙ</sub> / ∏<sub>i=1</sub><sup>n</sup> (q; q)<sub>a<sub>i</sub></sub>, generalizing Dyson's integral at q → 1.

**How the definition helps.** Formulating the multivariable q-integral directly as a Laurent constant term exposes its combinatorial tournament expansion and polynomial vanishing at coincidences x<sub>i</sub> = q<sup>r</sup> x<sub>j</sub> (our own). Zeilberger and Bressoud turned those cancellations into an explicit sign-reversing involution on tournaments.

**Wikipedia:** [Dyson conjecture](https://en.wikipedia.org/wiki/Dyson_conjecture). It says: “In mathematics, the Dyson conjecture (Freeman Dyson 1962) is a conjecture about the constant term of certain Laurent polynomials, proved independently in 1962 by Wilson and Gunson. Andrews generalized it to the q-Dyson conjecture, proved by Zeilberger and Bressoud and sometimes called the Zeilberger–Bressoud theorem.”

**Sources:**

- D. Zeilberger and D. M. Bressoud, A proof of Andrews' q-Dyson conjecture, Discrete Math. (1985)

### Elliptic term ratios lift hypergeometric series to two-base modular identities

**Remember:** Requiring term ratios cₙ/c<sub>n−1</sub> to be elliptic in n with bases (q, p) lifts \_rφ<sub>s</sub> to modular identities.

*Makes the theorem clean to state or prove.* Rank \#8323. MSC 33D65 (Bibasic functions and multiple bases), 33E05. arXiv math.CA, math.QA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** An elliptic hypergeometric series is a series ∑ cₙ whose successive term ratio cₙ/c<sub>n−1</sub> is an elliptic (doubly periodic meromorphic) function of the summation index n, built from theta functions with base q and elliptic nome p.

**Problem.** Elliptic hypergeometric series form the top tier above rational (\_pF<sub>q</sub>) and trigonometric (\_rφ<sub>s</sub>) series, admitting Frenkel–Turaev's ₁₀V₉ summation and Spiridonov's elliptic beta integral with modular symmetry.

**How the definition helps.** Just as \_pF<sub>q</sub> fixes rational ratios in n and \_rφ<sub>s</sub> fixes rational ratios in qⁿ, demanding an elliptic ratio in n forces exact balancing conditions on theta factors so the summand lives on a complex torus (our own). That double periodicity turns classical q-identities into elliptic 6-j and star-triangle relations.

**Wikipedia:** [Elliptic hypergeometric series](https://en.wikipedia.org/wiki/Elliptic_hypergeometric_series). It says: “In mathematics, an elliptic hypergeometric series is a series ∑cₙ such that the ratio cₙ/c<sub>n−1</sub> is an elliptic function of n, analogous to generalized hypergeometric series where the ratio is a rational function of n, and basic hypergeometric series where the ratio is a periodic function of the complex number n.”

**Sources:**

- I. B. Frenkel and V. G. Turaev, Elliptic solutions of the Yang–Baxter equation and modular hypergeometric functions (1997)
- G. Gasper and M. Rahman, Basic Hypergeometric Series (2004)

### Hall–Littlewood polynomials interpolate Schur and monomial functions

**Remember:** Weighting symmetrization by ∏(xᵢ − txⱼ)/(xᵢ − xⱼ) defines Hall–Littlewood P\_λ(x; t) linking Schur and Hall.

*True by definition.* Rank \#12420. MSC 33D52 (Basic orthogonal polynomials and functions associated with root systems (Macdonald polynomials, etc.)), 05E05. arXiv math.CO, math.RT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The Hall–Littlewood polynomial P\_λ(x; t) is the symmetric function obtained by symmetrizing x<sup>λ</sup> ∏<sub>i&lt;j</sub> (xᵢ − txⱼ)/(xᵢ − xⱼ) over Sₙ, normalized by the t-factorial of partition multiplicities.

**Problem.** P\_λ(x; t) equals the Schur function s\_λ at t = 0 and the monomial symmetric function m\_λ at t = 1, and its multiplication constants encode the Hall algebra of finite abelian p-groups.

**How the definition helps.** Setting t = 0 reduces the symmetrizer to Weyl's character formula for s\_λ while t = 1 cancels the weight to give m\_λ, and the denominator factors record automorphism counts of finite p-modules (our own). Connecting the transition matrices to Kostka–Foulkes polynomials requires Green's and Macdonald's theory.

**Wikipedia:** [Hall–Littlewood polynomials](https://en.wikipedia.org/wiki/Hall%E2%80%93Littlewood_polynomials). It says: “the Hall–Littlewood polynomials are symmetric functions depending on a parameter t and a partition λ. They are Schur functions when t is 0 and monomial symmetric functions when t is 1 and are special cases of Macdonald polynomials.”

**Sources:**

- I. G. Macdonald, Symmetric Functions and Hall Polynomials (1995)

### Decoupling t = 1 factors multivariable Koornwinder polynomials into 1D Askey–Wilson

**Remember:** Setting pairwise coupling t = 1 turns n-variable Koornwinder polynomials into products of 1D Askey–Wilson.

*True by definition. Confidence: medium.* Rank \#12681. MSC 33D50 (Orthogonal polynomials and functions in several variables expressible in terms of basic hypergeometric functions in one variable), 33D45, 33D52. arXiv math.CA, math.QA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The n-variable Koornwinder polynomial P\_λ(x; q, t; a, b, c, d) has pairwise interaction parameter t multiplying the root factors (x<sub>i</sub><sup>±1</sup> x<sub>j</sub><sup>±1</sup>; q)<sub>∞</sub> / (t x<sub>i</sub><sup>±1</sup> x<sub>j</sub><sup>±1</sup>; q)<sub>∞</sub>; setting t = 1 decouples all pairwise factors (our own).

**Problem.** At t = 1, the n-variable Koornwinder weight factors into the product of n identical 1-variable Askey–Wilson weights, so P\_λ reduces directly to the symmetrized product of 1-variable ₄φ₃ Askey–Wilson polynomials.

**How the definition helps.** Because the numerator and denominator of the pairwise interaction ratio cancel identically at t = 1, the n-torus inner product becomes a tensor product of n 1-variable Askey–Wilson inner products (our own). Multivariable orthogonality and squared norms then follow termwise from the 1-variable Askey–Wilson theory.

**Wikipedia:** [Koornwinder polynomials](https://en.wikipedia.org/wiki/Koornwinder_polynomials). It says: “Macdonald-Koornwinder polynomials (also called Koornwinder polynomials) are a family of orthogonal polynomials in several variables, introduced by Koornwinder and I. G. Macdonald, that generalize the Askey–Wilson polynomials.”

**Sources:**

- T. H. Koornwinder, Askey–Wilson polynomials for root systems of type BC, Contemp. Math. (1992)

### The Airy Fredholm determinant ties the Tracy–Widom law to Painlevé II

**Remember:** Defining F₂(s) as the Airy-kernel Fredholm determinant expresses random-matrix edge statistics via Painlevé II.

*True by definition.* Rank \#4056. MSC 33E17 (Painlevé-type functions), 60B20, 34M55. arXiv math.PR, math-ph. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Tracy–Widom distribution F₂(s) is defined as the Fredholm determinant det(I − K<sub>Airy</sub>)<sub>L²(s, ∞)</sub> of the Airy integral kernel, which governs the rescaled largest eigenvalue of a random Hermitian matrix.

**Problem.** The distribution F₂(s) equals exp(−∫<sub>s</sub><sup>∞</sup> (x − s) q(x)² dx), where q(x) is the unique Hastings–McLeod solution of the Painlevé II equation q″ = xq + 2q³ asymptotic to Ai(x) as x → +∞.

**How the definition helps.** Because the Airy kernel is integrable (of Christoffel–Darboux form (Ai(x)Ai′(y) − Ai′(x)Ai(y))/(x − y)), differentiating log det(I − K<sub>Airy</sub>) with respect to the endpoint s yields a closed system whose resolvent diagonal satisfies Painlevé II (our own). That link turns asymptotic edge probabilities into one nonlinear ODE.

**Wikipedia:** [Tracy–Widom distribution](https://en.wikipedia.org/wiki/Tracy%E2%80%93Widom_distribution). It says: “The Tracy–Widom distribution is a probability distribution from random matrix theory introduced by Craig Tracy and Harold Widom (1993, 1994). It is the distribution of the normalized largest eigenvalue of a random Hermitian matrix. The distribution is defined as a Fredholm determinant.”

**Sources:**

- C. A. Tracy and H. Widom, Level-spacing distributions and the Airy kernel, Comm. Math. Phys. (1994)

### Function-field exponentiation defines Goss's characteristic-p zeta function

**Remember:** Defining a<sup>(−s)</sup> on ℂ<sub>∞</sub><sup>×</sup> × ℤ<sub>p</sub> sums monic polynomials in 𝔽<sub>q</sub>\[T\] into an analytic characteristic-p zeta function.

*Makes the theorem clean to state or prove.* Rank \#10990. MSC 33E50 (Special functions in characteristic p (gamma functions, etc.)), 11M38, 11G09. arXiv math.NT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Goss zeta function ζ<sub>A</sub>(s) for A = 𝔽<sub>q</sub>\[T\] sums a<sup>(−s)</sup> over all monic polynomials a ∈ A\_+, where s = (x, y) ∈ S<sub>∞</sub> = ℂ<sub>∞</sub><sup>×</sup> × ℤ<sub>p</sub> exponentiates a via x<sup>(−deg a)</sup> ⟨a⟩<sup>(−y)</sup> (our own).

**Problem.** ζ<sub>A</sub>(s) extends Carlitz's positive-integer zeta values to a continuous, entire-in-x function on S<sub>∞</sub> whose zeros for A = 𝔽<sub>q</sub>\[T\] all lie on the analogue of the real line (Sheats's theorem).

**How the definition helps.** In characteristic p, ordinary complex powers a<sup>(−s)</sup> do not exist; replacing ℂ by the hybrid exponent group S<sub>∞</sub> = ℂ<sub>∞</sub><sup>×</sup> × ℤ<sub>p</sub> separates the degree factor from the 1-unit ⟨a⟩, making binomial expansion in ℤ<sub>p</sub> converge p-adically (our own). That ambient domain makes analytic continuation and Riemann-hypothesis analogues statable.

**Wikipedia:** [Goss zeta function](https://en.wikipedia.org/wiki/Goss_zeta_function). It says: “In mathematics, the Goss zeta function, named after David Goss, is an analogue of the Riemann zeta function for function fields. Sheats proved that it satisfies an analogue of the Riemann hypothesis.”

**Sources:**

- D. Goss, Basic Structures of Function Field Arithmetic (1996)

### Four regular singular points define the canonical Heun equation

**Remember:** Placing four regular singular points at 0, 1, a, ∞ makes Heun's ODE subsume Lamé, Mathieu, and spheroidal waves.

*Makes the theorem clean to state or prove.* Rank \#13265. MSC 33E30 (Other functions coming from differential, difference and integral equations), 34M35. arXiv math.CA, math-ph. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Heun's equation is the canonical second-order Fuchsian ODE with four regular singular points at 0, 1, a, ∞ and one accessory parameter q; its holomorphic solution normalized to 1 at 0 is the local Heun function Hℓ.

**Problem.** Every second-order Fuchsian ODE with four regular singular points maps to Heun's equation via Möbius transformations, and its confluent limits recover Lamé, Mathieu, spheroidal, and Coulomb wave functions.

**How the definition helps.** Sending three of the four regular singular points to 0, 1, ∞ fixes the fourth at their cross ratio a and leaves exactly one free accessory parameter q beyond the local exponents, unifying all four-singularity special functions (our own). Determining connection coefficients across singularities remains open in general because of q.

**Wikipedia:** [Heun function](https://en.wikipedia.org/wiki/Heun_function). It says: “the local Heun function Hℓ(a, q; α, β, γ, δ; z) is the solution of Heun's differential equation that is holomorphic and 1 at the singular point z = 0. The local Heun function is called a Heun function, denoted Hf, if it is also regular at z = 1”

**Sources:**

- A. Ronveaux (ed.), Heun's Differential Equations (1995)

### Schrödinger form of Lamé's equation reveals finite-gap elliptic spectra

**Remember:** Writing Lamé's ODE as −ψ″ + g(g + 1)k²sn²(x)ψ = Eψ exposes exactly g finite spectral gaps for integer g.

*True by definition.* Rank \#13395. MSC 33E10 (Lamé, Mathieu, and spheroidal wave functions), 37K20. arXiv math.CA, math-ph. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A Lamé function is a solution of Lamé's elliptic-potential equation −ψ″(x) + g(g + 1)k² sn²(x, k)ψ(x) = Eψ(x) (equivalently with Weierstrass ℘), arising from separating Laplace's equation in ellipsoidal coordinates.

**Problem.** Whenever g is a nonnegative integer, the periodic Schrödinger operator has only finitely many (g + 1) energy bands, and its spectral curve is a hyperelliptic curve of genus g.

**How the definition helps.** Recognizing the elliptic potential g(g + 1)k² sn²(x) as a g-gap algebraic potential lets Hermite–Krichever Baker–Akhiezer functions solve the ODE explicitly on a genus-g hyperelliptic curve (our own). Proving that the monodromy trace has no further band gaps uses Floquet theory and algebraic geometry.

**Wikipedia:** [Lamé function](https://en.wikipedia.org/wiki/Lam%C3%A9_function). It says: “a Lamé function, or ellipsoidal harmonic function, is a solution of Lamé's equation ... When g is a nonnegative integer, there are only finitely many energy bands, intervals of the real E-line for which the solutions stay bounded. Then the equation is described as finite-gap.”

**Sources:**

- F. M. Arscott, Periodic Differential Equations (1964)

### An 𝔽<sub>q</sub>-linear entire series defines the characteristic-p Carlitz exponential

**Remember:** Defining e<sub>C</sub>(z) = ∑ z<sup>(qᵏ)</sup>/Dₖ makes it 𝔽<sub>q</sub>-linear and satisfies e<sub>C</sub>(Tz) = T e<sub>C</sub>(z) + e<sub>C</sub>(z)<sup>q</sup> in characteristic p.

*True by definition.* Rank \#13488. MSC 33E50 (Special functions in characteristic p (gamma functions, etc.)), 11G09. arXiv math.NT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Over the completed algebraic closure ℂ<sub>∞</sub> of 𝔽<sub>q</sub>((T⁻¹)), the Carlitz exponential is the 𝔽<sub>q</sub>-linear entire series e<sub>C</sub>(z) = ∑<sub>k≥0</sub> z<sup>(qᵏ)</sup>/Dₖ, where D₀ = 1 and Dₖ = (T<sup>(qᵏ)</sup> − T)Dₖ₋₁<sup>q</sup>.

**Problem.** The Carlitz exponential is additive, entire, and satisfies e<sub>C</sub>(Tz) = T e<sub>C</sub>(z) + e<sub>C</sub>(z)<sup>q</sup>, whose torsion points generate explicit abelian extensions of 𝔽<sub>q</sub>(T) analogous to roots of unity.

**How the definition helps.** Because only q-power exponents appear, the Frobenius binomial theorem makes e<sub>C</sub>(x + y) = e<sub>C</sub>(x) + e<sub>C</sub>(y) automatic, and the recursion Dₖ = (T<sup>(qᵏ)</sup> − T)Dₖ₋₁<sup>q</sup> forces T e<sub>C</sub>(z) + e<sub>C</sub>(z)<sup>q</sup> to match e<sub>C</sub>(Tz) term by term (our own). Computing its period lattice π̃ 𝔽<sub>q</sub>\[T\] and Galois action builds explicit class field theory for 𝔽<sub>q</sub>(T).

**Wikipedia:** [Carlitz exponential](https://en.wikipedia.org/wiki/Carlitz_exponential). It says: “the Carlitz exponential (named after Leonard Carlitz) is a characteristic p analogue to the usual exponential function studied in real and complex analysis. It is used in the definition of the Carlitz module – an example of a Drinfeld module.”

**Sources:**

- D. Goss, Basic Structures of Function Field Arithmetic (1996)
