### Causal convolution turns forced ODEs into transfer products

**Remember:** Causal convolution (f ∗ g)(t) = ∫₀ᵗ f(τ)g(t − τ) dτ turns Laplace integrals into products L(f)L(g).

*True by definition.* Rank \#678. MSC 44A35 (Convolution as an integral transform), 44A10. arXiv math.CA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For locally integrable functions f and g on \[0,∞), their causal convolution is (f ∗ g)(t) = ∫₀ᵗ f(τ)g(t − τ) dτ.

**Problem.** If the Laplace integrals of f and g converge absolutely at s, then the Laplace transform of f ∗ g converges at s and equals L(f)(s)·L(g)(s), giving Duhamel's solution formula for forced linear ODEs.

**How the definition helps.** Changing variables to τ and u = t − τ maps the wedge 0 ≤ τ ≤ t &lt; ∞ onto the quadrant τ, u ≥ 0, where exp(−st) factors as exp(−sτ)exp(−su) (our own). Fubini's theorem then splits the double integral into L(f)(s)L(g)(s) in one step (our own).

**Wikipedia:** [Laplace transform](https://en.wikipedia.org/wiki/Laplace_transform). It says: “Performing this calculation in Laplace space turns the convolution into a multiplication; the latter being easier to solve because of its algebraic form.”

**Sources:**

- D. V. Widder, The Laplace Transform (1941)

### Gamma as a Mellin transform makes Γ(s+1) = sΓ(s) effortless

**Remember:** Defining Γ(s) = ∫₀<sup>∞</sup> tˢ⁻¹e⁻ᵗ dt as the Mellin transform of e⁻ᵗ yields Γ(s+1) = sΓ(s) by one integration by parts.

*True by definition.* Rank \#902. MSC 44A20 (Integral transforms of special functions), 33B15. arXiv math.CA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For complex s with Re s &gt; 0, the gamma function is the Mellin transform of exponential decay: Γ(s) = ∫₀<sup>∞</sup> tˢ⁻¹e⁻ᵗ dt.

**Problem.** The gamma function satisfies Γ(s + 1) = sΓ(s), interpolates Γ(n) = (n − 1)!, is log-convex on (0,∞), and extends meromorphically to ℂ with simple poles at 0, −1, −2, …

**How the definition helps.** Integrating tˢe⁻ᵗ by parts drops the boundary terms at 0 and ∞ to give Γ(s + 1) = sΓ(s) immediately, and iterating Γ(s) = Γ(s + k)/(s(s + 1)⋯(s + k − 1)) gives meromorphic continuation (our own). Log-convexity follows in one line from Hölder's inequality applied to the positive measure e⁻ᵗ dt/t (our own).

**Wikipedia:** [Gamma function](https://en.wikipedia.org/wiki/Gamma_function). It says: “In fact, the gamma function corresponds to the Mellin transform of exponential decay: Γ(z) = ℳ{e⁻ˣ}(z).”

**Sources:**

- E. Artin, The Gamma Function (1964)

### Beta as power convolution gives B(x,y) = Γ(x)Γ(y)/Γ(x+y)

**Remember:** Recognizing B(x,y) = ∫₀¹ tˣ⁻¹(1 − t)ʸ⁻¹ dt as a causal power convolution proves B = Γ(x)Γ(y)/Γ(x+y) by Laplace.

*True by definition.* Rank \#4085. MSC 44A20 (Integral transforms of special functions), 44A35. arXiv math.CA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For Re x &gt; 0 and Re y &gt; 0, the beta function is B(x,y) = ∫₀¹ tˣ⁻¹(1 − t)ʸ⁻¹ dt, which equals the causal convolution (tˣ⁻¹ ∗ tʸ⁻¹)(u) evaluated at u = 1.

**Problem.** For all complex x, y with positive real parts, B(x,y) = Γ(x)Γ(y)/Γ(x + y).

**How the definition helps.** Scaling the integral shows (tˣ⁻¹ ∗ tʸ⁻¹)(u) = uˣ⁺ʸ⁻¹B(x,y) (our own). Taking the Laplace transform of both sides turns the convolution into Γ(x)s⁻ˣ·Γ(y)s⁻ʸ and the right side into B(x,y)Γ(x + y)s⁻ˣ⁻ʸ, proving the identity without polar coordinates (our own).

**Wikipedia:** [Beta function](https://en.wikipedia.org/wiki/Beta_function). It says: “It is defined by the integral B(z₁,z₂) = ∫₀¹ t<sup>(z₁−1)</sup>(1 − t)<sup>(z₂−1)</sup> dt where z₁, z₂ are complex numbers such that min(Re(z₁), Re(z₂)) &gt; 0.”

**Sources:**

- G. E. Andrews, R. Askey, and R. Roy, Special Functions (1999)

### The abscissa of convergence fixes the analytic Laplace half-plane

**Remember:** Defining a = inf{σ : ∫ exp(−σt)\|f(t)\| dt &lt; ∞} ensures F(s) is holomorphic on Re s &gt; a.

*True by definition.* Rank \#4657. MSC 44A10 (Laplace transform). arXiv math.CA. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The abscissa of absolute convergence of a measurable function f on \[0,∞) is a = inf{σ ∈ ℝ : ∫₀<sup>∞</sup> exp(−σt)\|f(t)\| dt &lt; ∞}, which is finite whenever f has exponential order \|f(t)\| ≤ M exp(ct).

**Problem.** On the open half-plane Re s &gt; a, the Laplace transform F(s) converges absolutely and is holomorphic, with nth derivative F⁽ⁿ⁾(s) = ∫₀<sup>∞</sup> (−t)ⁿf(t) exp(−st) dt.

**How the definition helps.** Because \|exp(−st)\| = exp(−t Re s) decays faster than exp(−σt) whenever Re s &gt; σ &gt; a, a single integrable majorant controls the integral and all tⁿ-weighted derivatives uniformly on every closed half-plane Re s ≥ σ (our own). Dominated convergence and Morera's theorem then give holomorphicity and differentiation under the integral (our own).

**Wikipedia:** [Laplace transform](https://en.wikipedia.org/wiki/Laplace_transform). It says: “The set of values for which F(s) converges absolutely is either of the form Re(s) &gt; a or Re(s) ≥ a, where a is an extended real constant with −∞ ≤ a ≤ ∞ (a consequence of the dominated convergence theorem). The constant a is known as the abscissa of absolute convergence, and depends on the growth behavior of f(t).”

**Sources:**

- D. V. Widder, The Laplace Transform (1941)

### Moment-generating functions read off moments at zero

**Remember:** Evaluating M<sub>X</sub>(t) = E\[exp(tX)\] turns independent sums into products and extracts E\[Xⁿ\] as the nth derivative at 0.

*True by definition.* Rank \#6011. MSC 44A60 (Moment problems), 60E10, 97K60. arXiv math.PR, math.CA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The moment-generating function of a real random variable X is M<sub>X</sub>(t) = E\[exp(tX)\], the two-sided Laplace transform of its distribution evaluated at −t.

**Problem.** If M<sub>X</sub>(t) is finite on an open interval (−ε, ε), then M<sub>X</sub> is analytic there with M<sub>X</sub>⁽ⁿ⁾(0) = E\[Xⁿ\] for all n ≥ 0, and M<sub>X+Y</sub>(t) = M<sub>X</sub>(t)M<sub>Y</sub>(t) whenever X and Y are independent.

**How the definition helps.** Expanding exp(tX) = ∑ tⁿXⁿ/n! and differentiating under the expectation (justified by the exponential majorant on (−ε, ε)) yields M<sub>X</sub>⁽ⁿ⁾(0) = E\[Xⁿ\] directly (our own). Independence factors E\[exp(t(X + Y))\] = E\[exp(tX)\]E\[exp(tY)\] immediately (our own).

**Wikipedia:** [Moment generating function](https://en.wikipedia.org/wiki/Moment_generating_function). It says: “As its name implies, the moment generating function can be used to compute a distribution's moments: the n-th moment about 0 is the n-th derivative of the moment generating function, evaluated at 0.”

**Sources:**

- P. Billingsley, Probability and Measure (1995)

### Heaviside step functions turn switches into delay algebra

**Remember:** Gating switched inputs with the unit step H(t − a) turns piecewise forcing into simple Laplace factors exp(−as).

*True by definition.* Rank \#7369. MSC 44A45 (Classical operational calculus), 44A10. arXiv math.CA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Heaviside unit step function H(t) equals 0 for t &lt; 0 and 1 for t &gt; 0, so H(t − a)f(t − a) represents a signal f switched on at time a ≥ 0.

**Problem.** For a ≥ 0 and f of exponential order, the Laplace transform of H(t − a)f(t − a) equals exp(−as) times the Laplace transform of f.

**How the definition helps.** The step factor restricts integration to t ≥ a, and substituting u = t − a pulls exp(−as) outside ∫₀<sup>∞</sup> exp(−su)f(u) du in one line (our own). Every piecewise-defined forcing splits as a linear combination of shifted step gates, replacing case-by-case ODE gluing with algebra (our own).

**Wikipedia:** [Heaviside step function](https://en.wikipedia.org/wiki/Heaviside_step_function). It says: “The function was originally developed in operational calculus for the solution of differential equations, where it represents a signal that switches on at a specified time and stays switched on indefinitely.”

**Sources:**

- O. Heaviside, Electromagnetic Theory (1893)

### Symmetric integral kernels define self-adjoint operators

**Remember:** Defining (Tf)(u) = ∫ K(t,u)f(t) dt with symmetric K(t,u) = K(u,t) makes ⟨Tf,g⟩ = ⟨f,Tg⟩ by Fubini.

*True by definition.* Rank \#8748. MSC 44A05 (General integral transforms), 45B05. arXiv math.CA, math.FA. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** An integral transform maps a function f to (Tf)(u) = ∫ K(t,u)f(t) dt using a two-variable kernel K. The kernel is symmetric when K(t,u) = K(u,t) (or Hermitian when K(t,u) = K̄(u,t)).

**Problem.** If K is real, symmetric, and square-integrable on I × I, then T is a self-adjoint operator on L²(I), so all its eigenvalues are real and eigenfunctions for distinct eigenvalues are orthogonal.

**How the definition helps.** Swapping the integration order in ⟨Tf,g⟩ = ∬ K(t,u)f(t)g(u) dt du immediately gives ⟨f,Tg⟩ because K(t,u) = K(u,t) (our own). Real eigenvalues and orthogonality of eigenfunctions then follow in two lines from self-adjointness (our own). Square-integrability of K justifies Fubini's theorem and ensures boundedness.

**Wikipedia:** [Integral transform](https://en.wikipedia.org/wiki/Integral_transform). It says: “A symmetric kernel is one that is unchanged when the two variables are permuted; it is a kernel function K such that K(t,u)=K(u,t). In the theory of integral equations, symmetric kernels correspond to self-adjoint operators.”

**Sources:**

- E. C. Titchmarsh, Introduction to the Theory of Fourier Integrals (1937)

### Constant-coefficient operator polynomials obey the shift law

**Remember:** Encoding constant-coefficient ODEs as P(D) in the commutative ring ℂ\[D\] makes P(D)(eᵃᵗu) = eᵃᵗP(D+a)u immediate.

*True by definition.* Rank \#8886. MSC 44A45 (Classical operational calculus), 34A30. arXiv math.CA. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Writing D = d/dt turns any constant-coefficient linear differential operator into a polynomial P(D) = ∑ cₖDᵏ in the commutative subring of translation-invariant operators.

**Problem.** For any polynomial P, constant a, and smooth function u, P(D)(eᵃᵗu) = eᵃᵗP(D + a)u, so resonant forced ODEs P(D)y = q(t)eᵃᵗ reduce to solving P(D + a)u = q(t).

**How the definition helps.** The product rule gives D(eᵃᵗu) = eᵃᵗ(D + a)u, and induction extends this to every power Dᵏ and hence every polynomial P(D) by linearity (our own). Factoring P(D) into linear factors (D − rⱼ) in ℂ\[D\] reduces high-order ODEs to iterated first-order integrations (our own).

**Wikipedia:** [Differential operator](https://en.wikipedia.org/wiki/Differential_operator). It says: “The subring of operators that are polynomials in D with constant coefficients is, by contrast, commutative. It can be characterised another way: it consists of the translation-invariant operators.”

**Sources:**

- E. A. Coddington and N. Levinson, Theory of Ordinary Differential Equations (1955)

### Sine and cosine transforms match half-line boundary values

**Remember:** Integrating on \[0,∞) against sin(ωt) or cos(ωt) picks out f(0) or f′(0) cleanly, solving half-line PDEs.

*True by definition.* Rank \#11180. MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)), 35C15. arXiv math.CA, math.AP. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Fourier sine and cosine transforms of f on \[0,∞) are F<sub>s</sub>(ω) = √(2/π) ∫₀<sup>∞</sup> f(t) sin(ωt) dt and F<sub>c</sub>(ω) = √(2/π) ∫₀<sup>∞</sup> f(t) cos(ωt) dt, matching odd and even extensions of f to ℝ.

**Problem.** For decaying smooth f, the sine transform sends f″ to −ω²F<sub>s</sub>(ω) + √(2/π)ωf(0) and the cosine transform sends f″ to −ω²F<sub>c</sub>(ω) − √(2/π)f′(0), turning half-line Dirichlet and Neumann BVPs into algebra.

**How the definition helps.** Integrating by parts twice evaluates sin(0) = 0 and sin′(0) = 1 for the sine transform, isolating f(0) alone, while cos(0) = 1 and cos′(0) = 0 isolate f′(0) alone for the cosine transform (our own). Each transform is also its own inverse on L²(0,∞) (our own).

**Wikipedia:** [Sine and cosine transforms](https://en.wikipedia.org/wiki/Sine_and_cosine_transforms). It says: “the Fourier sine and cosine transforms are integral equations that decompose arbitrary functions into a sum of sine waves representing the odd component of the function plus cosine waves representing the even component of the function.”

**Sources:**

- I. N. Sneddon, The Use of Integral Transforms (1972)

### Rescaling Laplace integrals links time-zero limits to infinity

**Remember:** Substituting u = st turns sF(s) into ∫ f(u/s)e⁻ᵘ du, reading off initial and final values from s → ∞ and s → 0⁺.

*True by definition.* Rank \#12396. MSC 44A10 (Laplace transform). arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a one-sided Laplace transform F(s) = ∫₀<sup>∞</sup> f(t)e⁻ˢᵗ dt, the rescaled product sF(s) = ∫₀<sup>∞</sup> f(u/s)e⁻ᵘ du averages f at scale 1/s against the unit exponential density e⁻ᵘ.

**Problem.** If f has exponential order and lim<sub>t→0⁺</sub> f(t) exists, then lim<sub>s→∞</sub> sF(s) = lim<sub>t→0⁺</sub> f(t); if f is bounded and lim<sub>t→∞</sub> f(t) exists, then lim<sub>s→0⁺</sub> sF(s) = lim<sub>t→∞</sub> f(t).

**How the definition helps.** Because e⁻ᵘ integrates to 1 on \[0,∞), sending s → ∞ shrinks u/s → 0⁺ inside the integral, while sending s → 0⁺ pushes u/s → ∞ (our own). The exponential-order or boundedness assumption supplies an integrable majorant so dominated convergence passes the limit inside (our own).

**Wikipedia:** [Initial value theorem](https://en.wikipedia.org/wiki/Initial_value_theorem). It says: “If f is bounded on (0,∞) (or if just f(t)=O(eᶜᵗ)) and lim<sub>t→0⁺</sub> f(t) exists then the initial value theorem says lim<sub>t→0</sub> f(t) = lim<sub>s→∞</sub> sF(s).”

**Sources:**

- G. Doetsch, Introduction to the Theory and Application of the Laplace Transformation (1974)

### Hyperplane pushforwards give the Fourier slice theorem

**Remember:** Defining Radon data as the pushforward along x ↦ x·θ makes its 1D Fourier transform the slice f̂(rθ).

*True by definition.* Rank \#1090. MSC 44A12 (Radon transform), 45Q05, 43A32. arXiv math.CA, math.AP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a unit vector θ, the Radon transform of an integrable f on ℝⁿ in direction θ is a function on the line. It is the density of the mass f(x) dx pushed onto the line by x ↦ x·θ. For almost every s this density equals the integral of f over the hyperplane x·θ = s.

**Problem.** For integrable f and a unit vector θ, the one-variable Fourier transform of the Radon transform in direction θ at r equals f̂(rθ).

**How the definition helps.** Pushing mass forward preserves the integral of every function of x·θ, including the Fourier exponential, which gives the slice formula (our own). Both transforms must use the same exponential convention, and Fubini's theorem identifies the density with the hyperplane integrals (our own).

**nLab:** [Radon transform](https://ncatlab.org/nlab/show/Radon+transform). It says: “It corresponds to pull-push through the incidence correspondence of points and hyperplanes.”

**Wikipedia:** [Projection-slice theorem](https://en.wikipedia.org/wiki/Projection-slice_theorem). It says: “Take that same function, but do a two-dimensional Fourier transform first, and then slice the function through its origin, parallel to the projection line.”

**Sources:** none listed.

### Formal Z-transforms solve recurrences algebraically

**Remember:** Packing a causal sequence into ∑ x\[n\]wⁿ turns delays into powers of w, solving recurrences by division.

*True by definition.* Rank \#2539. MSC 44A55 (Discrete operational calculus). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a sequence x vanishing at negative indices, the formal Z-transform is the power series X(w) = ∑ x\[n\]wⁿ over n ≥ 0. Here w stands for 1/z, and no convergence is needed.

**Problem.** Let g vanish at negative indices, with formal Z-transform G, and let a₁,…,aₘ be constants, with j running from 1 to m in each sum. The recurrence x\[n\] − ∑ⱼ aⱼx\[n−j\] = g\[n\] for n ≥ 0 has one solution vanishing at negative indices, with formal Z-transform G(w)/(1−∑ⱼaⱼwʲ).

**How the definition helps.** A delay by j steps multiplies the series by wʲ, so the recurrence becomes (1 − ∑ aⱼwʲ)X(w) = G(w), one multiplication by a polynomial (our own). That polynomial has constant term one, so it has a unique formal reciprocal, built one coefficient at a time (our own). Analytic convergence needs separate growth estimates (our own).

**Wikipedia:** [Z-transform](https://en.wikipedia.org/wiki/Z-transform). It says: “the formal power series X(z)”

**Sources:** none listed.

### Bounded support ensures Hausdorff moment uniqueness

**Remember:** Confining a measure to a compact interval lets Weierstrass polynomials pin it down from its moments.

*Rules out counterexamples.* Rank \#2923. MSC 44A60 (Moment problems). arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The moments of a measure on ℝ are its integrals of 1, t, t², and so on. The Hausdorff moment problem asks for a finite positive measure on a fixed closed bounded interval with a given sequence of moments.

**Problem.** A solvable Hausdorff moment problem has exactly one solution. The same conclusion need not hold on the nonnegative half-line.

**How the definition helps.** The moments fix the integral of every polynomial, and on a closed bounded interval polynomials approximate every continuous function uniformly, by the Weierstrass approximation theorem. So two solutions agree on all continuous functions, and these integrals determine a finite measure (our own). On the half-line this fails: a lognormal distribution shares its moments with other distributions.

**Wikipedia:** [Moment problem](https://en.wikipedia.org/wiki/Moment_problem). It says: “The uniqueness of μ in the Hausdorff moment problem follows from the Weierstrass approximation theorem”

**Sources:** none listed.

### Power-kernel convolutions make fractional integration a semigroup

**Remember:** Defining Iᵅf as convolution with tᵅ⁻¹/Γ(α) turns the fractional semigroup law IᵅIᵝ = Iᵅ⁺ᵝ into s⁻ᵅ·s⁻ᵝ = s⁻ᵅ⁻ᵝ.

*True by definition.* Rank \#4381. MSC 44A35 (Convolution as an integral transform), 26A33, 47G20. arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For α &gt; 0, the Riemann–Liouville fractional integral of f on \[0,∞) is (Iᵅf)(t) = (1/Γ(α)) ∫₀ᵗ (t − τ)ᵅ⁻¹f(τ) dτ, the causal convolution of f with tᵅ⁻¹/Γ(α).

**Problem.** For integer α = n, Iⁿf is the n-fold antiderivative of f, and for all α, β &gt; 0 and locally integrable f, Iᵅ(Iᵝf) = Iᵅ⁺ᵝf.

**How the definition helps.** By Cauchy's repeated-integration formula, the kernel (t − τ)ⁿ⁻¹/(n − 1)! matches n-fold integration (our own). For general α, β &gt; 0, convolving tᵅ⁻¹/Γ(α) with tᵝ⁻¹/Γ(β) yields B(α,β)/(Γ(α)Γ(β)) tᵅ⁺ᵝ⁻¹ = tᵅ⁺ᵝ⁻¹/Γ(α + β) directly, giving the semigroup law (our own).

**Wikipedia:** [Riemann–Liouville integral](https://en.wikipedia.org/wiki/Riemann%E2%80%93Liouville_integral). It says: “The integral is a manner of generalization of the repeated antiderivative of f in the sense that for positive integer values of α, Iᵅ f is an iterated antiderivative of f of order α.”

**Sources:**

- S. G. Samko, A. A. Kilbas, and O. I. Marichev, Fractional Integrals and Derivatives (1993)

### Mellin transforms turn dilation into multiplication by a⁻ˢ

**Remember:** Integrating against the multiplicative character xˢ with Haar measure dx/x turns scaling f(ax) into a⁻ˢℳf(s).

*True by definition.* Rank \#5587. MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Mellin transform of f on the multiplicative group (0,∞) is (ℳf)(s) = ∫₀<sup>∞</sup> xˢ⁻¹f(x) dx = ∫₀<sup>∞</sup> f(x) xˢ (dx/x), defined on its strip of absolute convergence.

**Problem.** For any a &gt; 0, ℳ\[f(ax)\](s) = a⁻ˢ(ℳf)(s), and the scale-invariant Euler derivative x d/dx transforms into multiplication by −s.

**How the definition helps.** Substituting u = ax leaves the Haar measure dx/x invariant and pulls a⁻ˢ out of uˢ = (ax)ˢ (our own). Differentiating a⁻ˢ at a = 1 (or integrating by parts) sends x f′(x) straight to −s(ℳf)(s), reducing Euler-type differential equations to algebra (our own).

**Wikipedia:** [Mellin transform](https://en.wikipedia.org/wiki/Mellin_transform). It says: “Notice that dx/x is a Haar measure on the multiplicative group ℝ₊<sup>×</sup>, and x ↦ xˢ is a (generally non-unitary) multiplicative character.”

**Sources:**

- R. B. Paris and D. Kaminski, Asymptotics and Mellin–Barnes Integrals (2001)

### Laplace–Stieltjes integrals unite Laplace and Dirichlet series

**Remember:** Replacing f(t) dt by dα(t) in ∫₀<sup>∞</sup> e⁻ˢᵗ dα(t) puts Laplace transforms and Dirichlet series under one theory.

*True by definition.* Rank \#6779. MSC 44A10 (Laplace transform), 11M41, 40C10. arXiv math.CA, math.NT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For a function α of bounded variation on every finite interval \[0,T\], its Laplace–Stieltjes transform is ∫₀<sup>∞</sup> exp(−st) dα(t) wherever the improper Stieltjes integral converges.

**Problem.** Taking α(t) = ∫₀ᵗ f(u) du recovers the classical Laplace transform, while taking α to jump by aₙ at t = log n yields the Dirichlet series ∑ aₙn⁻ˢ, giving both a common abscissa and integration-by-parts formula.

**How the definition helps.** Every discrete sum ∑ aₙe⁻ˢλₙ is just integration against a step function α with jumps aₙ at λₙ (our own). Stieltjes integration by parts ∫₀<sup>T</sup> e⁻ˢᵗ dα(t) = e⁻ˢᵀα(T) + s ∫₀<sup>T</sup> e⁻ˢᵗα(t) dt then controls convergence half-planes and analyticity identically for sums and integrals (our own).

**Wikipedia:** [Laplace–Stieltjes transform](https://en.wikipedia.org/wiki/Laplace%E2%80%93Stieltjes_transform). It says: “The Laplace–Stieltjes transform, named for Pierre-Simon Laplace and Thomas Joannes Stieltjes, is an integral transform similar to the Laplace transform. For real-valued functions, it is the Laplace transform of a Stieltjes measure”

**Sources:**

- D. V. Widder, The Laplace Transform (1941)

### Z-transform annuli separate causal and stable discrete filters

**Remember:** Pairing ∑ x\[n\]z⁻ⁿ with its convergence annulus fixes x\[n\] uniquely and reads stability off \|z\| = 1.

*Rules out counterexamples.* Rank \#7725. MSC 44A55 (Discrete operational calculus), 94A12. arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The bilateral Z-transform pairs the Laurent series X(z) = ∑<sub>n∈ℤ</sub> x\[n\]z⁻ⁿ with its region of convergence (ROC), the annulus r₁ &lt; \|z\| &lt; r₂ where ∑ \|x\[n\]\|\|z\|⁻ⁿ &lt; ∞.

**Problem.** X(z) together with its ROC determines x\[n\] uniquely, and a linear shift-invariant filter with impulse response h is BIBO stable (∑ \|h\[n\]\| &lt; ∞) if and only if its ROC contains the unit circle \|z\| = 1.

**How the definition helps.** By Laurent series uniqueness, coefficients are recovered uniquely by contour integration around any circle in the ROC, whereas a rational formula like 1/(1 − az⁻¹) matches both causal aⁿu\[n\] (\|z\| &gt; \|a\|) and anti-causal −aⁿu\[−n − 1\] (\|z\| &lt; \|a\|) (our own). Setting \|z\| = 1 directly evaluates ∑ \|h\[n\]\| &lt; ∞, forcing all poles of a causal rational filter inside \|z\| &lt; 1 (our own).

**Wikipedia:** [Z-transform](https://en.wikipedia.org/wiki/Z-transform). It says: “The region of convergence (ROC) is the set of points in the complex plane for which the Z-transform summation absolutely converges”

**Sources:**

- A. V. Oppenheim and R. W. Schafer, Discrete-Time Signal Processing (1989)

### Windowed Fourier transforms embed signals isometrically in phase space

**Remember:** Fourier-transforming f(t)ḡ(t − τ) with a unit-norm window g makes V<sub>g</sub> an isometry from L²(ℝ) into L²(ℝ²).

*True by definition.* Rank \#9626. MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)), 42C15. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For a nonzero window g ∈ L²(ℝ), the short-time Fourier transform (STFT) is V<sub>g</sub> f(τ,ω) = (2π)⁻¹/² ∫ f(t)ḡ(t − τ)e⁻ⁱωᵗ dt.

**Problem.** For all f, h ∈ L²(ℝ), ⟨V<sub>g</sub> f, V<sub>g</sub> h⟩<sub>L²(ℝ²)</sub> = ‖g‖₂² ⟨f, h⟩<sub>L²(ℝ)</sub>, so V<sub>g</sub> is an isometry for ‖g‖₂ = 1 and inverts by integrating V<sub>g</sub> f(τ,ω) against g(t − τ)eⁱωᵗ.

**How the definition helps.** For each fixed τ, Plancherel's theorem in ω gives ∫ \|V<sub>g</sub> f(τ,ω)\|² dω = ∫ \|f(t)\|²\|g(t − τ)\|² dt (our own). Integrating over τ and applying Fubini's theorem factors out ∫ \|g(t − τ)\|² dτ = ‖g‖₂², proving the Moyal isometry and inversion formula immediately (our own).

**Wikipedia:** [Short-time Fourier transform](https://en.wikipedia.org/wiki/Short-time_Fourier_transform). It says: “The short-time Fourier transform (STFT) is a Fourier-related transform used to determine the sinusoidal frequency and phase content of local sections of a signal as it changes over time.”

**Sources:**

- K. Gröchenig, Foundations of Time-Frequency Analysis (2001)

### X-ray line integrals obey John's PDE and invert slice by slice

**Remember:** Integrating along lines in ℝⁿ (n ≥ 3) gives an overdetermined family obeying John's PDE and slice inversion.

*True by definition.* Rank \#9765. MSC 44A12 (Radon transform). arXiv math.CA, math.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The X-ray transform (Xf)(L) = ∫\_ℝ f(x₀ + tθ) dt integrates a compactly supported function f on ℝⁿ along every straight line L = {x₀ + tθ : t ∈ ℝ}.

**Problem.** For n ≥ 3, Xf can be inverted inside any single 2D plane using only lines lying in that plane, and in endpoint coordinates Xf satisfies the ultrahyperbolic John's equation.

**How the definition helps.** Restricting Xf to lines contained in a fixed 2D plane is literally the 2D Radon transform on that plane, giving immediate slice-by-slice inversion without needing all directions (our own). Because the line manifold has dimension 2n − 2 &gt; n, differentiating across endpoint variables gives symmetric second partials that cancel in John's PDE (our own).

**Wikipedia:** [X-ray transform](https://en.wikipedia.org/wiki/X-ray_transform). It says: “In higher dimensions, the X-ray transform of a function is defined by integrating over lines rather than over hyperplanes as in the Radon transform.”

**Sources:**

- F. John, The ultrahyperbolic differential equation with four independent variables (1938)

### Writing shifts as exp(hD) makes Taylor's theorem operational

**Remember:** Identifying the shift f(x + h) with exp(hD)f(x) turns finite differences Δ = eᴰ − 1 into power-series algebra.

*True by definition.* Rank \#10175. MSC 44A45 (Classical operational calculus), 39A70. arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The shift (translation) operator T<sub>h</sub> sends f(x) to f(x + h); operationally, it is encoded by the formal exponential series exp(hD) = ∑ (hⁿ/n!)Dⁿ where D = d/dx.

**Problem.** On every polynomial (and every entire function of exponential type), exp(hD)f(x) = f(x + h), so Δ = exp(D) − 1 and formal series like D = log(1 + Δ) hold as exact identities on polynomials.

**How the definition helps.** On monomials xⁿ, the binomial theorem gives (x + h)ⁿ = ∑ (hᵏ/k!)Dᵏ(xⁿ) = exp(hD)xⁿ, and linearity extends this to all polynomials (our own). Because D is nilpotent on polynomials of fixed degree, every power series in D or Δ terminates and obeys ordinary formal algebra (our own).

**Wikipedia:** [Shift operator](https://en.wikipedia.org/wiki/Shift_operator). It says: “which may be interpreted operationally through its formal Taylor expansion in t; and whose action on the monomial xⁿ is evident by the binomial theorem, and hence on all series in x, and so all functions f(x) as above. This, then, is a formal encoding of the Taylor expansion in Heaviside's calculus.”

**Sources:**

- C. Jordan, Calculus of Finite Differences (1939)

### Weierstrass smoothing equates Gaussian convolution with exp(D²/4)

**Remember:** Convolving f with the unit-time Gaussian heat kernel acts as exp(D²/4), sending Hermite polynomials Hₙ(x/2) to xⁿ.

*True by definition.* Rank \#10834. MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)), 44A35. arXiv math.CA, math.AP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Weierstrass transform of f on ℝ is (Wf)(x) = (4π)⁻¹/² ∫ f(y) exp(−(x − y)²/4) dy, the convolution of f with the unit-time heat kernel.

**Problem.** W maps initial data f to the heat-equation solution at time t = 1, acts on polynomials as the differential operator exp(D²/4), and maps each Hermite polynomial Hₙ(x/2) to xⁿ.

**How the definition helps.** The Gaussian kernel has Fourier transform exp(−ξ²), matching exp(D²/4) since D corresponds to iξ (our own). Expanding f(x − y) in Taylor series and integrating against the Gaussian moments gives W = ∑ D²ᵏ/(4ᵏk!) = exp(D²/4), whose formal inverse exp(−D²/4) sends xⁿ to Hₙ(x/2) (our own).

**Wikipedia:** [Weierstrass transform](https://en.wikipedia.org/wiki/Weierstrass_transform). It says: “If the function f describes the initial temperature at each point of an infinitely long rod that has constant thermal conductivity equal to 1, then the temperature distribution of the rod t = 1 time units later will be given by the function F.”

**Sources:**

- I. I. Hirschman and D. V. Widder, The Convolution Transform (1955)

### Backprojection transposes Radon hyperplane integration

**Remember:** Averaging hyperplane data over all hyperplanes through x swaps point-hyperplane sums to transpose Radon.

*True by definition. Confidence: medium.* Rank \#10972. MSC 44A12 (Radon transform). arXiv math.FA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The Radon transform Rf(θ,t) integrates f over the hyperplane x·θ = t, for unit normals θ. The backprojection Bg(x) averages g(θ, x·θ) over directions θ with uniform probability, so it collects g over exactly the hyperplanes through x (our own).

**Problem.** Let f and g be real, smooth and compactly supported. Then the integral of (Rf)g over offsets and uniformly distributed directions equals the integral of f·Bg over space.

**How the definition helps.** Both integrals sum f(x)g(θ,t) over the same pairs of a point and a hyperplane through it, in opposite orders (our own). For each θ, volume splits into the offset x·θ and volume on the perpendicular hyperplane, so Fubini's theorem gives equality (our own).

**nLab:** [Radon transform](https://ncatlab.org/nlab/show/Radon+transform). It says: “It corresponds to pull-push through the incidence correspondence of points and hyperplanes.”

**Sources:** none listed.

### Abel projections invert via a single half-order derivative

**Remember:** Substituting u = r² turns the chord projection F(y) = 2 ∫<sub>y</sub><sup>∞</sup> f(r)r(r² − y²)⁻¹/² dr into a half-order integral.

*True by definition.* Rank \#11412. MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)), 44A12. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Abel transform of a radial function f(r) is F(y) = 2 ∫<sub>y</sub><sup>∞</sup> f(r) r (r² − y²)⁻¹/² dr, the line-integral projection of the planar radial function x ↦ f(\|x\|) at offset y ≥ 0.

**Problem.** If f is smooth and decays faster than 1/r, then f(r) = −(1/π) ∫<sub>r</sub><sup>∞</sup> F′(y) (y² − r²)⁻¹/² dy.

**How the definition helps.** Setting u = r² and v = y² rewrites F as convolution with (u − v)⁻¹/², a Riemann–Liouville integral of order 1/2 (our own). Applying the same order-1/2 kernel a second time produces an order-1 integral via B(1/2, 1/2) = π, so differentiating once recovers f (our own).

**Wikipedia:** [Abel transform](https://en.wikipedia.org/wiki/Abel_transform). It says: “The Abel transform of a function f(r) is given by F(y) = 2 ∫<sub>y</sub><sup>∞</sup> f(r) r / √(r² − y²) dr. Assuming that f(r) drops to zero more quickly than 1/r, the inverse Abel transform is given by f(r) = −(1/π) ∫<sub>r</sub><sup>∞</sup> (dF/dy) dy / √(y² − r²).”

**Sources:**

- R. N. Bracewell, The Fourier Transform and Its Applications (2000)

### The Hartley kernel cos + sin is real and self-inverse

**Remember:** Using the real symmetric kernel cas(ωt) = cos(ωt) + sin(ωt) gives a real-valued transform that is its own inverse.

*True by definition.* Rank \#13103. MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Hartley transform of f on ℝ is (ℋf)(ω) = (1/√(2π)) ∫ f(t)(cos(ωt) + sin(ωt)) dt, using the real kernel cas(ωt) = cos(ωt) + sin(ωt).

**Problem.** On L²(ℝ), the Hartley transform maps real-valued functions to real-valued functions, is an isometry, and satisfies ℋ² = I.

**How the definition helps.** Splitting f into even and odd parts sends the even part through the cosine transform and the odd part through the sine transform, because cos is even and sin is odd (our own). Both cosine and sine transforms are real self-inverse L² isometries, so their sum ℋ is too (our own).

**Wikipedia:** [Hartley transform](https://en.wikipedia.org/wiki/Hartley_transform). It says: “Compared to the Fourier transform, the Hartley transform has the advantages of transforming real functions to real functions (as opposed to requiring complex numbers) and of being its own inverse.”

**Sources:**

- R. N. Bracewell, The Hartley Transform (1986)

### Completely monotone functions are positive Laplace transforms

**Remember:** Requiring (−1)ⁿf⁽ⁿ⁾(x) ≥ 0 on (0,∞) characterizes exactly the Laplace transforms of positive Borel measures.

*True by definition.* Rank \#1505. MSC 44A10 (Laplace transform), 44A60, 40E05. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A smooth function f on (0,∞) is completely monotone if (−1)ⁿf⁽ⁿ⁾(x) ≥ 0 for every x &gt; 0 and every integer n ≥ 0.

**Problem.** A function on (0,∞) is completely monotone if and only if it equals ∫₀<sup>∞</sup> exp(−xt) dμ(t) for a unique positive Borel measure μ on \[0,∞) (Bernstein–Widder theorem).

**How the definition helps.** Each exponential atom x ↦ exp(−xt) has (−1)ⁿ(d/dx)ⁿe⁻ˣᵗ = tⁿe⁻ˣᵗ ≥ 0, so positive mixtures are completely monotone by differentiation under the integral (our own). Conversely, the extreme rays of the convex cone of normalized completely monotone functions are precisely the exponentials (or Post–Widder gamma averages stay nonnegative), yielding μ (our own).

**Wikipedia:** [Bernstein's theorem on monotone functions](https://en.wikipedia.org/wiki/Bernstein%27s_theorem_on_monotone_functions). It says: “Bernstein's theorem, named after Sergei Bernstein, states that every real-valued function on the half-line \[0, ∞) that is completely monotone is a mixture of exponential functions or in more abstract language, that it is the Laplace transform of a positive Borel measure on \[0, ∞).”

**Sources:**

- S. Bernstein, Sur les fonctions absolument monotones (1929)
- D. V. Widder, The Laplace Transform (1941)

### Damped Fourier inversion yields Bromwich Laplace inversion

**Remember:** Reading F(c + iξ) as the Fourier transform of exp(−ct)f(t) makes vertical-line inversion pure Fourier.

*True by definition.* Rank \#1846. MSC 44A10 (Laplace transform). arXiv math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Laplace transform of a function f on the positive half-line is F(s) = ∫ exp(−st)f(t) dt over t ≥ 0. The damped function at a real c is exp(−ct)f(t), extended by zero to negative t.

**Problem.** Suppose the damped function at c and its Fourier transform are integrable. Then Fourier inversion of ξ ↦ F(c + iξ), followed by multiplication by exp(ct), recovers f at its continuity points.

**How the definition helps.** On the vertical line s = c + iξ, the Laplace transform is the Fourier transform in ξ of the damped function, with kernel exp(−iξt). Fourier inversion of the line data recovers exp(−ct)f(t) at continuity points, and multiplying by exp(ct) gives f (our own). The only work is the Fourier inversion theorem under the stated integrability (our own).

**nLab:** [Laplace transform](https://ncatlab.org/nlab/show/Laplace+transform). It says: “For imaginary numbers a, this is the Fourier transform.”

**Sources:** none listed.

### Frequency ramp filtering inverts Radon backprojection

**Remember:** Backprojecting Radon data acts as Fourier multiplier C/\|ξ\|ⁿ⁻¹, so multiplying by \|ξ\|ⁿ⁻¹ inverts it.

*Makes the theorem clean to state or prove.* Rank \#2167. MSC 44A12 (Radon transform), 45Q05. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Radon transform integrates a function over each hyperplane in ℝⁿ. Backprojection, its dual, sends hyperplane data to the function whose value at x is the average of the data over all hyperplanes through x.

**Problem.** Let f be smooth and rapidly decreasing on ℝⁿ, with n ≥ 2. Backprojecting its Radon transform multiplies the Fourier transform of f by C/\|ξ\|ⁿ⁻¹ at each frequency ξ ≠ 0, for a positive constant C.

**How the definition helps.** Backprojection after the Radon transform commutes with translations and rotations, so it is convolution with a radial kernel (our own). The kernel is a constant times 1/\|x\| (our own). The Fourier transform of 1/\|x\| on ℝⁿ is a constant times 1/\|ξ\|ⁿ⁻¹, which gives the multiplier (our own). Dividing by this multiplier recovers f by Fourier inversion.

**Wikipedia:** [Radon transform](https://en.wikipedia.org/wiki/Radon_transform). It says: “Explicit and computationally efficient inversion formulas for the Radon transform and its dual are available.”

**Sources:**

- [Sigurdur Helgason, The Radon Transform, second edition (1999)](https://doi.org/10.1007/978-1-4757-1463-0)

### Positive-semidefinite Hankel matrices characterize real-line moments

**Remember:** Packing moments into Hankel matrices H<sub>ij</sub> = m<sub>i+j</sub> turns real-line measure existence into Hₙ ⪰ 0.

*True by definition.* Rank \#2319. MSC 44A60 (Moment problems), 47A57. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a real sequence (mₙ)<sub>n≥0</sub>, the (n + 1) × (n + 1) Hankel matrix Hₙ has entries (Hₙ)<sub>ij</sub> = m<sub>i+j</sub>, representing the quadratic form ∑ cᵢcⱼm<sub>i+j</sub> = L(p²) on polynomials p(x) = ∑ cᵢxⁱ.

**Problem.** A real sequence (mₙ) is the moment sequence of some positive Borel measure μ on ℝ if and only if every Hankel matrix Hₙ is positive semidefinite (Hamburger's theorem).

**How the definition helps.** For any measure μ, ∑ cᵢcⱼm<sub>i+j</sub> = ∫ p(x)² dμ(x) ≥ 0 immediately (our own). Conversely, positive semidefiniteness makes ⟨p,q⟩ = L(pq̄) a pre-Hilbert inner product where multiplication by x is symmetric, and the spectral measure of a self-adjoint extension realizes all moments (our own).

**Wikipedia:** [Hamburger moment problem](https://en.wikipedia.org/wiki/Hamburger_moment_problem). It says: “such that the Hankel matrix is positive semidefinite. This is a necessary condition for a sequence to be a moment sequence and a sufficient condition for the existence of a positive measure.”

**Sources:**

- H. Hamburger, Über eine Erweiterung des Stieltjesschen Momentenproblems (1920)
- N. I. Akhiezer, The Classical Moment Problem (1965)

### Mellin transforms of theta series prove zeta's functional equation

**Remember:** Writing π⁻ˢ/²Γ(s/2)ζ(s) as the Mellin transform of (θ(t) − 1)/2 turns θ(1/t) = √t θ(t) into ξ(s) = ξ(1 − s).

*True by definition.* Rank \#3242. MSC 44A20 (Integral transforms of special functions), 11M06. arXiv math.NT, math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For Re s &gt; 1, the completed Riemann zeta function ξ(s) = π⁻ˢ/²Γ(s/2)ζ(s) equals the Mellin transform ∫₀<sup>∞</sup> tˢ/²⁻¹ ψ(t) dt of the theta tail ψ(t) = ∑<sub>n=1</sub><sup>∞</sup> exp(−πn²t) = (θ(t) − 1)/2.

**Problem.** The completed zeta function extends meromorphically to ℂ with simple poles only at s = 0 and s = 1, and satisfies the reflection symmetry ξ(s) = ξ(1 − s).

**How the definition helps.** Splitting ∫₀<sup>∞</sup> at t = 1 and substituting t ↦ 1/t on (0,1) applies Poisson summation θ(1/t) = √t θ(t) to rewrite ξ(s) as −1/s − 1/(1 − s) + ∫₁<sup>∞</sup> (tˢ/²⁻¹ + t⁽¹⁻ˢ⁾/²⁻¹)ψ(t) dt (our own). Because ψ(t) decays super-exponentially on \[1,∞), that integral is entire and visibly symmetric under s ↔︎ 1 − s (our own).

**Wikipedia:** [Riemann zeta function](https://en.wikipedia.org/wiki/Riemann_zeta_function). It says: “There are various expressions for the zeta function as Mellin transform-like integrals.”

**Sources:**

- B. Riemann, Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse (1859)

### Support-infimum additivity proves causal convolution has no zero divisors

**Remember:** Showing inf supp(f ∗ g) = inf supp(f) + inf supp(g) rules out zero divisors and validates Mikusiński quotients.

*True by definition.* Rank \#3687. MSC 44A35 (Convolution as an integral transform), 44A40, 45D05. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For locally integrable functions f and g supported on \[0,∞), the support infimum inf supp(f) is the earliest time t ≥ 0 such that f does not vanish almost everywhere on \[0, t + ε\] for any ε &gt; 0.

**Problem.** For compactly supported integrable f and g on \[0,∞), inf supp(f ∗ g) = inf supp(f) + inf supp(g); hence f ∗ g = 0 on \[0,∞) implies f = 0 or g = 0 (Titchmarsh convolution theorem).

**How the definition helps.** The inequality inf supp(f ∗ g) ≥ inf supp(f) + inf supp(g) is immediate from the integral limits (our own). Equality means the leading edges cannot cancel, which follows from the exponential-type growth of entire Laplace transforms (Phragmén–Lindelöf / Paley–Wiener) and proves the causal convolution ring is an integral domain (our own).

**Wikipedia:** [Titchmarsh convolution theorem](https://en.wikipedia.org/wiki/Titchmarsh_convolution_theorem). It says: “This theorem essentially states that the well-known inclusion supp(φ ∗ ψ) ⊂ supp(φ) + supp(ψ) is sharp at the boundary.”

**Sources:**

- E. C. Titchmarsh, The zeros of certain integral functions (1926)

### Mikusiński convolution quotients make integration invertible

**Remember:** Taking formal fractions in the causal convolution domain gives integration an inverse without transforms.

*True by definition.* Rank \#3822. MSC 44A40 (Calculus of Mikusi?ski and other operational calculi). arXiv math.CA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A convolution quotient is a formal quotient f/g of continuous functions on \[0,∞), with g not identically zero. Here the product is the convolution (f∗g)(t) = ∫₀ᵗ f(t − s)g(s) ds. As with fractions of integers, f/g = h/k when f∗k = h∗g, and products convolve numerators and denominators.

**Problem.** The constant function 1 has an inverse in the field of convolution quotients. Its product with that inverse is the unit, although no continuous function is a unit for convolution.

**How the definition helps.** In a field of fractions every nonzero element has an inverse, so the constant function 1, which represents integration, has one (our own). Titchmarsh’s theorem, that convolution has no zero divisors, makes the quotients well defined (our own). No continuous function is a unit, because every convolution vanishes at time zero (our own).

**Wikipedia:** [Convolution quotient](https://en.wikipedia.org/wiki/Convolution_quotient). It says: “a convolution quotient is to the operation of convolution as a quotient of integers is to multiplication”

**Sources:** none listed.

### Stieltjes imaginary parts recover measures via Poisson smoothing

**Remember:** Taking −Im G(x + iε)/π convolves μ with the Poisson kernel, recovering μ weakly as ε → 0⁺.

*True by definition.* Rank \#4002. MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)). arXiv math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Stieltjes transform of a finite positive measure μ on ℝ is G(z) = ∫ 1/(z − t) dμ(t), for nonreal z. For ε &gt; 0, set pε(x) = −Im G(x + iε)/π.

**Problem.** The measures with density pε approach μ as ε decreases to zero. This means their integrals against every continuous compactly supported function approach its integral against μ.

**How the definition helps.** The function pε is the convolution of μ with the Poisson kernel ε/(π(u² + ε²)), a probability density (our own). As ε decreases, the mass of this kernel leaves every set that stays away from zero. So the Poisson averages of a continuous compactly supported test function converge to it pointwise, with a uniform bound. Fubini’s theorem and bounded convergence then give convergence of the integrals against μ.

**Wikipedia:** [Stieltjes transformation](https://en.wikipedia.org/wiki/Stieltjes_transformation). It says: “the smaller the value of ε, the less smoothing is applied.”

**Sources:**

- [Matthew J. Colbrook, Computing Spectral Measures and Spectral Types (2021)](https://doi.org/10.1007/s00220-021-04072-4)

### Radial Fourier transforms make Hankel inversion immediate

**Remember:** Defining the Hankel transform as the radial profile of a d-D Fourier transform makes H² = I automatic.

*True by definition.* Rank \#5169. MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)), 45H05, 43A32. arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Fix an integer d ≥ 2, and let h be a profile on (0,∞) that is square-integrable against rᵈ⁻¹ dr. The radial function x ↦ h(\|x\|) on ℝᵈ has a unitary Fourier transform that is again radial. The radial Hankel transform of h is the profile of that Fourier transform.

**Problem.** Applying the radial Hankel transform twice returns every profile that is square-integrable against rᵈ⁻¹ dr.

**How the definition helps.** Applying the Fourier transform twice sends f(x) to f(−x), and a radial function is unchanged by x ↦ −x (our own). The remaining work is Fourier inversion on L² and the identification of the radial Fourier kernel with the Bessel formula (our own).

**Wikipedia:** [Hankel transform](https://en.wikipedia.org/wiki/Hankel_transform). It says: “The Hankel transform appears when one writes the multidimensional Fourier transform in hyperspherical coordinates”

**Paper or page:** [The Wˢ,ᵖ-boundedness of stationary wave operators for the Schrödinger operator with inverse-square potential](https://arxiv.org/abs/2110.01969v2). It says: “\\mathscr H<sub>\\nu k</sub>\\mathscr H{\\nu \_k}&amp; =I”

**Sources:** none listed.

### Positive-semidefinite Toeplitz matrices characterize circle moments

**Remember:** Packing Fourier data into Hermitian Toeplitz matrices T<sub>jk</sub> = c<sub>j−k</sub> tests circle measures by Tₙ ⪰ 0.

*True by definition.* Rank \#5316. MSC 44A60 (Moment problems), 42A82. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Given complex numbers (cₖ)<sub>k≥0</sub> with c₋ₖ = c̄ₖ, the (n + 1) × (n + 1) Hermitian Toeplitz matrix Tₙ has entries (Tₙ)<sub>jk</sub> = c<sub>j−k</sub>, representing the form ∑ aⱼāₖ c<sub>j−k</sub> on trigonometric polynomials.

**Problem.** The sequence (cₖ) consists of the Fourier–Stieltjes coefficients (1/2π) ∫₀<sup>2π</sup> e⁻ⁱᵏθ dσ(θ) of a unique positive measure on \[0,2π\] if and only if every Toeplitz matrix Tₙ is positive semidefinite.

**How the definition helps.** For any positive measure σ, ∑ aⱼāₖ c<sub>j−k</sub> = (1/2π) ∫ \|∑ aⱼe⁻ⁱʲθ\|² dσ(θ) ≥ 0 (our own). Conversely, Toeplitz positivity makes the shift operator an isometry on the induced Hilbert space whose unitary dilation gives the spectral measure on the unit circle (our own).

**Wikipedia:** [Trigonometric moment problem](https://en.wikipedia.org/wiki/Trigonometric_moment_problem). It says: “The trigonometric moment problem is solvable, that is, {cₖ} is a sequence of Fourier coefficients, if and only if the (n + 1) × (n + 1) Hermitian Toeplitz matrix”

**Sources:**

- N. I. Akhiezer, The Classical Moment Problem (1965)

### Logarithms transfer Plancherel isometry to Mellin transforms

**Remember:** Setting r = exp(x) turns the Mellin transform on a vertical line into a unitary Fourier transform.

*True by definition.* Rank \#5909. MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)). arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a function f on (0,∞) and a real number c, set g(x) = exp(cx)f(exp(x)). The normalized Mellin transform of f at c + iξ is the unitary Fourier transform of g at −ξ. So it is a Fourier transform after the substitution r = exp(x).

**Problem.** Suppose ∫₀<sup>∞</sup> \|f(r)\|² r²ᶜ dr/r is finite. Then the integral over ξ of the squared absolute value of the normalized Mellin transform at c + iξ equals this number.

**How the definition helps.** The substitution r = exp(x) turns the weighted integral of \|f\|² into ∫ \|g(x)\|² dx (our own). Plancherel’s theorem says the unitary Fourier transform keeps that integral (our own). On smooth compactly supported f, the same substitution matches this with the usual Mellin integral (our own).

**Paper or page:** [Well-Posedness and Regularity of the Heat Equation with Robin Boundary Conditions in the Two-Dimensional Wedge](https://arxiv.org/abs/2411.04651v2). It says: “For every $\\beta \\in \\mathbb {R}$ the map \\eqref{mellin-iso} is an isometric isomorphism.”

**Sources:**

- [Well-Posedness and Regularity of the Heat Equation with Robin Boundary Conditions in the Two-Dimensional Wedge](https://arxiv.org/abs/2411.04651v2)

### Shifted moment positivity characterizes Stieltjes support

**Remember:** Requiring L(p²) &gt; 0 and L(xp²) &gt; 0 on polynomials pins a moment measure to the nonnegative half-line.

*Rules out counterexamples.* Rank \#6511. MSC 44A60 (Moment problems). arXiv math.CA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** For a real sequence (mₙ) with m₀ = 1, let L be the linear map on real polynomials with L(xⁿ) = mₙ. The sequence passes the two Stieltjes tests when L(p²) &gt; 0 and L(xp²) &gt; 0 for every nonzero real polynomial p.

**Problem.** The sequence is the moment sequence of a probability measure with infinite support in \[0,∞) exactly when it passes the two Stieltjes tests.

**How the definition helps.** On \[0,∞) the functions p² and xp² are nonnegative and vanish at only finitely many points (our own). So the moments of a measure with infinite support in \[0,∞) pass both tests. Conversely, the two tests make the ordinary and shifted moment matrices positive definite (our own), and the Stieltjes existence theorem builds the measure from them. The uniform measure on \[−2,−1\] passes the first test but gives L(x) &lt; 0 (our own).

**Wikipedia:** [Stieltjes moment problem](https://en.wikipedia.org/wiki/Stieltjes_moment_problem). It says: “det(Δₙ) &gt; 0 and det(Δₙ⁽¹⁾) &gt; 0.”

**Sources:** none listed.

### Matching Hermite and monomial bases makes Bargmann unitary

**Remember:** Sending nth Hermite functions to zⁿ/√(n!) maps one orthonormal basis onto another, proving unitarity.

*True by definition.* Rank \#7114. MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)). arXiv math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Bargmann transform sends the nth normalized Hermite function to the monomial zⁿ/√(n!), for n ≥ 0, and extends linearly and continuously to L²(ℝ). The Bargmann–Fock space holds the entire functions that are square integrable for exp(−\|z\|²) dA(z)/π, where dA is area.

**Problem.** The Bargmann transform is a unitary map from L²(ℝ) onto the Bargmann–Fock space.

**How the definition helps.** The Hermite functions are an orthonormal basis of L²(ℝ), and the monomials zⁿ/√(n!) are an orthonormal basis of the Bargmann–Fock space (our own). So the transform sends one orthonormal basis onto another, keeps sums of squared coefficients, and maps onto the whole space (our own). The work is proving that both systems are complete and that the usual Gaussian integral formula acts this way on Hermite functions (our own).

**nLab:** [Bargmann-Segal transform](https://ncatlab.org/nlab/show/Bargmann-Segal+transform). It says: “The classical Bargmann-Segal transform is a unitary transformation from the Hilbert space of Lebesgue square integrable functions L²(ℝⁿ) to the Bargmann-Fock space of analytic functions with certain growth condition.”

**Sources:**

- [Valentine Bargmann, On a Hilbert space of analytic functions and an associated integral transform, part I (1961)](https://doi.org/10.1002/cpa.3160140303)

### Nonnegative differences characterize unit-interval moments

**Remember:** Iterated differences mₙ ↦ mₙ − mₙ₊₁ test moments against xⁿ(1−x)ᵏ, matching Bernstein positivity on \[0,1\].

*Rules out counterexamples.* Rank \#7269. MSC 44A60 (Moment problems). arXiv math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Hausdorff moment sequence is a sequence mₙ = ∫₀¹ xⁿ dμ, for n ≥ 0, with one finite positive measure μ on \[0,1\]. An iterated difference of a sequence applies the step mₙ ↦ mₙ − mₙ₊₁ a finite number of times.

**Problem.** A real sequence is a Hausdorff moment sequence exactly when all its iterated differences, including the sequence itself, have only nonnegative terms.

**How the definition helps.** Applying the difference step k times to a Hausdorff moment sequence gives ∫ xⁿ(1 − x)ᵏ dμ, which is nonnegative because x lies in \[0,1\] (our own). A unit mass at 2 has first difference 1 − 2 &lt; 0, so the interval matters (our own). The converse uses Bernstein polynomial approximation and the representation of positive linear functionals by measures (our own).

**Paper or page:** [Chapter 12: The moment problem on compact semi-algebraic sets (revised version)](https://arxiv.org/abs/2309.10052v1). It says: “s is a Hausdorff moment sequence on \[0, 1\]ᵈ.”

**Sources:**

- [Chapter 12: The moment problem on compact semi-algebraic sets (revised version)](https://arxiv.org/abs/2309.10052v1)
- [Felix Hausdorff, Summationsmethoden und Momentfolgen. I (1921)](https://doi.org/10.1007/BF01378337)

### Convergence strips distinguish two-sided Laplace signals

**Remember:** Pairing a two-sided Laplace formula with its convergence strip fixes a vertical line for Fourier uniqueness.

*Rules out counterexamples.* Rank \#8325. MSC 44A10 (Laplace transform). arXiv math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The two-sided Laplace transform of a measurable f on ℝ is the formula F(s) = ∫ exp(−st)f(t) dt together with its region of absolute convergence. This region consists of the complex s with ∫ \|exp(−st)f(t)\| dt finite, and it says which vertical lines carry valid data (our own).

**Problem.** If the two-sided Laplace transforms of f and g converge absolutely on one vertical line and agree there, then f = g almost everywhere. The formula 1/s alone admits two different inputs.

**How the definition helps.** On a vertical line Re s = c inside the region, F is the Fourier transform of exp(−ct)f(t), so Fourier uniqueness determines f almost everywhere (our own). The positive-time unit step and minus the negative-time unit step both give 1/s, on the opposite half-planes Re s &gt; 0 and Re s &lt; 0 (our own).

**Wikipedia:** [Laplace transform](https://en.wikipedia.org/wiki/Laplace_transform). It says: “In the two-sided case, it is sometimes called the strip of absolute convergence.”

**Sources:** none listed.

### Radon offset moments obey Helgason–Ludwig polynomial constraints

**Remember:** Since t = x·θ on each slice, integrating tᵏ Rf(θ,t) yields a degree-k homogeneous polynomial in θ.

*True by definition.* Rank \#8488. MSC 44A12 (Radon transform). arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Radon transform Rf(θ,t) integrates f over the hyperplane x · θ = t, where θ is a unit normal and t is a signed offset. So on that slice the offset t equals the dot product x · θ.

**Problem.** Let f be smooth and rapidly decreasing on ℝⁿ, and let k ≥ 0 be an integer. Then the integral of tᵏRf(θ,t) over t is a homogeneous polynomial of degree k in θ, so the zeroth moment is constant.

**How the definition helps.** On each slice tᵏ equals (x·θ)ᵏ, so integrating tᵏRf(θ,t) over t gives the integral of (x·θ)ᵏf(x) over ℝⁿ (our own). This integral is a homogeneous polynomial of degree k in θ. For n ≥ 2, the function θ₁² exp(−t²) is unchanged under (θ,t) ↦ (−θ,−t) but has a nonconstant zeroth moment, so it is not Radon data (our own).

**Wikipedia:** [Radon transform](https://en.wikipedia.org/wiki/Radon_transform). It says: “There are also conditions on the moments of the Radon transform.”

**Sources:** none listed.

### Exponential moments ensure uniqueness via strip analyticity

**Remember:** Finite ∫ exp(ε\|x\|) dμ makes the Laplace transform analytic on a strip, fixing it from its moments at 0.

*Rules out counterexamples.* Rank \#8625. MSC 44A60 (Moment problems), 44A10. arXiv math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A probability measure μ on ℝ has an exponential moment if ∫ exp(ε\|x\|) dμ(x) is finite for some ε &gt; 0.

**Problem.** If a probability measure on ℝ has an exponential moment, its nonnegative integer moments determine it among all probability measures on ℝ.

**How the definition helps.** An exponential moment makes ∫ exp(zx) dμ(x) analytic on the strip \|Re z\| &lt; ε, with Taylor coefficients at zero given by the moments (our own). A measure with the same moments also integrates cosh(εx), by monotone convergence, so its transform is analytic there with the same Taylor series (our own). Analytic continuation makes the two transforms agree on the imaginary axis, and Fourier uniqueness identifies the laws. Without an exponential moment this fails: the lognormal law shares all its moments with other laws.

**Wikipedia:** [Log-normal distribution](https://en.wikipedia.org/wiki/Log-normal_distribution). It says: “However, the log-normal distribution is not determined by its moments.”

**Sources:**

- [C. C. Heyde, On a Property of the Lognormal Distribution (1963)](https://doi.org/10.1111/j.2517-6161.1963.tb00521.x)

### Orthogonal polynomials turn multiplication by x into a Jacobi matrix

**Remember:** Gram–Schmidt orthonormalizing 1, x, x², … in L²(μ) makes multiplication by x a tridiagonal symmetric Jacobi matrix.

*True by definition.* Rank \#9379. MSC 44A60 (Moment problems), 42C05, 39A27. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Given a positive Borel measure μ with finite moments and infinite support, Gram–Schmidt orthogonalization of 1, x, x², … yields orthonormal polynomials (pₙ), in which multiplication by x acts as an infinite symmetric tridiagonal Jacobi matrix J.

**Problem.** The polynomials satisfy a three-term recurrence x pₙ = aₙpₙ₊₁ + bₙpₙ + aₙ₋₁pₙ₋₁, and the Hamburger moment problem is determinate if and only if J is essentially self-adjoint.

**How the definition helps.** Because deg(x pₙ) = n + 1, x pₙ is orthogonal to every pₖ with k &lt; n − 1, since x pₖ has degree ≤ n − 1 (our own). Symmetry ⟨x pₙ, pₖ⟩ = ⟨pₙ, x pₖ⟩ therefore kills every entry outside the three main diagonals, reducing moment uniqueness to spectral self-adjointness of J (our own).

**Wikipedia:** [Jacobi operator](https://en.wikipedia.org/wiki/Jacobi_operator). It says: “A Jacobi operator, also known as Jacobi matrix, is a symmetric linear operator acting on sequences which is given by an infinite tridiagonal matrix. It is commonly used to specify systems of orthonormal polynomials over a finite, positive Borel measure.”

**Sources:**

- B. Simon, The classical moment problem as a self-adjoint finite difference operator (1998)

### Tube domains host multivariate Laplace transforms of cone data

**Remember:** Extending Re z across a convex cone Γ builds a tube domain whose Hardy space is the Laplace image of dual-cone L².

*True by definition.* Rank \#10440. MSC 44A30 (Multiple integral transforms), 32A35. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A tube domain over an open convex cone Γ ⊂ ℝⁿ is T\_Γ = {x + iy ∈ ℂⁿ : y ∈ Γ}, and the multivariate Fourier–Laplace transform F(z) = ∫<sub>Γ\*</sub> eⁱᶻ·ᵗ f(t) dt integrates over the dual cone Γ\* = {t : t·y ≥ 0 for all y ∈ Γ}.

**Problem.** A holomorphic function F on T\_Γ belongs to the tube Hardy space H²(T\_Γ) if and only if F is the Fourier–Laplace transform of an L² function supported in the dual cone Γ\* (Paley–Wiener theorem on tubes).

**How the definition helps.** Because t·y ≥ 0 on Γ\* × Γ, the factor exp(−t·y) damps the integral on every slice y ∈ Γ, making F holomorphic with uniform L² bounds by Plancherel (our own). Conversely, uniform L² bounds on slices force the inverse Fourier transform to vanish outside Γ\* (our own).

**Wikipedia:** [Tube domain](https://en.wikipedia.org/wiki/Tube_domain). It says: “Tube domains are domains of the Laplace transform of a function of several real variables (see multidimensional Laplace transform). Hardy spaces on tubes can be defined in a manner in which a version of the Paley–Wiener theorem from one variable continues to hold”

**Sources:**

- E. M. Stein and G. Weiss, Introduction to Fourier Analysis on Euclidean Spaces (1971)

### Carleman's divergent-sum test guarantees moment determinacy

**Remember:** Requiring ∑ m<sub>2n</sub><sup>−1/(2n)</sup> = ∞ caps moment growth enough to force Hamburger uniqueness.

*Rules out counterexamples.* Rank \#10581. MSC 44A60 (Moment problems). arXiv math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A real moment sequence (mₙ) satisfies Carleman's condition when ∑<sub>n=1</sub><sup>∞</sup> m<sub>2n</sub><sup>−1/(2n)</sup> = ∞ (or ∑ mₙ<sup>−1/(2n)</sup> = ∞ for the Stieltjes half-line problem).

**Problem.** If a positive measure μ on ℝ satisfies Carleman's condition, then μ is the unique positive measure with those moments, even when μ lacks finite exponential moments.

**How the definition helps.** Carleman's divergence criterion controls the growth of the derivatives of the Fourier transform, placing it in a Denjoy–Carleman quasi-analytic class where all derivatives at 0 determine the function uniquely (our own). Equivalently, it forces the associated Jacobi matrix to be essentially self-adjoint (our own).

**Wikipedia:** [Carleman's condition](https://en.wikipedia.org/wiki/Carleman%27s_condition). It says: “Carleman's condition gives a sufficient condition for the determinacy of the moment problem. That is, if a measure μ satisfies Carleman's condition, there is no other measure ν having the same moments as μ.”

**Sources:**

- N. I. Akhiezer, The Classical Moment Problem (1965)

### Gamma averages invert Laplace transforms on the real axis

**Remember:** Integrating f against sharply peaked gamma densities turns Laplace derivatives at n/t into point limits.

*True by definition.* Rank \#11796. MSC 44A10 (Laplace transform). arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Fix t &gt; 0 and n ≥ 1. The gamma average Aₙ(t) of f is its integral against the probability density proportional to uⁿexp(−nu/t) on u ≥ 0.

**Problem.** For bounded continuous f on u ≥ 0, Aₙ(t) tends to f(t) as n grows. This average equals (−1)ⁿ(n/t)ⁿ⁺¹/n! times the nth derivative at n/t of the Laplace transform F of f.

**How the definition helps.** The density has mean (n+1)t/n → t and variance (n+1)t²/n² → 0, so Chebyshev's inequality makes its mass outside any neighbourhood of t small (our own). Continuity of f controls the error near t, and boundedness controls the rest. Differentiating under the integral gives the derivative formula.

**Paper or page:** [Multidimensional vector-valued Laplace transform and applications](https://arxiv.org/abs/2506.18909v1). It says: “Then the following Post-Widder inversion formula holds”

**Sources:**

- [Multidimensional vector-valued Laplace transform and applications](https://arxiv.org/abs/2506.18909v1)

### Evenness makes the spherical Funk transform injective

**Remember:** Great circles kill all odd sphere functions, leaving even spherical harmonics where Funk eigenvalues never vanish.

*Rules out counterexamples.* Rank \#11888. MSC 44A12 (Radon transform). arXiv math.FA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Funk transform integrates a function on the unit sphere in ℝ³ over each great circle. A function on the sphere is even if its values agree at opposite points, and odd if they are negatives.

**Problem.** The Funk transform is injective on even continuous functions. On all continuous functions its null space consists of the odd functions.

**How the definition helps.** Each great circle contains the opposite of each of its points, so odd functions cancel on it and lie in the null space (our own). An even function is a sum of spherical harmonics of even degree, the sphere's analogues of Fourier modes. In even degree n the Funk transform multiplies by a constant times the Legendre value Pₙ(0), which is never zero (our own). So the null space contains no nonzero even function, and it consists of the odd functions.

**Wikipedia:** [Funk transform](https://en.wikipedia.org/wiki/Funk_transform). It says: “The Funk transform annihilates all odd functions, and so it is natural to confine attention to the case when ƒ is even.”

**Sources:** none listed.

### Hermite phases make fractional Fourier orders additive

**Remember:** Multiplying nth Hermite modes by exp(−iπαn/2) makes fractional Fourier transforms a unitary group.

*True by definition.* Rank \#12148. MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)). arXiv math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The fractional Fourier transform of real order α acts on L²(ℝ) through the normalized Hermite basis, indexed by n ≥ 0. It multiplies the coefficient of the nth Hermite function by exp(−iπαn/2).

**Problem.** Each fractional Fourier transform is unitary, and composing the orders α and β gives the order α + β. Order one gives the unitary Fourier transform with kernel exp(−ixξ)/√(2π).

**How the definition helps.** Every order is diagonal in the same basis, so the phases multiply and the orders add (our own). Each phase has absolute value one, so each transform is unitary. Order one matches the Fourier transform because the nth Hermite function is a Fourier eigenfunction with eigenvalue (−i)ⁿ = exp(−iπn/2) (our own).

**Paper or page:** [Fractional Fourier transforms, harmonic oscillator propagators and Strichartz estimates on Pilipovic and modulation spaces](https://arxiv.org/abs/2111.09575v5). It says: “𝓕ᵨ₁ ∘ 𝓕ᵨ₂ = 𝓕ᵨ₁₊ᵨ₂”

**Sources:**

- [Fractional Fourier transforms, harmonic oscillator propagators and Strichartz estimates on Pilipovic and modulation spaces](https://arxiv.org/abs/2111.09575v5)

### Zero extension absorbs initial values into distributions

**Remember:** Extending f by zero to t &lt; 0 packs f(0) into a Dirac jump so distributional derivatives multiply by s.

*True by definition.* Rank \#12329. MSC 44A10 (Laplace transform), 44A45. arXiv math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The zero extension of a function f on \[0,∞) equals f for t ≥ 0 and zero for t &lt; 0. The distributional derivative of a function g pairs with a test function φ to give −∫gφ′.

**Problem.** Assume f is continuously differentiable on \[0,∞) and \|f(t)\| + \|f′(t)\| ≤ M exp(ωt). For Re s &gt; ω, the Laplace transform of the distributional derivative of the zero extension equals s times the Laplace transform of f.

**How the definition helps.** Pairing with exp(−st) moves the derivative onto the exponential, which gives the factor s (our own). Equivalently, the distributional derivative is f′ on t &gt; 0 plus a point mass of weight f(0) at zero (our own). The point mass adds f(0) to the usual transform sF − f(0) of f′ (our own). Justifying the pairing with the exponential, which lacks compact support, needs cutoffs and the growth bound (our own).

**Paper or page:** [Laplace Transform of Derivative](https://proofwiki.org/wiki/Laplace_Transform_of_Derivative). It says: “ℒ(f′(t)) = sℒ(f(t)) − f(0)”

**Sources:** none listed.

### Linear canonical transforms encode phase-space symmetries as SL(2,ℝ)

**Remember:** Indexing quadratic-phase integral kernels by SL(2,ℝ) matrices turns transform composition into 2×2 matrix products.

*True by definition.* Rank \#12716. MSC 44A05 (General integral transforms), 44A15. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A linear canonical transform (LCT) associated with M = (a,b; c,d) ∈ SL(2,ℝ) (with b ≠ 0) integrates f(t) against the quadratic-phase kernel (2πib)⁻¹/² exp((i/2b)(at² − 2tu + du²)).

**Problem.** Composing LCTs for M₁ and M₂ gives (up to a metaplectic sign) the LCT for M₁M₂, unifying Fourier, fractional Fourier, Fresnel, chirp, and scaling transforms in one group representation.

**How the definition helps.** Completing the square in the Gaussian integral of two composed kernels directly evaluates the matrix product entries of M₁M₂ (our own). Geometrically, each LCT lifts the linear symplectic map M on the time-frequency plane to the unitary metaplectic representation on L²(ℝ) (our own).

**Wikipedia:** [Linear canonical transformation](https://en.wikipedia.org/wiki/Linear_canonical_transformation). It says: “The LCT generalizes the Fourier, fractional Fourier, Laplace, Gauss–Weierstrass, Bargmann and the Fresnel transforms as particular cases.”

**Sources:**

- K. B. Wolf, Integral Transforms in Science and Engineering (1979)

### Compact support restores limited-angle Radon uniqueness

**Remember:** Compact support makes f̂ real analytic, so Fourier slices on any open angle wedge determine f uniquely.

*Rules out counterexamples. Confidence: medium.* Rank \#12892. MSC 44A12 (Radon transform). arXiv math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Limited-angle Radon data keep only the line integrals of a planar function whose unit normals lie in a fixed nonempty open arc shorter than a semicircle.

**Problem.** Limited-angle Radon data determine every smooth compactly supported function on the plane uniquely.

**How the definition helps.** A smooth function that vanishes outside a bounded set has a real analytic Fourier transform (our own). The Fourier slice theorem turns the measured line integrals into values of the Fourier transform on an open double wedge (our own). An analytic function is fixed by its values on an open set. Without compact support the result fails: a nonzero function whose Fourier transform is a smooth bump outside the double wedge has zero measured line integrals (our own).

**nLab:** [Radon transform](https://ncatlab.org/nlab/show/Radon+transform). It says: “The Radon transform converts between functions on ℝⁿ which are integrable on all hyperplanes and functions on the space of all hyperplanes of ℝⁿ.”

**Wikipedia:** [Projection-slice theorem](https://en.wikipedia.org/wiki/Projection-slice_theorem). It says: “F₁P₁ = S₁F₂.”

**Sources:** none listed.

### Logarithms transfer Young's inequality to Mellin convolution

**Remember:** Under u = log x, multiplicative convolution with measure dx/x becomes ordinary convolution on ℝ.

*True by definition.* Rank \#13029. MSC 44A35 (Convolution as an integral transform). arXiv math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Mellin convolution of functions f and g on (0,∞) is h(x) = ∫₀<sup>∞</sup> f(x/y)g(y) dy/y. Every norm here uses the measure dx/x on (0,∞).

**Problem.** Let p, q, r ∈ \[1,∞) satisfy 1/r = 1/p + 1/q − 1. For smooth f and g with compact support in (0,∞), the Mellin convolution h satisfies ‖h‖ᵣ ≤ ‖f‖ₚ‖g‖<sub>q</sub> in these norms.

**How the definition helps.** Under u = log x, dx/x becomes du and x/y becomes a difference, so Mellin convolution becomes ordinary convolution on ℝ (our own). All three norms are unchanged, so the statement is Young’s inequality for ordinary convolution on ℝ (our own).

**Paper or page:** [From Schwartz space to Mellin transform](https://arxiv.org/abs/2207.10706v1). It says: “Let p, q, r ∈ \[1, ∞) be such that 1/r = 1/p + 1/q − 1.”

**Sources:**

- [From Schwartz space to Mellin transform](https://arxiv.org/abs/2207.10706v1)

### Kernel subtraction extends Hilbert transforms to L∞

**Remember:** Adding 1/t for \|t\| &gt; 1 accelerates Cauchy kernel decay to 1/t², making bounded inputs integrable.

*Rules out counterexamples.* Rank \#13168. MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)). arXiv math.CA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The modified Hilbert transform of f at x is the principal value of ∫ f(t)(1/(x − t) + c(t)) dt/π over ℝ. Here c(t) = 1/t for \|t\| &gt; 1 and c(t) = 0 otherwise. The principal value omits \|t − x\| ≤ ε and lets ε decrease to zero.

**Problem.** For every bounded, locally Hölder continuous function f on ℝ, the modified Hilbert transform exists at every x.

**How the definition helps.** The added term c makes the kernel decay like 1/t² at infinity, so the tails are integrable for bounded f (our own). Near x the symmetric cut cancels f(x), and the Hölder bound makes the remainder integrable (our own). Without the correction, f(t) = tanh(t) at x = 0 gives an integrand like −1/\|t\| at both ends, so the integral diverges (our own).

**Wikipedia:** [Hilbert transform](https://en.wikipedia.org/wiki/Hilbert_transform). It says: “with u = sgn(x), the integral defining H(u) diverges almost everywhere to ±∞.”

**Sources:**

- [Charles Fefferman, Characterizations of bounded mean oscillation (1971)](https://doi.org/10.1090/S0002-9904-1971-12763-5)

### Product grids preserve multivariate Laplace uniqueness

**Remember:** Sampling on a Cartesian product of countable sequences lets Fubini reduce n-D uniqueness one axis at a time.

*Makes the theorem clean to state or prove.* Rank \#13456. MSC 44A30 (Multiple integral transforms). arXiv math.FA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A set of sample points is determining if the Laplace transform values there distinguish integrable functions up to equality almost everywhere. A product grid picks a countable sequence of complex numbers with positive real parts for each coordinate and takes every tuple with one entry from each sequence.

**Problem.** On a finite product of nonnegative half-lines, the grid is determining exactly when every coordinate sequence is determining on its half-line.

**How the definition helps.** On a grid one coordinate can vary while the others stay fixed, and the exponential weight factors, so Fubini’s theorem reduces uniqueness to one variable at a time (our own). Countability lets one discard a single null set at each step (our own). If one sequence fails, multiply its undetected function by a nonzero integrable function of the other variables (our own).

**Paper or page:** [Uniqueness sequences for multidimensional vector-valued Laplace transform](https://arxiv.org/abs/2510.17485v1). It says: “are the uniqueness sequences for the one-dimensional Laplace transform if and only if”

**Sources:**

- [Uniqueness sequences for multidimensional vector-valued Laplace transform](https://arxiv.org/abs/2510.17485v1)

### Mellin–Barnes integrals unify special functions in Meijer's G-class

**Remember:** Defining special functions as inverse Mellin integrals of Gamma ratios closes them under calculus and transforms.

*True by definition.* Rank \#12835. MSC 44A20 (Integral transforms of special functions), 33C60. arXiv math.CA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A Meijer G-function is an inverse Mellin–Barnes contour integral (1/2πi) ∫<sub>L</sub> R(s) zˢ ds where R(s) is a ratio of products of shifted gamma functions Γ(aⱼ − s) and Γ(bₖ + s).

**Problem.** Nearly all classical special functions (hypergeometric, Bessel, exponential, algebraic) are Meijer G-functions, and this class is closed under differentiation, indefinite integration, power scaling, and Laplace, Mellin, and Hankel transforms.

**How the definition helps.** Because Mellin transforms turn x d/dx into −s, multiplication by z<sup>ρ</sup> into shifting s, and standard integral transforms into multiplying the Mellin spectrum by Gamma factors, every one of these operations simply shifts parameters or appends Gamma factors inside R(s) (our own). Computing explicit closed forms reduces to residue sums (our own).

**Wikipedia:** [Meijer G-function](https://en.wikipedia.org/wiki/Meijer_G-function). It says: “With the modern definition, the majority of the established special functions can be represented in terms of the Meijer G-function. A notable property is the closure of the set of all G-functions not only under differentiation but also under indefinite integration.”

**Sources:**

- A. Erdélyi et al., Higher Transcendental Functions, Vol. 1 (1953)

### Compact support removes light-ray transform ambiguity

**Remember:** Light rays determine f̂ on the spacelike cone \|τ\| &lt; \|ξ\|, and compact support extends analytic f̂ everywhere.

*Rules out counterexamples.* Rank \#13447. MSC 44A12 (Radon transform). arXiv math.AP, math.CA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The light ray transform integrates a function on spacetime ℝ¹⁺ⁿ, with n ≥ 2, along every straight line that moves at unit spatial speed. A function has compact support if it vanishes outside a bounded set.

**Problem.** All light ray integrals together determine a smooth compactly supported function. The same data need not determine a smooth rapidly decreasing function.

**How the definition helps.** A function f with compact support has a real analytic Fourier transform, which is fixed by its values on any nonempty open set (our own). The light ray integrals give the Fourier transform of f at every time–space frequency (τ, ξ) with \|τ\| &lt; \|ξ\|, an open set (our own). For rapidly decreasing inputs this fails. A nonzero smooth frequency bump supported where \|τ\| &gt; \|ξ\| has a rapidly decreasing inverse Fourier transform with zero light ray integrals (our own).

**Paper or page:** [The Momentum Light Ray Transform](https://arxiv.org/abs/2510.18450v1). It says: “Let $n\\ge 2$, $m\\geq 0$, and $f<sup>(m)</sup>\\in C<sub>c</sub><sup>\\infty </sup>(\\mathbb {R}<sup>1+n</sup>;S<sup>m</sup>)$. Suppose that $ \\Tilde {L}<sup>m,m</sup>f<sup>(m)</sup>((t,x),\\omega )=0 \\quad \\forall \\omega \\in \\S <sup>n-1</sup>, (t,x) \\in \\mathbb {R}<sup>1+n</sup>,$ then\\begin{align\*}  f<sup>(m)</sup>&amp; =\\begin{cases}  i\_{g\_{\\frac{1}{c}}}f<sup>(m-2)</sup> \\quad \\mbox{for some} \\quad f<sup>(m-2)</sup> \\in C<sub>c</sub><sup>\\infty </sup>(\\mathbb {R}<sup>1+n</sup>;S<sup>m-2</sup>) \\quad \\mbox{when $m\\ge 2$,} \\\\ 0 \\hspace{1.4cm}\\quad \\mbox{when}\\quad m=0,1. \\end{cases}\\end{align\*}”

**Sources:**

- [The Momentum Light Ray Transform, Theorem 2 (2025)](https://arxiv.org/abs/2510.18450v1)

### Mehler–Fock transforms diagonalize the hyperbolic Laplacian

**Remember:** Integrating against conical Legendre kernels P<sub>iτ−1/2</sub>(x) on \[1,∞) turns (d/dx)((x² − 1)d/dx) into −(τ² + 1/4).

*True by definition.* Rank \#13484. MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)), 33C55, 45F10. arXiv math.CA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Mehler–Fock transform integrates f on \[1,∞) against the conical Legendre function P<sub>iτ−1/2</sub>(x), with inverse integrating over τ ≥ 0 against the spectral weight τ tanh(πτ) P<sub>iτ−1/2</sub>(x).

**Problem.** The Mehler–Fock transform diagonalizes the singular Legendre operator (d/dx)((x² − 1)d/dx) with eigenvalue −(τ² + 1/4), solving axisymmetric potential problems on cones, hyperboloids, and hyperbolic space.

**How the definition helps.** The conical functions P<sub>iτ−1/2</sub>(x) are the bounded eigenfunctions of Legendre's equation with index ν = iτ − 1/2, giving ν(ν + 1) = −(τ² + 1/4) (our own). Symmetry of the Sturm–Liouville operator turns differentiation into scalar multiplication under the transform (our own).

**Wikipedia:** [Mehler–Fock transform](https://en.wikipedia.org/wiki/Mehler%E2%80%93Fock_transform). It says: “It is given by F(x) = ∫₀<sup>∞</sup> P<sub>it−1/2</sub>(x)f(t) dt, (1 ≤ x ≤ ∞), where P is a Legendre function of the first kind. Under appropriate conditions, the following inversion formula holds: f(t) = t tanh(πt) ∫₁<sup>∞</sup> P<sub>it−1/2</sub>(x)F(x) dx”

**Sources:**

- I. N. Sneddon, The Use of Integral Transforms (1972)

### Positive backprojections transfer Radon Lᵖ bounds

**Remember:** Writing φᵖ⁻¹ as a positive hyperplane mixture turns Rφ ≤ Rψ straight into ‖φ‖ₚ ≤ ‖ψ‖ₚ by Hölder.

*True by definition.* Rank \#13503. MSC 44A12 (Radon transform). arXiv math.FA. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** Let Rh be the function that sends each hyperplane in ℝⁿ to the integral of h over it. A weight w has a positive backprojection if some nonnegative measure ν on hyperplanes gives ∫ wh dx = ∫ Rh dν for every measurable h ≥ 0. So integrals against w are positive combinations of hyperplane integrals (our own).

**Problem.** Let p &gt; 1, and let φ and ψ be continuous, even, nonnegative functions in both L¹ and Lᵖ on ℝⁿ. If Rφ ≤ Rψ on every hyperplane and φᵖ⁻¹ has a positive backprojection, then ‖φ‖ₚ ≤ ‖ψ‖ₚ.

**How the definition helps.** Take the measure ν for w = φᵖ⁻¹, so that ∫ φᵖ = ∫ Rφ dν ≤ ∫ Rψ dν = ∫ φᵖ⁻¹ψ (our own). Hölder’s inequality bounds the right side by ‖φ‖ₚᵖ⁻¹‖ψ‖ₚ, which gives the result (our own).

**Paper or page:** [Comparison Problems for Radon Transforms](https://arxiv.org/abs/2305.17796v1). It says: “if p &gt; 1 and φᵖ⁻¹ is an intersection function”

**Sources:**

- [Comparison Problems for Radon Transforms](https://arxiv.org/abs/2305.17796v1)

### Generalized Stieltjes products add transform orders

**Remember:** Allowing any order α in ∫ (z + t)⁻ᵅ dμ lets the Beta average express products as order α + β transforms.

*Makes the theorem clean to state or prove.* Rank \#13521. MSC 44A15 (Special integral transforms (Legendre, Hilbert, etc.)). arXiv math.CA. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** For α &gt; 0 and a finite positive measure μ on \[0,∞), the generalized Stieltjes transform of order α is ∫ (z + t)⁻ᵅ dμ(t), for z &gt; 0.

**Problem.** On positive real arguments, the product of two generalized Stieltjes transforms of finite positive measures is another such transform. Its order is the sum of the two orders.

**How the definition helps.** The beta integral writes (z + s)⁻ᵅ(z + t)⁻ᵝ as an average over u ∈ \[0,1\] of (z + us + (1 − u)t)⁻⁽ᵅ⁺ᵝ⁾ (our own). Integrating against both measures pushes this average forward to one finite positive measure on \[0,∞), whose transform of order α + β is the product (our own).

**Paper or page:** [To the theory of generalized Stieltjes transforms](https://arxiv.org/abs/2210.03474v2). It says: “If μ₁ and μ₂ are positive, then μ is positive too.”

**Sources:**

- [To the theory of generalized Stieltjes transforms](https://arxiv.org/abs/2210.03474v2)
