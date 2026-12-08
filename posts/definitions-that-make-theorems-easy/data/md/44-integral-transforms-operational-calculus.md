### Laplace transforms turn oscillations into algebra

**Remember:** The one-sided Laplace transform of x is X(s) = ∫ exp(−st)x(t) dt over t ≥ 0 wherever the integral converges.

*True by definition.* MSC 44A10 (Laplace transform), 34A25. arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The one-sided Laplace transform of x is X(s) = ∫ exp(−st)x(t) dt over t ≥ 0, where this integral converges.

**Problem.** Suppose x″ + kx = 0 with real constant k. For all sufficiently large real s, its transform satisfies (s² + k)X(s) = sx(0) + x′(0).

**How the definition helps.** Integration by parts turns a derivative into multiplication by s minus the initial value: x′ becomes sX(s) − x(0). Using this rule twice turns x″ into s²X − sx(0) − x′(0), so the equation becomes (s² + k)X = sx(0) + x′(0) (our own). Solutions of the equation and their derivatives grow at most exponentially, so the boundary terms at infinity vanish for large real s.

**Wikipedia:** [Laplace transform](https://en.wikipedia.org/wiki/Laplace_transform). It says: “which incorporates the initial conditions x(0) and x′(0), and can be solved for the unknown function X(s).”

**Sources:** none listed.

### Point masses evaluate Laplace kernels

**Remember:** The unit impulse at a ≥ 0 gives mass 1 to Borel sets containing a and 0 otherwise; the Laplace transform of a finite measure μ on \[0, ∞) is ∫ exp(−st) dμ(t) for Re s ≥ 0.

*True by definition.* MSC 44A10 (Laplace transform). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The unit impulse at a ≥ 0 is the point mass at a. It gives mass one to every Borel set containing a and zero to the others. The Laplace transform of a finite measure μ on \[0,∞) is ∫ exp(−st) dμ(t) for Re s ≥ 0.

**Problem.** For a ≥ 0, the Laplace transform of the unit impulse at time a is exp(−sa).

**How the definition helps.** Integrating exp(−st) against the point mass evaluates it at t = a (our own). This measure replaces a limit of narrow pulses of unit area, whose integrals tend to evaluation at a for every bounded continuous kernel (our own).

**Paper or page:** [Laplace Transform of Shifted Dirac Delta Function](https://proofwiki.org/wiki/Laplace_Transform_of_Shifted_Dirac_Delta_Function). It says: “ℒ(δ(t − a)) = e⁻ᵃˢ”

**Sources:** none listed.

### Hyperplane integrals give Fourier slices

**Remember:** The Radon transform of integrable f on ℝⁿ in unit direction θ is the pushforward density of f(x) dx under x ↦ x·θ, equaling the integral over x·θ = s for almost every s.

*True by definition.* MSC 44A12 (Radon transform). arXiv math.CA, math.AP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a unit vector θ, the Radon transform of an integrable f on ℝⁿ in direction θ is a function on the line. It is the density of the mass f(x) dx pushed onto the line by x ↦ x·θ. For almost every s this density equals the integral of f over the hyperplane x·θ = s.

**Problem.** For integrable f and a unit vector θ, the one-variable Fourier transform of the Radon transform in direction θ at r equals f̂(rθ).

**How the definition helps.** Pushing mass forward preserves the integral of every function of x·θ, including the Fourier exponential, which gives the slice formula (our own). Both transforms must use the same exponential convention, and Fubini's theorem identifies the density with the hyperplane integrals (our own).

**nLab:** [Radon transform](https://ncatlab.org/nlab/show/Radon+transform). It says: “It corresponds to pull-push through the incidence correspondence of points and hyperplanes.”

**Wikipedia:** [Projection-slice theorem](https://en.wikipedia.org/wiki/Projection-slice_theorem). It says: “Take that same function, but do a two-dimensional Fourier transform first, and then slice the function through its origin, parallel to the projection line.”

**Sources:** none listed.

### Formal Z transforms solve recurrences

**Remember:** For a sequence x zero at negative indices, the formal Z-transform is X(w) = ∑ x\[n\]wⁿ over n ≥ 0, where w stands for 1/z and no convergence is needed.

*True by definition.* MSC 44A55 (Discrete operational calculus). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a sequence x vanishing at negative indices, the formal Z-transform is the power series X(w) = ∑ x\[n\]wⁿ over n ≥ 0. Here w stands for 1/z, and no convergence is needed.

**Problem.** Let g vanish at negative indices, with formal Z-transform G, and let a₁,…,aₘ be constants, with j running from 1 to m in each sum. The recurrence x\[n\] − ∑ⱼ aⱼx\[n−j\] = g\[n\] for n ≥ 0 has one solution vanishing at negative indices, with formal Z-transform G(w)/(1−∑ⱼaⱼwʲ).

**How the definition helps.** A delay by j steps multiplies the series by wʲ, so the recurrence becomes (1 − ∑ aⱼwʲ)X(w) = G(w), one multiplication by a polynomial (our own). That polynomial has constant term one, so it has a unique formal reciprocal, built one coefficient at a time (our own). Analytic convergence needs separate growth estimates (our own).

**Wikipedia:** [Z-transform](https://en.wikipedia.org/wiki/Z-transform). It says: “the formal power series X(z)”

**Sources:** none listed.

### Bounded support ensures moment uniqueness

**Remember:** Moments of a measure on ℝ are its integrals of 1, t, t², …; the Hausdorff moment problem asks for a finite positive measure on a fixed closed bounded interval with prescribed moments.

*Rules out counterexamples.* MSC 44A60 (Moment problems). arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The moments of a measure on ℝ are its integrals of 1, t, t², and so on. The Hausdorff moment problem asks for a finite positive measure on a fixed closed bounded interval with a given sequence of moments.

**Problem.** A solvable Hausdorff moment problem has exactly one solution. The same conclusion need not hold on the nonnegative half-line.

**How the definition helps.** The moments fix the integral of every polynomial, and on a closed bounded interval polynomials approximate every continuous function uniformly, by the Weierstrass approximation theorem. So two solutions agree on all continuous functions, and these integrals determine a finite measure (our own). On the half-line this fails: a lognormal distribution shares its moments with other distributions.

**Wikipedia:** [Moment problem](https://en.wikipedia.org/wiki/Moment_problem). It says: “The uniqueness of μ in the Hausdorff moment problem follows from the Weierstrass approximation theorem”

**Sources:** none listed.

### Convergence regions distinguish Laplace signals

**Remember:** The two-sided Laplace transform of measurable f on ℝ pairs F(s) = ∫ exp(−st)f(t) dt over ℝ with its region of absolute convergence, where ∫ \|exp(−st)f(t)\| dt &lt; ∞.

*Rules out counterexamples.* MSC 44A10 (Laplace transform). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The two-sided Laplace transform of a measurable f on ℝ is the formula F(s) = ∫ exp(−st)f(t) dt together with its region of absolute convergence. This region consists of the complex s with ∫ \|exp(−st)f(t)\| dt finite, and it says which vertical lines carry valid data (our own).

**Problem.** If the two-sided Laplace transforms of f and g converge absolutely on one vertical line and agree there, then f = g almost everywhere. The formula 1/s alone admits two different inputs.

**How the definition helps.** On a vertical line Re s = c inside the region, F is the Fourier transform of exp(−ct)f(t), so Fourier uniqueness determines f almost everywhere (our own). The positive-time unit step and minus the negative-time unit step both give 1/s, on the opposite half-planes Re s &gt; 0 and Re s &lt; 0 (our own).

**Wikipedia:** [Laplace transform](https://en.wikipedia.org/wiki/Laplace_transform). It says: “In the two-sided case, it is sometimes called the strip of absolute convergence.”

**Sources:** none listed.

### Fourier inversion recovers Laplace inputs

**Remember:** The Laplace transform of f on \[0, ∞) is F(s) = ∫ exp(−st)f(t) dt over t ≥ 0, and the damped function at real c is exp(−ct)f(t) extended by zero to t &lt; 0.

*True by definition.* MSC 44A10 (Laplace transform). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Laplace transform of a function f on the positive half-line is F(s) = ∫ exp(−st)f(t) dt over t ≥ 0. The damped function at a real c is exp(−ct)f(t), extended by zero to negative t.

**Problem.** Suppose the damped function at c and its Fourier transform are integrable. Then Fourier inversion of ξ ↦ F(c + iξ), followed by multiplication by exp(ct), recovers f at its continuity points.

**How the definition helps.** On the vertical line s = c + iξ, the Laplace transform is the Fourier transform in ξ of the damped function, with kernel exp(−iξt). Fourier inversion of the line data recovers exp(−ct)f(t) at continuity points, and multiplying by exp(ct) gives f (our own). The only work is the Fourier inversion theorem under the stated integrability (our own).

**nLab:** [Laplace transform](https://ncatlab.org/nlab/show/Laplace+transform). It says: “For imaginary numbers a, this is the Fourier transform.”

**Sources:** none listed.

### Gamma averages invert Laplace transforms

**Remember:** For t &gt; 0 and n ≥ 1, the gamma average Aₙ(t) of f integrates f against the probability density proportional to uⁿexp(−nu/t) on u ≥ 0.

*True by definition.* MSC 44A10 (Laplace transform). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Fix t &gt; 0 and n ≥ 1. The gamma average Aₙ(t) of f is its integral against the probability density proportional to uⁿexp(−nu/t) on u ≥ 0.

**Problem.** For bounded continuous f on u ≥ 0, Aₙ(t) tends to f(t) as n grows. This average equals (−1)ⁿ(n/t)ⁿ⁺¹/n! times the nth derivative at n/t of the Laplace transform F of f.

**How the definition helps.** The density has mean (n+1)t/n → t and variance (n+1)t²/n² → 0, so Chebyshev's inequality makes its mass outside any neighbourhood of t small (our own). Continuity of f controls the error near t, and boundedness controls the rest. Differentiating under the integral gives the derivative formula.

**Paper or page:** [Multidimensional vector-valued Laplace transform and applications](https://arxiv.org/abs/2506.18909v1). It says: “Then the following Post-Widder inversion formula holds”

**Sources:**

- [Multidimensional vector-valued Laplace transform and applications](https://arxiv.org/abs/2506.18909v1)

### Zero extension absorbs initial values

**Remember:** The zero extension of f on \[0, ∞) equals f for t ≥ 0 and 0 for t &lt; 0, and the distributional derivative of g pairs with a test function φ to give −∫ gφ′.

*True by definition.* MSC 44A10 (Laplace transform), 44A45. arXiv math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The zero extension of a function f on \[0,∞) equals f for t ≥ 0 and zero for t &lt; 0. The distributional derivative of a function g pairs with a test function φ to give −∫gφ′.

**Problem.** Assume f is continuously differentiable on \[0,∞) and \|f(t)\| + \|f′(t)\| ≤ M exp(ωt). For Re s &gt; ω, the Laplace transform of the distributional derivative of the zero extension equals s times the Laplace transform of f.

**How the definition helps.** Pairing with exp(−st) moves the derivative onto the exponential, which gives the factor s (our own). Equivalently, the distributional derivative is f′ on t &gt; 0 plus a point mass of weight f(0) at zero (our own). The point mass adds f(0) to the usual transform sF − f(0) of f′ (our own). Justifying the pairing with the exponential, which lacks compact support, needs cutoffs and the growth bound (our own).

**Paper or page:** [Laplace Transform of Derivative](https://proofwiki.org/wiki/Laplace_Transform_of_Derivative). It says: “ℒ(f′(t)) = sℒ(f(t)) − f(0)”

**Sources:** none listed.

### Backprojection transposes Radon integration

**Remember:** The Radon transform Rf(θ, t) integrates f over the hyperplane x·θ = t for unit θ, while backprojection Bg(x) uniformly averages g(θ, x·θ) over all unit directions θ.

*True by definition. Confidence: medium.* MSC 44A12 (Radon transform). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Radon transform Rf(θ,t) integrates f over the hyperplane x·θ = t, for unit normals θ. The backprojection Bg(x) averages g(θ, x·θ) over directions θ with uniform probability, so it collects g over exactly the hyperplanes through x (our own).

**Problem.** Let f and g be real, smooth and compactly supported. Then the integral of (Rf)g over offsets and uniformly distributed directions equals the integral of f·Bg over space.

**How the definition helps.** Both integrals sum f(x)g(θ,t) over the same pairs of a point and a hyperplane through it, in opposite orders (our own). For each θ, volume splits into the offset x·θ and volume on the perpendicular hyperplane, so Fubini's theorem gives equality (our own).

**nLab:** [Radon transform](https://ncatlab.org/nlab/show/Radon+transform). It says: “It corresponds to pull-push through the incidence correspondence of points and hyperplanes.”

**Sources:** none listed.

### Compact support restores limited-angle Radon uniqueness

**Remember:** Limited-angle Radon data of a planar function keep only its line integrals whose unit normals lie in a fixed nonempty open arc shorter than a semicircle.

*Rules out counterexamples. Confidence: medium.* MSC 44A12 (Radon transform). arXiv math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Limited-angle Radon data keep only the line integrals of a planar function whose unit normals lie in a fixed nonempty open arc shorter than a semicircle.

**Problem.** Limited-angle Radon data determine every smooth compactly supported function on the plane uniquely.

**How the definition helps.** A smooth function that vanishes outside a bounded set has a real analytic Fourier transform (our own). The Fourier slice theorem turns the measured line integrals into values of the Fourier transform on an open double wedge (our own). An analytic function is fixed by its values on an open set. Without compact support the result fails: a nonzero function whose Fourier transform is a smooth bump outside the double wedge has zero measured line integrals (our own).

**nLab:** [Radon transform](https://ncatlab.org/nlab/show/Radon+transform). It says: “The Radon transform converts between functions on ℝⁿ which are integrable on all hyperplanes and functions on the space of all hyperplanes of ℝⁿ.”

**Wikipedia:** [Projection-slice theorem](https://en.wikipedia.org/wiki/Projection-slice_theorem). It says: “F₁P₁ = S₁F₂.”

**Sources:** none listed.

### Evenness makes Funk data injective

**Remember:** The Funk transform integrates a function on the unit sphere in ℝ³ over each great circle; a sphere function is even if values agree at opposite points and odd if negatives.

*Rules out counterexamples.* MSC 44A12 (Radon transform). arXiv math.FA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Funk transform integrates a function on the unit sphere in ℝ³ over each great circle. A function on the sphere is even if its values agree at opposite points, and odd if they are negatives.

**Problem.** The Funk transform is injective on even continuous functions. On all continuous functions its null space consists of the odd functions.

**How the definition helps.** Each great circle contains the opposite of each of its points, so odd functions cancel on it and lie in the null space (our own). An even function is a sum of spherical harmonics of even degree, the sphere's analogues of Fourier modes. In even degree n the Funk transform multiplies by a constant times the Legendre value Pₙ(0), which is never zero (our own). So the null space contains no nonzero even function, and it consists of the odd functions.

**Wikipedia:** [Funk transform](https://en.wikipedia.org/wiki/Funk_transform). It says: “The Funk transform annihilates all odd functions, and so it is natural to confine attention to the case when ƒ is even.”

**Sources:** none listed.

### Frequency correction inverts Radon backprojection

**Remember:** The Radon transform integrates a function over each hyperplane in ℝⁿ, while its dual backprojection evaluates at x by averaging hyperplane data over all hyperplanes through x.

*Makes the theorem clean to state or prove.* MSC 44A12 (Radon transform), 45Q05. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Radon transform integrates a function over each hyperplane in ℝⁿ. Backprojection, its dual, sends hyperplane data to the function whose value at x is the average of the data over all hyperplanes through x.

**Problem.** Let f be smooth and rapidly decreasing on ℝⁿ, with n ≥ 2. Backprojecting its Radon transform multiplies the Fourier transform of f by C/\|ξ\|ⁿ⁻¹ at each frequency ξ ≠ 0, for a positive constant C.

**How the definition helps.** Backprojection after the Radon transform commutes with translations and rotations, so it is convolution with a radial kernel (our own). The kernel is a constant times 1/\|x\| (our own). The Fourier transform of 1/\|x\| on ℝⁿ is a constant times 1/\|ξ\|ⁿ⁻¹, which gives the multiplier (our own). Dividing by this multiplier recovers f by Fourier inversion.

**Wikipedia:** [Radon transform](https://en.wikipedia.org/wiki/Radon_transform). It says: “Explicit and computationally efficient inversion formulas for the Radon transform and its dual are available.”

**Sources:**

- [Sigurdur Helgason, The Radon Transform, second edition (1999)](https://doi.org/10.1007/978-1-4757-1463-0)

### Radon offset moments are polynomials

**Remember:** The Radon transform Rf(θ, t) integrates f over the hyperplane x·θ = t for unit normal θ and signed offset t, so t equals x·θ on that slice.

*True by definition.* MSC 44A12 (Radon transform). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Radon transform Rf(θ,t) integrates f over the hyperplane x · θ = t, where θ is a unit normal and t is a signed offset. So on that slice the offset t equals the dot product x · θ.

**Problem.** Let f be smooth and rapidly decreasing on ℝⁿ, and let k ≥ 0 be an integer. Then the integral of tᵏRf(θ,t) over t is a homogeneous polynomial of degree k in θ, so the zeroth moment is constant.

**How the definition helps.** On each slice tᵏ equals (x·θ)ᵏ, so integrating tᵏRf(θ,t) over t gives the integral of (x·θ)ᵏf(x) over ℝⁿ (our own). This integral is a homogeneous polynomial of degree k in θ. For n ≥ 2, the function θ₁² exp(−t²) is unchanged under (θ,t) ↦ (−θ,−t) but has a nonconstant zeroth moment, so it is not Radon data (our own).

**Wikipedia:** [Radon transform](https://en.wikipedia.org/wiki/Radon_transform). It says: “There are also conditions on the moments of the Radon transform.”

**Sources:** none listed.

### Radon projections preserve convolution

**Remember:** For a finite Borel measure μ on ℝⁿ and unit vector θ, the projected measure Pθμ on ℝ pushes μ forward via x ↦ x·θ, so (Pθμ)(E) = μ({x : x·θ ∈ E}) for Borel E.

*True by definition. Confidence: medium.* MSC 44A12 (Radon transform). arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let μ be a finite Borel measure on ℝⁿ and θ a unit vector. The projected measure Pθμ on ℝ is the image of μ under the linear map x ↦ x·θ. So (Pθμ)(E) = μ({x : x·θ ∈ E}) for every Borel set E, and these are the Radon data in direction θ.

**Problem.** For two finite Borel measures and each unit vector θ, projecting their convolution gives the convolution of their projections.

**How the definition helps.** Convolution is the image of the product measure under addition, and x ↦ x · θ sends x + y to x · θ + y · θ (our own). So both sides are the image of the product measure under (x,y) ↦ x · θ + y · θ (our own). For measures with densities, Fubini’s theorem matches this with the usual hyperplane-integral definition almost everywhere (our own).

**nLab:** [Radon transform](https://ncatlab.org/nlab/show/Radon+transform). It says: “It corresponds to pull-push through the incidence correspondence of points and hyperplanes.”

**Sources:** none listed.

### Hermite phases add transform orders

**Remember:** The fractional Fourier transform of real order α multiplies each nth normalized Hermite coefficient in L²(ℝ) by exp(−iπαn/2) for n ≥ 0.

*True by definition.* MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)). arXiv math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The fractional Fourier transform of real order α acts on L²(ℝ) through the normalized Hermite basis, indexed by n ≥ 0. It multiplies the coefficient of the nth Hermite function by exp(−iπαn/2).

**Problem.** Each fractional Fourier transform is unitary, and composing the orders α and β gives the order α + β. Order one gives the unitary Fourier transform with kernel exp(−ixξ)/√(2π).

**How the definition helps.** Every order is diagonal in the same basis, so the phases multiply and the orders add (our own). Each phase has absolute value one, so each transform is unitary. Order one matches the Fourier transform because the nth Hermite function is a Fourier eigenfunction with eigenvalue (−i)ⁿ = exp(−iπn/2) (our own).

**Paper or page:** [Fractional Fourier transforms, harmonic oscillator propagators and Strichartz estimates on Pilipovic and modulation spaces](https://arxiv.org/abs/2111.09575v5). It says: “𝓕ᵨ₁ ∘ 𝓕ᵨ₂ = 𝓕ᵨ₁₊ᵨ₂”

**Sources:**

- [Fractional Fourier transforms, harmonic oscillator propagators and Strichartz estimates on Pilipovic and modulation spaces](https://arxiv.org/abs/2111.09575v5)

### Kernel subtraction repairs Hilbert tails

**Remember:** The modified Hilbert transform of f at x is the principal value ∫ f(t)(1/(x − t) + c(t)) dt/π, where c(t) = 1/t for \|t\| &gt; 1 and 0 otherwise, omitting \|t − x\| ≤ ε as ε → 0⁺.

*Rules out counterexamples.* MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)). arXiv math.CA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The modified Hilbert transform of f at x is the principal value of ∫ f(t)(1/(x − t) + c(t)) dt/π over ℝ. Here c(t) = 1/t for \|t\| &gt; 1 and c(t) = 0 otherwise. The principal value omits \|t − x\| ≤ ε and lets ε decrease to zero.

**Problem.** For every bounded, locally Hölder continuous function f on ℝ, the modified Hilbert transform exists at every x.

**How the definition helps.** The added term c makes the kernel decay like 1/t² at infinity, so the tails are integrable for bounded f (our own). Near x the symmetric cut cancels f(x), and the Hölder bound makes the remainder integrable (our own). Without the correction, f(t) = tanh(t) at x = 0 gives an integrand like −1/\|t\| at both ends, so the integral diverges (our own).

**Wikipedia:** [Hilbert transform](https://en.wikipedia.org/wiki/Hilbert_transform). It says: “with u = sgn(x), the integral defining H(u) diverges almost everywhere to ±∞.”

**Sources:**

- [Charles Fefferman, Characterizations of bounded mean oscillation (1971)](https://doi.org/10.1090/S0002-9904-1971-12763-5)

### Logarithms turn Mellin norm preservation into Fourier norm preservation

**Remember:** For f on (0, ∞) and real c, the normalized Mellin transform of f at c + iξ is the unitary Fourier transform at −ξ of g(x) = exp(cx)f(exp(x)).

*True by definition.* MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)). arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a function f on (0,∞) and a real number c, set g(x) = exp(cx)f(exp(x)). The normalized Mellin transform of f at c + iξ is the unitary Fourier transform of g at −ξ. So it is a Fourier transform after the substitution r = exp(x).

**Problem.** Suppose ∫₀<sup>∞</sup> \|f(r)\|² r²ᶜ dr/r is finite. Then the integral over ξ of the squared absolute value of the normalized Mellin transform at c + iξ equals this number.

**How the definition helps.** The substitution r = exp(x) turns the weighted integral of \|f\|² into ∫ \|g(x)\|² dx (our own). Plancherel’s theorem says the unitary Fourier transform keeps that integral (our own). On smooth compactly supported f, the same substitution matches this with the usual Mellin integral (our own).

**Paper or page:** [Well-Posedness and Regularity of the Heat Equation with Robin Boundary Conditions in the Two-Dimensional Wedge](https://arxiv.org/abs/2411.04651v2). It says: “For every $\\beta \\in \\mathbb {R}$ the map \\eqref{mellin-iso} is an isometric isomorphism.”

**Sources:**

- [Well-Posedness and Regularity of the Heat Equation with Robin Boundary Conditions in the Two-Dimensional Wedge](https://arxiv.org/abs/2411.04651v2)

### Matching bases makes Bargmann unitary

**Remember:** The Bargmann transform linearly and continuously sends nth normalized Hermite functions, n ≥ 0, to zⁿ/√(n!); Bargmann–Fock space holds entire functions L² for exp(−\|z\|²) dA(z)/π.

*True by definition.* MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)). arXiv math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Bargmann transform sends the nth normalized Hermite function to the monomial zⁿ/√(n!), for n ≥ 0, and extends linearly and continuously to L²(ℝ). The Bargmann–Fock space holds the entire functions that are square integrable for exp(−\|z\|²) dA(z)/π, where dA is area.

**Problem.** The Bargmann transform is a unitary map from L²(ℝ) onto the Bargmann–Fock space.

**How the definition helps.** The Hermite functions are an orthonormal basis of L²(ℝ), and the monomials zⁿ/√(n!) are an orthonormal basis of the Bargmann–Fock space (our own). So the transform sends one orthonormal basis onto another, keeps sums of squared coefficients, and maps onto the whole space (our own). The work is proving that both systems are complete and that the usual Gaussian integral formula acts this way on Hermite functions (our own).

**nLab:** [Bargmann-Segal transform](https://ncatlab.org/nlab/show/Bargmann-Segal+transform). It says: “The classical Bargmann-Segal transform is a unitary transformation from the Hilbert space of Lebesgue square integrable functions L²(ℝⁿ) to the Bargmann-Fock space of analytic functions with certain growth condition.”

**Sources:**

- [Valentine Bargmann, On a Hilbert space of analytic functions and an associated integral transform, part I (1961)](https://doi.org/10.1002/cpa.3160140303)

### Radial Fourier transforms explain Hankel inversion

**Remember:** For integer d ≥ 2 and h ∈ L²((0, ∞), rᵈ⁻¹ dr), the radial Hankel transform of h is the radial profile of the unitary Fourier transform of x ↦ h(\|x\|) on ℝᵈ.

*True by definition.* MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Fix an integer d ≥ 2, and let h be a profile on (0,∞) that is square-integrable against rᵈ⁻¹ dr. The radial function x ↦ h(\|x\|) on ℝᵈ has a unitary Fourier transform that is again radial. The radial Hankel transform of h is the profile of that Fourier transform.

**Problem.** Applying the radial Hankel transform twice returns every profile that is square-integrable against rᵈ⁻¹ dr.

**How the definition helps.** Applying the Fourier transform twice sends f(x) to f(−x), and a radial function is unchanged by x ↦ −x (our own). The remaining work is Fourier inversion on L² and the identification of the radial Fourier kernel with the Bessel formula (our own).

**Wikipedia:** [Hankel transform](https://en.wikipedia.org/wiki/Hankel_transform). It says: “The Hankel transform appears when one writes the multidimensional Fourier transform in hyperspherical coordinates”

**Paper or page:** [The Wˢ,ᵖ-boundedness of stationary wave operators for the Schrödinger operator with inverse-square potential](https://arxiv.org/abs/2110.01969v2). It says: “\\mathscr H<sub>\\nu k</sub>\\mathscr H{\\nu \_k}&amp; =I”

**Sources:** none listed.

### Stieltjes boundary values recover atoms

**Remember:** The Stieltjes transform of a finite positive measure μ on ℝ is ∫ 1/(t − z) dμ(t) for nonreal z, and atoms of μ are points carrying positive mass.

*True by definition. Confidence: medium.* MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)), 44A60. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Stieltjes transform of a finite positive measure μ on ℝ is the integral of 1/(t − z) dμ(t), for nonreal z. The measure may have atoms, which are points of positive mass.

**Problem.** As ε decreases to zero, ε times the imaginary part of the Stieltjes transform at x + iε tends to μ({x}), the mass at x. This holds at every real x, even when x is not an isolated point of the support.

**How the definition helps.** At z = x + iε, ε times the imaginary part of the transform integrates ε²/((t − x)² + ε²) against μ (our own). This kernel lies between 0 and 1, equals 1 at t = x, and tends to 0 at every other t (our own). So dominated convergence gives the mass at x (our own).

**Wikipedia:** [Stieltjes transformation](https://en.wikipedia.org/wiki/Stieltjes_transformation). It says: “If instead the measure has a point mass at x, then the limit as ε → 0⁺ of the integral diverges”

**Sources:** none listed.

### Stieltjes imaginary parts smooth measures

**Remember:** The Stieltjes transform of a finite positive measure μ on ℝ is G(z) = ∫ 1/(z − t) dμ(t) for nonreal z, and p\_ε(x) = −Im G(x + iε)/π for ε &gt; 0.

*True by definition.* MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)). arXiv math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Stieltjes transform of a finite positive measure μ on ℝ is G(z) = ∫ 1/(z − t) dμ(t), for nonreal z. For ε &gt; 0, set pε(x) = −Im G(x + iε)/π.

**Problem.** The measures with density pε approach μ as ε decreases to zero. This means their integrals against every continuous compactly supported function approach its integral against μ.

**How the definition helps.** The function pε is the convolution of μ with the Poisson kernel ε/(π(u² + ε²)), a probability density (our own). As ε decreases, the mass of this kernel leaves every set that stays away from zero. So the Poisson averages of a continuous compactly supported test function converge to it pointwise, with a uniform bound. Fubini’s theorem and bounded convergence then give convergence of the integrals against μ.

**Wikipedia:** [Stieltjes transformation](https://en.wikipedia.org/wiki/Stieltjes_transformation). It says: “the smaller the value of ε, the less smoothing is applied.”

**Sources:**

- [Matthew J. Colbrook, Computing Spectral Measures and Spectral Types (2021)](https://doi.org/10.1007/s00220-021-04072-4)

### Product grids preserve Laplace uniqueness

**Remember:** Points are determining if Laplace values distinguish integrable functions almost everywhere; a product grid takes tuples from countable sequences of positive real part per coordinate.

*Makes the theorem clean to state or prove.* MSC 44A30 (Multiple integral transforms). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A set of sample points is determining if the Laplace transform values there distinguish integrable functions up to equality almost everywhere. A product grid picks a countable sequence of complex numbers with positive real parts for each coordinate and takes every tuple with one entry from each sequence.

**Problem.** On a finite product of nonnegative half-lines, the grid is determining exactly when every coordinate sequence is determining on its half-line.

**How the definition helps.** On a grid one coordinate can vary while the others stay fixed, and the exponential weight factors, so Fubini’s theorem reduces uniqueness to one variable at a time (our own). Countability lets one discard a single null set at each step (our own). If one sequence fails, multiply its undetected function by a nonzero integrable function of the other variables (our own).

**Paper or page:** [Uniqueness sequences for multidimensional vector-valued Laplace transform](https://arxiv.org/abs/2510.17485v1). It says: “are the uniqueness sequences for the one-dimensional Laplace transform if and only if”

**Sources:**

- [Uniqueness sequences for multidimensional vector-valued Laplace transform](https://arxiv.org/abs/2510.17485v1)

### Logarithms transfer Young’s inequality

**Remember:** The Mellin convolution of f and g on (0, ∞) is ∫ f(x/y)g(y) dy/y over y &gt; 0, with all norms taken using the measure dx/x on (0, ∞).

*True by definition.* MSC 44A35 (Convolution as an integral transform). arXiv math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Mellin convolution of functions f and g on (0,∞) is h(x) = ∫₀<sup>∞</sup> f(x/y)g(y) dy/y. Every norm here uses the measure dx/x on (0,∞).

**Problem.** Let p, q, r ∈ \[1,∞) satisfy 1/r = 1/p + 1/q − 1. For smooth f and g with compact support in (0,∞), the Mellin convolution h satisfies ‖h‖ᵣ ≤ ‖f‖ₚ‖g‖<sub>q</sub> in these norms.

**How the definition helps.** Under u = log x, dx/x becomes du and x/y becomes a difference, so Mellin convolution becomes ordinary convolution on ℝ (our own). All three norms are unchanged, so the statement is Young’s inequality for ordinary convolution on ℝ (our own).

**Paper or page:** [From Schwartz space to Mellin transform](https://arxiv.org/abs/2207.10706v1). It says: “Let p, q, r ∈ \[1, ∞) be such that 1/r = 1/p + 1/q − 1.”

**Sources:**

- [From Schwartz space to Mellin transform](https://arxiv.org/abs/2207.10706v1)

### Quadratic-phase convolution becomes multiplication

**Remember:** With q(x) = exp(iax²) for real a, Tf(ξ) = ∫ q(x)f(x)exp(−ixξ) dx is the Fourier transform of qf, and adapted convolution is (qf ∗ qg)/q.

*True by definition.* MSC 44A35 (Convolution as an integral transform), 44A15. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let q(x) = exp(iax²) for real a, and let T be the Fourier transform after multiplying by q: Tf(ξ) = ∫ q(x)f(x)exp(−ixξ) dx. The adapted convolution of f and g is (qf ∗ qg)/q, the ordinary convolution of the phased inputs with the phase removed afterward.

**Problem.** For integrable f and g on ℝ, applying T to their adapted convolution gives the pointwise product of Tf and Tg.

**How the definition helps.** T multiplies by q before the Fourier transform, which cancels the division by q, so T of the adapted convolution is the Fourier transform of qf ∗ qg (our own). The Fourier convolution theorem turns this into the product of Tf and Tg (our own). The quoted formula has an extra phase because the paper adds an output phase and scales the Fourier integral, which our own convention omits.

**Paper or page:** [The windowed quadratic phase Fourier transform: structure, convolution theorem and application](https://arxiv.org/abs/2507.03911v2). It says: “(𝒬Λ(f ⊗ₐ g))(ω) = e⁻ⁱ⁽ᶜω²⁺ᵉω⁾ F̃(ω) G̃(ω)”

**Sources:** none listed.

### Convolution quotients make integration invertible

**Remember:** A convolution quotient is a formal fraction f/g of continuous functions on \[0,∞) with g not identically zero, multiplied by (f∗g)(t) = ∫₀ᵗ f(t − s)g(s) ds.

*True by definition.* MSC 44A40 (Calculus of Mikusi?ski and other operational calculi). arXiv math.CA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A convolution quotient is a formal quotient f/g of continuous functions on \[0,∞), with g not identically zero. Here the product is the convolution (f∗g)(t) = ∫₀ᵗ f(t − s)g(s) ds. As with fractions of integers, f/g = h/k when f∗k = h∗g, and products convolve numerators and denominators.

**Problem.** The constant function 1 has an inverse in the field of convolution quotients. Its product with that inverse is the unit, although no continuous function is a unit for convolution.

**How the definition helps.** In a field of fractions every nonzero element has an inverse, so the constant function 1, which represents integration, has one (our own). Titchmarsh’s theorem, that convolution has no zero divisors, makes the quotients well defined (our own). No continuous function is a unit, because every convolution vanishes at time zero (our own).

**Wikipedia:** [Convolution quotient](https://en.wikipedia.org/wiki/Convolution_quotient). It says: “a convolution quotient is to the operation of convolution as a quotient of integers is to multiplication”

**Sources:** none listed.

### Exponential moments ensure moment uniqueness

**Remember:** A probability measure μ on ℝ has an exponential moment when ∫ exp(ε\|x\|) dμ(x) is finite for some ε &gt; 0.

*Rules out counterexamples.* MSC 44A60 (Moment problems), 44A10. arXiv math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A probability measure μ on ℝ has an exponential moment if ∫ exp(ε\|x\|) dμ(x) is finite for some ε &gt; 0.

**Problem.** If a probability measure on ℝ has an exponential moment, its nonnegative integer moments determine it among all probability measures on ℝ.

**How the definition helps.** An exponential moment makes ∫ exp(zx) dμ(x) analytic on the strip \|Re z\| &lt; ε, with Taylor coefficients at zero given by the moments (our own). A measure with the same moments also integrates cosh(εx), by monotone convergence, so its transform is analytic there with the same Taylor series (our own). Analytic continuation makes the two transforms agree on the imaginary axis, and Fourier uniqueness identifies the laws. Without an exponential moment this fails: the lognormal law shares all its moments with other laws.

**Wikipedia:** [Log-normal distribution](https://en.wikipedia.org/wiki/Log-normal_distribution). It says: “However, the log-normal distribution is not determined by its moments.”

**Sources:**

- [C. C. Heyde, On a Property of the Lognormal Distribution (1963)](https://doi.org/10.1111/j.2517-6161.1963.tb00521.x)

### Shifted moments detect negative support

**Remember:** A real sequence (mₙ) with m₀ = 1 passes the two Stieltjes tests when the linear map L(xⁿ) = mₙ gives L(p²) &gt; 0 and L(xp²) &gt; 0 for every nonzero real polynomial p.

*Rules out counterexamples.* MSC 44A60 (Moment problems). arXiv math.CA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** For a real sequence (mₙ) with m₀ = 1, let L be the linear map on real polynomials with L(xⁿ) = mₙ. The sequence passes the two Stieltjes tests when L(p²) &gt; 0 and L(xp²) &gt; 0 for every nonzero real polynomial p.

**Problem.** The sequence is the moment sequence of a probability measure with infinite support in \[0,∞) exactly when it passes the two Stieltjes tests.

**How the definition helps.** On \[0,∞) the functions p² and xp² are nonnegative and vanish at only finitely many points (our own). So the moments of a measure with infinite support in \[0,∞) pass both tests. Conversely, the two tests make the ordinary and shifted moment matrices positive definite (our own), and the Stieltjes existence theorem builds the measure from them. The uniform measure on \[−2,−1\] passes the first test but gives L(x) &lt; 0 (our own).

**Wikipedia:** [Stieltjes moment problem](https://en.wikipedia.org/wiki/Stieltjes_moment_problem). It says: “det(Δₙ) &gt; 0 and det(Δₙ⁽¹⁾) &gt; 0.”

**Sources:** none listed.

### Unit-interval moments have nonnegative differences

**Remember:** A Hausdorff moment sequence is mₙ = ∫₀¹ xⁿ dμ for n ≥ 0 with one finite positive measure μ on \[0,1\], and iterated differences repeat mₙ ↦ mₙ − mₙ₊₁ finitely many times.

*Rules out counterexamples.* MSC 44A60 (Moment problems). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Hausdorff moment sequence is a sequence mₙ = ∫₀¹ xⁿ dμ, for n ≥ 0, with one finite positive measure μ on \[0,1\]. An iterated difference of a sequence applies the step mₙ ↦ mₙ − mₙ₊₁ a finite number of times.

**Problem.** A real sequence is a Hausdorff moment sequence exactly when all its iterated differences, including the sequence itself, have only nonnegative terms.

**How the definition helps.** Applying the difference step k times to a Hausdorff moment sequence gives ∫ xⁿ(1 − x)ᵏ dμ, which is nonnegative because x lies in \[0,1\] (our own). A unit mass at 2 has first difference 1 − 2 &lt; 0, so the interval matters (our own). The converse uses Bernstein polynomial approximation and the representation of positive linear functionals by measures (our own).

**Paper or page:** [Chapter 12: The moment problem on compact semi-algebraic sets (revised version)](https://arxiv.org/abs/2309.10052v1). It says: “s is a Hausdorff moment sequence on \[0, 1\]ᵈ.”

**Sources:**

- [Chapter 12: The moment problem on compact semi-algebraic sets (revised version)](https://arxiv.org/abs/2309.10052v1)
- [Felix Hausdorff, Summationsmethoden und Momentfolgen. I (1921)](https://doi.org/10.1007/BF01378337)

### Compact support removes light ray ambiguity

**Remember:** The light ray transform integrates a function on ℝ¹⁺ⁿ for n ≥ 2 along straight lines of unit spatial speed, and compact support means vanishing outside a bounded set.

*Rules out counterexamples.* MSC 44A12 (Radon transform). arXiv math.AP, math.CA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The light ray transform integrates a function on spacetime ℝ¹⁺ⁿ, with n ≥ 2, along every straight line that moves at unit spatial speed. A function has compact support if it vanishes outside a bounded set.

**Problem.** All light ray integrals together determine a smooth compactly supported function. The same data need not determine a smooth rapidly decreasing function.

**How the definition helps.** A function f with compact support has a real analytic Fourier transform, which is fixed by its values on any nonempty open set (our own). The light ray integrals give the Fourier transform of f at every time–space frequency (τ, ξ) with \|τ\| &lt; \|ξ\|, an open set (our own). For rapidly decreasing inputs this fails. A nonzero smooth frequency bump supported where \|τ\| &gt; \|ξ\| has a rapidly decreasing inverse Fourier transform with zero light ray integrals (our own).

**Paper or page:** [The Momentum Light Ray Transform](https://arxiv.org/abs/2510.18450v1). It says: “Let $n\\ge 2$, $m\\geq 0$, and $f<sup>(m)</sup>\\in C<sub>c</sub><sup>\\infty </sup>(\\mathbb {R}<sup>1+n</sup>;S<sup>m</sup>)$. Suppose that $ \\Tilde {L}<sup>m,m</sup>f<sup>(m)</sup>((t,x),\\omega )=0 \\quad \\forall \\omega \\in \\S <sup>n-1</sup>, (t,x) \\in \\mathbb {R}<sup>1+n</sup>,$ then\\begin{align\*}  f<sup>(m)</sup>&amp; =\\begin{cases}  i\_{g\_{\\frac{1}{c}}}f<sup>(m-2)</sup> \\quad \\mbox{for some} \\quad f<sup>(m-2)</sup> \\in C<sub>c</sub><sup>\\infty </sup>(\\mathbb {R}<sup>1+n</sup>;S<sup>m-2</sup>) \\quad \\mbox{when $m\\ge 2$,} \\\\ 0 \\hspace{1.4cm}\\quad \\mbox{when}\\quad m=0,1. \\end{cases}\\end{align\*}”

**Sources:**

- [The Momentum Light Ray Transform, Theorem 2 (2025)](https://arxiv.org/abs/2510.18450v1)

### Filtered Radon data localize ridges

**Remember:** For hyperplane integrals Rf(θ,t), a ridge distribution u in direction θ with finite measure r has ⟨u,f⟩ = ∫ Rf(θ,t) dr(t) and filtered Radon data ⟨u,R⁻¹g⟩ = ∫ g(θ,t) dr(t).

*True by definition.* MSC 44A12 (Radon transform). arXiv math.FA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let Rf(ω,t) be the integral of a Schwartz function f over the hyperplane x · ω = t. A ridge distribution u in direction θ with finite measure profile r acts by ⟨u,f⟩ = ∫ Rf(θ,t) dr(t). Its filtered Radon data act on each function g = Rf in the range of R by ⟨u,R⁻¹g⟩ = ∫ g(θ,t) dr(t).

**Problem.** For a finite measure profile r, the filtered Radon data are given by a measure that is unchanged by (ω,t) ↦ (−ω,−t). This measure places half of r at direction θ and half of the reflection of r at direction −θ.

**How the definition helps.** By definition, the filtered Radon data integrate g(θ,t) against the profile r (our own). The pairs (θ,t) and (−θ,−t) describe the same hyperplane, so every g in the range of R satisfies g(θ,t) = g(−θ,−t) (our own). Averaging the two descriptions gives the even measure. The work lies in characterizing the range of R and inverting R there (our own).

**Paper or page:** [Ridges, Neural Networks, and the Radon Transform](https://arxiv.org/abs/2203.02543v1). It says: “be the ridge with profile r ∈ 𝒮′(ℝ) and direction ξ₀ ∈ 𝕊ᵈ⁻¹.”

**Sources:**

- [Ridges, Neural Networks, and the Radon Transform](https://arxiv.org/abs/2203.02543v1)

### Positive backprojections transfer Radon bounds

**Remember:** A weight w has a positive backprojection when a nonnegative hyperplane measure ν gives ∫ wh dx = ∫ Rh dν for every measurable h ≥ 0, with Rh the hyperplane integral of h.

*True by definition.* MSC 44A12 (Radon transform). arXiv math.FA. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** Let Rh be the function that sends each hyperplane in ℝⁿ to the integral of h over it. A weight w has a positive backprojection if some nonnegative measure ν on hyperplanes gives ∫ wh dx = ∫ Rh dν for every measurable h ≥ 0. So integrals against w are positive combinations of hyperplane integrals (our own).

**Problem.** Let p &gt; 1, and let φ and ψ be continuous, even, nonnegative functions in both L¹ and Lᵖ on ℝⁿ. If Rφ ≤ Rψ on every hyperplane and φᵖ⁻¹ has a positive backprojection, then ‖φ‖ₚ ≤ ‖ψ‖ₚ.

**How the definition helps.** Take the measure ν for w = φᵖ⁻¹, so that ∫ φᵖ = ∫ Rφ dν ≤ ∫ Rψ dν = ∫ φᵖ⁻¹ψ (our own). Hölder’s inequality bounds the right side by ‖φ‖ₚᵖ⁻¹‖ψ‖ₚ, which gives the result (our own).

**Paper or page:** [Comparison Problems for Radon Transforms](https://arxiv.org/abs/2305.17796v1). It says: “if p &gt; 1 and φᵖ⁻¹ is an intersection function”

**Sources:**

- [Comparison Problems for Radon Transforms](https://arxiv.org/abs/2305.17796v1)

### Reflections select Hilbert modes

**Remember:** The reflected Hilbert transform extends f on (0,T) to a 4T-periodic function odd at 0 and even at T, applies minus the periodic Hilbert transform, and restricts to (0,T).

*True by definition.* MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)), 42A50. arXiv math.CA, math.FA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The reflected Hilbert transform of a function f on (0,T) is built in three steps. Extend f to a 4T-periodic function that is odd about 0 and even about T. Then apply minus the periodic Hilbert transform, which sends each positive-frequency sine to minus its cosine, and restrict to (0,T).

**Problem.** The reflected Hilbert transform sends each sine sin((j + ½)πx/T) to the cosine of the same frequency, for every integer j ≥ 0.

**How the definition helps.** Each sine sin((j + ½)πx/T) is already 4T-periodic, odd about 0 and even about T, so the extension leaves it unchanged (our own). Minus the periodic Hilbert transform then gives its cosine (our own). These sines span the functions with both symmetries (our own). So boundedness of the periodic transform extends this to all square-integrable inputs and matches the usual series definition (our own).

**Paper or page:** [Some properties of a modified Hilbert transform](https://arxiv.org/abs/2404.02609v1). It says: “where φ̃ is the periodic reflection”

**Sources:**

- [Some properties of a modified Hilbert transform](https://arxiv.org/abs/2404.02609v1)

### Stieltjes products add orders

**Remember:** For α &gt; 0 and a finite positive measure μ on \[0,∞), the generalized Stieltjes transform of order α is ∫ (z + t)⁻ᵅ dμ(t) for z &gt; 0.

*Makes the theorem clean to state or prove.* MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)). arXiv math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For α &gt; 0 and a finite positive measure μ on \[0,∞), the generalized Stieltjes transform of order α is ∫ (z + t)⁻ᵅ dμ(t), for z &gt; 0.

**Problem.** On positive real arguments, the product of two generalized Stieltjes transforms of finite positive measures is another such transform. Its order is the sum of the two orders.

**How the definition helps.** The beta integral writes (z + s)⁻ᵅ(z + t)⁻ᵝ as an average over u ∈ \[0,1\] of (z + us + (1 − u)t)⁻⁽ᵅ⁺ᵝ⁾ (our own). Integrating against both measures pushes this average forward to one finite positive measure on \[0,∞), whose transform of order α + β is the product (our own).

**Paper or page:** [To the theory of generalized Stieltjes transforms](https://arxiv.org/abs/2210.03474v2). It says: “If μ₁ and μ₂ are positive, then μ is positive too.”

**Sources:**

- [To the theory of generalized Stieltjes transforms](https://arxiv.org/abs/2210.03474v2)
