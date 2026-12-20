### Convolution turns into pointwise multiplication under the Fourier transform

**Remember:** Defining (f ∗ g)(x) = ∫f(y)g(x − y) dy splits exp(−2πixξ) into y and x − y factors, so (f ∗ g)̂ = f̂·ĝ.

*True by definition.* Rank \#1221. MSC 42A85 (Convolution, factorization for one variable harmonic analysis), 42A38. arXiv math.CA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For integrable functions f and g on ℝ, their convolution is (f ∗ g)(x) = ∫f(y)g(x − y) dy. Shifting one factor by x while integrating over y matches the additive structure of translation.

**Problem.** For any integrable functions f and g on ℝ, their convolution is integrable and its Fourier transform is the pointwise product (f ∗ g)̂(ξ) = f̂(ξ)ĝ(ξ).

**How the definition helps.** Because the Fourier character factors as exp(−2πixξ) = exp(−2πiyξ)exp(−2πi(x − y)ξ), substituting u = x − y separates the double integral for (f ∗ g)̂ into the product of ∫f(y)exp(−2πiyξ) dy and ∫g(u)exp(−2πiuξ) du (our own). Fubini's theorem justifies swapping the integrals because ‖f ∗ g‖<sub>1</sub> ≤ ‖f‖<sub>1</sub>‖g‖<sub>1</sub> (our own).

**Wikipedia:** [Convolution theorem](https://en.wikipedia.org/wiki/Convolution_theorem). It says: “the Fourier transform of a convolution of two functions (or signals) is the product of their Fourier transforms.”

**Sources:**

- E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction (2003)
- Y. Katznelson, An Introduction to Harmonic Analysis (2004)

### Periodic complex waves turn differentiation into frequency multiplication

**Remember:** Integrating against exp(−inx) lets periodicity transfer d/dx onto the wave, multiplying the nth coefficient by in.

*True by definition.* Rank \#1465. MSC 42A16 (Fourier coefficients, Fourier series of functions with special properties, special Fourier series). arXiv math.CA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an integrable 2π-periodic function f, its Fourier coefficient at an integer n is the average of f(x)exp(−inx) over one period.

**Problem.** For a continuously differentiable 2π-periodic function f, the coefficient of f′ at n equals the coefficient of f at n times i·n.

**How the definition helps.** The wave exp(−inx) has derivative −i·n times itself (our own). Integration by parts moves the derivative from f onto this wave, which brings out the factor i·n, and periodicity cancels the boundary term (our own).

**nLab:** [Fourier transform](https://ncatlab.org/nlab/show/Fourier+transform). It says: “The Fourier transform replaces the operator of differentiation d/dt by the operator of multiplication by the series {2πin}ₙ∈ℤ.”

**Sources:** none listed.

### Projecting onto complex waves extracts Fourier coefficients

**Remember:** Averaging f(x)exp(−inx) over one period kills every wave except n, isolating each Fourier coefficient.

*True by definition.* Rank \#1833. MSC 42A16 (Fourier coefficients, Fourier series of functions with special properties, special Fourier series). arXiv math.CA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an integrable 2π-periodic function f, its Fourier coefficient at an integer n is the average of f(x)exp(−inx) over one period.

**Problem.** In a finite sum of waves exp(imx) with distinct integer frequencies m, the Fourier coefficient at n equals the multiplier of exp(inx). It is zero if that wave is absent.

**How the definition helps.** Multiplying exp(imx) by exp(−inx) gives exp(i(m − n)x), which has average zero unless m = n (our own). So averaging the finite sum term by term leaves only the term with m = n, whose average is its multiplier (our own).

**nLab:** [Fourier transform](https://ncatlab.org/nlab/show/Fourier+transform). It says: “form an orthonormal basis of L₂(S¹, dt)”

**Sources:** none listed.

### Complex waves turn translation into multiplication by a phase

**Remember:** Using exp(−2πixξ) makes shifting x by a pull out the constant phase exp(−2πiaξ) from the Fourier integral.

*True by definition.* Rank \#2556. MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For integrable f on ℝ and real ξ, f̂(ξ) is the integral of f(x)exp(−2πixξ) over ℝ. Because the exponential turns sums into products, the wave at x + a is the wave at x times the constant phase exp(−2πiaξ) (our own).

**Problem.** For integrable f, the transform of f(x−a) is exp(−2πiaξ)f̂(ξ). The transform of exp(2πiax)f(x) is f̂(ξ−a).

**How the definition helps.** Substituting x + a for x in the transform of f(x − a) pulls out the phase exp(−2πiaξ) (our own). Multiplying f by exp(2πiax) combines with the wave to give exp(−2πix(ξ − a)), so the transform shifts by a (our own).

**Paper or page:** [Properties of Fourier Transform/Translation](https://proofwiki.org/wiki/Properties_of_Fourier_Transform/Translation). It says: “Then: ĥ(s) = e<sup>(−2πix₀s)</sup> f̂(s)”

**Sources:** none listed.

### One representative per alias class makes discrete interpolation unique

**Remember:** Frequencies differing by multiples of N agree on 2πj/N, so picking 0 to N−1 makes DFT interpolation unique.

*Rules out counterexamples.* Rank \#2635. MSC 42A15 (Trigonometric interpolation), 65T50. arXiv math.CA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** On the grid of N points 2πj/N, for j from 0 to N − 1, two integer frequencies are aliases if they differ by a multiple of N. Aliased waves exp(ikt) and exp(i(k + N)t) take the same values on the grid. The frequencies 0 through N − 1 give one representative of each class of aliases.

**Problem.** Every list of N complex samples on the grid has exactly one interpolating trigonometric polynomial with frequencies 0 through N − 1.

**How the definition helps.** With one wave from each class, the N sampled waves are orthogonal, so the inverse discrete Fourier transform gives exactly one list of coefficients (our own). Without the restriction, 1 and exp(iNt) give the same samples, so the interpolant is not unique (our own).

**Wikipedia:** [Discrete Fourier transform](https://en.wikipedia.org/wiki/Discrete_Fourier_transform). It says: “aliasing implies that one could add N to any of the complex-sinusoid frequencies”

**Sources:** none listed.

### Even reflection cancels sines in half-range expansions

**Remember:** Reflecting f on \[0, L\] evenly by f(−x) = f(x) makes every sine integrand odd, so all sine coefficients vanish.

*True by definition.* Rank \#8512. MSC 42A16 (Fourier coefficients, Fourier series of functions with special properties, special Fourier series). arXiv math.CA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The even extension of an integrable f on \[0, L\] to \[−L, L\] sets f(−x) = f(x).

**Problem.** The even extension has zero Fourier sine coefficients on \[−L, L\]. Its cosine coefficient at n is (2/L)∫₀ᴸ f(x)cos(nπx/L) dx.

**How the definition helps.** For the even extension, each sine integrand f(x)sin(nπx/L) is odd and each cosine integrand is even. An odd integrand integrates to zero over \[−L, L\], and an even one gives twice its integral over \[0, L\] (our own). Pointwise recovery of f is a separate question for the Fourier convergence theorem (our own).

**Paper or page:** [Fourier Series for Even Function over Symmetric Range](https://proofwiki.org/wiki/Fourier_Series_for_Even_Function_over_Symmetric_Range). It says: “Let f(x) be an even real function defined on the interval (−λ, λ).”

**Sources:** none listed.

### Dyadic Haar step functions build the simplest orthonormal wavelet basis

**Remember:** Scaling ψ = 1\_\[0,1/2) − 1\_\[1/2,1) onto dyadic intervals makes disjoint supports and zero means give an L² basis.

*True by definition.* Rank \#3936. MSC 42C10 (Fourier series in special orthogonal functions (Legendre polynomials, Walsh functions, etc.)), 42C40. arXiv math.CA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Haar mother wavelet is ψ(t) = 1 on \[0, 1/2), −1 on \[1/2, 1), and 0 elsewhere. Its dyadic rescalings ψ<sub>j,k</sub>(t) = 2<sup>(j/2)</sup>ψ(2<sup>j</sup> t − k), together with 1\_\[0,1), form the Haar system on \[0, 1\].

**Problem.** The Haar system is an orthonormal basis of L²(\[0, 1\]), and its partial sums up to scale j equal the dyadic step-function averages of f.

**How the definition helps.** Two dyadic intervals are either disjoint or nested, and whenever one lies strictly inside the other, the coarser Haar function is constant on the finer support while the finer one has integral zero, making inner products vanish immediately (our own). Dyadic step functions are dense in L²(\[0, 1\]), which gives completeness (our own).

**Wikipedia:** [Haar wavelet](https://en.wikipedia.org/wiki/Haar_wavelet). It says: “Haar used these functions to give an example of an orthonormal system for the space of square-integrable functions on the unit interval \[0, 1\].”

**Sources:**

- A. Haar, Zur Theorie der orthogonalen Funktionensysteme, Math. Ann. 69 (1910)
- I. Daubechies, Ten Lectures on Wavelets (1992)

### Complex exponentials swap differentiation and multiplication under Fourier transform

**Remember:** Using exp(−2πixξ) swaps d/dx with multiplication by 2πiξ and d/dξ with multiplication by −2πix.

*True by definition.* Rank \#54. MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For integrable f on ℝ and real ξ, f̂(ξ) is the integral of f(x)exp(−2πixξ) over ℝ. The wave exp(−2πixξ) has x-derivative −2πiξ times itself and ξ-derivative −2πix times itself.

**Problem.** For a smooth rapidly decreasing function f with rapidly decreasing derivatives, the transform of f′ is 2πiξf̂(ξ). The derivative of f̂ is the transform of −2πixf(x).

**How the definition helps.** Integration by parts moves the x-derivative from f onto the wave, which gives the factor 2πiξ, and the decay of f removes the boundary terms (our own). Differentiating under the integral in ξ brings down −2πix, and an integrable bound justifies this (our own).

**nLab:** [Fourier transform](https://ncatlab.org/nlab/show/Fourier+transform). It says: “interchanging coordinate multiplication with partial derivatives”

**Sources:** none listed.

### Positive approximate identities recover functions in Lᵖ norm

**Remember:** Nonnegative unit-mass kernels concentrating at 0 average nearby translates, recovering every Lᵖ function in norm.

*Makes the theorem clean to state or prove.* Rank \#936. MSC 42A85 (Convolution, factorization for one variable harmonic analysis), 42A20. arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A positive approximate identity on the circle is a family of nonnegative kernels with integral one whose mass outside each fixed neighborhood of zero tends to zero. So the averages of translates that they define put almost all weight on small shifts (our own).

**Problem.** For 1 ≤ p &lt; ∞, averaging translates against these kernels recovers every function of finite Lᵖ norm in that norm. In particular, integrable functions with identical Fourier coefficients agree almost everywhere.

**How the definition helps.** Small shifts change an Lᵖ function little in norm, and large shifts get little weight, so the averaging error tends to zero in Lᵖ (our own). The Fejér kernels form such a family. Matching Fourier coefficients give equal Fejér averages and therefore the same L¹ limit (our own).

**Wikipedia:** [Approximate identity](https://en.wikipedia.org/wiki/Approximate_identity). It says: “For example, the Fejér kernels of Fourier series theory give rise to an approximate identity.”

**Sources:** none listed.

### Periodization turns Poisson summation into a Fourier series evaluation

**Remember:** Periodizing ∑f(x + n) puts f̂(k) as its Fourier coefficients, so x = 0 yields ∑f(n) = ∑f̂(k).

*True by definition.* Rank \#1933. MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 42A16, 43A25. arXiv math.CA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The periodization of a function f on ℝ is the sum of all its integer translates f(x + n), when this sum converges absolutely. It has period one.

**Problem.** Suppose f and all its derivatives decay faster than every inverse power at infinity, and use the Fourier kernel exp(−2πixξ). Then the sums of f and of its Fourier transform over the integers agree.

**How the definition helps.** The Fourier coefficient of the periodization at each integer k is f̂(k), because the translates of the unit interval cover ℝ. Rapid decay of f and its derivatives makes the periodization smooth, so its Fourier series converges absolutely to it (our own). Its value at zero is the sum of the f(n), and its Fourier series there gives the sum of the f̂(k) (our own).

**Wikipedia:** [Poisson summation formula](https://en.wikipedia.org/wiki/Poisson_summation_formula). It says: “the Fourier series coefficients of \\(s<sub>P</sub>(x)\\) are \\(\\frac{1}{P} S\\left(\\frac{k}{P}\\right)\\)”

**Paper or page:** [Poisson Summation Formula](https://proofwiki.org/wiki/Poisson_Summation_Formula). It says: “Then: ∑ₙ∈ℤ f(n) = ∑ₘ∈ℤ f̂(m)”

**Sources:** none listed.

### Writing the Fejér kernel as a square makes it nonnegative

**Remember:** Defining F<sub>n</sub>(x) = \|∑<sub>k=0</sub><sup>n−1</sup> exp(ikx)\|²/n makes nonnegativity and unit period average immediate.

*True by definition.* Rank \#2125. MSC 42A24 (Summability and absolute summability of Fourier and trigonometric series). arXiv math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For each integer n ≥ 1, the nth Fejér kernel is Fₙ(x) = \|∑ₖ₌₀ⁿ⁻¹ exp(ikx)\|²/n for real x, the squared size of the sum of n consecutive waves, divided by n.

**Problem.** Each Fejér kernel is nonnegative everywhere, and its average over one period is one.

**How the definition helps.** A squared modulus is never negative (our own). Expanding the square gives n diagonal terms equal to one and off-diagonal waves of nonzero frequency, which have average zero, so the average is n/n = 1 (our own).

**Wikipedia:** [Fejér kernel](https://en.wikipedia.org/wiki/Fej%C3%A9r_kernel). It says: “The Fejér kernel is a positive summability kernel.”

**Sources:** none listed.

### Defining the Poisson kernel by Fourier weights r<sup>\|k\|</sup> makes radii multiply

**Remember:** Giving P<sub>r</sub> Fourier coefficients r<sup>\|k\|</sup> turns circle convolution into multiplying r<sup>\|k\|·s^\|k\|</sup> = (rs)<sup>\|k\|</sup>.

*True by definition.* Rank \#1661. MSC 42A24 (Summability and absolute summability of Fourier and trigonometric series). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For 0 &lt; r &lt; 1, define the circle Poisson kernel Pᵣ by its Fourier coefficients: r to the power \|k\| at each frequency k.

**Problem.** For 0 &lt; r, s &lt; 1, the convolution of Pᵣ and Pₛ over the circle, with normalized measure, is the kernel at radius rs.

**How the definition helps.** Convolution with normalized measure multiplies Fourier coefficients. So the convolution of Pᵣ and Pₛ has coefficient r to the \|k\| times s to the \|k\| at frequency k (our own). This is (rs) to the \|k\|, the coefficient of the kernel at radius rs (our own). Fourier uniqueness then gives equality (our own).

**Wikipedia:** [Poisson kernel](https://en.wikipedia.org/wiki/Poisson_kernel). It says: “After the Fourier transform, convolution with Pᵣ(θ) becomes multiplication by the sequence”

**Sources:** none listed.

### Integrable Fourier transforms invert absolutely and continuously

**Remember:** Requiring both f and f̂ in L¹(ℝ) makes ∫f̂(ξ)exp(2πixξ) dξ converge absolutely to the continuous version of f.

*Rules out counterexamples.* Rank \#4416. MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A function on ℝ is integrable if the integral of its absolute value is finite. For integrable f, the Fourier transform is f̂(ξ) = ∫f(x)exp(−2πixξ) dx. If f̂ is also integrable, the inverse transform at x is ∫f̂(ξ)exp(2πixξ) dξ.

**Problem.** An integrable function with integrable Fourier transform equals its absolutely convergent inverse transform almost everywhere. Equality holds wherever the original function is continuous.

**How the definition helps.** The wave has modulus one and f̂ is integrable, so the inverse transform integral converges absolutely at every point and defines a continuous function (our own). Fourier inversion identifies this continuous function with f almost everywhere, and so at each point where f is continuous (our own). The condition excludes the indicator of \[−1, 1\], whose transform sin(2πξ)/(πξ) has infinite absolute integral (our own).

**Wikipedia:** [Fourier inversion theorem](https://en.wikipedia.org/wiki/Fourier_inversion_theorem). It says: “Furthermore, we assume that the Fourier transform is also integrable.”

**Sources:** none listed.

### Bandlimiting makes integer sampling injective and lossless

**Remember:** Bandlimiting f̂ to \[−1/2, 1/2\] makes integer samples f(n) the Fourier coefficients of f̂, recovering f uniquely.

*Rules out counterexamples.* Rank \#3531. MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 94A20. arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** An L² signal is bandlimited to \[−½, ½\] if its Fourier transform, with kernel exp(−2πitξ), vanishes almost everywhere outside that interval. The signal is then taken in its continuous version, the inverse transform integral over the interval.

**Problem.** A signal that is bandlimited to \[−½, ½\] is uniquely determined by its values at the integers.

**How the definition helps.** The value of the signal at an integer n is the integral of the transform times exp(2πinξ) over \[−½, ½\], a Fourier coefficient of the transform. So the integer samples give all Fourier coefficients of the transform on \[−½, ½\], and these coefficients determine an L² function on that interval (our own). Without the band limit, multiplication by exp(2πit) keeps the integer samples but shifts the transform outside the interval (our own).

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1). It says: “Then f can be reconstructed from its samples on ℤ by the formula”

**Sources:**

- [C. E. Shannon, Communication in the Presence of Noise (1949)](https://doi.org/10.1109/jrproc.1949.232969)

### Squared-distance spreads give the Fourier uncertainty inequality

**Remember:** Measuring position and frequency spread by L² variances turns Heisenberg uncertainty into Cauchy–Schwarz.

*Makes the theorem clean to state or prove.* Rank \#3559. MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let w be a density on ℝ with integral one and mean μ = ∫xw(x) dx. Its spread is the square root of ∫(x − μ)²w(x) dx. The position spread of f uses w = \|f\|², and the frequency spread uses w = \|f̂\|², with Fourier kernel exp(−2πixξ).

**Problem.** Suppose f is smooth, f and all its derivatives decrease rapidly, and ∫\|f\|² = 1. The product of its position and frequency spreads is at least 1/(4π).

**How the definition helps.** The two spreads are L² norms of f and f̂ multiplied by the centered variable (our own). After a shift and a phase factor center both densities at zero, Plancherel turns the frequency spread into ‖f′‖₂/(2π) (our own). Integration by parts gives 2 Re ⟨xf, f′⟩ = −1, and Cauchy–Schwarz turns this into the bound 1/(4π) (our own).

**Wikipedia:** [Uncertainty principle](https://en.wikipedia.org/wiki/Uncertainty_principle). It says: “A nonzero function and its Fourier transform cannot both be sharply localized at the same time.”

**Sources:** none listed.

### Step-function L¹ density forces Fourier transforms to vanish at infinity

**Remember:** Approximating L¹ functions by step functions turns explicit 1/ξ interval integrals into f̂(ξ) → 0 immediately.

*True by definition.* Rank \#5597. MSC 42A16 (Fourier coefficients, Fourier series of functions with special properties, special Fourier series), 42A38. arXiv math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Lebesgue space L¹(ℝ) is the completion of finite linear combinations of interval indicator functions (step functions) under the integral norm ‖f‖₁ = ∫\|f(x)\| dx, and the Fourier transform maps f to f̂(ξ) = ∫f(x)e<sup>−iξx</sup> dx.

**Problem.** For every integrable function f ∈ L¹(ℝ), its Fourier transform vanishes at infinity: lim<sub>\|ξ\|→∞</sub> f̂(ξ) = 0, and likewise f̂(n) → 0 for periodic L¹ functions (Riemann–Lebesgue lemma).

**How the definition helps.** On a single interval indicator 1<sub>\[a,b\]</sub>, direct integration yields (e<sup>−iξa</sup> − e<sup>−iξb</sup>)/(iξ), which is O(1/\|ξ\|) and vanishes at infinity (our own). Because \|f̂(ξ) − ĝ(ξ)\| ≤ ‖f − g‖₁ uniformly in ξ, approximating f within ε in L¹ by a step function g immediately transfers decay at infinity to all of L¹ (our own).

**Wikipedia:** [Riemann–Lebesgue lemma](https://en.wikipedia.org/wiki/Riemann%E2%80%93Lebesgue_lemma). It says: “In mathematics, the Riemann–Lebesgue lemma, named after Bernhard Riemann and Henri Lebesgue, states that the Fourier transform or Laplace transform of an L¹ function vanishes at infinity.”

**Sources:**

- Stein &amp; Shakarchi, Fourier Analysis: An Introduction (2003)
- Katznelson, An Introduction to Harmonic Analysis (2004)

### Closed-form Dirichlet kernel makes Fourier convergence local

**Remember:** Writing S<sub>n</sub> f as convolution with D<sub>n</sub>(t) = sin((n+1/2)t)/sin(t/2) makes distant values cancel by Riemann–Lebesgue.

*True by definition.* Rank \#5027. MSC 42A63 (Uniqueness of trigonometric expansions, uniqueness of Fourier expansions, Riemann theory, localization), 43A50. arXiv math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Dirichlet kernel Dₙ(t) is the sum of exp(ikt) for integers k from −n to n, which equals sin((n + ½)t)/sin(t/2). The nth Fourier partial sum at x is the integral of f(x − t)Dₙ(t) in normalized circle measure, so only this oscillating kernel depends on n (our own).

**Problem.** If two integrable circle functions agree near a point, the difference of their Fourier partial sums tends to zero at that point.

**How the definition helps.** The difference of the two partial sums is the integral of their difference g(x − t) times Dₙ(t), and g(x − t) vanishes for small t (our own). So g(x − t)/sin(t/2) is integrable, and the Riemann–Lebesgue lemma sends its integral against sin((n + ½)t) to zero (our own).

**Wikipedia:** [Dirichlet kernel](https://en.wikipedia.org/wiki/Dirichlet_kernel). It says: “The convolution of Dₙ(x) with any function f of period 2π is the nth-degree Fourier series approximation to f”

**Sources:** none listed.

### Logarithmic Lebesgue constants force divergent continuous Fourier series

**Remember:** The L¹ norm of the Dirichlet kernel equals the C(𝕋) norm of S<sub>n</sub>, so its Ω(log n) blow-up forces divergence.

*True by definition.* Rank \#5151. MSC 42A20 (Convergence and absolute convergence of Fourier and trigonometric series), 42A05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The nth Lebesgue constant L<sub>n</sub> = (1/(2π))∫<sub>−π</sub><sup>π</sup> \|D<sub>n</sub>(t)\| dt is the L¹ norm of the Dirichlet kernel D<sub>n</sub>(t) = sin((n + 1/2)t)/sin(t/2). By duality on C(𝕋), L<sub>n</sub> is the exact operator norm of the nth Fourier partial-sum functional f ↦ (S<sub>n</sub> f)(0).

**Problem.** Because L<sub>n</sub> diverges like (4/π²) log n as n → ∞, there exists a continuous 2π-periodic function whose Fourier series diverges at a point (du Bois-Reymond's theorem).

**How the definition helps.** Approximating sgn(D<sub>n</sub>(−t)) by continuous functions of sup-norm 1 shows that the operator norm of f ↦ (S<sub>n</sub> f)(0) on C(𝕋) equals L<sub>n</sub> exactly (our own). Comparing \|sin((n + 1/2)t)\|/\|t\| over half-periods yields a harmonic-series lower bound L<sub>n</sub> = Ω(log n) → ∞, so the uniform boundedness principle immediately guarantees a continuous function with unbounded partial sums (our own).

**Wikipedia:** [Convergence of Fourier series](https://en.wikipedia.org/wiki/Convergence_of_Fourier_series). It says: “The norm of D<sub>n</sub> in L¹(T) coincides with the norm of the convolution operator with D<sub>n</sub>, acting on the space C(T) of periodic continuous functions, or with the norm of the linear functional f → (S<sub>n</sub> f)(0) on C(T). Hence, this family of linear functionals on C(T) is unbounded, when n → ∞.”

**Sources:**

- Katznelson, An Introduction to Harmonic Analysis (2004)
- Grafakos, Classical Fourier Analysis (2014)

### Laurent root pairing factors positive trigonometric polynomials as \|p\|²

**Remember:** Lifting t(x) &gt; 0 to z<sup>N</sup> t(z) pairs off-circle roots into (r, 1/r̄), factoring t(x) = \|p(e<sup>ix</sup>)\|² immediately.

*True by definition.* Rank \#2167. MSC 42A05 (Trigonometric polynomials, inequalities, extremal problems), 42A16. arXiv math.CA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A real trigonometric polynomial t(x) = ∑<sub>n=−N</sub><sup>N</sup> c<sub>n</sub> e<sup>inx</sup> is strictly positive if t(x) &gt; 0 for all real x. Writing z = e<sup>ix</sup> lifts t to the Laurent polynomial w(z) = ∑ c<sub>n</sub> z<sup>n</sup>, so z<sup>N</sup> w(z) is an ordinary polynomial of degree 2N.

**Problem.** Every positive real trigonometric polynomial t(x) of degree N factors as t(x) = \|p(e<sup>ix</sup>)\|² for an algebraic polynomial p(z) of degree N with no zeros in the open unit disk (Fejér–Riesz theorem).

**How the definition helps.** Real symmetry on the unit circle forces c<sub>−n</sub> = c̄<sub>n</sub>, so non-unit roots of z<sup>N</sup> w(z) come in conjugate-reciprocal pairs (r, 1/r̄) while positivity forbids odd-multiplicity unit-circle roots (our own). Selecting one root from each pair builds a polynomial p(z) with all roots outside the open disk whose squared modulus on \|z\| = 1 recovers t(x) up to a positive constant (our own).

**Wikipedia:** [Trigonometric polynomial](https://en.wikipedia.org/wiki/Trigonometric_polynomial). It says: “The Fejér-Riesz theorem states that every positive real trigonometric polynomial t(x) = ∑<sub>n=−N</sub><sup>N</sup> c<sub>n</sub> e<sup>inx</sup>, satisfying t(x) &gt; 0 for all x ∈ ℝ, can be represented as the square of the modulus of another (usually complex) trigonometric polynomial q(x) such that: t(x) = \|q(x)\|².”

**Sources:**

- Riesz &amp; Sz.-Nagy, Functional Analysis (1955)
- Rudin, Real and Complex Analysis (1987)

### Unit-mass Gaussian scaling makes exp(−πx²) its own Fourier transform

**Remember:** Unit-mass Gaussian g(x) = exp(−πx²) obeys g′ = −2πxg, an ODE invariant under the Fourier transform.

*True by definition.* Rank \#5771. MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Gaussian of unit mass is g(x) = exp(−πx²), whose integral over ℝ is one. The Fourier transform used here is ĝ(ξ) = ∫g(x)exp(−2πixξ) dx.

**Problem.** The Fourier transform of exp(−πx²) is exp(−πξ²).

**How the definition helps.** The Gaussian satisfies g′(x) = −2πxg(x), and the Fourier differentiation rules turn this into ĝ′(ξ) = −2πξĝ(ξ) (our own). Both functions solve this equation with value one at zero, since ĝ(0) is the integral of g, so they are equal (our own).

**Paper or page:** [Fourier Transform of Normal Function](https://proofwiki.org/wiki/Fourier_Transform_of_Normal_Function). It says: “Then: f̂(s) = √π e<sup>(−(πs)²)</sup>”

**Sources:** none listed.

### Independent Rademacher signs make Lᵖ norms of random sums match L²

**Remember:** Independent ±1 signs r<sub>n</sub>(t) = sgn(sin(2<sup>n</sup> πt)) factor exponential moments, proving Khintchine's Lᵖ ≈ L² bound.

*True by definition.* Rank \#7074. MSC 42A61 (Probabilistic methods for one variable harmonic analysis), 42C10, 40F05. arXiv math.CA, math.PR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Rademacher functions on \[0, 1\] are r<sub>n</sub>(t) = sgn(sin(2<sup>n</sup> πt)) for n ≥ 1. Under Lebesgue measure they act as independent uniform ±1 random signs.

**Problem.** For every 0 &lt; p &lt; ∞, there exist constants A<sub>p</sub>, B<sub>p</sub> &gt; 0 such that A<sub>p</sub>(∑\|a<sub>n</sub>\|²)<sup>(1/2)</sup> ≤ ‖∑a<sub>n</sub> r<sub>n</sub>‖<sub>p</sub> ≤ B<sub>p</sub>(∑\|a<sub>n</sub>\|²)<sup>(1/2)</sup> for all finite scalar sums (Khintchine's inequality).

**How the definition helps.** Independence turns the expectation of exp(λ∑a<sub>n</sub> r<sub>n</sub>) into the product ∏cosh(λa<sub>n</sub>) ≤ exp(λ²∑a<sub>n</sub>²/2) (our own). That sub-Gaussian tail bound immediately yields every upper Lᵖ bound in terms of ‖a‖<sub>2</sub>, and Hölder's inequality between Lᵖ, L², and L⁴ gives the matching lower bound (our own).

**Wikipedia:** [Khintchine inequality](https://en.wikipedia.org/wiki/Khintchine_inequality). It says: “bounding the expectation a weighted sum of Rademacher random variables with square-summable weights.”

**Sources:**

- A. Khintchine, Über dyadische Brüche, Math. Z. 18 (1923)
- E. M. Stein, Singular Integrals and Differentiability Properties of Functions (1970)

### Hölder regularity above 1/2 forces absolute Fourier convergence

**Remember:** Splitting frequencies into dyadic blocks lets α-Hölder energy beat 2<sup>j/2</sup> whenever α &gt; 1/2, forcing ∑\|f̂(n)\| &lt; ∞.

*Rules out counterexamples.* Rank \#8463. MSC 42A20 (Convergence and absolute convergence of Fourier and trigonometric series), 42A16. arXiv math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A periodic function f belongs to the α-Hölder class Lip\_α (0 &lt; α ≤ 1) if \|f(x + h) − f(x)\| ≤ C\|h\|<sup>α</sup> for all x and h, and to the Wiener algebra A(𝕋) if its Fourier coefficients are absolutely summable: ∑<sub>n∈ℤ</sub> \|f̂(n)\| &lt; ∞.

**Problem.** Every periodic function in Lip\_α with α &gt; 1/2 has an absolutely convergent Fourier series, whereas the threshold α = 1/2 is sharp (Bernstein's theorem).

**How the definition helps.** By Parseval on the shift difference f(x + h) − f(x) with step h = π/2<sup>j+1</sup>, the L² energy of Fourier modes in the dyadic shell 2<sup>j−1</sup> ≤ \|n\| &lt; 2<sup>j</sup> is O(2<sup>−2jα</sup>) (our own). Cauchy–Schwarz over the 2<sup>j</sup> terms in that shell multiplies this L² norm by 2<sup>j/2</sup>, yielding a geometric series ∑ 2<sup>j(1/2 − α)</sup> that converges precisely when α &gt; 1/2 (our own).

**Wikipedia:** [Convergence of Fourier series](https://en.wikipedia.org/wiki/Convergence_of_Fourier_series). It says: “Sergei Bernstein's theorem states that, if f belongs to a α-Hölder class for α &gt; 1/2 then ‖f‖<sub>A</sub> ≤ c\_α ‖f‖<sub>Lip\_α</sub>. Notice that the 1/2 here is essential—there is an example of a 1/2-Hölder function due to Hardy and Littlewood, which does not belong to the Wiener algebra.”

**Sources:**

- Katznelson, An Introduction to Harmonic Analysis (2004)
- Zygmund, Trigonometric Series (1959)

### Monotone null coefficients make Dirichlet summation by parts converge

**Remember:** Monotonicity a<sub>n</sub> ↓ 0 makes differences a<sub>n</sub> − a<sub>n+1</sub> ≥ 0 telescope against bounded sums, forcing convergence.

*Rules out counterexamples.* Rank \#7121. MSC 42A32 (Trigonometric series of special types (positive coefficients, monotonic coefficients, etc.)), 42A20, 40A05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A sequence of real coefficients (a<sub>n</sub>) is a monotone null sequence if a<sub>1</sub> ≥ a<sub>2</sub> ≥ ⋯ ≥ 0 and lim<sub>n→∞</sub> a<sub>n</sub> = 0. Summation by parts rewrites ∑<sub>k=1</sub><sup>n</sup> a<sub>k</sub> b<sub>k</sub> as a<sub>n</sub> B<sub>n</sub> + ∑<sub>k=1</sub><sup>n−1</sup> B<sub>k</sub> (a<sub>k</sub> − a<sub>k+1</sub>), where B<sub>k</sub> = ∑<sub>j=1</sub><sup>k</sup> b<sub>j</sub>.

**Problem.** If (a<sub>n</sub>) decreases monotonically to zero, then both ∑ a<sub>n</sub> cos(nx) and ∑ a<sub>n</sub> sin(nx) converge pointwise for every x ∉ 2πℤ and uniformly on every compact interval avoiding 2πℤ (Dirichlet's test).

**How the definition helps.** Away from 2πℤ, the partial sums B<sub>k</sub> of cos(kx) and sin(kx) are uniformly bounded by 1/\|sin(x/2)\| (our own). Because a<sub>k</sub> − a<sub>k+1</sub> ≥ 0 telescopes to a<sub>1</sub> &lt; ∞, summation by parts turns the trigonometric series into an absolutely convergent series plus a vanishing boundary term a<sub>n</sub> B<sub>n</sub> (our own).

**Wikipedia:** [Dirichlet's test](https://en.wikipedia.org/wiki/Dirichlet%27s_test). It says: “From summation by parts, we have that S<sub>n</sub> = a<sub>n</sub> B<sub>n</sub> + ∑<sub>k=1</sub><sup>n−1</sup> B<sub>k</sub> (a<sub>k</sub> − a<sub>k+1</sub>). Since the magnitudes of the partial sums B<sub>n</sub> are bounded by some M and a<sub>n</sub> → 0 as n → ∞, the first of these terms approaches zero.”

**Sources:**

- Zygmund, Trigonometric Series (1959)
- Edwards, Fourier Series: A Modern Introduction (1979)

### Degree-n trigonometric polynomials satisfy Bernstein's derivative bound

**Remember:** Capping frequencies at \|k\| ≤ n expresses P′ as a finite convolution against P, forcing ‖P′‖<sub>∞</sub> ≤ n‖P‖<sub>∞</sub>.

*Rules out counterexamples.* Rank \#9944. MSC 42A05 (Trigonometric polynomials, inequalities, extremal problems), 41A17. arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A trigonometric polynomial of degree at most n is a finite sum P(t) = ∑<sub>\|k\|≤n</sub> c<sub>k</sub> exp(ikt). Its Fourier spectrum is strictly confined to the integer band \[−n, n\].

**Problem.** Every trigonometric polynomial P of degree at most n obeys Bernstein's inequality ‖P′‖<sub>∞</sub> ≤ n‖P‖<sub>∞</sub>, with equality for cos(nt).

**How the definition helps.** Because P̂ is supported on \[−n, n\], the derivative multiplier ik can be replaced by a shifted periodic triangle wave whose inverse Fourier transform is a discrete signed measure of total mass n (Riesz's interpolation formula) (our own). Writing P′(t) as a weighted sum of 2n translates of P with weights summing to n gives ‖P′‖<sub>∞</sub> ≤ n‖P‖<sub>∞</sub> directly (our own).

**Wikipedia:** [Bernstein's theorem (polynomials)](https://en.wikipedia.org/wiki/Bernstein%27s_theorem_%28polynomials%29). It says: “Bernstein's theorem is an inequality relating the maximum modulus of a complex polynomial function on the unit disk with the maximum modulus of its derivative on the unit disk.”

**Sources:**

- S. Bernstein, Sur l'ordre de la meilleure approximation des fonctions continues (1912)
- A. Zygmund, Trigonometric Series (1959)

### Dini integrability cancels the Dirichlet kernel singularity pointwise

**Remember:** Requiring ∫\|f(x+t) − f(x)\|/\|t\| dt &lt; ∞ cancels 1/sin(t/2) in the Dirichlet kernel, giving pointwise convergence.

*Rules out counterexamples.* Rank \#7246. MSC 42A20 (Convergence and absolute convergence of Fourier and trigonometric series), 26A15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A 2π-periodic integrable function f satisfies Dini's condition at x if (f(x + t) − f(x))/t is integrable on a neighborhood of t = 0. This is strictly stronger than continuity at x and holds for every Hölder-continuous function.

**Problem.** If f satisfies Dini's condition at x, then its Fourier series converges at x to f(x).

**How the definition helps.** Because the Dirichlet kernel D<sub>n</sub> has integral one, S<sub>n</sub> f(x) − f(x) is the integral of (f(x + t) − f(x))/sin(t/2) against sin((n + 1/2)t) (our own). Dini's condition makes (f(x + t) − f(x))/sin(t/2) integrable across t = 0, so the Riemann–Lebesgue lemma sends the error to zero in one line (our own). Mere continuity fails to ensure integrability and allows du Bois-Reymond's divergent series (our own).

**Wikipedia:** [Dini test](https://en.wikipedia.org/wiki/Dini_test). It says: “the Dini and Dini–Lipschitz tests are highly precise tests that can be used to prove that the Fourier series of a function converges at a given point.”

**Sources:**

- A. Zygmund, Trigonometric Series (1959)
- Y. Katznelson, An Introduction to Harmonic Analysis (2004)

### Modulus of continuity bounds best trigonometric approximation via Jackson kernels

**Remember:** Quantifying oscillation by ω(f, δ) = sup<sub>\|h\|≤δ</sub> ‖f(·+h) − f‖<sub>∞</sub> turns Jackson convolution into error ≤ C·ω(f, 1/n).

*Makes the theorem clean to state or prove.* Rank \#9050. MSC 42A10 (Trigonometric approximation). arXiv math.CA, math.NA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The modulus of continuity of a continuous 2π-periodic function f is ω(f, δ) = sup<sub>\|h\|≤δ</sub> ‖f(· + h) − f‖<sub>∞</sub> for δ &gt; 0. Subadditivity gives ω(f, λδ) ≤ (λ + 1)ω(f, δ) for all λ &gt; 0.

**Problem.** For every continuous 2π-periodic f and integer n ≥ 1, there is a trigonometric polynomial of degree at most n whose uniform error from f is at most C·ω(f, 1/n) for an absolute constant C.

**How the definition helps.** Convolving f with the nonnegative Jackson kernel J<sub>n</sub> (proportional to the square of the Fejér kernel) produces a degree-n trigonometric polynomial whose error is bounded by ∫ω(f, \|t\|)J<sub>n</sub>(t) dt (our own). Pulling out ω(f, 1/n)(n\|t\| + 1) reduces the theorem to checking that ∫\|t\|J<sub>n</sub>(t) dt = O(1/n), which follows from the 1/t⁴ decay of J<sub>n</sub> (our own).

**Wikipedia:** [Jackson's inequality](https://en.wikipedia.org/wiki/Jackson%27s_inequality). It says: “Jackson's inequality is an inequality bounding the value of function's best approximation by algebraic or trigonometric polynomials in terms of the modulus of continuity”

**Sources:**

- D. Jackson, The Theory of Approximation (1930)
- R. A. DeVore and G. G. Lorentz, Constructive Approximation (1993)

### de la Vallée Poussin frequency plateaus give near-best approximation

**Remember:** Taking V<sub>n</sub> = 2F<sub>2n−1</sub> − F<sub>n−1</sub> fixes degree-n polynomials with L¹ norm ≤ 3, giving 4× near-best uniform error.

*True by definition. Confidence: medium.* Rank \#8885. MSC 42A10 (Trigonometric approximation), 42A24. arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The de la Vallée Poussin mean Vₙ averages the Fourier partial sums of orders n through 2n − 1. The Fejér mean Fₖ averages the partial sums of orders 0 through k, so Vₙ = 2F₂ₙ₋₁ − Fₙ₋₁.

**Problem.** For a continuous periodic function f, the uniform error of Vₙf is at most four times the best uniform error by trigonometric polynomials of degree at most n.

**How the definition helps.** Each partial sum in the average leaves every trigonometric polynomial p of degree at most n unchanged, so Vₙ does too. Since Vₙ has norm at most 3, ‖f − Vₙf‖ = ‖(I − Vₙ)(f − p)‖ ≤ 4‖f − p‖ (our own). The norm bound holds because each Fejér mean has a positive kernel of mass one and hence norm one (our own).

**Paper or page:** [Weighted norm inequalities in Lebesgue spaces with Muckenhoupt weights and some applications to operators](https://arxiv.org/abs/1709.02928v5), [Weighted norm inequalities in Lebesgue spaces with Muckenhoupt weights and some applications to operators](https://arxiv.org/abs/1709.02928v5). It says: “Fₙ(f,·) := 1/(n+1){S₀(·,f)+S₁(·,f)+...+Sₙ(·,f)}”

**Sources:** none listed.

### Rescaling distance to a jump reveals the universal Gibbs profile

**Remember:** Zooming near a jump at t = 2Nx turns the Nth partial sum into a Riemann sum for the universal 9% overshoot.

*Makes the theorem clean to state or prove.* Rank \#5995. MSC 42A20 (Convergence and absolute convergence of Fourier and trigonometric series). arXiv math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Take the 2π-periodic square wave equal to 1 on (0, π) and −1 on (−π, 0), and the sum of its first N odd sine terms. The rescaled distance from the jump at 0 is t = 2Nx.

**Problem.** At each fixed rescaled distance t ≥ 0, the sum at x = t/(2N) tends to (2/π) times the integral of sin(u)/u from 0 to t. At t = π the overshoot approaches about nine percent of the full jump.

**How the definition helps.** The sine coefficients are 4/(πk) for odd k, so at x = t/(2N) the partial sum is a midpoint Riemann sum for (2/π) times the integral of sin(u)/u from 0 to t (our own). At t = π this limit is about 1.18, an overshoot of about nine percent of the jump 2 (our own).

**Wikipedia:** [Gibbs phenomenon](https://en.wikipedia.org/wiki/Gibbs_phenomenon). It says: “this approximation error approaches a limit of about 9% of the jump”

**Sources:** none listed.

### Rapid decay of all derivatives makes Schwartz space a Fourier automorphism domain

**Remember:** Bounding x<sup>α</sup> ∂<sup>β</sup> f for all α, β is symmetric in x and ∂, making the Fourier transform a bijection on 𝒮(ℝⁿ).

*Makes the theorem clean to state or prove.* Rank \#448. MSC 42B10 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 46F05, 43A15. arXiv math.CA, math.FA. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** The Schwartz space 𝒮(ℝⁿ) consists of all smooth functions f on ℝⁿ such that x<sup>α</sup> ∂<sup>β</sup> f(x) is bounded for every pair of multi-indices α and β. These are the smooth functions decaying faster than any inverse polynomial along with all derivatives.

**Problem.** The Fourier transform is a continuous bijection from 𝒮(ℝⁿ) onto itself, with explicit inverse obtained by reversing the sign in the exponent.

**How the definition helps.** Because the Fourier transform exchanges x<sup>α</sup> with ∂<sup>α</sup> up to powers of 2πi, a condition symmetric in polynomial weights and derivatives is automatically preserved by the transform (our own). Rapid decay ensures absolute integrability for Fubini and Gaussian approximation, making Fourier inversion on 𝒮(ℝⁿ) a short computation (our own).

**Wikipedia:** [Schwartz space](https://en.wikipedia.org/wiki/Schwartz_space). It says: “Schwartz space 𝒮 is the function space of all functions whose derivatives of all orders are rapidly decreasing. This space has the important property that the Fourier transform is an automorphism on this space.”

**Sources:**

- L. Schwartz, Théorie des distributions (1950)
- E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction (2003)

### Ball averages define the Hardy–Littlewood maximal function for differentiation

**Remember:** Defining Mf(x) = sup avg<sub>B(x,r)</sub> \|f\| lets Vitali covering prove weak-(1,1) bounds and Lebesgue differentiation.

*Makes the theorem clean to state or prove.* Rank \#836. MSC 42B25 (Maximal functions, Littlewood-Paley theory), 28A15, 47B92. arXiv math.CA, math.FA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For locally integrable f on ℝᵈ, the Hardy–Littlewood maximal function is Mf(x) = sup<sub>r&gt;0</sub> (1/\|B(x, r)\|) ∫<sub>B(x,r)</sub> \|f(y)\| dy, the supremum of averages of \|f\| over all balls centered at x.

**Problem.** The operator M satisfies the weak-type (1,1) bound \|{Mf &gt; λ}\| ≤ (3<sup>d</sup>/λ)‖f‖<sub>1</sub> for all λ &gt; 0, and consequently ball averages of f converge to f(x) at almost every point x.

**How the definition helps.** Any compact subset of {Mf &gt; λ} is covered by balls with \|f\|-average exceeding λ; the Vitali covering lemma extracts disjoint balls whose 3-fold dilates cover the set, summing their volumes to at most (3<sup>d</sup>/λ)‖f‖<sub>1</sub> (our own). That uniform weak bound transfers convergence of ball averages from dense continuous functions to all of L¹ (our own).

**Wikipedia:** [Hardy–Littlewood maximal function](https://en.wikipedia.org/wiki/Hardy%E2%80%93Littlewood_maximal_function). It says: “Here we use a standard trick involving the maximal function to give a quick proof of Lebesgue differentiation theorem.”

**Sources:**

- G. H. Hardy and J. E. Littlewood, A maximal theorem with function-theoretic applications, Acta Math. 54 (1930)
- E. M. Stein and R. Shakarchi, Real Analysis (2005)

### Orthogonality to lower degrees makes the three-term recurrence immediate

**Remember:** Defining monic p<sub>n</sub> orthogonal to degree &lt; n lets self-adjoint x kill ⟨xp<sub>n</sub>, p<sub>k</sub>⟩ for k &lt; n − 1, leaving 3 terms.

*True by definition. Confidence: medium.* Rank \#1683. MSC 42C05 (Orthogonal functions and polynomials, general theory of nontrigonometric harmonic analysis). arXiv math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Fix a positive measure μ on ℝ with infinite support and all moments finite, and put ⟨f,g⟩ = ∫fg dμ. The monic orthogonal polynomial pₙ has degree n, leading coefficient one, and zero inner product with every polynomial of lower degree.

**Problem.** For n≥0, xpₙ=pₙ₊₁+bₙpₙ+aₙpₙ₋₁ with bₙ real, aₙ positive, and p₋₁=0.

**How the definition helps.** Multiplication by x moves across the inner product: ⟨xf,g⟩ = ⟨f,xg⟩. Expand xpₙ in the basis p₀,…,pₙ₊₁, and note ⟨xpₙ,pₖ⟩ = ⟨pₙ,xpₖ⟩ = 0 for k &lt; n − 1, since xpₖ has degree below n (our own). Monicity makes the coefficient of pₙ₊₁ one, and bₙ = ⟨xpₙ,pₙ⟩/‖pₙ‖² is real. The same symmetry gives aₙ = ‖pₙ‖²/‖pₙ₋₁‖² &gt; 0 for n ≥ 1, while a₀ multiplies p₋₁ = 0 and can be any positive number.

**Wikipedia:** [Orthogonal polynomials](https://en.wikipedia.org/wiki/Orthogonal_polynomials). It says: “These recurrence relations are key for deriving properties of orthogonal polynomials.”

**Sources:** none listed.

### Parseval frames reconstruct vectors directly via their adjoint

**Remember:** Requiring ∑\|⟨v, u<sub>j</sub>⟩\|² = ‖v‖² makes analysis isometric, so its adjoint reconstructs v = ∑⟨v, u<sub>j</sub>⟩u<sub>j</sub> directly.

*True by definition.* Rank \#6514. MSC 42C15 (General harmonic expansions, frames). arXiv math.FA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A countable family (uⱼ) in a Hilbert space is a Parseval frame if ∑ⱼ\|⟨v, uⱼ⟩\|² = ‖v‖² for every vector v, so the map from v to its coefficients ⟨v, uⱼ⟩ preserves lengths. The inner product is linear in its first argument.

**Problem.** Every vector is the norm-convergent sum of its Parseval frame coefficients times the corresponding frame vectors.

**How the definition helps.** A linear map that preserves lengths also preserves inner products, by polarization, so its adjoint undoes it (our own). The adjoint sends the coefficients to ∑ⱼ⟨v, uⱼ⟩uⱼ, which therefore converges in norm to v (our own).

**Paper or page:** [Hilbert space models and Blaschke frames](https://arxiv.org/abs/2510.18816v2). It says: “is a Parseval frame and the frame operator is the identity operator on ℋ.”

**Sources:** none listed.

### Positive orthogonality measures force simple interior roots

**Remember:** Testing p<sub>n</sub> against its sign-change linear factors forces n simple real roots inside the support of positive μ.

*Rules out counterexamples.* Rank \#4675. MSC 42C05 (Orthogonal functions and polynomials, general theory of nontrigonometric harmonic analysis). arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Take a positive measure on ℝ with infinite support and all moments finite. A monic real polynomial P of degree n is orthogonal for this measure if ∫PQ = 0 for every polynomial Q of lower degree.

**Problem.** An orthogonal polynomial P of degree n has n distinct real roots, all in the interior of the smallest interval containing the support.

**How the definition helps.** A positive measure gives a nonzero integral to a polynomial of one sign that is not zero on the whole support (our own). Let Q be the product of the linear factors at the sign changes of P inside the interval, so PQ has one sign on the support (our own). Infinite support makes ∫PQ ≠ 0, so orthogonality forces deg Q ≥ n, and P has n distinct interior roots. The signed weights 1, −4, 1 at −1, 0, 1 make the rootless x² + 1 orthogonal to 1 and x.

**Wikipedia:** [Orthogonal polynomials](https://en.wikipedia.org/wiki/Orthogonal_polynomials). It says: “If the measure dα is supported on an interval \[a,b\], all the zeros of Pₙ lie in \[a,b\].”

**Sources:** none listed.

### Hermite raising operators generate Fourier eigenfunctions inductively

**Remember:** Applying A = x − d/(2πdx) to exp(−πx²) multiplies by −i under the Fourier transform, giving eigenfunctions.

*True by definition.* Rank \#8630. MSC 42C05 (Orthogonal functions and polynomials, general theory of nontrigonometric harmonic analysis), 42A38. arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The raising operator sends a function h to xh − h′/(2π). The Hermite function of degree n is the result of applying the raising operator n times to the Gaussian exp(−πx²), up to a constant factor.

**Problem.** With Fourier kernel exp(−2πixξ), the Hermite function of degree n is an eigenfunction of the Fourier transform with eigenvalue (−i)ⁿ.

**How the definition helps.** The Fourier transform turns the raising operator into −i times itself: the transform of the raised h is −i times the raised transform of h (our own). The Gaussian is its own transform, so induction gives the eigenvalue (−i)ⁿ in degree n (our own). The first fact follows from the Fourier rules for multiplication by x and for differentiation (our own).

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596). It says: “The Hermite functions are eigenfunctions of the Fourier transform”

**Sources:** none listed.

### Vanishing wavelet moments annihilate low-degree polynomials

**Remember:** Requiring ∫x<sup>k</sup> ψ(x) dx = 0 for k &lt; M makes every shifted, dilated wavelet orthogonal to all degree &lt; M polynomials.

*True by definition.* Rank \#2146. MSC 42C40 (Nontrigonometric harmonic analysis involving wavelets and other special systems). arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A compactly supported wavelet ψ has M vanishing moments if ∫xᵏψ(x) dx = 0 for k = 0, …, M − 1. So ψ has zero integral against every polynomial of degree below M.

**Problem.** Every translate and dilation of this wavelet has zero integral against each polynomial of degree less than M.

**How the definition helps.** Substituting y = (x − b)/a turns the integral against a translate and dilation into a constant times the integral of ψ against a polynomial in y of the same degree (our own). That integral is zero by the moment conditions (our own).

**Wikipedia:** [Wavelet](https://en.wikipedia.org/wiki/Wavelet). It says: “to be a continuous function with a higher number M of vanishing moments”

**Sources:** none listed.

### Rodrigues' derivative formula makes Legendre orthogonality integration by parts

**Remember:** Writing P<sub>n</sub>(x) = (2<sup>n</sup> n!)⁻¹(d/dx)<sup>n</sup>\[(x²−1)<sup>n</sup>\] lets n integrations by parts kill every lower-degree polynomial.

*True by definition.* Rank \#6803. MSC 42C05 (Orthogonal functions and polynomials, general theory of nontrigonometric harmonic analysis), 33C45. arXiv math.CA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Rodrigues' formula defines the nth Legendre polynomial on \[−1, 1\] by P<sub>n</sub>(x) = (1/(2<sup>n</sup> n!)) (d/dx)<sup>n</sup> \[(x² − 1)<sup>n</sup>\]. The factor (x² − 1)<sup>n</sup> and its first n − 1 derivatives all vanish at x = ±1.

**Problem.** The Legendre polynomials P<sub>n</sub> are pairwise orthogonal on \[−1, 1\] with respect to Lebesgue measure.

**How the definition helps.** For any polynomial q of degree less than n, integrating ∫<sub>−1</sub><sup>1</sup> q(x)P<sub>n</sub>(x) dx by parts n times drops all boundary terms at ±1 because (x² − 1)<sup>n</sup> vanishes to order n there (our own). Moving all n derivatives onto q produces q<sup>(n)</sup> = 0, so the integral vanishes identically (our own).

**Wikipedia:** [Rodrigues' formula](https://en.wikipedia.org/wiki/Rodrigues%27_formula). It says: “Rodrigues' formula (formerly called the Ivory–Jacobi formula) generates the Legendre polynomials.”

**Sources:**

- O. Rodrigues, Mémoire sur l'attraction des sphéroïdes (1816)
- G. Szegő, Orthogonal Polynomials (1939)

### Extending by continuity defines the unitary Fourier transform on all of L²

**Remember:** Extending the L²-isometric Fourier integral continuously from dense L¹ ∩ L² makes it unitary on all of L²(ℝ).

*Makes the theorem clean to state or prove.* Rank \#2251. MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 46E30, 43A25. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On the dense subspace L¹∩L² of L²(ℝ), the Fourier integral ∫f(x)exp(−2πixξ) dx converges and preserves the L² norm. The Fourier transform on L²(ℝ) is the unique continuous extension of this map to all of L²(ℝ).

**Problem.** The Fourier transform is a unitary map of L²(ℝ) onto itself, even when the Fourier integral of an L² function fails to converge.

**How the definition helps.** An isometry on a dense subspace extends uniquely to an isometry on the whole space (our own explanation). Its range is closed, and by Fourier inversion it contains the smooth rapidly decreasing functions, which are dense. So the extension is onto and hence unitary.

**Wikipedia:** [Plancherel theorem](https://en.wikipedia.org/wiki/Plancherel_theorem). It says: “In effect, this makes it possible to speak of Fourier transforms of L² functions.”

**Sources:**

- [Plancherel, M. (1910). Contribution à l'étude de la représentation d'une fonction arbitraire par des intégrales définies. Rendiconti del Circolo Matematico di Palermo 30(1), 289–335.](https://doi.org/10.1007/BF03014877)

### Defining the Hilbert transform by multiplier −i sgn(ξ) makes H² = −I

**Remember:** Multiplying f̂(ξ) by −i sgn(ξ) makes applying the Hilbert transform twice multiply by (±i)² = −1.

*True by definition.* Rank \#811. MSC 42A50 (Conjugate functions, conjugate series, singular integrals), 42B10, 44A15. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** On square-integrable functions on ℝ, the Hilbert transform H multiplies the Fourier transform by −i at positive frequencies and by i at negative frequencies.

**Problem.** For every square-integrable u on the real line, H(H(u)) = −u. The inverse of H is therefore −H.

**How the definition helps.** Applying H twice multiplies by (−i)² or i², which is −1 at almost every frequency. This multiplier agrees with the principal value integral with kernel 1/(πt), and proving that agreement is where the analysis lies (our own).

**Wikipedia:** [Hilbert transform](https://en.wikipedia.org/wiki/Hilbert_transform). It says: “The signal is negated; i.e., H(H(u)) = −u”

**Sources:**

- [M. Riesz (1928), Sur les fonctions conjuguées, Mathematische Zeitschrift](https://doi.org/10.1007/BF01171098)

### Carleson's maximal partial-sum operator drives a.e. Lᵖ Fourier convergence

**Remember:** Bounding S\*f(x) = sup<sub>N</sub> \|S<sub>N</sub> f(x)\| on Lᵖ upgrades dense polynomial convergence to a.e. convergence on Lᵖ.

*Makes the theorem clean to state or prove.* Rank \#2739. MSC 42A20 (Convergence and absolute convergence of Fourier and trigonometric series), 42A50, 43A50. arXiv math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Carleson maximal operator assigns to a periodic function f the pointwise supremum S\*f(x) = sup<sub>N ≥ 0</sub> \|S<sub>N</sub> f(x)\| of all partial sums of its Fourier series.

**Problem.** For every 1 &lt; p &lt; ∞ and every f ∈ Lᵖ(𝕋), the Fourier series S<sub>N</sub> f(x) converges to f(x) for almost every x (Carleson–Hunt theorem).

**How the definition helps.** Trigonometric polynomials are dense in Lᵖ(𝕋) and have trivially convergent Fourier series, so a single weak-type (or strong-type) Lᵖ bound on the sublinear envelope S\* immediately forces limsup \|S<sub>N</sub> f − f\| = 0 almost everywhere (our own). All the deep time-frequency hard work lies in proving that S\* is bounded on Lᵖ for p &gt; 1 (while Kolmogorov's divergent L¹ series shows it fails at p = 1) (our own).

**Wikipedia:** [Carleson's theorem](https://en.wikipedia.org/wiki/Carleson%27s_theorem). It says: “Carleson's theorem is a fundamental result in mathematical analysis establishing the (Lebesgue) pointwise almost everywhere convergence of Fourier series of L² functions, proved by Lennart Carleson. Charles Fefferman published a new proof of Hunt's extension which proceeded by bounding a maximal operator.”

**Sources:**

- Carleson, On convergence and growth of partial sums of Fourier series (1966)
- Grafakos, Modern Fourier Analysis (2014)

### Exponential type matches compact Fourier support in Paley–Wiener space

**Remember:** Requiring \|F(z)\| ≤ Ce<sup>A\|z\|</sup> with F ∈ L²(ℝ) characterizes Fourier transforms of L² functions supported in \[−A, A\].

*Makes the theorem clean to state or prove.* Rank \#6343. MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 30D15, 32A15. arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An entire function F on ℂ has exponential type at most A if \|F(z)\| ≤ C exp(A\|z\|) for some constant C and all z ∈ ℂ. The Paley–Wiener space consists of such functions whose restriction to ℝ lies in L²(ℝ).

**Problem.** An entire function F belongs to the Paley–Wiener space of type A if and only if F(z) = ∫<sub>−A</sub><sup>A</sup> g(ξ)exp(izξ) dξ for a unique g ∈ L²(\[−A, A\]).

**How the definition helps.** For g supported in \[−A, A\], extending the Fourier integral to complex z immediately yields an entire function bounded by ‖g‖<sub>1</sub> exp(A\|Im z\|) (our own). Conversely, the exponential-type growth bound lets Cauchy's theorem shift the Fourier inversion contour into the upper or lower half-plane where exp(−izξ) decays, forcing g(ξ) = 0 for \|ξ\| &gt; A (our own).

**Wikipedia:** [Paley–Wiener theorem](https://en.wikipedia.org/wiki/Paley%E2%80%93Wiener_theorem). It says: “any entire function of exponential type A which is square-integrable over horizontal lines is the holomorphic Fourier transform of an L² function supported in \[−A, A\].”

**Sources:**

- R. E. A. C. Paley and N. Wiener, Fourier Transforms in the Complex Domain (1934)
- W. Rudin, Real and Complex Analysis (1987)

### Pairing f + if̃ as a holomorphic boundary gives M. Riesz's Lᵖ bound

**Remember:** Pairing f with its conjugate f̃ into a holomorphic disk function F makes ∫F<sup>2k</sup> = 0 prove ‖f̃‖<sub>2k</sub> ≤ C<sub>k</sub>‖f‖<sub>2k</sub>.

*True by definition.* Rank \#9686. MSC 42A50 (Conjugate functions, conjugate series, singular integrals), 42A20. arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a real trigonometric series f(θ) = a<sub>0</sub>/2 + ∑<sub>n=1</sub><sup>∞</sup> (a<sub>n</sub> cos nθ + b<sub>n</sub> sin nθ), its conjugate series f̃(θ) = ∑<sub>n=1</sub><sup>∞</sup> (a<sub>n</sub> sin nθ − b<sub>n</sub> cos nθ) is the imaginary part of the holomorphic power series F(z) = a<sub>0</sub>/2 + ∑<sub>n=1</sub><sup>∞</sup> (a<sub>n</sub> − ib<sub>n</sub>)z<sup>n</sup> on the unit disk.

**Problem.** For every 1 &lt; p &lt; ∞, the conjugate-function map f ↦ f̃ is a bounded linear operator from Lᵖ(𝕋) to Lᵖ(𝕋) (Marcel Riesz's theorem).

**How the definition helps.** When f has mean zero (F(0) = 0), Cauchy's theorem makes ∫\_𝕋 F<sup>2k</sup> = 0, so expanding Re((f + if̃)<sup>2k</sup>) isolates (−1)<sup>k</sup> ∫ f̃<sup>2k</sup> against binomial lower powers of f̃ times f (our own). Hölder's inequality immediately bounds ‖f̃‖<sub>2k</sub> by C<sub>k</sub> ‖f‖<sub>2k</sub> for every even integer p = 2k, and Riesz–Thorin interpolation plus duality extend the bound to all 1 &lt; p &lt; ∞ (our own).

**Wikipedia:** [Conjugate Fourier series](https://en.wikipedia.org/wiki/Conjugate_Fourier_series). It says: “the conjugate Fourier series arises by realizing the Fourier series formally as the boundary values of the real part of a holomorphic function on the unit disc. The imaginary part of that function then defines the conjugate series.”

**Sources:**

- Katznelson, An Introduction to Harmonic Analysis (2004)
- Zygmund, Trigonometric Series (1959)

### Continuity at zero isolates Bochner’s Fourier transforms of positive measures

**Remember:** Positive-definite matrices \[f(x<sub>i</sub> − x<sub>j</sub>)\] plus continuity at 0 isolate Fourier transforms of positive measures.

*Rules out counterexamples.* Rank \#6873. MSC 42A82 (Positive definite functions in one variable harmonic analysis), 43A35. arXiv math.FA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A function f from ℝ to ℂ is positive definite if the matrix \[f(xᵢ − xⱼ)\] is positive semidefinite for all real points x₁,…,xₙ. The class for this theorem also requires f to be continuous at 0.

**Problem.** A positive definite function on ℝ continuous at zero is the Fourier transform of a finite positive measure.

**How the definition helps.** The matrix test on three points gives \|f(x+h) − f(x)\|² ≤ 2f(0)(f(0) − Re f(h)), so continuity at 0 spreads to every point (our own). Bochner's theorem then gives the measure for the continuous positive definite function f. Continuity is needed because the Fourier transform of a finite measure is continuous. The indicator of {0} is positive definite but is not such a transform (our own).

**Wikipedia:** [Positive-definite function](https://en.wikipedia.org/wiki/Positive-definite_function). It says: “any continuous positive-definite function on the real line is the Fourier transform of a (positive) measure.”

**Sources:**

- [Salomon Bochner, Monotone Funktionen, Stieltjessche Integrale und harmonische Analyse (1933)](https://doi.org/10.1007/bf01452844)

### Dyadic bounded variation guarantees Lᵖ Fourier multipliers (Marcinkiewicz)

**Remember:** Bounding a multiplier's variation on each dyadic shell \[2<sup>j</sup>, 2<sup>j+1</sup>) guarantees Lᵖ boundedness (1 &lt; p &lt; ∞).

*Rules out counterexamples.* Rank \#12111. MSC 42A45 (Multipliers in one variable harmonic analysis), 42A20. arXiv math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A bounded symbol m on ℝ (or sequence on ℤ) satisfies the Marcinkiewicz condition if its total variation ∫<sub>2<sup>j</sup></sub><sup>{2</sup><sup>j+1</sup>} \|m′(ξ)\| dξ + ∫\_{−2<sup>j+1</sup>}<sup>−2<sup>j</sup></sup> \|m′(ξ)\| dξ (or discrete sum of \|m<sub>k+1</sub> − m<sub>k</sub>\|) is uniformly bounded across all dyadic intervals j ∈ ℤ.

**Problem.** Every bounded multiplier satisfying the Marcinkiewicz dyadic variation condition defines a bounded operator on Lᵖ for all 1 &lt; p &lt; ∞ (Marcinkiewicz multiplier theorem).

**How the definition helps.** On each dyadic frequency block, integrating by parts expresses multiplication by m as a bounded-weight superposition of sharp step cutoffs (whose Lᵖ bounds follow from the Hilbert transform) (our own). Littlewood–Paley square-function equivalence then glues the uniformly bounded dyadic pieces into a global Lᵖ bound without requiring pointwise differentiability beyond variation (our own).

**Wikipedia:** [Multiplier (Fourier analysis)](https://en.wikipedia.org/wiki/Multiplier_%28Fourier_analysis%29). It says: “Marcinkiewicz multiplier theorem: ... has derivative such that sup<sub>j∈ℤ</sub> (∫\_{−2<sup>j+1</sup>}<sup>−2<sup>j</sup></sup> \|m′(ξ)\| dξ + ∫<sub>2<sup>j</sup></sub><sup>{2</sup><sup>j+1</sup>} \|m′(ξ)\| dξ) &lt; ∞. Then m is an Lᵖ multiplier for all 1 &lt; p &lt; ∞.”

**Sources:**

- Stein, Singular Integrals and Differentiability Properties of Functions (1970)
- Grafakos, Classical Fourier Analysis (2014)

### Double formal integration makes empty and countable sets sets of uniqueness

**Remember:** Integrating a trig series twice gives a continuous F whose zero Schwarz second derivative forces linearity.

*Makes the theorem clean to state or prove.* Rank \#11761. MSC 42A63 (Uniqueness of trigonometric expansions, uniqueness of Fourier expansions, Riemann theory, localization), 42A20. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A subset E ⊂ 𝕋 is a set of uniqueness (U-set) if every trigonometric series converging to 0 outside E has all coefficients zero. Riemann's auxiliary function F(x) = (a<sub>0</sub>/2)x² − ∑<sub>n≥1</sub> (a<sub>n</sub> cos nx + b<sub>n</sub> sin nx)/n² formally integrates the series twice.

**Problem.** The empty set and every countable subset of the circle are sets of uniqueness for trigonometric series (Cantor–Riemann uniqueness theorem).

**How the definition helps.** Because convergence at a point forces a<sub>n</sub>, b<sub>n</sub> → 0, dividing by n² makes F(x) converge uniformly to a continuous function whose generalized symmetric second derivative (F(x+h) − 2F(x) + F(x−h))/h² vanishes wherever the original series sums to 0 (our own). Schwarz's lemma forces a continuous function with zero symmetric second derivative to be linear, making all Fourier coefficients vanish, while Cantor extended the argument inductively across isolated exceptional points (our own).

**Wikipedia:** [Set of uniqueness](https://en.wikipedia.org/wiki/Set_of_uniqueness). It says: “A subset E of the circle is called a set of uniqueness, or a U-set, if any trigonometric expansion which converges to zero for t ∉ E is identically zero. The empty set is a set of uniqueness. This was proved by Riemann, using a delicate technique of double formal integration.”

**Sources:**

- Kechris &amp; Louveau, Descriptive Set Theory and the Structure of Sets of Uniqueness (1987)
- Zygmund, Trigonometric Series (1959)

### Perturbing frequencies by under 1/4 preserves exponential Riesz bases

**Remember:** Keeping frequency shifts \|λ<sub>n</sub> − n\| ≤ L &lt; 1/4 bounds the perturbation norm below 1, preserving Riesz bases.

*Rules out counterexamples.* Rank \#12081. MSC 42A65 (Completeness of sets of functions in one variable harmonic analysis), 42C15. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A nonharmonic exponential system {e<sup>iλ<sub>n</sub> t</sup>}<sub>n∈ℤ</sub> on \[−π, π\] with real frequencies λ<sub>n</sub> satisfies Kadec's 1/4 condition if sup<sub>n∈ℤ</sub> \|λ<sub>n</sub> − n\| &lt; 1/4.

**Problem.** Whenever sup<sub>n</sub> \|λ<sub>n</sub> − n\| &lt; 1/4, the perturbed exponentials {e<sup>iλ<sub>n</sub> t</sup>} form a complete Riesz basis of L²\[−π, π\], and the threshold 1/4 is sharp (Kadec's 1/4 theorem).

**How the definition helps.** Expanding e<sup>iδ<sub>n</sub> t</sup> − 1 (for δ<sub>n</sub> = λ<sub>n</sub> − n) in a cosine/sine series on \[−π, π\] bounds the operator norm of T − I (where T sends e<sup>int</sup> to e<sup>iλ<sub>n</sub> t</sup>) by 1 − cos(πL) + sin(πL) &lt; 1 whenever L &lt; 1/4 (our own). By the Neumann series (Paley–Wiener stability), T is an invertible bounded operator on L²\[−π, π\], automatically preserving completeness and Riesz-basis bounds (our own).

**Wikipedia:** [Riesz sequence](https://en.wikipedia.org/wiki/Riesz_sequence). It says: “Let Λ = {λ<sub>n</sub>}<sub>n∈ℤ</sub> be a sequence of real numbers such that sup<sub>n∈ℤ</sub> \|λ<sub>n</sub> − n\| &lt; 1/4. Then the sequence of complex exponentials {e<sup>iλ<sub>n</sub> t</sup>}<sub>n∈ℤ</sub> forms a Riesz basis for L²\[−π, π\]. The constant 1/4 is sharp.”

**Sources:**

- Young, An Introduction to Nonharmonic Fourier Series (2001)
- Kadec, The exact value of the Paley–Wiener constant (1964)

### Convex null coefficients turn cosine series into positive Fejér sums

**Remember:** Requiring Δ²a<sub>n</sub> ≥ 0 lets double summation by parts write ∑a<sub>n</sub> cos(nx) as a positive Fejér-kernel sum in L¹.

*True by definition.* Rank \#7476. MSC 42A32 (Trigonometric series of special types (positive coefficients, monotonic coefficients, etc.)), 42A24. arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A null sequence (a<sub>n</sub>)<sub>n≥0</sub> with a<sub>n</sub> → 0 is convex if its second forward differences are nonnegative: Δ²a<sub>n</sub> = a<sub>n</sub> − 2a<sub>n+1</sub> + a<sub>n+2</sub> ≥ 0 for all n ≥ 0.

**Problem.** For every convex null sequence (a<sub>n</sub>), the cosine series a<sub>0</sub>/2 + ∑<sub>n=1</sub><sup>∞</sup> a<sub>n</sub> cos(nx) converges away from 0 to a nonnegative L¹ function and is its Fourier series (Young–Kolmogorov theorem).

**How the definition helps.** Summing by parts once replaces cos(nx) by Dirichlet kernels D<sub>n</sub>, and summing by parts a second time replaces D<sub>n</sub> by (n + 1) times the Fejér kernel F<sub>n</sub> weighted by Δ²a<sub>n</sub> ≥ 0 (our own). Since every Fejér kernel is nonnegative with average 1, monotone convergence immediately shows the sum is nonnegative and integrable with integral a<sub>0</sub>/2 (our own).

**Wikipedia:** [Fejér kernel](https://en.wikipedia.org/wiki/Fej%C3%A9r_kernel). It says: “The Fejér kernel is a positive summability kernel. An important property of the Fejér kernel is F<sub>n</sub>(x) ≥ 0 with average value of 1.”

**Sources:**

- Katznelson, An Introduction to Harmonic Analysis (2004)
- Zygmund, Trigonometric Series (1959)

### Uniform trigonometric closure makes almost periodic functions an algebra

**Remember:** Defining Bohr almost periodic functions as uniform limits of trig polynomials closes them under sums and products.

*True by definition.* Rank \#9317. MSC 42A75 (Classical almost periodic functions, mean periodic functions), 43A60, 35B15. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex function on ℝ is uniformly almost periodic if it is a uniform limit of trigonometric polynomials. A trigonometric polynomial is a finite sum of waves a·exp(iλx) with real λ.

**Problem.** Sums, products and uniform limits of uniformly almost periodic functions remain uniformly almost periodic.

**How the definition helps.** Trigonometric polynomials form an algebra because the product of two waves is a wave whose frequency is the sum of theirs (our own). Sums and products of bounded functions are continuous under uniform convergence, so the uniform closure is again an algebra. A closure is closed under uniform limits.

**Wikipedia:** [Almost periodic function](https://en.wikipedia.org/wiki/Almost_periodic_function). It says: “Bohr (1925) defined the uniformly almost-periodic functions as the closure of the trigonometric polynomials with respect to the uniform norm”

**Sources:**

- [H. Bohr, Zur Theorie der fast periodischen Funktionen I, Acta Mathematica 45 (1925)](https://doi.org/10.1007/BF02395468)

### Threshold moment splitting yields the Paley–Zygmund lower-tail bound

**Remember:** Splitting E\[Z\] at θE\[Z\] and applying Cauchy–Schwarz on the tail gives P(Z &gt; θE\[Z\]) ≥ (1−θ)²(E\[Z\])²/E\[Z²\].

*True by definition.* Rank \#9818. MSC 42A61 (Probabilistic methods for one variable harmonic analysis), 42A55. arXiv math.CA, math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a nonnegative random variable Z ≥ 0 with finite second moment and threshold 0 ≤ θ ≤ 1, decompose E\[Z\] = E\[Z · 1<sub>Z ≤ θE\[Z\]</sub>\] + E\[Z · 1<sub>Z &gt; θE\[Z\]</sub>\] into its below-threshold and upper-tail parts.

**Problem.** Every nonnegative random variable Z with finite variance satisfies P(Z &gt; θE\[Z\]) ≥ (1 − θ)² (E\[Z\])² / E\[Z²\], giving anti-concentration lower bounds for random Fourier series (Paley–Zygmund inequality).

**How the definition helps.** The below-threshold piece is trivially at most θE\[Z\], while Cauchy–Schwarz bounds the upper piece by (E\[Z²\])<sup>1/2</sup> P(Z &gt; θE\[Z\])<sup>1/2</sup> (our own). Subtracting θE\[Z\] and squaring yields the lower-tail bound in two lines, letting fourth-moment bounds on random trigonometric polynomials immediately force large typical values (our own).

**Wikipedia:** [Paley–Zygmund inequality](https://en.wikipedia.org/wiki/Paley%E2%80%93Zygmund_inequality). It says: “If Z ≥ 0 is a random variable with finite variance, and if 0 ≤ θ ≤ 1, then P(Z &gt; θE\[Z\]) ≥ (1 − θ)² E\[Z\]² / E\[Z²\]. The first addend is at most θE\[Z\], while the second is at most E\[Z²\]<sup>1/2</sup> P(Z &gt; θE\[Z\])<sup>1/2</sup> by the Cauchy–Schwarz inequality.”

**Sources:**

- Paley &amp; Zygmund, A note on analytic functions in the unit circle (1932)
- Kahane, Some Random Series of Functions (1985)

### Compactly supported annihilating measures define mean-periodic functions

**Remember:** Replacing f(x+a)−f(x) = 0 with f ∗ μ = 0 for a compactly supported μ lets exponential polynomials span f.

*Makes the theorem clean to state or prove.* Rank \#12546. MSC 42A75 (Classical almost periodic functions, mean periodic functions), 42A85. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A continuous function f on ℝ is mean-periodic (Delsarte, 1935) if there exists a nonzero compactly supported signed Borel measure μ on ℝ such that the convolution f ∗ μ vanishes identically; ordinary a-periodicity is the case μ = δ<sub>a</sub> − δ<sub>0</sub>.

**Problem.** Every mean-periodic function on ℝ lies in the closed span (under compact convergence) of the exponential polynomials t<sup>n</sup> e<sup>at</sup> contained in its translation-invariant subspace (Schwartz's spectral synthesis theorem).

**How the definition helps.** Formulating periodicity as annihilation by a compactly supported convolution measure μ turns the Fourier–Laplace transform μ̂ into an entire function of exponential type whose zeros (with multiplicities) encode the allowable exponential-polynomial frequencies (our own). Hahn–Banach duality and Paley–Wiener factorization of entire functions then prove that those exponential polynomials synthesize f (our own).

**Wikipedia:** [Mean-periodic function](https://en.wikipedia.org/wiki/Mean-periodic_function). It says: “a mean-periodic function is a function f for which there exists a compactly supported (signed) Borel measure μ for which f ∗ μ = 0. If f is a mean periodic function, then it is the limit of a certain sequence of exponential polynomials.”

**Sources:**

- Schwartz, Théorie générale des fonctions moyenne-périodiques (1947)
- Kahane, Lectures on Mean Periodic Functions (1959)

### Fourier multiplier symbols give exact L² Laurent operator norms

**Remember:** Fourier series diagonalizes ℤ-convolution into multiplying by symbol m, fixing its L² operator norm at ‖m‖<sub>∞</sub>.

*True by definition.* Rank \#10784. MSC 42A45 (Multipliers in one variable harmonic analysis), 42A16. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Laurent operator of a continuous function m on the circle acts on square-summable sequences indexed by ℤ by convolution with the Fourier coefficients of m. Under the Fourier series map it becomes multiplication by m.

**Problem.** The operator norm of the Laurent operator on square-summable sequences equals the supremum of \|m\|.

**How the definition helps.** Parseval's identity makes the Fourier series map unitary, so the norm equals that of multiplication by m on L² of the circle (our own). Multiplication has norm at most max\|m\|, and functions concentrated on short arcs near a maximum point give the reverse inequality (our own).

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1). It says: “‖L(m)‖ₒₚ = ‖m‖∞”

**Sources:**

- [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1)

### Tapered Bochner–Riesz cutoffs yield L¹-integrable convolution kernels

**Remember:** Tapering frequency cutoffs to (1 − (ξ/R)²)\_+<sup>δ</sup> adds \|x\|<sup>−1−δ</sup> kernel decay, keeping L¹ norms uniform.

*Rules out counterexamples.* Rank \#13188. MSC 42A45 (Multipliers in one variable harmonic analysis), 42B08. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Bochner–Riesz mean of order δ &gt; 0 at radius R multiplies the Fourier transform by the cutoff (1 − (ξ/R)²)₊ᵟ. This cutoff tapers to zero at \|ξ\| = R instead of jumping.

**Problem.** For each δ &gt; 0, the Bochner–Riesz means of order δ are uniformly bounded on L¹ as R varies. The sharp interval cutoff does not give a bounded L¹ operator.

**How the definition helps.** The kernel of the tapered cutoff decays like \|x\|⁻¹⁻ᵟ, so it is integrable, and changing R does not change its L¹ norm (our own). A convolution with an integrable kernel is bounded on L¹ by the kernel's L¹ norm (our own). The sharp cutoff gives a rescaled sinc kernel, which has infinite L¹ norm. A bound for it, applied to approximate identities of unit mass, would put that kernel in L¹ by Fatou's lemma.

**Wikipedia:** [Bochner–Riesz mean](https://en.wikipedia.org/wiki/Bochner%E2%80%93Riesz_mean). It says: “may be written as convolution operators, where the convolution kernel is an approximate identity.”

**Sources:** none listed.

### Adjoint synthesis inverts the short-time Fourier transform

**Remember:** Pairing f with shifted, modulated unit windows makes the STFT an isometry, so its adjoint V\* inverts it directly.

*True by definition.* Rank \#10990. MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 42C20. arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Fix a window g of norm one in L²(ℝ). The short-time Fourier transform Vf of a signal f is a function of time x and frequency ω. Its value is the inner product of f with g shifted by x and modulated by ω, and synthesis is the adjoint V\* of V.

**Problem.** Synthesis with the same unit window recovers every square-integrable input from its short-time Fourier transform.

**How the definition helps.** For a unit window, the orthogonality relations say that V preserves inner products, which means V\*V is the identity (our own). So synthesis applied to Vf returns f (our own). Pairing the usual reconstruction integral of shifted, modulated windows with a test signal shows that it equals V\* (our own).

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1), [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1). It says: “Then we have for all f ∈ L²(ℝᵈ) f = 1/⟨g̃, g⟩ ∬ℝ²ᵈ Vg f(x, ω) Mω Tx g̃ d(x, ω).”

**Sources:**

- [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1)

### Hadamard frequency gaps prevent collisions and force L² equivalence

**Remember:** Geometric gaps n<sub>k+1</sub>/n<sub>k</sub> ≥ q &gt; 1 bound frequency collisions, making lacunary series obey Lᵖ ≈ L².

*Rules out counterexamples.* Rank \#11372. MSC 42A55 (Lacunary series of trigonometric and other functions; Riesz products). arXiv math.CA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An increasing sequence of positive integers (n<sub>k</sub>) has Hadamard gaps (is lacunary) if n<sub>k+1</sub>/n<sub>k</sub> ≥ q for a fixed constant q &gt; 1 and all k. A trigonometric series ∑(a<sub>k</sub> cos(n<sub>k</sub> x) + b<sub>k</sub> sin(n<sub>k</sub> x)) using only such frequencies is a lacunary Fourier series.

**Problem.** A Hadamard lacunary Fourier series represents an L¹ function (or converges almost everywhere) if and only if ∑(\|a<sub>k</sub>\|² + \|b<sub>k</sub>\|²) &lt; ∞, and its Lᵖ norms for all 0 &lt; p &lt; ∞ are equivalent to its L² norm (Zygmund's theorem).

**How the definition helps.** Geometric separation forces each integer to have boundedly many representations as sums of m frequencies from the sequence, mimicking the independence of Rademacher functions (our own). Bounding even moments via collision counts gives L<sup>2m</sup> ≤ C<sub>m</sub> L², and interpolating with L² yields equivalence for all p and a.e. convergence from ℓ² coefficients (our own).

**Wikipedia:** [Lacunary function](https://en.wikipedia.org/wiki/Lacunary_function). It says: “Zygmund showed under the same condition that S(λ<sub>k</sub>, θ, ω) is not a Fourier series representing an integrable function when this sum of squares of the a<sub>k</sub> is a divergent series.”

**Sources:**

- A. Zygmund, Trigonometric Series (1959)
- L. Grafakos, Classical Fourier Analysis (2014)

### Calderón–Zygmund cube averages create singular-integral cancellation

**Remember:** Subtracting each high-average dyadic cube's mean yields zero-integral bad parts that center singular kernels.

*True by definition.* Rank \#3458. MSC 42B20 (Singular and oscillatory integrals (Calderón-Zygmund, etc.)), 42B25. arXiv math.CA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Calderón–Zygmund decomposition of an integrable f at height λ &gt; 0 takes the maximal dyadic cubes Q where the average of \|f\| exceeds λ. The bad part on Q equals f minus its average over Q on Q, and zero outside Q.

**Problem.** Each bad part has integral zero. Outside its cube, the singular integral of a bad part is unchanged when the kernel's value at the cube's center is subtracted from the kernel.

**How the definition helps.** The integral is zero because the cube average is subtracted (our own). At a point outside the cube, the kernel value at the cube's center is constant in the integration variable, so its integral against the bad part vanishes. Hence that value can be subtracted from the kernel without changing the output.

**Wikipedia:** [Calderón–Zygmund lemma](https://en.wikipedia.org/wiki/Calder%C3%B3n%E2%80%93Zygmund_lemma). It says: “has the beneficial property that its average value is zero on each of these cubes.”

**Paper or page:** [Twisted bilinear spherical maximal functions](https://arxiv.org/abs/2410.17583v1). It says: “∫ over Qᵢ,ᵧ hᵢ(x,y) dx = 0”

**Sources:**

- [Alberto P. Calderón and Antoni Zygmund, On the existence of certain singular integrals (1952)](https://doi.org/10.1007/bf02392130)

### Bounded mean oscillation replaces L∞ as the dual of H¹ with exponential tails

**Remember:** Bounding sup<sub>Q</sub> avg<sub>Q</sub> \|f − avg<sub>Q</sub> f\| gives exponential tails and replaces L∞ as the dual of H¹.

*Makes the theorem clean to state or prove.* Rank \#1957. MSC 42B35 (Function spaces arising in harmonic analysis), 42B30, 30H35. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A locally integrable function f on ℝⁿ has bounded mean oscillation (f ∈ BMO) if ‖f‖<sub>BMO</sub> = sup<sub>Q</sub> (1/\|Q\|)∫<sub>Q</sub> \|f − avg<sub>Q</sub> f\| &lt; ∞ over all cubes Q, modulo additive constants.

**Problem.** Every BMO function obeys John–Nirenberg exponential tail decay \|{x ∈ Q : \|f − avg<sub>Q</sub> f\| &gt; λ}\| ≤ C\|Q\|exp(−cλ/‖f‖<sub>BMO</sub>), and BMO is isomorphic to the continuous dual of real Hardy space H¹(ℝⁿ) (Fefferman's theorem).

**How the definition helps.** Because the BMO condition is invariant under zooming into subcubes, iterating the Calderón–Zygmund stopping-time decomposition shrinks the exceedance set by a fixed factor each step, giving exponential decay (our own). Against a mean-zero H¹ atom a supported on Q, subtracting avg<sub>Q</sub> f makes \|∫fa\| = \|∫(f − avg<sub>Q</sub> f)a\| ≤ ‖f‖<sub>BMO</sub> in one line, showing BMO ⊂ (H¹)\* (our own).

**Wikipedia:** [Bounded mean oscillation](https://en.wikipedia.org/wiki/Bounded_mean_oscillation). It says: “Fefferman (1971) showed that the BMO space is dual to H¹, the Hardy space with p = 1.”

**Sources:**

- F. John and L. Nirenberg, On functions of bounded mean oscillation, Comm. Pure Appl. Math. 14 (1961)
- C. Fefferman, Characterizations of bounded mean oscillation, Bull. Amer. Math. Soc. 77 (1971)

### Weak-Lᵖ tail bounds capture endpoint operators for Marcinkiewicz interpolation

**Remember:** Relaxing Lᵖ bounds to tail bounds λᵖ\|{\|Tf\| &gt; λ}\| ≤ C‖f‖<sub>p</sub><sup>p</sup> catches endpoint operators for interpolation.

*Makes the theorem clean to state or prove.* Rank \#4500. MSC 42B25 (Maximal functions, Littlewood-Paley theory), 46B70, 45P05. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A sublinear operator T has weak type (p, p) if there is a constant C such that \|{\|Tf\| &gt; λ}\| ≤ (C‖f‖<sub>p</sub> / λ)<sup>p</sup> for every f ∈ Lᵖ and λ &gt; 0. This is strictly weaker than strong Lᵖ boundedness, since 1/x lies in weak L¹ on (0, 1) but not in L¹.

**Problem.** If a sublinear operator T has weak type (p<sub>0</sub>, p<sub>0</sub>) and weak type (p<sub>1</sub>, p<sub>1</sub>) with p<sub>0</sub> &lt; p<sub>1</sub>, then T is strongly bounded on Lᵖ for every strictly intermediate exponent p<sub>0</sub> &lt; p &lt; p<sub>1</sub> (Marcinkiewicz interpolation).

**How the definition helps.** Splitting f at height cλ into a large part in L<sup>p<sub>0</sub></sup> and a small part in L<sup>p<sub>1</sub></sup> lets the two weak-type tail bounds estimate \|{\|Tf\| &gt; λ}\| separately (our own). Integrating pλ<sup>p−1</sup>\|{\|Tf\| &gt; λ}\| dλ by the layer-cake formula then converges for every p strictly between p<sub>0</sub> and p<sub>1</sub> (our own).

**Wikipedia:** [Marcinkiewicz interpolation theorem](https://en.wikipedia.org/wiki/Marcinkiewicz_interpolation_theorem). It says: “Let T be a bounded linear operator from Lᵖ to L<sup>p,w</sup> and at the same time from L<sup>q</sup> to L<sup>q,w</sup>. Then T is also a bounded operator from Lʳ to Lʳ for any r between p and q.”

**Sources:**

- J. Marcinkiewicz, Sur l'interpolation d'opérateurs, C. R. Acad. Sci. Paris 208 (1939)
- E. M. Stein, Singular Integrals and Differentiability Properties of Functions (1970)

### Hörmander's kernel integral turns CZ cancellation into Lᵖ boundedness

**Remember:** Requiring ∫<sub>\|x\|&gt;2\|y\|</sub> \|K(x − y) − K(x)\| dx ≤ B pairs with zero-mean bad cubes to prove weak-(1,1) and Lᵖ bounds.

*Makes the theorem clean to state or prove.* Rank \#7209. MSC 42B20 (Singular and oscillatory integrals (Calderón-Zygmund, etc.)). arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A convolution singular-integral kernel K on ℝⁿ satisfies Hörmander's condition if ∫<sub>\|x\|&gt;2\|y\|</sub> \|K(x − y) − K(x)\| dx ≤ B for one finite constant B and all y ≠ 0, replacing pointwise derivative estimates by an integrated difference bound.

**Problem.** If a convolution operator Tf = K ∗ f is bounded on L²(ℝⁿ) and K satisfies Hörmander's condition, then T is of weak type (1,1) and bounded on Lᵖ(ℝⁿ) for all 1 &lt; p &lt; ∞.

**How the definition helps.** In the Calderón–Zygmund decomposition f = g + ∑b<sub>j</sub>, L² boundedness controls the bounded good part g, while mean-zero b<sub>j</sub> supported in cube Q<sub>j</sub> allows subtracting K(x − y<sub>j</sub>) from K(x − y) (our own). Integrating outside the doubled cubes 2Q<sub>j</sub> directly invokes Hörmander's integral bound B‖b<sub>j</sub>‖<sub>1</sub>, yielding weak (1,1) and then all Lᵖ by Marcinkiewicz interpolation and duality (our own).

**Wikipedia:** [Singular integral operators of convolution type](https://en.wikipedia.org/wiki/Singular_integral_operators_of_convolution_type). It says: “if K satisfies Hörmander's condition then T defines a bounded operator on Lᵖ for 1 &lt; p &lt; ∞ and a continuous operator from L¹ into functions of weak type L¹.”

**Sources:**

- L. Hörmander, Estimates for translation invariant operators in Lᵖ spaces, Acta Math. 104 (1960)
- A. P. Calderón and A. Zygmund, On the existence of certain singular integrals, Acta Math. 88 (1952)

### Bessel potential weights (1+\|ξ\|²)<sup>s/2</sup> turn Sobolev regularity into algebra

**Remember:** Defining ‖f‖<sub>H<sup>s</sup></sub> = ‖(1 + \|ξ\|²)<sup>s/2</sup>f̂‖<sub>2</sub> turns fractional derivatives and Sobolev embedding into Cauchy–Schwarz.

*True by definition.* Rank \#4896. MSC 42B35 (Function spaces arising in harmonic analysis), 46E35, 42B37. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For any real s, the L² Bessel potential (Sobolev) space H<sup>s</sup>(ℝⁿ) consists of tempered distributions f whose norm ‖f‖<sub>H<sup>s</sup></sub> = ‖(1 + \|ξ\|²)<sup>s/2</sup>f̂(ξ)‖<sub>2</sub> is finite, matching the Fourier symbol of (I − Δ)<sup>s/2</sup>.

**Problem.** If s &gt; n/2, every f ∈ H<sup>s</sup>(ℝⁿ) agrees almost everywhere with a bounded continuous function satisfying ‖f‖<sub>∞</sub> ≤ C‖f‖<sub>H<sup>s</sup></sub>, and (I − Δ) maps H<sup>s+2</sup> isometrically onto H<sup>s</sup>.

**How the definition helps.** Because (1 + \|ξ\|²)<sup>−s/2</sup> is square-integrable whenever s &gt; n/2, Cauchy–Schwarz puts f̂ in L¹(ℝⁿ) with ‖f̂‖<sub>1</sub> ≤ C‖f‖<sub>H<sup>s</sup></sub>, and Fourier inversion makes f continuous and bounded in two lines (our own). Likewise, (I − Δ) multiplies f̂ by 1 + \|ξ\|², shifting the weight exponent by exactly 2 (our own).

**Wikipedia:** [Bessel potential](https://en.wikipedia.org/wiki/Bessel_potential). It says: “the Bessel potential of order s is the operator (I − Δ)<sup>−s/2</sup> where Δ is the Laplace operator and the fractional power is defined using Fourier transforms.”

**Sources:**

- E. M. Stein, Singular Integrals and Differentiability Properties of Functions (1970)
- M. E. Taylor, Partial Differential Equations I (2011)

### Smooth Littlewood–Paley bumps extend square-function equivalence to all Lᵖ

**Remember:** Smooth dyadic bumps φ(2<sup>−j</sup>ξ) keep convolution kernels integrable, extending square-function bounds to all Lᵖ.

*Rules out counterexamples.* Rank \#7487. MSC 42B25 (Maximal functions, Littlewood-Paley theory). arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A smooth Littlewood–Paley decomposition writes 1 = ∑<sub>j∈ℤ</sub> φ(2<sup>−j</sup>ξ) for ξ ≠ 0 using a smooth radial bump φ supported on 1/2 ≤ \|ξ\| ≤ 2, defining frequency blocks Δ<sub>j</sub> f by (Δ<sub>j</sub> f)̂ = φ(2<sup>−j</sup>ξ)f̂ and square function S(f) = (∑\|Δ<sub>j</sub> f\|²)<sup>1/2</sup>.

**Problem.** For every 1 &lt; p &lt; ∞, the Lᵖ norm of S(f) is equivalent to ‖f‖<sub>p</sub> up to constants depending only on n and p, whereas sharp ball cutoffs fail on Lᵖ(ℝⁿ) for n ≥ 2 and p ≠ 2.

**How the definition helps.** Randomizing the blocks by Rademacher signs ∑r<sub>j</sub>(t)Δ<sub>j</sub> f produces a single Fourier multiplier whose smoothness gives Hörmander-class kernel decay independent of the signs (our own). Calderón–Zygmund Lᵖ bounds followed by Khintchine's inequality average out the signs to yield ‖S(f)‖<sub>p</sub> ≤ C<sub>p</sub>‖f‖<sub>p</sub>, and duality with ∑Δ<sub>j</sub>² ≈ I gives the reverse bound (our own).

**Wikipedia:** [Littlewood–Paley theory](https://en.wikipedia.org/wiki/Littlewood%E2%80%93Paley_theory). It says: “the characteristic function of a set used in the definition of f\_ρ can be replaced by a smoother function.”

**Sources:**

- E. M. Stein, Singular Integrals and Differentiability Properties of Functions (1970)
- L. Grafakos, Classical Fourier Analysis (2014)

### Riesz transform multipliers recover all Hessian entries from the Laplacian

**Remember:** Defining R<sub>j</sub> via Fourier multiplier −iξ<sub>j</sub>/\|ξ\| gives ∂<sub>i</sub>∂<sub>j</sub> u = −R<sub>i</sub> R<sub>j</sub> Δu, bounding every second derivative by Δu.

*True by definition. Confidence: medium.* Rank \#2853. MSC 42B20 (Singular and oscillatory integrals (Calderón-Zygmund, etc.)), 35J05. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The j-th Riesz transform Rⱼ on square-integrable functions on ℝⁿ multiplies the Fourier transform by −iξⱼ/\|ξ\| for ξ ≠ 0, a multiplier of size at most one.

**Problem.** For every smooth, rapidly decreasing u, ∂ᵢ∂ⱼu = −RᵢRⱼΔu. The square-integral norm of ∂ᵢ∂ⱼu is at most that of Δu.

**How the definition helps.** With the kernel exp(−ix·ξ), both ∂ᵢ∂ⱼu and −RᵢRⱼΔu have Fourier transform −ξᵢξⱼû (our own). The product of two Riesz multipliers has size at most one, so Plancherel bounds the norm of ∂ᵢ∂ⱼu by that of Δu.

**Wikipedia:** [Riesz transform](https://en.wikipedia.org/wiki/Riesz_transform). It says: “The Riesz transforms are given by a Fourier multiplier.”

**Sources:**

- [A. P. Calderón and A. Zygmund (1952), On the existence of certain singular integrals, Acta Mathematica](https://doi.org/10.1007/BF02392130)

### Hörmander–Mikhlin derivative decay guarantees Lᵖ Fourier multipliers

**Remember:** Requiring \|ξ\|<sup>\|α\|</sup>\|∂<sup>α</sup> m(ξ)\| ≤ C to order ⌊n/2⌋ + 1 gives Hörmander kernel decay and Lᵖ multiplier bounds.

*Makes the theorem clean to state or prove.* Rank \#9622. MSC 42B15 (Multipliers for harmonic analysis in several variables). arXiv math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A bounded function m on ℝⁿ \\ {0} satisfies the Mikhlin multiplier condition if \|ξ\|<sup>\|α\|</sup>\|∂<sup>α</sup> m(ξ)\| ≤ C for all multi-indices \|α\| ≤ ⌊n/2⌋ + 1. This scale-invariant bound controls derivatives relative to frequency radius \|ξ\|.

**Problem.** Every Mikhlin multiplier defines a bounded Fourier multiplier operator (T<sub>m</sub> f)̂ = m·f̂ on Lᵖ(ℝⁿ) for all 1 &lt; p &lt; ∞.

**How the definition helps.** Cutting m into smooth dyadic frequency blocks m<sub>j</sub>(ξ) = m(ξ)φ(2<sup>−j</sup>ξ) rescales every piece to unit frequency with uniform Sobolev control of order &gt; n/2 (our own). Plancherel and Cauchy–Schwarz then force the inverse Fourier transform of ∑m<sub>j</sub> to satisfy Hörmander's kernel integral condition, giving Lᵖ boundedness via Calderón–Zygmund theory (our own).

**Wikipedia:** [Multiplier (Fourier analysis)](https://en.wikipedia.org/wiki/Multiplier_%28Fourier_analysis%29). It says: “This is a special case of the Hörmander-Mikhlin multiplier theorem.”

**Sources:**

- S. G. Mikhlin, On the multipliers of Fourier integrals, Dokl. Akad. Nauk SSSR 109 (1956)
- L. Hörmander, Estimates for translation invariant operators in Lᵖ spaces, Acta Math. 104 (1960)

### Mean-zero Hardy atoms make Hilbert transforms integrable

**Remember:** Zero-mean interval atoms cancel the 1/x Hilbert tail to 1/x², making the Hilbert transform map H¹ into L¹.

*Rules out counterexamples.* Rank \#8985. MSC 42B30 (H<sup>p-spaces</sup>), 42A50. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An atom on ℝ is a function supported in a bounded interval I, bounded by 1/\|I\|, and of integral zero. Atomic H¹ consists of the sums ∑cⱼaⱼ of atoms aⱼ with ∑\|cⱼ\| &lt; ∞. Its norm is the infimum of ∑\|cⱼ\| over all such ways to write the function.

**Problem.** The Hilbert transform, the principal value convolution with 1/(πx), maps atomic H¹ boundedly into the integrable functions on the line.

**How the definition helps.** Summing the atoms reduces the theorem to one uniform L¹ bound on the Hilbert transform of an atom. Outside the interval twice as long as I, integral zero lets one subtract the kernel value at the center, which leaves decay \|I\|/x² (our own). Inside that interval, the Cauchy–Schwarz inequality and the L² boundedness of the Hilbert transform give the bound. The indicator of \[0,1\] has no cancellation, and its transform has a nonintegrable 1/\|x\| tail.

**Wikipedia:** [Hardy space](https://en.wikipedia.org/wiki/Hardy_space). It says: “When 0 &lt; p ≤ 1, any element f of Hᵖ has an atomic decomposition as a convergent infinite combination of Hᵖ-atoms,”

**Sources:** none listed.

### Nondegenerate critical points reduce oscillatory integrals to Gaussian decay

**Remember:** Nonzero det Hess φ(x<sub>0</sub>) lets Morse's lemma turn ∫a e<sup>iλφ</sup> into a Gaussian integral decaying as λ<sup>−n/2</sup>.

*Rules out counterexamples.* Rank \#7754. MSC 42B20 (Singular and oscillatory integrals (Calderón-Zygmund, etc.)), 41A60. arXiv math.CA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A critical point x<sub>0</sub> of a smooth real phase φ on ℝⁿ (where ∇φ(x<sub>0</sub>) = 0) is nondegenerate if its Hessian determinant det Hess φ(x<sub>0</sub>) ≠ 0. Away from critical points, integration by parts gives rapid decay.

**Problem.** If a ∈ C<sub>c</sub><sup>∞</sup>(ℝⁿ) is supported near a single nondegenerate critical point x<sub>0</sub> of φ, then ∫a(x)exp(iλφ(x)) dx = c·λ<sup>−n/2</sup>\|det Hess φ(x<sub>0</sub>)\|<sup>−1/2</sup> exp(iλφ(x<sub>0</sub>)) a(x<sub>0</sub>) + O(λ<sup>−n/2−1</sup>) as λ → ∞.

**How the definition helps.** Where ∇φ ≠ 0, dividing by iλ∇φ and integrating by parts arbitrarily many times shows non-critical regions contribute O(λ<sup>−N</sup>) (our own). At a nondegenerate critical point, the Morse lemma changes variables so φ becomes a nondegenerate quadratic form ±y<sub>1</sub>² ± … ± y<sub>n</sub>², reducing the integral to an explicit 1D Fresnel/Gaussian integral scaling as λ<sup>−n/2</sup> (our own).

**Wikipedia:** [Stationary phase approximation](https://en.wikipedia.org/wiki/Stationary_phase_approximation). It says: “that all critical points are nondegenerate (i.e. det(Hess(f(x<sub>0</sub>))) ≠ 0 for x<sub>0</sub> ∈ Σ) we have the following asymptotic formula, as k → ∞”

**Sources:**

- E. M. Stein, Harmonic Analysis: Real-Variable Methods, Orthogonality, and Oscillatory Integrals (1993)
- L. Hörmander, The Analysis of Linear Partial Differential Operators I (1990)

### Almost-orthogonal pieces sum to bounded L² operators via Cotlar–Stein

**Remember:** Bounding ‖T<sub>j</sub>\* T<sub>k</sub>‖, ‖T<sub>j</sub> T<sub>k</sub>\*‖ ≤ A(j − k)² with ∑A &lt; ∞ bounds ‖∑T<sub>j</sub>‖ ≤ ∑A without strict orthogonality.

*Makes the theorem clean to state or prove.* Rank \#7644. MSC 42B20 (Singular and oscillatory integrals (Calderón-Zygmund, etc.)), 47A30. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A family of bounded Hilbert-space operators (T<sub>j</sub>)<sub>j∈ℤ</sub> is almost orthogonal with summable envelope A if max(‖T<sub>j</sub>\* T<sub>k</sub>‖, ‖T<sub>j</sub> T<sub>k</sub>\*‖) ≤ A(j − k)² for all j, k and M = ∑<sub>m∈ℤ</sub> A(m) &lt; ∞.

**Problem.** Every almost-orthogonal family with envelope sum M has partial sums bounded in operator norm by M, converging strongly to a bounded operator with ‖∑T<sub>j</sub>‖ ≤ M (Cotlar–Stein lemma).

**How the definition helps.** Expanding the norm of (T\* T)<sup>m</sup> = (∑T<sub>j</sub>\* T<sub>k</sub>)<sup>m</sup> into words of length 2m lets one group pairs in two shifted ways, taking the geometric mean of adjacent-pair bounds to get ‖T‖<sup>2m</sup> ≤ N·M<sup>2m</sup> for N pieces (our own). Taking the (2m)-th root and letting m → ∞ kills the N<sup>1/(2m)</sup> factor, leaving ‖∑T<sub>j</sub>‖ ≤ M independent of N (our own).

**Wikipedia:** [Cotlar–Stein lemma](https://en.wikipedia.org/wiki/Cotlar%E2%80%93Stein_lemma). It says: “It may be used to obtain information on the operator norm on an operator, acting from one Hilbert space into another, when the operator can be decomposed into almost orthogonal pieces.”

**Sources:**

- M. Cotlar, A combinatorial inequality and its applications to L²-spaces, Rev. Mat. Cuyana 1 (1955)
- E. M. Stein, Harmonic Analysis: Real-Variable Methods, Orthogonality, and Oscillatory Integrals (1993)

### Riesz potentials balance near and far kernels for Hardy–Littlewood–Sobolev

**Remember:** Splitting I\_α f = c\|x\|<sup>α−n</sup> ∗ f at radius R balances Mf and ‖f‖<sub>p</sub> to prove the sharp Lᵖ → L<sup>q</sup> Sobolev gain.

*True by definition.* Rank \#5042. MSC 42B20 (Singular and oscillatory integrals (Calderón-Zygmund, etc.)), 46E35, 45P05. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For 0 &lt; α &lt; n, the Riesz potential of order α on ℝⁿ is I\_α f(x) = c<sub>n,α</sub> ∫f(y)\|x − y\|<sup>α−n</sup> dy, corresponding on the Fourier side to the fractional inverse Laplacian (−Δ)<sup>−α/2</sup> with multiplier (2π\|ξ\|)<sup>−α</sup>.

**Problem.** For 1 &lt; p &lt; q &lt; ∞ with 1/q = 1/p − α/n, the Riesz potential maps Lᵖ(ℝⁿ) boundedly into L<sup>q</sup>(ℝⁿ) (Hardy–Littlewood–Sobolev fractional integration).

**How the definition helps.** Splitting the kernel at radius R bounds the inner ball \|y\| &lt; R by R<sup>α</sup> Mf(x) via dyadic shells and the Hardy–Littlewood maximal function, and bounds the outer region \|y\| ≥ R by R<sup>α−n/p</sup>‖f‖<sub>p</sub> via Hölder's inequality (our own). Optimizing R = (‖f‖<sub>p</sub>/Mf(x))<sup>p/n</sup> yields \|I\_α f(x)\| ≤ C Mf(x)<sup>p/q</sup>‖f‖<sub>p</sub><sup>1−p/q</sup>, turning Lᵖ bounds for M into L<sup>q</sup> bounds for I\_α (our own).

**Wikipedia:** [Riesz potential](https://en.wikipedia.org/wiki/Riesz_potential). It says: “the Riesz potential defines a fractional inverse power (−Δ)<sup>−α/2</sup> of the Laplace operator on Euclidean space.”

**Sources:**

- S. L. Sobolev, On a theorem of functional analysis, Mat. Sb. 4 (1938)
- L. I. Hedberg, On certain convolution inequalities, Proc. Amer. Math. Soc. 36 (1972)

### Muckenhoupt Aₚ weights characterize weighted maximal bounds

**Remember:** Bounding avg<sub>Q</sub>(w)·avg<sub>Q</sub>(w<sup>−1/(p−1)</sup>)<sup>p−1</sup> across all cubes Q is exact for weighted weak-(p,p) maximal bounds.

*Makes the theorem clean to state or prove.* Rank \#9342. MSC 42B25 (Maximal functions, Littlewood-Paley theory). arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Let avg<sub>Q</sub>(g) be the average of g over a cube Q, and let w be a positive locally integrable weight on ℝⁿ. For 1 &lt; p &lt; ∞, w is in Aₚ if avg<sub>Q</sub>(w)·avg<sub>Q</sub>(w⁻¹ᐟ⁽ᵖ⁻¹⁾)ᵖ⁻¹ ≤ C for every cube Q, with one finite C. It is in A₁ if avg<sub>Q</sub>(w) ≤ C·w(x) for almost every x in every cube Q.

**Problem.** Let 1 ≤ p &lt; ∞, and let M be the Hardy–Littlewood maximal operator over cubes. Then the w-measure of {Mf &gt; λ} is at most (C/λᵖ)∫\|f\|ᵖw for all f and λ &gt; 0, with one C, exactly when w is in Aₚ.

**How the definition helps.** The Aₚ condition is the inequality tested on single cubes, so necessity takes a few lines and sufficiency is Muckenhoupt's weighted maximal theorem. For p &gt; 1, test on the dual weight w<sup>(−1/(p−1))</sup> restricted to a cube, truncated if needed. For p = 1, test on indicators of subsets of a cube.

**Paper or page:** [Weighted weak (1,1) estimate for non-commutative square function](https://arxiv.org/abs/2410.00987v3). It says: “For 1≤p&lt;∞, the weak type (p,p) inequality … is true if and only if w satisfies the Muckenhoupt's Aₚ condition.”

**Sources:**

- [Weighted weak (1,1) estimate for non-commutative square function, arXiv:2410.00987 (2024)](https://arxiv.org/abs/2410.00987v3)
- [B. Muckenhoupt, Weighted norm inequalities for the Hardy maximal function, Trans. Amer. Math. Soc. 165 (1972), p. 207](https://doi.org/10.1090/s0002-9947-1972-0293384-6)

### Disjoint dyadic frequency rings preserve L² energy

**Remember:** Disjoint dyadic rings 2<sup>j</sup> ≤ \|ξ\| &lt; 2<sup>j+1</sup> make Plancherel equate ‖(∑\|f<sub>j</sub>\|²)<sup>1/2</sup>‖<sub>2</sub> = ‖f‖<sub>2</sub>.

*True by definition.* Rank \#11454. MSC 42B25 (Maximal functions, Littlewood-Paley theory). arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For f ∈ L²(ℝᵈ) and each integer j, let fⱼ keep the frequencies of f in the ring 2ʲ ≤ \|ξ\| &lt; 2ʲ⁺¹. That is, the Fourier transform of fⱼ equals that of f on the ring and is zero elsewhere. The dyadic square function of f is (∑ⱼ\|fⱼ\|²)¹ᐟ².

**Problem.** For every f ∈ L²(ℝᵈ), the L² norm of the dyadic square function of f equals the L² norm of f.

**How the definition helps.** Plancherel gives ‖fⱼ‖² as the integral of \|f̂\|² over the j-th ring (our own). The rings are disjoint and miss only the null set {0}, so ∑ⱼ‖fⱼ‖² = ‖f̂‖² = ‖f‖² (our own). This sum is the squared L² norm of the dyadic square function.

**Wikipedia:** [Littlewood–Paley theory](https://en.wikipedia.org/wiki/Littlewood%E2%80%93Paley_theory). It says: “this gives a so-called "dyadic decomposition" of f”

**Sources:** none listed.

### Nested dyadic cubes give the sharp weak-L¹ maximal bound

**Remember:** Overlapping dyadic cubes are nested, so maximal high-average cubes are disjoint and give weak-L¹ constant 1.

*True by definition. Confidence: medium.* Rank \#10631. MSC 42B25 (Maximal functions, Littlewood-Paley theory). arXiv math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A dyadic cube is a half-open cube with side 2ᵏ and corner in 2ᵏℤⁿ, for an integer k. The dyadic maximal function of f takes, at each point, the supremum of the averages of \|f\| over the dyadic cubes containing it.

**Problem.** For integrable f and λ &gt; 0, the volume where the dyadic maximal function exceeds λ is at most ‖f‖₁/λ. The constant one is sharp.

**How the definition helps.** Two dyadic cubes that meet are nested, so the maximal dyadic cubes with average above λ are disjoint (our own). These maximal cubes exist because large cubes have small average, and they cover the set where the function exceeds λ (our own). Each has volume less than its integral of \|f\| divided by λ, and summing over the disjoint cubes gives the bound ‖f‖₁/λ. The indicator of one dyadic cube shows sharpness as λ rises to one.

**Paper or page:** [Muckenhoupt-type weights and the intrinsic structure in Bessel Setting](https://arxiv.org/abs/2304.07986v3), [An alternative approach to sharp L¹ estimates for the dyadic maximal operator](https://arxiv.org/abs/2104.03585v2). It says: “The dyadic maximal function is of weak (1,1)”

**Sources:** none listed.

### Sharp maximal function localizes BMO to compare singular integrals pointwise

**Remember:** Localizing BMO via f<sup>\#</sup>(x) = sup<sub>Q∋x</sub> avg<sub>Q</sub> \|f − avg<sub>Q</sub> f\| bounds ‖f‖<sub>p</sub> and controls singular integrals pointwise.

*Makes the theorem clean to state or prove.* Rank \#3802. MSC 42B25 (Maximal functions, Littlewood-Paley theory), 42B35. arXiv math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For locally integrable f on ℝⁿ, the Fefferman–Stein sharp maximal function is f<sup>\#</sup>(x) = sup<sub>Q∋x</sub> (1/\|Q\|)∫<sub>Q</sub> \|f(y) − avg<sub>Q</sub> f\| dy, so f ∈ BMO precisely when f<sup>\#</sup> ∈ L∞.

**Problem.** For 1 &lt; p &lt; ∞ and f ∈ Lᵖ(ℝⁿ), ‖f‖<sub>p</sub> ≤ C<sub>p</sub>‖f<sup>\#‖</sup><sub>p</sub>, and any Calderón–Zygmund operator satisfies the pointwise bound (Tf)<sup>\#</sup>(x) ≤ C<sub>r</sub> (M(\|f\|<sup>r</sup>)(x))<sup>1/r</sup> for every r &gt; 1.

**How the definition helps.** The sharp maximal function compares Mf and f<sup>\#</sup> via a good-λ distributional inequality on stopping cubes, proving ‖Mf‖<sub>p</sub> ≤ C<sub>p</sub>‖f<sup>\#‖</sup><sub>p</sub> (our own). Splitting f into near and far parts around a cube Q lets kernel smoothness cancel the far part's oscillation directly, giving the pointwise comparison for Tf and extending unweighted and weighted Lᵖ bounds (our own).

**Wikipedia:** [Maximal function](https://en.wikipedia.org/wiki/Maximal_function). It says: “The sharp function can be used to obtain a point-wise inequality regarding singular integrals.”

**Sources:**

- C. Fefferman and E. M. Stein, Hᵖ spaces of several variables, Acta Math. 129 (1972)
- J. Duoandikoetxea, Fourier Analysis (2001)

### Weak-L¹ maximal bounds extend a.e. convergence from dense sets

**Remember:** Bounding \|{sup\|T<sub>n</sub> f\| &gt; λ}\| ≤ C‖f‖<sub>1</sub>/λ controls all n at once, transferring a.e. convergence from dense sets to L¹.

*Makes the theorem clean to state or prove.* Rank \#11092. MSC 42B25 (Maximal functions, Littlewood-Paley theory). arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The maximal operator of a sequence of linear operators Tₙ takes, at each point, the supremum of \|Tₙf\| over n. It has a weak L¹ bound if, for one constant C, the set where it exceeds λ has measure at most C‖f‖₁/λ. This must hold for every integrable f and every λ &gt; 0.

**Problem.** Suppose the operators converge to their inputs almost everywhere on a dense subset of L¹. If the maximal operator has a weak L¹ bound, convergence holds almost everywhere on all of L¹.

**How the definition helps.** The weak bound controls, for all n at once, the error from replacing f by a nearby g in the dense class (our own). Where Tₙg → g, the limit superior of \|Tₙf − f\| is at most the maximal function of f − g plus \|f − g\|. Each of these two terms exceeds λ only on a set of measure at most a constant times ‖f − g‖₁/λ. Letting ‖f − g‖₁ tend to zero shows that the limit superior is zero almost everywhere.

**Paper or page:** [Bounded operators on Martingale Hardy spaces](https://arxiv.org/abs/2201.12134v3). It says: “then Tₙf → f, a.e. for every f ∈ L₁(Gₘ).”

**Sources:**

- [Bounded operators on Martingale Hardy spaces](https://arxiv.org/abs/2201.12134v3)

### ε-concentration quantifies Fourier uncertainty for measurable supports

**Remember:** Allowing L² tails ≤ ε outside T and ≤ δ outside Ω turns Cauchy–Schwarz on cutoffs into \|T\|\|Ω\| ≥ (1 − ε − δ)².

*Makes the theorem clean to state or prove.* Rank \#12353. MSC 42B10 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type). arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A square-integrable signal on ℝᵈ is ε-concentrated on a measurable set T if its L² norm outside T is at most ε times its total norm.

**Problem.** Let a unit signal be ε-concentrated on T, with Fourier transform (kernel exp(−2πix·ξ)) δ-concentrated on Ω, and ε + δ ≤ 1. Then \|T\|\|Ω\| ≥ (1 − ε − δ)² whenever the product of the volumes is defined.

**How the definition helps.** Cutting to T and then to Ω changes the unit signal by at most ε + δ, so the twice-cut signal has norm at least 1 − ε − δ (our own). The operator that makes both cuts has a kernel of modulus one on Ω × T and zero elsewhere (our own). Cauchy–Schwarz bounds its norm by √(\|T\|\|Ω\|), which gives the inequality (our own).

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596). It says: “Let f ∈ L²(ℝᵈ) (not the zero-function) be εₜ-concentrated on T ⊂ ℝᵈ”

**Sources:**

- [David L. Donoho and Philip B. Stark, Uncertainty Principles and Signal Recovery (1989)](https://doi.org/10.1137/0149053)

### Orthogonal detail spaces of an MRA assemble wavelet bases

**Remember:** Setting W<sub>j</sub> = V<sub>j+1</sub> ⊖ V<sub>j</sub> inside nested subspaces V<sub>j</sub> makes detail scales automatically orthogonal and complete.

*True by definition.* Rank \#4067. MSC 42C40 (Nontrigonometric harmonic analysis involving wavelets and other special systems). arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let (Vⱼ)ⱼ∈ℤ be increasing closed subspaces of a Hilbert space with dense union and intersection {0}. The detail space Wⱼ is the orthogonal complement of Vⱼ inside Vⱼ₊₁.

**Problem.** Putting together orthonormal bases of all detail spaces gives an orthonormal basis of the full space.

**How the definition helps.** Details at different scales are perpendicular because Wᵢ lies in Vⱼ for i &lt; j while Wⱼ is perpendicular to Vⱼ (our own). Splitting Vⱼ₊₁ = Vⱼ ⊕ Wⱼ repeatedly writes each space as a coarser one plus details (our own). The projections onto Vⱼ tend to zero as j → −∞ and to the identity as j → ∞, which gives completeness.

**Paper or page:** [A characterization of wavelet sets on Vilenkin groups with its application to construction of MRA wavelets](https://arxiv.org/abs/2405.04220v1). It says: “forms an orthonormal basis of L²(G).”

**Sources:**

- [S. G. Mallat, A theory for multiresolution signal decomposition: the wavelet representation (1989)](https://doi.org/10.1109/34.192463)

### Szegő's log-integrability separates polynomial completeness from prediction error

**Remember:** Log-integrability ∫log w &gt; −∞ matches ∑\|α<sub>n</sub>\|² &lt; ∞, marking exactly when analytic polynomials fail to span L²(μ).

*Rules out counterexamples.* Rank \#9386. MSC 42C30 (Completeness of sets of functions in nontrigonometric harmonic analysis), 42C05, 42A70. arXiv math.CA, math.SP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a nontrivial probability measure dμ = w(θ)dθ/(2π) + dμ<sub>s</sub> on the unit circle, Szegő's condition requires that the absolutely continuous density satisfies ∫<sub>0</sub><sup>2π</sup> log w(θ) dθ &gt; −∞.

**Problem.** The squared distance from 1 to the span of {z, z², …} in L²(μ) equals ∏<sub>n=0</sub><sup>∞</sup> (1 − \|α<sub>n</sub>\|²) = exp((1/(2π))∫<sub>0</sub><sup>2π</sup> log w(θ) dθ), so analytic polynomials are complete in L²(μ) if and only if ∫ log w = −∞ (Szegő–Kolmogorov–Krein theorem).

**How the definition helps.** Minimizing ‖1 − ∑<sub>k=1</sub><sup>n</sup> a<sub>k</sub> z<sup>k‖²</sup> in L²(μ) gives the norm squared ‖Φ<sub>n</sub>‖² = ∏<sub>j&lt;n</sub>(1 − \|α<sub>j</sub>\|²) of the monic Szegő polynomials (our own). Comparing against outer functions via Jensen's inequality identifies the limit with the geometric mean exp((1/(2π))∫ log w), cleanly separating completeness (zero prediction error) from positive entropy (our own).

**Wikipedia:** [Orthogonal polynomials on the unit circle](https://en.wikipedia.org/wiki/Orthogonal_polynomials_on_the_unit_circle). It says: “For any nontrivial probability measure dμ on 𝕋, Verblunsky's form of Szegő's theorem states that ∏<sub>n=0</sub><sup>∞</sup> (1 − \|α<sub>n</sub>\|²) = exp((1/(2π))∫<sub>0</sub><sup>2π</sup> log w(θ) dθ). Subsequently, ∑<sub>n=0</sub><sup>∞</sup> \|α<sub>n</sub>\|² &lt; ∞ ⟺ (1/(2π))∫<sub>0</sub><sup>2π</sup> log w(θ) dθ &gt; −∞.”

**Sources:**

- Simon, Orthogonal Polynomials on the Unit Circle, Part 1 (2005)
- Szegő, Orthogonal Polynomials (1939)

### Squared-logarithm energy guarantees a.e. orthogonal convergence

**Remember:** Weighting ∑\|c<sub>n</sub>\|² by (log n)² controls binary-tree partial-sum splits via Cauchy–Schwarz, giving a.e. convergence.

*Rules out counterexamples.* Rank \#11964. MSC 42C25 (Uniqueness and localization for orthogonal series), 42C15. arXiv math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Rademacher–Menshov condition on an orthogonal series ∑ c<sub>n</sub> φ<sub>n</sub> in L² requires weighted square-summability ∑<sub>n=2</sub><sup>∞</sup> \|c<sub>n</sub>\|² (log n)² &lt; ∞.

**Problem.** For any orthonormal system (φ<sub>n</sub>) on a measure space, if ∑ \|c<sub>n</sub>\|² (log n)² &lt; ∞ then the orthogonal series ∑ c<sub>n</sub> φ<sub>n</sub> converges almost everywhere, and the (log n)² weight is sharp (Rademacher–Menshov theorem).

**How the definition helps.** Splitting any partial sum inside a dyadic block \[2<sup>k</sup>, 2<sup>k+1</sup>) along a binary tree writes it as a sum of at most k dyadic sub-blocks (our own). Cauchy–Schwarz squares the depth k ≈ log<sub>2</sub> n into the weight (log n)², bounding the L² norm of the maximal partial sum directly by orthogonality (our own).

**Wikipedia:** [Rademacher–Menchov theorem](https://en.wikipedia.org/wiki/Rademacher%E2%80%93Menchov_theorem). It says: “In mathematical analysis, the Rademacher–Menchov theorem, introduced by Rademacher (1922) and Menchoff (1923), gives a sufficient condition for a series of orthogonal functions on an interval to converge almost everywhere. If the coefficients c\_ν ... satisfy ∑ \|c\_ν\|² log(ν)² &lt; ∞ then the series converges almost everywhere.”

**Sources:**

- Alexits, Convergence Problems of Orthogonal Series (1961)
- Kashin &amp; Saakyan, Orthogonal Series (1989)

### Reversed circle polynomials turn Szegő orthogonality into Verblunsky recurrences

**Remember:** Reversing coefficients via Φ<sub>n</sub>\*(z) = z<sup>n</sup> Φ̄<sub>n</sub>(1/z̄) reduces circle orthogonality to Φ<sub>n+1</sub> = zΦ<sub>n</sub> − ᾱ<sub>n</sub> Φ<sub>n</sub>\*.

*True by definition.* Rank \#10471. MSC 42C05 (Orthogonal functions and polynomials, general theory of nontrigonometric harmonic analysis), 42A70. arXiv math.CA, math.SP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Given the monic orthogonal polynomial Φ<sub>n</sub>(z) of degree n for a nontrivial probability measure μ on the unit circle, its reversed polynomial is Φ<sub>n</sub>\*(z) = z<sup>n</sup> Φ̄<sub>n</sub>(1/z̄) (reversing and conjugating the coefficients), and α<sub>n</sub> = −Φ̄<sub>n+1</sub>(0) is the nth Verblunsky (reflection) coefficient.

**Problem.** The Szegő polynomials obey the two-term recurrence Φ<sub>n+1</sub>(z) = zΦ<sub>n</sub>(z) − ᾱ<sub>n</sub> Φ<sub>n</sub>\*(z) with \|α<sub>n</sub>\| &lt; 1 and ‖Φ<sub>n+1</sub>‖² = (1 − \|α<sub>n</sub>\|²)‖Φ<sub>n</sub>‖², and sequences (α<sub>n</sub>) in 𝔻<sup>ℕ</sup> bijectively parametrize all nontrivial probability measures on 𝕋 (Verblunsky's theorem).

**How the definition helps.** Because zΦ<sub>n</sub> − Φ<sub>n+1</sub> has degree ≤ n and is orthogonal to z, …, z<sup>n</sup>, reversing conjugates makes it orthogonal to 1, …, z<sup>n−1</sup> and hence a scalar multiple −ᾱ<sub>n</sub> Φ<sub>n</sub>\* (our own). Unitarity of multiplication by z on the circle makes ‖Φ<sub>n</sub>\*‖ = ‖Φ<sub>n</sub>‖ and turns Pythagoras into ‖Φ<sub>n+1</sub>‖² = (1 − \|α<sub>n</sub>\|²)‖Φ<sub>n</sub>‖², forcing \|α<sub>n</sub>\| &lt; 1 immediately (our own).

**Wikipedia:** [Szegő polynomial](https://en.wikipedia.org/wiki/Szeg%C5%91_polynomial). It says: “Writing φ<sub>n</sub>(z) for the polynomials, they obey a recurrence relation φ<sub>n+1</sub>(z) = zφ<sub>n</sub>(z) − ᾱ<sub>n</sub> φ<sub>n</sub>\*(z) where φ<sub>0</sub> = 1 and α<sub>n</sub> is a parameter, called the reflection coefficient or the Szegő parameter and φ<sub>n</sub>\*(z) = z<sup>n</sup> φ̄<sub>n</sub>(z).”

**Sources:**

- Simon, Orthogonal Polynomials on the Unit Circle, Part 1 (2005)
- Szegő, Orthogonal Polynomials (1939)

### Dual biorthogonal scaling filters unlock symmetric compactly supported wavelets

**Remember:** Splitting one filter into a dual pair ∑a<sub>n</sub> ã<sub>n+2m</sub> = 2δ<sub>m,0</sub> unlocks symmetric compactly supported wavelets.

*True by definition.* Rank \#10831. MSC 42C40 (Nontrigonometric harmonic analysis involving wavelets and other special systems), 42C15. arXiv math.CA, math.NA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A biorthogonal wavelet system pairs two distinct scaling functions φ, φ̃ (and wavelets ψ, ψ̃) generating dual multiresolution analyses whose finite filter masks (a<sub>n</sub>), (ã<sub>n</sub>) satisfy the cross-orthogonality condition ∑<sub>n∈ℤ</sub> a<sub>n</sub> ã<sub>n+2m</sub> = 2δ<sub>m,0</sub>.

**Problem.** Relaxing self-orthogonality to biorthogonality overcomes the Daubechies obstruction that no compactly supported symmetric orthonormal wavelet exists beyond Haar, yielding symmetric compactly supported spline wavelets with exact reconstruction (Cohen–Daubechies–Feauveau).

**How the definition helps.** Self-orthogonality forces a finite real mask's zeros to satisfy rigid unit-circle symmetry that clashes with linear phase except for Haar (our own). Splitting the condition across two separate masks a and ã lets one be a symmetric B-spline while the dual mask ã absorbs the Bezout polynomial remainder, keeping exact two-band inversion (our own).

**Wikipedia:** [Biorthogonal wavelet](https://en.wikipedia.org/wiki/Biorthogonal_wavelet). It says: “Designing biorthogonal wavelets allows more degrees of freedom than orthogonal wavelets. One additional degree of freedom is the possibility to construct symmetric wavelet functions. The scaling sequences must satisfy the following biorthogonality condition ∑<sub>n∈ℤ</sub> a<sub>n</sub> ã<sub>n+2m</sub> = 2·δ<sub>m,0</sub>.”

**Sources:**

- Cohen, Daubechies &amp; Feauveau, Biorthogonal bases of compactly supported wavelets (1992)
- Daubechies, Ten Lectures on Wavelets (1992)

### Riesz bases relax orthogonality while keeping stable unique expansions

**Remember:** Requiring c∑\|a<sub>n</sub>\|² ≤ ‖∑a<sub>n</sub> x<sub>n</sub>‖² ≤ C∑\|a<sub>n</sub>\|² makes (x<sub>n</sub>) a bounded invertible image of an orthonormal basis.

*Makes the theorem clean to state or prove.* Rank \#9629. MSC 42C15 (General harmonic expansions, frames), 42C30, 46C05. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A complete sequence (x<sub>n</sub>) in a Hilbert space H is a Riesz basis if there exist constants 0 &lt; c ≤ C &lt; ∞ such that c∑\|a<sub>n</sub>\|² ≤ ‖∑a<sub>n</sub> x<sub>n</sub>‖² ≤ C∑\|a<sub>n</sub>\|² for all finite scalar sequences (a<sub>n</sub>).

**Problem.** A sequence (x<sub>n</sub>) is a Riesz basis if and only if x<sub>n</sub> = U e<sub>n</sub> for some orthonormal basis (e<sub>n</sub>) and bounded invertible operator U, yielding a unique biorthogonal dual basis (U\*)⁻¹e<sub>n</sub> for unconditional expansions.

**How the definition helps.** The two-sided inequality says directly that the synthesis map sending e<sub>n</sub> to x<sub>n</sub> is bounded and bounded below on the dense linear span of (e<sub>n</sub>), so it extends to a bounded isomorphism U onto H (our own). Inverting U immediately supplies the unique dual sequence (U\*)⁻¹e<sub>n</sub> and unconditionally convergent expansions f = ∑⟨f, (U\*)⁻¹e<sub>n</sub>⟩x<sub>n</sub> (our own).

**Wikipedia:** [Riesz sequence](https://en.wikipedia.org/wiki/Riesz_sequence). It says: “Equivalently, a Riesz basis for H is a family of the form {x<sub>n</sub>} = {U e<sub>n</sub>}, where {e<sub>n</sub>} is an orthonormal basis for H and U : H → H is a bounded bijective operator.”

**Sources:**

- R. M. Young, An Introduction to Nonharmonic Fourier Series (2001)
- O. Christensen, An Introduction to Frames and Riesz Bases (2016)

### Wavelet admissibility gives exact continuous-transform inversion

**Remember:** Requiring ∫\|ψ̂(ω)\|²/\|ω\| dω &lt; ∞ weights all frequencies equally over scales, so the adjoint inverts the transform.

*Rules out counterexamples.* Rank \#6925. MSC 42C40 (Nontrigonometric harmonic analysis involving wavelets and other special systems), 43A32, 44A05. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A nonzero real ψ ∈ L²(ℝ) is admissible if ∫\|ψ̂(ω)\|²/\|ω\| dω is finite. The wavelet coefficient of a signal f at position b and scale a &gt; 0 is the inner product of f with a⁻¹ᐟ²ψ((t−b)/a).

**Problem.** Let ψ be admissible, and weight position b and scale a by db da/a². Then the adjoint of the wavelet coefficient map recovers every square-integrable signal up to a fixed positive factor.

**How the definition helps.** Integrating \|ψ̂(aω)\|² over all scales a &gt; 0 against da/a gives every nonzero frequency ω the same finite weight, half the admissibility integral (our own). Plancherel in b and this equal weight make the squared norm of the coefficients a fixed positive multiple of ‖f‖² (our own). Polarization turns this into reconstruction by the adjoint up to that factor. A Gaussian is not admissible because its transform is positive at zero.

**Wikipedia:** [Continuous wavelet transform](https://en.wikipedia.org/wiki/Continuous_wavelet_transform). It says: “A wavelet whose admissible constant satisfies \\(0&lt;C\_\\psi&lt;\\infty\\) is called an admissible wavelet.”

**Sources:**

- [A. Grossmann and J. Morlet, Decomposition of Hardy Functions into Square Integrable Wavelets of Constant Shape (1984)](https://doi.org/10.1137/0515056)

### Two-scale refinable masks turn wavelet design into quadrature mirror filters

**Remember:** Requiring φ(x) = 2∑h<sub>k</sub> φ(2x − k) turns MRA orthogonality into the filter law \|m<sub>0</sub>(ξ)\|² + \|m<sub>0</sub>(ξ + 1/2)\|² = 1.

*True by definition.* Rank \#11817. MSC 42C40 (Nontrigonometric harmonic analysis involving wavelets and other special systems). arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A scaling function φ ∈ L²(ℝ) is refinable with mask (h<sub>k</sub>) if it obeys the two-scale dilation equation φ(x) = 2∑h<sub>k</sub> φ(2x − k), or equivalently φ̂(2ξ) = m<sub>0</sub>(ξ)φ̂(ξ) where m<sub>0</sub>(ξ) = ∑h<sub>k</sub> exp(−2πikξ) is its frequency mask.

**Problem.** Orthonormality of integer translates φ(x − k) forces the quadrature mirror filter identity \|m<sub>0</sub>(ξ)\|² + \|m<sub>0</sub>(ξ + 1/2)\|² = 1, and finite masks solving it yield compactly supported orthonormal wavelets (Daubechies).

**How the definition helps.** By Plancherel, integer translates of φ are orthonormal iff ∑\|φ̂(ξ + k)\|² = 1; splitting the sum at 2ξ into even and odd k immediately factors out \|m<sub>0</sub>(ξ)\|² + \|m<sub>0</sub>(ξ + 1/2)\|² = 1 (our own). Shifting the filter to m<sub>1</sub>(ξ) = exp(−2πiξ)m̄<sub>0</sub>(ξ + 1/2) then constructs the orthogonal mother wavelet ψ̂(2ξ) = m<sub>1</sub>(ξ)φ̂(ξ) algebraically (our own).

**Wikipedia:** [Refinable function](https://en.wikipedia.org/wiki/Refinable_function). It says: “A function φ is called refinable with respect to the mask h if φ(x) = 2·∑<sub>k=0</sub><sup>N−1</sup> h<sub>k</sub>·φ(2·x − k)”

**Sources:**

- I. Daubechies, Orthonormal bases of compactly supported wavelets, Comm. Pure Appl. Math. 41 (1988)
- S. Mallat, A Wavelet Tour of Signal Processing (2009)

### Spectral measures of Jacobi matrices supply orthogonal polynomial bases

**Remember:** The spectral measure ρ of tridiagonal J at e<sub>1</sub> sends p<sub>n</sub>(J)e<sub>1</sub> = e<sub>n+1</sub> to an orthonormal L²(ρ) basis.

*True by definition.* Rank \#10075. MSC 42C05 (Orthogonal functions and polynomials, general theory of nontrigonometric harmonic analysis), 47B36. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let J be a self-adjoint tridiagonal operator on ℓ² of the positive integers, with positive off-diagonal entries and every coordinate vector eₙ in its domain. Its spectral measure ρ at e₁ gives each Borel set B the mass ‖1<sub>B</sub>(J)e₁‖², so that ∫p·q̄ dρ = ⟨p(J)e₁, q(J)e₁⟩ for polynomials p and q.

**Problem.** Run the three-term recurrence read from the rows of J, starting from the constant polynomial one. The resulting polynomials form an orthonormal basis of L² of the spectral measure.

**How the definition helps.** The spectral measure turns integrals of polynomial products into inner products of the vectors p(J)e₁. The recurrence makes the n-th polynomial send e₁ to eₙ₊₁, so the polynomials map to the orthonormal coordinate vectors (our own). These vectors span ℓ², so the spectral theorem makes the polynomials complete in L²(ρ) (our own).

**Paper or page:** [Spectral analysis of Jacobi operators and asymptotic behavior of orthogonal polynomials](https://arxiv.org/abs/2202.02087v1). It says: “The polynomials Pₙ(λ) are orthogonal and normalized in the spaces L²(ℝ; dρ<sub>J</sub>)”

**Sources:**

- [D. R. Yafaev. Spectral analysis of Jacobi operators and asymptotic behavior of orthogonal polynomials](https://arxiv.org/abs/2202.02087v1)

### Wigner distribution puts position and frequency marginals in one phase-space density

**Remember:** Transforming f(x + t/2)f̄(x − t/2) in t yields a phase-space density with \|f\|² and \|f̂\|² marginals and Moyal's law.

*True by definition.* Rank \#8304. MSC 42C20 (Other transformations of harmonic type), 42A38, 44A30. arXiv math.CA, math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Wigner distribution of f ∈ L²(ℝ) is W<sub>f</sub>(x, ξ) = ∫f(x + t/2)f̄(x − t/2)exp(−2πitξ) dt. It is real-valued because reversing t conjugates the integrand.

**Problem.** Integrating W<sub>f</sub> over ξ yields \|f(x)\|², integrating over x yields \|f̂(ξ)\|², and Moyal's formula gives ∬W<sub>f</sub>(x, ξ)W<sub>g</sub>(x, ξ) dx dξ = \|⟨f, g⟩\|².

**How the definition helps.** Integrating in ξ applies Fourier inversion at t = 0 to return f(x)f̄(x) = \|f(x)\|², while substituting u = x + t/2 and v = x − t/2 separates the x-integral into f̂(ξ)f̂̄(ξ) = \|f̂(ξ)\|² (our own). Applying 2D Plancherel in the rotated coordinates (u, v) turns the inner product of W<sub>f</sub> and W<sub>g</sub> into \|⟨f, g⟩\|² (our own).

**Wikipedia:** [Wigner quasiprobability distribution](https://en.wikipedia.org/wiki/Wigner_quasiprobability_distribution). It says: “If the system can be described by a pure state, one gets ∫ W(x, p) dp = \|ψ(x)\|² and ∫ W(x, p) dx = \|φ(p)\|².”

**Sources:**

- E. Wigner, On the quantum correction for thermodynamic equilibrium, Phys. Rev. 40 (1932)
- K. Gröchenig, Foundations of Time-Frequency Analysis (2001)

### Canonical duals preserve Gabor time–frequency lattice structure

**Remember:** Because the Gabor frame operator S commutes with lattice shifts, S⁻¹g generates the canonical dual frame.

*True by definition.* Rank \#11662. MSC 42C15 (General harmonic expansions, frames). arXiv math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Gabor frame is a family of shifts gⱼ of one window g along a lattice of time–frequency shifts that satisfies the frame bounds. The frame bounds are A‖f‖² ≤ ∑ⱼ\|⟨f,gⱼ⟩\|² ≤ B‖f‖² for every f in L², with fixed 0 &lt; A ≤ B &lt; ∞. Its canonical dual is the family S⁻¹gⱼ, where Sf = ∑ⱼ⟨f,gⱼ⟩gⱼ is the frame operator.

**Problem.** The canonical dual of a lattice Gabor frame is another Gabor frame on the same lattice.

**How the definition helps.** A lattice shift permutes the frame vectors up to phases, which cancel in S, so S commutes with it (our own). The frame bounds make S invertible, so S⁻¹ commutes with it too (our own). So S⁻¹ applied to a shift of g is the same shift of S⁻¹g, and the canonical dual is the Gabor family of S⁻¹g.

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1). It says: “there exists a dual window g̃ ∈ L²(ℝᵈ) such that the canonical dual frame of 𝒢(g, ℒ) is 𝒢(g̃, ℒ).”

**Sources:** none listed.

### Zak transform zeros obstruct critical-density Gabor frames

**Remember:** The unitary Zak transform diagonalizes integer Gabor shifts by Zg, so any continuous zero kills the frame.

*Rules out counterexamples.* Rank \#11702. MSC 42C15 (General harmonic expansions, frames), 42C40. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Zak transform of g ∈ L²(ℝ) is Zg(x,ω) = ∑ₖ g(x−k)exp(2πikω), a square-integrable function on the unit square. The integer shifts g(t−m)exp(2πint) form a Gabor frame if the sum of \|⟨f, g(t−m)exp(2πint)⟩\|² lies between fixed positive multiples of ‖f‖² for every f.

**Problem.** If the Zak transform of g is continuous and has a zero, the integer shifts of g do not form a Gabor frame. In particular, the integer shifts of a Gaussian do not form a Gabor frame.

**How the definition helps.** The Zak transform is unitary and turns the integer shifts of g into Zg times the exponentials on the unit square (our own). So the frame bounds are the essential infimum and supremum of \|Zg\|², and a frame needs \|Zg\| bounded below almost everywhere. A continuous Zg with a zero is arbitrarily small on sets of positive area (our own). For the centered Gaussian the series converges uniformly, and terms k and 1 − k cancel at (½, ½) (our own).

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1). It says: “0 &lt; a ≤ \|Zg(x,ω)\| ≤ b &lt; ∞”

**Sources:** none listed.

### Viewing Walsh functions as group characters makes orthogonality automatic

**Remember:** Reading Walsh functions as characters of binary sequences (ℤ/2)<sup>ℕ</sup> makes translation invariance force orthogonality.

*True by definition. Confidence: medium.* Rank \#6271. MSC 42C10 (Fourier series in special orthogonal functions (Legendre polynomials, Walsh functions, etc.)), 43A40. arXiv math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let 𝔻 be the group of infinite binary sequences under digitwise addition modulo two, with the product measure of fair digits. The Walsh functions are its characters, the continuous homomorphisms to the unit circle, read on \[0,1) through binary expansion.

**Problem.** Distinct Walsh functions are orthogonal for uniform measure on \[0, 1).

**How the definition helps.** Two distinct characters χ and ψ differ at some point t, so translation by t multiplies χψ̄ by a constant c ≠ 1 (our own). Translation preserves the measure, so ∫χψ̄ = c∫χψ̄, which forces the integral to be zero. Binary expansion carries this measure to uniform measure on \[0,1), away from a null set.

**Wikipedia:** [Walsh function](https://en.wikipedia.org/wiki/Walsh_function). It says: “Elements of 𝔻̂ are readily identified with Walsh functions.”

**Sources:** none listed.

### Complement property characterizes real phase retrieval exactly

**Remember:** Requiring every two-part split of measurement vectors to contain a spanning half prevents ± ambiguity in \|⟨φ, x⟩\|.

*Rules out counterexamples.* Rank \#11426. MSC 42C15 (General harmonic expansions, frames), 94A12. arXiv cs.LG, math.FA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A family of measurement vectors in ℝⁿ has the complement property if, for every split of the family into two parts, at least one part spans ℝⁿ.

**Problem.** A finite real measurement family determines every vector up to sign from its absolute inner products exactly when it has the complement property.

**How the definition helps.** The equation \|⟨φ,x⟩\| = \|⟨φ,y⟩\| says that φ is perpendicular to x − y or to x + y, which splits the family in two (our own). If one part spans, the vector it is perpendicular to is zero, so x = ±y (our own). If neither part spans, pick nonzero u and v perpendicular to the two parts. Then u + v and u − v have equal measurements, yet neither equals the other or its negative.

**Paper or page:** [Optimal lower Lipschitz bounds for ReLU layers, saturation, and phase retrieval](https://arxiv.org/abs/2502.09898v1). It says: “For any J ⊆ I, either (φᵢ)ᵢ∈J or (φᵢ)ᵢ∈Jᶜ is a frame for ℝⁿ.”

**Sources:**

- [Daniel Freeman, Daniel Haider, Optimal lower Lipschitz bounds for ReLU layers, saturation, and phase retrieval, arXiv:2502.09898v1 (2025)](https://arxiv.org/abs/2502.09898v1)
- [Radu Balan, Pete Casazza, Dan Edidin, On signal reconstruction without phase, Applied and Computational Harmonic Analysis 20(3), 345–356 (2006)](https://doi.org/10.1016/j.acha.2005.07.001)

### Fourier dimension above 1/2 forces sumsets to have positive length

**Remember:** Decay \|μ̂(ξ)\| ≤ C(1 + \|ξ\|)<sup>−s/2</sup> with s &gt; 1/2 puts μ̂² in L², giving E + E an L² density and positive length.

*Rules out counterexamples. Confidence: medium.* Rank \#12864. MSC 42A38 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 28A80. arXiv math.CA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The Fourier dimension of a compact set E ⊂ ℝ is the supremum of the s ∈ \[0,1\] with the following property. Some probability measure μ on E has \|μ̂(ξ)\| ≤ C(1+\|ξ\|)⁻ˢᐟ² for all real ξ, with a finite C.

**Problem.** If a compact set has Fourier dimension greater than one half, the set of all sums of two of its points has positive length.

**How the definition helps.** For s &gt; ½ the decay makes μ̂² square-integrable, because \|μ̂\|⁴ ≤ C⁴(1+\|ξ\|)⁻²ˢ (our own). μ∗μ lives on E + E with transform μ̂², so Plancherel gives it an L² density, and E + E has positive length. Base-nine digits 0 to 3 give a set of Hausdorff dimension log 4/log 9 &gt; ½. Its sums use only digits 0 to 6, so they have zero length.

**Paper or page:** [Fourier Dimension and Translation Invariant Linear Equations](https://arxiv.org/abs/2411.06302v1). It says: “Let E ⊂ \[0,1\] be a closed set and μ be a probability measure supported on E satisfying \|μ̂(ξ)\| ≤ C (1+\|ξ\|)⁻ᵝ for some finite positive constant C and β &gt; 1/4.”

**Sources:** none listed.

### Scale-η additive energy bounds fourth moments of exponential sums

**Remember:** Counting \|a + b − c − d\| ≤ 1/H matches a bandlimited Fejér majorant, bounding ∫\|∑e<sup>iav</sup>\|⁴ on length-H intervals.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12533. MSC 42A05 (Trigonometric polynomials, inequalities, extremal problems), 11B30. arXiv math.CA, math.NT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** Let W be a finite set of real numbers and η &gt; 0. The additive energy of W at scale η is the number of ordered quadruples (a,b,c,d) in W⁴ with \|a+b−c−d\| ≤ η.

**Problem.** Put P(v) = ∑ exp(iav), summing over a in W. On any interval of length H &gt; 0, the integral of \|P(v)\|⁴ is at most CH times the additive energy of W at scale 1/H, with C absolute.

**How the definition helps.** A scaled (sin x / x)² majorizes the interval's indicator, and its Fourier transform vanishes outside \[−1/H, 1/H\] with size at most CH (our own). Expanding \|P\|⁴ as a sum of waves exp(i(a+b−c−d)v) then keeps only quadruples with \|a+b−c−d\| ≤ 1/H, each contributing at most CH (our own).

**Paper or page:** [New large value estimates for Dirichlet polynomials](https://arxiv.org/abs/2405.20552). It says: “\|R(v)\|⁴ dv ⪅ E(W).”

**Sources:**

- [Larry Guth, James Maynard, New large value estimates for Dirichlet polynomials](https://arxiv.org/abs/2405.20552)

### Testing T(1) and T\*(1) in BMO characterizes L² Calderón–Zygmund operators

**Remember:** Testing a standard kernel operator only on 1 (T(1), T\*(1) ∈ BMO) plus weak boundedness proves L² boundedness.

*Makes the theorem clean to state or prove.* Rank \#12924. MSC 42B20 (Singular and oscillatory integrals (Calderón-Zygmund, etc.)), 42B35. arXiv math.CA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A continuous operator T from Schwartz functions to distributions with a Calderón–Zygmund standard kernel satisfies the T(1) hypotheses if T(1) ∈ BMO, T\*(1) ∈ BMO, and T satisfies the scale-invariant weak boundedness property on bump functions.

**Problem.** An operator T with a standard Calderón–Zygmund kernel extends to a bounded operator on L²(ℝⁿ) if and only if T(1) ∈ BMO, T\*(1) ∈ BMO, and T is weakly bounded (David–Journé T(1) theorem).

**How the definition helps.** Subtracting two paraproduct operators built from T(1) and T\*(1) (bounded on L² precisely because T(1), T\*(1) ∈ BMO produce Carleson measures) reduces to the case T(1) = T\*(1) = 0 (our own). In that reduced case, testing against dyadic wavelets or Littlewood–Paley blocks yields off-diagonal scale decay so Cotlar–Stein closes the L² bound (our own).

**Wikipedia:** [T(1) theorem](https://en.wikipedia.org/wiki/T%281%29_theorem). It says: “the T(1) theorem states that T can be extended to a bounded operator on the Hilbert space L²(ℝⁿ) if and only if the following conditions are satisfied: T(1) is of bounded mean oscillation”

**Sources:**

- G. David and J.-L. Journé, A boundedness criterion for generalized Calderón–Zygmund operators, Ann. of Math. 120 (1984)
- E. M. Stein, Harmonic Analysis: Real-Variable Methods, Orthogonality, and Oscillatory Integrals (1993)

### Nonzero curvature gives surface Fourier decay for Stein–Tomas restriction

**Remember:** Nonzero curvature makes surface transforms decay as \|x\|<sup>−(n−1)/2</sup>, allowing Lᵖ Fourier restriction to S<sup>n−1</sup>.

*Rules out counterexamples.* Rank \#13057. MSC 42B10 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 42B20. arXiv math.CA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A smooth hypersurface S ⊂ ℝⁿ has nonvanishing Gaussian curvature if its second fundamental form is invertible at every point, so its phase function has nondegenerate critical points in every normal direction.

**Problem.** If S = S<sup>n−1</sup> with surface measure σ, then ‖f̂\|<sub>S</sub>‖<sub>L²(σ)</sub> ≤ C‖f‖<sub>Lᵖ(ℝⁿ)</sub> holds for all 1 ≤ p ≤ 2(n + 1)/(n + 3) (Stein–Tomas theorem), whereas no nontrivial p &gt; 1 bound holds for a flat hyperplane.

**How the definition helps.** By TT\* duality, the restriction bound is equivalent to convolution with σ̂ mapping Lᵖ → L<sup>p′</sup> (our own). Nonzero curvature lets stationary phase give \|σ̂(x)\| ≤ C(1 + \|x\|)<sup>−(n−1)/2</sup>, and splitting σ̂ dyadically into L¹ → L∞ decay and L² → L² Plancherel pieces interpolates cleanly up to the Stein–Tomas exponent (our own).

**Wikipedia:** [Restriction conjecture](https://en.wikipedia.org/wiki/Restriction_conjecture). It says: “the restriction conjecture, also known as the Fourier restriction conjecture, is a conjecture about the behaviour of the Fourier transform on curved hypersurfaces.”

**Sources:**

- P. A. Tomas, A restriction theorem for the Fourier transform, Bull. Amer. Math. Soc. 81 (1975)
- E. M. Stein, Harmonic Analysis: Real-Variable Methods, Orthogonality, and Oscillatory Integrals (1993)

### Carleson tent measures characterize Lᵖ embeddings of Poisson extensions

**Remember:** Requiring μ(T(B)) ≤ C\|B\| on tents over every boundary ball B is exact for the Poisson extension to map Lᵖ → Lᵖ(μ).

*Makes the theorem clean to state or prove.* Rank \#12114. MSC 42B30 (H<sup>p-spaces</sup>), 42B25. arXiv math.CA, math.CV. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A positive Borel measure μ on the upper half-space ℝ₊<sup>n+1</sup> is a Carleson measure if μ(T(B)) ≤ C\|B\| for one constant C and every boundary ball B ⊂ ℝⁿ, where T(B) = B × (0, radius(B)) is the tent box above B.

**Problem.** For 1 &lt; p &lt; ∞, the Poisson extension Pf maps Lᵖ(ℝⁿ) boundedly into Lᵖ(ℝ₊<sup>n+1</sup>, μ) if and only if μ is a Carleson measure (Carleson's embedding theorem).

**How the definition helps.** Testing the inequality on indicators of boundary balls immediately forces μ(T(B)) ≤ C\|B\| because the Poisson extension stays bounded below on T(B) (our own). Conversely, every point (x, t) where \|Pf\| &gt; λ lies in the tent over a ball where the nontangential maximal function exceeds λ, so covering that level set by balls bounds μ({\|Pf\| &gt; λ}) by C\|{N(Pf) &gt; λ}\|, reducing the theorem to Lᵖ boundedness of the maximal operator (our own).

**Wikipedia:** [Carleson measure](https://en.wikipedia.org/wiki/Carleson_measure). It says: “Then P is a bounded linear operator if and only if the measure μ is Carleson.”

**Sources:**

- L. Carleson, Interpolations by bounded analytic functions and the corona problem, Ann. of Math. 76 (1962)
- J. B. Garnett, Bounded Analytic Functions (2007)

### Besov spaces measure smoothness by ℓ<sup>q</sup> norms of dyadic frequency blocks

**Remember:** Weighting dyadic blocks by 2<sup>js</sup>‖Δ<sub>j</sub> f‖<sub>p</sub> in ℓ<sup>q</sup> unifies Hölder, Zygmund, and Sobolev spaces under one scale.

*Makes the theorem clean to state or prove.* Rank \#8909. MSC 42B35 (Function spaces arising in harmonic analysis), 60L40. arXiv math.CA, math.AP. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Using a smooth Littlewood–Paley partition Δ<sub>j</sub> on dyadic frequencies 2<sup>j</sup> (and low-frequency block S<sub>0</sub>), the Besov space B<sup>s</sup><sub>p,q</sub>(ℝⁿ) consists of tempered distributions with finite norm ‖S<sub>0</sub> f‖<sub>p</sub> + (∑<sub>j≥0</sub> (2<sup>js</sup>‖Δ<sub>j</sub> f‖<sub>p</sub>)<sup>q</sup>)<sup>1/q</sup>.

**Problem.** Besov spaces unify classical smoothness scales—recovering H<sup>s</sup> = B<sup>s</sup><sub>2,2</sub> and Hölder spaces C<sup>s</sup> = B<sup>s</sup><sub>∞,∞</sub> for non-integer s &gt; 0—and obey Bernstein's dyadic embedding B<sup>s<sub>1</sub></sup><sub>p<sub>1</sub>,q</sub> ↪︎ B<sup>s<sub>2</sub></sup><sub>p<sub>2</sub>,q</sub> whenever s<sub>1</sub> − n/p<sub>1</sub> = s<sub>2</sub> − n/p<sub>2</sub>.

**How the definition helps.** On a single dyadic block Δ<sub>j</sub> f of frequency radius 2<sup>j</sup>, Bernstein's inequality replaces differentiation by multiplication by 2<sup>j</sup> and trades L<sup>p<sub>1</sub></sup> for L<sup>p<sub>2</sub></sup> at the exact cost 2<sup>jn(1/p<sub>1</sub>−1/p<sub>2</sub>)</sup> (our own). Summing across j then turns Sobolev embeddings, trace theorems, and multiplier bounds into elementary ℓ<sup>q</sup> sequence inequalities (our own).

**Wikipedia:** [Besov space](https://en.wikipedia.org/wiki/Besov_space). It says: “These spaces, as well as the similarly defined Triebel–Lizorkin spaces, serve to generalize more elementary function spaces such as Sobolev spaces and are effective at measuring regularity properties of functions.”

**Sources:**

- H. Bahouri, J.-Y. Chemin, and R. Danchin, Fourier Analysis and Nonlinear Partial Differential Equations (2011)
- H. Triebel, Theory of Function Spaces (1983)

### Bony paraproducts split nonlinear products into frequency-ordered bands

**Remember:** Splitting fg = T<sub>f</sub> g + T<sub>g</sub> f + R(f, g) into low×high and high×high dyadic bands linearizes nonlinear PDE products.

*True by definition.* Rank \#13459. MSC 42B37 (Harmonic analysis and PDEs), 42B35. arXiv math.AP, math.CA. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** With Littlewood–Paley blocks Δ<sub>j</sub> and low-frequency partial sums S<sub>j−2</sub> = ∑<sub>k≤j−2</sub> Δ<sub>k</sub>, Bony's paraproduct is T<sub>f</sub> g = ∑j (S{j−2}f)(Δ<sub>j</sub> g), splitting any product as fg = T<sub>f</sub> g + T<sub>g</sub> f + R(f, g) where R sums comparable frequencies.

**Problem.** For s &gt; 0, T<sub>f</sub> maps H<sup>s</sup> into H<sup>s</sup> whenever f ∈ L∞, and the remainder R(f, g) gains regularity from both factors, making smooth nonlinear compositions F(u) preserve H<sup>s</sup>(ℝⁿ) for s &gt; n/2 (Bony's paralinearization).

**How the definition helps.** Because the Fourier support of (S<sub>j−2</sub>f)(Δ<sub>j</sub> g) stays localized in a dyadic annulus of radius ≈ 2<sup>j</sup>, the terms of T<sub>f</sub> g remain almost orthogonal across j, so ‖T<sub>f</sub> g‖<sub>H<sup>s</sup></sub> ≤ C‖f‖<sub>∞</sub>‖g‖<sub>H<sup>s</sup></sub> directly (our own). All high-frequency resonance is isolated inside R(f, g), where summing over comparable scales adds the two smoothness exponents together (our own).

**Wikipedia:** [Paraproduct](https://en.wikipedia.org/wiki/Paraproduct). It says: “a paraproduct is a non-commutative bilinear operator acting on functions that in some sense is like the product of the two functions it acts on.”

**Sources:**

- J.-M. Bony, Calcul symbolique et propagation des singularités pour les équations aux dérivées partielles non linéaires, Ann. Sci. Éc. Norm. Supér. 14 (1981)
- H. Bahouri, J.-Y. Chemin, and R. Danchin, Fourier Analysis and Nonlinear Partial Differential Equations (2011)

### Lattice tilings coincide with dual-lattice Fourier spectra

**Remember:** Inner products of L\*-waves on E are Fourier coefficients of the L-tiling count, equating tilings with spectra.

*Makes the theorem clean to state or prove.* Rank \#13394. MSC 42B10 (Fourier and Fourier-Stieltjes transforms and other transforms of Fourier type), 42B05. arXiv math.CA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The dual lattice L\* of a full-rank lattice L ⊂ ℝᵈ consists of the ξ with ξ·v ∈ ℤ for all v ∈ L. L\* is a spectrum of a set E if the waves exp(2πiξ·x), ξ ∈ L\*, form an orthogonal basis of L²(E). E tiles by L if almost every point lies in exactly one translate E + v, v ∈ L.

**Problem.** A measurable set E of finite positive volume tiles by a lattice L exactly when the dual lattice L\* is a spectrum of E.

**How the definition helps.** The waves of L\* are exactly the L-periodic waves. So their inner products on E are the Fourier coefficients, on one cell of L, of the number of translates covering each point (our own). Orthogonality makes every nonconstant coefficient vanish, so the count is constant, and completeness forces it to be one. Conversely, a tile is one cell cut up and moved by L, and periodic waves cannot see the move, so the cell's Fourier basis carries over (our own).

**Paper or page:** [Orthogonal Fourier Analysis on Domains](https://arxiv.org/abs/2408.15361v3). It says: “Then E tiles ℝᵈ when translated by the lattice L if and only if the dual lattice L\* of L is a spectrum of E.”

**Sources:**

- [Bent Fuglede, Commuting self-adjoint partial differential operators and a group theoretic problem (1974)](https://doi.org/10.1016/0022-1236(74)90072-x)

### Gaussian modulation norms are invariant under the Fourier transform

**Remember:** A self-dual Gaussian window exp(−π\|t\|²) makes the Fourier transform rotate (x, ξ), preserving joint Lᵖ norms.

*True by definition.* Rank \#13443. MSC 42B35 (Function spaces arising in harmonic analysis), 42A38. arXiv math.CA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** With waves exp(−2πix·ξ), take the Gaussian window g(x) = exp(−π\|x\|²), which the Fourier transform leaves unchanged. Multiply f by the window translated by x, and take the Fourier transform of the product at ξ. The modulation norm of f is the Lᵖ norm of these values over all positions x and frequencies ξ together.

**Problem.** For 1 ≤ p ≤ ∞, the Fourier transform preserves this norm on Schwartz functions, the smooth functions whose derivatives all decay faster than every inverse power.

**How the definition helps.** Because the window is its own transform, the short-time transform of f̂ is that of f with position and frequency exchanged, one sign reversed and a factor of size one (our own). A single Lᵖ norm over both variables does not change under that change of variables (our own). With separate exponents for position and frequency, the exchange can change the norm.

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1), [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1). It says: “If p = q, then Mᵖ˒ᑫ(ℝᵈ) is invariant under the Fourier transform.”

**Sources:**

- [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1)

### Metaplectic operators preserve Gabor frame bounds under symplectic maps

**Remember:** Unitaries intertwining time–frequency shifts by symplectic S carry Gabor frame bounds directly to S-sheared grids.

*True by definition.* Rank \#13296. MSC 42C15 (General harmonic expansions, frames). arXiv math.CA. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let π(z) be the time–frequency shift by z = (x, ξ), and let S be a symplectic linear map of ℝ²ᵈ. A metaplectic operator for S is a unitary U on L² with Uπ(z)U⁻¹ = c(z)π(Sz) for every z, where \|c(z)\| = 1. A family of vectors hⱼ has frame bounds A and B if A‖f‖² ≤ ∑ⱼ\|⟨f,hⱼ⟩\|² ≤ B‖f‖² for every f.

**Problem.** Let U be a metaplectic operator for S, and let the shifts π(z)g over a grid of points z have frame bounds A and B. Then the shifts π(Sz)Ug over the same points z have the same frame bounds.

**How the definition helps.** The frame vector π(Sz)Ug equals Uπ(z)g up to a phase, so its coefficient against f has the same size as that of π(z)g against U⁻¹f (our own). Since ‖U⁻¹f‖ = ‖f‖, both frame bounds carry over.

**Paper or page:** [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1), [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1). It says: “In this case, both systems possess the same frame bounds.”

**Sources:**

- [Time-Frequency Analysis (Lecture Notes)](https://arxiv.org/abs/2204.01596v1)
