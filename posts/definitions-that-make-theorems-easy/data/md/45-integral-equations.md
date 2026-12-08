### Volterra integration limits give uniqueness at every coupling

**Remember:** A linear Volterra equation of the second kind on \[0,T\] is u(t) = f(t) + λ∫₀ᵗ K(t,s)u(s) ds, integrating only over past times s ≤ t.

*Rules out counterexamples.* MSC 45D05 (Volterra integral equations). arXiv math.CA, math.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A linear Volterra equation of the second kind on \[0,T\] is u(t) = f(t) + λ∫₀ᵗ K(t,s)u(s) ds. The integral at time t uses only past times s ≤ t.

**Problem.** Assume f is continuous on \[0,T\] and K is continuous for 0 ≤ s ≤ t ≤ T. Then for each scalar λ the Volterra equation has exactly one continuous solution.

**How the definition helps.** The nth power of the integral operator V integrates over ordered times s₁ ≤ … ≤ sₙ ≤ t, because each integral uses only past times (our own). So Vⁿ is bounded by (MT)ⁿ/n!, with M the maximum of \|K\| (our own). This factorial bound makes ∑ λⁿVⁿ converge for every λ, and its sum inverts I − λV (our own). For contrast, the fixed-limit equation u(x) − ∫₀¹ u(y) dy = 0 has every constant as a solution (our own).

**Wikipedia:** [Volterra integral equation](https://en.wikipedia.org/wiki/Volterra_integral_equation). It says: “A linear Volterra equation of the second kind is x(t) = f(t) + ∫ₐᵗ K(t,s)x(s) ds.”

**Paper or page:** [The Non-zonal Rossby-Haurwitz Solutions of the 2D Euler Equations on a Rotating Ellipsoid](https://arxiv.org/abs/2310.17854v1). It says: “Then the unique solution g ∈ C(\[−π/2, 0\]) of the Volterra integral equation”

**Sources:** none listed.

### Finite-rank Fredholm series terminate

**Remember:** A separable kernel K of rank ≤ r on J×J is ∑ⱼ₌₁ʳ aⱼ(x)bⱼ(y), and the Fredholm determinant of I − λK has λⁿ coefficient (−1)ⁿ/n! times ∫ det\[K(xᵢ,xⱼ)\] over Jⁿ.

*True by definition.* MSC 45B05 (Fredholm integral equations). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A kernel K on J×J is separable of rank at most r if K(x,y) = ∑ⱼ₌₁ʳ aⱼ(x)bⱼ(y) for functions aⱼ and bⱼ on J. The Fredholm determinant of I − λK is the power series in λ whose λⁿ coefficient is (−1)ⁿ/n! times the integral of det\[K(xᵢ,xⱼ)\] over Jⁿ.

**Problem.** For a continuous separable kernel of rank at most r on a compact interval, the Fredholm determinant is a polynomial of degree at most r.

**How the definition helps.** The n×n matrix \[K(xᵢ,xⱼ)\] is a sum of r matrices of rank at most one, so it has rank at most r (our own). For n &gt; r its determinant is zero, so the series stops at degree r (our own). Fredholm’s theorem says the zeros of this polynomial are the values of λ where the integral equation loses unique solvability (our own).

**nLab:** [Fredholm determinant](https://ncatlab.org/nlab/show/Fredholm+determinant). It says: “d is an entire function of λ such that d(λ) ≠ 0 iff the integral equation has a unique solution.”

**Sources:**

- [Ivar Fredholm, Sur une classe d’équations fonctionnelles (1903)](https://doi.org/10.1007/BF02421317)

### Positive kernels give convergent Mercer expansions

**Remember:** A continuous symmetric kernel K is positive definite if every finite sample matrix \[K(xᵢ,xⱼ)\] is positive semidefinite.

*Rules out counterexamples.* MSC 45C05 (Eigenvalue problems for integral equations), 45P05. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A continuous symmetric kernel K is positive definite if every matrix \[K(xᵢ,xⱼ)\] at finitely many points is positive semidefinite.

**Problem.** Let K be a continuous symmetric positive definite kernel on a closed bounded interval, with eigenvalues λₙ and orthonormal eigenfunctions φₙ of its integral operator. Then ∑ λₙφₙ(x)φₙ(y) converges absolutely and uniformly to K(x,y).

**How the definition helps.** Positive definiteness gives the integral operator nonnegative eigenvalues λₙ, so the diagonal partial sums of ∑ λₙφₙ(x)² increase (our own). They converge to K(x,x) (our own outline), and Dini’s theorem makes this uniform on the compact interval. Cauchy–Schwarz bounds each off-diagonal tail by the geometric mean of two diagonal tails. The quoted indefinite kernel shows that without positivity the expansion can fail to converge even pointwise.

**Paper or page:** [Extending Mercer's expansion to indefinite and asymmetric kernels](https://arxiv.org/abs/2409.16453v2). It says: “there exists a continuous symmetric indefinite kernel Kₚₜ: \[a, b\] × \[a, b\] → ℝ with a Mercer's expansion that does not converge pointwise.”

**Sources:**

- [Sungwoo Jeong, Alex Townsend. Extending Mercer's expansion to indefinite and asymmetric kernels](https://arxiv.org/abs/2409.16453v2)

### Resolvent kernels handle every forcing

**Remember:** A resolvent kernel for u + j ∗ u = g, where (j ∗ u)(t) = ∫₀ᵗ j(t − s)u(s) ds, is a function r satisfying r + j ∗ r = j independently of g.

*True by definition.* MSC 45D05 (Volterra integral equations). arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Write (j ∗ u)(t) = ∫₀ᵗ j(t − s)u(s) ds. A resolvent kernel for the equation u + j ∗ u = g is a function r with r + j ∗ r = j. It depends on j alone and not on g.

**Problem.** Assume j, r and g are integrable on every interval \[0,T\]. Then g − r ∗ g is the unique locally integrable solution up to equality almost everywhere.

**How the definition helps.** The identity j ∗ r = j − r shows both that g − r ∗ g solves the equation and that any solution u has j ∗ u = r ∗ g (our own). Both steps use only that convolution is associative and commutative.

**Paper or page:** [Comparison between the Cauchy problem and the scattering problem for the Landau damping in the Vlasov-HMF equation](https://arxiv.org/abs/2103.15932v2). It says: “The solution f is then given by f(t) = g(t) − r ∗ g(t).”

**Sources:** none listed.

### Finite parts differentiate Cauchy integrals

**Remember:** For smooth f on \[a,b\] and interior x, the x-derivative of the Cauchy principal value omitting (x−ε, x+ε) in ∫ f(t)/(t−x) dt as ε ↓ 0 is the Hadamard finite part of ∫ f(t)/(t−x)² dt.

*True by definition.* MSC 45E05 (Integral equations with kernels of Cauchy type), 46F10. arXiv math.CA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a smooth density f on \[a,b\] and an interior point x, the Cauchy principal value of ∫ f(t)/(t − x) dt is a limit. It integrates outside (x − ε, x + ε) and lets ε decrease to zero. The Hadamard finite part of ∫ f(t)/(t − x)² dt is the x-derivative of that principal value.

**Problem.** At each interior point x, the Hadamard finite part equals the limit of I(ε) − 2f(x)/ε as ε decreases to zero. Here I(ε) is the integral of f(t)/(t − x)² over \[a,b\] outside (x − ε, x + ε).

**How the definition helps.** Differentiating the cutoff integral in x gives I(ε) minus the endpoint term (f(x − ε) + f(x + ε))/ε (our own). By Taylor expansion the endpoint term is 2f(x)/ε + O(ε) (our own). Smoothness makes these derivatives converge locally uniformly in x, so the limit may be differentiated (our own).

**Wikipedia:** [Hadamard regularization](https://en.wikipedia.org/wiki/Hadamard_regularization). It says: “exists, then it may be differentiated with respect to x to obtain the Hadamard finite part integral as follows:”

**Sources:** none listed.

### Frequency halves invert Hilbert equations

**Remember:** On L²(ℝ), the Hilbert transform H acts in Fourier space by multiplying positive frequencies by −i and negative frequencies by i.

*True by definition.* MSC 45E05 (Integral equations with kernels of Cauchy type), 44A15. arXiv math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Hilbert transform H on L²(ℝ) multiplies the Fourier transform by −i on positive frequencies and by i on negative frequencies.

**Problem.** Let a and b be complex constants, and let I be the identity on L²(ℝ). Then aI + bH is invertible exactly when a − ib and a + ib are both nonzero.

**How the definition helps.** On the Fourier side, aI + bH multiplies by a − ib on positive frequencies and by a + ib on negative frequencies (our own). So it has a bounded inverse when both scalars are nonzero (our own). If one scalar is zero, the operator kills every function whose Fourier transform lives on that half-line (our own). The Fourier transform keeps the L² norm, so this multiplier picture is exact (our own).

**Wikipedia:** [Hilbert transform](https://en.wikipedia.org/wiki/Hilbert_transform). It says: “the phase of the negative frequency components of u(t) by +90°”

**Sources:** none listed.

### Total mass fixes Hilbert ambiguity

**Remember:** The finite Hilbert transform of w on (−1,1) is the principal value ∫ w(t)/(x − t) dt for x ∈ (−1,1), and the mass of w is ∫ w(t) dt over (−1,1).

*Rules out counterexamples.* MSC 45E05 (Integral equations with kernels of Cauchy type), 42A50. arXiv math.CA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The finite Hilbert transform of a density w on (−1,1) is the principal value of ∫ w(t)/(x − t) dt, for x in (−1,1). The mass of w is ∫ w(t) dt over (−1,1).

**Problem.** Fix an integer n ≥ 0, a real mass m, and a real polynomial g of degree at most n. Exactly one polynomial p of degree at most n+1 gives a density p(t)/√(1−t²) with mass m and finite Hilbert transform g.

**How the definition helps.** The finite Hilbert transform of 1/√(1 − t²) is zero, so it cannot see the constant term of p. In our own calculation, it sends a monic numerator of degree d ≥ 1 to a polynomial of degree d − 1 with leading coefficient −π. So g fixes every nonconstant coefficient of p. The mass then fixes the constant c, which adds πc to the mass.

**Paper or page:** [On the Local Regularity of the Hilbert Transform](https://arxiv.org/abs/2308.11947v3). It says: “p.v. ∫₋₁¹ 1/(√(1−t²) (x−t)) dt = 0 if \|x\|&lt;1,”

**Sources:** none listed.

### Sonine pairs invert convolution

**Remember:** Kernels k and h on (0,∞) form a Sonine pair when (k ∗ h)(t) = ∫₀ᵗ k(t − s)h(s) ds equals 1 almost everywhere.

*True by definition.* MSC 45E10 (Integral equations of the convolution type (Abel, Picard, Toeplitz and Wiener-Hopf type)). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Kernels k and h on (0,∞) form a Sonine pair if k ∗ h = 1 almost everywhere, where (k ∗ h)(t) = ∫₀ᵗ k(t − s)h(s) ds.

**Problem.** Let k and h form a Sonine pair, and let k, h and f be integrable on every interval \[0,T\]. Then differentiating the absolutely continuous representative of h ∗ (k ∗ f) recovers f almost everywhere.

**How the definition helps.** Associativity, justified by Fubini’s theorem, gives h ∗ (k ∗ f) = 1 ∗ f, the integral of f from 0 to t (our own). The Lebesgue differentiation theorem then returns f almost everywhere (our own).

**Paper or page:** [Trends, Directions for Further Research, and Some Open Problems of Fractional Calculus](https://arxiv.org/abs/2108.04241v1). It says: “\\begin{equation}   (\\mathbb {D}<sub>(k)</sub>\\,  \\mathbb {I}<sub>(\\kappa )</sub>\\,  f) (t) = f(t),\\  f\\in C<sub>-1</sub>(0,+\\infty ),\\  t&gt;0,\\end{equation}”

**Sources:** none listed.

### Squared radii simplify Abel inversion

**Remember:** For a radial function h of squared radius u = r², the Abel transform is Ah(v) = ∫ᵥ<sup>∞</sup> h(u)/√(u − v) du.

*True by definition.* MSC 45E10 (Integral equations of the convolution type (Abel, Picard, Toeplitz and Wiener-Hopf type)), 44A15. arXiv math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Write a radial profile h as a function of the squared radius u = r². Its Abel transform is Ah(v) = ∫ᵥ<sup>∞</sup> h(u)/√(u − v) du, a kernel that depends only on the difference u − v.

**Problem.** For smooth compactly supported h, applying A twice gives π times the integral of h over \[v,∞). Differentiating and multiplying by −1/π recovers h(v).

**How the definition helps.** By Fubini’s theorem, applying A twice gives the kernel ∫ dσ/√(σ(s − σ)) over 0 &lt; σ &lt; s, a beta integral equal to π (our own). So A²h(v) = π∫ᵥ<sup>∞</sup> h(u) du, and differentiating recovers h (our own). The squared-radius change of variable matches this kernel to the usual radial projection (our own).

**Wikipedia:** [Abel transform](https://en.wikipedia.org/wiki/Abel_transform). It says: “The Abel transform of a function f(r) is given by”

**Sources:** none listed.

### Exponential norms contract Volterra iteration

**Remember:** The exponentially weighted norm of continuous u on \[0,T\] is sup exp(−at)\|u(t)\| with a &gt; 0, discounting later times for Φ(u)(t) = f(t) + ∫₀ᵗ G(t,s,u(s)) ds.

*True by definition.* MSC 45G10 (Other nonlinear integral equations), 45D05, 47H09. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The exponentially weighted norm of a continuous function u on \[0,T\] is sup exp(−at)\|u(t)\|, with a &gt; 0, which discounts later times. We use it for the map Φ(u)(t) = f(t) + ∫₀ᵗ G(t,s,u(s)) ds.

**Problem.** Assume f and G are continuous and \|G(t,s,v) − G(t,s,w)\| ≤ L\|v − w\| whenever 0 ≤ s ≤ t ≤ T. If a &gt; L, iterating Φ from any continuous function converges geometrically to its unique fixed point.

**How the definition helps.** The weight turns the error at a past time s into the factor exp(−a(t − s)), whose integral over s is at most 1/a. With the Lipschitz bound, Φ is a contraction with factor L/a &lt; 1 in the weighted norm (our own). This norm is equivalent to the supremum norm, so the space is complete, and Banach’s fixed-point theorem applies.

**Wikipedia:** [Banach fixed-point theorem](https://en.wikipedia.org/wiki/Banach_fixed-point_theorem). It says: “the most difficult part is typically to define X properly so that T(X) ⊆ X.”

**Sources:**

- [Mihály Bessenyei and Zsolt Páles. Applications of the Bielecki renorming technique.](https://doi.org/10.1007/s11784-020-00845-x)

### Normalization separates shape from scale

**Remember:** For continuous positive K and integer k ≥ 2 on \[0,1\], the Hammerstein operator H(u)(x) = ∫₀¹ K(x,y)u(y)ᵏ dy normalizes to N(u) = H(u)/H(u)(0) for positive continuous u with u(0) = 1.

*True by definition.* MSC 45G10 (Other nonlinear integral equations), 45M20. arXiv math.FA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** On positive continuous functions on \[0,1\], the Hammerstein operator is H(u)(x) = ∫₀¹ K(x,y)u(y)ᵏ dy. Here K is continuous and positive, and k ≥ 2 is an integer. Its normalization is N(u) = H(u)/H(u)(0), defined for positive continuous u with u(0) = 1.

**Problem.** Dividing each positive fixed point of H by its value at zero gives a bijection onto the fixed points of N.

**How the definition helps.** A fixed point u of N satisfies H(u) = cu with c = H(u)(0) &gt; 0 (our own). Since H(su) = sᵏH(u) for s &gt; 0, the multiple su is a fixed point of H exactly when sᵏ⁻¹c = 1. This equation has one positive solution s.

**Paper or page:** [On positive fixed points of operator of Hammerstein type with degenerate kernel and Gibbs Measures](https://arxiv.org/abs/2306.08496v1). It says: “has a nontrivial positive solution iff the Hammerstein’s operator Hₖ has a nontrivial positive fixed point,”

**Sources:** none listed.

### Separable kernels give cubic systems

**Remember:** A separable kernel on \[0,1\]² is a finite sum ∑ⱼ aⱼ(x)bⱼ(y) of continuous functions with linearly independent aⱼ, and its cubic Hammerstein operator is H(u)(x) = ∫₀¹ K(x,y)u(y)³ dy.

*True by definition.* MSC 45G10 (Other nonlinear integral equations), 45M20. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A kernel K on \[0,1\]² is separable if K(x,y) = ∑ⱼ aⱼ(x)bⱼ(y), a finite sum of products of continuous functions with the aⱼ linearly independent. The cubic Hammerstein operator with kernel K is H(u)(x) = ∫₀¹ K(x,y)u(y)³ dy on continuous functions u.

**Problem.** For a separable kernel, the fixed points of H correspond exactly to the solutions c of a finite system of cubic equations. The positive fixed points correspond to the solutions c for which ∑ cᵢaᵢ is positive.

**How the definition helps.** Every output of H lies in the span of the aⱼ, so each fixed point is u = ∑ cᵢaᵢ for a unique coefficient vector c (our own). Substituting into u = H(u) gives cⱼ = ∫₀¹ bⱼ(y)(∑ᵢ cᵢaᵢ(y))³ dy, a cubic system (our own). Each solution rebuilds a fixed point, and linear independence makes the coefficients unique.

**Paper or page:** [On positive fixed points of operator of Hammerstein type with degenerate kernel and Gibbs Measures](https://arxiv.org/abs/2306.08496v1). It says: “The Hammerstein’s operator H₃ has a nontrivial positive fixed point iff the cubic operator P has a nontrivial positive fixed point,”

**Sources:**

- [I. M. Mavlonov, Kh. N. Khushvaktov, G. P. Arzikulov, F. H. Haydarov. On positive fixed points of operator of Hammerstein type with degenerate kernel and Gibbs Measures](https://arxiv.org/abs/2306.08496v1)

### Skew coupling preserves monotonicity

**Remember:** On a real Hilbert space, F is monotone if ⟨F(u)−F(w), u−w⟩ ≥ 0 and strongly monotone with η &gt; 0 if it is ≥ η‖u−w‖², while zeros of A(u,v) = (F(u)−v, K(v)+u) solve u + K(F(u)) = 0.

*True by definition.* MSC 45G10 (Other nonlinear integral equations), 47H05. arXiv math.FA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A map F on a real Hilbert space is monotone if ⟨F(u) − F(w), u − w⟩ ≥ 0 for all u and w. It is strongly monotone with constant η &gt; 0 if the same pairing is at least η‖u − w‖². For maps F and K, let A(u,v) = (F(u) − v, K(v) + u), whose zeros solve u + K(F(u)) = 0.

**Problem.** If F and K are monotone, then A is monotone for the product inner product. If they are strongly monotone with constants η<sub>F</sub> and η<sub>K</sub>, then A is strongly monotone with constant min{η<sub>F</sub>, η<sub>K</sub>}.

**How the definition helps.** The coupling terms −v and +u have opposite signs, so they cancel when A is paired with a difference of points (our own). Only the pairings for F and K remain (our own). Their lower bounds add to η<sub>F</sub>‖u − u′‖² + η<sub>K</sub>‖v − v′‖², which is at least min{η<sub>F</sub>, η<sub>K</sub>} times the squared product norm.

**Paper or page:** [Algorithm for equations of Hammerstein type and applications](https://arxiv.org/abs/2112.07117v1). It says: “Then A is a (p, η)-strongly monotone mapping, where η := min{η₁, η₂}.”

**Sources:**

- [M. O. Aibinu, S. C. Thakur, S. Moyo. Algorithm for equations of Hammerstein type and applications](https://arxiv.org/abs/2112.07117v1)

### Quadrature weights preserve convolution composition

**Remember:** For h &gt; 0 and Laplace transform K analytic near 1/h, convolution quadrature weights wⱼ expand K((1−z)/h) in zʲ, and discrete convolution maps (gₙ) to ∑ⱼ wⱼgₙ₋ⱼ over 0 ≤ j ≤ n.

*True by definition.* MSC 45L05 (Theoretical approximation of solutions to integral equations), 45E10, 65R20. arXiv math.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Fix a time step h &gt; 0 and a kernel whose Laplace transform K is analytic near 1/h. The convolution quadrature weights of K are the coefficients of the expansion of K((1 − z)/h) in powers of z. The discrete convolution with weights wⱼ sends inputs (gₙ) to the sums ∑ⱼ wⱼgₙ₋ⱼ over 0 ≤ j ≤ n.

**Problem.** Suppose two scalar Laplace transforms are analytic near 1/h. Composing the discrete convolutions with their convolution quadrature weights gives the discrete convolution for the product transform.

**How the definition helps.** Composing two discrete convolutions multiplies their weight power series (our own). Each weight series comes from its transform by the one substitution s = (1 − z)/h, so that product is the weight series of the product transform (our own). Accuracy for the underlying integrals needs separate estimates.

**Wikipedia:** [Cauchy product](https://en.wikipedia.org/wiki/Cauchy_product). It says: “the Cauchy product of these two power series is defined by a discrete convolution as follows:”

**Sources:**

- [C. Lubich, Convolution quadrature and discretized operational calculus. I (1988)](https://doi.org/10.1007/BF01398686)

### Continuous diagonals recover traces

**Remember:** A continuous kernel for T on L²(\[a,b\]) is a continuous K on \[a,b\]² with (Tf)(x) = ∫ₐᵇ K(x,y)f(y) dy almost everywhere for every f, pinning down the diagonal x = y.

*Rules out counterexamples.* MSC 45P05 (Integral operators), 47B10. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A continuous kernel for an operator T on L²(\[a,b\]) is a continuous function K on \[a,b\]² with (Tf)(x) = ∫ₐᵇ K(x,y)f(y) dy almost everywhere, for every f. Continuity fixes K on the diagonal x = y, a set of measure zero that a merely measurable kernel could change freely.

**Problem.** For a trace-class integral operator, one whose singular values have a finite sum, with a continuous kernel, the trace equals ∫ₐᵇ K(x,x) dx.

**How the definition helps.** Averaging K over small squares along the diagonal gives traces of compressions of T to step functions, and uniform continuity makes these averages approach ∫ K(x,x) dx (our own). These compressions converge to T in trace norm, so their traces converge to the trace of T. The kernel equal to 1 on the diagonal and 0 elsewhere represents the zero operator but has diagonal integral b − a.

**Paper or page:** [Numerical Fredholm determinants for matrix-valued kernels on the real line](https://arxiv.org/abs/2507.22875v1). It says: “Then Tr(𝒦) = ∫ₐᵇ K(x,x) dx.”

**Sources:** none listed.

### Schur weights handle divergent rows

**Remember:** Schur weights for measurable K ≥ 0 are finite measurable p, q &gt; 0 satisfying ∫ K(x,y)q(y) dy ≤ Ap(x) and ∫ K(x,y)p(x) dx ≤ Bq(y) almost everywhere for finite A, B ≥ 0.

*Makes the theorem clean to state or prove.* MSC 45P05 (Integral operators). arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a nonnegative measurable kernel K, Schur weights are strictly positive finite measurable functions p and q that K maps below multiples of each other. That is, ∫ K(x,y)q(y) dy ≤ Ap(x) for almost every x and ∫ K(x,y)p(x) dx ≤ Bq(y) for almost every y, with finite A, B ≥ 0.

**Problem.** If K has Schur weights, then integrating K(x,y)f(y) in y defines an operator of norm at most √(AB) on square-integrable functions. For K(x,y) = 1/(x + y) on the positive half-line, p(x) = 1/√x and q(y) = 1/√y are Schur weights with A = B = π.

**How the definition helps.** Cauchy–Schwarz with the weight q bounds \|∫ K f dy\|² by Ap(x) ∫ K f²/q dy (our own). Integrating in x, Tonelli’s theorem and the second bound give at most AB ∫ f², so the norm is at most √(AB) (our own). The weights give finite bounds even when the unweighted row integrals diverge, as for 1/(x + y) (our own). For 1/(x + y), scaling reduces the weighted integral to ∫₀<sup>∞</sup> dt/(√t(1 + t)) = π (our own).

**Wikipedia:** [Schur test](https://en.wikipedia.org/wiki/Schur_test). It says: “Such functions p(x), q(y) are called the Schur test functions.”

**Sources:**

- [Issai Schur, Bemerkungen zur Theorie der beschränkten Bilinearformen mit unendlich vielen Veränderlichen (1911)](https://doi.org/10.1515/crll.1911.140.1)

### Actual ranges characterize attained fits

**Remember:** For a bounded Hilbert-space operator K with range R and orthogonal complement R⊥, the least-squares domain of K is R + R⊥.

*Rules out counterexamples.* MSC 45Q05 (Inverse problems for integral equations), 45B05. arXiv math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a bounded operator K between Hilbert spaces, the range R is the set of outputs Ku, and it need not be closed. Let R⊥ be the set of vectors perpendicular to every output. The least-squares domain of K is R + R⊥.

**Problem.** A vector u that minimizes ‖Ku − f‖ exists exactly when f belongs to the least-squares domain R + R⊥.

**How the definition helps.** A vector f lies in R + R⊥ exactly when its projection onto the closure of R is an output (our own). That projection is the closest point of the closure of R to f, so a minimizer exists exactly when it is an output (our own). Our own example is integration from 0 to x on L²(\[0,1\]). Its range is dense, but the constant 1 is not an output, so f = 1 has no least-squares solution.

**Paper or page:** [Fredholm integral equations for function approximation and the training of neural networks](https://arxiv.org/abs/2303.05262v3). It says: “Assume that F ∈ R(𝒢) + R(𝒢)⊥ ⊂ L²(X).”

**Sources:** none listed.

### Quadratic penalties stabilize Fredholm inversion

**Remember:** For a bounded Hilbert-space operator K, data f, and λ &gt; 0, a Tikhonov regularized solution minimizes ‖Ku − f‖² + λ‖u‖².

*Rules out counterexamples.* MSC 45Q05 (Inverse problems for integral equations), 47A52. arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a bounded operator K between Hilbert spaces, data f and λ &gt; 0, a Tikhonov regularized solution is a vector u that minimizes ‖Ku − f‖² + λ‖u‖².

**Problem.** The Tikhonov regularized solution exists and is unique for every data f. When the data change, it changes by at most 1/(2√λ) times the norm of the data change.

**How the definition helps.** The minimizer solves (K\*K + λI)u = K\*f, and the penalty makes K\*K + λI bounded below by λ, hence invertible (our own). Even for K = 0, where unregularized minimizers are arbitrary, this gives exactly one solution (our own). For a data change g and solution change v, it gives ‖Kv‖² + λ‖v‖² = Re⟨Kv,g⟩ ≤ ‖Kv‖‖g‖ (our own). Completing the square gives λ‖v‖² ≤ ‖g‖²/4.

**Paper or page:** [Moore-Penrose inverse and applications to linear equations](https://arxiv.org/abs/2110.01332v3). It says: “has a unique global minimizer”

**Sources:** none listed.

### Nonzero diagonals ensure Abel uniqueness

**Remember:** For finite a &lt; b and 0 &lt; β &lt; 1, the generalized Abel operator sends f to p ↦ ∫ₐᵖ K(p,t)f(t)/(p − t)ᵝ dt, and its diagonal is nonzero when K(p,p) ≠ 0 on \[a,b\].

*Rules out counterexamples.* MSC 45E10 (Integral equations of the convolution type (Abel, Picard, Toeplitz and Wiener-Hopf type)), 45D05. arXiv math.FA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Fix finite a &lt; b and 0 &lt; β &lt; 1. The generalized Abel operator with kernel K sends f to the function p ↦ ∫ₐᵖ K(p,t)f(t)/(p − t)ᵝ dt. Its diagonal is nonzero if K(p,p) ≠ 0 for every p in \[a,b\].

**Problem.** Let K and ∂K/∂p be continuous on a ≤ t ≤ p ≤ b, and let the diagonal be nonzero. Then the values of the generalized Abel operator determine a square-integrable f up to equality almost everywhere.

**How the definition helps.** Applying a second Abel integral and differentiating once gives f(p) times a nonzero multiple of K(p,p), plus an integral of earlier values. Dividing by that multiple gives a Volterra equation of the second kind, whose solution is unique. For contrast, if K(p,t) is a smooth function of t that vanishes on a subinterval, every input supported there gives zero data (our own).

**Paper or page:** [Generalized Abel equations and applications to translation invariant Radon transforms](https://arxiv.org/abs/2306.08180v1). It says: “K(p,p) is non-zero, for p ∈ \[a,b\].”

**Sources:**

- [Generalized Abel equations and applications to translation invariant Radon transforms](https://arxiv.org/abs/2306.08180v1)

### Divided differences preserve discrete inversion

**Remember:** For distinct x₀,…,xₙ &gt; 0 where K ≠ 0, divided difference D(i,j) is the xⁱ⁻ʲ coefficient of K's interpolant on xⱼ,…,xᵢ, and matrix A(K) is lower triangular with entries (−1)ⁱ⁻ʲ⁺¹D(i,j).

*True by definition.* MSC 45L05 (Theoretical approximation of solutions to integral equations), 45E10, 65R20. arXiv math.NA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Take distinct positive nodes x₀,…,xₙ with K nonzero at each node. The divided difference D(i,j) of K over the nodes xⱼ,…,xᵢ is the coefficient of xⁱ⁻ʲ in the interpolating polynomial of K at these nodes. The divided difference matrix A(K) is lower triangular with entries (−1)ⁱ⁻ʲ⁺¹D(i,j) for j ≤ i.

**Problem.** The divided difference matrix of 1/K is the inverse of the divided difference matrix of K.

**How the definition helps.** The product rule for divided differences sums over the same splits of the nodes as triangular matrix multiplication. In our own sign check, it gives A(K)A(L) = −A(KL). Taking L = 1/K and using A(1) = −I gives A(K)A(1/K) = I.

**Paper or page:** [Generalized convolution quadrature based on the trapezoidal rule](https://arxiv.org/abs/2305.11134v1). It says: “the relation φₙ = ∑ⱼ₌₀ⁿ (−1)ⁿ⁻ʲ⁺¹ gⱼ ⟨xⱼ,…,xₙ⟩ 𝒦 can be inverted”

**Sources:**

- [Lehel Banjai, Matteo Ferrari. Generalized convolution quadrature based on the trapezoidal rule](https://arxiv.org/abs/2305.11134v1)

### Iterated collocation transfers a smoothed error bound

**Remember:** For u = f + Ku on a bounded interval, if P interpolates at spacing h, the collocation solution solves v = P(f + Kv) and iterated collocation gives w = f + Kv.

*True by definition.* MSC 45L05 (Theoretical approximation of solutions to integral equations), 65R20. arXiv math.NA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For the integral equation u = f + Ku on a bounded interval, let P interpolate at nodes with spacing h. The collocation solution v solves v = P(f + Kv). The iterated collocation approximation is w = f + Kv, which applies the integral operator K once more.

**Problem.** Suppose I − KP has uniformly bounded inverses as h decreases. If ‖K(u − Pu)‖∞ ≤ Chᵖ, then the maximum error of w is bounded by a constant times hᵖ.

**How the definition helps.** Since v = Pw, the error satisfies (I − KP)(u − w) = K(u − Pu) (our own). The uniformly bounded inverse turns the bound Chᵖ on the right into a bound of the same order on u − w. The paper gets its improved rates by bounding K(u − Pu) for its kernels and smooth solutions.

**Paper or page:** [A note on improvement by iteration for the approximate solutions of second kind Fredholm integral equations with Green's kernels](https://arxiv.org/abs/2406.12343v2). It says: “Then ‖φ − φₙᶜ‖∞ = O(h²ʳ⁺¹), ‖φ − φₙˢ‖∞ = O(h²ʳ⁺²).”

**Sources:**

- [Gobinda Rakshit, Shashank K. Shukla, Akshay S. Rane. A note on improvement by iteration for the approximate solutions of second kind Fredholm integral equations with Green's kernels](https://arxiv.org/abs/2406.12343v2)
