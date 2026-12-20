### Antidifferences turn finite sums into endpoint evaluations

**Remember:** An antidifference F with F(x+1) − F(x) = f(x) makes every finite sum ∑ f(k) telescope to F(b) − F(a).

*True by definition.* Rank \#2370. MSC 39A70 (Difference operators), 39A10. arXiv math.CA, math.CO. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** An indefinite sum, or antidifference, of a function f is any function F satisfying ΔF(x) = F(x+1) − F(x) = f(x). Two antidifferences of the same function differ by a 1-periodic function.

**Problem.** For integers a ≤ b, the definite sum ∑<sub>k=a</sub><sup>b−1</sup> f(k) equals F(b) − F(a) for any antidifference F of f.

**How the definition helps.** Replacing each summand f(k) by F(k+1) − F(k) makes every interior term cancel in pairs, leaving only F(b) − F(a) (our own). All work shifts from summing n terms to finding one function F whose forward difference is f, mirroring the fundamental theorem of calculus.

**Wikipedia:** [Indefinite sum](https://en.wikipedia.org/wiki/Indefinite_sum). It says: “In the calculus of finite differences, the indefinite sum, or antidifference, of a function f is a solution F of the functional equation F(x+1)−F(x)=f(x).”

**Sources:**

- Ronald L. Graham, Donald E. Knuth, and Oren Patashnik, Concrete Mathematics, 2nd ed. (1994)

### Falling powers make polynomial differences and sums simple

**Remember:** The falling power (x)ₘ = x(x−1)⋯(x−m+1) obeys Δ(x)ₘ = m(x)ₘ₋₁, making polynomial sums telescope.

*True by definition.* Rank \#4851. MSC 39A70 (Difference operators), 05A10, 44A55. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The falling power (x)ₘ is the product x(x − 1)⋯(x − m + 1) of m factors that step down by one, with (x)₀ = 1.

**Problem.** With Δf(x) = f(x + 1) − f(x), Δ(x)ₘ = m(x)ₘ₋₁ for m ≥ 1. The sum of (k)ₘ for k = 0, …, n − 1 is (n)ₘ₊₁/(m + 1) for integers m ≥ 0 and n ≥ 1.

**How the definition helps.** Both (x + 1)ₘ and (x)ₘ contain the factor (x)ₘ₋₁, and factoring it out leaves (x + 1) − (x − m + 1) = m (our own). Summing Δ(k)ₘ₊₁/(m + 1) over k telescopes to (n)ₘ₊₁/(m + 1), since (0)ₘ₊₁ = 0. Ordinary powers have no such rule, since (x + 1)ᵐ − xᵐ has many terms.

**Wikipedia:** [Falling and rising factorials](https://en.wikipedia.org/wiki/Falling_and_rising_factorials). It says: “In this formula, the falling factorial (x)ₙ in the calculus of finite differences plays the role of xⁿ in differential calculus.”

**Sources:** none listed.

### A product integrating factor turns a first-order recurrence into a sum

**Remember:** Dividing y(n+1) = a(n)y(n)+b(n) by P(n) = a(0)⋯a(n−1) turns each step into a telescoping sum.

*True by definition.* Rank \#8015. MSC 39A06 (Linear difference equations). arXiv math.CA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Take the recurrence y(n+1) = a(n)y(n) + b(n) with every a(n) nonzero. Its product integrating factor P(n) is the accumulated product a(0)a(1)⋯a(n−1) of the multipliers, with P(0) = 1.

**Problem.** The solution satisfies y(n)/P(n) = y(0) plus the sum of b(k)/P(k+1) over 0 ≤ k &lt; n.

**How the definition helps.** Dividing by P(n) turns each step into adding a term. Since P(n+1) = a(n)P(n), the quotient y(n)/P(n) increases by b(n)/P(n+1) at each step (our own). Summing these increments gives the formula.

**Wikipedia:** [Recurrence relation](https://en.wikipedia.org/wiki/Recurrence_relation). It says: “the sum becomes an integral, and the product becomes the exponential function of an integral”

**Sources:**

- [Saber Elaydi, An Introduction to Difference Equations, 3rd ed., chapters 1–3](https://link.springer.com/book/10.1007/0-387-27602-5)

### Projective ratios linearize Riccati rational recurrences

**Remember:** Writing wₙ = uₙ/vₙ lifts a nonlinear Riccati step (aₙwₙ+bₙ)/(cₙwₙ+dₙ) into a 2×2 linear recurrence.

*True by definition.* Rank \#12287. MSC 39A20 (Multiplicative and other generalized difference equations), 39A06. arXiv math.CA. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A Riccati difference equation has the rational form w<sub>n+1</sub> = (aₙ wₙ + bₙ)/(cₙ wₙ + dₙ) with aₙdₙ − bₙcₙ ≠ 0. Its projective lift writes wₙ = uₙ/vₙ as a ratio of two coordinates evolving by a linear 2×2 matrix step.

**Problem.** Every solution of a Riccati difference equation with nonvanishing denominators is the ratio uₙ/vₙ of a linear system (u<sub>n+1</sub>, v<sub>n+1</sub>) = (aₙ uₙ + bₙ vₙ, cₙ uₙ + dₙ vₙ) (equivalently, a second-order linear recurrence).

**How the definition helps.** Dividing u<sub>n+1</sub> by v<sub>n+1</sub> cancels any common scale factor and recovers (aₙ(uₙ/vₙ) + bₙ)/(cₙ(uₙ/vₙ) + dₙ) identically (our own). Lifting from a single scalar ratio to a 2-vector trades nonlinear division for ordinary matrix products.

**Wikipedia:** [Rational difference equation](https://en.wikipedia.org/wiki/Rational_difference_equation). It says: “Such an equation can be solved by writing wₜ as a nonlinear transformation of another variable xₜ which itself evolves linearly.”

**Sources:**

- Saber Elaydi, An Introduction to Difference Equations, 3rd ed. (2005)

### Continuity makes Cauchy-additive functions linear

**Remember:** An additive map f(x+y) = f(x)+f(y) fixes rational multiples, so continuity at 0 forces f(x) = cx.

*Rules out counterexamples.* Rank \#1099. MSC 39B22 (Functional equations for real functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A function f from ℝ to ℝ is additive if f(x + y) = f(x) + f(y) for all real x and y, which forces f(q) = qf(1) for every rational q.

**Problem.** Every additive real function continuous at zero has the form f(x)=cx.

**How the definition helps.** Additivity fixes f on the dense rationals and turns continuity at zero into continuity everywhere, so f(x) = f(1)x for all x (our own). Without continuity, take a basis of ℝ over ℚ containing 1 and √2. The ℚ-linear map that sends √2 to 1 and every other basis element to 0 is our own counterexample.

**Wikipedia:** [Cauchy's functional equation](https://en.wikipedia.org/wiki/Cauchy%27s_functional_equation). It says: “there are infinitely many other functions that satisfy the equation.”

**Sources:** none listed.

### Subadditivity forces a limiting growth rate

**Remember:** Subadditivity aₘ₊ₙ ≤ aₘ + aₙ bounds long blocks by short ones, forcing aₙ/n → inf aₙ/n.

*Rules out counterexamples.* Rank \#1436. MSC 39B62 (Functional inequalities, including subadditivity, convexity, etc.). arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A real sequence is subadditive if aₘ₊ₙ ≤ aₘ + aₙ for all positive m and n, so joining two blocks costs at most the sum of their costs.

**Problem.** For a real subadditive sequence, aₙ/n tends to the infimum of those ratios. This limit may be −∞.

**How the definition helps.** For each fixed m, subadditivity gives aₙ ≤ ⌊n/m⌋aₘ plus the cost of a remainder shorter than m. Dividing that bound by n shows that the upper limit of aₙ/n is at most aₘ/m for every m (our own). The infimum bounds every ratio below, so the limit is the infimum. Without subadditivity, aₙ = n for odd n and 0 otherwise is our own counterexample.

**Wikipedia:** [Fekete's lemma](https://en.wikipedia.org/wiki/Fekete%27s_lemma). It says: “converges to its infimum. Note that this infimum may be −∞.”

**Sources:**

- [M. Fekete, Über die Verteilung der Wurzeln bei gewissen algebraischen Gleichungen mit ganzzahligen Koeffizienten (1923)](https://doi.org/10.1007/BF01504345)

### Topological conjugacy transfers all orbits and chaos verbatim

**Remember:** A homeomorphism h solving h ∘ f = g ∘ h yields gⁿ = h ∘ fⁿ ∘ h⁻¹, copying every cycle and orbit intact.

*True by definition.* Rank \#3626. MSC 39B12 (Iteration theory, iterative and composite equations), 39A33, 26A18. arXiv math.DS. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Two continuous self-maps f: X → X and g: Y → Y are topologically conjugate if there is a homeomorphism h: X → Y satisfying the functional equation h ∘ f = g ∘ h.

**Problem.** If f and g are topologically conjugate via h, then gⁿ = h ∘ fⁿ ∘ h⁻¹ for every n ≥ 1, so h maps fixed points, n-cycles, dense orbits, and chaotic invariant sets of f bijectively onto those of g.

**How the definition helps.** Composing g = h ∘ f ∘ h⁻¹ with itself n times cancels every interior h⁻¹ ∘ h pair, leaving gⁿ = h ∘ fⁿ ∘ h⁻¹. Because h is a homeomorphism, topological properties like density and continuity of orbits transfer automatically (our own).

**Wikipedia:** [Topological conjugacy](https://en.wikipedia.org/wiki/Topological_conjugacy). It says: “suppose that f and g are iterated functions, and there exists a homeomorphism h such that g=h⁻¹∘f∘h, so that f and g are topologically conjugate. Then one must have gⁿ=h⁻¹∘fⁿ∘h”

**Sources:**

- Robert L. Devaney, An Introduction to Chaotic Dynamical Systems, 2nd ed. (1989)

### Complex pairing collapses the sine–cosine addition system to one exponential

**Remember:** Combining sine and cosine solutions into h(x) = g(x) + i f(x) turns their coupled system into h(x+y) = h(x)h(y).

*True by definition.* Rank \#4123. MSC 39B72 (Systems of functional equations and inequalities), 39B22. arXiv math.CA. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given two real functions (g, f) satisfying the coupled trigonometric addition system f(x + y) = f(x)g(y) + g(x)f(y) and g(x + y) = g(x)g(y) − f(x)f(y), their complex combination is the single function h(x) = g(x) + i f(x).

**Problem.** Every continuous nontrivial solution of the coupled sine–cosine addition system is of the form g(x) = e<sup>ax</sup> cos(bx) and f(x) = e<sup>ax</sup> sin(bx) for real constants a, b (or identically zero).

**How the definition helps.** Expanding h(x)h(y) = (g(x)g(y) − f(x)f(y)) + i(f(x)g(y) + g(x)f(y)) collapses both coupled equations simultaneously into the single Cauchy exponential equation h(x + y) = h(x)h(y), whose continuous solutions are e<sup>(a+ib)x</sup> (our own). The hard work goes into solving the continuous complex exponential equation via Cauchy's additive equation for the logarithm (our own).

**Wikipedia:** [Functional equation](https://en.wikipedia.org/wiki/Functional_equation), [Euler's formula](https://en.wikipedia.org/wiki/Euler%27s_formula). It says: “f(x+y)=f(x)g(y)+f(y)g(x) (sine addition formula and hyperbolic sine addition formula), g(x+y)=g(x)g(y)−f(y)f(x) (cosine addition formula)”

**Sources:**

- János Aczél, Lectures on Functional Equations and Their Applications (1966)

### Shifting by f(0) reduces Jensen's equation to Cauchy additivity

**Remember:** For midpoint-affine f((x+y)/2) = (f(x)+f(y))/2, shifting g(x) = f(x) − f(0) immediately makes g additive.

*True by definition.* Rank \#10733. MSC 39B22 (Functional equations for real functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A real function f satisfies Jensen's functional equation if f((x+y)/2) = (f(x) + f(y))/2 for all real x and y. Its centered part is g(x) = f(x) − f(0), which vanishes at zero.

**Problem.** Every continuous real solution of Jensen's functional equation has the affine form f(x) = cx + b.

**How the definition helps.** Centering forces g(0) = 0, so setting y = 0 gives g(x/2) = g(x)/2, and substituting that into Jensen's equation yields g(x+y) = g(x) + g(y) (our own). Continuity then forces g(x) = cx by Cauchy's theorem, giving f(x) = cx + f(0).

**Wikipedia:** [Functional equation](https://en.wikipedia.org/wiki/Functional_equation). It says: “f((x+y)/2)=(f(x)+f(y))/2 (Jensen's functional equation)”

**Sources:**

- János Aczél, Lectures on Functional Equations and Their Applications (1966)

### Generating series make constant-coefficient recurrences rational

**Remember:** The ordinary generating series ∑ aₙzⁿ turns k-step shifts into zᵏ, making linear recurrences rational.

*True by definition.* Rank \#1287. MSC 39A06 (Linear difference equations). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The ordinary generating function of a sequence over a field is the formal power series ∑ aₙzⁿ, with no convergence needed. Delaying the sequence by k places multiplies the series by zᵏ (our own).

**Problem.** A sequence satisfies a constant-coefficient linear homogeneous recurrence from some index onward exactly when its ordinary generating function is rational.

**How the definition helps.** Multiplying the series by the recurrence polynomial cancels every high coefficient and leaves a polynomial, so the series is rational (our own). Conversely, write it as P/Q with Q(0) = 1. Comparing coefficients in Q times the series gives a recurrence above the degree of P.

**nLab:** [generating function](https://ncatlab.org/nlab/show/generating+function). It says: “A generating function is an element of R⟦z⟧, the rig of formal power series over the rig R”

**Sources:** none listed.

### The discrete Fourier transform diagonalizes circular difference operators

**Remember:** Expanding an N-periodic sequence in roots of unity ω<sub>N</sub><sup>kn</sup> diagonalizes every circular shift and convolution.

*True by definition.* Rank \#1872. MSC 39A12 (Discrete version of topics in analysis), 65T50, 42A38. arXiv math.CA, math.NA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The discrete Fourier transform (DFT) maps a length-N periodic sequence x<sub>0</sub>, …, x<sub>N−1</sub> to X<sub>k</sub> = ∑<sub>n=0</sub><sup>N−1</sup> x<sub>n</sub> e<sup>−2πikn/N</sup>, representing x in the orthonormal basis of complex exponentials built from primitive Nth roots of unity.

**Problem.** The unitary DFT diagonalizes every N × N circulant matrix and constant-coefficient periodic difference operator, turning circular shifts into scalar phase multiplications and cyclic convolution into entrywise multiplication.

**How the definition helps.** Because the exponential modes e<sup>2πikn/N</sup> are exact eigenvectors of the circular shift operator, any polynomial in the shift becomes diagonal in the DFT basis, collapsing periodic difference equations to N independent scalar equations (our own). The hard work goes into proving orthogonality of roots of unity and factoring the matrix into O(N log N) butterfly steps (FFT) (our own).

**Wikipedia:** [Discrete Fourier transform](https://en.wikipedia.org/wiki/Discrete_Fourier_transform). It says: “A consequence of the circular convolution theorem is that the DFT matrix F diagonalizes any circulant matrix.”

**Sources:**

- Charles Van Loan, Computational Frameworks for the Fast Fourier Transform (1992)

### Periodic Bernoulli functions give exact Euler–Maclaurin sum remainders

**Remember:** Periodized Bernoulli kernels P<sub>k</sub>(x) = B<sub>k</sub>(x − ⌊x⌋) convert sum-minus-integral gaps into exact remainders.

*True by definition.* Rank \#2160. MSC 39A10 (Additive difference equations), 39A70, 41A60. arXiv math.CA, math.NA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For each integer k ≥ 0, the periodic Bernoulli function is P<sub>k</sub>(x) = B<sub>k</sub>(x − ⌊x⌋), repeating the kth Bernoulli polynomial on every unit interval \[r, r + 1). It obeys P<sub>k</sub>′(x) = k P<sub>k−1</sub>(x) between integers while P<sub>1</sub> jumps by −1 at every integer.

**Problem.** For any p-times continuously differentiable function f on \[m, n\], the difference between ∑<sub>k=m</sub><sup>n</sup> f(k) and ∫<sub>m</sub><sup>n</sup> f(x) dx equals (f(m)+f(n))/2 plus Bernoulli-weighted endpoint derivatives of f and the exact remainder (−1)<sup>p+1</sup>/p! ∫<sub>m</sub><sup>n</sup> P<sub>p</sub>(x) f<sup>(p)</sup>(x) dx.

**How the definition helps.** Integrating P<sub>1</sub>(x) f′(x) by parts on each unit interval \[r, r + 1) makes the unit jump of P<sub>1</sub> pick off the discrete sum while higher integrations by parts peel off endpoint derivatives using P<sub>k</sub>′ = k P<sub>k−1</sub> (our own). The hard work goes into bounding the uniform norm of P<sub>k</sub>(x) via Fourier series and choosing the optimal asymptotic truncation order p.

**Wikipedia:** [Euler–Maclaurin formula](https://en.wikipedia.org/wiki/Euler%E2%80%93Maclaurin_formula). It says: “The remainder term has an exact expression in terms of the periodized Bernoulli functions Pk(x).”

**Sources:**

- Ronald L. Graham, Donald E. Knuth, and Oren Patashnik, Concrete Mathematics (1994)

### Lyapunov exponents turn orbit sensitivity into an additive average

**Remember:** Taking logs turns chain-rule products ∏ \|f′(x<sub>k</sub>)\| into the additive average λ = lim (1/n) ∑ log \|f′(x<sub>k</sub>)\|.

*True by definition.* Rank \#2617. MSC 39A33 (Chaotic behavior of solutions of difference equations), 37D25, 39A30. arXiv math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Lyapunov exponent of a one-dimensional orbit x<sub>n+1</sub> = f(x<sub>n</sub>) is the asymptotic log-average stretching rate λ(x<sub>0</sub>) = lim<sub>n→∞</sub> (1/n) ∑<sub>k=0</sub><sup>n−1</sup> log \|f′(x<sub>k</sub>)\| (and in higher dimensions, the exponential growth rate of ‖Df<sup>n</sup>(x<sub>0</sub>)v‖).

**Problem.** A positive Lyapunov exponent quantifies exponential divergence of nearby trajectories—identifying chaos on compact attractors—while remaining invariant under smooth conjugacies and converging almost everywhere for ergodic measures.

**How the definition helps.** Applying the logarithm converts the multiplicative chain rule \|(f<sup>n</sup>)′(x<sub>0</sub>)\| = ∏ \|f′(x<sub>k</sub>)\| into an ordinary Birkhoff time average along the orbit, making growth rates directly accessible to ergodic theorems (our own). The hard work goes into proving existence of the full Lyapunov spectrum in higher dimensions via Oseledets's multiplicative ergodic theorem (our own).

**Wikipedia:** [Lyapunov exponent](https://en.wikipedia.org/wiki/Lyapunov_exponent). It says: “In mathematics, the Lyapunov exponent or Lyapunov characteristic exponent of a dynamical system is a quantity that characterizes the exponential rate of separation of infinitesimally close trajectories.”

**Sources:**

- Luis Barreira and Yakov Pesin, Lyapunov Exponents and Smooth Ergodic Theory (2002)

### The Z-transform turns discrete convolution and shifts into algebra

**Remember:** The Laurent series X(z) = ∑ x\[n\]z⁻ⁿ turns shifts into z⁻ᵏ and discrete convolution into multiplication.

*True by definition.* Rank \#3084. MSC 39A06 (Linear difference equations), 44A10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Z-transform of a discrete sequence x\[n\] is the Laurent series X(z) = ∑ x\[n\] z⁻ⁿ together with its annular region of convergence in ℂ.

**Problem.** For causal linear constant-coefficient difference equations, the Z-transform converts the recurrence into a rational transfer function H(z) = Y(z)/X(z), and the system is bounded-input bounded-output stable iff all poles of H(z) lie inside \|z\| &lt; 1.

**How the definition helps.** Delaying a sequence by k steps multiplies X(z) by z⁻ᵏ, and Cauchy products of Laurent series compute discrete convolution term by term (our own). Stability becomes analyticity on the unit circle \|z\| = 1, i.e., poles strictly inside the unit disk (our own).

**Wikipedia:** [Z-transform](https://en.wikipedia.org/wiki/Z-transform). It says: “the Z-transform converts a discrete-time signal, which is a sequence of real or complex numbers, into a complex valued frequency-domain (the z-domain or z-plane) representation.”

**Sources:**

- Eliahu I. Jury, Theory and Application of the Z-Transform Method (1964)

### Companion states reduce recurrence stability to spectral radius

**Remember:** Packing d consecutive terms into a companion matrix C reduces decay of all solutions to \|λ\| &lt; 1.

*Makes the theorem clean to state or prove.* Rank \#3192. MSC 39A30 (Stability theory for difference equations), 39A06. arXiv math.DS. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Take d consecutive terms of an order-d homogeneous linear constant-coefficient recurrence as its state, and let the companion matrix C advance the state by one step. Every solution is then read off from the powers of C, and the eigenvalues of C are the characteristic roots.

**Problem.** Every solution of a homogeneous constant-coefficient recurrence tends to zero exactly when every characteristic root has modulus below one.

**How the definition helps.** All solutions tend to zero exactly when all powers of C tend to zero (our own). Jordan form shows this happens exactly when every eigenvalue has modulus below one. An eigenvector for a root of modulus at least one gives a state that does not decay.

**Wikipedia:** [Linear recurrence with constant coefficients](https://en.wikipedia.org/wiki/Linear_recurrence_with_constant_coefficients). It says: “Linear recurrences with constant coefficients can also be solved using matrix methods.”

**Sources:** none listed.

### Weak stationarity turns autoregressive noise into Yule–Walker recurrences

**Remember:** Time-shift-invariant covariances turn AR(p) stochastic recurrences into deterministic Yule–Walker equations.

*True by definition.* Rank \#3909. MSC 39A50 (Stochastic difference equations), 62M10, 60G10. arXiv math.ST, math.PR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An autoregressive process X<sub>t</sub> = ∑<sub>i=1</sub><sup>p</sup> φ<sub>i</sub> X<sub>t−i</sub> + ε<sub>t</sub> driven by white noise is weak-sense stationary when its mean is constant and its autocovariance γ(k) = Cov(X<sub>t</sub>, X<sub>t−k</sub>) depends only on the lag k.

**Problem.** A causal AR(p) process is weak-sense stationary if and only if all roots of Φ(z) = 1 − ∑<sub>i=1</sub><sup>p</sup> φ<sub>i</sub> z<sup>i</sup> lie outside the unit circle (\|z<sub>i</sub>\| &gt; 1), and its autocovariances obey the deterministic linear difference equation γ(k) = ∑<sub>i=1</sub><sup>p</sup> φ<sub>i</sub> γ(k − i) (Yule–Walker equations).

**How the definition helps.** Requiring lag-only covariance invariance and multiplying the stochastic recurrence by past states X<sub>t−k</sub> annihilates the uncorrelated future noise ε<sub>t</sub> in expectation, leaving an ordinary linear recurrence for γ(k) and a Toeplitz linear system for φ<sub>i</sub> (our own). The hard work goes into inverting Φ(B) as an absolutely summable causal filter when all roots satisfy \|z<sub>i</sub>\| &gt; 1 (our own).

**Wikipedia:** [Autoregressive model](https://en.wikipedia.org/wiki/Autoregressive_model). It says: “More generally, for an AR(p) model to be weak-sense stationary, the roots of the polynomial Φ(z):=1−∑i=1pφizi must lie outside the unit circle, i.e., each (complex) root zi must satisfy \|zi\|&gt;1.”

**Sources:**

- Peter J. Brockwell and Richard A. Davis, Time Series: Theory and Methods (1991)

### The Sharkovskii ordering lets period 3 force every integer period

**Remember:** Ordering ℕ as 3 ≻ 5 ≻ 7 ≻ ⋯ ≻ 2·3 ≻ ⋯ ≻ 4 ≻ 2 ≻ 1 captures exactly which periods force all later periods.

*Makes the theorem clean to state or prove.* Rank \#4387. MSC 39A33 (Chaotic behavior of solutions of difference equations), 37E05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Sharkovskii ordering arranges all positive integers with odd numbers ≥ 3 first, then 2 times them, then 4 times them, and finally powers of 2 descending to 1: 3 ≻ 5 ≻ 7 ≻ ⋯ ≻ 2·3 ≻ 2·5 ≻ ⋯ ≻ 4 ≻ 2 ≻ 1.

**Problem.** If a continuous real map f: ℝ → ℝ has a periodic point of period m and m ≻ n in the Sharkovskii ordering, then f also has a periodic point of period n; in particular, period 3 implies every period.

**How the definition helps.** The ordering encodes the directed Markov graph of intervals between consecutive points of an m-cycle under f (our own). Any cycle in that transition graph yields a nested interval fixed point of fⁿ by the intermediate value theorem, and the Sharkovskii order classifies exactly which graph loops must exist (our own).

**Wikipedia:** [Sharkovskii's theorem](https://en.wikipedia.org/wiki/Sharkovskii%27s_theorem). It says: “if a discrete dynamical system on the real line has a periodic point of period 3, then it must have periodic points of every other period.”

**Sources:**

- A. N. Sharkovskii, Co-existence of cycles of a continuous mapping of the line into itself (1964)

### Bernoulli polynomials give closed antidifferences for power sums

**Remember:** Defined by Bₙ′ = nBₙ₋₁ and ∫₀¹ Bₙ = 0, Bernoulli polynomials satisfy ΔBₙ(x) = nxⁿ⁻¹, collapsing power sums.

*True by definition.* Rank \#5142. MSC 39A70 (Difference operators), 11B68. arXiv math.NT, math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Bernoulli polynomials Bₙ(x) are the unique Appell sequence with B₀(x) = 1, Bₙ′(x) = n Bₙ₋₁(x), and ∫₀¹ Bₙ(t) dt = 0 for n ≥ 1.

**Problem.** For every integer m ≥ 0 and n ≥ 1, ΔB<sub>m+1</sub>(x) = (m+1)xᵐ, so the power sum ∑<sub>k=0</sub><sup>n−1</sup> kᵐ equals (B<sub>m+1</sub>(n) − B<sub>m+1</sub>(0))/(m+1) (Faulhaber's formula).

**How the definition helps.** Differentiating ΔBₙ(x) gives n ΔBₙ₋₁(x), and ∫₀¹ Bₙ′(t) dt = Bₙ(1) − Bₙ(0) = 0 for n ≥ 2, so induction immediately proves ΔBₙ(x) = n xⁿ⁻¹ (our own). Telescoping ΔB<sub>m+1</sub>(k)/(m+1) from 0 to n−1 yields the power-sum formula in one step (our own).

**Wikipedia:** [Bernoulli polynomials](https://en.wikipedia.org/wiki/Bernoulli_polynomials). It says: “They are an Appell sequence (i.e. a Sheffer sequence for the ordinary derivative operator).”

**Sources:**

- Tom M. Apostol, Introduction to Analytic Number Theory (1976)

### Coprime shift-polynomial factors split recurrence solutions

**Remember:** Writing recurrences as P(S)y = 0 turns coprime factors QR into Bézout splitting UQ+VR = 1.

*True by definition.* Rank \#5652. MSC 39A06 (Linear difference equations). arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Write a constant-coefficient recurrence for sequences over a field as P(S)y = 0, where S is the forward shift (Sy)(n) = y(n+1). Polynomials in S multiply like ordinary polynomials, so every polynomial identity becomes an operator identity.

**Problem.** Suppose P = QR, where the polynomials Q and R share no nonconstant factor. Every solution of P(S)y = 0 splits uniquely into solutions killed by Q(S) and R(S), respectively.

**How the definition helps.** Since Q and R share no factor, the Euclidean algorithm gives UQ + VR = 1, so U(S)Q(S) + V(S)R(S) is the identity (our own). It splits y into V(S)R(S)y, killed by Q(S), and U(S)Q(S)y, killed by R(S). The same identity sends any common solution to zero, which gives uniqueness.

**Wikipedia:** [Linear recurrence with constant coefficients](https://en.wikipedia.org/wiki/Linear_recurrence_with_constant_coefficients). It says: “the coefficients determine the characteristic polynomial”

**Sources:** none listed.

### Leslie matrices reduce age-structured demography to dominant eigenvectors

**Remember:** Packing fertilities in row 1 and survivals on the subdiagonal turns age-class recurrences into Perron–Frobenius.

*True by definition.* Rank \#5769. MSC 39A60 (Applications of difference equations), 92D25, 15B48. arXiv q-bio.PE, math.DS. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Leslie matrix L is a nonnegative square matrix placing age-specific fertilities F<sub>j</sub> ≥ 0 along the top row and age-transition survival probabilities s<sub>j</sub> ∈ (0, 1\] on the subdiagonal, advancing the age-class vector by N<sub>t+1</sub> = L N<sub>t</sub>.

**Problem.** When a Leslie matrix is primitive, every nonzero initial population converges in proportion to a unique positive stable age distribution—the Perron–Frobenius eigenvector—growing asymptotically at the unique dominant positive eigenvalue λ<sub>1</sub>.

**How the definition helps.** Structuring coupled demographic recurrences as multiplication by a nonnegative subdiagonal-plus-top-row matrix directly invokes Perron–Frobenius positivity, giving exact asymptotic growth rate and stable age ratios from one eigenvalue equation (our own). The hard work goes into checking primitivity (greatest common divisor 1 of fertile ages) and analyzing density-dependent nonlinear perturbations (our own).

**Wikipedia:** [Leslie matrix](https://en.wikipedia.org/wiki/Leslie_matrix). It says: “The Leslie matrix is a discrete, age-structured model of population growth named after Patrick H. Leslie and used in population ecology.”

**Sources:**

- Hal Caswell, Matrix Population Models: Construction, Analysis, and Interpretation (2001)

### Discrete harmonic averaging forces the maximum principle and uniqueness

**Remember:** A discrete harmonic function averages its graph neighbors at interior sites, forbidding strict interior extrema.

*True by definition.* Rank \#5868. MSC 39A14 (Partial difference equations), 31C20. arXiv math.CA, math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** On a finite connected graph with boundary B, the discrete Laplacian is (Δu)(v) = ∑<sub>w\~v</sub> (u(w) − u(v)). A function u is discrete harmonic at interior vertices if Δu(v) = 0, meaning u(v) equals the average of its neighbors.

**Problem.** A discrete harmonic function attains its maximum and minimum on the boundary B, so the discrete Dirichlet problem Δu = 0 with prescribed values on B has a unique solution.

**How the definition helps.** An interior maximum must equal every neighbor because it is their average, so connectedness propagates the maximum all the way to the boundary (our own). The difference of two solutions with the same boundary data vanishes on B, hence is identically zero by the maximum and minimum principles (our own).

**Wikipedia:** [Discrete Laplace operator](https://en.wikipedia.org/wiki/Discrete_Laplace_operator). It says: “the discrete Laplace operator is an analog of the continuous Laplace operator, defined so that it has meaning on a graph or a discrete grid.”

**Sources:**

- Peter G. Doyle and J. Laurie Snell, Random Walks and Electric Networks (1984)

### The CFL domain of dependence rules out unstable explicit grid schemes

**Remember:** Requiring the grid's numerical domain of dependence to contain the PDE's causal cone bounds the time step Δt.

*Rules out counterexamples.* Rank \#6265. MSC 39A14 (Partial difference equations), 65M12, 74S20. arXiv math.NA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For an explicit finite-difference scheme approximating a hyperbolic PDE, the numerical domain of dependence of a point (x, t) is the set of initial grid points whose values enter the stencil computation of u(x, t). The CFL condition demands that as Δx, Δt → 0 this set contains the PDE's physical domain of dependence.

**Problem.** No explicit finite-difference scheme for a hyperbolic PDE can converge for all smooth initial data if the CFL condition fails.

**How the definition helps.** If a physical characteristic point lies outside the numerical domain of dependence, perturbing the initial data there changes the true PDE solution at (x, t) while leaving every discrete iterate at (x, t) completely unchanged (our own). Thus containment of the causal cone is an immediate necessary condition.

**Wikipedia:** [Courant–Friedrichs–Lewy condition](https://en.wikipedia.org/wiki/Courant%E2%80%93Friedrichs%E2%80%93Lewy_condition). It says: “the convergence condition by Courant–Friedrichs–Lewy (CFL) is a necessary condition for convergence while solving certain partial differential equations (usually hyperbolic PDEs) numerically.”

**Sources:**

- R. Courant, K. Friedrichs, and H. Lewy, Über die partiellen Differenzengleichungen der mathematischen Physik (1928)

### Step partial sums turn weighted sums into Abel's integral formula

**Remember:** The step partial sum B(t) = ∑<sub>m&lt;k≤t</sub> b(k) turns weighted sums ∑ b(k)v(k) into B(n)v(n) − ∫ B(t)v′(t) dt.

*True by definition.* Rank \#6895. MSC 39A12 (Discrete version of topics in analysis). arXiv math.CA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For values b(m+1), …, b(n), the step partial sum B(t) is the sum of b(k) over m &lt; k ≤ t. It is a step function of real t that jumps by b(k) at each integer k and is constant in between.

**Problem.** For continuously differentiable v on \[m,n\], the sum of b(k)v(k) over m &lt; k ≤ n equals B(n)v(n)−∫ₘⁿ B(t)v′(t) dt.

**How the definition helps.** On \[k, k+1) the step partial sum B equals B(k), so that piece of the integral is B(k)(v(k+1) − v(k)) (our own). Collecting the coefficient of each v(k) leaves the jumps b(k) and the endpoint term B(n)v(n).

**Paper or page:** [On certain harmonic zeta functions](https://arxiv.org/abs/2403.07123v1). It says: “If {b₁,b₂,b₃,…} is a sequence of complex numbers and v(x) is a function with a continuous derivative for x &gt; α”

**Sources:** none listed.

### The Jury table tests unit-disk stability without finding roots

**Remember:** Subtracting a<sub>n</sub>/a<sub>0</sub> times the reversed polynomial strips degree while preserving root counts inside \|z\| &lt; 1.

*True by definition.* Rank \#7009. MSC 39A30 (Stability theory for difference equations), 39A06, 93D20. arXiv math.CA, math.OC. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A characteristic polynomial P(z) = a<sub>0</sub> z<sup>n</sup> + ⋯ + a<sub>n</sub> (a<sub>0</sub> &gt; 0) is Schur-stable if every root satisfies \|z\| &lt; 1; the Jury table repeatedly forms b<sub>k</sub> = a<sub>k</sub> − (a<sub>n</sub>/a<sub>0</sub>) ā<sub>n−k</sub> to eliminate the lowest term and drop the degree by one.

**Problem.** A linear constant-coefficient difference equation is asymptotically stable (all characteristic roots inside the unit disk) if and only if the leading entries of its Jury table satisfy the finite algebraic positivity conditions.

**How the definition helps.** Combining P(z) with its unit-circle reflection z<sup>n</sup> P̄(1/z̄) cancels one end term so Rouché's theorem preserves the number of roots inside \|z\| &lt; 1 at each degree reduction, turning stability into arithmetic on coefficients (our own). The hard work goes into treating singular boundary cases where a leading entry vanishes because of symmetric or unit-circle roots (our own).

**Wikipedia:** [Jury stability criterion](https://en.wikipedia.org/wiki/Jury_stability_criterion). It says: “In signal processing and control theory, the Jury stability criterion is a method of determining the stability of a discrete-time, linear system by analysis of the coefficients of its characteristic polynomial.”

**Sources:**

- Eliahu I. Jury, Theory and Application of the z-Transform Method (1964)

### Transition matrices turn variable forcing into propagated sums

**Remember:** Ordered products T(n,k) = A(n−1)⋯A(k) propagate each input forward without needing A(k)⁻¹.

*True by definition.* Rank \#8804. MSC 39A06 (Linear difference equations). arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For matrices A(n), define the transition matrix T(n,k) as A(n−1)⋯A(k) when n &gt; k, and the identity when n = k. It carries a state at step k to step n when there is no forcing.

**Problem.** The solution of x(n+1) = A(n)x(n)+b(n) equals T(n,0)x(0) plus the sum of T(n,k+1)b(k) over 0 ≤ k &lt; n. No step matrix needs an inverse.

**How the definition helps.** The ordered product records all later steps acting on one input, replacing repeated expansion of the recurrence. In our own proof, multiplying by A(n) advances every older contribution by one step. The new input enters with the identity matrix, which completes the induction.

**Wikipedia:** [Recurrence relation](https://en.wikipedia.org/wiki/Recurrence_relation). It says: “with state vector x and transition matrix A”

**Sources:**

- [Saber Elaydi, An Introduction to Difference Equations, 3rd ed., chapters 1–3](https://link.springer.com/book/10.1007/0-387-27602-5)

### Generalized sign-change zeros recover Sturm oscillation on discrete grids

**Remember:** Counting a sign change y<sub>n</sub> y<sub>n+1</sub> ≤ 0 as a generalized zero makes Sturm separation hold for difference equations.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8900. MSC 39A21 (Oscillation theory for difference equations), 39A06. arXiv math.CA, math.DS. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For a real sequence solving a second-order self-adjoint difference equation Δ(p<sub>n</sub> Δy<sub>n</sub>) + q<sub>n</sub> y<sub>n+1</sub> = 0 with p<sub>n</sub> &gt; 0, a generalized zero (node) occurs at n + 1 whenever y<sub>n+1</sub> = 0 or y<sub>n</sub> y<sub>n+1</sub> &lt; 0, and a nontrivial solution is oscillatory if it has infinitely many generalized zeros.

**Problem.** Between any two consecutive generalized zeros of one nontrivial solution of a second-order self-adjoint difference equation, every linearly independent solution has at least one generalized zero (discrete Sturm separation and comparison).

**How the definition helps.** Because a discrete sequence can jump across zero without ever taking the value 0, counting sign changes y<sub>n</sub> y<sub>n+1</sub> &lt; 0 alongside exact zeros supplies the discrete analogue of the intermediate value property so Casoratian sign arguments force interlacing nodes (our own). The hard work goes into matching the discrete Riccati and Picone identities at half-integer crossings without losing positivity of p<sub>n</sub> (our own).

**Wikipedia:** [Oscillation theory](https://en.wikipedia.org/wiki/Oscillation_theory). It says: “In mathematics, in the field of ordinary differential equations, a nontrivial solution to an ordinary differential equation F(x,y,y′, …, y(n−1))=y(n)x∈\[0,+∞) is called oscillating if it has an infinite number of roots; otherwise it is called non-oscillating.”

**Sources:**

- Walter G. Kelley and Allan C. Peterson, Difference Equations: An Introduction with Applications (2001)
- Ravi P. Agarwal, Difference Equations and Inequalities (2000)

### Time scales and graininess unify differential and difference equations

**Remember:** Defining forward jump σ(t) and graininess μ(t) = σ(t)−t merges f′ (μ=0) and Δf (μ=1) into one derivative.

*Makes the theorem clean to state or prove.* Rank \#9407. MSC 39A12 (Discrete version of topics in analysis), 34N05, 26E70. arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A time scale 𝕋 is any nonempty closed subset of ℝ, with forward jump σ(t) = inf{s ∈ 𝕋 : s &gt; t} and graininess μ(t) = σ(t) − t. The Hilger delta-derivative f<sup>Δ</sup>(t) equals (f(σ(t)) − f(t))/μ(t) at right-scattered points and lim<sub>s→t</sub>(f(t)−f(s))/(t−s) at right-dense points.

**Problem.** The single dynamic product rule (fg)<sup>Δ</sup> = f<sup>Δ</sup> g + f<sup>σ</sup> g<sup>Δ</sup> holds on every time scale, specializing to the Leibniz rule on ℝ and the finite-difference product rule on ℤ.

**How the definition helps.** By encoding whether the next point is at distance zero or positive distance inside σ(t) and μ(t), the single approximation \|f(σ(t)) − f(s) − f<sup>Δ</sup>(t)(σ(t) − s)\| ≤ ε\|σ(t) − s\| handles both limits and jumps without splitting proofs by domain (our own).

**Wikipedia:** [Time-scale calculus](https://en.wikipedia.org/wiki/Time-scale_calculus). It says: “Take 𝕋=ℝ. Then σ(t)=t, μ(t)=0, fΔ=f′; is the derivative used in standard calculus. If 𝕋=ℤ (the integers), σ(t)=t+1, μ(t)=1, fΔ=Δf is the forward difference operator used in difference equations.”

**Sources:**

- Martin Bohner and Allan Peterson, Dynamic Equations on Time Scales (2001)

### Newton forward-difference series give exact discrete Taylor expansions

**Remember:** Expanding f(x) = ∑ (Δᵏf(0)/k!)(x)ₖ in falling powers gives discrete Taylor's theorem, exact for polynomials.

*True by definition.* Rank \#9877. MSC 39A70 (Difference operators), 65D05. arXiv math.CA, math.NA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Newton forward-difference polynomial of a function f at integer nodes 0, 1, …, d is ∑<sub>k=0</sub><sup>d</sup> (Δᵏf(0)/k!) (x)ₖ, where Δᵏ is the kth forward difference and (x)ₖ = x(x−1)⋯(x−k+1).

**Problem.** Every polynomial f of degree at most d equals ∑<sub>k=0</sub><sup>d</sup> (Δᵏf(0)/k!) (x)ₖ identically.

**How the definition helps.** Because Δʲ(x)ₖ vanishes at x = 0 unless j = k (where it equals k!), applying Δʲ at 0 reads off the jth coefficient cleanly (our own). Both sides are degree-d polynomials agreeing on all differences at 0, so they are equal.

**Wikipedia:** [Newton polynomial](https://en.wikipedia.org/wiki/Newton_polynomial). It says: “The Newton polynomial is sometimes called Newton's divided differences interpolation polynomial because the coefficients of the polynomial are calculated using Newton's divided differences method.”

**Sources:**

- Charles Jordan, Calculus of Finite Differences (1939)

### Exponential generating series turn binomial convolution into products

**Remember:** Dividing terms by n! in ∑ aₙzⁿ/n! turns binomial convolution into ordinary series multiplication.

*Makes the theorem clean to state or prove.* Rank \#10345. MSC 39A06 (Linear difference equations). arXiv math.CO. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The exponential generating series of a sequence a is ∑ aₙzⁿ/n!. Dividing by factorials makes binomial convolution, the sum of binom(n,k)aₖbₙ₋ₖ over 0 ≤ k ≤ n, into ordinary multiplication of these series.

**Problem.** Take two complex sequences that satisfy constant-coefficient linear recurrences from some index onward. Their binomial convolution also satisfies such a recurrence from some index onward.

**How the definition helps.** A sequence eventually satisfies a constant-coefficient recurrence exactly when its exponential generating series is a finite sum of polynomials times exponentials (our own). Products of such sums are again such sums. The binomial convolution has the product as its series, so it satisfies such a recurrence.

**Paper or page:** [Binomial convolutions for rational power series](https://arxiv.org/abs/2304.10426v2). It says: “If {aₙ} and {bₙ} have rational generating functions then so does their binomial convolution.”

**Sources:**

- [Ira M. Gessel and Ishan Kar, Binomial convolutions for rational power series](https://arxiv.org/abs/2304.10426v2)

### The q-Pochhammer symbol turns q-difference recurrences into products

**Remember:** Shifted geometric products (a;q)ₙ = ∏(1−aqᵏ) turn q-scaling x ↦ qx into simple rational factor ratios.

*True by definition.* Rank \#10979. MSC 39A13 (Difference equations, scaling (q-differences)), 33D15. arXiv math.CA, math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The q-Pochhammer symbol is the finite product (a;q)ₙ = (1 − a)(1 − aq)⋯(1 − aqⁿ⁻¹) with (a;q)₀ = 1, and (a;q)∞ = ∏<sub>k=0</sub><sup>∞</sup> (1 − aqᵏ) for \|q\| &lt; 1.

**Problem.** For \|z\| &lt; 1 and \|q\| &lt; 1, the ratio f(z) = (az;q)∞/(z;q)∞ satisfies the q-binomial theorem ∑<sub>n=0</sub><sup>∞</sup> ((a;q)ₙ/(q;q)ₙ) zⁿ = (az;q)∞/(z;q)∞.

**How the definition helps.** Scaling z ↦ qz cancels every factor of (az;q)∞/(z;q)∞ except the leading one, giving the first-order q-difference equation (1 − z)f(z) = (1 − az)f(qz) (our own). Matching coefficients of zⁿ immediately yields the recurrence cₙ = cₙ₋₁(1 − aqⁿ⁻¹)/(1 − qⁿ), whose product is (a;q)ₙ/(q;q)ₙ (our own).

**Wikipedia:** [Q-Pochhammer symbol](https://en.wikipedia.org/wiki/Q-Pochhammer_symbol). It says: “the q-Pochhammer symbol, also called the q-shifted factorial, is the product (a;q)ₙ=∏<sub>k=0</sub><sup>n−1</sup>(1−aqᵏ)=(1−a)(1−aq)(1−aq²)⋯(1−aqⁿ⁻¹), with (a;q)₀=1.”

**Sources:**

- George Gasper and Mizan Rahman, Basic Hypergeometric Series, 2nd ed. (2004)

### Green matrices turn discrete boundary problems into fixed points

**Remember:** Inverting the boundary operator L as Green matrix G = L⁻¹ converts Ly = N(y) into y = GN(y).

*Makes the theorem clean to state or prove.* Rank \#11278. MSC 39A27 (Boundary value problems for difference equations). arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For an invertible linear difference operator L with fixed homogeneous boundary conditions, the Green matrix G is L⁻¹. Column k is the solution for a unit forcing at k, and G turns Ly = N(y) into the fixed-point problem y = GN(y) (our own).

**Problem.** Write the finite boundary problem as Ly=N(y), where L is the invertible linear difference operator and N is continuous. A solution exists if applying the Green matrix to N maps a closed ball of possible sequences into itself.

**How the definition helps.** On a finite index set, a closed ball of sequences is compact and convex. GN is continuous and maps the ball into itself, so Brouwer's fixed-point theorem gives a solution (our own).

**Paper or page:** [Green's Functions and Existence of Solutions of Nonlinear Fractional Implicit Difference Equations with Dirichlet Boundary Conditions](https://arxiv.org/abs/2212.08851v1). It says: “has a solution defined on”

**Sources:**

- [Green's Functions and Existence of Solutions of Nonlinear Fractional Implicit Difference Equations with Dirichlet Boundary Conditions](https://arxiv.org/abs/2212.08851v1)

### Angle coordinates turn logistic chaos into exact angle doubling

**Remember:** Substituting x = sin²θ turns 4x(1−x) into sin²(2θ), giving the exact nth iterate sin²(2ⁿθ).

*True by definition.* Rank \#11350. MSC 39A33 (Chaotic behavior of solutions of difference equations). arXiv math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The angle coordinate of a number x in \[0, 1\] is the angle θ in \[0, π/2\] with x = sin²θ.

**Problem.** Let x in \[0, 1\] have angle coordinate θ. After n applications of the logistic map x ↦ 4x(1 − x), the value is sin²(2ⁿθ).

**How the definition helps.** The double-angle formula gives 4 sin²θ (1 − sin²θ) = sin²(2θ), so one step of the logistic map doubles the angle (our own). The identity holds for every real angle, so n steps multiply the angle by 2ⁿ, even after it leaves \[0, π/2\] (our own).

**Wikipedia:** [Logistic map](https://en.wikipedia.org/wiki/Logistic_map). It says: “xₙ = sin²(2ⁿ θ π),”

**Sources:** none listed.

### Invertible steps make one Casoratian test enough

**Remember:** When b(n) ≠ 0, each step scales the Casoratian by −b(n), so one nonzero index proves independence.

*Rules out counterexamples.* Rank \#12078. MSC 39A06 (Linear difference equations). arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Call y(n+2) = a(n)y(n+1) + b(n)y(n) nondegenerate if every b(n) is nonzero, so each step can be reversed. The Casoratian of two solutions is the determinant of their values at n and n+1, and each step multiplies it by −b(n).

**Problem.** Two solutions of a nondegenerate recurrence are linearly independent exactly when their Casoratian is nonzero at some index. In that case it is nonzero at every index.

**How the definition helps.** Each step multiplies the Casoratian by the nonzero number −b(n), so it vanishes at one index exactly when it vanishes at all. Two starting values determine a solution, so independence is the determinant test at any index (our own). For y(n+2) = 0, independent starting columns both become zero after two steps.

**Paper or page:** [On Positivity and Minimality for Second-Order Holonomic Sequences](https://arxiv.org/abs/2007.12282v1). It says: “uₙvₙ₋₁ − uₙ₋₁vₙ = (u₀v₋₁ − u₋₁v₀)∏ₖ₌₁ⁿ (−aₖ)”

**Sources:**

- [Saber Elaydi, An Introduction to Difference Equations, 3rd ed., chapters 1–3](https://link.springer.com/book/10.1007/0-387-27602-5)

### Geometric-grid Jackson sums invert q-differentiation

**Remember:** Summing ∑ (1−q)xqᵏf(xqᵏ) over the grid xqᵏ telescopes under x ↦ qx, inverting the q-derivative.

*True by definition.* Rank \#12764. MSC 39A13 (Difference equations, scaling (q-differences)), 33D05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For 0 &lt; q &lt; 1 and x &gt; 0, the Jackson integral of f from 0 to x is ∑ₖ≥₀ (1 − q)xqᵏ f(xqᵏ), a sum over the grid x, qx, q²x, … with each point weighted by the gap below it. At x = 0 its value is zero.

**Problem.** Let f be continuous on \[0,A\], where A &gt; 0. Its Jackson integral F satisfies (F(x) − F(qx))/((1 − q)x) = f(x) for 0 &lt; x ≤ A.

**How the definition helps.** The grid for qx is the grid for x without its top point, so F(x) − F(qx) is the top term (1 − q)xf(x). Continuity on \[0, A\] bounds f, and the gaps sum to x, so the series converges absolutely (our own).

**Wikipedia:** [Jackson integral](https://en.wikipedia.org/wiki/Jackson_integral). It says: “then the Jackson integral converges to a function F(x) on \[0,A) which is a q-antiderivative of f(x).”

**Sources:** none listed.

### Infinite geometric products give q-exponential eigenfunctions

**Remember:** In E(x) = ∏ 1/(1−(1−q)xqᵏ), scaling x ↦ qx drops the k = 0 factor, so E equals its q-derivative.

*True by definition.* Rank \#12955. MSC 39A13 (Difference equations, scaling (q-differences)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Fix 0 &lt; q &lt; 1. For \|(1 − q)x\| &lt; 1, the q-exponential E(x) is the infinite product of 1/(1 − (1 − q)xqᵏ) over k ≥ 0.

**Problem.** For nonzero x with \|(1 − q)x\| &lt; 1, the q-exponential E equals its own q-derivative, which is (E(x) − E(qx))/((1 − q)x).

**How the definition helps.** Replacing x by qx drops exactly the k = 0 factor of the product, so E(qx) = (1 − (1 − q)x)E(x). Hence E(x) − E(qx) = (1 − q)xE(x), and dividing by (1 − q)x gives the claim.

**Wikipedia:** [Q-exponential](https://en.wikipedia.org/wiki/Q-exponential). It says: “e<sub>q</sub>(x)=\\left(\\prod<sub>k=0</sub><sup>\\infty</sup>(1-q<sup>k</sup>(1-q)x)\\right)<sup>-1</sup>.”

**Sources:** none listed.

### Fixed-point coordinates turn Möbius iterates into geometric powers

**Remember:** Setting w = (z−α)/(z−β) sends fixed points to 0 and ∞, turning fractional linear steps into w ↦ kw.

*True by definition.* Rank \#13071. MSC 39A45 (Difference equations in the complex domain). arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let f(z) = (az + b)/(cz + d) with ad − bc ≠ 0 have two distinct finite fixed points α and β. The fixed-point coordinate of z is w = (z − α)/(z − β), which sends α to 0 and β to ∞.

**Problem.** In the fixed-point coordinate, each step of the recurrence zₙ₊₁ = f(zₙ) multiplies w by one constant k. So n steps multiply w by kⁿ.

**How the definition helps.** In the fixed-point coordinate f fixes 0 and ∞, and a fractional linear map that fixes 0 and ∞ is w ↦ kw for a constant k (our own). Iterating n times multiplies by kⁿ.

**Wikipedia:** [Möbius transformation](https://en.wikipedia.org/wiki/M%C3%B6bius_transformation). It says: “(f(z) − γ₁)/(f(z) − γ₂) = k (z − γ₁)/(z − γ₂).”

**Sources:** none listed.

### A reduced denominator gives the shortest eventual recurrence

**Remember:** Canceling common factors in rational P/Q with Q(0) = 1 leaves deg Q as the minimal recurrence order.

*True by definition.* Rank \#13221. MSC 39A06 (Linear difference equations), 05A15. arXiv math.CO, math.CA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The reduced denominator of a sequence with rational generating function is Q in P/Q after every common factor cancels, normalized by Q(0) = 1.

**Problem.** The eventual recurrence order, the smallest lag of a homogeneous constant-coefficient recurrence that holds from some index on, equals the degree of the reduced denominator. Degree zero means the sequence is eventually zero.

**How the definition helps.** Comparing coefficients shows that a polynomial D with D(0) = 1 gives an eventual recurrence exactly when D times the series is a polynomial (our own). Since P and Q share no factor, this holds exactly when Q divides D. So the shortest recurrence has lag equal to the degree of Q.

**Wikipedia:** [Linear recurrence with constant coefficients](https://en.wikipedia.org/wiki/Linear_recurrence_with_constant_coefficients). It says: “can be expressed as a rational function”

**Sources:** none listed.

### Sequence update contractions yield unique bounded entire solutions

**Remember:** Viewing yₙ = Fₙ(yₙ₋₁) as a map on bounded ℓ∞ sequences turns uniform contractions into unique orbits.

*Makes the theorem clean to state or prove.* Rank \#13307. MSC 39A22 (Growth, boundedness, comparison of solutions to difference equations), 39A05. arXiv math.DS. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a recurrence yₙ = Fₙ(yₙ₋₁) over all integers n, the sequence update sends a bounded sequence y to the sequence with nth entry Fₙ(yₙ₋₁). The bounded solutions on all integer times are exactly the fixed points of this update (our own). The supremum distance between two bounded sequences is the least upper bound of the distances between their entries.

**Problem.** Suppose each Fₙ acts on the same complete normed vector space and reduces distances by a common factor less than one. If the values Fₙ(0) are uniformly bounded, the recurrence has exactly one bounded solution on all integer times.

**How the definition helps.** If every Fₙ contracts by q &lt; 1, the update contracts the supremum distance by q. It keeps sequences bounded, since a bound M becomes qM + B, where B bounds every ‖Fₙ(0)‖ (our own). The contraction mapping theorem on the complete space of bounded sequences gives exactly one fixed point.

**Paper or page:** [Pullback and forward attractors of contractive difference equations](https://arxiv.org/abs/2205.06652v1). It says: “has a unique bounded entire solution”

**Sources:**

- [Pullback and forward attractors of contractive difference equations](https://arxiv.org/abs/2205.06652v1)

### Unique bounded entire solutions inherit forcing periods

**Remember:** Shifting an entire solution by period p stays a bounded solution, so uniqueness forces p-periodicity.

*True by definition.* Rank \#13364. MSC 39A23 (Periodic solutions of difference equations). arXiv math.DS. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An entire solution of a recurrence is a sequence indexed by all integers that satisfies the recurrence at every integer time. The recurrence repeats after p steps if its rule at time n + p is the same as its rule at time n, for every n.

**Problem.** If a recurrence repeats after p time steps and has a unique bounded entire solution, that solution is p-periodic.

**How the definition helps.** The shift by p of an entire solution is again an entire solution, because the recurrence repeats after p steps. The shift of the unique bounded entire solution is also bounded, so uniqueness makes it equal to the original (our own). A forward solution would not work, because shifting it changes its starting time.

**Paper or page:** [Pullback and forward attractors of contractive difference equations](https://arxiv.org/abs/2205.06652v1). It says: “is θ-periodic”

**Sources:**

- [Pullback and forward attractors of contractive difference equations](https://arxiv.org/abs/2205.06652v1)

### One binomial basis handles repeated roots including zero

**Remember:** Taking uⱼ(n) = \[tʲ\](r+t)ⁿ gives (S−rI)uⱼ = uⱼ₋₁ uniformly, capturing repeated roots even at r = 0.

*Makes the theorem clean to state or prove.* Rank \#13412. MSC 39A06 (Linear difference equations). arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For a real or complex number r and each integer j ≥ 0, the sequence uⱼ has nth term the coefficient of tʲ in (r + t)ⁿ. This coefficient is binom(n,j)rⁿ⁻ʲ for r ≠ 0. For r = 0 it is 1 when n = j and 0 otherwise.

**Problem.** Let S shift a sequence forward by one index, and let I be the identity. For each positive integer d, the sequences uⱼ with 0 ≤ j &lt; d form a basis for solutions of (S − rI)ᵈu = 0.

**How the definition helps.** The shift multiplies (r + t)ⁿ by r + t, so S − rI sends uⱼ to uⱼ₋₁ and u₀ to zero, even when r = 0 (our own). Applying S − rI d times therefore kills each uⱼ with j &lt; d (our own). Their first d values form a triangular matrix with unit diagonal, and d initial values determine each solution, so they form a basis. The usual basis nʲrⁿ misses the solutions supported at early indices when r = 0.

**Wikipedia:** [Linear recurrence with constant coefficients](https://en.wikipedia.org/wiki/Linear_recurrence_with_constant_coefficients). It says: “the terms in this formula corresponding to the second and later occurrences of the same root are multiplied by increasing powers of n.”

**Sources:** none listed.

### Nonresonance makes polynomial-exponential forcing solvable

**Remember:** Nonresonance P(μ) ≠ 0 keeps P(S) triangular with nonzero diagonal on μⁿ-times-polynomial forcing.

*Rules out counterexamples.* Rank \#13440. MSC 39A06 (Linear difference equations). arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Write a real constant-coefficient recurrence as P(S)y = f, where S is the forward shift (Sy)ₙ = yₙ₊₁. A nonzero real μ is nonresonant if P(μ) ≠ 0, so μⁿ does not solve the homogeneous equation.

**Problem.** Let the forcing equal μ to the power n times a polynomial in n of degree at most s. If μ is nonresonant, the recurrence has exactly one particular solution of that same form and degree bound.

**How the definition helps.** On the basis μⁿ, nμⁿ, …, nˢμⁿ the shift is triangular with diagonal μ, so P(S) is triangular with diagonal P(μ) (our own). Nonresonance makes that diagonal nonzero, so P(S) is invertible on this space. At resonance, yₙ₊₁ − yₙ = 1 has no constant solution.

**Paper or page:** [Algebraic Modification of the Method of Undetermined Coefficients For Solving Nonhomogeneous Linear Difference Equations](https://arxiv.org/abs/2307.07182v1). It says: “and the system in question has a unique solution.”

**Sources:**

- [Algebraic Modification of the Method of Undetermined Coefficients For Solving Nonhomogeneous Linear Difference Equations](https://arxiv.org/abs/2307.07182v1)

### Sublinear envelopes drive Hahn–Banach separation and sandwich theorems

**Remember:** Sublinearity p(x+y) ≤ p(x)+p(y) and p(tx) = tp(x) forces sup ≤ inf at every one-step extension, giving f ≤ p.

*True by definition.* Rank \#782. MSC 39B82 (Stability, separation, extension, and related topics for functional equations), 39B62, 46A22. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A real-valued functional p on a real vector space is sublinear if it is subadditive, p(x + y) ≤ p(x) + p(y), and positively homogeneous, p(tx) = t p(x) for all t ≥ 0.

**Problem.** Every linear functional dominated by a sublinear p on a subspace extends to a linear functional f ≤ p on the whole space (Hahn–Banach), and equivalently any superlinear q ≤ p can be separated by an additive linear functional q ≤ f ≤ p (sandwich theorem).

**How the definition helps.** Sublinearity yields f(u) + f(v) = f(u + v) ≤ p(u + w) + p(v − w), which rearranges to sup<sub>v</sub> (f(v) − p(v − w)) ≤ inf<sub>u</sub> (p(u + w) − f(u)), so a valid extension value for f(w) always exists in the gap at each step (our own). The hard work goes into transfinite induction via Zorn's lemma to reach the full vector space (our own).

**Wikipedia:** [Sublinear function](https://en.wikipedia.org/wiki/Sublinear_function), [Hahn–Banach theorem](https://en.wikipedia.org/wiki/Hahn%E2%80%93Banach_theorem). It says: “The notion of a sublinear function was introduced by Stefan Banach when he proved the Hahn-Banach theorem.”

**Sources:**

- Marek Kuczma, An Introduction to the Theory of Functional Equations and Inequalities (2009)
- Walter Rudin, Functional Analysis (1991)

### The parallelogram equation characterizes inner-product norms via polarization

**Remember:** Under ‖x+y‖<sup>2</sup> + ‖x−y‖<sup>2</sup> = 2‖x‖<sup>2</sup> + 2‖y‖<sup>2</sup>, polarization (‖x+y‖<sup>2</sup> − ‖x−y‖<sup>2</sup>)/4 recovers an inner product.

*True by definition.* Rank \#981. MSC 39B52 (Functional equations for functions with more general domains and/or ranges), 46C15. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The parallelogram law is the quadratic functional equation ‖x + y‖<sup>2</sup> + ‖x − y‖<sup>2</sup> = 2‖x‖<sup>2</sup> + 2‖y‖<sup>2</sup> on a normed space, and the real polarization identity defines ⟨x, y⟩ = (‖x + y‖<sup>2</sup> − ‖x − y‖<sup>2</sup>)/4 (with an imaginary part added over ℂ).

**Problem.** A norm arises from an inner product if and only if it satisfies the parallelogram law, in which case the inner product is uniquely recovered by the polarization identity (Jordan–von Neumann theorem).

**How the definition helps.** Subtracting ‖x − y‖<sup>2</sup> from ‖x + y‖<sup>2</sup> cancels diagonal squares and isolates the cross term, while the parallelogram equation directly gives additivity ⟨x + z, y⟩ = ⟨x, y⟩ + ⟨z, y⟩ by grouping pairs of sums and differences (our own). The hard work goes into upgrading rational homogeneity to real or complex scalar linearity using norm continuity (our own).

**Wikipedia:** [Polarization identity](https://en.wikipedia.org/wiki/Polarization_identity), [Parallelogram law](https://en.wikipedia.org/wiki/Parallelogram_law). It says: “Given a normed space (H,‖⋅‖), the parallelogram law holds for ‖⋅‖ if and only if there exists an inner product ⟨⋅,⋅⟩ on H such that ‖x‖2=⟨x, x⟩ for all x∈H, in which case this inner product is uniquely determined by the norm via the polarization identity.”

**Sources:**

- Pascual Jordan and John von Neumann, On inner products in linear, metric spaces (1935)

### Difference sets turn positive-measure bounds into automatic continuity

**Remember:** Steinhaus's theorem puts an open ball inside A − A, turning boundedness on positive-measure A into continuity.

*True by definition.* Rank \#3282. MSC 39B05 (General theory of functional equations and inequalities), 28A05, 39B22. arXiv math.CA, math.FA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The difference set of a subset A ⊆ ℝ is A − A = {x − y : x, y ∈ A}; Steinhaus's theorem states that whenever A has positive Lebesgue measure, A − A contains an open neighborhood (−δ, δ) of zero.

**Problem.** Any Cauchy-additive (or Jensen-convex) function bounded on a set of positive Lebesgue measure—in particular any Lebesgue-measurable additive function—is automatically continuous everywhere (Ostrowski–Fréchet regularity).

**How the definition helps.** If \|f\| ≤ M on positive-measure A, additivity gives \|f(x − y)\| = \|f(x) − f(y)\| ≤ 2M for all x − y ∈ A − A, immediately yielding boundedness on an open interval (−δ, δ) around 0 and hence global continuity (our own). The hard work goes into proving Steinhaus's theorem itself via Lebesgue density or continuity of convolution 1<sub>A</sub> \* 1<sub>−A</sub> (our own).

**Wikipedia:** [Steinhaus theorem](https://en.wikipedia.org/wiki/Steinhaus_theorem). It says: “In the mathematical field of real analysis, the Steinhaus theorem states that the difference set of a set of positive measure contains an open neighbourhood of zero.”

**Sources:**

- Marek Kuczma, An Introduction to the Theory of Functional Equations and Inequalities (2009)

### d'Alembert's addition equation characterizes cosine and cosh

**Remember:** The functional equation f(x+y)+f(x−y) = 2f(x)f(y) pins down cos(ax) and cosh(ax) among continuous maps.

*True by definition.* Rank \#9513. MSC 39B22 (Functional equations for real functions), 39B52. arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A real function f satisfies d'Alembert's functional equation (the cosine equation) if f(x+y) + f(x−y) = 2 f(x) f(y) for all real x and y.

**Problem.** Every nonzero continuous real solution of d'Alembert's functional equation is either f(x) = cos(ax) or f(x) = cosh(ax) for some real constant a.

**How the definition helps.** Setting y = 0 forces f(0) = 1 and f(−x) = f(x); integrating over a short interval makes f automatically smooth, and differentiating twice in y at y = 0 turns the functional equation into the elementary ODE f″(x) = f″(0)f(x) (our own). Its even solutions with f(0) = 1 are exactly cos(ax) and cosh(ax).

**Wikipedia:** [Functional equation](https://en.wikipedia.org/wiki/Functional_equation). It says: “g(x+y)+g(x−y)=2\[g(x)g(y)\] (d'Alembert's functional equation)”

**Sources:**

- János Aczél, Lectures on Functional Equations and Their Applications (1966)

### A Hamel basis classifies every discontinuous Cauchy-additive map

**Remember:** Viewing ℝ as a ℚ-vector space makes every additive map an arbitrary assignment on a Hamel basis.

*True by definition.* Rank \#9977. MSC 39B22 (Functional equations for real functions), 39B52. arXiv math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Hamel basis of ℝ is a basis of ℝ viewed as a vector space over the rational field ℚ: every real number is a unique finite ℚ-linear combination of basis elements.

**Problem.** Assuming the axiom of choice, solutions of Cauchy's equation f(x+y) = f(x) + f(y) on ℝ are in bijection with arbitrary functions on a Hamel basis, so infinitely many discontinuous additive functions exist.

**How the definition helps.** Every additive map f: ℝ → ℝ is automatically ℚ-linear, so specifying f freely on a Hamel basis determines a unique additive extension to all of ℝ (our own). Choosing two basis elements with unequal ratios f(b₁)/b₁ ≠ f(b₂)/b₂ produces a wildly discontinuous solution whose graph is dense in ℝ² (our own).

**Wikipedia:** [Cauchy's functional equation](https://en.wikipedia.org/wiki/Cauchy%27s_functional_equation). It says: “if no further conditions are imposed on f, then (assuming the axiom of choice) there are infinitely many other functions that satisfy the equation.”

**Sources:**

- Georg Hamel, Eine Basis aller Zahlen und die unstetigen Lösungen der Funktionalgleichung f(x+y) = f(x) + f(y) (1905)

### Midpoint convexity upgrades to full convexity under mild regularity

**Remember:** Midpoint convexity f((x+y)/2) ≤ (f(x)+f(y))/2 iterates to all dyadic weights, yielding convexity once continuous.

*Rules out counterexamples.* Rank \#11435. MSC 39B62 (Functional inequalities, including subadditivity, convexity, etc.), 26A51. arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A function f on an interval is midpoint-convex (Jensen-convex) if f((x+y)/2) ≤ (f(x) + f(y))/2 for all x and y in the interval.

**Problem.** Every midpoint-convex function that is continuous—or merely bounded above on some open subinterval, or Lebesgue measurable—is convex (Bernstein–Doetsch and Sierpiński theorems).

**How the definition helps.** Iterating the midpoint inequality immediately proves f(tx + (1−t)y) ≤ t f(x) + (1−t) f(y) for every dyadic rational t = k/2ⁿ (our own). Because dyadic rationals are dense in \[0, 1\], continuity passes the inequality to every real weight t (our own); without regularity, discontinuous additive functions are midpoint-convex but not convex.

**Wikipedia:** [Convex function](https://en.wikipedia.org/wiki/Convex_function). It says: “a real-valued Lebesgue measurable function that is midpoint-convex is convex: this is a theorem of Sierpiński. In particular, a continuous function that is midpoint convex will be convex.”

**Sources:**

- Marek Kuczma, An Introduction to the Theory of Functional Equations and Inequalities, 2nd ed. (2009)

### Abel coordinates exist exactly when a map has no cycles

**Remember:** An Abel coordinate h(T(x)) = h(x)+1 counts signed orbit steps, existing iff T has no periodic points.

*Rules out counterexamples.* Rank \#11701. MSC 39B12 (Iteration theory, iterative and composite equations). arXiv math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** An Abel coordinate for a map T is a real function h that rises by exactly one at each step, h(T(x)) = h(x) + 1. It need not be one-to-one.

**Problem.** Assuming the axiom of choice, a self-map of a set admits an Abel coordinate exactly when it has no periodic points.

**How the definition helps.** Along a cycle of length p, h would rise by p and return to its start, which is impossible. Conversely, choose a reference point r in each class of points whose forward orbits meet, and set h(x) = n − m whenever Tᵐx = Tⁿr (our own). Without periodic points this offset is well defined, and one step raises it by one.

**Wikipedia:** [Abel equation](https://en.wikipedia.org/wiki/Abel_equation). It says: “The Abel equation has at least one solution on E if and only if for all x ∈ E and all n ∈ ℕ∗, fⁿ(x) ≠ x,”

**Sources:**

- [R. Tambs Lyche, Sur l’équation fonctionnelle d’Abel (1924)](https://doi.org/10.4064/fm-5-1-331-333)

### Schur-convexity turns symmetric inequalities into majorization checks

**Remember:** Preserving majorization x ≺ y ⇒ f(x) ≤ f(y) reduces symmetric inequalities to checking pairwise averaging.

*True by definition.* Rank \#12127. MSC 39B62 (Functional inequalities, including subadditivity, convexity, etc.), 26D15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A vector x ∈ ℝᵈ is majorized by y (written x ≺ y) if their sorted partial sums satisfy ∑<sub>i=1</sub><sup>k</sup> x<sub>i</sub><sup>↓</sup> ≤ ∑<sub>i=1</sub><sup>k</sup> y<sub>i</sub><sup>↓</sup> with equality at k = d. A function f: ℝᵈ → ℝ is Schur-convex if x ≺ y implies f(x) ≤ f(y).

**Problem.** Every symmetric convex function is Schur-convex, so f(x) ≤ f(y) holds whenever x lies in the convex hull of the coordinate permutations of y (Karamata's and Muirhead's inequalities follow immediately).

**How the definition helps.** By Hardy–Littlewood–Pólya, x ≺ y iff x is a convex combination of permutations of y (our own). Symmetry keeps f constant on permutations and convexity bounds convex combinations, so verifying Schur-convexity yields whole families of inequalities at once (our own).

**Wikipedia:** [Schur-convex function](https://en.wikipedia.org/wiki/Schur-convex_function). It says: “a Schur-convex function, also known as S-convex, isotonic function and order-preserving function is a function f:ℝᵈ→ℝ that for all x,y∈ℝᵈ such that x is majorized by y, one has that f(x)≤f(y).”

**Sources:**

- Albert W. Marshall, Ingram Olkin, and Barry C. Arnold, Inequalities: Theory of Majorization and Its Applications, 2nd ed. (2011)

### Quasi-arithmetic scales turn every well-behaved mean into an average

**Remember:** A quasi-arithmetic mean M<sub>f</sub>(x) = f⁻¹((1/n)∑ f(xᵢ)) reduces every symmetric associative mean to an average.

*True by definition.* Rank \#12188. MSC 39B22 (Functional equations for real functions), 26E60. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a continuous strictly monotone function f on an interval I, the quasi-arithmetic mean of x₁, …, xₙ ∈ I is M<sub>f</sub>(x₁, …, xₙ) = f⁻¹((f(x₁) + ⋯ + f(xₙ))/n).

**Problem.** A family of continuous, symmetric, strictly increasing, reflexive means satisfies replacement associativity iff it equals M<sub>f</sub> for some continuous strictly monotone scale f (Kolmogorov–Nagumo theorem).

**How the definition helps.** Replacing any subset by its mean commutes with arithmetic averaging after applying f, because f(M<sub>f</sub>) is linear (our own). Conversely, the functional equation of replacement constructs f uniquely up to affine rescaling, reducing all such means to the arithmetic mean in f-coordinates (our own).

**Wikipedia:** [Quasi-arithmetic mean](https://en.wikipedia.org/wiki/Quasi-arithmetic_mean). It says: “for any mean satisfying the basic properties of symmetry, idempotence, continuity, and replacement, there is a measurement scale under which that mean becomes an arithmetic mean.”

**Sources:**

- Andrey N. Kolmogorov, Sur la notion de la moyenne (1930)
- Mitio Nagumo, Über eine Klasse der Mittelwerte (1930)

### Aczél's associativity theorem conjugates monotone operations to addition

**Remember:** Continuous strictly increasing associative F(F(x,y),z) = F(x,F(y,z)) on an interval is f⁻¹(f(x)+f(y)).

*True by definition.* Rank \#12584. MSC 39B22 (Functional equations for real functions), 39B52. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A binary operation F: I × I → I on a real interval satisfies the associativity functional equation if F(F(x,y), z) = F(x, F(y,z)) for all x, y, z ∈ I.

**Problem.** A continuous, strictly increasing binary operation F on a real interval is associative iff there exists a continuous strictly monotone function f: I → ℝ such that F(x, y) = f⁻¹(f(x) + f(y)) (Aczél's theorem).

**How the definition helps.** Associativity makes iterated F-powers commute like integer multiples, allowing one to define dyadic rational iterates and extend continuously to an order isomorphism f into (ℝ, +) (our own). In the coordinate f(x), the nonlinear operation F becomes plain addition.

**Wikipedia:** [Associativity equation](https://en.wikipedia.org/wiki/Associativity_equation). It says: “up to a monotone change of variable, every continuous strictly increasing solution of the associativity equation on a real interval is isomorphic to ordinary addition on a (possibly different) real interval.”

**Sources:**

- János Aczél, Sur les opérations définies pour nombres réels (1949)

### P-recursive sequences stay closed under sums, products, and convolutions

**Remember:** Linear recurrences with polynomial coefficients match D-finite series, closing under sums and Hadamard products.

*True by definition.* Rank \#4687. MSC 39A06 (Linear difference equations), 05A15. arXiv math.CO, math.CA. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A sequence (aₙ) is P-recursive (holonomic) if it satisfies a nontrivial linear recurrence p₀(n)aₙ + p₁(n)aₙ₊₁ + ⋯ + pᵣ(n)aₙ₊ᵣ = 0 whose coefficients pⱼ(n) are polynomials in n.

**Problem.** A sequence is P-recursive iff its generating function satisfies a linear ODE with polynomial coefficients (is D-finite), and P-recursive sequences are closed under termwise sums, products, and Cauchy convolutions.

**How the definition helps.** Because differentiation and multiplication by z translate to index shifts and polynomial multiplication in n, the sequence space spanned by shifts of aₙ over ℂ(n) is finite-dimensional (our own). Sums and products of finite-dimensional ℂ(n)-vector spaces stay finite-dimensional, giving linear dependencies—i.e., P-recurrences—automatically (our own).

**Wikipedia:** [P-recursive equation](https://en.wikipedia.org/wiki/P-recursive_equation). It says: “P-recursive equations are linear recurrence equations (or linear recurrence relations or linear difference equations) with polynomial coefficients.”

**Sources:**

- Richard P. Stanley, Differentiably finite power series (1980)

### Jacobi operators make discrete Sturm–Liouville spectra real and orthogonal

**Remember:** Packing a self-adjoint three-term recurrence into a symmetric Jacobi matrix yields real orthogonal modes.

*True by definition.* Rank \#5424. MSC 39A27 (Boundary value problems for difference equations), 39A21, 47B36. arXiv math.SP, math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Jacobi operator (or Jacobi matrix) is a symmetric linear operator on sequences represented by a tridiagonal matrix (Ju)<sub>n</sub> = a<sub>n</sub> u<sub>n+1</sub> + b<sub>n</sub> u<sub>n</sub> + a<sub>n−1</sub> u<sub>n−1</sub> with real diagonal b<sub>n</sub> and positive off-diagonal entries a<sub>n</sub> &gt; 0.

**Problem.** Finite and bounded Jacobi operators have real, simple eigenvalues with mutually orthogonal eigenvectors whose sign changes count the eigenvalue index, and their formal eigenfunctions form orthogonal polynomials with respect to the spectral measure.

**How the definition helps.** Casting the second-order difference boundary problem as a symmetric tridiagonal matrix immediately hands over spectral self-adjointness, orthogonality of eigenvectors, and three-term recurrence identification of orthogonal polynomials (our own). The hard work goes into classifying limit-point versus limit-circle behavior at infinity for unbounded Jacobi operators (our own).

**Wikipedia:** [Jacobi operator](https://en.wikipedia.org/wiki/Jacobi_operator). It says: “A Jacobi operator, also known as Jacobi matrix, is a symmetric linear operator acting on sequences which is given by an infinite tridiagonal matrix. It is commonly used to specify systems of orthonormal polynomials over a finite, positive Borel measure.”

**Sources:**

- Gerald Teschl, Jacobi Operators and Completely Integrable Nonlinear Lattices (2000)

### Discrete Lax pairs generate conserved traces for nonlinear recurrences

**Remember:** Encoding a nonlinear step as similarity Lₙ₊₁ = MₙLₙMₙ⁻¹ makes every trace tr(Lₙᵏ) an automatic invariant.

*True by definition.* Rank \#6561. MSC 39A36 (Integrable difference and lattice equations; integrability tests), 37K10. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A discrete Lax pair for a difference equation is a pair of state-dependent matrices (Lₙ, Mₙ) with Mₙ invertible whose compatibility condition Lₙ₊₁ Mₙ = Mₙ Lₙ is equivalent to the recurrence.

**Problem.** Whenever a nonlinear difference equation admits a discrete Lax pair, all eigenvalues and traces tr(Lₙᵏ) of Lₙ are conserved quantities (integrals of motion) along every orbit.

**How the definition helps.** Rewriting compatibility as similarity Lₙ₊₁ = Mₙ Lₙ Mₙ⁻¹ makes Lₙ₊₁ and Lₙ isospectral at every step (our own). Cyclicity of the trace immediately gives tr(Lₙ₊₁ᵏ) = tr(Mₙ Lₙᵏ Mₙ⁻¹) = tr(Lₙᵏ) without solving the nonlinear recurrence (our own).

**Wikipedia:** [Lax pair](https://en.wikipedia.org/wiki/Lax_pair). It says: “since the characteristic polynomial can be written in terms of these traces, the spectrum is preserved by the flow.”

**Sources:**

- Jarmo Hietarinta, Nalini Joshi, and Frank W. Nijhoff, Discrete Systems and Integrability (2016)

### The tropical semiring linearizes subtraction-free rational recurrences

**Remember:** Replacing (+, ×) with (max, +) turns positive rational recurrences into piecewise-linear ultradiscrete maps.

*Makes the theorem clean to state or prove.* Rank \#6670. MSC 39A20 (Multiplicative and other generalized difference equations), 14T10, 39A36. arXiv math.CO, math.DS. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The tropical semiring equips ℝ ∪ {−∞} (or ℝ ∪ {+∞}) with tropical addition a ⊕ b = max(a, b) (or min) and tropical multiplication a ⊗ b = a + b, arising as the ε → 0<sup>+</sup> logarithmic limit ε log(e<sup>a/ε</sup> + e<sup>b/ε</sup>) → max(a, b).

**Problem.** Under tropicalization (ultradiscretization), subtraction-free rational difference equations—including discrete soliton equations and cluster mutations—become piecewise-linear max-plus recurrences whose periodicity and conserved quantities can be read off combinatorially.

**How the definition helps.** Working in the tropical semiring converts products and quotients into linear sums and differences while turning positive sums into maxima, collapsing nonlinear rational iterations into piecewise-affine dynamics on polyhedral chambers (our own). The hard work goes into showing that integrability invariants and periodicity of the tropical map lift back to the original rational recurrence (our own).

**Wikipedia:** [Tropical semiring](https://en.wikipedia.org/wiki/Tropical_semiring). It says: “In idempotent analysis, the tropical semiring is a semiring of extended real numbers with the operations of minimum (or maximum) and addition replacing the usual ("classical") operations of addition and multiplication, respectively.”

**Sources:**

- Diane Maclagan and Bernd Sturmfels, Introduction to Tropical Geometry (2015)

### Difference rings turn algebraic recurrences into ideal zero sets

**Remember:** Pairing a ring R with an endomorphism σ: R → R turns algebraic recurrences into ideals of R{y}.

*Makes the theorem clean to state or prove.* Rank \#7298. MSC 39A05 (General theory of difference equations), 12H10. arXiv math.CA, math.AC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A difference ring is a commutative ring R equipped with a ring endomorphism σ: R → R, and a difference field when R is a field. Adjoining shifted indeterminates σ<sup>i</sup>(y<sub>j</sub>) forms the difference polynomial ring K{y}, abstracting the shift operator f(x) ↦ f(x + 1).

**Problem.** Every system of algebraic difference equations over a difference field K defines a difference variety as the common zero set of a difference ideal in K{y}, admitting finite basis theorems (Ritt–Raudenbush) and Picard–Vessiot Galois theory.

**How the definition helps.** Encoding the shift as a ring endomorphism σ embeds recurrence relations directly into commutative algebra with operators, so elimination, irreducibility, and field extensions apply uniformly to difference systems (our own). The hard work goes into handling non-Noetherian infinitely generated polynomial rings via perfect difference ideals and characteristic sets (our own).

**Wikipedia:** [Difference algebra](https://en.wikipedia.org/wiki/Difference_algebra). It says: “A difference ring is a commutative ring R together with a ring endomorphism σ:R→R. Often it is assumed that σ is injective. When R is a field one speaks of a difference field.”

**Sources:**

- Richard M. Cohn, Difference Algebra (1965)
- Alexander Levin, Difference Algebra (2008)

### Root-ratio nondegeneracy prevents infinitely many recurrence zeros

**Remember:** Forbidding root-of-unity ratios between characteristic roots kills periodic cancellations in Skolem–Mahler–Lech.

*Rules out counterexamples.* Rank \#7842. MSC 39A06 (Linear difference equations). arXiv math.NT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A linear recurrence sequence over a field of characteristic zero is nondegenerate if its minimal polynomial has nonzero roots and no ratio of two distinct roots is a root of unity. Equivalently, distinct roots stay distinct after raising them to any common positive power.

**Problem.** A nonzero sequence indexed by the nonnegative integers and satisfying such a nondegenerate linear recurrence has only finitely many zeros.

**How the definition helps.** Skolem–Mahler–Lech says that infinitely many zeros would contain a whole arithmetic progression. On a progression of step d the terms have the distinct bases λᵈ, so by linear independence they cannot cancel for a nonzero sequence (our own). Without nondegeneracy, 1 − (−1)ⁿ vanishes at every even index (our own).

**Wikipedia:** [Skolem–Mahler–Lech theorem](https://en.wikipedia.org/wiki/Skolem%E2%80%93Mahler%E2%80%93Lech_theorem). It says: “is equal to the union of finitely many arithmetic progressions and a finite set.”

**Sources:**

- [Christer Lech, A note on recurring series (1953)](https://doi.org/10.1007/bf02590997)

### The Laurent phenomenon forces integrality despite repeated divisions

**Remember:** Staying in ℤ\[x₀±¹, …, xₖ₋₁±¹\] forces every iterate from all 1s to be an integer despite repeated divisions.

*True by definition.* Rank \#8452. MSC 39A36 (Integrable difference and lattice equations; integrability tests), 13F60. arXiv math.CO, math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A rational recurrence (such as Somos-4: aₙ aₙ₋₄ = aₙ₋₁ aₙ₋₃ + aₙ₋₂²) has the Laurent phenomenon if every iterate aₙ, viewed as a rational function of the initial variables a₀, …, aₖ₋₁, is actually an integer Laurent polynomial (denominators are only monomials in the initial variables).

**Problem.** For Somos-4 through Somos-7 starting from all 1s, every term of the sequence is a positive integer even though each step divides by aₙ₋ₖ.

**How the definition helps.** Substituting a₀ = ⋯ = aₖ₋₁ = 1 into an integer Laurent polynomial evaluates every denominator monomial to 1, leaving an integer automatically (our own). Fomin–Zelevinsky's caterpillar lemma proves the Laurent property once coprimality of adjacent cluster variables holds over three steps (our own).

**Wikipedia:** [Somos sequence](https://en.wikipedia.org/wiki/Somos_sequence). It says: “Generally, for k≤7, a Somos-k sequence satisfies the so-called Laurent property. That is, as a function of the initial terms a₀, ..., aₖ₋₁, every term aₙ is a multivariate Laurent polynomial”

**Sources:**

- Sergey Fomin and Andrei Zelevinsky, The Laurent phenomenon (2002)

### Nørlund–Rice integrals turn alternating finite differences into residues

**Remember:** Encoding ∑ (−1)<sup>n−k</sup> binom(n,k) f(k) as −n!/(2πi) ∮ f(z)/(z⋯(z−n)) dz turns differences into residue asymptotics.

*True by definition.* Rank \#8564. MSC 39A45 (Difference equations in the complex domain), 30E20, 39A70. arXiv math.CV, math.CO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a meromorphic function f(z) analytic on Re(z) ≥ a − 1/2, the Nørlund–Rice integral represents the nth alternating binomial difference ∑<sub>k=a</sub><sup>n</sup> (−1)<sup>n−k</sup> binom(n, k) f(k) as the contour integral −(n!/(2πi)) ∮<sub>C</sub> f(z) / (z(z − 1)⋯(z − n)) dz encircling k = a, …, n.

**Problem.** Deforming the contour C across the remaining poles of f(z) yields exact asymptotic expansions of oscillating finite-difference sums that are numerically unstable to sum directly.

**How the definition helps.** Because the simple pole of −n!/(z(z − 1)⋯(z − n)) at z = k has residue (−1)<sup>n−k</sup> binom(n, k), Cauchy's residue theorem reproduces the alternating sum verbatim and frees us to push the contour left past the singularities of f (our own). The hard work goes into verifying polynomial growth bounds on large vertical strips so the shifted contour integral vanishes (our own).

**Wikipedia:** [Nørlund–Rice integral](https://en.wikipedia.org/wiki/N%C3%B8rlund%E2%80%93Rice_integral). It says: “In mathematics, the Nørlund–Rice integral, sometimes called Rice's method, relates the nth forward difference of a function to a contour integral on the complex plane.”

**Sources:**

- Philippe Flajolet and Robert Sedgewick, Mellin transforms and asymptotics: Finite differences and Rice's integrals (1995)
- Niels Erik Nørlund, Vorlesungen über Differenzenrechnung (1924)

### Delta operators turn binomial-type polynomial identities into Taylor series

**Remember:** A shift-equivariant delta operator Q yields a unique basis pₙ with pₙ(x+y) = ∑ binom(n,k)pₖ(x)pₙ₋ₖ(y).

*True by definition.* Rank \#10572. MSC 39A70 (Difference operators), 05A40. arXiv math.CO, math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A delta operator Q on 𝕂\[x\] is a shift-equivariant linear operator (commuting with all translations Eᵃf(x) = f(x+a)) that maps x to a nonzero constant. Its basic sequence pₙ(x) is the unique monic-normalized polynomial family with p₀ = 1, pₙ(0) = 0 (n ≥ 1), and Q pₙ = n pₙ₋₁.

**Problem.** A polynomial sequence is the basic sequence of a delta operator iff it is of binomial type, satisfying pₙ(x+y) = ∑<sub>k=0</sub><sup>n</sup> binom(n,k) pₖ(x) pₙ₋ₖ(y), and every shift-equivariant operator expands as ∑ (aₖ/k!) Qᵏ.

**How the definition helps.** Expanding the translation operator Eʸ in powers of Q via Eʸ = ∑ (pₖ(y)/k!) Qᵏ and applying it to pₙ(x) produces the binomial identity in one line (our own). Shift-equivariance reduces every finite-difference and differential calculus (D, Δ, ∇, Abel) to formal power series in Q (our own).

**Wikipedia:** [Delta operator](https://en.wikipedia.org/wiki/Delta_operator). It says: “a delta operator is a shift-equivariant linear operator Q:𝕂\[x\]⟶𝕂\[x\] on the vector space of polynomials in a variable x over a field 𝕂 that reduces degrees by one.”

**Sources:**

- Gian-Carlo Rota, David Kahaner, and Andrew Odlyzko, On the foundations of combinatorial theory VIII: Finite operator calculus (1973)

### Alpha-cuts turn fuzzy difference equations into coupled interval recurrences

**Remember:** Slicing a fuzzy number into interval α-cuts \[L(α), R(α)\] turns fuzzy recurrences into crisp endpoint systems.

*True by definition.* Rank \#11858. MSC 39A26 (Fuzzy difference equations), 03E72, 39A22. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A fuzzy number is a normal, convex, upper semicontinuous fuzzy subset of ℝ with compact support, represented by its family of closed interval α-cuts \[u\]\_α = {x ∈ ℝ : m(x) ≥ α} = \[L(α), R(α)\] for α ∈ (0, 1\].

**Problem.** By Zadeh's extension principle, any continuous fuzzy difference equation x<sub>n+1</sub> = F(x<sub>n</sub>, …, x<sub>n−k</sub>) is equivalent to a family of coupled crisp difference equations for the lower and upper α-cut endpoints L<sub>n</sub>(α) and R<sub>n</sub>(α), allowing classical existence, boundedness, and stability proofs.

**How the definition helps.** Stratifying each fuzzy state into nested compact intervals \[L<sub>n</sub>(α), R<sub>n</sub>(α)\] replaces fuzzy arithmetic with crisp interval arithmetic on endpoints, so ordinary recurrence theorems apply simultaneously at every level α (our own). The hard work goes into verifying the stacking conditions that ensure the evolved intervals reassemble into a valid fuzzy number at every step (our own).

**Wikipedia:** [Fuzzy number](https://en.wikipedia.org/wiki/Fuzzy_number), [Fuzzy set](https://en.wikipedia.org/wiki/Fuzzy_set). It says: “A fuzzy number is thus a special case of a convex, normalized fuzzy set of the real line. ... A≥α=Aα={x∈U∣m(x)≥α} is called its α-cut (aka α-level set)”

**Sources:**

- E. Y. Deeba and A. De Korvin, Analysis by fuzzy difference equations of a model of CO2 level in the blood (1999)

### Hyperbolicity is exact for shadowing of linear recurrences

**Remember:** Keeping eigenvalues off \|λ\| = 1 splits forward- and backward-shrinking directions to sum away errors.

*Rules out counterexamples.* Rank \#12477. MSC 39A30 (Stability theory for difference equations). arXiv math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A square complex matrix A is hyperbolic if no eigenvalue has modulus one. Then the space splits into directions that shrink under forward iteration and directions that shrink under backward iteration.

**Problem.** The recurrence xₙ₊₁ = Axₙ, n ≥ 0, has forward shadowing exactly when A is hyperbolic. Forward shadowing means: for each ε &gt; 0 some δ &gt; 0 puts every sequence with all ‖yₙ₊₁ − Ayₙ‖ ≤ δ within ε of an exact orbit.

**How the definition helps.** On the forward-shrinking part, sum past errors, and on the backward-shrinking part, sum future errors; each sum is a bounded multiple of δ (our own). For an eigenvalue λ with \|λ\| = 1, errors aligned with the powers of λ accumulate linearly in a left eigenvector coordinate. No exact orbit can follow that drift.

**Paper or page:** [Shadowing and hyperbolicity for linear delay difference equations](https://arxiv.org/abs/2401.10767v2). It says: “has no root on the unit circle \|λ\| = 1”

**Sources:**

- [Shadowing and hyperbolicity for linear delay difference equations](https://arxiv.org/abs/2401.10767v2)

### Reversible weights make lattice difference spectra nonnegative

**Remember:** Detailed balance w(x)r(x,y) = w(y)r(y,x) pairs edge terms into squares, making L self-adjoint and ≥ 0.

*True by definition.* Rank \#12843. MSC 39A14 (Partial difference equations), 33C50. arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a finite lattice, let Lf(x) = ∑ᵧ r(x,y)(f(x) − f(y)) with nonnegative rates r. Positive weights w are reversible if w(x)r(x,y) = w(y)r(y,x), so each edge carries the same weighted rate in both directions.

**Problem.** If the weights w are reversible, L is self-adjoint for the inner product ⟨f,g⟩ = ∑ₓ w(x)f(x)g(x). Every eigenvalue of L is then real and nonnegative.

**How the definition helps.** Pairing the two directions of each edge gives ⟨f, Lg⟩ as the sum of w(x)r(x,y)(f(x) − f(y))(g(x) − g(y)) over unordered edges (our own). This is symmetric in f and g, and for g = f it is a sum of nonnegative squares.

**Paper or page:** [Multivariate Hahn polynomials and difference equations](https://arxiv.org/abs/2305.09170v3). It says: “are real symmetric positive semi-definite matrices and the eigenvalues are real and non-negative.”

**Sources:**

- [Multivariate Hahn polynomials and difference equations](https://arxiv.org/abs/2305.09170v3)

### Laplace representations turn forward differences into scalar factors

**Remember:** Writing f(z) = ∫ e⁻ᶻᵗg(t) dt turns each step-h forward difference into multiplying g(t) by e⁻ʰᵗ − 1.

*True by definition.* Rank \#13482. MSC 39A70 (Difference operators), 44A10. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A function f has a Laplace representation if f(z) is the integral of exp(−zt)g(t) over t ≥ 0, for some function g. The forward difference of f with step h is f(z + h) − f(z).

**Problem.** Suppose f has a Laplace representation whose integral converges absolutely at z, and let h &gt; 0. Then n forward differences with step h multiply the integrand by (exp(−ht) − 1)ⁿ, for every positive integer n.

**How the definition helps.** Shifting z by h multiplies the integrand by exp(−ht), so one forward difference multiplies it by exp(−ht) − 1. Each further difference contributes one more factor exp(−ht) − 1 (our own). Since h &gt; 0 and t ≥ 0, every shifted integral still converges absolutely.

**Paper or page:** [On the convergence of Newton series and the asymptotics of finite differences](https://arxiv.org/abs/2404.04288v3). It says: “Suppose f has an inverse Laplace transform.”

**Sources:**

- [On the convergence of Newton series and the asymptotics of finite differences](https://arxiv.org/abs/2404.04288v3)

### Bounded-residual admissibility yields Hyers–Ulam recurrence stability

**Remember:** Admissibility solves residual w with ‖z‖∞ ≤ L‖w‖∞, so subtracting z yields an exact orbit within L‖w‖∞.

*True by definition.* Rank \#13511. MSC 39A30 (Stability theory for difference equations), 39A06. arXiv math.DS. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For the linear recurrence xₙ₊₁ = Aₙxₙ on integer times, the residual of a sequence x is wₙ = xₙ₊₁ − Aₙxₙ. The recurrence is admissible for bounded errors if one constant L works for every bounded w: some z has residual w and supₙ\|zₙ\| ≤ L supₙ\|wₙ\|.

**Problem.** A linear recurrence on integer times that is admissible for bounded errors is Hyers–Ulam stable. This means that a sequence with small uniform residual stays uniformly close to some exact solution.

**How the definition helps.** Take z with the same residual as x. Then x − z has residual zero, so it is an exact solution, and it lies within L times the residual size of x (our own).

**Paper or page:** [Hyers-Ulam stability for finite-dimensional nonautonomous dynamics](https://arxiv.org/abs/2401.04516v1). It says: “supₙ∈ℤ \|zₙ\| ≤ L supₙ∈ℤ \|wₙ\|.”

**Sources:**

- [Hyers-Ulam stability for finite-dimensional nonautonomous dynamics](https://arxiv.org/abs/2401.04516v1)

### Dyadic averaging proves Hyers–Ulam stability of Cauchy's equation

**Remember:** If ‖f(x+y)−f(x)−f(y)‖ ≤ ε into a Banach space, the dyadic limit A(x) = lim 2⁻ⁿf(2ⁿx) is additive within ε.

*True by definition.* Rank \#2866. MSC 39B82 (Stability, separation, extension, and related topics for functional equations), 39B52. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An ε-approximate additive map between normed spaces satisfies ‖f(x+y) − f(x) − f(y)‖ ≤ ε for all x, y. Hyers's direct method defines its dyadic average as A(x) = lim<sub>n→∞</sub> 2⁻ⁿ f(2ⁿ x).

**Problem.** If Y is a Banach space and ‖f(x+y) − f(x) − f(y)‖ ≤ ε everywhere, there is a unique additive map A: X → Y satisfying ‖f(x) − A(x)‖ ≤ ε for all x (Hyers's theorem).

**How the definition helps.** Setting y = x gives ‖2⁻¹f(2x) − f(x)‖ ≤ ε/2, so telescoping 2⁻ⁿf(2ⁿx) produces a geometric Cauchy sequence bounded by ε that converges in the complete space Y (our own). Scaling the defect by 2⁻ⁿ sends it to zero as n → ∞, forcing A to be exact additive (our own).

**Wikipedia:** [Hyers–Ulam–Rassias stability](https://en.wikipedia.org/wiki/Hyers%E2%80%93Ulam%E2%80%93Rassias_stability). It says: “Donald H. Hyers gave a partial affirmative answer to the question of Ulam in the context of Banach spaces in the case of additive mappings”

**Sources:**

- Donald H. Hyers, On the stability of the linear functional equation (1941)

### The Lovász extension turns submodular inequalities into convexity

**Remember:** Averaging f over threshold sets {i : x<sub>i</sub> ≥ λ} yields a Lovász extension that is convex iff f is submodular.

*True by definition.* Rank \#3583. MSC 39B62 (Functional inequalities, including subadditivity, convexity, etc.), 90C27, 05B35. arXiv math.CO, math.OC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A set function f: 2<sup>Ω</sup> → ℝ is submodular if f(A ∪ B) + f(A ∩ B) ≤ f(A) + f(B) for all subsets A, B ⊆ Ω. Its Lovász extension on \[0, 1\]<sup>n</sup> is f̂(x) = E\_λ\[f({i : x<sub>i</sub> ≥ λ})\] for uniform λ ∈ \[0, 1\], interpolating f piecewise-linearly across simplexes.

**Problem.** The Lovász extension f̂ of a set function f is convex on \[0, 1\]<sup>n</sup> if and only if f is submodular, and its minimum over \[0, 1\]<sup>n</sup> equals the discrete minimum of f over 2<sup>Ω</sup>.

**How the definition helps.** Lifting a discrete lattice inequality to the continuous cube via threshold-set expectation makes submodularity match the greedy supporting hyperplane inequality of the base polyhedron, immediately unlocking convex optimization for discrete minimization (our own). The hard work goes into proving that the greedy algorithm maximizes any linear functional over the submodular polyhedron (our own).

**Wikipedia:** [Submodular set function](https://en.wikipedia.org/wiki/Submodular_set_function). It says: “The Lovász extension is a convex function if and only if f is a submodular function.”

**Sources:**

- László Lovász, Submodular functions and convexity (1983)
- Satoru Fujishige, Submodular Functions and Optimization (2005)

### C₀-semigroups solve Cauchy's exponential equation in operator space

**Remember:** Operators obeying T(s+t) = T(s)T(t) with T(0) = I and strong continuity reduce evolution u′ = Au to one generator.

*True by definition.* Rank \#4794. MSC 39B42 (Matrix and operator functional equations), 47D06. arXiv math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A strongly continuous (C₀) one-parameter semigroup on a Banach space X is a family of bounded operators T(t) (t ≥ 0) solving the operator Cauchy equation T(s+t) = T(s)T(t) with T(0) = I and lim<sub>t→0⁺</sub> T(t)x = x for every x ∈ X.

**Problem.** Every C₀-semigroup is uniquely determined by its infinitesimal generator Ax = lim<sub>t→0⁺</sub> (T(t)x − x)/t, and u(t) = T(t)x₀ solves the abstract Cauchy problem u′(t) = A u(t) for every x₀ in the domain of A.

**How the definition helps.** The functional equation T(t+h) − T(t) = T(t)(T(h) − I) turns the derivative at any time t into T(t) times the derivative at t = 0 (our own). Strong continuity guarantees exponential norm bounds and a dense generator domain, making infinite-dimensional PDE evolution obey scalar exponential algebra (our own).

**Wikipedia:** [C0-semigroup](https://en.wikipedia.org/wiki/C0-semigroup). It says: “a C0-semigroup, also known as a strongly continuous one-parameter semigroup, is a generalization of the exponential function.”

**Sources:**

- Klaus-Jochen Engel and Rainer Nagel, One-Parameter Semigroups for Linear Evolution Equations (2000)

### Even-odd splitting classifies orthogonally additive maps on inner-product spaces

**Remember:** Splitting an orthogonally additive f into odd and even parts isolates an additive part plus c‖x‖<sup>2</sup>.

*True by definition. Confidence: medium.* Rank \#7418. MSC 39B55 (Orthogonal additivity and other conditional functional equations), 39B52, 46C05. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a real inner-product space of dimension at least 2, a map f is orthogonally additive if f(x + y) = f(x) + f(y) holds conditionally whenever ⟨x, y⟩ = 0. Its even and odd parts are f<sub>e</sub>(x) = (f(x) + f(−x))/2 and f<sub>o</sub>(x) = (f(x) − f(−x))/2.

**Problem.** Every orthogonally additive function f on a real inner-product space of dimension ≥ 2 decomposes uniquely as f(x) = a(x) + b(‖x‖<sup>2</sup>), where a is unconditionally additive and b is additive on ℝ (Pinsker–Sundaresan–Rätz theorem).

**How the definition helps.** Orthogonality ⟨x, y⟩ = 0 is preserved under sign flips, so f<sub>o</sub> and f<sub>e</sub> are each orthogonally additive; parity forces f<sub>e</sub> to be constant on spheres and obey the Pythagorean quadratic law f<sub>e</sub>(x + y) = f<sub>e</sub>(x) + f<sub>e</sub>(y) for x ⊥ y, while f<sub>o</sub> becomes additive everywhere (our own). The hard work goes into proving unconditional additivity of f<sub>o</sub> and radial dependence of f<sub>e</sub> via orthogonal decompositions in 2D planes (our own).

**Wikipedia:** [Inner product space](https://en.wikipedia.org/wiki/Inner_product_space). It says: “Inner products allow formal definitions of intuitive geometric notions, such as lengths, angles, and orthogonality (zero inner product) of vectors.”

**Sources:**

- Jürg Rätz, On orthogonally additive mappings (1985)
- János Aczél and Jean Dhombres, Functional Equations in Several Variables (1989)

### Normalized iterates build Koenigs coordinates for Schröder's equation

**Remember:** Rescaling iterates as h(z) = lim fⁿ(z)/λⁿ linearizes attracting holomorphic maps to h(f(z)) = λh(z).

*True by definition.* Rank \#7955. MSC 39B12 (Iteration theory, iterative and composite equations), 39B32. arXiv math.DS, math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let f be holomorphic near zero with f(0) = 0 and f′(0) = λ, where 0 &lt; \|λ\| &lt; 1. The Koenigs function h is the limit of fⁿ(z)/λⁿ, the nth iterate rescaled by its expected shrinking factor.

**Problem.** Near zero, the Koenigs function satisfies h(f(z))=λh(z). It has h′(0)=1, so it gives a locally invertible change of coordinates.

**How the definition helps.** Composing fⁿ/λⁿ with f gives λ times fⁿ⁺¹/λⁿ⁺¹, so the limit satisfies h(f(z)) = λh(z) (our own). Koenigs's theorem gives locally uniform convergence, so derivatives converge too. Each fⁿ/λⁿ has derivative one at zero, so h′(0) = 1 and the inverse function theorem applies.

**Wikipedia:** [Koenigs function](https://en.wikipedia.org/wiki/Koenigs_function). It says: “the uniform limit on compacta of the normalized iterates”

**Sources:**

- [Gabriel Koenigs, Recherches sur les intégrales de certaines équations fonctionnelles (1884)](https://doi.org/10.24033/asens.247)

### Böttcher coordinates turn superattracting iteration into exact powers

**Remember:** A Böttcher map φ(h(z)) = φ(z)ᵈ near a degree-d fixed point reduces n-fold iteration to raising to dⁿ.

*True by definition.* Rank \#9173. MSC 39B12 (Iteration theory, iterative and composite equations), 30D05. arXiv math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let h be analytic near a fixed point a, with h(z) − a starting at order d ≥ 2. A Böttcher coordinate is a locally invertible analytic map φ with φ(a) = 0 that turns h into the power map, φ(h(z)) = φ(z)ᵈ.

**Problem.** In this coordinate, applying h successively n times raises the starting value to the power dⁿ.

**How the definition helps.** Since φ ∘ h is the dth power of φ, n steps of h raise φ to the power dⁿ (our own). Böttcher's theorem supplies the hard part, that such a coordinate exists.

**Wikipedia:** [Böttcher's equation](https://en.wikipedia.org/wiki/B%C3%B6ttcher%27s_equation). It says: “conjugates h(z) in a neighbourhood of the fixed point to the function zⁿ.”

**Sources:**

- [Pierre Fatou, Sur les équations fonctionnelles (1919)](https://doi.org/10.24033/bsmf.998)

### Double periodicity gives elliptic functions an algebraic addition law

**Remember:** Meromorphic functions invariant under a rank-2 lattice satisfy a rational addition formula ℘(u+v) = R(℘(u), ℘(v)).

*True by definition.* Rank \#10677. MSC 39B32 (Functional equations for complex functions), 33E05. arXiv math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An elliptic function is a meromorphic function on ℂ invariant under translation by a rank-2 lattice Λ, such as the Weierstrass ℘-function. A meromorphic function f has an algebraic addition theorem if f(u+v) is an algebraic function of f(u) and f(v).

**Problem.** The Weierstrass ℘-function satisfies an explicit rational addition formula in ℘(u), ℘(v), ℘′(u), ℘′(v); conversely, every meromorphic function with an algebraic addition theorem is a rational function of z, eᵃᶻ, or ℘(z) (Weierstrass's theorem).

**How the definition helps.** A doubly periodic meromorphic function with no poles is constant by Liouville's theorem on a compact period parallelogram (our own). Matching principal parts of ℘(u+v) against the secant line through (℘(u), ℘′(u)) and (℘(v), ℘′(v)) leaves a bounded elliptic difference, hence a constant, yielding the addition law cleanly (our own).

**Wikipedia:** [Weierstrass elliptic function](https://en.wikipedia.org/wiki/Weierstrass_elliptic_function). It says: “A ℘-function together with its derivative can be used to parameterize elliptic curves and they generate the field of elliptic functions with respect to a given period lattice.”

**Sources:**

- Lars V. Ahlfors, Complex Analysis, 3rd ed. (1979)

### Homogenizing a quasimorphism yields a unique conjugacy-invariant map

**Remember:** For \|f(gh)−f(g)−f(h)\| ≤ D on a group G, the homogenization f̄(g) = lim f(gⁿ)/n is conjugacy-invariant within D.

*True by definition.* Rank \#11939. MSC 39B82 (Stability, separation, extension, and related topics for functional equations), 20F65. arXiv math.GR, math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A quasimorphism on a group G is a map f: G → ℝ with bounded defect D = sup \|f(gh) − f(g) − f(h)\| &lt; ∞. It is homogeneous if f(gⁿ) = n f(g) for all g ∈ G and n ∈ ℤ; its homogenization is f̄(g) = lim<sub>n→∞</sub> f(gⁿ)/n.

**Problem.** Every quasimorphism f: G → ℝ lies within distance D of a unique homogeneous quasimorphism f̄, and f̄ is automatically constant on conjugacy classes and additive on commuting elements.

**How the definition helps.** Because f(gⁿ) + D is subadditive in n, Fekete's lemma guarantees the limit f̄(g) = lim f(gⁿ)/n exists and stays within D of f(g) (our own). For conjugates, \|f((hgh⁻¹)ⁿ) − f(gⁿ)\| = \|f(hgⁿh⁻¹) − f(gⁿ)\| is bounded independently of n, so dividing by n forces f̄(hgh⁻¹) = f̄(g) (our own).

**Wikipedia:** [Quasimorphism](https://en.wikipedia.org/wiki/Quasimorphism). It says: “every quasimorphism f:G→ℝ is a bounded distance away from a unique homogeneous quasimorphism f̄:G→ℝ”

**Sources:**

- Danny Calegari, scl (2009)

### Jabotinsky matrices turn function composition into matrix multiplication

**Remember:** Putting Taylor coefficients of f(x)ʲ in row j makes M(f∘g) = M(f)M(g), turning iteration into matrix powers.

*True by definition.* Rank \#13133. MSC 39B12 (Iteration theory, iterative and composite equations), 39B42. arXiv math.CA, math.DS. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a formal power series f(x) = ∑<sub>k≥1</sub> cₖ xᵏ with f(0) = 0, its Jabotinsky (Carleman) matrix M(f) is the infinite upper-triangular matrix whose (j, k) entry is the coefficient of xᵏ in f(x)ʲ.

**Problem.** For all formal power series f, g with zero constant term, M(f ∘ g) = M(f) M(g), so the nth iterate corresponds to M(fⁿ) = M(f)ⁿ and fractional iterates correspond to matrix powers.

**How the definition helps.** Expanding (f(g(x)))ʲ = ∑<sub>m</sub> M(f)<sub>j,m</sub> g(x)ᵐ and collecting the coefficient of xᵏ gives ∑<sub>m</sub> M(f)<sub>j,m</sub> M(g)<sub>m,k</sub>, which is exact matrix multiplication (our own). Upper triangularity makes every row-column sum finite, turning formal iteration and Schröder linearization into linear algebra (our own).

**Wikipedia:** [Jabotinsky matrix](https://en.wikipedia.org/wiki/Jabotinsky_matrix). It says: “the Jabotinsky matrix (sometimes called iteration matrix or power matrix) is an infinite matrix used to convert function composition into matrix multiplication.”

**Sources:**

- Eri Jabotinsky, Representation of functions by matrices: Application to Faber polynomials (1953)

### Diagonalization turns multi-additive maps into exact difference degrees

**Remember:** Taking p forward differences of diagonal f(x) = F(x,…,x) isolates p! F(h₁,…,hₚ) and kills degree p+1.

*True by definition.* Rank \#13268. MSC 39B22 (Functional equations for real functions), 39A70. arXiv math.CA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For p ≥ 1, let F be a symmetric real function on ℝᵖ that is additive in each variable. Its diagonal is the function f(x) = F(x, …, x) of one real variable.

**Problem.** The successive forward differences of the diagonal f with real increments h₁, …, hₚ give p! times F(h₁, …, hₚ). Every further difference gives zero.

**How the definition helps.** By additivity, the forward difference f(x + h) − f(x) keeps only the terms of the expansion of f(x + h) with h in at least one slot. After p differences with increments h₁, …, hₚ, only the terms with each increment in exactly one slot survive (our own). There are p! such placements, and symmetry gives each the value F(h₁, …, hₚ). This is constant in x, so one more difference kills it.

**Paper or page:** [Hyers--Ulam stability of derivations and linear functions](https://arxiv.org/abs/1307.0638v1). It says: “and let f: ℝ → ℝ be the diagonalization of F.”

**Sources:**

- [Hyers--Ulam stability of derivations and linear functions](https://arxiv.org/abs/1307.0638v1)

### Fundamental orbit intervals build continuous iterative roots

**Remember:** Extending a bijection \[a, F(a)\] → \[0, 1\] by h(F(x)) = h(x)+1 turns half-shifts into square roots of F.

*True by definition.* Rank \#13453. MSC 39B12 (Iteration theory, iterative and composite equations). arXiv math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let F be a continuous strictly increasing self-map of \[a, b\] with F(x) &gt; x for a ≤ x &lt; b. An Abel coordinate for F is a function h on \[a, b) with h(F(x)) = h(x) + 1. To build one, pick a continuous increasing bijection h from \[a, F(a)\] onto \[0, 1\], and set h(Fⁿ(x)) = h(x) + n.

**Problem.** For every c strictly between a and F(a), some continuous strictly increasing self-map g of \[a,b\] satisfies g(a)=c and g∘g=F.

**How the definition helps.** In an Abel coordinate, a square root of F is translation by one half, and choosing h(c) = 1/2 makes g(a) = c (our own). The points Fⁿ(a) increase to b, so h is a continuous increasing bijection from \[a, b) onto \[0, ∞). Pulling back translation by 1/2 defines g below b, and g(b) = b keeps g continuous.

**Paper or page:** [A sufficient condition for existence of iterative roots of PM functions without the characteristic endpoints condition](https://arxiv.org/abs/2109.12747v1). It says: “has a continuous and strictly increasing iterative root φ of order 2”

**Sources:**

- [A sufficient condition for existence of iterative roots of PM functions without the characteristic endpoints condition](https://arxiv.org/abs/2109.12747v1)

### 2-divisibility removes parity terms in Kac–Bernstein equations

**Remember:** In a 2-divisible abelian group G = 2G, single-coset rigidity kills parity terms in Kac–Bernstein solutions.

*Rules out counterexamples.* Rank \#12780. MSC 39B52 (Functional equations for functions with more general domains and/or ranges). arXiv math.CA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An abelian group G is 2-divisible if every element is a double: each x in G equals 2y for some y in G. Then the subgroup of doubles 2G is all of G, so it has only one coset.

**Problem.** Suppose positive functions f, g on a 2-divisible abelian group satisfy f(x+y)g(x−y) = f(x)f(y)g(x)g(−y) for all x, y. Then log f and log g are one shared quadratic Q, with Q(x+y)+Q(x−y) = 2Q(x)+2Q(y), plus separate additive parts and constants.

**How the definition helps.** The general solution adds terms that are constant on each coset of the doubles 2G, and a 2-divisible group has only one coset, so these terms are constant. On ℤ, where 2ℤ has two cosets, our own example f = e on odd integers, f = 1 on even integers and g = 1/f satisfies the equation. Yet log f is bounded and not constant, which no quadratic plus additive function on ℤ can be.

**Paper or page:** [Solution of the Kac--Bernstein functional equation on Abelian groups in the class of positive functions](https://arxiv.org/abs/2102.01592v1). It says: “the function r(x) is a constant on each of the cosets of the subgroup X⁽²⁾ in X.”

**Sources:**

- [Solution of the Kac--Bernstein functional equation on Abelian groups in the class of positive functions](https://arxiv.org/abs/2102.01592v1)

### Homogeneous extension turns bounded entropy defects into hyperstability

**Remember:** Homogeneous extension F(u,v) = (u+v)<sup>α</sup> f(v/(u+v)) with α &lt; 0 sends bounded defects to zero at infinity.

*Makes the theorem clean to state or prove.* Rank \#12963. MSC 39B82 (Stability, separation, extension, and related topics for functional equations). arXiv math.CA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Fix α &lt; 0 and a real function f on (0,1). Its homogeneous extension is F(u,v) = (u+v)ᵅ f(v/(u+v)) for u, v &gt; 0. It satisfies F(tu,tv) = tᵅF(u,v), so a quantity bounded on the line u+v = 1 decays like (u+v)ᵅ far out.

**Problem.** For x,y &gt; 0 with x+y &lt; 1, put T(x,y) = f(x) + (1−x)ᵅ f(y/(1−x)). If \|T(x,y)−T(y,x)\| has a uniform finite bound ε, then T(x,y) = T(y,x) everywhere on this domain.

**How the definition helps.** Write Δ(v)F(u,w) = F(u+v,w) − F(u,w), and let E(u,v,w) = Δ(v)F(u,w) − Δ(w)F(u,v) be the symmetry defect (our own). At (u,v,w) = (1−x−y, y, x) the defect E equals T(x,y) − T(y,x), and E has degree α, so \|E(u,v,w)\| ≤ ε(u+v+w)ᵅ everywhere (our own). Commuting differences gives Δ(s)E(u,v,w) = Δ(v)E(u,s,w) − Δ(w)E(u,s,v) (our own). As s → ∞ every term that contains s tends to zero because α &lt; 0, which leaves E = 0 and so T(x,y) = T(y,x) (our own).

**Paper or page:** [Hyperstability of a functional equation](https://arxiv.org/abs/1307.0631v1). It says: “Then, and only then, there exist c,d ∈ ℝ such that f(x) = cxᵅ + d(1−x)ᵅ − d”

**Sources:**

- [Hyperstability of a functional equation](https://arxiv.org/abs/1307.0631v1)
