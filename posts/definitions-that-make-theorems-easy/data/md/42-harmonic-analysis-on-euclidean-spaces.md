### One representative per frequency class makes discrete interpolation unique

**Remember:** Integer frequencies are aliases on the N-point grid 2πj/N when they differ by a multiple of N, making exp(ikt) agree on the grid and leaving 0 through N − 1 as representatives.

*Rules out counterexamples.* MSC 42A15 (Trigonometric interpolation), 65T50. arXiv math.CA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** On the grid of N points 2πj/N, for j from 0 to N − 1, two integer frequencies are aliases if they differ by a multiple of N. Aliased waves exp(ikt) and exp(i(k + N)t) take the same values on the grid. The frequencies 0 through N − 1 give one representative of each class of aliases.

**Problem.** Every list of N complex samples on the grid has exactly one interpolating trigonometric polynomial with frequencies 0 through N − 1.

**How the definition helps.** With one wave from each class, the N sampled waves are orthogonal, so the inverse discrete Fourier transform gives exactly one list of coefficients (our own). Without the restriction, 1 and exp(iNt) give the same samples, so the interpolant is not unique (our own).

**Wikipedia:** [Discrete Fourier transform](https://en.wikipedia.org/wiki/Discrete_Fourier_transform). It says: “aliasing implies that one could add N to any of the complex-sinusoid frequencies”

**Sources:** none listed.

### Even reflection cancels sines

**Remember:** The even extension of an integrable function f on \[0, L\] to \[−L, L\] defines f(−x) = f(x).

*True by definition.* MSC 42A16 (Fourier coefficients, Fourier series of functions with special properties, special Fourier series). arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The even extension of an integrable f on \[0, L\] to \[−L, L\] sets f(−x) = f(x).

**Problem.** The even extension has zero Fourier sine coefficients on \[−L, L\]. Its cosine coefficient at n is (2/L)∫₀ᴸ f(x)cos(nπx/L) dx.

**How the definition helps.** For the even extension, each sine integrand f(x)sin(nπx/L) is odd and each cosine integrand is even. An odd integrand integrates to zero over \[−L, L\], and an even one gives twice its integral over \[0, L\] (our own). Pointwise recovery of f is a separate question for the Fourier convergence theorem (our own).

**Paper or page:** [Fourier Series for Even Function over Symmetric Range](https://proofwiki.org/wiki/Fourier_Series_for_Even_Function_over_Symmetric_Range). It says: “Let f(x) be an even real function defined on the interval (−λ, λ).”

**Sources:** none listed.

### Fourier modes turn periodic heat flow into scalar decay

**Remember:** Fourier heat evolution of a smooth 2π-periodic f multiplies each Fourier coefficient, the period average of f(x)exp(−inx), by exp(−n²t) at time t.

*Makes the theorem clean to state or prove.* MSC 42A16 (Fourier coefficients, Fourier series of functions with special properties, special Fourier series), 35K05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Fourier coefficient of a 2π-periodic function f at an integer n is the average of f(x)exp(−inx) over one period. The Fourier heat evolution of a smooth 2π-periodic initial temperature f multiplies the coefficient at n by exp(−n²t) at time t.

**Problem.** For t ≥ 0, the Fourier heat evolution of f is the unique smooth periodic solution of the heat equation uₜ = uₓₓ with initial temperature f.

**How the definition helps.** The wave exp(inx) has second derivative −n² times itself, so in a solution each coefficient must satisfy c′ = −n²c (our own). With the coefficient of f as its initial value, it equals that value times exp(−n²t) (our own). Smooth data have coefficients that decay faster than any power, which allows termwise differentiation and recovery of f at t = 0 (our own).

**Wikipedia:** [Fourier series](https://en.wikipedia.org/wiki/Fourier_series). It says: “This application is possible because the derivatives of trigonometric functions fall into simple patterns.”

**Sources:** none listed.

### Odd reflection turns half-range sine coefficients into full-range coefficients

**Remember:** The odd extension g of integrable f on (0, L) sets g(x) = f(x), g(−x) = −f(x) on (0, L), g(0) = g(L) = 0, and repeats 2L-periodically.

*True by definition.* MSC 42A16 (Fourier coefficients, Fourier series of functions with special properties, special Fourier series). arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The odd extension g of an integrable f on (0, L) sets g(x) = f(x) and g(−x) = −f(x) for 0 &lt; x &lt; L. It sets g(0) = g(L) = 0 and repeats with period 2L.

**Problem.** The Fourier series of g has only sine terms. Their coefficients are twice the integrals of f(x) sin(nπx/L) over (0,L), divided by L.

**How the definition helps.** Each cosine integrand of g is odd, and each sine integrand is even (our own). Odd integrands integrate to zero over a period, and even ones give twice the integral over (0, L) (our own). Pointwise recovery of f needs a separate convergence theorem (our own).

**Paper or page:** [Extension of Half-Range Fourier Sine Function to Symmetric Range](https://proofwiki.org/wiki/Extension_of_Half-Range_Fourier_Sine_Function_to_Symmetric_Range). It says: “bₙ = (2/λ) ∫₀<sup>λ</sup> f(x) sin(nπx/λ) dx”

**Sources:** none listed.

### Periodic complex waves turn differentiation into frequency multiplication

**Remember:** The nth Fourier coefficient of an integrable 2π-periodic function f is the average of f(x)exp(−inx) over one period.

*True by definition.* MSC 42A16 (Fourier coefficients, Fourier series of functions with special properties, special Fourier series). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an integrable 2π-periodic function f, its Fourier coefficient at an integer n is the average of f(x)exp(−inx) over one period.

**Problem.** For a continuously differentiable 2π-periodic function f, the coefficient of f′ at n equals the coefficient of f at n times i·n.

**How the definition helps.** The wave exp(−inx) has derivative −i·n times itself (our own). Integration by parts moves the derivative from f onto this wave, which brings out the factor i·n, and periodicity cancels the boundary term (our own).

**nLab:** [Fourier transform](https://ncatlab.org/nlab/show/Fourier+transform). It says: “The Fourier transform replaces the operator of differentiation d/dt by the operator of multiplication by the series {2πin}ₙ∈ℤ.”

**Sources:** none listed.

### Projecting onto complex waves recovers Fourier coefficients

**Remember:** For an integrable 2π-periodic function f, the Fourier coefficient at integer n is the one-period average of f(x)exp(−inx).

*True by definition.* MSC 42A16 (Fourier coefficients, Fourier series of functions with special properties, special Fourier series). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an integrable 2π-periodic function f, its Fourier coefficient at an integer n is the average of f(x)exp(−inx) over one period.

**Problem.** In a finite sum of waves exp(imx) with distinct integer frequencies m, the Fourier coefficient at n equals the multiplier of exp(inx). It is zero if that wave is absent.

**How the definition helps.** Multiplying exp(imx) by exp(−inx) gives exp(i(m − n)x), which has average zero unless m = n (our own). So averaging the finite sum term by term leaves only the term with m = n, whose average is its multiplier (our own).

**nLab:** [Fourier transform](https://ncatlab.org/nlab/show/Fourier+transform). It says: “form an orthonormal basis of L₂(S¹, dt)”

**Sources:** none listed.

### Reducing frequencies modulo the sample count gives the alias sum

**Remember:** On x = 2πj/N for 0 ≤ j &lt; N, the discrete Fourier coefficient at k averages samples times exp(−ikx), and frequencies differing by a multiple of N are aliases agreeing on the grid.

*True by definition.* MSC 42A16 (Fourier coefficients, Fourier series of functions with special properties, special Fourier series), 65T50. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** On the grid x = 2πj/N for j from 0 through N − 1, the discrete Fourier coefficient at k is the average of the samples times exp(−ikx). Two integer frequencies are aliases if they differ by a multiple of N, and then their waves take the same values on the grid.

**Problem.** For samples of the sum of an absolutely convergent Fourier series, the discrete Fourier coefficient at k equals the sum of the Fourier coefficients at all aliases of k.

**How the definition helps.** Absolute convergence lets us regroup the series by classes of aliases, and all waves in one class have the same samples (our own). The N distinct sampled waves are orthogonal, so the discrete Fourier coefficient at k picks out the class of k (our own).

**Wikipedia:** [Discrete Fourier transform](https://en.wikipedia.org/wiki/Discrete_Fourier_transform). It says: “changing e⁻ⁱᵗ to e<sup>(i(N−1)t)</sup>”

**Sources:** none listed.

### Zero mean removes the constant that breaks Wirtinger’s inequality

**Remember:** A 2π-periodic function has zero mean when its integral over one period is zero, meaning its zero-frequency Fourier coefficient vanishes.

*Rules out counterexamples.* MSC 42A16 (Fourier coefficients, Fourier series of functions with special properties, special Fourier series). arXiv math.CA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A 2π-periodic function has zero mean if its integral over one period is zero, which means that its Fourier coefficient at frequency zero vanishes.

**Problem.** A real continuously differentiable 2π-periodic function with zero mean has ∫f² ≤ ∫(f′)² over one period. Equality holds exactly for linear combinations of sin x and cos x.

**How the definition helps.** Parseval’s identity turns ∫(f′)² into the sum of n² times the squared coefficients, and ∫f² into the same sum without the weights (our own). With frequency zero gone, every weight n² is at least one, and only n = ±1 has weight one (our own). Without zero mean, a nonzero constant has ∫f² &gt; 0 and ∫(f′)² = 0, so the inequality fails (our own).

**Wikipedia:** [Wirtinger's inequality for functions](https://en.wikipedia.org/wiki/Wirtinger%27s_inequality_for_functions). It says: “and the fact that the average value of y is zero means that a₀ = 0.”

**Sources:** none listed.

### Rescaling the distance to a jump gives the Gibbs profile

**Remember:** For the 2π-periodic square wave equal to 1 on (0, π) and −1 on (−π, 0) and its first N odd sine terms, the rescaled distance from 0 is t = 2Nx.

*Makes the theorem clean to state or prove.* MSC 42A20 (Convergence and absolute convergence of Fourier and trigonometric series). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Take the 2π-periodic square wave equal to 1 on (0, π) and −1 on (−π, 0), and the sum of its first N odd sine terms. The rescaled distance from the jump at 0 is t = 2Nx.

**Problem.** At each fixed rescaled distance t ≥ 0, the sum at x = t/(2N) tends to (2/π) times the integral of sin(u)/u from 0 to t. At t = π the overshoot approaches about nine percent of the full jump.

**How the definition helps.** The sine coefficients are 4/(πk) for odd k, so at x = t/(2N) the partial sum is a midpoint Riemann sum for (2/π) times the integral of sin(u)/u from 0 to t (our own). At t = π this limit is about 1.18, an overshoot of about nine percent of the jump 2 (our own).

**Wikipedia:** [Gibbs phenomenon](https://en.wikipedia.org/wiki/Gibbs_phenomenon). It says: “this approximation error approaches a limit of about 9% of the jump”

**Sources:** none listed.

### Summable coefficients ensure uniform convergence

**Remember:** The Wiener algebra on the circle is the set of continuous functions whose Fourier coefficients have a finite sum of absolute values.

*Rules out counterexamples.* MSC 42A20 (Convergence and absolute convergence of Fourier and trigonometric series). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Wiener algebra on the circle consists of the continuous functions whose Fourier coefficients have a finite sum of absolute values.

**Problem.** A continuous circle function in the Wiener algebra has a uniformly convergent Fourier series. Its sum is the original function.

**How the definition helps.** Each wave has modulus one, so the tail of the Fourier series is bounded at every point by the same tail of the coefficient sum. This is the Weierstrass M-test, which gives uniform convergence to a continuous sum (our own). Termwise integration shows that the sum has the same coefficients as f, so Fourier uniqueness makes them equal (our own). The condition excludes du Bois-Reymond’s continuous function whose Fourier series diverges at a point (our own).

**Wikipedia:** [Convergence of Fourier series](https://en.wikipedia.org/wiki/Convergence_of_Fourier_series). It says: “If f is continuous and its Fourier coefficients are absolutely summable, then the Fourier series converges uniformly.”

**Sources:** none listed.

### Defining the Fejér kernel as a square makes it nonnegative

**Remember:** For integer n ≥ 1 and real x, the nth Fejér kernel is Fₙ(x) = \|∑ₖ₌₀ⁿ⁻¹ exp(ikx)\|²/n, the squared magnitude of n consecutive waves divided by n.

*True by definition.* MSC 42A24 (Summability and absolute summability of Fourier and trigonometric series). arXiv math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For each integer n ≥ 1, the nth Fejér kernel is Fₙ(x) = \|∑ₖ₌₀ⁿ⁻¹ exp(ikx)\|²/n for real x, the squared size of the sum of n consecutive waves, divided by n.

**Problem.** Each Fejér kernel is nonnegative everywhere, and its average over one period is one.

**How the definition helps.** A squared modulus is never negative (our own). Expanding the square gives n diagonal terms equal to one and off-diagonal waves of nonzero frequency, which have average zero, so the average is n/n = 1 (our own).

**Wikipedia:** [Fejér kernel](https://en.wikipedia.org/wiki/Fej%C3%A9r_kernel). It says: “The Fejér kernel is a positive summability kernel.”

**Sources:** none listed.

### Defining the Poisson kernel by Fourier coefficients makes radii multiply

**Remember:** For 0 &lt; r &lt; 1, the circle Poisson kernel Pᵣ has Fourier coefficient r to the power \|k\| at every frequency k.

*True by definition.* MSC 42A24 (Summability and absolute summability of Fourier and trigonometric series). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For 0 &lt; r &lt; 1, define the circle Poisson kernel Pᵣ by its Fourier coefficients: r to the power \|k\| at each frequency k.

**Problem.** For 0 &lt; r, s &lt; 1, the convolution of Pᵣ and Pₛ over the circle, with normalized measure, is the kernel at radius rs.

**How the definition helps.** Convolution with normalized measure multiplies Fourier coefficients. So the convolution of Pᵣ and Pₛ has coefficient r to the \|k\| times s to the \|k\| at frequency k (our own). This is (rs) to the \|k\|, the coefficient of the kernel at radius rs (our own). Fourier uniqueness then gives equality (our own).

**Wikipedia:** [Poisson kernel](https://en.wikipedia.org/wiki/Poisson_kernel). It says: “After the Fourier transform, convolution with Pᵣ(θ) becomes multiplication by the sequence”

**Sources:** none listed.

### Even Fejér kernels give both sides of a jump equal weight

**Remember:** The Nth Fejér mean of f averages Fourier partial sums 0 to N − 1, weighting translates by the Fejér kernel \|∑ⱼ₌₀ᴺ⁻¹ exp(ijt)\|²/N.

*True by definition.* MSC 42A24 (Summability and absolute summability of Fourier and trigonometric series), 42A20. arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Nth Fejér mean of f averages its Fourier partial sums of orders 0 through N − 1. It equals the average of the translates of f weighted by the Fejér kernel \|∑ⱼ₌₀ᴺ⁻¹ exp(ijt)\|²/N (our own).

**Problem.** For an integrable periodic function with finite left and right limits at x, its Fejér means converge there to the average of those limits.

**How the definition helps.** The Fejér kernel is even, nonnegative and of mass one in circle measure of total mass one (our own). Evenness gives each side of the jump half the kernel mass, so pairing f(x + t) with f(x − t) gives the average of the two limits (our own). Away from zero the kernel is at most a constant divided by Nt², so the distant part of the integral vanishes for integrable f (our own).

**Wikipedia:** [Fejér's theorem](https://en.wikipedia.org/wiki/Fej%C3%A9r%27s_theorem). It says: “σₙ(x₀) → ½(f(x₀+0)+f(x₀−0)).”

**Sources:** none listed.

### Poisson smoothing recovers continuous functions

**Remember:** For 0 &lt; r &lt; 1, the Abel mean scales frequency k by r<sup>\|k\|</sup>, convolving with the positive unit-mean Poisson kernel (1 − r²)/(1 − 2r cos θ + r²).

*Rules out counterexamples.* MSC 42A24 (Summability and absolute summability of Fourier and trigonometric series). arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Abel mean of a Fourier series at radius r, with 0 &lt; r &lt; 1, multiplies the coefficient at frequency k by r to the power \|k\|. It is convolution with the Poisson kernel (1 − r²)/(1 − 2r cos θ + r²), which is positive, has mean one, and concentrates at zero as r tends to one.

**Problem.** The Abel means of every continuous circle function converge to it uniformly as r tends to one.

**How the definition helps.** A positive kernel of mean one that concentrates at zero recovers every continuous function uniformly, because uniform continuity controls the nearby translates (our own). Ordinary partial sums lack such a kernel, and du Bois-Reymond’s continuous function has a Fourier series that diverges at a point (our own).

**Wikipedia:** [Poisson kernel](https://en.wikipedia.org/wiki/Poisson_kernel). It says: “the functions Pᵣ(θ) form an approximate unit in the convolution algebra L¹(T).”

**Sources:** none listed.

### Band limits make sampling injective

**Remember:** An L² signal is bandlimited to \[−½, ½\] if its exp(−2πitξ) Fourier transform vanishes almost everywhere outside \[−½, ½\], taking its inverse integral there.

*Rules out counterexamples.* MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 94A20. arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** An L² signal is bandlimited to \[−½, ½\] if its Fourier transform, with kernel exp(−2πitξ), vanishes almost everywhere outside that interval. The signal is then taken in its continuous version, the inverse transform integral over the interval.

**Problem.** A signal that is bandlimited to \[−½, ½\] is uniquely determined by its values at the integers.

**How the definition helps.** The value of the signal at an integer n is the integral of the transform times exp(2πinξ) over \[−½, ½\], a Fourier coefficient of the transform. So the integer samples give all Fourier coefficients of the transform on \[−½, ½\], and these coefficients determine an L² function on that interval (our own). Without the band limit, multiplication by exp(2πit) keeps the integer samples but shifts the transform outside the interval (our own).

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1). It says: “Then f can be reconstructed from its samples on ℤ by the formula”

**Sources:**

- [C. E. Shannon, Communication in the Presence of Noise (1949)](https://doi.org/10.1109/jrproc.1949.232969)

### Complex exponentials swap differentiation and multiplication under the Fourier transform

**Remember:** The Fourier transform f̂(ξ) = ∫f(x)exp(−2πixξ) dx for integrable f on ℝ uses exp(−2πixξ), whose x- and ξ-derivatives multiply it by −2πiξ and −2πix.

*True by definition.* MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For integrable f on ℝ and real ξ, f̂(ξ) is the integral of f(x)exp(−2πixξ) over ℝ. The wave exp(−2πixξ) has x-derivative −2πiξ times itself and ξ-derivative −2πix times itself.

**Problem.** For a smooth rapidly decreasing function f with rapidly decreasing derivatives, the transform of f′ is 2πiξf̂(ξ). The derivative of f̂ is the transform of −2πixf(x).

**How the definition helps.** Integration by parts moves the x-derivative from f onto the wave, which gives the factor 2πiξ, and the decay of f removes the boundary terms (our own). Differentiating under the integral in ξ brings down −2πix, and an integrable bound justifies this (our own).

**nLab:** [Fourier transform](https://ncatlab.org/nlab/show/Fourier+transform). It says: “interchanging coordinate multiplication with partial derivatives”

**Sources:** none listed.

### Complex waves turn translation into multiplication by a phase

**Remember:** For integrable f on ℝ, f̂(ξ) = ∫f(x)exp(−2πixξ) dx uses exp(−2πixξ), so shifting x by a multiplies the wave by the constant phase exp(−2πiaξ).

*True by definition.* MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For integrable f on ℝ and real ξ, f̂(ξ) is the integral of f(x)exp(−2πixξ) over ℝ. Because the exponential turns sums into products, the wave at x + a is the wave at x times the constant phase exp(−2πiaξ) (our own).

**Problem.** For integrable f, the transform of f(x−a) is exp(−2πiaξ)f̂(ξ). The transform of exp(2πiax)f(x) is f̂(ξ−a).

**How the definition helps.** Substituting x + a for x in the transform of f(x − a) pulls out the phase exp(−2πiaξ) (our own). Multiplying f by exp(2πiax) combines with the wave to give exp(−2πix(ξ − a)), so the transform shifts by a (our own).

**Paper or page:** [Properties of Fourier Transform/Translation](https://proofwiki.org/wiki/Properties_of_Fourier_Transform/Translation). It says: “Then: ĥ(s) = e<sup>(−2πix₀s)</sup> f̂(s)”

**Sources:** none listed.

### Ignoring sets of measure zero makes the Fourier transform injective

**Remember:** Elements of L¹(ℝ) identify integrable functions that agree outside a set of measure zero, which integrals and Fourier transforms cannot see.

*Rules out counterexamples.* MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In L¹ of the real line, two integrable functions are the same element if they agree almost everywhere, that is, outside a set of measure zero. Integrals, and so Fourier transforms, cannot see changes on such a set (our own).

**Problem.** Two L¹ functions with the same Fourier transform are equal as L¹ elements.

**How the definition helps.** Without this identification the claim fails, since the indicator of a single point has the same transform as zero (our own). With it, Fourier inversion after Gaussian averaging shows that a function with zero transform is zero almost everywhere (our own).

**Paper or page:** [Injectivity of Fourier transform over Lebesgue integrable functions](https://proofwiki.org/wiki/Injectivity_of_Fourier_transform_over_Lebesgue_integrable_functions). It says: “Fourier transform is injective over the space L¹(ℝᴺ)”

**Sources:** none listed.

### Integrable transforms invert absolutely

**Remember:** If ∫\|f\| &lt; ∞ on ℝ, f is integrable with Fourier transform f̂(ξ) = ∫f(x)exp(−2πixξ) dx, and integrable f̂ has inverse transform ∫f̂(ξ)exp(2πixξ) dξ.

*Rules out counterexamples.* MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function on ℝ is integrable if the integral of its absolute value is finite. For integrable f, the Fourier transform is f̂(ξ) = ∫f(x)exp(−2πixξ) dx. If f̂ is also integrable, the inverse transform at x is ∫f̂(ξ)exp(2πixξ) dξ.

**Problem.** An integrable function with integrable Fourier transform equals its absolutely convergent inverse transform almost everywhere. Equality holds wherever the original function is continuous.

**How the definition helps.** The wave has modulus one and f̂ is integrable, so the inverse transform integral converges absolutely at every point and defines a continuous function (our own). Fourier inversion identifies this continuous function with f almost everywhere, and so at each point where f is continuous (our own). The condition excludes the indicator of \[−1, 1\], whose transform sin(2πξ)/(πξ) has infinite absolute integral (our own).

**Wikipedia:** [Fourier inversion theorem](https://en.wikipedia.org/wiki/Fourier_inversion_theorem). It says: “Furthermore, we assume that the Fourier transform is also integrable.”

**Sources:** none listed.

### Opposite signs make the two Fourier integrals adjoints

**Remember:** For integrable f on ℝ, Ff and Gf integrate f against conjugate waves exp(−2πixξ) and exp(2πixξ), and ⟨f, g⟩ integrates f times the conjugate of g.

*True by definition.* MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For integrable f on ℝ, Ff and Gf integrate f(x) against exp(−2πixξ) and exp(2πixξ), respectively, over ℝ. The two waves are complex conjugates (our own), which matters for ⟨f, g⟩, the integral of f times the complex conjugate of g.

**Problem.** For smooth functions f and g that decay rapidly with all derivatives, ⟨Ff,g⟩ = ⟨f,Gg⟩. This says that G is the adjoint of F on these functions.

**How the definition helps.** Write ⟨Ff, g⟩ as a double integral and exchange the order of integration, which absolute integrability allows (our own). The conjugate of g’s integral against exp(2πixξ) is the conjugate of Gg, so the double integral is ⟨f, Gg⟩ (our own).

**nLab:** [Fourier transform](https://ncatlab.org/nlab/show/Fourier+transform). It says: “∫\[k ∈ ℝⁿ\] f̂(k) · g(k) dⁿk = ∫\[x ∈ ℝⁿ\] f(x) · ĝ(x) dⁿx”

**Sources:** none listed.

### Periodization gives Poisson summation

**Remember:** The periodization of f on ℝ is the 1-periodic sum ∑ₙ f(x + n) over all n ∈ ℤ, when this sum converges absolutely.

*True by definition.* MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 42A16. arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The periodization of a function f on ℝ is the sum of all its integer translates f(x + n), when this sum converges absolutely. It has period one.

**Problem.** Suppose f and all its derivatives decay faster than every inverse power at infinity, and use the Fourier kernel exp(−2πixξ). Then the sums of f and of its Fourier transform over the integers agree.

**How the definition helps.** The Fourier coefficient of the periodization at each integer k is f̂(k), because the translates of the unit interval cover ℝ. Rapid decay of f and its derivatives makes the periodization smooth, so its Fourier series converges absolutely to it (our own). Its value at zero is the sum of the f(n), and its Fourier series there gives the sum of the f̂(k) (our own).

**Wikipedia:** [Poisson summation formula](https://en.wikipedia.org/wiki/Poisson_summation_formula). It says: “the Fourier series coefficients of \\(s<sub>P</sub>(x)\\) are \\(\\frac{1}{P} S\\left(\\frac{k}{P}\\right)\\)”

**Paper or page:** [Poisson Summation Formula](https://proofwiki.org/wiki/Poisson_Summation_Formula). It says: “Then: ∑ₙ∈ℤ f(n) = ∑ₘ∈ℤ f̂(m)”

**Sources:** none listed.

### Squared distances give the Fourier uncertainty inequality

**Remember:** For a unit-integral density w on ℝ with mean μ = ∫xw(x) dx, spread is the square root of ∫(x − μ)²w(x) dx, with w = \|f\|² for position and w = \|f̂\|² for exp(−2πixξ).

*Makes the theorem clean to state or prove.* MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let w be a density on ℝ with integral one and mean μ = ∫xw(x) dx. Its spread is the square root of ∫(x − μ)²w(x) dx. The position spread of f uses w = \|f\|², and the frequency spread uses w = \|f̂\|², with Fourier kernel exp(−2πixξ).

**Problem.** Suppose f is smooth, f and all its derivatives decrease rapidly, and ∫\|f\|² = 1. The product of its position and frequency spreads is at least 1/(4π).

**How the definition helps.** The two spreads are L² norms of f and f̂ multiplied by the centered variable (our own). After a shift and a phase factor center both densities at zero, Plancherel turns the frequency spread into ‖f′‖₂/(2π) (our own). Integration by parts gives 2 Re ⟨xf, f′⟩ = −1, and Cauchy–Schwarz turns this into the bound 1/(4π) (our own).

**Wikipedia:** [Uncertainty principle](https://en.wikipedia.org/wiki/Uncertainty_principle). It says: “A nonzero function and its Fourier transform cannot both be sharply localized at the same time.”

**Sources:** none listed.

### The Gaussian scale makes theta reciprocity a Poisson summation identity

**Remember:** For t &gt; 0, the theta function Θ(t) sums the Gaussian values exp(−πtn²) over all n ∈ ℤ.

*True by definition.* MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For t &gt; 0, the theta function Θ(t) is the sum of exp(−πtn²) over all integers n.

**Problem.** The theta sum satisfies Θ(t) = Θ(1/t)/√t for every t &gt; 0.

**How the definition helps.** With the Fourier kernel exp(−2πixξ), the Gaussian exp(−πtx²) has transform exp(−πξ²/t)/√t, a Gaussian with the reciprocal parameter 1/t (our own). Poisson summation equates the sum of a rapidly decreasing function over the integers with the sum of its transform, so Θ(t) = Θ(1/t)/√t (our own). The factor π in the exponent makes the new parameter exactly 1/t, and without it a factor π² appears (our own).

**Wikipedia:** [Poisson summation formula](https://en.wikipedia.org/wiki/Poisson_summation_formula). It says: “One important such use of Poisson summation concerns theta functions: periodic summations of Gaussians.”

**Sources:** none listed.

### Unit complex waves make Fourier transforms uniformly continuous

**Remember:** For integrable f on ℝ and real ξ, the Fourier transform is f̂(ξ) = ∫f(x)exp(−2πixξ) dx over ℝ.

*True by definition.* MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For integrable f on ℝ and real ξ, the Fourier transform f̂(ξ) is the integral of f(x)exp(−2πixξ) over ℝ.

**Problem.** The Fourier transform of an integrable function on the real line is uniformly continuous.

**How the definition helps.** Moving ξ by h multiplies each wave by exp(−2πixh), a factor that does not depend on ξ (our own). So \|f̂(ξ + h) − f̂(ξ)\| is at most the integral of \|f(x)\|\|exp(−2πixh) − 1\|, a bound that does not depend on ξ (our own). Dominated convergence sends this bound to zero as h tends to zero (our own).

**Wikipedia:** [Fourier transform](https://en.wikipedia.org/wiki/Fourier_transform). It says: “f̂ ∈ L∞ ∩ C₀(ℝ) is bounded, uniformly continuous”

**Sources:** none listed.

### Unit-mass Gaussian scaling gives a Fourier fixed point

**Remember:** The unit-mass Gaussian is g(x) = exp(−πx²) with ∫g = 1 on ℝ, paired with the Fourier transform ĝ(ξ) = ∫g(x)exp(−2πixξ) dx.

*True by definition.* MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Gaussian of unit mass is g(x) = exp(−πx²), whose integral over ℝ is one. The Fourier transform used here is ĝ(ξ) = ∫g(x)exp(−2πixξ) dx.

**Problem.** The Fourier transform of exp(−πx²) is exp(−πξ²).

**How the definition helps.** The Gaussian satisfies g′(x) = −2πxg(x), and the Fourier differentiation rules turn this into ĝ′(ξ) = −2πξĝ(ξ) (our own). Both functions solve this equation with value one at zero, since ĝ(0) is the integral of g, so they are equal (our own).

**Paper or page:** [Fourier Transform of Normal Function](https://proofwiki.org/wiki/Fourier_Transform_of_Normal_Function). It says: “Then: f̂(s) = √π e<sup>(−(πs)²)</sup>”

**Sources:** none listed.

### Dirichlet convolution makes convergence local

**Remember:** The Dirichlet kernel Dₙ(t) sums exp(ikt) for −n ≤ k ≤ n, equaling sin((n + ½)t)/sin(t/2), giving the nth partial sum by normalized circle convolution.

*True by definition.* MSC 42A63 (Uniqueness of trigonometric expansions, uniqueness of Fourier expansions, Riemann theory, localization). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Dirichlet kernel Dₙ(t) is the sum of exp(ikt) for integers k from −n to n, which equals sin((n + ½)t)/sin(t/2). The nth Fourier partial sum at x is the integral of f(x − t)Dₙ(t) in normalized circle measure, so only this oscillating kernel depends on n (our own).

**Problem.** If two integrable circle functions agree near a point, the difference of their Fourier partial sums tends to zero at that point.

**How the definition helps.** The difference of the two partial sums is the integral of their difference g(x − t) times Dₙ(t), and g(x − t) vanishes for small t (our own). So g(x − t)/sin(t/2) is integrable, and the Riemann–Lebesgue lemma sends its integral against sin((n + ½)t) to zero (our own).

**Wikipedia:** [Dirichlet kernel](https://en.wikipedia.org/wiki/Dirichlet_kernel). It says: “The convolution of Dₙ(x) with any function f of period 2π is the nth-degree Fourier series approximation to f”

**Sources:** none listed.

### Positive kernels that concentrate recover functions in norm

**Remember:** A positive approximate identity on the circle is a family of nonnegative unit-integral kernels whose mass outside any fixed neighborhood of 0 tends to 0.

*Makes the theorem clean to state or prove.* MSC 42A85 (Convolution, factorization for one variable harmonic analysis), 42A20. arXiv math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A positive approximate identity on the circle is a family of nonnegative kernels with integral one whose mass outside each fixed neighborhood of zero tends to zero. So the averages of translates that they define put almost all weight on small shifts (our own).

**Problem.** For 1 ≤ p &lt; ∞, averaging translates against these kernels recovers every function of finite Lᵖ norm in that norm. In particular, integrable functions with identical Fourier coefficients agree almost everywhere.

**How the definition helps.** Small shifts change an Lᵖ function little in norm, and large shifts get little weight, so the averaging error tends to zero in Lᵖ (our own). The Fejér kernels form such a family. Matching Fourier coefficients give equal Fejér averages and therefore the same L¹ limit (our own).

**Wikipedia:** [Approximate identity](https://en.wikipedia.org/wiki/Approximate_identity). It says: “For example, the Fejér kernels of Fourier series theory give rise to an approximate identity.”

**Sources:** none listed.

### Projections give Fourier slices

**Remember:** The projection density of an integrable function on ℝ² integrates along lines perpendicular to an axis, where axis-aligned Fourier waves are constant.

*True by definition.* MSC 42B10 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 44A12. arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The projection density of an integrable function on the plane is its integral along each line perpendicular to the projection axis, as a function of position on that axis. A Fourier wave pointing along the axis is constant on each of those lines.

**Problem.** The one-dimensional Fourier transform of the projection density is the restriction of the two-dimensional transform to the projection axis.

**How the definition helps.** The two-dimensional transform at a frequency on the axis integrates the function against a wave that is constant on each perpendicular line (our own). Fubini’s theorem integrates along those lines first, which leaves the one-dimensional transform of the projection density (our own).

**Wikipedia:** [Projection-slice theorem](https://en.wikipedia.org/wiki/Projection-slice_theorem). It says: “Take that same function, but do a two-dimensional Fourier transform first, and then slice the function through its origin, parallel to the projection line.”

**Sources:** none listed.

### Parseval frames reconstruct directly

**Remember:** A countable family (uⱼ) in a Hilbert space is a Parseval frame when ∑ⱼ\|⟨v, uⱼ⟩\|² = ‖v‖² for every vector v, with ⟨·,·⟩ linear in the first slot.

*True by definition.* MSC 42C15 (General harmonic expansions, frames). arXiv math.FA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A countable family (uⱼ) in a Hilbert space is a Parseval frame if ∑ⱼ\|⟨v, uⱼ⟩\|² = ‖v‖² for every vector v, so the map from v to its coefficients ⟨v, uⱼ⟩ preserves lengths. The inner product is linear in its first argument.

**Problem.** Every vector is the norm-convergent sum of its Parseval frame coefficients times the corresponding frame vectors.

**How the definition helps.** A linear map that preserves lengths also preserves inner products, by polarization, so its adjoint undoes it (our own). The adjoint sends the coefficients to ∑ⱼ⟨v, uⱼ⟩uⱼ, which therefore converges in norm to v (our own).

**Paper or page:** [Hilbert space models and Blaschke frames](https://arxiv.org/abs/2510.18816v2). It says: “is a Parseval frame and the frame operator is the identity operator on ℋ.”

**Sources:** none listed.

### Zero moments cancel polynomials

**Remember:** A compactly supported wavelet ψ has M vanishing moments when ∫xᵏψ(x) dx = 0 for k = 0, …, M − 1, annihilating every polynomial of degree below M.

*True by definition.* MSC 42C40 (Nontrigonometric harmonic analysis involving wavelets and other special systems). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A compactly supported wavelet ψ has M vanishing moments if ∫xᵏψ(x) dx = 0 for k = 0, …, M − 1. So ψ has zero integral against every polynomial of degree below M.

**Problem.** Every translate and dilation of this wavelet has zero integral against each polynomial of degree less than M.

**How the definition helps.** Substituting y = (x − b)/a turns the integral against a translate and dilation into a constant times the integral of ψ against a polynomial in y of the same degree (our own). That integral is zero by the moment conditions (our own).

**Wikipedia:** [Wavelet](https://en.wikipedia.org/wiki/Wavelet). It says: “to be a continuous function with a higher number M of vanishing moments”

**Sources:** none listed.

### Frequency plateaus give near-best approximation

**Remember:** The de la Vallée Poussin mean Vₙ averages partial sums n through 2n − 1, equaling 2F₂ₙ₋₁ − Fₙ₋₁ where Fₖ averages partial sums 0 through k.

*True by definition. Confidence: medium.* MSC 42A10 (Trigonometric approximation), 42A24. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The de la Vallée Poussin mean Vₙ averages the Fourier partial sums of orders n through 2n − 1. The Fejér mean Fₖ averages the partial sums of orders 0 through k, so Vₙ = 2F₂ₙ₋₁ − Fₙ₋₁.

**Problem.** For a continuous periodic function f, the uniform error of Vₙf is at most four times the best uniform error by trigonometric polynomials of degree at most n.

**How the definition helps.** Each partial sum in the average leaves every trigonometric polynomial p of degree at most n unchanged, so Vₙ does too. Since Vₙ has norm at most 3, ‖f − Vₙf‖ = ‖(I − Vₙ)(f − p)‖ ≤ 4‖f − p‖ (our own). The norm bound holds because each Fejér mean has a positive kernel of mass one and hence norm one (our own).

**Paper or page:** [Weighted norm inequalities in Lebesgue spaces with Muckenhoupt weights and some applications to operators](https://arxiv.org/abs/1709.02928v5), [Weighted norm inequalities in Lebesgue spaces with Muckenhoupt weights and some applications to operators](https://arxiv.org/abs/1709.02928v5). It says: “Fₙ(f,·) := 1/(n+1){S₀(·,f)+S₁(·,f)+...+Sₙ(·,f)}”

**Sources:** none listed.

### Wiener reciprocals retain summable coefficients

**Remember:** The Wiener algebra is the complete pointwise algebra of circle functions with absolutely summable Fourier coefficients, normed by the sum of absolute coefficients.

*Makes the theorem clean to state or prove.* MSC 42A20 (Convergence and absolute convergence of Fourier and trigonometric series), 46J10. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Wiener algebra is the complete normed algebra of functions on the circle with absolutely summable Fourier coefficients, under pointwise product. Its norm is the sum of the absolute coefficients, so the coordinate z and its inverse 1/z both have norm one.

**Problem.** A function in the Wiener algebra has its reciprocal in that algebra if it is nowhere zero on the circle.

**How the definition helps.** By Gelfand theory, an element is invertible when every character, a nonzero multiplicative linear functional, is nonzero on it. Characters have norm at most one, so each sends z to a point ζ of the circle and, by density of trigonometric polynomials, is evaluation at ζ. No character vanishes on a nowhere-zero f, so f has an inverse, which is 1/f (our own).

**Wikipedia:** [Wiener algebra](https://en.wikipedia.org/wiki/Wiener_algebra). It says: “if f has absolutely convergent Fourier series and is never zero, then its reciprocal 1/f also has an absolutely convergent Fourier series.”

**Sources:**

- [N. Wiener, Tauberian Theorems (1932)](https://doi.org/10.2307/1968102)
- [D. J. Newman, Shorter Notes: A Simple Proof of Wiener’s 1/f Theorem (1975)](https://doi.org/10.2307/2040730)

### Adjoint synthesis inverts the short-time Fourier transform

**Remember:** For unit-norm window g ∈ L²(ℝ), the short-time Fourier transform Vf(x, ω) pairs f with g shifted by x and modulated by ω, with adjoint synthesis V\*.

*True by definition.* MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 42C20. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a window g of norm one in L²(ℝ). The short-time Fourier transform Vf of a signal f is a function of time x and frequency ω. Its value is the inner product of f with g shifted by x and modulated by ω, and synthesis is the adjoint V\* of V.

**Problem.** Synthesis with the same unit window recovers every square-integrable input from its short-time Fourier transform.

**How the definition helps.** For a unit window, the orthogonality relations say that V preserves inner products, which means V\*V is the identity (our own). So synthesis applied to Vf returns f (our own). Pairing the usual reconstruction integral of shifted, modulated windows with a test signal shows that it equals V\* (our own).

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1), [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1). It says: “Then we have for all f ∈ L²(ℝᵈ) f = 1/⟨g̃, g⟩ ∬ℝ²ᵈ Vg f(x, ω) Mω Tx g̃ d(x, ω).”

**Sources:**

- [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1)

### Extending by continuity defines the Fourier transform on all of L²

**Remember:** The Fourier transform on L²(ℝ) is the unique continuous extension of the L²-norm-preserving integral ∫f(x)exp(−2πixξ) dx from dense L¹ ∩ L² to L²(ℝ).

*Makes the theorem clean to state or prove.* MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 46E30. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On the dense subspace L¹∩L² of L²(ℝ), the Fourier integral ∫f(x)exp(−2πixξ) dx converges and preserves the L² norm. The Fourier transform on L²(ℝ) is the unique continuous extension of this map to all of L²(ℝ).

**Problem.** The Fourier transform is a unitary map of L²(ℝ) onto itself, even when the Fourier integral of an L² function fails to converge.

**How the definition helps.** An isometry on a dense subspace extends uniquely to an isometry on the whole space (our own explanation). Its range is closed, and by Fourier inversion it contains the smooth rapidly decreasing functions, which are dense. So the extension is onto and hence unitary.

**Wikipedia:** [Plancherel theorem](https://en.wikipedia.org/wiki/Plancherel_theorem). It says: “In effect, this makes it possible to speak of Fourier transforms of L² functions.”

**Sources:**

- [Plancherel, M. (1910). Contribution à l'étude de la représentation d'une fonction arbitraire par des intégrales définies. Rendiconti del Circolo Matematico di Palermo 30(1), 289–335.](https://doi.org/10.1007/BF03014877)

### Interior support prevents Fourier aliasing

**Remember:** Interior support means finite positive measures ν live in a fixed closed interval strictly inside (−½, ½), with Fourier transform ν̂(ξ) = ∫exp(−2πixξ) dν(x).

*Rules out counterexamples. Confidence: medium.* MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 42A16. arXiv math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Interior support means that the finite positive measures ν considered are supported in one fixed closed interval strictly inside (−½, ½). The Fourier transform of ν is ν̂(ξ) = ∫exp(−2πixξ) dν(x).

**Problem.** For a sequence of measures with interior support and uniformly bounded masses, convergence of ν̂ at every integer frequency implies convergence at every real frequency. This fails if the endpoints ±½ are allowed.

**How the definition helps.** The gap before the endpoints lets each wave exp(−2πixξ), restricted to the fixed interval, extend to a continuous function of period one (our own). This extension is a uniform limit of trigonometric polynomials, whose integrals converge by hypothesis, and the common mass bound controls the error (our own). Unit masses alternating between −½ and ½ have the same transform at every integer frequency but alternate in sign at frequency ½.

**Paper or page:** [Sharpness of the Mockenhaupt-Mitsis-Bak-Seeger Fourier restriction theorem in all dimensions](https://arxiv.org/abs/2505.19526v1). It says: “If (ν̂ₖ(s)) converges for each s ∈ ℤᵈ, then (ν̂ₖ(ξ)) converges for each ξ ∈ ℝᵈ.”

**Sources:** none listed.

### Multiplier symbols give Laurent norms

**Remember:** The Laurent operator of continuous m on the circle convolves square-summable sequences on ℤ with m's Fourier coefficients, becoming multiplication by m.

*True by definition.* MSC 42A45 (Multipliers in one variable harmonic analysis), 42A16. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Laurent operator of a continuous function m on the circle acts on square-summable sequences indexed by ℤ by convolution with the Fourier coefficients of m. Under the Fourier series map it becomes multiplication by m.

**Problem.** The operator norm of the Laurent operator on square-summable sequences equals the supremum of \|m\|.

**How the definition helps.** Parseval's identity makes the Fourier series map unitary, so the norm equals that of multiplication by m on L² of the circle (our own). Multiplication has norm at most max\|m\|, and functions concentrated on short arcs near a maximum point give the reverse inequality (our own).

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1). It says: “‖L(m)‖ₒₚ = ‖m‖∞”

**Sources:**

- [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1)

### Tapered cutoffs give integrable kernels

**Remember:** The Bochner–Riesz mean of order δ &gt; 0 and radius R multiplies the Fourier transform by the tapered cutoff (1 − (ξ/R)²)₊ᵟ, vanishing at \|ξ\| = R.

*Rules out counterexamples.* MSC 42A45 (Multipliers in one variable harmonic analysis), 42A38. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Bochner–Riesz mean of order δ &gt; 0 at radius R multiplies the Fourier transform by the cutoff (1 − (ξ/R)²)₊ᵟ. This cutoff tapers to zero at \|ξ\| = R instead of jumping.

**Problem.** For each δ &gt; 0, the Bochner–Riesz means of order δ are uniformly bounded on L¹ as R varies. The sharp interval cutoff does not give a bounded L¹ operator.

**How the definition helps.** The kernel of the tapered cutoff decays like \|x\|⁻¹⁻ᵟ, so it is integrable, and changing R does not change its L¹ norm (our own). A convolution with an integrable kernel is bounded on L¹ by the kernel's L¹ norm (our own). The sharp cutoff gives a rescaled sinc kernel, which has infinite L¹ norm. A bound for it, applied to approximate identities of unit mass, would put that kernel in L¹ by Fatou's lemma.

**Wikipedia:** [Bochner–Riesz mean](https://en.wikipedia.org/wiki/Bochner%E2%80%93Riesz_mean). It says: “may be written as convolution operators, where the convolution kernel is an approximate identity.”

**Sources:** none listed.

### The Hilbert transform multiplier squares to minus one

**Remember:** On L²(ℝ), the Hilbert transform H multiplies the Fourier transform by −i on positive frequencies and by i on negative frequencies.

*True by definition.* MSC 42A50 (Conjugate functions, conjugate series, singular integrals), 42B10. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** On square-integrable functions on ℝ, the Hilbert transform H multiplies the Fourier transform by −i at positive frequencies and by i at negative frequencies.

**Problem.** For every square-integrable u on the real line, H(H(u)) = −u. The inverse of H is therefore −H.

**How the definition helps.** Applying H twice multiplies by (−i)² or i², which is −1 at almost every frequency. This multiplier agrees with the principal value integral with kernel 1/(πt), and proving that agreement is where the analysis lies (our own).

**Wikipedia:** [Hilbert transform](https://en.wikipedia.org/wiki/Hilbert_transform). It says: “The signal is negated; i.e., H(H(u)) = −u”

**Sources:**

- [M. Riesz (1928), Sur les fonctions conjuguées, Mathematische Zeitschrift](https://doi.org/10.1007/BF01171098)

### The Bohr compactification turns almost periodic means into Haar integrals

**Remember:** The Bohr compactification bℝ is a compact group receiving ℝ densely and extending every exp(iλx); uniformly almost periodic functions are continuous restrictions from bℝ.

*True by definition. Confidence: medium.* MSC 42A75 (Classical almost periodic functions, mean periodic functions), 43A60, 28C10. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Bohr compactification bℝ is a compact group with a continuous homomorphism from ℝ onto a dense subgroup. Every wave exp(iλx), with λ real, extends to a continuous character of bℝ. A function on ℝ is uniformly almost periodic if it is the restriction of a continuous function on bℝ.

**Problem.** For a uniformly almost periodic function, the averages over \[−T, T\] converge as T tends to infinity. Their limit is translation invariant and equals the integral of the continuous function on bℝ against the invariant probability measure.

**How the definition helps.** Haar probability measure on bℝ gives a translation-invariant integral of the continuous extension (our own). For each wave exp(iλx), both the Haar integral and the limit of the interval averages equal 1 if λ = 0 and 0 otherwise. Both are bounded by the uniform norm, and sums of waves are uniformly dense by Stone–Weierstrass, so the formula follows (our own).

**Wikipedia:** [Almost periodic function](https://en.wikipedia.org/wiki/Almost_periodic_function). It says: “The space of uniform almost periodic functions on G can be identified with the space of all continuous functions on the Bohr compactification of G.”

**Sources:**

- [H. Bohr, Zur Theorie der fast periodischen Funktionen I, Acta Mathematica 45 (1925)](https://doi.org/10.1007/BF02395468)

### Uniform trigonometric approximation makes almost periodic functions an algebra

**Remember:** A complex function on ℝ is uniformly almost periodic if it is a uniform limit of trigonometric polynomials, finite sums of waves a·exp(iλx) with real λ.

*True by definition.* MSC 42A75 (Classical almost periodic functions, mean periodic functions), 43A60. arXiv math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex function on ℝ is uniformly almost periodic if it is a uniform limit of trigonometric polynomials. A trigonometric polynomial is a finite sum of waves a·exp(iλx) with real λ.

**Problem.** Sums, products and uniform limits of uniformly almost periodic functions remain uniformly almost periodic.

**How the definition helps.** Trigonometric polynomials form an algebra because the product of two waves is a wave whose frequency is the sum of theirs (our own). Sums and products of bounded functions are continuous under uniform convergence, so the uniform closure is again an algebra. A closure is closed under uniform limits.

**Wikipedia:** [Almost periodic function](https://en.wikipedia.org/wiki/Almost_periodic_function). It says: “Bohr (1925) defined the uniformly almost-periodic functions as the closure of the trigonometric polynomials with respect to the uniform norm”

**Sources:**

- [H. Bohr, Zur Theorie der fast periodischen Funktionen I, Acta Mathematica 45 (1925)](https://doi.org/10.1007/BF02395468)

### Continuity excludes Bochner counterexamples

**Remember:** A function f: ℝ → ℂ is positive definite if every matrix \[f(xᵢ − xⱼ)\] for real x₁,…,xₙ is positive semidefinite, here also requiring continuity at 0.

*Rules out counterexamples.* MSC 42A82 (Positive definite functions in one variable harmonic analysis), 43A35. arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A function f from ℝ to ℂ is positive definite if the matrix \[f(xᵢ − xⱼ)\] is positive semidefinite for all real points x₁,…,xₙ. The class for this theorem also requires f to be continuous at 0.

**Problem.** A positive definite function on ℝ continuous at zero is the Fourier transform of a finite positive measure.

**How the definition helps.** The matrix test on three points gives \|f(x+h) − f(x)\|² ≤ 2f(0)(f(0) − Re f(h)), so continuity at 0 spreads to every point (our own). Bochner's theorem then gives the measure for the continuous positive definite function f. Continuity is needed because the Fourier transform of a finite measure is continuous. The indicator of {0} is positive definite but is not such a transform (our own).

**Wikipedia:** [Positive-definite function](https://en.wikipedia.org/wiki/Positive-definite_function). It says: “any continuous positive-definite function on the real line is the Fourier transform of a (positive) measure.”

**Sources:**

- [Salomon Bochner, Monotone Funktionen, Stieltjessche Integrale und harmonische Analyse (1933)](https://doi.org/10.1007/bf01452844)

### Alternation makes symplectic transforms involutive

**Remember:** With σ((x,ξ),(y,η)) = ξ·y − x·η on ℝ²ᵈ, the symplectic Fourier transform sends f to z ↦ ∫f(w)exp(−2πiσ(z,w)) dw, extended from L¹ ∩ L² to L².

*True by definition.* MSC 42B10 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On ℝ²ᵈ put σ((x,ξ),(y,η)) = ξ·y − x·η, which changes sign when its two arguments swap. The symplectic Fourier transform sends f to the function whose value at z is ∫f(w)exp(−2πiσ(z,w))dw, extended from L¹∩L² to L² by continuity.

**Problem.** Applying the symplectic Fourier transform twice gives the original function in square-integral norm.

**How the definition helps.** The inverse of a unitary integral transform has the kernel with arguments swapped and the exponential conjugated (our own). Antisymmetry of σ makes that kernel equal to the original one, so the transform is its own inverse (our own). Unitarity follows from ordinary Plancherel, because σ(z,w) = z·Jw for the measure-preserving map J(y,η) = (−η,y) (our own).

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596). It says: “The symplectic Fourier transform is unitary and involutive”

**Sources:** none listed.

### Small tails force large supports

**Remember:** A signal in L²(ℝᵈ) is ε-concentrated on a measurable set T if its L² norm outside T is at most ε times its total norm.

*Makes the theorem clean to state or prove.* MSC 42B10 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A square-integrable signal on ℝᵈ is ε-concentrated on a measurable set T if its L² norm outside T is at most ε times its total norm.

**Problem.** Let a unit signal be ε-concentrated on T, with Fourier transform (kernel exp(−2πix·ξ)) δ-concentrated on Ω, and ε + δ ≤ 1. Then \|T\|\|Ω\| ≥ (1 − ε − δ)² whenever the product of the volumes is defined.

**How the definition helps.** Cutting to T and then to Ω changes the unit signal by at most ε + δ, so the twice-cut signal has norm at least 1 − ε − δ (our own). The operator that makes both cuts has a kernel of modulus one on Ω × T and zero elsewhere (our own). Cauchy–Schwarz bounds its norm by √(\|T\|\|Ω\|), which gives the inequality (our own).

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596). It says: “Let f ∈ L²(ℝᵈ) (not the zero-function) be εₜ-concentrated on T ⊂ ℝᵈ”

**Sources:**

- [David L. Donoho and Philip B. Stark, Uncertainty Principles and Signal Recovery (1989)](https://doi.org/10.1137/0149053)

### The Leray multiplier projects vector fields onto divergence-free fields

**Remember:** The Leray map P multiplies the Fourier transform of an L² vector field on ℝⁿ at ξ ≠ 0 by I − ξξᵀ/\|ξ\|², projecting out the component along ξ.

*True by definition.* MSC 42B15 (Multipliers for harmonic analysis in several variables), 35Q30, 76D05. arXiv math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Leray map P multiplies the Fourier transform of a square-integrable vector field on ℝⁿ by the matrix I − ξξᵀ/\|ξ\|². At each frequency ξ ≠ 0, this matrix removes the component of a vector along ξ.

**Problem.** The Leray map is the orthogonal projection onto the fields with zero divergence. It sends ∇φ to zero for every smooth φ of compact support.

**How the definition helps.** At almost every frequency the multiplier is the orthogonal projection onto the vectors perpendicular to ξ (our own). A field has zero divergence exactly when its Fourier transform is perpendicular to ξ, and a gradient has Fourier transform parallel to ξ. So P keeps the first and kills the second. Plancherel turns this frequency-wise projection into the orthogonal projection on L².

**Wikipedia:** [Leray projection](https://en.wikipedia.org/wiki/Leray_projection). It says: “This definition must be understood in the sense of pseudo-differential operators: its matrix valued Fourier multiplier m(ξ) is given by”

**Sources:** none listed.

### Cube averages give singular-integral cancellation

**Remember:** At height λ &gt; 0, the Calderón–Zygmund decomposition takes maximal dyadic cubes Q where \|f\| has average &gt; λ, with bad part f minus its Q-average on Q and 0 outside.

*True by definition.* MSC 42B20 (Singular and oscillatory integrals (Calderón-Zygmund, etc.)), 42B25. arXiv math.CA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Calderón–Zygmund decomposition of an integrable f at height λ &gt; 0 takes the maximal dyadic cubes Q where the average of \|f\| exceeds λ. The bad part on Q equals f minus its average over Q on Q, and zero outside Q.

**Problem.** Each bad part has integral zero. Outside its cube, the singular integral of a bad part is unchanged when the kernel's value at the cube's center is subtracted from the kernel.

**How the definition helps.** The integral is zero because the cube average is subtracted (our own). At a point outside the cube, the kernel value at the cube's center is constant in the integration variable, so its integral against the bad part vanishes. Hence that value can be subtracted from the kernel without changing the output.

**Wikipedia:** [Calderón–Zygmund lemma](https://en.wikipedia.org/wiki/Calder%C3%B3n%E2%80%93Zygmund_lemma). It says: “has the beneficial property that its average value is zero on each of these cubes.”

**Paper or page:** [Twisted bilinear spherical maximal functions](https://arxiv.org/abs/2410.17583v1). It says: “∫ over Qᵢ,ᵧ hᵢ(x,y) dx = 0”

**Sources:**

- [Alberto P. Calderón and Antoni Zygmund, On the existence of certain singular integrals (1952)](https://doi.org/10.1007/bf02392130)

### Riesz transform multipliers recover second derivatives from the Laplacian

**Remember:** The j-th Riesz transform Rⱼ on L²(ℝⁿ) multiplies the Fourier transform by −iξⱼ/\|ξ\| for ξ ≠ 0.

*True by definition. Confidence: medium.* MSC 42B20 (Singular and oscillatory integrals (Calderón-Zygmund, etc.)), 35J05. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The j-th Riesz transform Rⱼ on square-integrable functions on ℝⁿ multiplies the Fourier transform by −iξⱼ/\|ξ\| for ξ ≠ 0, a multiplier of size at most one.

**Problem.** For every smooth, rapidly decreasing u, ∂ᵢ∂ⱼu = −RᵢRⱼΔu. The square-integral norm of ∂ᵢ∂ⱼu is at most that of Δu.

**How the definition helps.** With the kernel exp(−ix·ξ), both ∂ᵢ∂ⱼu and −RᵢRⱼΔu have Fourier transform −ξᵢξⱼû (our own). The product of two Riesz multipliers has size at most one, so Plancherel bounds the norm of ∂ᵢ∂ⱼu by that of Δu.

**Wikipedia:** [Riesz transform](https://en.wikipedia.org/wiki/Riesz_transform). It says: “The Riesz transforms are given by a Fourier multiplier.”

**Sources:**

- [A. P. Calderón and A. Zygmund (1952), On the existence of certain singular integrals, Acta Mathematica](https://doi.org/10.1007/BF02392130)

### Disjoint bands preserve energy

**Remember:** The dyadic square function of f ∈ L²(ℝᵈ) is (∑ⱼ\|fⱼ\|²)¹ᐟ², where each fⱼ keeps only frequencies in 2ʲ ≤ \|ξ\| &lt; 2ʲ⁺¹.

*True by definition.* MSC 42B25 (Maximal functions, Littlewood-Paley theory). arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For f ∈ L²(ℝᵈ) and each integer j, let fⱼ keep the frequencies of f in the ring 2ʲ ≤ \|ξ\| &lt; 2ʲ⁺¹. That is, the Fourier transform of fⱼ equals that of f on the ring and is zero elsewhere. The dyadic square function of f is (∑ⱼ\|fⱼ\|²)¹ᐟ².

**Problem.** For every f ∈ L²(ℝᵈ), the L² norm of the dyadic square function of f equals the L² norm of f.

**How the definition helps.** Plancherel gives ‖fⱼ‖² as the integral of \|f̂\|² over the j-th ring (our own). The rings are disjoint and miss only the null set {0}, so ∑ⱼ‖fⱼ‖² = ‖f̂‖² = ‖f‖² (our own). This sum is the squared L² norm of the dyadic square function.

**Wikipedia:** [Littlewood–Paley theory](https://en.wikipedia.org/wiki/Littlewood%E2%80%93Paley_theory). It says: “this gives a so-called "dyadic decomposition" of f”

**Sources:** none listed.

### Dual weights preserve Muckenhoupt bounds

**Remember:** For 1 &lt; p &lt; ∞ and q = p/(p−1), the dual weight of positive locally integrable w is v = w⁻ᑫ⁄ᵖ, and \[w\]ₚ = sup<sub>B</sub> avg<sub>B</sub>(w)·avg<sub>B</sub>(v)ᵖ⁄ᑫ over balls B.

*True by definition.* MSC 42B25 (Maximal functions, Littlewood-Paley theory). arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Fix 1 &lt; p &lt; ∞ and q = p/(p−1). The dual weight of a positive locally integrable weight w is v = w⁻ᑫ⁄ᵖ. The Aₚ constant of w is \[w\]ₚ = sup over balls B of avg<sub>B</sub>(w)·avg<sub>B</sub>(v)ᵖ⁄ᑫ, where avg<sub>B</sub> is the average over B.

**Problem.** The weight w is in Aₚ, meaning that \[w\]ₚ is finite, exactly when v is in A<sub>q</sub>. In that case \[v\]<sub>q</sub> = \[w\]ₚ<sup>(q/p)</sup>.

**How the definition helps.** The dual weight of v at the exponent q is v<sup>(−p/q)</sup> = w, so the A<sub>q</sub> expression for v is avg<sub>B</sub>(v)·avg<sub>B</sub>(w)<sup>(q/p)</sup> (our own). This is avg<sub>B</sub>(w)·avg<sub>B</sub>(v)ᵖ⁄ᑫ raised to the power q/p (our own). Taking suprema over balls gives the formula for the constants.

**Wikipedia:** [Muckenhoupt weights](https://en.wikipedia.org/wiki/Muckenhoupt_weights). It says: “(1/\|B\| ∫ over B ω(x) dx)(1/\|B\| ∫ over B ω(x)⁻ᑫ⁄ᵖ dx)ᵖ⁄ᑫ ≤ C &lt; ∞”

**Sources:**

- [Benjamin Muckenhoupt, Weighted norm inequalities for the Hardy maximal function (1972)](https://doi.org/10.1090/S0002-9947-1972-0293384-6)

### Maximal control extends pointwise convergence

**Remember:** The maximal operator of linear Tₙ is supₙ\|Tₙf\| pointwise, with weak L¹ bound if {supₙ\|Tₙf\| &gt; λ} has measure ≤ C‖f‖₁/λ for one C, all f ∈ L¹, and λ &gt; 0.

*Makes the theorem clean to state or prove.* MSC 42B25 (Maximal functions, Littlewood-Paley theory). arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The maximal operator of a sequence of linear operators Tₙ takes, at each point, the supremum of \|Tₙf\| over n. It has a weak L¹ bound if, for one constant C, the set where it exceeds λ has measure at most C‖f‖₁/λ. This must hold for every integrable f and every λ &gt; 0.

**Problem.** Suppose the operators converge to their inputs almost everywhere on a dense subset of L¹. If the maximal operator has a weak L¹ bound, convergence holds almost everywhere on all of L¹.

**How the definition helps.** The weak bound controls, for all n at once, the error from replacing f by a nearby g in the dense class (our own). Where Tₙg → g, the limit superior of \|Tₙf − f\| is at most the maximal function of f − g plus \|f − g\|. Each of these two terms exceeds λ only on a set of measure at most a constant times ‖f − g‖₁/λ. Letting ‖f − g‖₁ tend to zero shows that the limit superior is zero almost everywhere.

**Paper or page:** [Bounded operators on Martingale Hardy spaces](https://arxiv.org/abs/2201.12134v3). It says: “then Tₙf → f, a.e. for every f ∈ L₁(Gₘ).”

**Sources:**

- [Bounded operators on Martingale Hardy spaces](https://arxiv.org/abs/2201.12134v3)

### Nested cubes give sharp bounds

**Remember:** Dyadic cubes are half-open 2ᵏ-cubes with corners in 2ᵏℤⁿ, and the dyadic maximal function at x is the sup of \|f\|-averages on dyadic cubes containing x.

*True by definition. Confidence: medium.* MSC 42B25 (Maximal functions, Littlewood-Paley theory). arXiv math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A dyadic cube is a half-open cube with side 2ᵏ and corner in 2ᵏℤⁿ, for an integer k. The dyadic maximal function of f takes, at each point, the supremum of the averages of \|f\| over the dyadic cubes containing it.

**Problem.** For integrable f and λ &gt; 0, the volume where the dyadic maximal function exceeds λ is at most ‖f‖₁/λ. The constant one is sharp.

**How the definition helps.** Two dyadic cubes that meet are nested, so the maximal dyadic cubes with average above λ are disjoint (our own). These maximal cubes exist because large cubes have small average, and they cover the set where the function exceeds λ (our own). Each has volume less than its integral of \|f\| divided by λ, and summing over the disjoint cubes gives the bound ‖f‖₁/λ. The indicator of one dyadic cube shows sharpness as λ rises to one.

**Paper or page:** [Muckenhoupt-type weights and the intrinsic structure in Bessel Setting](https://arxiv.org/abs/2304.07986v3), [An alternative approach to sharp L¹ estimates for the dyadic maximal operator](https://arxiv.org/abs/2104.03585v2). It says: “The dyadic maximal function is of weak (1,1)”

**Sources:** none listed.

### The Muckenhoupt condition is exactly what weighted maximal function bounds need

**Remember:** Positive locally integrable w is in Aₚ for 1 &lt; p &lt; ∞ if avg<sub>Q</sub>(w)·avg<sub>Q</sub>(w⁻¹ᐟ⁽ᵖ⁻¹⁾)ᵖ⁻¹ ≤ C across all cubes Q, and in A₁ if avg<sub>Q</sub>(w) ≤ C·w a.e. on each Q.

*Makes the theorem clean to state or prove.* MSC 42B25 (Maximal functions, Littlewood-Paley theory). arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let avg<sub>Q</sub>(g) be the average of g over a cube Q, and let w be a positive locally integrable weight on ℝⁿ. For 1 &lt; p &lt; ∞, w is in Aₚ if avg<sub>Q</sub>(w)·avg<sub>Q</sub>(w⁻¹ᐟ⁽ᵖ⁻¹⁾)ᵖ⁻¹ ≤ C for every cube Q, with one finite C. It is in A₁ if avg<sub>Q</sub>(w) ≤ C·w(x) for almost every x in every cube Q.

**Problem.** Let 1 ≤ p &lt; ∞, and let M be the Hardy–Littlewood maximal operator over cubes. Then the w-measure of {Mf &gt; λ} is at most (C/λᵖ)∫\|f\|ᵖw for all f and λ &gt; 0, with one C, exactly when w is in Aₚ.

**How the definition helps.** The Aₚ condition is the inequality tested on single cubes, so necessity takes a few lines and sufficiency is Muckenhoupt's weighted maximal theorem. For p &gt; 1, test on the dual weight w<sup>(−1/(p−1))</sup> restricted to a cube, truncated if needed. For p = 1, test on indicators of subsets of a cube.

**Paper or page:** [Weighted weak (1,1) estimate for non-commutative square function](https://arxiv.org/abs/2410.00987v3). It says: “For 1≤p&lt;∞, the weak type (p,p) inequality … is true if and only if w satisfies the Muckenhoupt's Aₚ condition.”

**Sources:**

- [Weighted weak (1,1) estimate for non-commutative square function, arXiv:2410.00987 (2024)](https://arxiv.org/abs/2410.00987v3)
- [B. Muckenhoupt, Weighted norm inequalities for the Hardy maximal function, Trans. Amer. Math. Soc. 165 (1972), p. 207](https://doi.org/10.1090/s0002-9947-1972-0293384-6)

### Atom cancellation makes Hilbert transforms integrable

**Remember:** Atoms on ℝ have integral zero, support in a bounded interval I, and bound 1/\|I\|, while atomic H¹ sums ∑cⱼaⱼ with ∑\|cⱼ\| &lt; ∞ and norm inf ∑\|cⱼ\|.

*Rules out counterexamples.* MSC 42B30 (H<sup>p-spaces</sup>), 42A50. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An atom on ℝ is a function supported in a bounded interval I, bounded by 1/\|I\|, and of integral zero. Atomic H¹ consists of the sums ∑cⱼaⱼ of atoms aⱼ with ∑\|cⱼ\| &lt; ∞. Its norm is the infimum of ∑\|cⱼ\| over all such ways to write the function.

**Problem.** The Hilbert transform, the principal value convolution with 1/(πx), maps atomic H¹ boundedly into the integrable functions on the line.

**How the definition helps.** Summing the atoms reduces the theorem to one uniform L¹ bound on the Hilbert transform of an atom. Outside the interval twice as long as I, integral zero lets one subtract the kernel value at the center, which leaves decay \|I\|/x² (our own). Inside that interval, the Cauchy–Schwarz inequality and the L² boundedness of the Hilbert transform give the bound. The indicator of \[0,1\] has no cancellation, and its transform has a nonintegrable 1/\|x\| tail.

**Wikipedia:** [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “When 0 &lt; p ≤ 1, any element f of Hᵖ has an atomic decomposition as a convergent infinite combination of Hᵖ-atoms,”

**Sources:** none listed.

### Hardy atoms force zero mean

**Remember:** A real H¹ atom on ℝⁿ has integral zero, support in a ball, and bound 1/vol(ball), and real H¹ consists of atomic sums ∑cⱼaⱼ with ∑\|cⱼ\| &lt; ∞.

*True by definition.* MSC 42B30 (H<sup>p-spaces</sup>). arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A real H¹ atom on ℝⁿ is a function supported in a ball, bounded by one over the ball's volume, with integral zero. Real H¹ is the set of sums ∑cⱼaⱼ of atoms aⱼ with ∑\|cⱼ\| &lt; ∞.

**Problem.** Every function in real H¹ on ℝⁿ has integral zero. The indicator of the unit ball is integrable but is not in real H¹.

**How the definition helps.** Each atom has L¹ norm at most one, so every such sum converges in L¹. Every atom has integral zero, and integration is continuous in the L¹ norm, so every such sum has integral zero (our own). The indicator of the unit ball has integral equal to the ball's volume, so it is not in real H¹. The atomic decomposition theorem identifies this space with the usual H¹ defined by maximal functions.

**Wikipedia:** [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “any element f of Hᵖ has an atomic decomposition as a convergent infinite combination of Hᵖ-atoms”

**Sources:**

- [Robert Latter, A characterization of Hᵖ(ℝⁿ) in terms of atoms (1978)](https://doi.org/10.4064/sm-62-1-93-101)

### Adjacent averages detect hidden oscillation

**Remember:** Locally integrable f is in BMO if mean \|f − avg<sub>I</sub> f\| is bounded on all intervals, dyadic BMO checks \[k2ʲ,(k+1)2ʲ), and the adjacent bound controls equal-length dyadic mean jumps.

*Rules out counterexamples.* MSC 42B35 (Function spaces arising in harmonic analysis). arXiv math.CA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A locally integrable function on ℝ has bounded mean oscillation if its average absolute deviation from its mean is uniformly bounded over all bounded intervals. Dyadic bounded mean oscillation checks only the dyadic intervals \[k2ʲ,(k+1)2ʲ). The adjacent mean bound requires a uniform bound on the difference of the means over any two adjacent dyadic intervals of equal length.

**Problem.** On ℝ, dyadic bounded mean oscillation together with the adjacent mean bound implies bounded mean oscillation.

**How the definition helps.** Any interval I lies in the union of two adjacent dyadic intervals of equal length, with total length less than 4\|I\| (our own). The two bounds keep f close in average to the first mean on this union, and passing to I costs at most a factor four. The function log x on x &gt; 0, zero elsewhere, has dyadic bounded mean oscillation, but its means across zero differ without bound.

**Wikipedia:** [Bounded mean oscillation](https://en.wikipedia.org/wiki/Bounded_mean_oscillation). It says: “is a function that is in dyadic BMO but not in BMO.”

**Sources:**

- [Fritz John and Louis Nirenberg, On functions of bounded mean oscillation (1961)](https://doi.org/10.1002/cpa.3160140317)

### Defining polynomials by orthogonality makes the three-term recurrence a short argument

**Remember:** For positive μ on ℝ with infinite support and finite moments, monic orthogonal pₙ has degree n, leading coefficient 1, and ∫pₙq dμ = 0 whenever deg q &lt; n.

*True by definition. Confidence: medium.* MSC 42C05 (Orthogonal functions and polynomials, general theory of nontrigonometric harmonic analysis). arXiv math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Fix a positive measure μ on ℝ with infinite support and all moments finite, and put ⟨f,g⟩ = ∫fg dμ. The monic orthogonal polynomial pₙ has degree n, leading coefficient one, and zero inner product with every polynomial of lower degree.

**Problem.** For n≥0, xpₙ=pₙ₊₁+bₙpₙ+aₙpₙ₋₁ with bₙ real, aₙ positive, and p₋₁=0.

**How the definition helps.** Multiplication by x moves across the inner product: ⟨xf,g⟩ = ⟨f,xg⟩. Expand xpₙ in the basis p₀,…,pₙ₊₁, and note ⟨xpₙ,pₖ⟩ = ⟨pₙ,xpₖ⟩ = 0 for k &lt; n − 1, since xpₖ has degree below n (our own). Monicity makes the coefficient of pₙ₊₁ one, and bₙ = ⟨xpₙ,pₙ⟩/‖pₙ‖² is real. The same symmetry gives aₙ = ‖pₙ‖²/‖pₙ₋₁‖² &gt; 0 for n ≥ 1, while a₀ multiplies p₋₁ = 0 and can be any positive number.

**Wikipedia:** [Orthogonal polynomials](https://en.wikipedia.org/wiki/Orthogonal_polynomials). It says: “These recurrence relations are key for deriving properties of orthogonal polynomials.”

**Sources:** none listed.

### Jacobi matrices supply orthogonality measures

**Remember:** For a self-adjoint tridiagonal J on ℓ²(ℤ₊) with positive off-diagonals and all eₙ in Dom(J), its spectral measure ρ at e₁ gives Borel sets B mass ‖1<sub>B</sub>(J)e₁‖².

*True by definition.* MSC 42C05 (Orthogonal functions and polynomials, general theory of nontrigonometric harmonic analysis), 47B36. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let J be a self-adjoint tridiagonal operator on ℓ² of the positive integers, with positive off-diagonal entries and every coordinate vector eₙ in its domain. Its spectral measure ρ at e₁ gives each Borel set B the mass ‖1<sub>B</sub>(J)e₁‖², so that ∫p·q̄ dρ = ⟨p(J)e₁, q(J)e₁⟩ for polynomials p and q.

**Problem.** Run the three-term recurrence read from the rows of J, starting from the constant polynomial one. The resulting polynomials form an orthonormal basis of L² of the spectral measure.

**How the definition helps.** The spectral measure turns integrals of polynomial products into inner products of the vectors p(J)e₁. The recurrence makes the n-th polynomial send e₁ to eₙ₊₁, so the polynomials map to the orthonormal coordinate vectors (our own). These vectors span ℓ², so the spectral theorem makes the polynomials complete in L²(ρ) (our own).

**Paper or page:** [Spectral analysis of Jacobi operators and asymptotic behavior of orthogonal polynomials](https://arxiv.org/abs/2202.02087v1). It says: “The polynomials Pₙ(λ) are orthogonal and normalized in the spaces L²(ℝ; dρ<sub>J</sub>)”

**Sources:**

- [D. R. Yafaev. Spectral analysis of Jacobi operators and asymptotic behavior of orthogonal polynomials](https://arxiv.org/abs/2202.02087v1)

### Matched weights simplify Hilbert recurrences

**Remember:** With Jacobi weight w(x) = (1−x)ᵅ(1+x)ᵝ for α, β &gt; −1 on \[−1,1\] and orthonormal pₙ, its weighted Hilbert transform at t ∈ (−1,1) is p.v. ∫₋₁¹ pₙ(x)w(x)/(x−t) dx.

*True by definition.* MSC 42C05 (Orthogonal functions and polynomials, general theory of nontrigonometric harmonic analysis), 45E05. arXiv math.CA, math.NA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On \[−1,1\] take the Jacobi weight w(x) = (1−x)ᵅ(1+x)ᵝ with α, β &gt; −1 and its orthonormal polynomials pₙ. The weighted Hilbert transform of pₙ at an interior point t is the principal value integral of pₙ(x)w(x)/(x − t) over \[−1,1\].

**Problem.** For n ≥ 1, the weighted Hilbert transforms of the polynomials pₙ satisfy the same three-term recurrence in t as the polynomials pₙ themselves.

**How the definition helps.** Multiplying the weighted Hilbert transform of pₙ by t gives the transform of x·pₙ minus the constant ∫pₙw (our own). This constant is zero for n ≥ 1, because the same weight w makes pₙ orthogonal to constants (our own). A transform weight chosen independently need not cancel this term.

**Paper or page:** [Filtered integration rules for finite Hilbert transforms](https://arxiv.org/abs/2109.10634v1). It says: “satisfy the following three-term recurrence relation”

**Sources:**

- [D. Occorsio, M. G. Russo, W. Themistoclakis. Filtered integration rules for finite Hilbert transforms](https://arxiv.org/abs/2109.10634v1)

### Positive weights force simple roots

**Remember:** Given a positive measure on ℝ with infinite support and finite moments, a monic real degree-n polynomial P is orthogonal when ∫PQ = 0 for all polynomials Q of degree &lt; n.

*Rules out counterexamples.* MSC 42C05 (Orthogonal functions and polynomials, general theory of nontrigonometric harmonic analysis). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Take a positive measure on ℝ with infinite support and all moments finite. A monic real polynomial P of degree n is orthogonal for this measure if ∫PQ = 0 for every polynomial Q of lower degree.

**Problem.** An orthogonal polynomial P of degree n has n distinct real roots, all in the interior of the smallest interval containing the support.

**How the definition helps.** A positive measure gives a nonzero integral to a polynomial of one sign that is not zero on the whole support (our own). Let Q be the product of the linear factors at the sign changes of P inside the interval, so PQ has one sign on the support (our own). Infinite support makes ∫PQ ≠ 0, so orthogonality forces deg Q ≥ n, and P has n distinct interior roots. The signed weights 1, −4, 1 at −1, 0, 1 make the rootless x² + 1 orthogonal to 1 and x.

**Wikipedia:** [Orthogonal polynomials](https://en.wikipedia.org/wiki/Orthogonal_polynomials). It says: “If the measure dα is supported on an interval \[a,b\], all the zeros of Pₙ lie in \[a,b\].”

**Sources:** none listed.

### Raising operators give Fourier eigenfunctions

**Remember:** The raising operator sends h to xh − h′/(2π), and applying it n times to exp(−πx²) gives the degree-n Hermite function up to a constant factor.

*True by definition.* MSC 42C05 (Orthogonal functions and polynomials, general theory of nontrigonometric harmonic analysis), 42A38. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The raising operator sends a function h to xh − h′/(2π). The Hermite function of degree n is the result of applying the raising operator n times to the Gaussian exp(−πx²), up to a constant factor.

**Problem.** With Fourier kernel exp(−2πixξ), the Hermite function of degree n is an eigenfunction of the Fourier transform with eigenvalue (−i)ⁿ.

**How the definition helps.** The Fourier transform turns the raising operator into −i times itself: the transform of the raised h is −i times the raised transform of h (our own). The Gaussian is its own transform, so induction gives the eigenvalue (−i)ⁿ in degree n (our own). The first fact follows from the Fourier rules for multiplication by x and for differentiation (our own).

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596). It says: “The Hermite functions are eigenfunctions of the Fourier transform”

**Sources:** none listed.

### Defining Walsh functions as group characters makes their orthogonality automatic

**Remember:** Walsh functions are the continuous characters to the unit circle of binary sequences 𝔻 under mod-2 addition with fair-digit measure, read on \[0,1) via binary expansion.

*True by definition. Confidence: medium.* MSC 42C10 (Fourier series in special orthogonal functions (Legendre polynomials, Walsh functions, etc.)), 43A40. arXiv math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let 𝔻 be the group of infinite binary sequences under digitwise addition modulo two, with the product measure of fair digits. The Walsh functions are its characters, the continuous homomorphisms to the unit circle, read on \[0,1) through binary expansion.

**Problem.** Distinct Walsh functions are orthogonal for uniform measure on \[0, 1).

**How the definition helps.** Two distinct characters χ and ψ differ at some point t, so translation by t multiplies χψ̄ by a constant c ≠ 1 (our own). Translation preserves the measure, so ∫χψ̄ = c∫χψ̄, which forces the integral to be zero. Binary expansion carries this measure to uniform measure on \[0,1), away from a null set.

**Wikipedia:** [Walsh function](https://en.wikipedia.org/wiki/Walsh_function). It says: “Elements of 𝔻̂ are readily identified with Walsh functions.”

**Sources:** none listed.

### Canonical duals keep Gabor shifts

**Remember:** A Gabor frame is lattice shifts gⱼ of a window g obeying A‖f‖² ≤ ∑ⱼ\|⟨f,gⱼ⟩\|² ≤ B‖f‖² for fixed 0 &lt; A ≤ B &lt; ∞, with canonical dual S⁻¹gⱼ where Sf = ∑ⱼ⟨f,gⱼ⟩gⱼ.

*True by definition.* MSC 42C15 (General harmonic expansions, frames). arXiv math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Gabor frame is a family of shifts gⱼ of one window g along a lattice of time–frequency shifts that satisfies the frame bounds. The frame bounds are A‖f‖² ≤ ∑ⱼ\|⟨f,gⱼ⟩\|² ≤ B‖f‖² for every f in L², with fixed 0 &lt; A ≤ B &lt; ∞. Its canonical dual is the family S⁻¹gⱼ, where Sf = ∑ⱼ⟨f,gⱼ⟩gⱼ is the frame operator.

**Problem.** The canonical dual of a lattice Gabor frame is another Gabor frame on the same lattice.

**How the definition helps.** A lattice shift permutes the frame vectors up to phases, which cancel in S, so S commutes with it (our own). The frame bounds make S invertible, so S⁻¹ commutes with it too (our own). So S⁻¹ applied to a shift of g is the same shift of S⁻¹g, and the canonical dual is the Gabor family of S⁻¹g.

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1). It says: “there exists a dual window g̃ ∈ L²(ℝᵈ) such that the canonical dual frame of 𝒢(g, ℒ) is 𝒢(g̃, ℒ).”

**Sources:** none listed.

### Real phase retrieval works exactly when every split leaves a spanning part

**Remember:** A family of vectors in ℝⁿ has the complement property when every partition of it into two parts leaves at least one part spanning ℝⁿ.

*Rules out counterexamples.* MSC 42C15 (General harmonic expansions, frames), 94A12. arXiv cs.LG, math.FA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A family of measurement vectors in ℝⁿ has the complement property if, for every split of the family into two parts, at least one part spans ℝⁿ.

**Problem.** A finite real measurement family determines every vector up to sign from its absolute inner products exactly when it has the complement property.

**How the definition helps.** The equation \|⟨φ,x⟩\| = \|⟨φ,y⟩\| says that φ is perpendicular to x − y or to x + y, which splits the family in two (our own). If one part spans, the vector it is perpendicular to is zero, so x = ±y (our own). If neither part spans, pick nonzero u and v perpendicular to the two parts. Then u + v and u − v have equal measurements, yet neither equals the other or its negative.

**Paper or page:** [Optimal lower Lipschitz bounds for ReLU layers, saturation, and phase retrieval](https://arxiv.org/abs/2502.09898v1). It says: “For any J ⊆ I, either (φᵢ)ᵢ∈J or (φᵢ)ᵢ∈Jᶜ is a frame for ℝⁿ.”

**Sources:**

- [Daniel Freeman, Daniel Haider, Optimal lower Lipschitz bounds for ReLU layers, saturation, and phase retrieval, arXiv:2502.09898v1 (2025)](https://arxiv.org/abs/2502.09898v1)
- [Radu Balan, Pete Casazza, Dan Edidin, On signal reconstruction without phase, Applied and Computational Harmonic Analysis 20(3), 345–356 (2006)](https://doi.org/10.1016/j.acha.2005.07.001)

### Short windows flatten spectral energy

**Remember:** A short window g ∈ L²(ℝ) vanishes outside an interval of length ≤ 1/P, and its periodized spectral energy is ∑ₙ\|ĝ(y+nP)\|² under kernel exp(−2πixξ).

*Rules out counterexamples.* MSC 42C15 (General harmonic expansions, frames), 42A38. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Fix P &gt; 0. A short window is a function g ∈ L²(ℝ) that vanishes outside an interval of length at most 1/P. Its periodized spectral energy is ∑ₙ\|ĝ(y+nP)\|², with Fourier kernel exp(−2πixξ).

**Problem.** The periodized spectral energy of a short window equals ‖g‖₂²/P for almost every y. This can fail for longer windows.

**How the definition helps.** A short window does not overlap its translates by nonzero multiples of 1/P. By Plancherel, the Fourier coefficients of the periodized spectral energy are the inner products of g with these translates, divided by P (our own). No overlap leaves only the constant coefficient ‖g‖₂²/P, and Fourier uniqueness gives the identity. For P = 1, the indicator of \[0,2\] overlaps its translate by one, which gives a counterexample (our own).

**Paper or page:** [Frequency-dependent stability for Gabor frames](https://arxiv.org/abs/2410.01681v2). It says: “∑ₙ \|ĝ(y + Pn)\|² = (1/P) ‖g‖₂².”

**Sources:**

- [Frequency-dependent stability for Gabor frames](https://arxiv.org/abs/2410.01681v2)

### Zak zeros prevent Gabor frames

**Remember:** The Zak transform is Zg(x,ω) = ∑ₖ g(x−k)exp(2πikω) on \[0,1\]², and g(t−m)exp(2πint) is a Gabor frame when ∑\|⟨f, g(t−m)exp(2πint)⟩\|² lies between fixed positive multiples of ‖f‖².

*Rules out counterexamples.* MSC 42C15 (General harmonic expansions, frames), 42C40. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Zak transform of g ∈ L²(ℝ) is Zg(x,ω) = ∑ₖ g(x−k)exp(2πikω), a square-integrable function on the unit square. The integer shifts g(t−m)exp(2πint) form a Gabor frame if the sum of \|⟨f, g(t−m)exp(2πint)⟩\|² lies between fixed positive multiples of ‖f‖² for every f.

**Problem.** If the Zak transform of g is continuous and has a zero, the integer shifts of g do not form a Gabor frame. In particular, the integer shifts of a Gaussian do not form a Gabor frame.

**How the definition helps.** The Zak transform is unitary and turns the integer shifts of g into Zg times the exponentials on the unit square (our own). So the frame bounds are the essential infimum and supremum of \|Zg\|², and a frame needs \|Zg\| bounded below almost everywhere. A continuous Zg with a zero is arbitrarily small on sets of positive area (our own). For the centered Gaussian the series converges uniformly, and terms k and 1 − k cancel at (½, ½) (our own).

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1). It says: “0 &lt; a ≤ \|Zg(x,ω)\| ≤ b &lt; ∞”

**Sources:** none listed.

### Admissibility gives wavelet reconstruction

**Remember:** A nonzero real ψ ∈ L²(ℝ) is admissible when ∫\|ψ̂(ω)\|²/\|ω\| dω &lt; ∞, and the wavelet coefficient of f at position b and scale a &gt; 0 is ⟨f, a⁻¹ᐟ²ψ((t−b)/a)⟩.

*Rules out counterexamples.* MSC 42C40 (Nontrigonometric harmonic analysis involving wavelets and other special systems). arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A nonzero real ψ ∈ L²(ℝ) is admissible if ∫\|ψ̂(ω)\|²/\|ω\| dω is finite. The wavelet coefficient of a signal f at position b and scale a &gt; 0 is the inner product of f with a⁻¹ᐟ²ψ((t−b)/a).

**Problem.** Let ψ be admissible, and weight position b and scale a by db da/a². Then the adjoint of the wavelet coefficient map recovers every square-integrable signal up to a fixed positive factor.

**How the definition helps.** Integrating \|ψ̂(aω)\|² over all scales a &gt; 0 against da/a gives every nonzero frequency ω the same finite weight, half the admissibility integral (our own). Plancherel in b and this equal weight make the squared norm of the coefficients a fixed positive multiple of ‖f‖² (our own). Polarization turns this into reconstruction by the adjoint up to that factor. A Gaussian is not admissible because its transform is positive at zero.

**Wikipedia:** [Continuous wavelet transform](https://en.wikipedia.org/wiki/Continuous_wavelet_transform). It says: “A wavelet whose admissible constant satisfies \\(0&lt;C\_\\psi&lt;\\infty\\) is called an admissible wavelet.”

**Sources:**

- [A. Grossmann and J. Morlet, Decomposition of Hardy Functions into Square Integrable Wavelets of Constant Shape (1984)](https://doi.org/10.1137/0515056)

### Orthogonal details build wavelet bases

**Remember:** For increasing closed subspaces Vⱼ with dense union and intersection {0}, the detail space Wⱼ is the orthogonal complement of Vⱼ inside Vⱼ₊₁.

*True by definition.* MSC 42C40 (Nontrigonometric harmonic analysis involving wavelets and other special systems). arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let (Vⱼ)ⱼ∈ℤ be increasing closed subspaces of a Hilbert space with dense union and intersection {0}. The detail space Wⱼ is the orthogonal complement of Vⱼ inside Vⱼ₊₁.

**Problem.** Putting together orthonormal bases of all detail spaces gives an orthonormal basis of the full space.

**How the definition helps.** Details at different scales are perpendicular because Wᵢ lies in Vⱼ for i &lt; j while Wⱼ is perpendicular to Vⱼ (our own). Splitting Vⱼ₊₁ = Vⱼ ⊕ Wⱼ repeatedly writes each space as a coarser one plus details (our own). The projections onto Vⱼ tend to zero as j → −∞ and to the identity as j → ∞, which gives completeness.

**Paper or page:** [A characterization of wavelet sets on Vilenkin groups with its application to construction of MRA wavelets](https://arxiv.org/abs/2405.04220v1). It says: “forms an orthonormal basis of L²(G).”

**Sources:**

- [S. G. Mallat, A theory for multiresolution signal decomposition: the wavelet representation (1989)](https://doi.org/10.1109/34.192463)

### Smoothing counts approximate additive relations

**Remember:** The additive energy of a finite real set W at scale η &gt; 0 counts ordered quadruples (a,b,c,d) ∈ W⁴ with \|a+b−c−d\| ≤ η.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 42A05 (Trigonometric polynomials, inequalities, extremal problems), 11B30. arXiv math.CA, math.NT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** Let W be a finite set of real numbers and η &gt; 0. The additive energy of W at scale η is the number of ordered quadruples (a,b,c,d) in W⁴ with \|a+b−c−d\| ≤ η.

**Problem.** Put P(v) = ∑ exp(iav), summing over a in W. On any interval of length H &gt; 0, the integral of \|P(v)\|⁴ is at most CH times the additive energy of W at scale 1/H, with C absolute.

**How the definition helps.** A scaled (sin x / x)² majorizes the interval's indicator, and its Fourier transform vanishes outside \[−1/H, 1/H\] with size at most CH (our own). Expanding \|P\|⁴ as a sum of waves exp(i(a+b−c−d)v) then keeps only quadruples with \|a+b−c−d\| ≤ 1/H, each contributing at most CH (our own).

**Paper or page:** [New large value estimates for Dirichlet polynomials](https://arxiv.org/abs/2405.20552). It says: “\|R(v)\|⁴ dv ⪅ E(W).”

**Sources:**

- [Larry Guth, James Maynard, New large value estimates for Dirichlet polynomials](https://arxiv.org/abs/2405.20552)

### Fourier decay gives positive-volume sumsets

**Remember:** The Fourier dimension of compact E ⊂ ℝ is the sup of s ∈ \[0,1\] for which some probability measure μ on E has \|μ̂(ξ)\| ≤ C(1+\|ξ\|)⁻ˢᐟ² for all ξ ∈ ℝ.

*Rules out counterexamples. Confidence: medium.* MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 28A80. arXiv math.CA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Fourier dimension of a compact set E ⊂ ℝ is the supremum of the s ∈ \[0,1\] with the following property. Some probability measure μ on E has \|μ̂(ξ)\| ≤ C(1+\|ξ\|)⁻ˢᐟ² for all real ξ, with a finite C.

**Problem.** If a compact set has Fourier dimension greater than one half, the set of all sums of two of its points has positive length.

**How the definition helps.** For s &gt; ½ the decay makes μ̂² square-integrable, because \|μ̂\|⁴ ≤ C⁴(1+\|ξ\|)⁻²ˢ (our own). μ∗μ lives on E + E with transform μ̂², so Plancherel gives it an L² density, and E + E has positive length. Base-nine digits 0 to 3 give a set of Hausdorff dimension log 4/log 9 &gt; ½. Its sums use only digits 0 to 6, so they have zero length.

**Paper or page:** [Fourier Dimension and Translation Invariant Linear Equations](https://arxiv.org/abs/2411.06302v1). It says: “Let E ⊂ \[0,1\] be a closed set and μ be a probability measure supported on E satisfying \|μ̂(ξ)\| ≤ C (1+\|ξ\|)⁻ᵝ for some finite positive constant C and β &gt; 1/4.”

**Sources:** none listed.

### Tile counts give lattice spectra

**Remember:** Dual L\* = {ξ : ξ·L ⊂ ℤ} is a spectrum of E if waves exp(2πiξ·x) form an orthogonal basis of L²(E), and E tiles by L if a.e. point lies in one translate E + v.

*Makes the theorem clean to state or prove.* MSC 42B10 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 42B05. arXiv math.CA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The dual lattice L\* of a full-rank lattice L ⊂ ℝᵈ consists of the ξ with ξ·v ∈ ℤ for all v ∈ L. L\* is a spectrum of a set E if the waves exp(2πiξ·x), ξ ∈ L\*, form an orthogonal basis of L²(E). E tiles by L if almost every point lies in exactly one translate E + v, v ∈ L.

**Problem.** A measurable set E of finite positive volume tiles by a lattice L exactly when the dual lattice L\* is a spectrum of E.

**How the definition helps.** The waves of L\* are exactly the L-periodic waves. So their inner products on E are the Fourier coefficients, on one cell of L, of the number of translates covering each point (our own). Orthogonality makes every nonconstant coefficient vanish, so the count is constant, and completeness forces it to be one. Conversely, a tile is one cell cut up and moved by L, and periodic waves cannot see the move, so the cell's Fourier basis carries over (our own).

**Paper or page:** [Orthogonal Fourier Analysis on Domains](https://arxiv.org/abs/2408.15361v3). It says: “Then E tiles ℝᵈ when translated by the lattice L if and only if the dual lattice L\* of L is a spectrum of E.”

**Sources:**

- [Bent Fuglede, Commuting self-adjoint partial differential operators and a group theoretic problem (1974)](https://doi.org/10.1016/0022-1236(74)90072-x)

### Weak porosity is exactly what makes a distance weight an A₁ weight

**Remember:** E ⊂ ℝⁿ is weakly porous if for fixed c, δ ∈ (0,1), every cube Q has a max E-free dyadic subcube of volume M and disjoint E-free dyadic subcubes of volume ≥ δM covering ≥ c\|Q\|.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 42B25 (Maximal functions, Littlewood-Paley theory), 28A75. arXiv math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A set E ⊂ ℝⁿ is weakly porous if there are fixed c, δ ∈ (0,1) with the following property for every cube Q. Let M be the largest volume of a dyadic subcube of Q disjoint from E, and such a subcube must exist. Then pairwise disjoint dyadic subcubes of Q that miss E and have volume at least δM cover at least c\|Q\|.

**Problem.** A weight is in A₁ if its average over each cube is at most C times its essential infimum on the cube. For a nonempty set E ≠ ℝⁿ, the weight dist(x, E)⁻ᵅ is in A₁ for some α &gt; 0 exactly when E is weakly porous.

**How the definition helps.** The A₁ condition compares the cube average of an inverse distance power with its value in the largest hole, where the weight is smallest (our own). Weak porosity says that holes comparable to the largest one fill a fixed fraction of the cube, which keeps that average under control (our own). The quoted characterization theorem proves the equivalence.

**Paper or page:** [Weakly porous sets and Muckenhoupt Aₚ distance functions](https://arxiv.org/abs/2209.06284v2). It says: “As our first main result we show that the distance weight w(x)=dist(x,E)⁻ᵅ belongs to the Muckenhoupt class A₁, for some α&gt;0, if and only if E⊂ℝⁿ is weakly porous.”

**Sources:**

- [Theresa C. Anderson, Juha Lehrbäck, Carlos Mudarra, Antti V. Vähäkangas, Weakly porous sets and Muckenhoupt Aₚ distance functions, arXiv:2209.06284 (2022)](https://arxiv.org/abs/2209.06284v2)

### Gaussian modulation norms survive Fourier transformation

**Remember:** With kernel exp(−2πiy·ξ) and Gaussian g(t) = exp(−π\|t\|²), the modulation norm of f is the joint Lᵖ norm over (x, ξ) of the transform of f(·)g(·−x) at ξ.

*True by definition.* MSC 42B35 (Function spaces arising in harmonic analysis), 42A38. arXiv math.CA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** With waves exp(−2πix·ξ), take the Gaussian window g(x) = exp(−π\|x\|²), which the Fourier transform leaves unchanged. Multiply f by the window translated by x, and take the Fourier transform of the product at ξ. The modulation norm of f is the Lᵖ norm of these values over all positions x and frequencies ξ together.

**Problem.** For 1 ≤ p ≤ ∞, the Fourier transform preserves this norm on Schwartz functions, the smooth functions whose derivatives all decay faster than every inverse power.

**How the definition helps.** Because the window is its own transform, the short-time transform of f̂ is that of f with position and frequency exchanged, one sign reversed and a factor of size one (our own). A single Lᵖ norm over both variables does not change under that change of variables (our own). With separate exponents for position and frequency, the exchange can change the norm.

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1), [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1). It says: “If p = q, then Mᵖ˒ᑫ(ℝᵈ) is invariant under the Fourier transform.”

**Sources:**

- [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1)

### Irrational angles determine signals up to phase

**Remember:** The Gaussian short-time transform is V(f)(x,ξ) = ∫f(t)exp(−π(t−x)²−2πitξ)dt, and two-line measurements record \|V(f)\| on the horizontal axis and the angle-θ line through 0.

*Rules out counterexamples.* MSC 42C15 (General harmonic expansions, frames), 42A38. arXiv math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Gaussian short-time transform of f ∈ L²(ℝ) is V(f)(x,ξ) = ∫f(t)exp(−π(t−x)²)exp(−2πitξ)dt. The two-line measurements of f are the values of \|V(f)\| on the horizontal axis and on the line through the origin at angle θ.

**Problem.** If θ/π is irrational, two square-integrable signals with the same two-line measurements differ only by a constant factor of magnitude one. This can fail when θ is a rational multiple of π.

**How the definition helps.** The Bargmann transform turns the measurements into magnitudes of entire functions on the two lines (our own). Reflection in either line sends the quotient of two such functions to its conjugate reciprocal (our own). Two reflections make the rotation by 2θ, whose powers are dense because θ/π is irrational, so the quotient is a constant of size one. At θ = π/m, zᵐ + i and zᵐ − i have equal magnitudes on both lines.

**Paper or page:** [Phase retrieval of entire functions and its implications for Gabor phase retrieval](https://arxiv.org/abs/2202.03733v5). It says: “Then, there exists an α ∈ ℝ such that f = eⁱᵅ g.”

**Sources:**

- [Phase retrieval of entire functions and its implications for Gabor phase retrieval](https://arxiv.org/abs/2202.03733v5)

### Metaplectic operators preserve Gabor frame bounds

**Remember:** A metaplectic operator for symplectic S on ℝ²ᵈ is a unitary U on L² with Uπ(z)U⁻¹ = c(z)π(Sz) and \|c(z)\| = 1, while frame bounds A, B mean A‖f‖² ≤ ∑ⱼ\|⟨f,hⱼ⟩\|² ≤ B‖f‖².

*True by definition.* MSC 42C15 (General harmonic expansions, frames). arXiv math.CA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let π(z) be the time–frequency shift by z = (x, ξ), and let S be a symplectic linear map of ℝ²ᵈ. A metaplectic operator for S is a unitary U on L² with Uπ(z)U⁻¹ = c(z)π(Sz) for every z, where \|c(z)\| = 1. A family of vectors hⱼ has frame bounds A and B if A‖f‖² ≤ ∑ⱼ\|⟨f,hⱼ⟩\|² ≤ B‖f‖² for every f.

**Problem.** Let U be a metaplectic operator for S, and let the shifts π(z)g over a grid of points z have frame bounds A and B. Then the shifts π(Sz)Ug over the same points z have the same frame bounds.

**How the definition helps.** The frame vector π(Sz)Ug equals Uπ(z)g up to a phase, so its coefficient against f has the same size as that of π(z)g against U⁻¹f (our own). Since ‖U⁻¹f‖ = ‖f‖, both frame bounds carry over.

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1), [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1). It says: “In this case, both systems possess the same frame bounds.”

**Sources:**

- [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1)

### Frequency tiles give wavelet bases

**Remember:** On a Vilenkin dual, the dilation condition partitions the dual a.e. by DᵏEⱼ, and the translation condition partitions the standard cell a.e. by digit translates of pieces of each Eⱼ.

*Makes the theorem clean to state or prove.* MSC 42C40 (Nontrigonometric harmonic analysis involving wavelets and other special systems), 43A70. arXiv math.CA, math.FA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** On the dual of a Vilenkin group, D is the dilation that shifts digit positions, and each nonzero digit j gets a measurable set Eⱼ. The dilation condition says that the dilates DᵏEⱼ, over all integers k and all j, partition the dual group up to null sets. The translation condition says that each Eⱼ cuts into pieces whose digit translates partition the standard frequency cell up to null sets.

**Problem.** Let ψⱼ have Fourier transform the indicator of Eⱼ. The translates and dilates of the ψⱼ form an orthonormal basis exactly when the sets Eⱼ satisfy the dilation condition and the translation condition.

**How the definition helps.** The dilation condition gives orthogonality across scales (our own). The translation condition gives a basis within each set, because translating the pieces carries the standard cell's character basis to Eⱼ (our own). Plancherel moves this basis to the group, and the cited wavelet-set characterization gives the converse.

**Paper or page:** [A characterization of wavelet sets on Vilenkin groups with its application to construction of MRA wavelets](https://arxiv.org/abs/2405.04220v1). It says: “Then Ω is a wavelet set if and only if both of the following conditions hold true:”

**Sources:**

- [J. Liu and C. Zhang, A characterization of wavelet sets on Vilenkin groups with its application to construction of MRA wavelets (2024)](https://arxiv.org/abs/2405.04220v1)

### Matching grids cancel wavelet moments

**Remember:** For width-m de la Vallée Poussin bases Bⱼ on 3n and Cₗ on n Chebyshev zeros xₗ, the wavelet at off-coarse node yⱼ is ψⱼ = Bⱼ − ∑ₗ Cₗ(yⱼ)Bᵢ₍ₗ₎, where xₗ is node i(l).

*True by definition.* MSC 42C40 (Nontrigonometric harmonic analysis involving wavelets and other special systems), 41A10. arXiv math.NA. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let Bⱼ be the de la Vallée Poussin interpolation basis of filter width m on the fine grid of 3n Chebyshev zeros. Let Cₗ be the same kind of basis on the coarse grid of n Chebyshev zeros xₗ. The interpolating wavelet at a fine node yⱼ off the coarse grid is ψⱼ = Bⱼ − ∑ₗ Cₗ(yⱼ)Bᵢ₍ₗ₎, where i(l) indexes xₗ on the fine grid.

**Problem.** Fix an integer filter width m with 1 ≤ m &lt; n. Every interpolating wavelet ψⱼ has zero integral against each monomial of degree at most n − m, with weight 1/√(1−x²) on (−1, 1).

**How the definition helps.** Against the Chebyshev weight, each fine basis function integrates a polynomial q of degree at most n − m to π/(3n) times q at its node (our own). The subtracted sum integrates q to π/(3n) times ∑ₗ Cₗ(yⱼ)q(xₗ), and coarse interpolation reproduces q, so this equals πq(yⱼ)/(3n) (our own). That is also the integral of Bⱼq, so the moment of ψⱼ is zero.

**Paper or page:** [A free parameter depending family of polynomial wavelets on a compact interval](https://arxiv.org/abs/2503.12397v1). It says: “the first n − m moments of the interpolating wavelets ψₙ,ₖᵐ are zero”

**Sources:**

- [A free parameter depending family of polynomial wavelets on a compact interval](https://arxiv.org/abs/2503.12397v1)
