### Orthogonality makes best L² approximation linear and unique

**Remember:** Requiring the error x − m to be orthogonal to a closed subspace makes best L² approximation linear and unique.

*True by definition.* Rank \#903. MSC 41A45 (Approximation by arbitrary linear expressions), 41A50, 46C05. arXiv math.FA, math.NA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a Hilbert space H, the orthogonal projection of x onto a closed subspace C is the unique vector m ∈ C such that x − m is orthogonal to every vector in C.

**Problem.** Every vector x in a Hilbert space has a unique closest point m in any nonempty closed convex set C; when C is a closed subspace, m is characterized by ⟨x − m, v⟩ = 0 for all v ∈ C and depends linearly on x.

**How the definition helps.** For any rival v ∈ C, writing x − v = (x − m) + (m − v) gives ‖x − v‖² = ‖x − m‖² + ‖m − v‖² by Pythagoras, immediately proving m is the unique minimizer (our own). In an orthonormal basis {eₖ} of C, the orthogonality equations decouple completely into m = ∑⟨x, eₖ⟩eₖ (our own).

**Wikipedia:** [Hilbert projection theorem](https://en.wikipedia.org/wiki/Hilbert_projection_theorem). It says: “The Hilbert projection theorem guarantees that this unique minimum point exists whenever C is a non-empty closed and convex subset of a Hilbert space. If C is a closed subspace, then it is convex. In this case, the projection function P:H→C is an orthogonal projection”

**Sources:**

- P. J. Davis, Interpolation and Approximation (1975)

### Integral Taylor remainder turns truncation error into a derivative average

**Remember:** Writing Rₙ(x) as (1/n!)∫ₐˣ(x − t)ⁿf⁽ⁿ⁺¹⁾(t) dt reduces exact Taylor bounds to one integral estimate.

*True by definition.* Rank \#1243. MSC 41A80 (Remainders in approximation formulas), 41A58. arXiv math.CA. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a function f with absolutely continuous nth derivative between a and x, the integral form of the Taylor remainder expresses f(x) minus its degree-n Taylor polynomial at a as (1/n!)∫ₐˣ(x − t)ⁿf⁽ⁿ⁺¹⁾(t) dt.

**Problem.** Every function with k + 1 continuous derivatives satisfies f(x) = ∑ⱼ₌₀ᵏ f⁽ʲ⁾(a)(x − a)ʲ/j! + (1/k!)∫ₐˣ(x − t)ᵏf⁽ᵏ⁺¹⁾(t) dt, yielding both the Lagrange remainder bound and uniform convergence of analytic Taylor series.

**How the definition helps.** Starting from f(x) − f(a) = ∫ₐˣ f′(t) dt, repeated integration by parts with u = f⁽ʲ⁾(t) and dv = −(x − t)ʲ⁻¹ dt/(j − 1)! peels off one Taylor term at each step (our own). Because (x − t)ᵏ does not change sign between a and x, bounding \|f⁽ᵏ⁺¹⁾\| immediately yields the sharp \|x − a\|ᵏ⁺¹/(k + 1)! estimate (our own).

**Wikipedia:** [Taylor's theorem](https://en.wikipedia.org/wiki/Taylor%27s_theorem). It says: “Due to the absolute continuity of f(k) on the closed interval between a and x, its derivative f(k+1) exists as an L1-function, and we can use the fundamental theorem of calculus and integration by parts.”

**Sources:**

- T. M. Apostol, Calculus, Vol. 1 (1967)

### Lagrange basis functions separate interpolation data

**Remember:** Lagrange basis polynomials equal 1 at one node and 0 at all others, so data values read off directly.

*True by definition.* Rank \#2012. MSC 41A05 (Interpolation in approximation theory), 15A03. arXiv math.CA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For n + 1 distinct nodes, the Lagrange basis polynomial of the node xᵢ is the product of (x − xⱼ)/(xᵢ − xⱼ) over the other nodes xⱼ. It has degree n and equals 1 at xᵢ, and it equals 0 at every other node (our own).

**Problem.** For n + 1 distinct real nodes and arbitrary real values there, exactly one polynomial of degree at most n takes those values.

**How the definition helps.** The sum of aᵢ times the ith basis polynomial takes the value aᵢ at xᵢ, since every other term vanishes there (our own). Two solutions differ by a polynomial of degree at most n with n + 1 roots, which must be zero (our own).

**Paper or page:** [Lagrange Interpolation Formula/Formulation 1](https://proofwiki.org/wiki/Lagrange_Interpolation_Formula/Formulation_1). It says: “Then there exists a unique polynomial P ∈ ℝ\[X\] of degree at most n such that: P(xᵢ) = aᵢ for all i ∈ {0, 1, …, n}”

**Sources:** none listed.

### Big-O order classes absorb constants to simplify error algebra

**Remember:** Writing f = O(g) when \|f\| ≤ C\|g\| eventually lets sums and products of errors combine without tracking constants.

*True by definition.* Rank \#3459. MSC 41A60 (Asymptotic approximations, asymptotic expansions (steepest descent, etc.)), 26A12. arXiv math.CA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A function f is O(g) along a limit when \|f(x)\| ≤ C\|g(x)\| for some constant C &gt; 0 and all x sufficiently close to the limit point. The notation groups all functions bounded by a constant multiple of \|g\| into one order class.

**Problem.** If f₁ = O(g₁) and f₂ = O(g₂), then f₁ + f₂ = O(\|g₁\| + \|g₂\|) and f₁f₂ = O(g₁g₂), and scaling by any fixed constant leaves O(g) unchanged.

**How the definition helps.** Hiding the unspecified constant inside the definition turns repeated triangle and product inequalities into one-line algebra on the comparison functions g₁ and g₂ (our own). The actual analytic work reduces to verifying one constant bound for each elementary building block (our own).

**Wikipedia:** [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation). It says: “In mathematical analysis, including calculus, big O notation bounds the error when truncating a power series and expresses the quality of approximation of a real or complex valued function by a simpler function.”

**Sources:**

- N. G. de Bruijn, Asymptotic Methods in Analysis (1958)

### Subadditive modulus of continuity turns distance bounds into error rates

**Remember:** Defining ω(f, δ) = sup<sub>\|s−t\|≤δ</sub> \|f(s) − f(t)\| makes ω(f, λδ) ≤ (1 + λ)ω(f, δ) turn moment bounds into rates.

*True by definition.* Rank \#4939. MSC 41A25 (Rate of convergence, degree of approximation), 26A15. arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The modulus of continuity of a function f on an interval is ω(f, δ) = sup{\|f(s) − f(t)\| : \|s − t\| ≤ δ}. It measures the worst-case oscillation of f over any step of size at most δ.

**Problem.** On an interval, ω(f, δ) is subadditive, so ω(f, λδ) ≤ (1 + λ)ω(f, δ) for all λ &gt; 0, and any positive unit-mass kernel K with first moment m bounds \|K∗f(x) − f(x)\| ≤ (1 + m/δ)ω(f, δ).

**How the definition helps.** Splitting a segment of length λδ into ⌈λ⌉ steps of length ≤ δ and applying the triangle inequality proves ω(f, λδ) ≤ (1 + λ)ω(f, δ) in two lines (our own). Substituting \|f(t) − f(x)\| ≤ (1 + \|t − x\|/δ)ω(f, δ) inside any positive integral operator converts kernel moments directly into quantitative approximation rates (our own).

**Wikipedia:** [Modulus of continuity](https://en.wikipedia.org/wiki/Modulus_of_continuity). It says: “In the proof that f is Riemann integrable, one usually bounds the distance between the upper and lower Riemann sums with respect to the Riemann partition P in terms of the modulus of continuity of f and the mesh of the partition P”

**Sources:**

- R. A. DeVore and G. G. Lorentz, Constructive Approximation (1993)

### Relative error lets asymptotic equivalents multiply and divide

**Remember:** Writing f ∼ g for f/g → 1 reduces products and quotients of asymptotics directly to limit laws.

*True by definition.* Rank \#5519. MSC 41A60 (Asymptotic approximations, asymptotic expansions (steepest descent, etc.)). arXiv math.CA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two functions are asymptotically equivalent, written f ∼ g, if g is eventually nonzero and the ratio f/g tends to 1. All limits are taken at the same point or at infinity.

**Problem.** If f ∼ g and u ∼ v, then fu ∼ gv and f/u ∼ g/v.

**How the definition helps.** Ratios obey the limit laws: (fu)/(gv) = (f/g)(u/v) and (f/u)/(g/v) = (f/g)/(u/v) both tend to 1, since u and v are eventually nonzero (our own). A definition by absolute difference would fail, because 2/x − 1/x → 0 at infinity while the ratio stays 2.

**Wikipedia:** [Asymptotic analysis](https://en.wikipedia.org/wiki/Asymptotic_analysis). It says: “asymptotically equivalent functions to be freely exchanged in many algebraic expressions”

**Sources:** none listed.

### Auxiliary node-vanishing witness forces the interpolation remainder formula

**Remember:** Subtracting (Rₙ(x)/W(x))W(t) creates n + 2 zeros so Rolle's theorem yields f⁽ⁿ⁺¹⁾(ξ)W(x)/(n+1)! instantly.

*True by definition.* Rank \#5966. MSC 41A80 (Remainders in approximation formulas), 41A05. arXiv math.NA, math.CA. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For interpolation error Rₙ(t) = f(t) − pₙ(t) at nodes x₀, …, xₙ and nodal polynomial W(t) = ∏<sub>i=0</sub><sup>n</sup>(t − xᵢ), fix x ≠ xᵢ and define the auxiliary witness Y(t) = Rₙ(t) − (Rₙ(x)/W(x))W(t).

**Problem.** If f has n + 1 continuous derivatives on an interval containing x₀, …, xₙ and x, then f(x) − pₙ(x) = f⁽ⁿ⁺¹⁾(ξ)∏<sub>i=0</sub><sup>n</sup>(x − xᵢ)/(n + 1)! for some ξ in the interval.

**How the definition helps.** By construction Y vanishes at all n + 1 nodes and also at x, giving n + 2 distinct zeros (our own). Applying Rolle's theorem n + 1 times yields a point ξ where Y⁽ⁿ⁺¹⁾(ξ) = f⁽ⁿ⁺¹⁾(ξ) − (Rₙ(x)/W(x))(n + 1)! = 0, since pₙ⁽ⁿ⁺¹⁾ = 0 and W⁽ⁿ⁺¹⁾ = (n + 1)! (our own).

**Wikipedia:** [Polynomial interpolation](https://en.wikipedia.org/wiki/Polynomial_interpolation). It says: “Now, since xi are roots of Rn(t) and W(t), we have Y(x)=Y(xj)=0, which means Y has at least n + 2 roots. From Rolle's theorem, Y′(t) has at least n + 1 roots, and iteratively Y(n+1)(t) has at least one root ξ in the interval I.”

**Sources:**

- E. Isaacson and H. B. Keller, Analysis of Numerical Methods (1966)

### Newton basis adds interpolation nodes one term at a time

**Remember:** Basis polynomials ∏<sub>j&lt;k</sub>(x − xⱼ) vanish at all earlier nodes, so adding a node appends one single term.

*True by definition.* Rank \#8344. MSC 41A05 (Interpolation in approximation theory), 65D05. arXiv math.NA. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For nodes x₀, …, xₙ, the Newton basis polynomials are nₖ(x) = ∏<sub>j=0</sub><sup>k−1</sup>(x − xⱼ) with n₀(x) = 1. The Newton form writes the interpolant as ∑<sub>k=0</sub><sup>n</sup> f\[x₀, …, xₖ\] nₖ(x), where f\[x₀, …, xₖ\] is the kth divided difference.

**Problem.** Appending a new data point (x<sub>n+1</sub>, y<sub>n+1</sub>) to a degree-n interpolant requires only adding one term c<sub>n+1</sub>∏<sub>j=0</sub><sup>n</sup>(x − xⱼ) without altering any previous coefficient.

**How the definition helps.** Because the new basis polynomial ∏<sub>j=0</sub><sup>n</sup>(x − xⱼ) vanishes at every earlier node x₀, …, xₙ, adding any multiple of it preserves all earlier interpolated values automatically (our own). Matching the new value at x<sub>n+1</sub> determines the single coefficient c<sub>n+1</sub> uniquely, which by induction equals the divided difference f\[x₀, …, x<sub>n+1</sub>\] (our own).

**Wikipedia:** [Newton polynomial](https://en.wikipedia.org/wiki/Newton_polynomial). It says: “As with other difference formulas, the degree of a Newton interpolating polynomial can be increased by adding more terms and points without discarding existing ones.”

**Sources:**

- P. J. Davis, Interpolation and Approximation (1975)

### Bernstein averages do not amplify uniform error

**Remember:** Bernstein weights are binomial probabilities summing to 1, so averaging never expands uniform error.

*True by definition.* Rank \#9773. MSC 41A36 (Approximation by positive operators), 41A10. arXiv math.CA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The nth Bernstein polynomial of f at x in \[0, 1\] is a weighted average of the samples f(k/n), 0 ≤ k ≤ n. The weight on f(k/n) is the probability of exactly k successes in n independent trials with success probability x, so the weights are nonnegative and total one.

**Problem.** Applying Bernstein approximation of the same degree to two continuous functions on \[0, 1\] cannot increase their uniform distance.

**How the definition helps.** The difference of the two Bernstein polynomials is the same weighted average of the sample differences. Its absolute value is at most the largest sample difference, which is at most the uniform distance of the two functions.

**Wikipedia:** [Bernstein polynomial](https://en.wikipedia.org/wiki/Bernstein_polynomial). It says: “The Bernstein basis polynomials of degree n form a partition of unity”

**Sources:** none listed.

### Unit-interval excesses bound the harmonic remainder to γ

**Remember:** Defining γ as ∑(1/k − log((k+1)/k)) makes each positive tail telescope below 1/n immediately.

*True by definition.* Rank \#13472. MSC 41A60 (Asymptotic approximations, asymptotic expansions (steepest descent, etc.)), 40A25. arXiv math.CA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Euler's constant γ is the sum over k ≥ 1 of the excess e(k) = 1/k − log((k + 1)/k). Here e(k) is the area by which the rectangle of height 1/k over \[k, k + 1\] exceeds the area under 1/x.

**Problem.** For the nth harmonic number Hₙ = 1 + ½ + ⋯ + 1/n, the difference Hₙ−log n−γ lies strictly between 0 and 1/n.

**How the definition helps.** Since 1/x decreases, each e(k) lies strictly between 0 and 1/k − 1/(k + 1) (our own). The tail sum of e(k) for k ≥ n equals 1/n − (Hₙ − log n − γ) (our own). Each tail term is positive and the upper bounds telescope to 1/n, so the tail lies strictly between 0 and 1/n.

**Paper or page:** [Harmonic Number is Greater than Logarithm plus Gamma](https://proofwiki.org/wiki/Harmonic_Number_is_Greater_than_Logarithm_plus_Gamma). It says: “Hₙ &gt; ln n + γ”

**Sources:** none listed.

### Cosine coordinates make monic Chebyshev polynomials minimize max norm

**Remember:** Setting Tₙ(cos θ) = cos(nθ) gives n + 1 alternating ±1 peaks, blocking any smaller monic rival.

*True by definition.* Rank \#780. MSC 41A50 (Best approximation, Chebyshev systems), 33C45, 26C05. arXiv math.CA, math.NA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Chebyshev polynomial Tₙ is the polynomial of degree n defined by Tₙ(cos θ) = cos(nθ). For n ≥ 1 its leading coefficient is 2ⁿ⁻¹, so 2¹⁻ⁿTₙ is monic, which means that its leading coefficient is 1.

**Problem.** For n ≥ 1, among monic polynomials of degree n, 2¹⁻ⁿTₙ has the smallest maximum absolute value on \[−1, 1\]. That maximum is 2¹⁻ⁿ.

**How the definition helps.** By the cosine definition, Tₙ stays between −1 and 1 on \[−1, 1\] and takes the values ±1 alternately at the n + 1 points cos(kπ/n) (our own). If a monic rival p had maximum below 2¹⁻ⁿ, then 2¹⁻ⁿTₙ − p would alternate in sign at those points (our own). It would then have n zeros, but its leading terms cancel, so its degree is below n. Hence it would be zero, which contradicts its nonzero values at those points.

**Wikipedia:** [Chebyshev polynomials](https://en.wikipedia.org/wiki/Chebyshev_polynomials). It says: “is the one of which the maximal absolute value on the interval \[−1, 1\] is minimal.”

**Sources:** none listed.

### Binomial expectations prove Weierstrass uniform approximation

**Remember:** Viewing Bernstein polynomials as E\[f(K/n)\] turns Weierstrass approximation into the law of large numbers.

*Makes the theorem clean to state or prove.* Rank \#1085. MSC 41A10 (Approximation by polynomials), 41A36, 26C05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The nth Bernstein polynomial of f at x in \[0, 1\] is the expected value of f(K/n), where K counts successes in n independent trials with success probability x.

**Problem.** The Bernstein polynomials of every continuous real function on \[0, 1\] converge uniformly to that function. By rescaling the interval, this gives the Weierstrass approximation theorem on any closed bounded interval.

**How the definition helps.** The sample point K/n has mean x and variance x(1 − x)/n ≤ 1/(4n), so it concentrates near x as n grows. Split the error at x into samples near x and samples far from x. Uniform continuity makes near samples close to f(x), and Chebyshev's inequality makes far samples improbable uniformly in x, while f is bounded (our own).

**Wikipedia:** [Bernstein polynomial](https://en.wikipedia.org/wiki/Bernstein_polynomial). It says: “Bernstein polynomials look like Binomial expectations.”

**Paper or page:** [Weierstrass Approximation Theorem](https://proofwiki.org/wiki/Weierstrass_Approximation_Theorem). It says: “Then f can be uniformly approximated on 𝕀 by a polynomial function to any given degree of accuracy.”

**Sources:**

- [S. Bernstein, Démonstration du théorème de Weierstrass fondée sur le calcul des probabilités (1912)](https://www.mn.uio.no/math/english/people/aca/michaelf/translations/bernstein_english.pdf)

### Alternating error extremes certify best uniform polynomial fit

**Remember:** Alternating max errors at n + 2 points force any better degree-n rival to have n + 1 impossible zeros.

*True by definition.* Rank \#1471. MSC 41A50 (Best approximation, Chebyshev systems), 65D15. arXiv math.NA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A polynomial p of degree at most n has alternating extremes for a continuous real function f on a compact interval if the error f − p reaches its largest absolute value at n + 2 increasing points, with alternating signs.

**Problem.** A candidate with alternating extremes minimizes the maximum absolute error among all real polynomials of degree at most n.

**How the definition helps.** If some q of degree at most n had smaller maximum error, then q − p = (f − p) − (f − q) would have the sign of f − p at each of the n + 2 points (our own). So q − p would change sign n + 1 times and have n + 1 zeros, which no nonzero polynomial of degree at most n has (our own).

**Wikipedia:** [Equioscillation theorem](https://en.wikipedia.org/wiki/Equioscillation_theorem). It says: “Define an alternating set (given polynomial g and function f) to be a set of ordered points x₀, …, xₙ in \[a,b\]”

**Sources:** none listed.

### Convergence on 1, x, x² forces positive operators to converge everywhere

**Remember:** Positivity lets ε + C(t − x)² turn uniform convergence on {1, x, x²} into convergence on all C\[a, b\].

*True by definition.* Rank \#1812. MSC 41A36 (Approximation by positive operators), 41A10. arXiv math.CA, math.FA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A linear operator L on C\[a, b\] is positive if f ≥ 0 implies Lf ≥ 0. A Korovkin test set is a finite set of functions, classically {1, x, x²}, whose uniform approximation under positive operators forces convergence for every continuous function.

**Problem.** If a sequence of positive linear operators Lₙ on C\[a, b\] satisfies Lₙ(eₖ) → eₖ uniformly for eₖ(t) = tᵏ with k = 0, 1, 2, then Lₙ(f) → f uniformly for every f ∈ C\[a, b\].

**How the definition helps.** By uniform continuity and boundedness of f, \|f(t) − f(x)\| ≤ ε + (2‖f‖<sub>∞</sub>/δ²)(t − x)² for all t, x ∈ \[a, b\] (our own). Applying the positive operator Lₙ in t transfers the inequality to \|Lₙf(x) − f(x)Lₙ(1)(x)\| ≤ ε Lₙ(1)(x) + (2‖f‖<sub>∞</sub>/δ²)Lₙ((t − x)²)(x), which vanishes as Lₙ converges on 1, t, t² (our own).

**Wikipedia:** [Korovkin approximation](https://en.wikipedia.org/wiki/Korovkin_approximation). It says: “Korovkin approximation theory provides a way to establish the convergence of a sequence of positive linear operators on a function space by examining its convergence on a finite subset of functions.”

**Sources:**

- P. P. Korovkin, Linear Operators and Approximation Theory (1960)

### Minimal-support B-splines form a local nonnegative spline basis

**Remember:** Divided differences of truncated powers cancel tails, yielding nonnegative locally supported B-splines.

*True by definition.* Rank \#2662. MSC 41A15 (Spline approximation), 65D07. arXiv math.NA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** On a knot sequence t₀ ≤ t₁ ≤ ⋯, the degree-k B-spline Bᵢ,ₖ(x) is the minimal-support spline vanishing outside \[tᵢ, tᵢ₊ₖ₊₁\], constructed equivalently as a scaled (k + 1)th divided difference of (t − x)\_+ᵏ or by the Cox–de Boor convex-combination recursion.

**Problem.** Every spline of degree k on the given knots is a unique linear combination of B-splines, which are nonnegative, sum to 1, and each depend on only k + 2 consecutive knots.

**How the definition helps.** For x outside \[tᵢ, tᵢ₊ₖ₊₁\], (t − x)\_+ᵏ is either identically 0 or a pure degree-k polynomial in t, so its (k + 1)th divided difference vanishes identically, giving minimal support (our own). The Cox–de Boor recursion expresses each higher-degree B-spline as a convex combination of two lower-degree ones, preserving nonnegativity and partition of unity by induction (our own).

**Wikipedia:** [B-spline](https://en.wikipedia.org/wiki/B-spline). It says: “Any spline function of a specific degree can be uniquely expressed as a linear combination of B-splines of that degree over the same knots, a property that makes them versatile in mathematical modeling.”

**Sources:**

- H. B. Curry and I. J. Schoenberg, On Pólya frequency functions IV (1966)

### Square-root coordinate extracts the Gaussian factor in Laplace's method

**Remember:** Setting u = ±√(2(h(x) − h(x₀))) turns exp(−λh(x)) into an exact Gaussian centered at the minimum.

*True by definition.* Rank \#3072. MSC 41A60 (Asymptotic approximations, asymptotic expansions (steepest descent, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Near a strict minimum x₀ of h with h″(x₀) &gt; 0, use the coordinate u = ±√(2(h(x) − h(x₀))), negative left of x₀ and positive right of it. Then h(x) = h(x₀) + u²/2 exactly, so the exponential in the integrand is a Gaussian in u.

**Problem.** Suppose h has two continuous derivatives on \[a,b\] and its unique minimum is at x₀ inside this interval, with h″(x₀)&gt;0. For continuous g with g(x₀)≠0, ∫ₐᵇ exp(−λh(x))g(x) dx is asymptotic to exp(−λh(x₀))g(x₀)√(2π/(λh″(x₀))) as λ→∞.

**How the definition helps.** Taylor's theorem gives dx/du = 1/√h″(x₀) at u = 0 (our own). Rescaling u by √λ and integrating the Gaussian gives √(2π/λ) times g(x₀)/√h″(x₀). Outside a neighborhood of x₀, h exceeds its minimum by a fixed amount, so that part is exponentially smaller.

**Paper or page:** [Cyclicity in Poletsky-Stessin Weighted Bergman Spaces](https://arxiv.org/abs/2507.03767v1). It says: “Assume that h ∈ C²\[a,b\] and h ≥ 0 has a unique global minimum at x₀ ∈ (a,b)”

**Sources:** none listed.

### Chebyshev nodes prevent Runge divergence

**Remember:** Cosine-spaced Chebyshev nodes shrink the nodal product to 2⁻ⁿ, forcing analytic interpolants to converge.

*Rules out counterexamples.* Rank \#4356. MSC 41A05 (Interpolation in approximation theory). arXiv math.NA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The n + 1 Chebyshev nodes are the cosines of the midpoints of n + 1 equal subintervals of \[0, π\]. Equal angle spacing crowds the nodes near ±1, where equally spaced nodes let interpolation errors grow (our own).

**Problem.** Suppose f extends analytically to a complex neighborhood of \[−1, 1\]. Its degree-n interpolants at Chebyshev nodes converge uniformly with error at most Cρ⁻ⁿ for some C &gt; 0 and ρ &gt; 1.

**How the definition helps.** The node polynomial, the product of x minus each node, equals 2⁻ⁿT<sub>n+1</sub>, so its absolute value is at most 2⁻ⁿ on \[−1, 1\] (our own). The analytic neighborhood contains an ellipse with foci ±1, and the standard Chebyshev estimate on it gives error at most Cρ⁻ⁿ (our own). On equally spaced nodes, Runge's function 1/(1 + 25x²) has divergent interpolants.

**Wikipedia:** [Runge's phenomenon](https://en.wikipedia.org/wiki/Runge%27s_phenomenon). It says: “A standard example of such a set of nodes is Chebyshev nodes, for which the maximum error in approximating the Runge function is guaranteed to diminish with increasing polynomial order.”

**Paper or page:** [On polynomial interpolation in the monomial basis](https://arxiv.org/abs/2212.10519v5). It says: “{\\lVert F-P<sub>N</sub> \\rVert } \_{L<sup>\\infty </sup>(\[a,b\])}\\leq \\frac{4M}{\\rho -1}\\rho <sup>-N</sup>”

**Sources:**

- [On polynomial interpolation in the monomial basis](https://arxiv.org/abs/2212.10519v5)

### Lebesgue's lemma bounds projection error by (1 + ‖P‖) times best error

**Remember:** Because a projection P fixes every v ∈ V, writing f − Pf = (I − P)(f − v) yields ‖f − Pf‖ ≤ (1 + ‖P‖)dist(f, V).

*True by definition.* Rank \#4505. MSC 41A45 (Approximation by arbitrary linear expressions), 41A05. arXiv math.NA, math.FA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A bounded linear projection P onto a subspace V of a normed space X is a bounded linear operator mapping X into V that satisfies Pv = v for every v ∈ V.

**Problem.** For every f ∈ X and any bounded linear projection P onto V, the approximation error obeys ‖f − Pf‖ ≤ (1 + ‖P‖) inf<sub>v ∈ V</sub> ‖f − v‖.

**How the definition helps.** Subtracting and adding any best approximant v ∈ V gives f − Pf = (f − v) − P(f − v), because Pv = v (our own). Applying the triangle inequality and the operator norm bound yields (1 + ‖P‖)‖f − v‖ immediately, reducing near-best approximation to controlling ‖P‖ (our own).

**Wikipedia:** [Lebesgue constant](https://en.wikipedia.org/wiki/Lebesgue_constant). It says: “In other words, the interpolation polynomial is at most a factor Λn(T) + 1 worse than the best possible approximation.”

**Sources:**

- L. N. Trefethen, Approximation Theory and Approximation Practice (2013)

### Sample signs attain the interpolation operator norm

**Remember:** The Lebesgue constant max ∑\|Lⱼ\| equals the interpolation norm because ±1 samples realize the worst signs.

*True by definition.* Rank \#7025. MSC 41A05 (Interpolation in approximation theory). arXiv math.NA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For distinct nodes in a compact real interval, the Lebesgue constant is the largest value over the interval of the sum of the absolute values of the Lagrange basis polynomials. These are the polynomials of degree below the node count that equal one at one node and zero at the others.

**Problem.** The Lebesgue constant equals the largest possible maximum absolute value of the interpolant, over continuous input functions with absolute value at most one.

**How the definition helps.** The interpolant is the sum of the samples times the basis polynomials, so the triangle inequality bounds it by this sum (our own). At a point where the sum is largest, give each sample the sign of its basis polynomial there, join the samples by straight lines, and keep the input constant beyond the outer nodes (our own). This continuous input of maximum one attains the bound (our own).

**Paper or page:** [Order of uniform approximation by polynomial interpolation in the complex plane and beyond](https://arxiv.org/abs/2209.07101v3). It says: “L\_{{\\bf {z}}<sub>n</sub>}= \\max <sub>z\\in X</sub> \\, \\sum <sup>n</sup><sub>j=0</sub> \|\\ell \_ {n,j}(z)\|”

**Sources:**

- [Order of uniform approximation by polynomial interpolation in the complex plane and beyond](https://arxiv.org/abs/2209.07101v3)

### Ordered asymptotic scales make expansion coefficients unique

**Remember:** With φₖ₊₁/φₖ → 0 and o(φ<sub>N</sub>) remainders, the first disagreeing coefficient must vanish immediately.

*True by definition.* Rank \#7176. MSC 41A60 (Asymptotic approximations, asymptotic expansions (steepest descent, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An asymptotic scale is a list of eventually nonzero functions φ₀, φ₁, …, each negligible against the one before: φₖ₊₁/φₖ → 0 along the given limit. Coefficients aₖ give an expansion of f if, for every N ≥ 0, the remainder f − ∑ₖ₌₀ᴺ aₖφₖ is negligible against φ<sub>N</sub>.

**Problem.** For a fixed scale, limit point and region, a function has at most one list of asymptotic coefficients.

**How the definition helps.** Take two expansions that first differ at index N, and subtract their truncations at N (our own). The difference (a<sub>N</sub> − b<sub>N</sub>)φ<sub>N</sub> must be negligible against φ<sub>N</sub>, so a<sub>N</sub> = b<sub>N</sub>, a contradiction.

**nLab:** [asymptotic expansion](https://ncatlab.org/nlab/show/asymptotic+expansion). It says: “This definition makes no statement about the behaviour as n → ∞.”

**Wikipedia:** [Asymptotic expansion](https://en.wikipedia.org/wiki/Asymptotic_expansion). It says: “The asymptotic expansion of a function f(x) is unique for a specific region, scale and limit.”

**Sources:** none listed.

### Strict convexity forbids flat faces and forces unique closest points

**Remember:** If midpoints of distinct unit vectors lie inside the ball, tied closest points have a strictly closer average.

*Rules out counterexamples. Confidence: medium.* Rank \#8660. MSC 41A52 (Uniqueness of best approximation). arXiv math.NA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A norm is strictly convex if the midpoint of two distinct unit vectors has norm less than one, so the unit sphere has no flat piece.

**Problem.** A point has at most one closest point in a convex set under a strictly convex norm.

**How the definition helps.** Suppose two different points of the convex set were both closest, at distance d &gt; 0. Strict convexity, applied to the two error vectors divided by d, makes their midpoint strictly closer (our own). The midpoint lies in the set because the set is convex, which is a contradiction (our own). Under the maximum norm in the plane, every point of \[−1, 1\] × {0} is closest to (0, 1) (our own).

**Wikipedia:** [Strictly convex space](https://en.wikipedia.org/wiki/Strictly_convex_space). It says: “the segment joining x and y meets ∂B only at x and y.”

**Sources:** none listed.

### Isolating endpoint powers yields Watson's asymptotic expansion

**Remember:** Factoring out tᵅ near 0 integrates each Taylor term of g against exp(−xt) into a gamma function.

*Makes the theorem clean to state or prove.* Rank \#8816. MSC 41A60 (Asymptotic approximations, asymptotic expansions (steepest descent, etc.)), 33B15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Laplace integral with endpoint power α &gt; −1 is ∫₀ᵀ exp(−xt)tᵅg(t) dt, where T &gt; 0 and g is continuous on \[0, T\]. The power tᵅ is written apart from the factor g, which has N + 1 continuous derivatives near t = 0.

**Problem.** Fix T &gt; 0 and let g be continuous on \[0,T\], with N+1 continuous derivatives near zero and Taylor coefficients cₖ there. As x→∞, ∫₀ᵀ exp(−xt)tᵅg(t) dt equals ∑ₖ₌₀ᴺ cₖΓ(α+k+1)/xᵅ⁺ᵏ⁺¹ plus O(x⁻ᵅ⁻ᴺ⁻²).

**How the definition helps.** Each Taylor term cₖtᵏ of g gives tᵅ⁺ᵏ, whose integral against exp(−xt) over (0, ∞) is the gamma integral Γ(α + k + 1)/xᵅ⁺ᵏ⁺¹ (our own). The Taylor error times tᵅ is at most a constant times tᵅ⁺ᴺ⁺¹ near zero, which gives O(x⁻ᵅ⁻ᴺ⁻²). Away from zero, and in the gamma-integral tails beyond T, the exponential makes the contribution exponentially small.

**Wikipedia:** [Watson's lemma](https://en.wikipedia.org/wiki/Watson%27s_lemma). It says: “Γ(a+1)/xᵃ⁺¹”

**Sources:** none listed.

### Local o(\|x − c\|ⁿ) fit makes Taylor polynomials compose by truncation

**Remember:** Defining Taylor polynomials as unique o(\|x − c\|ⁿ) fits turns composition into simple truncation.

*True by definition. Confidence: medium.* Rank \#10343. MSC 41A58 (Series expansions (e.g., Taylor, Lidstone series, but not Fourier series)), 26A24. arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** An order n approximation to f at c is a polynomial P of degree at most n with f(x) − P(x) = o(\|x − c\|ⁿ) as x → c.

**Problem.** Let g be smooth near c and f smooth near g(c), with order n Taylor polynomials Q at c and P at g(c). Then the order n Taylor polynomial of f ∘ g at c is P(Q(x)) with powers of (x − c) above n dropped.

**How the definition helps.** By Taylor's theorem with Peano remainder, the order n Taylor polynomial is the only order n approximation. So it suffices to show that the truncated P(Q(x)) approximates f(g(x)) to order n (our own). Since g is locally Lipschitz, f(g(x)) − P(g(x)) is o(\|x − c\|ⁿ), and P has bounded slope near g(c), so P(g(x)) − P(Q(x)) is too. Truncation adds only O(\|x − c\|ⁿ⁺¹).

**nLab:** [Taylor's theorem](https://ncatlab.org/nlab/show/Taylor%27s+theorem). It says: “whose derivatives at c match those of f up to order k.”

**Wikipedia:** [Taylor's theorem](https://en.wikipedia.org/wiki/Taylor%27s_theorem). It says: “The Taylor polynomial is the unique "asymptotic best fit" polynomial”

**Sources:** none listed.

### Padé degree bounds force rational uniqueness

**Remember:** Two type-(m, n) Padé fits differ by a degree-(m + n) numerator with m + n + 1 zeros, so they agree.

*True by definition.* Rank \#10445. MSC 41A21 (Padé approximation). arXiv math.NA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Padé approximant of type (m, n) is a ratio p/q with deg p ≤ m, deg q ≤ n and q nonzero at the expansion point. Its Taylor expansion matches the target's first m + n + 1 coefficients.

**Problem.** If a Padé approximant exists with these degree bounds and matching conditions, it is unique as a rational function.

**How the definition helps.** Two such approximants p/q and p′/q′ differ by (pq′ − p′q)/(qq′), whose numerator has degree at most m + n (our own). That numerator vanishes to order m + n + 1 at the expansion point, because both fractions match the same coefficients. Only the zero polynomial does both, so the fractions agree.

**Wikipedia:** [Padé approximant](https://en.wikipedia.org/wiki/Pad%C3%A9_approximant). It says: “When it exists, the Padé approximant is unique as a formal power series for the given m and n.”

**Sources:** none listed.

### Rescaling the gamma integral turns Stirling's formula into Laplace's method

**Remember:** Substituting t = nx in Γ(n + 1) exposes a single sharp minimum of x − log x at x = 1.

*True by definition.* Rank \#11211. MSC 41A60 (Asymptotic approximations, asymptotic expansions (steepest descent, etc.)), 33B15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The gamma integral is Γ(n + 1) = ∫₀∞ tⁿexp(−t) dt, which equals n! for each integer n ≥ 0. The substitution t = nx gives its Laplace form, nⁿ⁺¹ times ∫₀∞ exp(−n(x − log x)) dx.

**Problem.** As n tends to infinity, n! is asymptotic to √(2πn) times (n/e) raised to n.

**How the definition helps.** The exponent function x − log x has its unique minimum 1 at x = 1, with second derivative 1 (our own). Laplace's method, a Gaussian approximation near that minimum, then gives nⁿ⁺¹e⁻ⁿ√(2π/n) = √(2πn)(n/e)ⁿ (our own). Outside a fixed neighborhood of 1, the positive gap above 1 and integrability of x exp(−x) bound the tails. Integration by parts gives Γ(n + 1) = n! (our own).

**nLab:** [Gamma function](https://ncatlab.org/nlab/show/Gamma+function). It says: “Γ(x) = ∫₀∞ tˣ e⁻ᵗ dt/t”

**Paper or page:** [Stirling's Formula](https://proofwiki.org/wiki/Stirling's_Formula). It says: “The factorial function can be approximated by the formula:”

**Sources:** none listed.

### Truncated powers count spline degrees of freedom by derivative jumps

**Remember:** Adding (x − tᵢ)\_+ᵏ gives an independent kth-derivative jump at knot tᵢ, pinning down the spline space dimension.

*True by definition.* Rank \#12144. MSC 41A15 (Spline approximation), 65D07. arXiv math.NA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The truncated power function of degree k at knot t is (x − t)\_+ᵏ = (x − t)ᵏ for x &gt; t and 0 for x ≤ t. It is C<sup>k−1</sup> everywhere with a single jump of k! in its kth derivative at t.

**Problem.** The space of C<sup>k−1</sup> piecewise degree-k splines on m interior knots t₁ &lt; ⋯ &lt; tₘ has dimension k + 1 + m, with basis 1, x, …, xᵏ and (x − t₁)\_+ᵏ, …, (x − tₘ)\_+ᵏ.

**How the definition helps.** Moving left to right across each knot tᵢ, the jump in s⁽ᵏ⁾ determines the unique coefficient of (x − tᵢ)\_+ᵏ (our own). Subtracting all m truncated power terms removes every jump and leaves a global polynomial of degree at most k, proving both spanning and linear independence at once (our own).

**Wikipedia:** [Truncated power function](https://en.wikipedia.org/wiki/Truncated_power_function). It says: “In mathematics, the truncated power function with exponent n is defined as x₊ⁿ = xⁿ for x &gt; 0 and 0 for x ≤ 0. Truncated power functions can be used for construction of B-splines.”

**Sources:**

- C. de Boor, A Practical Guide to Splines (1978)

### Coalescing multiplicities match values and derivatives uniquely

**Remember:** Counting derivative matches as node multiplicities totaling n gives a unique degree-(n − 1) Hermite fit.

*True by definition.* Rank \#12467. MSC 41A05 (Interpolation in approximation theory), 65D05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Given m distinct nodes x₁, …, xₘ with prescribed values of f and its first kᵢ − 1 derivatives at xᵢ, the Hermite interpolant is the polynomial of degree below n = ∑kᵢ matching all n conditions, equivalently agreeing with each Taylor jet modulo (x − xᵢ)<sup>kᵢ</sup>.

**Problem.** For any prescribed function and consecutive derivative values totaling n conditions at distinct nodes, there exists a unique Hermite interpolating polynomial of degree strictly less than n.

**How the definition helps.** The difference of two solutions vanishes to order kᵢ at each xᵢ, giving ∑kᵢ = n roots counting multiplicity for a polynomial of degree below n, hence it is zero (our own). Uniqueness of the n × n linear map on the n-dimensional polynomial space immediately guarantees existence as well, or via the polynomial Chinese remainder theorem (our own).

**Wikipedia:** [Hermite interpolation](https://en.wikipedia.org/wiki/Hermite_interpolation). It says: “Instead, Hermite interpolation computes a unique polynomial of degree less than n such that the polynomial and its first few derivatives take specified values at m (fewer than n) given distinct nodes”

**Sources:**

- P. J. Davis, Interpolation and Approximation (1975)

### Three-term continuants generate rational convergents with controlled gaps

**Remember:** Continuant recurrences force AₙBₙ₋₁ − Aₙ₋₁Bₙ = (−1)ⁿ⁻¹∏aₖ, collapsing successive convergent gaps at once.

*True by definition.* Rank \#12539. MSC 41A21 (Padé approximation), 40A15. arXiv math.CA, math.NT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a continued fraction b₀ + a₁/(b₁ + a₂/(b₂ + ⋯)), its nth convergent Aₙ/Bₙ is generated by the three-term recurrence Aₙ = bₙAₙ₋₁ + aₙAₙ₋₂ and Bₙ = bₙBₙ₋₁ + aₙBₙ₋₂.

**Problem.** Successive convergents satisfy Aₙ/Bₙ − Aₙ₋₁/Bₙ₋₁ = (−1)ⁿ⁻¹(a₁⋯aₙ)/(BₙBₙ₋₁); for positive aₖ, bₖ, even and odd convergents bracket the limit monotonically with error bounded by the next step.

**How the definition helps.** Computing the 2 × 2 determinant AₙBₙ₋₁ − Aₙ₋₁Bₙ from the recurrence multiplies the previous determinant by −aₙ, giving the exact determinant identity by induction (our own). Alternating signs and growing denominators Bₙ then sandwich every limit between consecutive convergents (our own).

**Wikipedia:** [Continued fraction](https://en.wikipedia.org/wiki/Continued_fraction). It says: “The successive convergents of the continued fraction are formed by applying the fundamental recurrence formulas where An is the numerator and Bn is the denominator, called continuants, of the nth convergent.”

**Sources:**

- W. B. Jones and W. J. Thron, Continued Fractions: Analytic Theory and Applications (1980)

### Hermite–Genocchi integral makes divided differences continuous at repeated nodes

**Remember:** Averaging f⁽ⁿ⁾ over the convex simplex of nodes extends divided differences smoothly to repeated nodes.

*True by definition. Confidence: medium.* Rank \#13059. MSC 41A05 (Interpolation in approximation theory), 26A24. arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For nodes x₀, …, xₙ where f has n continuous derivatives, the order n divided difference integrates f⁽ⁿ⁾(∑tᵢxᵢ) over all weights tᵢ ≥ 0 with ∑tᵢ = 1. Volume is measured in t₁, …, tₙ, so this simplex of weights has volume 1/n!.

**Problem.** Let f have n continuous derivatives on an interval. Its order n divided difference extends continuously to repeated nodes, with value f⁽ⁿ⁾(x)/n! when all n + 1 nodes equal x.

**How the definition helps.** The integrand depends continuously on the nodes and the simplex is compact, so the integral is continuous in the nodes (our own). When all nodes equal x, the integrand is the constant f⁽ⁿ⁾(x), so the integral is f⁽ⁿ⁾(x)/n! (our own). The work is the proof that the integral obeys the divided-difference recursion at distinct nodes (our own).

**Wikipedia:** [Divided differences](https://en.wikipedia.org/wiki/Divided_differences). It says: “the divided difference can be expressed as an integral over a n-simplex Δₙ:”

**Sources:** none listed.

### Landau polynomial kernels give constructive Lᵖ polynomial density

**Remember:** Convolving with normalized (1 − t²)ⁿ keeps outputs polynomial while concentrating mass at zero.

*True by definition. Confidence: medium.* Rank \#13098. MSC 41A10 (Approximation by polynomials). arXiv math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Landau kernels are the polynomials (1 − t²)ⁿ on \[−1, 1\], scaled to integral 1 and set to zero outside \[−1, 1\]. The nth Landau average of a function on \[0, 1\] is the convolution of its zero extension with the nth kernel, restricted to \[0, 1\].

**Problem.** For 1 ≤ p &lt; ∞, the Landau averages of every function in Lᵖ(\[0, 1\]) are polynomials on \[0, 1\] and converge to it in the Lᵖ norm.

**How the definition helps.** The averages are polynomials because, for x and y in \[0, 1\], the kernel at x − y is a polynomial in x (our own). They converge because the unit-mass kernels concentrate at zero as n grows and translation is continuous in Lᵖ (our own).

**nLab:** [approximation of the identity](https://ncatlab.org/nlab/show/approximation+of+the+identity). It says: “Hence f ∗ pₙ is polynomial.”

**Sources:** none listed.

### Unisolvent point sets guarantee unique multivariate polynomial interpolation

**Remember:** Calling X unisolvent when evaluation is injective on W isolates the exact geometric condition for unique fits.

*True by definition.* Rank \#13187. MSC 41A63 (Multidimensional problems), 41A05. arXiv math.NA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A finite point set X ⊂ ℝᵈ is unisolvent for a finite-dimensional function space W of dimension \|X\| if the only function in W vanishing at every point of X is the zero function.

**Problem.** On a unisolvent set X for multivariate polynomials Π<sub>m</sub>(ℝᵈ), every data assignment on X admits a unique interpolating polynomial in Π<sub>m</sub>(ℝᵈ), whereas non-unisolvent layouts (such as collinear planar points) fail.

**How the definition helps.** Because evaluation at X is a linear map between vector spaces of equal dimension dim W = \|X\|, injectivity (unisolvence) is immediately equivalent to bijectivity, giving existence and uniqueness for all data (our own). In ℝᵈ (d ≥ 2), geometric degeneracy—points lying on an algebraic hypersurface of degree ≤ m—is the precise obstruction to unisolvence (our own).

**Wikipedia:** [Unisolvent point set](https://en.wikipedia.org/wiki/Unisolvent_point_set). It says: “a finite collection of points X ⊂ ℝⁿ is often called unisolvent for a space W if any element w ∈ W is uniquely determined by its values on X.”

**Sources:**

- M. Gasca and T. Sauer, Polynomial interpolation in several variables (2000)

### Concave moduli turn Bernstein variance into pointwise error bounds

**Remember:** A concave modulus lets Jensen's inequality bound Bernstein error directly by the binomial standard deviation.

*True by definition. Confidence: medium.* Rank \#13389. MSC 41A25 (Rate of convergence, degree of approximation), 41A36. arXiv math.NA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A concave modulus for f on \[0, 1\] is a concave bound on how much f can change over a distance. It is a nondecreasing concave function ω on \[0, 1\] with ω(0) = 0 and ω(δ) → 0 as δ ↓ 0. It must satisfy \|f(s) − f(t)\| ≤ ω(\|s − t\|) for all s, t in \[0, 1\].

**Problem.** At x in \[0, 1\], the degree n Bernstein polynomial averages f(K/n), where K counts successes in n independent trials with success probability x. If ω is a concave modulus for f and n ≥ 1, its absolute error at x is at most ω(√(x(1 − x)/n)).

**How the definition helps.** The error is at most the mean of ω(\|K/n − x\|), and concavity bounds this by ω of the mean distance, by Jensen's inequality (our own). Cauchy–Schwarz bounds the mean distance by the standard deviation √(x(1 − x)/n), and ω is nondecreasing (our own).

**Wikipedia:** [Modulus of continuity](https://en.wikipedia.org/wiki/Modulus_of_continuity). It says: “A special role is played by concave moduli of continuity, especially in connection with extension properties, and with approximation of uniformly continuous functions.”

**Sources:** none listed.

### Möbius mapping turns Chebyshev polynomials into orthogonal rational functions

**Remember:** Setting Rₙ(x) = Tₙ((x − 1)/(x + 1)) transports Chebyshev orthogonality and rapid convergence onto \[0, ∞).

*True by definition.* Rank \#13451. MSC 41A20 (Approximation by rational functions), 33C45. arXiv math.NA, math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Chebyshev rational functions on \[0, ∞) are defined by Rₙ(x) = Tₙ((x − 1)/(x + 1)), pulling back the first-kind Chebyshev polynomials along the Möbius bijection x ↦ (x − 1)/(x + 1) from \[0, ∞) to \[−1, 1).

**Problem.** The functions Rₙ form an orthogonal rational system on \[0, ∞) with weight 1/((x + 1)√x), inheriting Chebyshev three-term recurrences and spectral convergence for smooth decaying functions.

**How the definition helps.** Because u = (x − 1)/(x + 1) maps \[0, ∞) bijectively onto \[−1, 1) with du/√(1 − u²) = dx/((x + 1)√x), every orthogonality integral, extremal property, and recurrence of Tₙ transfers automatically by change of variables (our own).

**Wikipedia:** [Chebyshev rational functions](https://en.wikipedia.org/wiki/Chebyshev_rational_functions). It says: “In mathematics, the Chebyshev rational functions are a sequence of functions which are both rational and orthogonal. A rational Chebyshev function of degree n is defined as Rn(x) = Tn((x − 1)/(x + 1))”

**Sources:**

- J. P. Boyd, Chebyshev and Fourier Spectral Methods (2001)

### Jackson's inequality converts smoothness into O(n⁻ʳ) polynomial rates

**Remember:** Squaring the Fejér kernel concentrates mass within 1/n, turning Cʳ smoothness into O(n⁻ʳω(f⁽ʳ⁾, 1/n)) error.

*True by definition.* Rank \#2436. MSC 41A25 (Rate of convergence, degree of approximation), 41A10, 42A10. arXiv math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Jackson kernel Jₙ(t) normalizes the square of the Fejér kernel, (sin(mt/2)/sin(t/2))⁴, to a nonnegative trigonometric polynomial of degree ≤ n with unit integral and first moment O(1/n).

**Problem.** For any 2π-periodic f ∈ Cʳ, the best degree-n trigonometric approximation error satisfies Eₙ(f) ≤ Cᵣ n⁻ʳ ω(f⁽ʳ⁾, 1/n), and an analogous rate holds for algebraic polynomials on \[−1, 1\].

**How the definition helps.** Squaring the Fejér kernel makes its tails decay like 1/(n³t⁴), giving finite first moment ∫\|t\|Jₙ(t) dt = O(1/n) (our own). By subadditivity of ω, \|Jₙ∗f − f\| ≤ (1 + n∫\|t\|Jₙ)ω(f, 1/n) = O(ω(f, 1/n)), and iterating via antiderivatives gains one factor of 1/n per derivative (our own).

**Wikipedia:** [Jackson's inequality](https://en.wikipedia.org/wiki/Jackson%27s_inequality). It says: “Jackson's inequality is an inequality bounding the value of function's best approximation by algebraic or trigonometric polynomials in terms of the modulus of continuity or modulus of smoothness of the function or of its derivatives.”

**Sources:**

- D. Jackson, The Theory of Approximation (1930)

### Unit-circle maximum bounds a degree-n polynomial's derivative by n

**Remember:** Bounding degree-n polynomials on the rotation-invariant unit circle caps \|P′\| at n times max\|P\|, sharp at zⁿ.

*True by definition.* Rank \#3350. MSC 41A17 (Inequalities in approximation (Bernstein, Jackson, Nikol'ski?-type inequalities)), 30C10. arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On the unit circle \|z\| = 1 (equivalently for degree-n trigonometric polynomials on ℝ/2πℤ), the Bernstein norm ratio compares max<sub>\|z\|=1</sub>\|P′(z)\| against max<sub>\|z\|=1</sub>\|P(z)\| across all polynomials P of degree at most n.

**Problem.** Every complex polynomial P of degree n satisfies max<sub>\|z\|=1</sub>\|P′(z)\| ≤ n max<sub>\|z\|=1</sub>\|P(z)\|, with equality only for αzⁿ; equivalently, every degree-n trigonometric polynomial obeys ‖T′‖<sub>∞</sub> ≤ n‖T‖<sub>∞</sub>.

**How the definition helps.** By Rouché's theorem (or M. Riesz's trigonometric interpolation formula), if \|P′(z₀)\| &gt; n‖P‖<sub>∞</sub> then a linear combination of P and zⁿ has too many zeros, contradicting degree n (our own). Rotational symmetry of the circle gives the uniform linear factor n, powering inverse approximation theorems (our own).

**Wikipedia:** [Bernstein's theorem (polynomials)](https://en.wikipedia.org/wiki/Bernstein%27s_theorem_%28polynomials%29). It says: “Then for every polynomial P(z) of degree n we have max<sub>\|z\|=1</sub> \|P′(z)\| ≤ n max<sub>\|z\|=1</sub> \|P(z)\| and equality holds if and only if P(z) = αzⁿ.”

**Sources:**

- Q. I. Rahman and G. Schmeisser, Analytic Theory of Polynomials (2002)

### Dyadic polynomial blocks turn approximation decay back into Hölder smoothness

**Remember:** Telescoping f = P₁ + ∑(P<sub>2ᵏ</sub> − P<sub>2ᵏ⁻¹</sub>) with Bernstein's derivative bound converts O(n⁻ʳ⁻ᵅ) error into C<sup>r,α</sup>.

*True by definition.* Rank \#5421. MSC 41A27 (Inverse theorems in approximation theory), 41A25. arXiv math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The dyadic telescoping decomposition of f from its best degree-n trigonometric approximations Pₙ writes f = P₁ + ∑<sub>k=1</sub><sup>∞</sup> Δₖ with Δₖ = P<sub>2ᵏ</sub> − P<sub>2ᵏ⁻¹</sub> of degree at most 2ᵏ.

**Problem.** If a 2π-periodic function f has degree-n trigonometric approximation error Eₙ(f) ≤ C n⁻ʳ⁻ᵅ with integer r ≥ 0 and 0 &lt; α &lt; 1, then f is r times continuously differentiable and f⁽ʳ⁾ is α-Hölder continuous.

**How the definition helps.** Each dyadic block has norm ‖Δₖ‖<sub>∞</sub> ≤ 2E<sub>2ᵏ⁻¹</sub>(f) = O(2⁻ᵏ⁽ʳ⁺ᵅ⁾), so Bernstein's inequality gives ‖Δₖ⁽ʳ⁺¹⁾‖<sub>∞</sub> = O(2ᵏ⁽¹⁻ᵅ⁾) (our own). Splitting \|f⁽ʳ⁾(x + h) − f⁽ʳ⁾(x)\| at 2⁻ᵐ ≈ h bounds low frequencies by h‖Δₖ⁽ʳ⁺¹⁾‖ and high frequencies by 2‖Δₖ⁽ʳ⁾‖, both summing geometrically to O(hᵅ) (our own).

**Wikipedia:** [Bernstein's theorem (approximation theory)](https://en.wikipedia.org/wiki/Bernstein%27s_theorem_%28approximation_theory%29). It says: “In approximation theory, Bernstein's theorem is a converse to Jackson's theorem. The first results of this type were proved by Sergei Bernstein in 1912.”

**Sources:**

- R. A. DeVore and G. G. Lorentz, Constructive Approximation (1993)

### Interval endpoints raise the polynomial derivative bound to n²

**Remember:** Pulling P(cos θ) back to the circle gives n/√(1 − x²) inside and sharp n² at the endpoints via Chebyshev Tₙ.

*True by definition.* Rank \#6452. MSC 41A17 (Inequalities in approximation (Bernstein, Jackson, Nikol'ski?-type inequalities)), 41A10. arXiv math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Markov brothers' bound measures the worst-case kth derivative max<sub>x∈\[−1,1\]</sub>\|P⁽ᵏ⁾(x)\| among algebraic polynomials P of degree at most n bounded by 1 on \[−1, 1\].

**Problem.** Every degree-n polynomial P on \[−1, 1\] obeys ‖P′‖<sub>∞</sub> ≤ n²‖P‖<sub>∞</sub>, with equality attained at x = ±1 by the Chebyshev polynomial Tₙ; higher derivatives satisfy the sharp Chebyshev constant n²(n² − 1)⋯(n² − (k − 1)²)/(1·3⋯(2k − 1)).

**How the definition helps.** Substituting x = cos θ applies Bernstein's trigonometric bound to give \|P′(x)\| ≤ n‖P‖<sub>∞</sub>/√(1 − x²) on the interior, while near the endpoints ±1 the Chebyshev extremal property caps the boundary blowup at T′ₙ(1) = n² (our own).

**Wikipedia:** [Markov brothers' inequality](https://en.wikipedia.org/wiki/Markov_brothers%27_inequality). It says: “This inequality bounds the maximum of the derivatives of a polynomial on an interval in terms of the maximum of the polynomial. This inequality is tight, as equality is attained for Chebyshev polynomials of the first kind.”

**Sources:**

- A. A. Markov, On a problem of D. I. Mendeleev (1889)

### Non-polynomial activations make shallow neural networks dense

**Remember:** A discriminatory activation annihilated only by the zero measure makes shallow ridge sums dense via Hahn–Banach.

*True by definition.* Rank \#6613. MSC 41A30 (Approximation by other special function classes), 41A63. arXiv math.FA, cs.LG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A continuous activation function σ : ℝ → ℝ is discriminatory on \[0, 1\]ᵈ if the only signed Borel measure μ satisfying ∫σ(w·x + b) dμ(x) = 0 for all w ∈ ℝᵈ and b ∈ ℝ is μ = 0; equivalently (for continuous σ), σ is not a polynomial.

**Problem.** Finite sums ∑cᵢσ(wᵢ·x + bᵢ) representing single-hidden-layer neural networks are uniformly dense in C(K) for every compact K ⊂ ℝᵈ whenever the continuous activation σ is non-polynomial.

**How the definition helps.** By Hahn–Banach and the Riesz representation theorem, non-density would produce a nonzero signed measure μ annihilating every ridge function σ(w·x + b) (our own). Convolving μ with smooth kernels and differentiating in w produces all polynomials in x unless σ is itself a polynomial, forcing μ = 0 (our own).

**Wikipedia:** [Universal approximation theorem](https://en.wikipedia.org/wiki/Universal_approximation_theorem). It says: “The best-known version of the theorem applies to feedforward networks with a single hidden layer. It states that if the layer's activation function is non-polynomial (which is true for common choices like the sigmoid function or ReLU), then the network can act as a universal approximator.”

**Sources:**

- G. Cybenko, Approximation by superpositions of a sigmoidal function (1989)
- M. Leshno, V. Y. Lin, A. Pinkus, and S. Schocken, Multilayer feedforward networks with a nonpolynomial activation function can approximate any function (1993)

### Annihilating dual functionals turn subspace distance into a supremum

**Remember:** Testing against unit functionals vanishing on M turns inf<sub>m∈M</sub> ‖z − m‖ into max{f(z) : ‖f‖ ≤ 1, f\|<sub>M</sub> = 0}.

*True by definition.* Rank \#6743. MSC 41A65 (Abstract approximation theory (approximation in normed linear spaces and other abstract spaces)), 46B10. arXiv math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a subspace M of a normed space X, its annihilator M⊥ consists of all continuous linear functionals f ∈ X∗ satisfying f(m) = 0 for every m ∈ M.

**Problem.** For every z ∈ X, the best approximation distance to M satisfies dist(z, M) = max{\|f(z)\| : f ∈ M⊥, ‖f‖ ≤ 1}, turning any lower bound on best approximation into exhibiting one annihilating functional.

**How the definition helps.** For any f ∈ M⊥ with ‖f‖ ≤ 1 and any m ∈ M, \|f(z)\| = \|f(z − m)\| ≤ ‖z − m‖ gives the upper bound immediately (our own). Defining f(m + λz) = λ dist(z, M) on M ⊕ ℝz has norm 1 and extends by Hahn–Banach to all of X without increasing its norm, attaining equality (our own).

**Wikipedia:** [Hahn–Banach theorem](https://en.wikipedia.org/wiki/Hahn%E2%80%93Banach_theorem). It says: “if X is a normed vector space with linear subspace M (not necessarily closed) and if z is an element of X not in the closure of M, then there exists a continuous linear map f: X → K with f(m) = 0 for all m ∈ M, f(z) = 1, and ‖f‖ = dist(z, M)⁻¹.”

**Sources:**

- I. Singer, Best Approximation in Normed Linear Spaces by Elements of Linear Subspaces (1970)

### Covering numbers and metric entropy quantify compact approximation complexity

**Remember:** Counting the fewest ε-balls covering K sandwiches packing numbers M(2ε) ≤ N(ε) ≤ M(ε) and fixes bit-complexity.

*True by definition.* Rank \#7821. MSC 41A46 (Approximation by arbitrary nonlinear expressions; widths and entropy), 54E35. arXiv math.FA, math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a totally bounded subset K of a metric space and ε &gt; 0, the covering number N(K, ε) is the minimum number of ε-balls needed to cover K, and log₂ N(K, ε) is its metric entropy; the packing number M(K, ε) is the maximum number of ε-separated points in K.

**Problem.** Covering and packing numbers satisfy M(K, 2ε) ≤ N(K, ε) ≤ M(K, ε), and log₂ N(K, ε) equals the exact minimum number of bits needed to specify every element of K within accuracy ε.

**How the definition helps.** A maximal ε-separated set must be an ε-net—otherwise another point could be added—giving N(K, ε) ≤ M(K, ε) (our own). Conversely, no ε-ball can hold two points at distance &gt; 2ε, so M(K, 2ε) ≤ N(K, ε), tying nonlinear encoding lower bounds directly to packing constructions (our own).

**Wikipedia:** [Covering number](https://en.wikipedia.org/wiki/Covering_number). It says: “a covering number is the number of balls of a given size needed to completely cover a given space, with possible overlaps between the balls. Two related concepts are the packing number, the number of disjoint balls that fit in a space, and the metric entropy”

**Sources:**

- A. N. Kolmogorov and V. M. Tikhomirov, ε-entropy and ε-capacity of sets in function spaces (1959)

### Alternating reference sets drive Remez exchange to the minimax optimum

**Remember:** Solving p(xᵢ) + (−1)ⁱE = f(xᵢ) on n + 2 reference nodes certifies \|E\| ≤ Eₙ(f) and iterates to equioscillation.

*True by definition.* Rank \#7968. MSC 41A50 (Best approximation, Chebyshev systems), 65D15. arXiv math.NA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** On n + 2 ordered reference points x₀ &lt; ⋯ &lt; x<sub>n+1</sub> in \[a, b\], the Remez step solves the linear system p(xᵢ) + (−1)ⁱE = f(xᵢ) for a degree-n polynomial p and leveled error E, then exchanges the reference points for the alternating extrema of f − p.

**Problem.** At every step, \|E\| is a certified lower bound on the best uniform error Eₙ(f) (de la Vallée Poussin's theorem), and exchanging reference nodes converges quadratically to the unique minimax polynomial.

**How the definition helps.** If a rival q had error strictly below min\|f(xᵢ) − p(xᵢ)\| on an alternating set of n + 2 points, then q − p would alternate sign and have n + 1 impossible zeros (our own). Thus the leveled amplitude \|E\| monotonically rises toward max\|f − p\|, closing the gap until equioscillation holds (our own).

**Wikipedia:** [Remez algorithm](https://en.wikipedia.org/wiki/Remez_algorithm). It says: “Let zi := p(x̄i) − f(x̄i). Each amplitude \|zi\| is greater than or equal to E. The Theorem of de La Vallée Poussin and its proof also apply to z0, ..., zn+1 with min{\|zi\|} ≥ E as the new lower bound for the best error possible with polynomials of degree n.”

**Sources:**

- E. W. Cheney, Introduction to Approximation Theory (1966)

### Haar systems force unique best uniform fits

**Remember:** Invertible r-row minors force any two tied uniform fits matching on r extreme rows to coincide.

*Rules out counterexamples.* Rank \#8117. MSC 41A52 (Uniqueness of best approximation), 41A50. arXiv math.NA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let A be a real matrix with n rows and r columns, where n &gt; r ≥ 1. Its columns form a Haar system if every choice of r rows gives an invertible matrix. A fit of a data vector b is a coefficient vector c, and its residual is b − Ac.

**Problem.** For a real Haar matrix, every data vector has a unique fit that minimizes the largest absolute residual.

**How the definition helps.** A best fit exists by compactness, and the Haar condition makes two fits equal once they agree on r rows (our own). The largest residual of a best fit is attained on at least r rows, or a small correction would reduce it (our own). The midpoint of two best fits is also best, and on its extreme rows both fits have the same residual, so they agree there (our own). The column (1, 0) fails the condition and gives tied fits to the data (0, 1) (our own).

**Paper or page:** [On the algorithm of best approximation by low rank matrices in the Chebyshev norm](https://arxiv.org/abs/2201.12301v1). It says: “Then, for any vector a ∈ ℂⁿ the solution is unique if and only if the columns of the matrix V form a Chebyshev system.”

**Sources:**

- [Stanislav Morozov, Nikolai Zamarashkin, Eugene Tyrtyshnikov, On the algorithm of best approximation by low rank matrices in the Chebyshev norm (2022)](https://arxiv.org/abs/2201.12301v1)

### Constant phase on a Lefschetz thimble turns Airy integrals into real decay

**Remember:** Flowing along steepest descent of Re S keeps Im S constant, killing oscillation for Laplace's method.

*True by definition. Confidence: medium.* Rank \#8234. MSC 41A60 (Asymptotic approximations, asymptotic expansions (steepest descent, etc.)), 33C10, 58K05. arXiv math.CA, hep-th. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let S be a polynomial in one complex variable t, and let p be a critical point with S″(p) ≠ 0. The Lefschetz thimble J<sub>p</sub> is the curve of points whose path of steepest descent for Re S tends to p. Along such a path Im S stays constant, by the Cauchy–Riemann equations. So on J<sub>p</sub> the number S − S(p) is real and at least 0, and exp(−S) has constant phase.

**Problem.** Write Ai(x) = (1/2πi)∫ exp(−S) dt with S(t) = xt − t³/3, along a path from infinity at angle −π/3 to infinity at angle π/3. For x &gt; 0 the path can be moved to the thimble through √x, the right branch of the hyperbola u² − v²/3 = x in t = u + iv. So Ai(x) = exp(−(2/3)x<sup>3/2</sup>)/(2√π x<sup>1/4</sup>) · (1 + O(x<sup>−3/2</sup>)) as x → +∞. For x &lt; 0 the path is the sum of the thimbles through ±i√\|x\|, and Ai(x) is close to cos((2/3)\|x\|<sup>3/2</sup> − π/4)/(√π \|x\|<sup>1/4</sup>).

**How the definition helps.** On a thimble the integral is exp(−S(p)) times a real decaying integral, so Laplace's method gives its size. Here S(√x) = (2/3)x<sup>3/2</sup> and S″(√x) = −2√x, and the Gaussian integral gives 1/(2√π x<sup>1/4</sup>) (our own calculation). The work is topology: which sum of thimbles is the given path? If the critical points are simple with different values of Im S, the thimbles are an integer basis of the paths whose ends go where Re S → +∞ (our own statement of a standard result). When two values of Im S agree the coefficients can jump: this is the Stokes phenomenon.

**Wikipedia:** [Method of steepest descent](https://en.wikipedia.org/wiki/Method_of_steepest_descent). It says: “One version of the method of steepest descent deforms the contour of integration C into a new path integration C′ so that the following conditions hold: C′ passes through one or more zeros of the derivative g′(z), the imaginary part of g(z) is constant on C′.”

**Sources:**

- [E. Witten, Analytic continuation of Chern–Simons theory, arXiv:1001.2933 (2010)](https://arxiv.org/abs/1001.2933)

### Exponential phase-amplitude ansatz solves singularly perturbed linear ODEs

**Remember:** Substituting y = exp((1/ε)∑εⁿSₙ(x)) cancels the exponential and turns ε²y″ = Qy into simple first-order integrals.

*True by definition.* Rank \#9110. MSC 41A60 (Asymptotic approximations, asymptotic expansions (steepest descent, etc.)), 34E20. arXiv math.CA, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The WKB (Liouville–Green) ansatz represents solutions of a singularly perturbed linear ODE ε²y″ = Q(x)y as y(x) ∼ exp((1/ε)(S₀(x) + εS₁(x) + ε²S₂(x) + ⋯)) as ε → 0.

**Problem.** Away from turning points where Q(x) = 0, the leading two terms yield the explicit uniform asymptotic solutions y(x) ∼ C Q(x)<sup>−1/4</sup> exp(±(1/ε)∫√Q(x) dx).

**How the definition helps.** Taking the logarithm turns rapid oscillation or exponential growth into a slowly varying phase S₀/ε, and cancelling the common exponential factor leaves a hierarchy of powers of ε (our own). At O(1) we get the algebraic eikonal equation (S′₀)² = Q, and at O(ε) the transport equation 2S′₀S′₁ + S″₀ = 0 integrates directly to S₁ = −(1/4)log Q (our own).

**Wikipedia:** [WKB approximation](https://en.wikipedia.org/wiki/WKB_approximation). It says: “Substituting the above ansatz into the differential equation and cancelling out the exponential terms allows one to solve for an arbitrary number of terms Sn(x) in the expansion.”

**Sources:**

- C. M. Bender and S. A. Orszag, Advanced Mathematical Methods for Scientists and Engineers (1978)

### Peetre's K-functional splits rough and smooth parts to unify rates

**Remember:** Minimizing ‖f − g‖<sub>X₀</sub> + t‖g‖<sub>X₁</sub> trades rough error against smooth norm, matching smoothness moduli.

*True by definition.* Rank \#9551. MSC 41A25 (Rate of convergence, degree of approximation), 46B70. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a Banach space X₀ containing a smoother subspace X₁, Peetre's K-functional is K(f, t; X₀, X₁) = inf<sub>g∈X₁</sub> (‖f − g‖<sub>X₀</sub> + t‖g‖<sub>X₁</sub>) for t &gt; 0.

**Problem.** For X₀ = C\[0, 1\] and X₁ = C¹\[0, 1\], K(f, t) is equivalent to the modulus of continuity ω(f, t); more generally, direct and inverse approximation theorems for any operator with a Jackson and Bernstein bound follow directly from K(f, t).

**How the definition helps.** Given any splitting f = (f − g) + g, an operator L with ‖L‖ ≤ M and ‖g − Lg‖ ≤ C t‖g‖<sub>X₁</sub> immediately satisfies ‖f − Lf‖ ≤ (1 + M)‖f − g‖ + C t‖g‖<sub>X₁</sub> (our own). Taking the infimum over g ∈ X₁ yields ‖f − Lf‖ ≤ C′ K(f, t) in one line, separating the operator estimate from characterizing K(f, t) (our own).

**Wikipedia:** [Interpolation space](https://en.wikipedia.org/wiki/Interpolation_space). It says: “When X0 = C(\[0, 1\]) and X1 = C1(\[0, 1\]), the space of continuously differentiable functions on \[0, 1\], the (θ, ∞) interpolation method, for 0 &lt; θ &lt; 1, gives the Hölder space C0,θ of exponent θ. This is because the K-functional K(f, t; X0, X1) of this couple is equivalent to”

**Sources:**

- J. Bergh and J. Löfström, Interpolation Spaces (1976)

### Sparse incoherence lets convex ℓ¹ minimization recover signals below Nyquist

**Remember:** Relaxing nonconvex sparsity ‖x‖₀ to the convex ℓ¹ norm recovers s-sparse vectors exactly under incoherent sensing.

*True by definition.* Rank \#9671. MSC 41A46 (Approximation by arbitrary nonlinear expressions; widths and entropy), 94A20. arXiv math.NA, math.ST. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A vector x ∈ ℝᴺ is s-sparse if it has at most s nonzero entries; compressed sensing replaces combinatorial ℓ⁰ minimization subject to Φx = y with its convex relaxation, minimizing ‖x‖₁ subject to Φx = y.

**Problem.** When the sensing matrix Φ satisfies the restricted isometry property (acting nearly isometrically on 2s-sparse vectors), convex ℓ¹ minimization recovers every s-sparse signal exactly from O(s log(N/s)) measurements—far below Nyquist.

**How the definition helps.** Replacing the brittle ℓ⁰ count with the convex ℓ¹ ball turns recovery into a linear program whose dual certificate exists whenever null-space vectors of Φ cannot concentrate on any s coordinates (our own). The restricted isometry property forces that null-space spread automatically for random Fourier or Gaussian matrices (our own).

**Wikipedia:** [Compressed sensing](https://en.wikipedia.org/wiki/Compressed_sensing). It says: “Candès et al. proved that for many problems it is probable that the L1 norm is equivalent to the L0 norm, in a technical sense: This equivalence result allows one to solve the L1 problem, which is easier than the L0 problem.”

**Sources:**

- E. J. Candès, J. Romberg, and T. Tao, Robust uncertainty principles (2006)
- D. L. Donoho, Compressed sensing (2006)

### Penalized bending minimization yields natural smoothing splines

**Remember:** Fixing fitted knot values leaves pure bending minimization, so every smoothing minimizer is a natural spline.

*True by definition.* Rank \#10995. MSC 41A15 (Spline approximation). arXiv math.NA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The smoothing spline of data at given sites minimizes the sum of squared data errors plus a positive multiple of the bending term ∫(f″)². It minimizes over functions on the interval between the outer sites with absolutely continuous f′ and square-integrable f″.

**Problem.** With at least two distinct sites, the unique minimizer is a natural cubic spline. Its cubic pieces join with two continuous derivatives at data sites, and its second derivative vanishes at both ends.

**How the definition helps.** Once the fitted values at the sites are fixed, only the bending term is left to minimize. For fixed fitted values, the natural cubic interpolant of those values uniquely minimizes the bending term, so any minimizer is a natural cubic spline. The remaining problem in the finitely many fitted values is strictly convex and grows without bound, so it has exactly one minimum (our own).

**Wikipedia:** [Smoothing spline](https://en.wikipedia.org/wiki/Smoothing_spline). It says: “It remains only to minimize ∫ f̂″(x)² dx, and the minimizer is a natural cubic spline”

**Sources:** none listed.

### Divergent reciprocal exponents make sparse powers dense in C\[0, 1\]

**Remember:** Testing a dual measure via ∫tᶻ dμ turns density of {1, x<sup>λₖ</sup>} into the Blaschke zero sum ∑1/λₖ = ∞.

*True by definition.* Rank \#11631. MSC 41A10 (Approximation by polynomials), 30E10. arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For an increasing sequence 0 &lt; λ₁ &lt; λ₂ &lt; ⋯, the Müntz system is the span of {1, x<sup>λ₁</sup>, x<sup>λ₂</sup>, …} on \[0, 1\], governed by the reciprocal sum ∑<sub>k=1</sub><sup>∞</sup> 1/λₖ.

**Problem.** The span of {1, x<sup>λ₁</sup>, x<sup>λ₂</sup>, …} is uniformly dense in C\[0, 1\] if and only if ∑<sub>k=1</sub><sup>∞</sup> 1/λₖ = ∞ (for example, the prime powers 1, x², x³, x⁵, … are dense, while x<sup>2ᵏ</sup> are not).

**How the definition helps.** By Hahn–Banach and Riesz representation, density holds iff every signed measure μ orthogonal to all x<sup>λₖ</sup> vanishes; its Mellin transform F(z) = ∫₀¹ tᶻ dμ(t) is bounded and holomorphic on Re z &gt; 0 with zeros at each λₖ (our own). By Blaschke's theorem, a bounded holomorphic function on the right half-plane vanishes identically whenever its real zeros satisfy ∑1/λₖ = ∞ (our own).

**Wikipedia:** [Müntz–Szász theorem](https://en.wikipedia.org/wiki/M%C3%BCntz%E2%80%93Sz%C3%A1sz_theorem). It says: “a necessary and sufficient condition for the monomials xⁿ, n ∈ S ⊂ ℕ to span a dense subset of the Banach space C\[a, b\] of all continuous functions with complex number values on the closed interval \[a, b\] with a &gt; 0, with the uniform norm, is that the sum ∑<sub>n∈S</sub> 1/n of the reciprocals, taken over S, should diverge”

**Sources:**

- P. Borwein and T. Erdélyi, Polynomials and Polynomial Inequalities (1995)

### Continuous multivariate functions decompose into univariate superpositions

**Remember:** Writing f as ∑Φ<sub>q</sub>(∑ϕ<sub>q,p</sub>(x<sub>p</sub>)) reduces every continuous multivariate function to sums and 1D maps.

*True by definition.* Rank \#11717. MSC 41A63 (Multidimensional problems), 41A30, 26B40. arXiv math.CA, math.GN. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Kolmogorov–Arnold superposition expresses a multivariate function f : \[0, 1\]ⁿ → ℝ as ∑<sub>q=0</sub><sup>2n</sup> Φ<sub>q</sub>(∑<sub>p=1</sub><sup>n</sup> ϕ<sub>q,p</sub>(x<sub>p</sub>)), using fixed universal continuous univariate inner maps ϕ<sub>q,p</sub> and f-dependent continuous univariate outer maps Φ<sub>q</sub>.

**Problem.** Every continuous function on \[0, 1\]ⁿ admits an exact finite representation using only continuous univariate functions and addition, refuting Hilbert's 13th-problem conjecture for continuous functions.

**How the definition helps.** Choosing 2n + 1 shifted grids of cubes whose universal inner maps separate cubes without overlap ensures that at every point x at least n + 1 inner sums land in disjoint intervals (our own). Updating Φ<sub>q</sub> on those intervals contracts the uniform error by a fixed factor &lt; 1 at every iteration, converging geometrically to f (our own).

**Wikipedia:** [Kolmogorov–Arnold representation theorem](https://en.wikipedia.org/wiki/Kolmogorov%E2%80%93Arnold_representation_theorem). It says: “In this representation, the inner functions ϕq,p are continuous and universal, that is, independent of f, while the outer functions Φq depend on the specific function being represented.”

**Sources:**

- A. N. Kolmogorov, On the representation of continuous functions of many variables by superposition of continuous functions of one variable and addition (1957)

### Box convolution makes cardinal B-splines satisfy a binomial two-scale law

**Remember:** Splitting one box into two half-boxes expands the (p + 1)-fold B-spline convolution binomially.

*True by definition. Confidence: medium.* Rank \#11999. MSC 41A15 (Spline approximation). arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let χ be the indicator of \[0, 1). The cardinal B-spline B of degree p is the convolution of p + 1 copies of χ.

**Problem.** For every real x, B(x)=2⁻ᵖ∑ⱼ₌₀ᵖ⁺¹ C(p+1,j)B(2x−j), where C(p+1,j) is a binomial coefficient.

**How the definition helps.** The box splits into two half boxes, χ(x) = χ(2x) + χ(2x − 1). Substitute this split into each factor and expand the (p + 1)-fold convolution by the binomial theorem (our own). The term with j shifted half boxes is a convolution of p + 1 half boxes shifted by j/2, which equals 2⁻ᵖB(2x − j) (our own).

**Wikipedia:** [B-spline](https://en.wikipedia.org/wiki/B-spline). It says: “A cardinal B-spline has uniformly spaced knots, therefore interpolation between the knots equals convolution with a smoothing kernel.”

**Sources:** none listed.

### Fekete points bound every Lagrange basis polynomial by one

**Remember:** Maximizing \|det A\| makes each Lagrange basis ratio of determinants stay at most 1 everywhere.

*True by definition.* Rank \#12281. MSC 41A05 (Interpolation in approximation theory), 65D05. arXiv math.NA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Fix a basis of the polynomials of degree below r, where r ≥ 1. Fekete points are r points of a compact interval of positive length that maximize \|det A\|, where row i of A lists the basis values at point i. So moving any one point can never raise \|det A\|.

**Problem.** Each Lagrange basis polynomial for Fekete points has maximum absolute value one on the interval.

**How the definition helps.** Moving point i to x and dividing the new determinant by the old one gives the ith Lagrange polynomial, since this ratio has degree below r, equals one at point i and is zero at the other points (our own). Maximality bounds the ratio by one, and it reaches one at point i (our own).

**Paper or page:** [The Fekete problem in segmental polynomial interpolation](https://arxiv.org/abs/2403.09378v1). It says: “Then ‖ℓ\[ξᵢ\]‖ = max (x ∈ I) \|ℓ\[ξᵢ\](x)\| = 1 for each i ∈ {1, …, r}.”

**Sources:**

- [Ludovico Bruni Bruno and Wolfgang Erb. The Fekete problem in segmental polynomial interpolation (2024).](https://doi.org/10.1007/s10543-024-01047-4)

### Totally positive kernels never increase sign changes

**Remember:** Requiring every square minor to be nonnegative makes matrix multiplication never increase sign changes.

*True by definition.* Rank \#12805. MSC 41A29 (Approximation with constraints), 15B48. arXiv math.CA, math.NA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real matrix (or collocation kernel) is totally positive if every square submatrix has positive determinant, and totally nonnegative if every minor is nonnegative.

**Problem.** Multiplying a vector c by a totally nonnegative matrix A cannot increase the number of sign changes, S⁻(Ac) ≤ S⁻(c), ensuring that Bernstein and B-spline representations preserve shape constraints like monotonicity and convexity.

**How the definition helps.** If Ac had more sign changes than c, selecting rows where Ac alternates in sign and grouping columns by the sign blocks of c would yield a square minor contradicting positivity of all minors by Cauchy–Binet (our own). Applying this to B-spline and Bernstein bases transfers shape properties directly from control coefficients to the curve (our own).

**Wikipedia:** [Totally positive matrix](https://en.wikipedia.org/wiki/Totally_positive_matrix). It says: “a totally positive matrix is a square matrix in which all the minors are positive: that is, the determinant of every square submatrix is a positive number.”

**Sources:**

- S. Karlin, Total Positivity (1968)

### Normalized Christoffel–Darboux kernel uniquely minimizes weighted L² norm

**Remember:** Evaluation reproduction makes every unit-value rival orthogonal to the normalized kernel, so Pythagoras wins.

*True by definition. Confidence: medium.* Rank \#12942. MSC 41A50 (Best approximation, Chebyshev systems). arXiv math.NA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let p₀, …, pₙ be the first orthonormal polynomials of a finite positive measure μ with infinite support on a compact real interval. The reproducing kernel is K(a, x) = p₀(a)p₀(x) + ⋯ + pₙ(a)pₙ(x). At a real point a, the normalized kernel is K(a, x)/K(a, a), where K(a, a) &gt; 0.

**Problem.** Among polynomials of degree at most n that have value 1 at a, the normalized kernel uniquely minimizes the integral of the squared polynomial.

**How the definition helps.** The kernel reproduces evaluation at a: every polynomial q of degree at most n has q(a) = ∫q(x)K(a, x) dμ(x). If q has value 1 at a, reproduction shows that q minus the normalized kernel is orthogonal to the normalized kernel (our own). Pythagoras then shows that the normalized kernel has the least squared integral, with equality only when q equals it (our own).

**Wikipedia:** [Christoffel–Darboux formula](https://en.wikipedia.org/wiki/Christoffel%E2%80%93Darboux_formula). It says: “In other words, the kernel is an integral operator that orthogonally projects each polynomial to the space of polynomials of degree up to n.”

**Sources:** none listed.

### Divergent moment reciprocals force unique measures and weighted completeness

**Remember:** Requiring ∑ m<sub>2n</sub><sup>−1/(2n)</sup> = ∞ forces a unique moment measure and makes polynomials dense in L²(ℝ, dμ).

*True by definition.* Rank \#12981. MSC 41A81 (Weighted approximation), 44A60. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a positive Borel measure μ on ℝ with finite moments mₖ = ∫xᵏ dμ(x), Carleman's condition requires the series ∑<sub>n=1</sub><sup>∞</sup> m<sub>2n</sub><sup>−1/(2n)</sup> to diverge (or ∑mₙ<sup>−1/(2n)</sup> = ∞ on \[0, ∞)).

**Problem.** Whenever a measure μ satisfies Carleman's condition, μ is uniquely determined by its moments and the algebraic polynomials are dense in L²(ℝ, dμ) (for instance, for Gaussian weights e<sup>−x²</sup>).

**How the definition helps.** Carleman's divergence controls the growth of the characteristic function's derivatives so the quasi-analytic class contains no nonzero function vanishing with all derivatives at 0, forcing determinacy (our own). By Riesz's theorem on the Hamburger moment problem, determinacy implies polynomials are dense in L²(ℝ, dμ) (our own).

**Wikipedia:** [Carleman's condition](https://en.wikipedia.org/wiki/Carleman%27s_condition). It says: “Carleman's condition gives a sufficient condition for the determinacy of the moment problem. That is, if a measure μ satisfies Carleman's condition, there is no other measure ν having the same moments as μ.”

**Sources:**

- N. I. Akhiezer, The Classical Moment Problem and Some Related Questions in Analysis (1965)

### Local polynomial reproduction cancels Taylor terms up to degree m

**Remember:** Reproducing degree-m polynomials subtracts the local Taylor jet, leaving O(hᵐ⁺¹) weighted remainders.

*True by definition.* Rank \#13354. MSC 41A25 (Rate of convergence, degree of approximation). arXiv math.NA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let X be a finite sample set in a bounded domain Ω, and let h = supₓ∈Ω minᵧ∈X \|x − y\|, the largest distance from a point to its nearest sample. A weighted sum ∑ᵧwᵧ(x)f(y) reproduces degree m if it returns p(x) for every polynomial p of degree at most m. Its weights must also satisfy ∑ᵧ\|wᵧ(x)\|\|x − y\|ᵐ⁺¹ ≤ Chᵐ⁺¹, with one constant C for all x and all sample sets considered.

**Problem.** Suppose f has bounded continuous derivatives through order m + 1 on a neighborhood of the closed convex hull of the domain and samples. Then the maximum error is at most a constant times hᵐ⁺¹.

**How the definition helps.** Reproduction lets us subtract the Taylor polynomial of f at x, so only Taylor remainders enter the sum, each at most a constant times \|x − y\|ᵐ⁺¹ (our own). The weighted distance bound then gives the estimate (our own).

**Paper or page:** [Fast-Decaying Polynomial Reproduction](https://arxiv.org/abs/2411.14933v1). It says: “\\\| f-z<sub>f,X</sub>\\\| \_{L<sup>\\infty </sup>(\\Omega )} \\leq K h<sub>X,\\Omega </sub><sup>m+1</sup>\\\| f\\\| \_{\\mathcal{C}<sup>m+1</sup>(\\Omega ^\*)}”

**Sources:**

- [Fast-Decaying Polynomial Reproduction](https://arxiv.org/abs/2411.14933v1)

### Poisson weights extend positive Bernstein approximation to the half-line

**Remember:** Averaging f(k/n) against Poisson(nx) probabilities lifts Bernstein positive approximation from \[0, 1\] to \[0, ∞).

*True by definition.* Rank \#13491. MSC 41A36 (Approximation by positive operators), 41A40. arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The nth Szász–Mirakyan operator on \[0, ∞) maps f to Sₙ(f)(x) = e⁻ⁿˣ ∑<sub>k=0</sub><sup>∞</sup> ((nx)ᵏ/k!) f(k/n), the expectation E\[f(N/n)\] for a Poisson random variable N of mean nx.

**Problem.** For continuous functions of exponential growth on \[0, ∞), Sₙ(f) converges to f uniformly on every compact subinterval \[0, A\], with exact moments Sₙ(1) = 1, Sₙ(t) = x, and Sₙ(t²) = x² + x/n.

**How the definition helps.** Because a Poisson(nx) random variable has mean nx and variance nx, Sₙ is a positive linear operator fixing 1 and t while sending t² to x² + x/n → x² (our own). Korovkin's test-function argument then yields uniform convergence on every compact interval \[0, A\] immediately (our own).

**Wikipedia:** [Szász–Mirakyan operator](https://en.wikipedia.org/wiki/Sz%C3%A1sz%E2%80%93Mirakyan_operator). It says: “the Szász–Mirakyan operators are generalizations of Bernstein polynomials to infinite intervals, introduced by Otto Szász in 1950 and G. M. Mirakjan in 1941.”

**Sources:**

- O. Szász, Generalization of S. Bernstein's polynomials to the infinite interval (1950)

### Incidence matrices govern poisedness of lacunary derivative interpolation

**Remember:** Recording prescribed derivatives in a 0-1 incidence matrix reduces Birkhoff uniqueness to Pólya column counts.

*True by definition.* Rank \#13510. MSC 41A28 (Simultaneous approximation), 41A05. arXiv math.CA, math.NA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Birkhoff interpolation problem specifies selected derivatives P⁽ʲ⁾(xᵢ) = y<sub>i,j</sub> (possibly skipping lower derivatives) encoded by a 0-1 incidence matrix E whose (i, j) entry is 1 when derivative j is prescribed at node xᵢ.

**Problem.** A two-point Birkhoff problem with N conditions is uniquely solvable for every choice of distinct nodes if and only if Pólya's condition holds: the first m columns of E contain at least m ones for every m ≤ N.

**How the definition helps.** Encoding the missing derivatives in E lets iterated Rolle's theorem track zeros of P⁽ᵐ⁾ directly from the column sums Sₘ of E (our own). If Sₘ &lt; m for some m, then P⁽ᵐ⁾ is unconstrained enough to leave a nontrivial polynomial vanishing at all prescribed conditions (our own).

**Wikipedia:** [Birkhoff interpolation](https://en.wikipedia.org/wiki/Birkhoff_interpolation). It says: “It differs from Hermite interpolation in that it is possible to specify derivatives of P(x) at some points without specifying the lower derivatives or the polynomial itself.”

**Sources:**

- G. G. Lorentz, K. Jetter, and S. D. Riemenschneider, Birkhoff Interpolation (1983)

### Connected complement enables uniform polynomial approximation on planar compacts

**Remember:** Connected ℂ ∖ K characterizes exactly when continuous functions holomorphic on int(K) are polynomial limits.

*True by definition.* Rank \#5126. MSC 41A10 (Approximation by polynomials), 30E10. arXiv math.CV. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** For a compact set K ⊂ ℂ, the algebra A(K) consists of all continuous complex functions on K that are holomorphic on the interior int(K); K has no holes when ℂ ∖ K is connected.

**Problem.** Every function in A(K) can be approximated uniformly on K by polynomials if and only if ℂ ∖ K is connected, unifying Weierstrass's theorem (intervals) and Runge's theorem (holomorphic neighborhoods).

**How the definition helps.** If ℂ ∖ K has a bounded hole around a, then 1/(z − a) ∈ A(K) cannot be uniformly approximated by polynomials by the maximum modulus principle (our own). Conversely, connectedness of ℂ ∖ K lets Vitushkin/Mergelyan Cauchy-kernel localizations push all poles out to infinity without crossing K (our own).

**Wikipedia:** [Mergelyan's theorem](https://en.wikipedia.org/wiki/Mergelyan%27s_theorem). It says: “Let K be a compact subset of the complex plane ℂ such that ℂ ∖ K is connected. Then, every continuous function f: K → ℂ, such that the restriction of f to int(K) is holomorphic, can be approximated uniformly on K with polynomials.”

**Sources:**

- S. N. Mergelyan, Uniform approximations to functions of a complex variable (1952)

### Hankel singular values pin down exact optimal rational approximation error

**Remember:** Encoding negative Fourier modes in a Hankel operator makes best degree-n rational L<sup>∞</sup> error equal σ<sub>n+1</sub>.

*True by definition.* Rank \#12461. MSC 41A20 (Approximation by rational functions), 47B35. arXiv math.FA, math.NA. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Given a symbol f on the unit circle with negative Fourier coefficients {cₖ}<sub>k≥1</sub>, its Hankel operator H<sub>f</sub> is represented by the infinite Hankel matrix (c<sub>i+j−1</sub>)<sub>i,j≥1</sub>, whose singular values are σ₁ ≥ σ₂ ≥ ⋯.

**Problem.** By the Adamyan–Arov–Krein (AAK) theorem, the best L<sup>∞</sup> approximation error on the unit circle to f by functions with at most n poles inside the unit disk equals σ<sub>n+1</sub>(H<sub>f</sub>) exactly.

**How the definition helps.** By Kronecker's theorem, rational functions with at most n poles inside the disk correspond exactly to Hankel operators of rank at most n (our own). While Schmidt–Mirsky bounds any rank-n approximation below by σ<sub>n+1</sub>, AAK constructs an explicit rank-n Hankel approximant from the (n + 1)th Schmidt pair that achieves σ<sub>n+1</sub> identically (our own).

**Wikipedia:** [Hankel matrix](https://en.wikipedia.org/wiki/Hankel_matrix). It says: “In order to approximate the output of the operator, we can use the spectral norm (operator 2-norm) to measure the error of our approximation. We also require that the approximation is a Hankel matrix, which can be shown with AAK theory.”

**Sources:**

- V. M. Adamyan, D. Z. Arov, and M. G. Krein, Analytic properties of Schmidt pairs for a Hankel operator and the generalized Schur–Takagi problem (1971)

### Favard constants give sharp periodic derivative bounds and Kolmogorov widths

**Remember:** Favard's alternating sum Kᵣ = (4/π)∑(−1)<sup>k(r+1)</sup>/(2k+1)<sup>r+1</sup> gives exact worst-case errors on Sobolev balls.

*True by definition.* Rank \#12748. MSC 41A44 (Best constants in approximation theory), 41A46, 41A17. arXiv math.CA. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The rth Favard constant is Kᵣ = (4/π)∑<sub>k=0</sub><sup>∞</sup> (−1)<sup>k(r+1)</sup>/(2k + 1)<sup>r+1</sup> (with K₀ = 1, K₁ = π/2, K₂ = π²/8), attained by the rth periodic antiderivative of the alternating square wave sgn(sin nx).

**Problem.** Every 2π-periodic function f with ‖f⁽ʳ⁾‖<sub>∞</sub> ≤ 1 and no frequencies below n obeys the sharp Bohr–Favard inequality ‖f‖<sub>∞</sub> ≤ Kᵣ n⁻ʳ, and the exact worst-case uniform error and Kolmogorov (2n − 1)-width of the Sobolev ball W<sup>r</sup><sub>∞</sub> equal Kᵣ n⁻ʳ.

**How the definition helps.** Convolving f⁽ʳ⁾ with the rth Bernoulli kernel and subtracting the unique degree-(n − 1) trigonometric interpolant at the kernel's zeros yields an L¹-minimal error kernel whose integral is Kᵣ n⁻ʳ (our own). Testing against the periodic Euler spline (antiderivative of sgn(sin nx)) attains the bound sharply, fixing both the best constant and the Kolmogorov width (our own).

**Wikipedia:** [Bohr–Favard inequality](https://en.wikipedia.org/wiki/Bohr%E2%80%93Favard_inequality), [Favard constant](https://en.wikipedia.org/wiki/Favard_constant). It says: “The accepted form of the Bohr–Favard inequality is ‖f‖C ≤ K‖f⁽ʳ⁾‖C, with the best constant K = K(n, r). The Bohr–Favard inequality is closely connected with the inequality for the best approximations of a function and its rth derivative by trigonometric polynomials of an order at most n and with the notion of Kolmogorov's width”

**Sources:**

- J. Favard, Sur les meilleurs procédés d'approximation de certaines classes de fonctions par des polynomes trigonométriques (1937)

### Chebyshev rescaling bounds a polynomial everywhere from one large subset

**Remember:** Rearranging the small-value set E onto \[−1, 1\] makes Chebyshev Tₙ give the exact worst-case growth on \[−1, 1 + σ\].

*True by definition.* Rank \#13325. MSC 41A17 (Inequalities in approximation (Bernstein, Jackson, Nikol'ski?-type inequalities)), 41A10. arXiv math.CA. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The Remez extremal class πₙ(σ) consists of all real polynomials of degree at most n satisfying \|p(x)\| ≤ 1 on some measurable subset E ⊂ \[−1, 1 + σ\] of Lebesgue measure at least 2.

**Problem.** For every degree-n polynomial p bounded by 1 on a subset E ⊂ \[−1, 1 + σ\] of measure ≥ 2, max<sub>\[−1, 1+σ\]</sub> \|p(x)\| ≤ Tₙ(1 + σ), with sharp equality for the Chebyshev polynomial Tₙ when E = \[−1, 1\].

**How the definition helps.** Sliding the gaps outside E toward the right endpoint increases the nodal factors without shrinking \|E\|, reducing the extremal configuration to the single interval \[−1, 1\] (our own). Once \|p\| ≤ 1 on \[−1, 1\], Chebyshev's alternating extremal property immediately caps \|p(1 + σ)\| by Tₙ(1 + σ) (our own).

**Wikipedia:** [Remez inequality](https://en.wikipedia.org/wiki/Remez_inequality). It says: “In mathematics, the Remez inequality, discovered by the Soviet mathematician Evgeny Yakovlevich Remez (Remez 1936), gives a bound on the sup norms of certain polynomials, the bound being attained by the Chebyshev polynomials.”

**Sources:**

- P. Borwein and T. Erdélyi, Polynomials and Polynomial Inequalities (1995)
