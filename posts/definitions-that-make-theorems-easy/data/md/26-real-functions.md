### With Dedekind cuts, the least upper bound is a union

**Remember:** Define reals as downward-closed open subsets of ℚ ordered by inclusion, so any supremum is just a union.

*True by definition.* Rank \#18. MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line). arXiv math.CA. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A lower Dedekind cut is a nonempty proper subset of ℚ that contains every rational below each member and has no greatest member. In the cut construction, a real number is a lower Dedekind cut, and reals are ordered by inclusion. So an upper bound of a set of cuts is a cut that contains all of them.

**Problem.** Every non-empty set S of real numbers with an upper bound has a least upper bound, namely the union ⋃S of its cuts.

**How the definition helps.** Since the order is inclusion, the union contains every cut in S and lies inside every upper bound (our own). The union is nonempty, and it is proper because it lies inside a given upper bound (our own). Each member comes from a cut that supplies every smaller rational and a larger member (our own).

**Wikipedia:** [Construction of the real numbers](https://en.wikipedia.org/wiki/Construction_of_the_real_numbers), [Least-upper-bound property](https://en.wikipedia.org/wiki/Least-upper-bound_property). It says: “If a nonempty set S of real numbers has any upper bound in R, then it has a least upper bound in R that is equal to ⋃S.”

**Sources:** none listed.

### Uniform continuity makes continuous functions on closed intervals integrable

**Remember:** Requiring one δ across the whole domain bounds oscillation on every subinterval, giving integrability.

*True by definition. Confidence: medium.* Rank \#62. MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable), 26A42. arXiv math.CA. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A function f on D ⊆ ℝ is uniformly continuous if one δ works at every point. That is, for every ε &gt; 0 there is δ &gt; 0 with \|f(x) − f(y)\| &lt; ε whenever x, y ∈ D and \|x − y\| &lt; δ.

**Problem.** Every continuous function on a closed bounded interval \[a,b\] is Riemann integrable, in Darboux's form with upper and lower sums.

**How the definition helps.** One δ controls every piece of a partition at once. If all pieces are shorter than δ, the upper and lower sums differ by at most ε(b − a) (our own). Plain continuity gives a δ that depends on the point. The Heine–Cantor theorem supplies the single δ, since \[a,b\] is compact.

**Wikipedia:** [Uniform continuity](https://en.wikipedia.org/wiki/Uniform_continuity). It says: “The Darboux integrability of continuous functions follows almost immediately from this theorem.”

**Sources:**

- [E. Heine, Die Elemente der Functionenlehre, J. reine angew. Math. 74 (1872), 172–188, doi:10.1515/crll.1872.74.172](https://doi.org/10.1515/crll.1872.74.172)

### As a power series, exp carries its derivative and addition laws

**Remember:** Define exp(x) = ∑ xⁿ/n!, so termwise differentiation gives exp′ = exp and binomial expansion adds exponents.

*True by definition.* Rank \#107. MSC 26A09 (Elementary functions), 33B10. arXiv math.CA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Define exp(x) as the power series sum of xⁿ/n! over n ≥ 0, which converges absolutely for every real or complex x.

**Problem.** The exponential function satisfies exp′ = exp, exp(0) = 1 and exp(x+y) = exp(x)exp(y).

**How the definition helps.** Every law follows by manipulating the series term by term, which absolute convergence justifies. Termwise differentiation shifts the index and returns the same series, and only the constant term survives at zero (our own). The Cauchy product of exp(x) and exp(y) groups terms of total degree n into (x + y)ⁿ/n! by the binomial theorem.

**Wikipedia:** [Characterizations of the exponential function](https://en.wikipedia.org/wiki/Characterizations_of_the_exponential_function). It says: “In the sense of definition 2, the equation exp(x+y) = exp(x)exp(y) follows from the term-by-term manipulation of power series justified by uniform convergence, and the resulting equality of coefficients is just the Binomial theorem.”

**Sources:** none listed.

### Carathéodory's definition of the derivative gives a two-line chain rule

**Remember:** Write f(x) − f(a) = q(x)(x − a) with q continuous at a; avoiding division makes the chain rule two lines.

*True by definition.* Rank \#110. MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems). arXiv math.CA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Let f be a real function on an open interval containing a. Carathéodory calls f differentiable at a if f(x) − f(a) = q(x)(x − a) on the interval, for some function q continuous at a. The derivative is q(a), and q is the slope function of f at a.

**Problem.** If g is differentiable at a and f is differentiable at g(a), then f∘g is differentiable at a with derivative f′(g(a))g′(a).

**How the definition helps.** Factoring both increments gives f(g(x)) − f(g(a)) = q(g(x))r(x)(x − a), with q and r the slope functions of f and g (our own). The factor q(g(x))r(x) is continuous at a because g is, and its value there is f′(g(a))g′(a) (our own).

**Wikipedia:** [Chain rule](https://en.wikipedia.org/wiki/Chain_rule). It says: “Constantin Carathéodory's alternative definition of the differentiability of a function can be used to give an elegant proof of the chain rule.”

**Sources:**

- [Stephen Kuhn, The derivative à la Carathéodory, The American Mathematical Monthly 98 (1991) 40–44](https://doi.org/10.2307/2324035)

### Lim sup and lim inf always exist, so convergence means they agree

**Remember:** Tail suprema decrease and tail infima increase, so lim sup and lim inf always exist and match iff limits do.

*Makes the theorem clean to state or prove.* Rank \#152. MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 40A05. arXiv math.CA. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The limit superior of a sequence is the limit of the suprema of its tails, and the limit inferior is the limit of their infima. The suprema decrease, the infima increase, and every term lies between them, so both limits exist in the extended reals.

**Problem.** A sequence of extended reals converges exactly when its limit inferior equals its limit superior. Theorems such as Fatou’s lemma can be stated for sequences that need not converge.

**How the definition helps.** Each term lies between its tail infimum and tail supremum, so if both tend to the same value, the sequence is squeezed to it. Conversely, convergence eventually puts each tail inside any neighbourhood of the limit, so both tail limits equal it (our own). Fatou’s lemma uses these always-defined lower limits for nonnegative measurable functions (our own).

**Wikipedia:** [Limit inferior and limit superior](https://en.wikipedia.org/wiki/Limit_inferior_and_limit_superior). It says: “If the terms in the sequence are real numbers, the limit superior and limit inferior always exist, as the real numbers together with ±∞ (i.e. the extended real number line) are complete.”

**Sources:** none listed.

### As the area under 1/t, the logarithm turns products into sums

**Remember:** Define ln x = ∫₁ˣ dt/t; scale-invariance of dt/t turns products into sums and makes (ln x)′ = 1/x immediate.

*True by definition.* Rank \#165. MSC 26A09 (Elementary functions), 26A42. arXiv math.CA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The natural logarithm ln a, for a &gt; 0, is the area under the curve 1/t from 1 to a, counted negative when a &lt; 1.

**Problem.** For all positive x and y, ln(xy) = ln x + ln y. Also ln′(x) = 1/x, and ln is a bijection onto the real line.

**How the definition helps.** Stretching \[1, y\] by a factor x leaves the area under 1/t unchanged, so the piece of ln(xy) from x to xy equals ln y (our own). The fundamental theorem of calculus gives ln′(x) = 1/x &gt; 0, so ln is continuous and strictly increasing. Since ln(2ⁿ) = n ln 2 and ln 2 &gt; 0, ln is unbounded both ways (our own). So the intermediate value theorem gives every real value (our own).

**Wikipedia:** [Natural logarithm](https://en.wikipedia.org/wiki/Natural_logarithm), [Characterizations of the exponential function](https://en.wikipedia.org/wiki/Characterizations_of_the_exponential_function). It says: “The simplicity of this definition, which is matched in many other formulas involving the natural logarithm, leads to the term "natural".”

**Sources:**

- [R. P. Burn, Alphonse Antonio de Sarasa and logarithms, Historia Mathematica 28 (2001) 1–17](https://doi.org/10.1006/hmat.2000.2295)

### Landau O and o notation turns asymptotic bounds into routine algebra

**Remember:** Writing f = O(g) or o(g) hides constants and tiny remainders, turning asymptotic estimates into algebra.

*Makes the theorem clean to state or prove.* Rank \#663. MSC 26A12 (Rate of growth of functions, orders of infinity, slowly varying functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Near a limit point, f = O(g) means \|f\| ≤ C\|g\| for some constant C &gt; 0 on a neighborhood, and f = o(g) means f/g → 0. These symbols absorb unspecified bounded factors or vanishing error terms directly into equations.

**Problem.** Truncated Taylor series, limit compositions, and asymptotic expansions can be added, multiplied, and substituted without tracking explicit ε-δ error constants at every step.

**How the definition helps.** By hiding exact constants inside O(g) and vanishing ratios inside o(g), rules such as O(xᵐ)·O(xⁿ) = O(xᵐ⁺ⁿ) and o(g) + o(g) = o(g) make asymptotic manipulation algebraic (our own). The analytical work shifts to checking the base dominance relation once.

**Wikipedia:** [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation). It says: “In mathematical analysis, including calculus, big O notation bounds the error when truncating a power series and expresses the quality of approximation of a real or complex valued function by a simpler function.”

**Sources:**

- Edmund Landau, Handbuch der Lehre von der Verteilung der Primzahlen (1909)

### Epigraph intersections preserve convexity

**Remember:** A function is convex iff its epigraph {(x, t) : t ≥ f(x)} is convex, so pointwise suprema stay convex.

*True by definition.* Rank \#697. MSC 26A51 (Convexity of real functions in one variable, generalizations). arXiv math.CA. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A function is convex if its epigraph, the set of points on or above its graph, contains the segment between any two of its points.

**Problem.** On a common interval, the pointwise supremum of convex functions is convex if it is finite everywhere there.

**How the definition helps.** A point lies on or above the pointwise supremum of a family exactly when it lies on or above every member. So the epigraph of the supremum is the intersection of the epigraphs (our own). A segment between two points of the intersection lies in every epigraph, hence in the intersection (our own).

**nLab:** [convex function](https://ncatlab.org/nlab/show/convex+function). It says: “The pointwise maximum of two convex functions on D is again convex.”

**Paper or page:** [Pointwise Supremum of Family of Convex Real Functions is Convex](https://proofwiki.org/wiki/Pointwise_Supremum_of_Family_of_Convex_Real_Functions_is_Convex). It says: “Then f is convex.”

**Sources:** none listed.

### Darboux gaps split cleanly at any cut

**Remember:** Measure integrability by the Darboux oscillation gap ∑(sup f − inf f)Δx, which adds cleanly across any cut.

*True by definition.* Rank \#985. MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The oscillation of a bounded f on a piece of a partition of \[a,b\] is its supremum minus its infimum there. The Darboux gap of the partition adds each oscillation times the piece length. The function f is integrable when, for every ε &gt; 0, some partition makes this gap smaller than ε.

**Problem.** Let f be bounded on \[a, b\] and let c lie strictly between a and b. The function f is integrable on \[a, b\] exactly when it is integrable on \[a, c\] and on \[c, b\].

**How the definition helps.** A partition containing c splits into partitions of \[a, c\] and \[c, b\], and its gap is the sum of their gaps (our own). Adding the point c to a partition never increases its gap, so a small-gap partition of \[a, b\] gives small-gap partitions of both pieces (our own). Conversely, small-gap partitions of the two pieces combine to a small-gap partition of \[a, b\] (our own). Darboux and Riemann integrability agree (our own).

**Paper or page:** [Existence of Integral on Union of Adjacent Intervals](https://proofwiki.org/wiki/Existence_of_Integral_on_Union_of_Adjacent_Intervals). It says: “f is Darboux integrable on \[a, c\] and \[c, b\]”

**Sources:** none listed.

### Keeping endpoints makes nested closed intervals share a point

**Remember:** Closed intervals \[a, b\] keep their endpoints, trapping the supremum of left ends inside every nested interval.

*Rules out counterexamples.* Rank \#1715. MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line). arXiv math.CA. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A closed interval \[a, b\] keeps its endpoints: it contains every real x with a ≤ x ≤ b. Intervals are nested when each lies inside the one before.

**Problem.** Nested nonempty bounded closed intervals have a common point. If their lengths tend to zero, the common point is unique.

**How the definition helps.** Nesting puts every left endpoint at or below every right endpoint, so completeness gives the left endpoints a least upper bound s (our own). Each interval keeps its endpoints, and s lies between them, so s is in every interval (our own). Two distinct common points would keep every length at least their distance (our own). The open intervals (0, 1/n) show that endpoints matter: they have no common point (our own).

**Wikipedia:** [Nested intervals](https://en.wikipedia.org/wiki/Nested_intervals). It says: “Every interval in the sequence is contained in the previous one”

**Sources:** none listed.

### Radian measure makes the derivative of sine exactly cosine

**Remember:** Measure angles by arc length over radius, stripping away scale factors so (sin x)′ = cos x directly.

*Makes the theorem clean to state or prove.* Rank \#2080. MSC 26A09 (Elementary functions), 97I40, 97F70. arXiv math.CA, math.HO. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The radian measure of an oriented angle is its signed arc length on a circle divided by the radius. A full turn is 2π radians.

**Problem.** If x measures an angle in radians, the derivative of sin x is cos x. If x measures an angle in degrees, the derivative is (π/180) cos x, with cosine also evaluated in degrees.

**How the definition helps.** On the unit circle an angle of h radians cuts an arc of length h, and its height sin h is nearly as long. So the derivative of sine at 0, the limit of sin h/h, is 1 in radians by the triangle and sector bounds. The addition formula and (cos h − 1)/h → 0 move this to every x, giving cos x (our own). A degree increment is π/180 times a radian increment, so the chain rule gives the degree formula (our own).

**Wikipedia:** [Radian](https://en.wikipedia.org/wiki/Radian). It says: “For example, the use of radians leads to the simple limit formula lim (h→0) sin h / h = 1, which is the basis of many other identities in mathematics, including d/dx sin x = cos x”

**Sources:** none listed.

### Strict convexity makes minimizers unique

**Remember:** Forcing chords strictly above the graph lowers the midpoint of any two ties, making a minimizer unique.

*Rules out counterexamples.* Rank \#5718. MSC 26A51 (Convexity of real functions in one variable, generalizations). arXiv math.CA. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real function on an interval is strictly convex if each chord between two distinct graph points lies strictly above the graph between them.

**Problem.** A strictly convex function on an interval has at most one point where it attains its minimum.

**How the definition helps.** If two distinct points were both minimizers, the chord between them would be flat at the minimum value (our own). Strict convexity would then put the midpoint value strictly below the minimum, which is impossible (our own). Ordinary convexity allows several minimizers, as the constant zero function on \[0, 1\] shows (our own).

**Wikipedia:** [Convex function](https://en.wikipedia.org/wiki/Convex_function). It says: “A strictly convex function will have at most one global minimum.”

**Sources:** none listed.

### Logarithmic derivatives turn products into sums

**Remember:** Defining the logarithmic derivative as (ln \|f\|)′ = f′/f turns every product into a sum of derivatives.

*True by definition.* Rank \#5780. MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems). arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The logarithmic derivative of a differentiable real function f, at points where f is nonzero, is the derivative of ln \|f\|. By the chain rule it equals f′/f.

**Problem.** At a point where each of finitely many differentiable real factors is nonzero, their product has logarithmic derivative equal to the sum of theirs.

**How the definition helps.** Near the point, ln \|f₁ ⋯ fₙ\| = ln \|f₁\| + ⋯ + ln \|fₙ\| for the factors f₁, …, fₙ (our own). Differentiating that sum term by term gives the result, and the chain rule turns each term into f′/f (our own).

**Wikipedia:** [Logarithmic derivative](https://en.wikipedia.org/wiki/Logarithmic_derivative). It says: “the logarithmic derivative of a product is the sum of the logarithmic derivatives of the factors”

**Sources:** none listed.

### Disjoint jump intervals make monotone discontinuities countable

**Remember:** Each jump of a monotone function opens a disjoint rational-catching interval, so discontinuities are countable.

*True by definition.* Rank \#8987. MSC 26A48 (Monotonic functions, generalizations), 26A15. arXiv math.CA. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** At an interior point of the domain of a monotone real function, the jump interval is the open interval between the left limit and the right limit there.

**Problem.** A monotone real function on an interval has at most countably many interior discontinuities. Each occurs where the jump interval is nonempty.

**How the definition helps.** A monotone function is discontinuous at an interior point exactly when its jump interval there is nonempty. Monotonicity makes the jump intervals at different points disjoint. Disjoint nonempty open intervals each contain a different rational number, so there are at most countably many of them (our own).

**Wikipedia:** [Discontinuities of monotone functions](https://en.wikipedia.org/wiki/Discontinuities_of_monotone_functions). It says: “all discontinuities of such a (monotone) function are necessarily jump discontinuities and there are at most countably many of them.”

**Sources:** none listed.

### Reversing limits flips the sign, so interval additivity always holds

**Remember:** Set ∫<sub>b</sub><sup>a</sup> f = −∫<sub>a</sub><sup>b</sup> f and ∫<sub>a</sub><sup>a</sup> f = 0 so ∫<sub>a</sub><sup>b</sup> + ∫<sub>b</sub><sup>c</sup> = ∫<sub>a</sub><sup>c</sup> holds for any order of a, b, c.

*Makes the theorem clean to state or prove.* Rank \#9799. MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type), 26A06. arXiv math.CA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a &lt; b, the integral from b to a is minus the integral from a to b, and the integral from a to a is zero. This makes the integral signed, so going from a to b and back again gives zero.

**Problem.** If f is Riemann integrable on an interval, then ∫ᵤᵛ f + ∫ᵥʷ f = ∫ᵤʷ f for all points u, v, w of the interval, in any order. For continuous f, F(x) = ∫ₐˣ f has derivative f(x) at interior points on either side of a.

**How the definition helps.** With signs, each ordering of u, v and w is the ordered additivity rule after moving terms across the equality (our own). For x &lt; a, F(x) = −∫ₓᵃ f, so the fundamental theorem of calculus gives F′ = f on both sides of a (our own).

**Wikipedia:** [Integral](https://en.wikipedia.org/wiki/Integral). It says: “The first convention is necessary in consideration of taking integrals over subintervals of \[a, b\]; the second says that an integral taken over a degenerate interval, or a point, should be zero.”

**Sources:** none listed.

### The betweenness definition makes intersections of real intervals intervals

**Remember:** Define an interval as a subset of ℝ closed under betweenness, so any intersection stays an interval.

*True by definition. Confidence: medium.* Rank \#11841. MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 54F05. arXiv math.CA, math.GN. Level 1: early undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A subset of ℝ is an interval if it contains every real number between any two of its members.

**Problem.** The intersection of any family of real intervals is an interval.

**How the definition helps.** If two points belong to the intersection, each interval contains both points and hence every real number between them (our own). This verifies the interval condition, even when there are no two distinct points to test.

**Paper or page:** [Equivalence of Definitions of Real Interval](https://proofwiki.org/wiki/Equivalence_of_Definitions_of_Real_Interval). It says: “To prove the other direction, we distinguish according to if the subset is bounded on the left or on the right, and use the Continuum Property.”

**Sources:** none listed.

### Clockwise inner boundaries preserve Green’s theorem

**Remember:** Orient boundaries with the region on the left—clockwise around holes—so interior cuts cancel in Green's theorem.

*Rules out counterexamples.* Rank \#7459. MSC 26B20 (Integral formulas of real functions of several variables (Stokes, Gauss, Green, etc.)). arXiv math.CA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A boundary curve is positively oriented if walking along it keeps the region on your left. This sends you counterclockwise around the outer boundary and clockwise around each hole.

**Problem.** Let a bounded plane region have a boundary of finitely many disjoint, simple, piecewise smooth closed curves, oriented positively. For a vector field with continuous first derivatives near the closed region, the circulation around this boundary equals the area integral of the scalar curl.

**How the definition helps.** Cut the region into pieces without holes, and orient the boundary of each piece positively (our own). Green’s theorem holds on each piece, and each cut is walked once in each direction, so the cut integrals cancel (our own). With all circles counterclockwise it fails: on a ring around the origin, (−y, x)/(x² + y²) has zero curl, but each circle has circulation 2π (our own).

**Wikipedia:** [Green's theorem](https://en.wikipedia.org/wiki/Green%27s_theorem). It says: “where the path of integration along C is counterclockwise.”

**Sources:**

- [Gilbert Strang and Edwin Herman, Calculus Volume 3, OpenStax (2016), §6.4.](https://openstax.org/books/calculus-volume-3/pages/6-4-greens-theorem)

### Degree-k homogeneity proves Euler's derivative identity in one line

**Remember:** Defining f(tx) = tᵏf(x) turns scaling symmetry into Euler's identity x·∇f = kf by one t-derivative.

*True by definition.* Rank \#9055. MSC 26B40 (Representation and superposition of functions), 26B05, 00A69. arXiv math.CA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A function f on an open cone in ℝⁿ is positively homogeneous of degree k if f(tx) = tᵏf(x) for every scalar t &gt; 0 and every x in the cone.

**Problem.** Euler's homogeneous function theorem: a continuously differentiable function on an open cone is positively homogeneous of degree k if and only if x·∇f(x) = kf(x) everywhere.

**How the definition helps.** Differentiating f(tx) = tᵏf(x) with respect to t at t = 1 gives x·∇f(x) = kf(x) in one application of the chain rule (our own). Conversely, the PDE makes t⁻ᵏf(tx) have zero t-derivative, so it is constant in t (our own).

**Wikipedia:** [Homogeneous function](https://en.wikipedia.org/wiki/Homogeneous_function). It says: “Euler's homogeneous function theorem is a characterization of positively homogeneous differentiable functions, which may be considered as the fundamental theorem on homogeneous functions.”

**Sources:**

- Tom M. Apostol, Mathematical Analysis, 2nd ed. (1974)

### Unit speed makes acceleration perpendicular to velocity

**Remember:** Parametrize a curve by arc length so ‖γ′(s)‖² = 1; differentiating gives γ′·γ″ = 0 immediately.

*True by definition.* Rank \#10998. MSC 26B12 (Calculus of vector functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A curve γ is parametrized by arc length if it has unit speed, that is, ‖γ′(s)‖ = 1 at every s. Then the part of the curve over each parameter interval \[s, t\] has length t − s.

**Problem.** When a twice continuously differentiable curve is parametrized by arc length, its acceleration is perpendicular to its velocity.

**How the definition helps.** Unit speed says γ′ · γ′ = 1, and differentiating gives 2γ′ · γ″ = 0, so acceleration is perpendicular to velocity (our own). Every regular curve can be reparametrized this way, since arc length has derivative equal to the speed (our own).

**Wikipedia:** [Differentiable curve](https://en.wikipedia.org/wiki/Differentiable_curve). It says: “is at a constant unit speed.”

**Sources:** none listed.

### Setting t = tan(x/2) turns every trig-rational integral into a rational function

**Remember:** Stereographic projection t = tan(x/2) writes sin x, cos x, and dx rationally in t, reducing trig integrals to algebra.

*True by definition.* Rank \#4126. MSC 26C15 (Real rational functions), 26A36. arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The tangent half-angle substitution sets t = tan(x/2) on (−π, π), giving sin x = 2t/(1 + t²), cos x = (1 − t²)/(1 + t²), and dx = 2 dt/(1 + t²)—the stereographic projection of the unit circle onto ℝ.

**Problem.** Every integral ∫ R(sin x, cos x) dx of a rational function of sine and cosine converts into the integral of a real rational function of t, hence always admits an elementary antiderivative via partial fractions.

**How the definition helps.** Because the circle x² + y² = 1 is a rational curve parametrized by lines through (−1, 0) of slope t = tan(x/2), all three ingredients sin x, cos x, and dx become rational functions of t simultaneously (our own). Once rational, partial fraction decomposition finishes the integration mechanically (our own).

**Wikipedia:** [Tangent half-angle substitution](https://en.wikipedia.org/wiki/Tangent_half-angle_substitution). It says: “The tangent half-angle substitution is a change of variables used for evaluating integrals, which converts a rational function of trigonometric functions of x into an ordinary rational function of t by setting t=tan⁡x2. This is the one-dimensional stereographic projection of the unit circle parametrized by angle measure onto the real line.”

**Sources:**

- M. Spivak, Calculus (4th ed., 2008)

### Partial fractions reduce every rational integral to elementary terms

**Remember:** Decomposing P/Q into irreducible prime-power denominators reduces every rational integral to logs and arctan.

*True by definition.* Rank \#7537. MSC 26C15 (Real rational functions), 26A36. arXiv math.CA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The partial fraction decomposition of a real rational function P/Q writes it as a polynomial plus a finite sum of terms whose denominators are powers of distinct linear and irreducible quadratic factors of Q, with numerators of smaller degree.

**Problem.** Every real rational function has an elementary antiderivative built from rational functions, logarithms, and arctangents.

**How the definition helps.** Splitting Q into its irreducible real factors breaks P/Q into simple atoms A/(x − r)ᵏ and (Bx + C)/((x − u)² + v²)ᵏ, each of which integrates directly into powers, logs, or arctangents (our own). The algebraic work sits in Euclidean division and Bézout's identity (our own).

**Wikipedia:** [Partial fraction decomposition](https://en.wikipedia.org/wiki/Partial_fraction_decomposition). It says: “The importance of the partial fraction decomposition lies in the fact that it provides algorithms for various computations with rational functions, including the explicit computation of antiderivatives”

**Sources:**

- Michael Spivak, Calculus, 4th ed. (2008)

### Derivatives lower polynomial root multiplicity by one

**Remember:** Defining root multiplicity as the order of the first nonzero derivative shifts every multiplicity down by one.

*True by definition.* Rank \#9868. MSC 26C05 (Real polynomials: analytic properties, etc.). arXiv math.CA. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The multiplicity of a root a of a nonzero real polynomial p is the order of the first derivative of p that is not zero at a. So multiplicity k means that p and its derivatives up to order k − 1 are zero at a, and the k-th derivative is not.

**Problem.** Differentiating a nonzero real polynomial lowers the multiplicity of each root by one. A root of multiplicity one is no longer a root.

**How the definition helps.** The derivatives of p′ at a are those of p shifted one place, so the first nonzero one comes one order earlier (our own). Multiplicity one means p′(a) ≠ 0, so a is no longer a root. Taylor’s formula for polynomials shows that this count equals the number of factors x − a (our own).

**Wikipedia:** [Multiplicity (mathematics)](https://en.wikipedia.org/wiki/Multiplicity_%28mathematics%29). It says: “If a is a root of multiplicity k of a polynomial, then it is a root of multiplicity k − 1 of the derivative”

**Sources:** none listed.

### Odd root multiplicity makes a real polynomial cross the axis

**Remember:** Factoring P(x) = (x − a)<sup>m</sup> Q(x) with Q(a) ≠ 0 makes sign change across a depend solely on odd m.

*True by definition.* Rank \#10484. MSC 26C05 (Real polynomials: analytic properties, etc.). arXiv math.CA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The multiplicity of a real root a of a nonzero real polynomial P is the largest m with P(x) = (x − a)ᵐQ(x) for some polynomial Q.

**Problem.** A nonzero real polynomial changes sign across a real root exactly when that root has odd multiplicity.

**How the definition helps.** Because m is the largest, Q(a) ≠ 0, so by continuity Q keeps one sign near a (our own). So near a, P has the sign of (x − a)ᵐ times a fixed sign, and (x − a)ᵐ changes sign at a exactly when m is odd (our own). The root 0 of x² is a root where the graph does not cross (our own).

**Wikipedia:** [Multiplicity (mathematics)](https://en.wikipedia.org/wiki/Multiplicity_%28mathematics%29). It says: “The graph traverses the x-axis at roots of odd multiplicity and does not traverse it at roots of even multiplicity”

**Sources:** none listed.

### The convex unit ball keeps Minkowski's triangle inequality

**Remember:** For p ≥ 1, defining ‖x‖ₚ as the gauge of the convex unit ball ∑\|yᵢ\|ᵖ ≤ 1 yields the triangle inequality.

*Rules out counterexamples.* Rank \#743. MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For p ≥ 1, let B be the set of vectors x with ∑\|xᵢ\|ᵖ ≤ 1, the unit ball. The p-norm ‖x‖ of a vector x is the infimum of the s &gt; 0 with x in sB, the ball scaled by s. This infimum equals (∑\|xᵢ\|ᵖ)¹⁄ᵖ.

**Problem.** For finite vectors and p ≥ 1, the p-norm of a sum is at most the sum of the two p-norms.

**How the definition helps.** The ball B is convex, because t ↦ \|t\|ᵖ is convex for p ≥ 1 (our own). For nonzero x and y, x + y is (‖x‖ + ‖y‖) times a weighted average of x/‖x‖ and y/‖y‖, and convexity keeps that average in B (our own). At p = ½ the ball is not convex: the two coordinate vectors in the plane have length one, but their sum has length four (our own).

**nLab:** [p-norm](https://ncatlab.org/nlab/show/p-norm). It says: “For 0 ≤ p &lt; 1 one may still make sense of the formulas that define p-norms for p ≥ 1 (see at Generalizations below), but the resulting concepts are no longer genuine norms.”

**Sources:** none listed.

### Summation by parts turns Dirichlet and Abel tests into telescoping bounds

**Remember:** Rewriting bₙ as Bₙ − Bₙ₋₁ shifts differences onto aₙ, turning weighted series into bounded sums.

*True by definition.* Rank \#1329. MSC 26D15 (Inequalities for sums, series and integrals), 40A05, 39A12. arXiv math.CA, math.NA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given sequences (aₙ) and (bₙ) with partial sums Bₙ = ∑<sub>k=0</sub><sup>n</sup> bₖ, summation by parts (the Abel transformation) writes ∑<sub>n=0</sub><sup>N</sup> aₙbₙ = a<sub>N</sub> B<sub>N</sub> − ∑<sub>n=0</sub><sup>N−1</sup> (aₙ₊₁ − aₙ)Bₙ. It is the discrete counterpart of integration by parts.

**Problem.** Dirichlet's test: if (Bₙ) is bounded and (aₙ) decreases monotonically to 0, then ∑ aₙbₙ converges. Abel's test: if ∑ bₙ converges and (aₙ) is bounded and monotone, then ∑ aₙbₙ converges.

**How the definition helps.** Replacing bₙ by Bₙ − Bₙ₋₁ pairs bounded partial sums Bₙ with nonnegative monotone steps aₙ − aₙ₊₁ whose sum telescopes to a₀ − a<sub>N</sub> (our own). Absolute convergence of ∑ \|aₙ₊₁ − aₙ\|\|Bₙ\| then follows in one bound (our own).

**Wikipedia:** [Summation by parts](https://en.wikipedia.org/wiki/Summation_by_parts). It says: “Summation by parts is frequently used to prove Abel's theorem and Dirichlet's test.”

**Sources:**

- Niels Henrik Abel, Untersuchungen über die Reihe 1 + (m/1)x + ..., J. Reine Angew. Math. 1 (1826), 311–339

### Tangent lines give Bernoulli's inequality for all real exponents

**Remember:** Convexity of (1 + x)<sup>r</sup> above its tangent line 1 + rx at x = 0 proves Bernoulli's inequality in one line.

*True by definition.* Rank \#4881. MSC 26D07 (Inequalities involving other types of functions), 26A51. arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A differentiable function f on an open interval is convex when its graph lies above every tangent line: f(y) ≥ f(x) + f′(x)(y − x) for all x, y there. It is concave when its graph lies below every tangent line.

**Problem.** For x &gt; −1 and r ≥ 1, the rth power of 1 + x is at least 1 + rx. For 0 &lt; r &lt; 1, the inequality reverses.

**How the definition helps.** The tangent line to (1 + x)ʳ at x = 0 is 1 + rx, so the inequality is the tangent-line test at zero (our own). On x &gt; −1 the second derivative r(r − 1)(1 + x)ʳ⁻² is ≥ 0 for r ≥ 1 and ≤ 0 for 0 &lt; r &lt; 1, which fixes the direction (our own).

**Wikipedia:** [Bernoulli's inequality](https://en.wikipedia.org/wiki/Bernoulli%27s_inequality). It says: “(1 + x)ʳ ≥ 1 + rx for every real number r ≥ 1 and x ≥ −1”

**Sources:** none listed.

### Concavity of sine on \[0, π/2\] traps sin x above its chord (2/π)x

**Remember:** Concavity of sin x on \[0, π/2\] places it between its secant chord (2/π)x and its tangent x, giving Jordan's bound.

*True by definition.* Rank \#6462. MSC 26D05 (Inequalities for trigonometric functions and polynomials), 26A51. arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A twice-differentiable function f on \[a, b\] with f″ ≤ 0 is concave, so its graph lies above every secant chord and below every tangent line on \[a, b\].

**Problem.** For every x ∈ \[0, π/2\], Jordan's inequality gives (2/π) x ≤ sin x ≤ x, which bounds ∫₀<sup>π</sup> exp(−R sin θ) dθ ≤ π/R to prove Jordan's lemma in contour integration.

**How the definition helps.** Because (sin x)″ = −sin x ≤ 0 on \[0, π/2\], the chord joining (0, 0) to (π/2, 1) has slope 2/π and stays beneath sin x, while the tangent at 0 stays above it—making both inequalities immediate (our own). The exponential contour integral then splits at π/2 and evaluates in closed form (our own).

**Wikipedia:** [Jordan's inequality](https://en.wikipedia.org/wiki/Jordan%27s_inequality). It says: “In mathematics, Jordan's inequality, named after Camille Jordan, states that 2πx≤sin⁡(x)≤x for x∈\[0,π2\].”

**Sources:**

- D. S. Mitrinović, Analytic Inequalities (1970)

### Pairwise covariance proves Chebyshev’s sum inequality

**Remember:** Writing covariance as ½ average of (aᵢ − aⱼ)(bᵢ − bⱼ) makes similarly ordered sums nonnegative on sight.

*True by definition.* Rank \#12080. MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The covariance of two lists a and b of length n is half the average, over all n² ordered pairs (i, j), of (aᵢ − aⱼ)(bᵢ − bⱼ). It equals the mean of the products aᵢbᵢ minus the product of the means.

**Problem.** If two real lists are both sorted in decreasing order, their covariance is at least zero. That is, the mean of their termwise products is at least the product of their means.

**How the definition helps.** When both lists are sorted the same way, each product (aᵢ − aⱼ)(bᵢ − bⱼ) is ≥ 0, so the covariance is ≥ 0 (our own). Expanding the pairwise sum gives the second form, which is the inequality (our own).

**Paper or page:** [Chebyshev's Sum Inequality/Discrete](https://proofwiki.org/wiki/Chebyshev's_Sum_Inequality/Discrete). It says: “Then: (1/n) ∑ₖ₌₁ⁿ aₖbₖ ≥ ((1/n) ∑ₖ₌₁ⁿ aₖ)((1/n) ∑ₖ₌₁ⁿ bₖ)”

**Sources:** none listed.

### Logarithmic averaging gives the arithmetic–geometric mean inequality

**Remember:** Writing the geometric mean as exp of the weighted log average turns AM–GM into Jensen for exp.

*True by definition.* Rank \#1026. MSC 26E60 (Means), 26D15. arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For positive inputs and positive weights that sum to one, the weighted geometric mean is the exponential of the weighted average of the logarithms. It equals the product of the inputs raised to their weights (our own).

**Problem.** The weighted arithmetic mean is at least the weighted geometric mean for the same positive inputs and weights. Equality holds exactly when all inputs are equal.

**How the definition helps.** With yᵢ = log xᵢ, the claim says that exp of an average is at most the average of exp, which is Jensen’s inequality for the strictly convex exponential (our own). Strict convexity gives equality only when all yᵢ, hence all inputs, are equal (our own).

**Wikipedia:** [Geometric mean](https://en.wikipedia.org/wiki/Geometric_mean). It says: “The geometric mean can also be expressed as the exponential of the arithmetic mean of logarithms.”

**Sources:**

- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### With M₀ the geometric mean, power means form one monotone family

**Remember:** Fill the p = 0 gap of the p-th power mean Mₚ with the geometric mean so Mₚ increases smoothly for all real p.

*Makes the theorem clean to state or prove.* Rank \#5840. MSC 26E60 (Means), 26D15. arXiv math.CA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For positive x₁, …, xₙ and real p ≠ 0, the power mean Mₚ is the p-th root of the average of the p-th powers. Set M₀ to the geometric mean, the limit of Mₚ as p → 0, and M₊∞ and M₋∞ to the maximum and the minimum.

**Problem.** The power mean inequality says that the p-th power mean is at most the q-th power mean whenever p &lt; q. For p in {−1, 0, 1} it gives harmonic ≤ geometric ≤ arithmetic.

**How the definition helps.** With the missing exponents filled by limits, one monotone statement covers every exponent (our own). Jensen’s inequality gives Mₚ ≤ M<sub>q</sub> for nonzero p &lt; q, and the cases with 0 or ±∞ follow by taking limits (our own). L’Hôpital’s rule on log Mₚ at p = 0 gives the average logarithm (our own).

**Wikipedia:** [Generalized mean](https://en.wikipedia.org/wiki/Generalized_mean). It says: “For p = 0 we set it equal to the geometric mean (which is the limit of means with exponents approaching zero, as proved below)”

**Sources:** none listed.

### Equicontinuity lets Arzelà–Ascoli extract uniformly convergent subsequences

**Remember:** Sharing one δ across an entire family prevents runaway oscillation, giving compactness in C(K).

*Makes the theorem clean to state or prove.* Rank \#207. MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable), 46E15, 46A20. arXiv math.CA, math.FA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A family F of real functions on a metric space X is equicontinuous at x if every ε &gt; 0 has a single δ &gt; 0 making \|f(y) − f(x)\| &lt; ε for every f ∈ F whenever d(y, x) &lt; δ.

**Problem.** Arzelà–Ascoli theorem: a subset of C(K) on a compact metric space K is relatively compact in the uniform norm if and only if it is pointwise bounded and equicontinuous.

**How the definition helps.** Pointwise boundedness extracts a subsequence converging on a countable dense subset by diagonalization, and the shared δ transfers convergence from that finite ε-net to all of K uniformly (our own).

**Wikipedia:** [Equicontinuity](https://en.wikipedia.org/wiki/Equicontinuity). It says: “Equicontinuity appears in the formulation of Ascoli's theorem, which states that a subset of C(X), the space of continuous functions on a compact Hausdorff space X, is compact if and only if it is closed, pointwise bounded and equicontinuous.”

**Sources:**

- Walter Rudin, Principles of Mathematical Analysis, 3rd ed. (1976)

### Absolute continuity excludes the Cantor function and rescues the FTC

**Remember:** Bounding ∑\|f(yᵢ) − f(xᵢ)\| on disjoint intervals of tiny total length kills null-set jumps like Cantor's.

*Makes the theorem clean to state or prove.* Rank \#287. MSC 26A46 (Absolutely continuous real functions in one variable), 26A42, 28A15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A function f on \[a,b\] is absolutely continuous if intervals of small total length always give small total change in f. Precisely, for every ε &gt; 0 there is δ &gt; 0 such that Σ\|f(yᵢ) − f(xᵢ)\| &lt; ε for every finite family of disjoint subintervals (xᵢ, yᵢ) with Σ(yᵢ − xᵢ) &lt; δ.

**Problem.** If f is absolutely continuous on \[a,b\], then f′ exists almost everywhere. For every x in \[a,b\], f(x) = f(a) + ∫ₐˣ f′(t) dt.

**How the definition helps.** An absolutely continuous f has bounded variation, so Lebesgue’s theorem on monotone functions gives f′ almost everywhere, and f′ is integrable (our own). The difference f(x) − ∫ₐˣ f′ is absolutely continuous with derivative zero almost everywhere, and absolute continuity forces such a function to be constant (our own). The Cantor function shows the need: it rises by one across intervals of total length tending to zero, though its derivative is zero almost everywhere (our own).

**Wikipedia:** [Absolute continuity](https://en.wikipedia.org/wiki/Absolute_continuity), [Cantor function](https://en.wikipedia.org/wiki/Cantor_function). It says: “The notion of absolute continuity allows one to generalize the fundamental theorem of calculus, originally in the framework of Riemann integration, to Lebesgue integration.”

**Sources:** none listed.

### Closed sublevel sets guarantee minima on compact domains

**Remember:** Lower semicontinuity makes every sublevel {f ≤ t} closed, so nested compact sublevels trap a minimizer.

*True by definition. Confidence: medium.* Rank \#390. MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable). arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A real function is lower semicontinuous if each sublevel set {x : f(x) ≤ t}, the points where f is at most t, is closed.

**Problem.** A real-valued lower semicontinuous function on a nonempty compact interval attains its minimum.

**How the definition helps.** In a compact interval, nested nonempty closed sets have a common point (our own). Let m be the infimum: the sets {f ≤ m + 1/n} are nonempty, closed and nested, so a common point attains m (our own). If m were −∞, the sets {f ≤ −n} would share a point where f has no real value (our own).

**nLab:** [semicontinuous map](https://ncatlab.org/nlab/show/semicontinuous+map). It says: “for each y ∈ U, f(y) &gt; a.”

**Sources:** none listed.

### Quotienting by null sequences makes the Cauchy reals a field

**Remember:** Mod out rational Cauchy sequences by null sequences so nonzero classes avoid 0 eventually and invert cleanly.

*True by definition.* Rank \#523. MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 12J15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Cauchy reals are the quotient of the ring of rational Cauchy sequences, with termwise operations, by the null sequences, those tending to zero. In the quotient, changing finitely many terms of a sequence does not change its class.

**Problem.** The Cauchy reals form a field under termwise operations on representatives.

**How the definition helps.** A nonzero class eventually stays a fixed distance from zero, so after changing finitely many terms its reciprocals form a Cauchy sequence (our own). Their product with the original sequence eventually equals one, which gives an inverse in the quotient (our own). The ring laws pass to the quotient because the null sequences form an ideal (our own).

**Paper or page:** [Quotient Ring of Cauchy Sequences is Division Ring/Corollary 1](https://proofwiki.org/wiki/Quotient_Ring_of_Cauchy_Sequences_is_Division_Ring/Corollary_1). It says: “Then the quotient ring 𝒞 / 𝒩 is a field.”

**Sources:** none listed.

### The Henstock–Kurzweil gauge integral makes every derivative integrable

**Remember:** Let mesh δ(t) &gt; 0 vary with each tag t, matching the pointwise derivative error so every F′ integrates to ΔF.

*Makes the theorem clean to state or prove.* Rank \#556. MSC 26A39 (Denjoy and Perron integrals, other special integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A gauge δ gives each point of \[a, b\] a positive radius. A tagged partition is δ-fine if each piece lies in (t − δ(t), t + δ(t)) for its tag t, a point of that piece. The Henstock integral is I if for every ε &gt; 0 some gauge makes every δ-fine Riemann sum lie within ε of I.

**Problem.** If f is differentiable on \[a, b\], then f′ is Henstock integrable and its integral from a to b is f(b) − f(a). No further hypothesis on f′ is needed.

**How the definition helps.** Differentiability lets the gauge be chosen point by point, so that \|f(v) − f(u) − f′(t)(v − u)\| ≤ ε(v − u) for every piece \[u, v\] with tag t inside (t − δ(t), t + δ(t)) (our own). Summing these, the Riemann sum for f′ differs from the telescoping sum f(b) − f(a) by at most ε(b − a) (our own). Cousin’s lemma gives a δ-fine partition for every gauge (our own).

**nLab:** [Henstock integral](https://ncatlab.org/nlab/show/Henstock+integral). It says: “The Henstock integral satisfies a very nice form of the fundamental theorem of calculus”

**Sources:**

- [Ralph Henstock, Definitions of Riemann type of the variational integrals, Proc. London Math. Soc. (3) 11 (1961) 402–418](https://doi.org/10.1112/plms/s3-11.1.402)

### Bounded variation splits into two monotone functions, bounding discontinuities

**Remember:** A BV function is a difference of two monotone functions, so its discontinuities are countable at once.

*True by definition.* Rank \#851. MSC 26A45 (Functions of bounded variation, generalizations), 26A48. arXiv math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** On a compact interval, a function of bounded variation is a difference of two bounded monotone functions. This is equivalent to the usual finite bound on Σ\|f(xᵢ) − f(xᵢ₋₁)\| over all partitions.

**Problem.** A function of bounded variation on a compact interval has at most countably many discontinuities.

**How the definition helps.** Each monotone part has at most countably many jumps, and f is continuous wherever both parts are, so f has at most countably many discontinuities (our own). The work lies in Jordan's decomposition, which builds the monotone parts from the variation of f on \[a, x\] (our own).

**Wikipedia:** [Bounded variation](https://en.wikipedia.org/wiki/Bounded_variation). It says: “In particular, a BV function may have discontinuities, but at most countably many.”

**Sources:** none listed.

### Allowing infinite values makes the monotone convergence theorem statable

**Remember:** Adjoin +∞ to \[0, ∞) with 0·∞ = 0 so every increasing nonnegative sequence and integral always has a limit.

*Makes the theorem clean to state or prove.* Rank \#1489. MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 28A25. arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The extended nonnegative reals \[0, +∞\] add +∞ to the nonnegative reals, so that every increasing sequence has a limit, its supremum (our own). Measure theory sets 0 · ∞ = 0.

**Problem.** For an increasing sequence of measurable functions with values in \[0, +∞\], the integral of the limit equals the limit of the integrals.

**How the definition helps.** Both the limit of the functions and the limit of their integrals then exist, possibly +∞, so the equation makes sense for every such sequence (our own). The proof that the two sides agree approximates from below by nonnegative simple functions (our own).

**Wikipedia:** [Extended real number line](https://en.wikipedia.org/wiki/Extended_real_number_line). It says: “Without allowing functions to take on infinite values, such essential results as the monotone convergence theorem and the dominated convergence theorem would not make sense.”

**Sources:** none listed.

### Singular functions isolate the continuous non-integral part of monotone maps

**Remember:** A continuous nonconstant map with f′ = 0 a.e. isolates the devil's staircase piece of Lebesgue decomposition.

*Rules out counterexamples.* Rank \#2294. MSC 26A30 (Singular functions, Cantor functions, functions with other special properties). arXiv math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A real function on \[a, b\] is singular if it is continuous and nonconstant yet its derivative exists and equals zero almost everywhere.

**Problem.** Lebesgue's decomposition splits every monotone function into an absolutely continuous integral, a jump function, and a singular part; the Cantor function shows the singular part is genuinely nonempty.

**How the definition helps.** Naming the continuous f′ = 0 a.e. class cleanly separates the Cantor devil's staircase from jump discontinuities and Lebesgue integrals (our own). On the ternary Cantor set of measure zero, the Cantor function climbs from 0 to 1 while staying flat on every complementary interval (our own).

**Wikipedia:** [Singular function](https://en.wikipedia.org/wiki/Singular_function). It says: “f is continuous on \[a, b\]. there exists a set N of measure 0 such that for all x outside of N, the derivative f ′(x) exists and is zero; that is, the derivative of f vanishes almost everywhere. f is non-constant on \[a, b\].”

**Sources:**

- H. L. Royden and P. M. Fitzpatrick, Real Analysis, 4th ed. (2010)

### Log-convexity singles out the gamma function among factorial extensions

**Remember:** Requiring log f to be convex pins f(x + 1) = x f(x) and f(1) = 1 uniquely to the gamma function.

*Rules out counterexamples. Confidence: medium.* Rank \#2354. MSC 26A51 (Convexity of real functions in one variable, generalizations), 33B15, 39B22. arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A positive function f on an interval is log-convex if log f is convex, so the chord slopes of log f increase from left to right.

**Problem.** The gamma function is the only positive function f on x &gt; 0 with three properties. The properties are f(1) = 1, f(x + 1) = x·f(x), and f is log-convex.

**How the definition helps.** The recurrence fixes the chord slopes of log f between integers: log(n−1) on \[n−1, n\] and log n on \[n, n+1\] (our own). Log-convexity traps the slope on \[n, n+x\] between them, so (n−1)ˣ ≤ f(n+x)/f(n) ≤ nˣ for 0 &lt; x ≤ 1 (our own). The recurrence writes the middle as f(x) times a known factor, and the ratio of the bounds tends to one, so f(x) is determined (our own). The gamma function satisfies all three conditions, so it is the only such function (our own).

**Wikipedia:** [Bohr–Mollerup theorem](https://en.wikipedia.org/wiki/Bohr%E2%80%93Mollerup_theorem). It says: “Therefore, there is no other function defined on x &gt; 0 with all the properties assigned to Γ(x).”

**Sources:** none listed.

### Sharkovskii's ordering turns interval period-forcing into one total order

**Remember:** Ordering ℕ as odd multiples 2<sup>k</sup>(2m+1) then descending powers of 2 turns interval period-forcing into one chain.

*Makes the theorem clean to state or prove.* Rank \#2882. MSC 26A18 (Iteration of real functions in one variable), 37E05. arXiv math.CA, math.DS. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Sharkovskii ordering totally orders the positive integers by listing odd integers 3, 5, 7, … first, then 2 times odd integers ≥ 3, then 4 times them, and so on for every power of 2, finishing with the descending powers of two …, 8, 4, 2, 1.

**Problem.** If a continuous map f : ℝ → ℝ has a periodic point of least period m, and m precedes n in the Sharkovskii ordering, then f also has a periodic point of least period n; in particular, period 3 forces every period.

**How the definition helps.** Packaging all odd-times-power-of-2 priorities into one linear order compresses the entire hierarchy of forced periods—and its sharp converse that every upper set arises—into a single monotonicity statement (our own). The hard work is tracking interval coverings along periodic orbits using the intermediate value theorem to build transition graphs with cycles of every trailing length (our own).

**Wikipedia:** [Sharkovskii's theorem](https://en.wikipedia.org/wiki/Sharkovskii%27s_theorem). It says: “Sharkovskii's theorem states that if f has a periodic point of least period m, and m precedes n in the above ordering, then f has also a periodic point of least period n.”

**Sources:**

- A. N. Sharkovsky, Coexistence of cycles of a continuous map of the line into itself, Ukr. Mat. Zh. 16 (1964) 61–71

### Oscillation shows that continuity points form a G-delta set

**Remember:** Pointwise oscillation ω(x) &lt; 1/n defines open sets whose countable intersection is exactly the continuity set.

*Makes the theorem clean to state or prove.* Rank \#3407. MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable), 26A21. arXiv math.CA, math.GN. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The oscillation of f at x is the limit, as r → 0, of the spread of f on (x − r, x + r). The spread of f on a set is the supremum of \|f(u) − f(v)\| over u, v in the set, and it may be +∞.

**Problem.** For any function f on the real line, the set of points where f is continuous is a countable intersection of open sets. So no function is continuous exactly at the rational numbers.

**How the definition helps.** A function is continuous at x exactly when its oscillation at x is zero. The set where the oscillation is less than 1/n is open, and the continuity points are the intersection of these sets over all n. The rationals are not such an intersection, by the Baire category theorem (our own).

**Wikipedia:** [Oscillation (mathematics)](https://en.wikipedia.org/wiki/Oscillation_%28mathematics%29). It says: “the continuous points are the intersection of the sets where the oscillation is less than ε (hence a Gδ set) – and gives a very quick proof of one direction of the Lebesgue integrability condition.”

**Sources:** none listed.

### Hölder exponents stratify continuity and force constancy above one

**Remember:** Bounding \|f(x) − f(y)\| ≤ C\|x − y\|<sup>α</sup> interpolates continuous to Lipschitz and kills nonconstants for α &gt; 1.

*True by definition.* Rank \#3489. MSC 26A16 (Lipschitz (Hölder) classes). arXiv math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A function f on Ω ⊆ ℝⁿ is α-Hölder continuous (α &gt; 0) if there is C ≥ 0 with \|f(x) − f(y)\| ≤ C‖x − y‖<sup>α</sup> for all x, y ∈ Ω.

**Problem.** Every α-Hölder function is uniformly continuous; α = 1 is Lipschitz continuity; and on an interval, any α-Hölder function with α &gt; 1 is constant.

**How the definition helps.** Dividing by \|x − y\| gives \|f(x) − f(y)\|/\|x − y\| ≤ C\|x − y\|<sup>(α−1)</sup> → 0 as y → x when α &gt; 1, so f′ ≡ 0 everywhere and f is constant (our own). For 0 &lt; α ≤ 1, the power modulus yields a nested scale of Banach spaces (our own).

**Wikipedia:** [Hölder condition](https://en.wikipedia.org/wiki/H%C3%B6lder_condition). It says: “A function on an interval satisfying the condition with α&gt;1 is constant (see proof below). If α=1, then the function satisfies a Lipschitz condition. For any α&gt;0, the condition implies the function is uniformly continuous.”

**Sources:**

- Lawrence C. Evans, Partial Differential Equations, 2nd ed. (2010)

### Distance cones extend any Lipschitz function

**Remember:** The McShane infimum inf<sub>a</sub> (f(a) + L\|x − a\|) extends any L-Lipschitz map with the exact same constant.

*True by definition.* Rank \#5123. MSC 26A16 (Lipschitz (Hölder) classes). arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let f on a set A satisfy \|f(a) − f(b)\| ≤ L\|a − b\|. Its McShane extension is F(x) = inf over a in A of f(a) + L\|x − a\|, the lowest of the slope-L cones above the known values.

**Problem.** Let f be a real function on a nonempty subset A of the line with \|f(a) − f(b)\| ≤ L\|a − b\|. Its McShane extension agrees with f on A and satisfies the same bound on the whole line.

**How the definition helps.** Each cone x ↦ f(a) + L\|x − a\| changes by at most L times the change in x, and a finite infimum of such functions keeps this bound (our own). The infimum is finite because each cone lies above f(b) − L\|x − b\| for a fixed b in A (our own). At a point x of A the infimum is f(x), attained at a = x (our own).

**nLab:** [Lipschitz map](https://ncatlab.org/nlab/show/Lipschitz+map). It says: “d(f(a), f(b)) ≤ K d(a, b)”

**Sources:**

- [E. J. McShane, Extension of range of functions (1934)](https://doi.org/10.1090/S0002-9904-1934-05978-0)

### The Darboux property rules out jump discontinuities in every derivative

**Remember:** Separating the intermediate value property from continuity captures every derivative and bans jump gaps.

*Rules out counterexamples.* Rank \#6708. MSC 26A27 (Nondifferentiability (nondifferentiable functions, points of nondifferentiability), discontinuous derivatives), 26A24. arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A real function has the Darboux (intermediate value) property if it maps every subinterval of its domain onto an interval, without needing to be continuous.

**Problem.** Darboux's theorem: the derivative f′ of any differentiable real function has the intermediate value property, so no derivative can have a jump or removable discontinuity.

**How the definition helps.** To hit a value λ between f′(a) and f′(b), minimize or maximize f(x) − λx on \[a, b\]: the signs of the endpoint slopes force an interior extremum c where f′(c) = λ (our own). Thus derivatives can oscillate wildly yet never jump across a gap (our own).

**Wikipedia:** [Darboux's theorem (analysis)](https://en.wikipedia.org/wiki/Darboux%27s_theorem_%28analysis%29). It says: “Darboux's theorem states that the derivative of any real-valued function of a real variable has the intermediate value property, that is, that the image of an interval is also an interval.”

**Sources:**

- Gaston Darboux, Mémoire sur les fonctions discontinues, Ann. Sci. ÉNS 4 (1875), 57–112

### The regulated integral, extended from step functions, passes to uniform limits

**Remember:** Close step functions under uniform limits so integration extends continuously and swaps with uniform limits.

*True by definition.* Rank \#6772. MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type), 40A30. arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A regulated function on \[a, b\] is a uniform limit of step functions, and its integral is the limit of the step integrals. So the regulated integral is the continuous extension of the step integral to the uniform closure of the step functions.

**Problem.** The integral of a regulated function exists and does not depend on the approximating sequence. The integral of a uniform limit of regulated functions is the limit of their integrals.

**How the definition helps.** The step integral is linear with \|∫ s\| ≤ (b − a) sup\|s\|, so it is continuous for uniform convergence. The continuous linear extension theorem then extends it uniquely to all uniform limits of step functions, which gives existence and independence of the sequence. Uniform limits of regulated functions are regulated, and continuity of the extension passes the integral to the limit.

**Wikipedia:** [Regulated integral](https://en.wikipedia.org/wiki/Regulated_integral). It says: “One must check that this limit exists and is independent of the chosen sequence, but this is an immediate consequence of the continuous linear extension theorem of elementary functional analysis”

**Sources:**

- [S. K. Berberian, Regulated functions: Bourbaki's alternative to the Riemann integral, The American Mathematical Monthly 86 (1979)](https://doi.org/10.1080/00029890.1979.11994771)

### Arc length as a polygon supremum ignores every reparametrization

**Remember:** Defining arc length as the supremum of inscribed polygon lengths depends only on curve order, not speed.

*True by definition. Confidence: medium.* Rank \#6843. MSC 26A45 (Functions of bounded variation, generalizations), 53A04. arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The length of a continuous path γ on \[a, b\] is the supremum of the lengths of the polygons through γ(t₀), …, γ(tₖ), over partitions a = t₀ &lt; … &lt; tₖ = b. Each polygon uses only points of the path, in the order the path visits them.

**Problem.** Let φ map \[c, d\] onto \[a, b\], and let φ be continuous and strictly increasing. Then the paths γ and γ ∘ φ have the same length.

**How the definition helps.** The increasing bijection φ and its inverse carry partitions to partitions in both directions, and corresponding partitions give the same polygon (our own). So both paths have the same polygon lengths and the same supremum (our own).

**Wikipedia:** [Arc length](https://en.wikipedia.org/wiki/Arc_length). It says: “The arc length of the curve is the same regardless of the parameterization used to define the curve.”

**Sources:** none listed.

### Moduli of continuity compose directly with their functions

**Remember:** A nondecreasing bound ω(\|x − y\|) with ω(0) = 0 tracks uniform continuity and composes as η ∘ ω.

*True by definition.* Rank \#7786. MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable). arXiv math.CA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A modulus of continuity for f is a function ω with \|f(x) − f(y)\| ≤ ω(\|x − y\|) for all inputs x, y. Here ω is nondecreasing from \[0, ∞) to \[0, ∞), with ω(0) = 0 and ω(t) → 0 as t → 0.

**Problem.** If f has modulus ω and g has modulus η on the range of f, then g ∘ f has modulus η ∘ ω.

**How the definition helps.** The bound \|g(f(x)) − g(f(y))\| ≤ η(\|f(x) − f(y)\|) becomes ≤ η(ω(\|x − y\|)), since η is nondecreasing (our own). The composite η ∘ ω is again nondecreasing and tends to 0 at 0, so it is a modulus (our own).

**Wikipedia:** [Modulus of continuity](https://en.wikipedia.org/wiki/Modulus_of_continuity). It says: “then the composition map g ∘ f : X → Z has modulus of continuity ω₂ ∘ ω₁.”

**Sources:** none listed.

### Symmetric difference quotients average one-sided slopes and differentiate corners

**Remember:** Averaging forward and backward quotients as (f(x+h)−f(x−h))/(2h) cancels even errors and averages one-sided slopes.

*Makes the theorem clean to state or prove.* Rank \#10072. MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems), 26A27. arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The symmetric derivative of a real function f at x is the limit as h → 0 of the symmetric difference quotient (f(x + h) − f(x − h))/(2h), whenever that limit exists.

**Problem.** Whenever both one-sided derivatives exist at x, the symmetric derivative exists and equals their arithmetic mean; in particular, corner functions like \|x\| have symmetric derivative 0 at 0, and smooth functions enjoy O(h²) cancellation of the quadratic Taylor error.

**How the definition helps.** Splitting (f(x+h) − f(x−h))/(2h) into half the right quotient plus half the left quotient makes averaging one-sided slopes an algebraic identity and cancels every even power of h (our own). The tradeoff is that symmetric differentiability is strictly weaker than ordinary differentiability, so Rolle's theorem and the ordinary mean value theorem fail without extra hypotheses (our own).

**Wikipedia:** [Symmetric derivative](https://en.wikipedia.org/wiki/Symmetric_derivative). It says: “The symmetric derivative at a given point equals the arithmetic mean of the left and right derivatives at that point, if the latter two both exist.”

**Sources:**

- B. S. Thomson, Symmetric Properties of Real Functions (1994)

### Strict differentiability makes a nonzero derivative force local injectivity

**Remember:** Letting both endpoints y, z → x in (f(y) − f(z))/(y − z) → a ≠ 0 forces f(y) ≠ f(z) near x directly.

*True by definition. Confidence: medium.* Rank \#10707. MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems). arXiv math.CA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A function f has strict derivative a at x if the chord slope (f(y) − f(z))/(y − z) tends to a as y and z both tend to x with y ≠ z. The ordinary derivative fixes one end of the chord at x.

**Problem.** Suppose a real function is defined on an open interval containing x and has a nonzero strict derivative there at x. It is one-to-one on some interval around x.

**How the definition helps.** For a ≠ 0, every chord slope near x lies within \|a\|/2 of a, so it is nonzero (our own). A nonzero chord slope means f(y) ≠ f(z), so f is one-to-one near x (our own).

**Wikipedia:** [Strict differentiability](https://en.wikipedia.org/wiki/Strict_differentiability). It says: “the definition is made more restrictive by allowing both points used in the difference quotient to "move".”

**Sources:** none listed.

### Continuity upgrades midpoint convexity to full convexity

**Remember:** Midpoint convexity f((x+y)/2) ≤ (f(x)+f(y))/2 extends by bisection to dyadics, then by continuity to all ℝ.

*Rules out counterexamples.* Rank \#11178. MSC 26A51 (Convexity of real functions in one variable, generalizations). arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A real function f on an interval is midpoint-convex if f((x+y)/2) ≤ (f(x)+f(y))/2 for all x, y in the interval.

**Problem.** A continuous midpoint-convex function on a real interval is convex.

**How the definition helps.** Repeated halving gives the chord inequality f((1−t)x + ty) ≤ (1−t)f(x) + tf(y) for every dyadic t in \[0,1\], and these t are dense (our own). Continuity carries the inequality from the dyadic weights to every weight, which is convexity (our own). Without continuity, a rational-linear map ℝ → ℝ that is not x ↦ cx has midpoint equality but is discontinuous (our own). It is not convex, because every finite convex function on ℝ is continuous (our own).

**Wikipedia:** [Cauchy's functional equation](https://en.wikipedia.org/wiki/Cauchy%27s_functional_equation). It says: “Such functions are sometimes called Hamel functions.”

**Paper or page:** [Continuous Midpoint-Convex Function is Convex](https://proofwiki.org/wiki/Continuous_Midpoint-Convex_Function_is_Convex). It says: “Let f be midpoint-convex and continuous on I. Then f is convex.”

**Sources:** none listed.

### Fréchet linear approximations compose directly by the chain rule

**Remember:** Defining Df(a) as the best linear approximation makes the multivariable chain rule plain linear composition.

*True by definition.* Rank \#29. MSC 26B05 (Continuity and differentiation questions), 58C20. arXiv math.CA, math.FA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The total derivative of f at a is the linear map L that approximates f near a, with error f(a+h) − f(a) − Lh small compared with ‖h‖. Precisely, this error divided by ‖h‖ tends to zero as nonzero h tends to zero.

**Problem.** If f is differentiable at a and g at f(a), then g∘f is differentiable at a. Its total derivative is Dg(f(a))∘Df(a).

**How the definition helps.** Composing the two linear approximations gives a linear approximation of g∘f, so the chain rule is a composition of maps (our own). The inner change f(a+h) − f(a) is at most a constant times ‖h‖, so both errors divided by ‖h‖ tend to zero (our own).

**Paper or page:** [Derivative of Composite Function/Jacobians](https://proofwiki.org/wiki/Derivative_of_Composite_Function/Jacobians). It says: “The Jacobian matrix of a composite function g ∘ f is obtained by multiplying the Jacobian matrices of f and g”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Theorem 2-2](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### Continuous total derivatives rule out oscillation and yield local inverses

**Remember:** Requiring C¹ total derivatives keeps DF(y) close to DF(a), letting contraction give a local C¹ inverse.

*Rules out counterexamples.* Rank \#1535. MSC 26B10 (Implicit function theorems, Jacobians, transformations with several variables). arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A map is C¹ near a point if its total derivative exists throughout a neighborhood and varies continuously there. So derivatives at nearby points stay close to the derivative at the point, which is stronger than having a derivative at each point.

**Problem.** A C¹ map between open sets of the same Euclidean dimension has a local C¹ inverse wherever its total derivative is invertible.

**How the definition helps.** Nearby derivatives close to the invertible one make a contraction, so the contraction mapping theorem gives each nearby output a unique nearby input. Our own example (x,y) ↦ (x + 2x² sin(1/x), y), with first component zero at x = 0, has the identity as derivative at the origin. Its first component’s slope changes sign arbitrarily close to zero, so it is not injective near the origin.

**Wikipedia:** [Inverse function theorem](https://en.wikipedia.org/wiki/Inverse_function_theorem). It says: “the function should also be invertible near that point”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Theorem 2-11](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### Twice Fréchet differentiable maps have symmetric second derivatives

**Remember:** Differentiating Df as a linear map forces symmetric mixed partials via the symmetric second difference.

*Rules out counterexamples.* Rank \#2414. MSC 26B05 (Continuity and differentiation questions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A map f from an open set in ℝⁿ to ℝᵐ is twice differentiable if its derivative df is itself differentiable. Here df sends each point x to the linear map dfₓ from ℝⁿ to ℝᵐ. The second derivative d(df)ₓ takes two vectors v and w and is linear in each.

**Problem.** If f is twice differentiable, its mixed partial derivatives are equal: ∂²f/∂xᵢ∂xⱼ = ∂²f/∂xⱼ∂xᵢ. Equivalently, the bilinear map d(df) is symmetric at every point.

**How the definition helps.** Write Q(t) for the quotient \[f(x + tv + tw) − f(x + tv) − f(x + tw) + f(x)\]/t². Differentiability of df at x and the mean value theorem show that Q(t) tends to d(df)ₓ(v, w) as t → 0 (our own). The quotient Q(t) does not change when v and w swap, so neither does the limit (our own). Second partials alone are not enough: xy(x² − y²)/(x² + y²), extended by 0 at the origin, has unequal mixed partials there (our own).

**nLab:** [differentiable map](https://ncatlab.org/nlab/show/differentiable+map). It says: “However, the theorem shows that if we require f to actually be twice differentiable rather than merely having second-order partial derivatives, then this cannot happen.”

**Sources:** none listed.

### An absolute Jacobian makes change of variables independent of orientation

**Remember:** Using \|det Dg\| drops orientation signs so multivariable substitution tracks volume stretch under any bijection.

*Rules out counterexamples.* Rank \#2948. MSC 26B10 (Implicit function theorems, Jacobians, transformations with several variables), 26B15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a C¹ coordinate change g, the local volume factor is the absolute Jacobian Jg = \|det Dg\|. Volume is never negative, while det Dg is negative where g reverses orientation.

**Problem.** Let g be a one-to-one C¹ map between Euclidean spaces of equal dimension, with open domain and invertible derivative everywhere. For continuous f supported on a compact subset of the image, integrating f there gives the domain integral of (f∘g)Jg.

**How the definition helps.** A linear map scales volume by the absolute value of its determinant, whatever its orientation, so one formula serves both orientations. With the signed determinant, our own reflection across a coordinate plane would give negative volume. The proof still has to pass from linear maps to variable derivatives.

**Wikipedia:** [Integration by substitution](https://en.wikipedia.org/wiki/Integration_by_substitution). It says: “the absolute value of the determinant of a matrix equals the volume of the parallelotope spanned by its columns or rows.”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Theorem 3-13](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### The value +∞ turns constrained convex problems into unconstrained ones

**Remember:** Set indicator ι<sub>A</sub> = 0 on A and +∞ outside, absorbing domain constraints straight into unconstrained minimization.

*Makes the theorem clean to state or prove.* Rank \#3019. MSC 26B25 (Convexity of real functions of several variables, generalizations), 90C25. arXiv math.OC, math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The convex-analysis indicator ι of a set A is zero on A and +∞ off A. Adding it to f leaves f unchanged on A and rules out every point outside A.

**Problem.** Let f be convex with values in ℝ ∪ {+∞} and finite somewhere on the convex set A. Minimizing f over A is equivalent to minimizing f + ι over the whole space, so theorems on unconstrained minima apply under their usual hypotheses.

**How the definition helps.** The sum agrees with f on A and is +∞ elsewhere, so both problems have the same infimum and minimizers (our own). A convex set has a convex indicator, so the sum is convex (our own).

**Wikipedia:** [Indicator function (convex analysis)](https://en.wikipedia.org/wiki/Indicator_function_%28convex_analysis%29), [Convex function](https://en.wikipedia.org/wiki/Convex_function). It says: “It is similar to the indicator function used in probability, but assigns +∞ instead of 0 to the outside elements.”

**Sources:**

- [R. Tyrrell Rockafellar, Convex Analysis, Princeton University Press (1970)](https://doi.org/10.1515/9781400873173)

### Constant rank locally straightens smooth maps into linear normal form

**Remember:** Requiring rank(Df) = r on a neighborhood prevents sudden degeneracies and lets coordinates linearize f.

*Rules out counterexamples.* Rank \#3561. MSC 26B10 (Implicit function theorems, Jacobians, transformations with several variables). arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The rank of a derivative is the dimension of its image. A map has constant rank r near a point when every derivative in some neighborhood has rank exactly r, so no new output direction appears nearby.

**Problem.** A continuously differentiable map of constant rank r locally has the form (x₁,…,xᵣ,0,…,0) after continuously differentiable changes of input and output coordinates.

**How the definition helps.** The inverse function theorem makes r independent outputs into input coordinates, and constant rank forces the other outputs to depend only on these (our own). Subtracting that dependence straightens the map (our own). The map (x,y) ↦ (x,y²) has rank one at the origin and rank two where y ≠ 0 (our own).

**Wikipedia:** [Rank (differential topology)](https://en.wikipedia.org/wiki/Rank_%28differential_topology%29). It says: “Constant rank maps have a nice description in terms of local coordinates.”

**Sources:**

- [Walter Rudin, Principles of Mathematical Analysis, 3rd ed. (1976), Theorem 9.32](https://david92jackson.neocities.org/images/Principles_of_Mathematical_Analysis-Rudin.pdf)

### Simply connected domains give every curl-free field a potential

**Remember:** Shrinking every loop inside the domain forces path-independent line integrals, building a global potential.

*Rules out counterexamples.* Rank \#3625. MSC 26B20 (Integral formulas of real functions of several variables (Stokes, Gauss, Green, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A domain is simply connected if it is path connected and every loop in it can shrink to a point inside it. A potential for a vector field is a function whose gradient is that field.

**Problem.** On a simply connected open subset of ℝ³, every continuously differentiable vector field with zero curl has a potential.

**How the definition helps.** A shrinking loop sweeps out a surface, so Stokes’s theorem makes the circulation of a curl-free field around the loop zero (our own). Zero circulation makes line integrals independent of path, so integrating from a fixed point gives a potential. Passing from a continuous contraction to a smooth one takes a smoothing theorem (our own). Off the z-axis, (−y,x,0)/(x² + y²) has zero curl but circulation 2π around the unit circle, counterclockwise as seen from above (our own).

**nLab:** [Poincaré lemma](https://ncatlab.org/nlab/show/Poincar%C3%A9+lemma). It says: “a closed differential 1-form ω is exact, with potential function given at x ∈ X by the integral of ω from any fixed base point along any smooth path to x.”

**Sources:** none listed.

### Independent constraint gradients make Lagrange multipliers exist and be unique

**Remember:** Linearly independent constraint gradients span the normal space cleanly, fixing unique Lagrange multipliers.

*Rules out counterexamples.* Rank \#3688. MSC 26B10 (Implicit function theorems, Jacobians, transformations with several variables). arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Equality constraints are regular at a point when their gradients there are linearly independent. Lagrange multipliers are the coefficients that write the objective’s gradient as a combination of the constraint gradients.

**Problem.** At a local extremum of a C¹ objective under regular C¹ equality constraints, the Lagrange multiplier vector exists and is unique.

**How the definition helps.** Linearly independent vectors give each vector in their span only one set of coefficients, and the Lagrange multiplier theorem gives existence. In our own example, minimize y subject to y = 0 and 2y = 0, where both (1,0) and (0,½) solve the multiplier equation.

**Wikipedia:** [Lagrange multiplier](https://en.wikipedia.org/wiki/Lagrange_multiplier). It says: “The constraint qualification assumption when there are multiple constraints is that the constraint gradients at the relevant point are linearly independent.”

**Sources:** none listed.

### Measure-zero boundaries characterize Jordan-measurable domains for Riemann integrals

**Remember:** Matching inner and outer finite-box approximations forces ∂B to have measure zero, certifying Riemann-integrable domains.

*Rules out counterexamples.* Rank \#4348. MSC 26B15 (Integration of real functions of several variables: length, area, volume), 28A12. arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A bounded subset B ⊆ ℝⁿ is Jordan measurable if its inner Jordan measure (supremum of volumes of finite box unions inside B) equals its outer Jordan measure (infimum of volumes of finite box unions covering B).

**Problem.** A bounded set B ⊆ ℝⁿ is Jordan measurable if and only if its topological boundary ∂B has measure zero, which is the exact condition for the indicator function of B to be Riemann integrable and for every bounded continuous function on B to have a well-defined multivariable Riemann integral.

**How the definition helps.** Because finite unions of boxes approximate B from inside and outside simultaneously, the gap between outer and inner approximations is precisely a finite box cover of the compact boundary ∂B (our own). Excluding sets with thick boundaries such as ℚ ∩ \[0, 1\] isolates the exact algebra of geometric regions where classical Riemann integration works (our own).

**Wikipedia:** [Peano–Jordan measure](https://en.wikipedia.org/wiki/Peano%E2%80%93Jordan_measure). It says: “From this it follows that a bounded set is Jordan measurable if and only if its topological boundary has Lebesgue measure zero.”

**Sources:**

- J. R. Munkres, Analysis on Manifolds (1991)

### The Lagrangian Hessian gives the second derivative along constraints

**Remember:** Subtracting λ·G with DL(a) = 0 cancels constraint curvature so D²L(a) tests extrema on tangent vectors.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#5190. MSC 26B10 (Implicit function theorems, Jacobians, transformations with several variables), 26B05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For constraints G(x) = 0 and a multiplier vector λ, the Lagrangian L = f − λ·G equals f on the constraint set. At a constrained critical point a where DG(a) is onto, choose λ with DL(a) = 0. This choice removes the first-order term of L at a.

**Problem.** For C² functions f and G, the second derivative of f along every C² curve in the constraint set through a with velocity v is D²L(a)\[v,v\]. If D²L(a)\[v,v\] &gt; 0 for every nonzero v with DG(a)v = 0, then a is a strict constrained local minimum of f.

**How the definition helps.** Along a constraint curve γ, f∘γ = L∘γ, whose second derivative is D²L(a)\[v,v\] + DL(a)γ″(0), and the second term vanishes. The implicit function theorem supplies local coordinates on the constraint set, where the ordinary second derivative test proves the minimum.

**nLab:** [Lagrange multiplier](https://ncatlab.org/nlab/show/Lagrange+multiplier). It says: “there is a function(al) l in Y\* such that x is a critical point of the function F − l∘G”

**Wikipedia:** [Hessian matrix](https://en.wikipedia.org/wiki/Hessian_matrix). It says: “The second derivative test consists here of sign restrictions of the determinants”

**Sources:** none listed.

### Nondegenerate Hessians make the second partial derivative test decisive

**Remember:** Forbidding zero Hessian eigenvalues lets the quadratic Taylor term dominate the remainder at critical points.

*Rules out counterexamples.* Rank \#5254. MSC 26B05 (Continuity and differentiation questions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A critical point, where the first derivative vanishes, is nondegenerate if its Hessian, the matrix of second partial derivatives, has no zero eigenvalue. Then every eigenvalue of the Hessian is strictly positive or strictly negative.

**Problem.** At a nondegenerate critical point of a C² real function, a Hessian with only positive eigenvalues gives a strict local minimum. Only negative eigenvalues give a strict local maximum, and mixed signs give a saddle point.

**How the definition helps.** With no zero eigenvalue, the quadratic Taylor term outweighs the remainder, uniformly in direction when it is definite and along eigenvectors of each sign when it is not (our own). The examples x⁴+y⁴, −x⁴−y⁴ and x⁴−y⁴ have the same zero Hessian but give a minimum, a maximum and a saddle (our own).

**Wikipedia:** [Second partial derivative test](https://en.wikipedia.org/wiki/Second_partial_derivative_test). It says: “The following test can be applied at any critical point a for which the Hessian matrix is invertible”

**Sources:** none listed.

### Uniform difference quotients pass parameter derivatives through integrals

**Remember:** Uniform convergence of (f(x+h,y)−f(x,y))/h in y lets d/dx commute directly with ∫ dy.

*Makes the theorem clean to state or prove.* Rank \#6091. MSC 26B05 (Continuity and differentiation questions), 26B15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The difference quotients (f(x+h,y) − f(x,y))/h converge uniformly to ∂ₓf(x,y) when one error bound, tending to zero with h, works for every y in the integration interval.

**Problem.** Suppose f and its partial derivative in x are continuous on a closed rectangle. At interior x, the derivative of ∫ f(x,y) dy is ∫ (∂f/∂x)(x,y) dy, over the same fixed y interval.

**How the definition helps.** Uniform convergence lets the limit pass through the integral, because the integral error is at most the interval length times the common bound (our own). The mean value theorem writes each quotient as ∂ₓf at a nearby point, and uniform continuity of ∂ₓf on the closed rectangle gives the common bound (our own).

**Wikipedia:** [Leibniz integral rule](https://en.wikipedia.org/wiki/Leibniz_integral_rule). It says: “so we can take the limit where h approaches zero.”

**Paper or page:** [Definite Integral of Partial Derivative](https://proofwiki.org/wiki/Definite_Integral_of_Partial_Derivative). It says: “Let f(x, y) and (∂f/∂x)(x, y) be continuous functions of x and y”

**Sources:** none listed.

### Flux 2-forms make divergence the limit of outward flux per volume

**Remember:** Defining div F via dβ = (div F) dV for the flux 2-form turns Stokes' theorem into the flux-per-volume limit.

*True by definition.* Rank \#6912. MSC 26B20 (Integral formulas of real functions of several variables (Stokes, Gauss, Green, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a smooth field F in ℝ³, the flux form β sends vectors u, v to det(F, u, v), the flux of F through the parallelogram they span. The divergence div F is the function with dβ = (div F) times the volume form, where dβ is the exterior derivative of β.

**Problem.** Let smooth bounded regions of positive volume lie inside balls centered at p whose radii tend to zero. For a smooth field near p, outward flux divided by volume tends to the divergence at p.

**How the definition helps.** By Stokes’s theorem, the integral of dβ over a region is the integral of β over its boundary, which is the outward flux. So outward flux divided by volume is the average of div F over the region (our own). The regions shrink to p and div F is continuous, so the average tends to div F(p) (our own). A coordinate calculation shows that this divergence is the usual sum of three partial derivatives (our own).

**nLab:** [divergence](https://ncatlab.org/nlab/show/divergence). It says: “The formula does not depend on the shape of boundaries taken in limiting process”

**Sources:** none listed.

### The operator norm gives a vector mean value inequality

**Remember:** Bounding Df by its operator norm sup<sub>‖v‖≤1</sub> ‖Df(v)‖ replaces the failing vector MVT with ‖Δf‖ ≤ M‖Δx‖.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8478. MSC 26B12 (Calculus of vector functions), 26B05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The operator norm ‖A‖ of a linear map A between Euclidean spaces is its largest stretch, the greatest length of Av over vectors v of length at most one. So ‖Av‖ ≤ ‖A‖‖v‖ for every v.

**Problem.** Let f be differentiable on an open set containing the segment from a to b. If ‖Df‖ ≤ M on that segment, then ‖f(b) − f(a)‖ ≤ M‖b − a‖.

**How the definition helps.** If f(b) ≠ f(a), let u be the unit vector along f(b) − f(a), so t ↦ u·f(a + t(b − a)) changes by ‖f(b) − f(a)‖ on \[0, 1\] (our own). The ordinary mean value theorem bounds that change by ‖Df‖‖b − a‖ ≤ M‖b − a‖ at some point of the segment (our own).

**nLab:** [operator norm](https://ncatlab.org/nlab/show/operator+norm). It says: “the supremum of the norms of A-images of unit-norm vectors v ∈ V”

**Sources:** none listed.

### A Sturm sequence counts distinct real roots in any interval exactly

**Remember:** Negating Euclidean remainders from p and p′ makes sign changes drop by exactly 1 at every real root.

*True by definition.* Rank \#3743. MSC 26C10 (Real polynomials: location of zeros), 12D10, 65H04. arXiv math.CA, math.AG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a square-free real polynomial p, its Sturm sequence sets p₀ = p, p₁ = p′, and pᵢ₊₁ = −rem(pᵢ₋₁, pᵢ) until a nonzero constant is reached.

**Problem.** Sturm's theorem: for a &lt; b not roots of p, the number of distinct real roots of p in (a, b\] equals V(a) − V(b), where V(x) counts sign changes in the Sturm sequence at x.

**How the definition helps.** The minus sign in pᵢ₋₁ = qᵢpᵢ − pᵢ₊₁ forces neighbors around any interior zero pᵢ(c) = 0 to have opposite signs, so V(x) never changes except when p₀ crosses a root—where p₀ and p₁ shift from opposite to equal signs, dropping V by 1 (our own).

**Wikipedia:** [Sturm's theorem](https://en.wikipedia.org/wiki/Sturm%27s_theorem). It says: “Sturm's theorem expresses the number of distinct real roots of p located in an interval in terms of the number of changes of signs of the values of the Sturm sequence at the bounds of the interval.”

**Sources:**

- Jacques Charles François Sturm, Mémoire sur la résolution des équations numériques (1829)

### Derivative sign-variation drops bound real roots in an interval with exact parity

**Remember:** Counting sign flips in (p(x), p′(x), …, p⁽ⁿ⁾(x)) gives v<sub>l</sub> − v<sub>r</sub> as an upper bound on roots in (l, r\] with exact parity.

*Makes the theorem clean to state or prove.* Rank \#5321. MSC 26C10 (Real polynomials: location of zeros), 12D10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a real polynomial p of degree n and a point t ∈ ℝ, let v<sub>t</sub>(p) be the number of sign variations (ignoring zeros) in the derivative sequence (p(t), p′(t), …, p⁽ⁿ⁾(t)), or equivalently in the shifted coefficient sequence of p(x + t).

**Problem.** The number of real roots of p in (l, r\], counted with multiplicity, is at most v<sub>l</sub>(p) − v<sub>r</sub>(p) and differs from it by a nonnegative even integer (Budan–Fourier theorem).

**How the definition helps.** Tracking sign variations of all derivatives makes each real root of multiplicity s drop v<sub>t</sub>(p) by at least s as t crosses it, while zeros of higher derivatives can only erase pairs of sign changes (our own). Shifting p(x) to p(x + h) relates Budan's coefficient count to Fourier's derivative count via Taylor's formula without computing Euclidean remainders (our own).

**Wikipedia:** [Budan's theorem](https://en.wikipedia.org/wiki/Budan%27s_theorem). It says: “Fourier's theorem on polynomial real roots, also called the Fourier–Budan theorem or the Budan–Fourier theorem (sometimes just Budan's theorem) is exactly the same as Budan's theorem, except that, for h = l and r, the sequence of the coefficients of p(x + h) is replaced by the sequence of the derivatives of p at h.”

**Sources:**

- S. Basu, R. Pollack, and M.-F. Roy, Algorithms in Real Algebraic Geometry (2006)

### An infimum of linear bounds proves Hölder’s inequality

**Remember:** Write u<sup>(1/p)</sup>v<sup>(1/q)</sup> as inf (su/p + tv/q) over s<sup>(1/p)</sup>t<sup>(1/q)</sup> = 1; summing linear bounds yields Hölder.

*True by definition.* Rank \#1908. MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Take p, q &gt; 1 with 1/p + 1/q = 1. The weighted geometric mean of u, v ≥ 0 is the infimum of su/p + tv/q over positive scales s, t with s<sup>(1/p)</sup>·t<sup>(1/q)</sup> = 1.

**Problem.** For nonnegative lists a and b of equal length, ∑ aᵢbᵢ is at most the weighted geometric mean of ∑ aᵢᵖ and ∑ bᵢᑫ. This bound is the p-norm of a times the q-norm of b.

**How the definition helps.** For fixed scales, su/p + tv/q is additive in the pair (u, v), so the infimum for a sum of pairs is at least the sum of their infima (our own). Each aᵢbᵢ is the mean of aᵢᵖ and bᵢᑫ, so this gives the bound for the sums (our own). The weighted arithmetic–geometric mean inequality shows that the infimum equals u<sup>(1/p)</sup>·v<sup>(1/q)</sup> (our own).

**Paper or page:** [Hölder's Inequality for Sums/Finite](https://proofwiki.org/wiki/Hölder's_Inequality_for_Sums/Finite). It says: “∑ₖ₌₁ⁿ \|xₖyₖ\| ≤ (∑ₖ₌₁ⁿ \|xₖ\|ᵖ)¹⁄ᵖ (∑ₖ₌₁ⁿ \|yₖ\|ᑫ)¹⁄ᑫ”

**Sources:** none listed.

### Mixing permutations makes Karamata’s inequality Jensen’s inequality

**Remember:** Defining x majorizes y as y being a convex average of permutations of x turns Karamata into Jensen.

*True by definition.* Rank \#2470. MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Say x majorizes y if y is a weighted average of coordinate permutations of x, with nonnegative weights summing to one.

**Problem.** If x majorizes y, the sum of a convex function’s values on x is at least its sum on y. For a strictly convex function, equality holds exactly when y is a permutation of x.

**How the definition helps.** Jensen’s inequality at each coordinate bounds f(yᵢ) by the weighted average of f at the permuted entries, and summing gives the claim because each permutation keeps the sum (our own). For strictly convex f, equality forces all permutations with positive weight to give the same vector, so y is a permutation of x (our own). Rado’s theorem shows this definition agrees with the usual test by sorted prefix sums (our own).

**Wikipedia:** [Majorization](https://en.wikipedia.org/wiki/Majorization). It says: “we have x ≺ y if and only if x is in the convex hull of all vectors obtained by permuting the coordinates of y.”

**Sources:**

- [R. Rado, An Inequality, Journal of the London Mathematical Society 27 (1952), 1–6.](https://doi.org/10.1112/jlms/s1-27.1.1)
- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### Subadditivity forces linear averages aₙ/n to converge to their infimum

**Remember:** Requiring a<sub>m+n</sub> ≤ a<sub>m</sub> + a<sub>n</sub> lets Euclidean division trap lim sup aₙ/n ≤ a<sub>q</sub>/q for every q, proving Fekete.

*True by definition.* Rank \#2519. MSC 26D20 (Other analytical inequalities), 26A03. arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A real sequence (aₙ) for n ≥ 1 is subadditive if a<sub>m+n</sub> ≤ a<sub>m</sub> + a<sub>n</sub> for all positive integers m and n.

**Problem.** Fekete's lemma: for every subadditive sequence, the limit of aₙ/n as n → ∞ exists and equals infₙ aₙ/n (possibly −∞).

**How the definition helps.** Writing n = kq + r with 0 ≤ r &lt; q gives aₙ/n ≤ (k/n)a<sub>q</sub> + a<sub>r</sub>/n, so taking lim sup as n → ∞ yields lim sup aₙ/n ≤ a<sub>q</sub>/q for every q (our own). Taking the infimum over q squeezes lim sup ≤ inf ≤ lim inf (our own).

**Wikipedia:** [Fekete's lemma](https://en.wikipedia.org/wiki/Fekete%27s_lemma). It says: “Fekete's lemma states that for every subadditive sequence, limn→∞ an/n = infn∈ℕ an/n. That is, the sequence an/n converges to its infimum.”

**Sources:**

- Michael Fekete, Über die Verteilung der Wurzeln bei gewissen algebraischen Gleichungen mit ganzzahligen Koeffizienten, Math. Z. 17 (1923), 228–249

### Dual pairing against unit L<sup>q</sup> functions proves Minkowski's integral inequality

**Remember:** Writing the L<sup>p</sup> norm as sup ∫ hz over ‖z‖<sub>q</sub> ≤ 1 proves Minkowski's integral inequality by one Fubini swap.

*True by definition.* Rank \#3806. MSC 26D10 (Inequalities involving derivatives and differential and integral operators). arXiv math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** On \[0, 1\], take p, q &gt; 1 with 1/p + 1/q = 1, and let the q-norm of z be the usual (∫₀¹ zᑫ)<sup>(1/q)</sup>. Define the p-norm of a continuous nonnegative h as its largest pairing ∫₀¹ hz with a continuous nonnegative z of q-norm at most one.

**Problem.** Let F be continuous and nonnegative on \[0, 1\]². The p-norm in x of its y-integral is at most the y-integral of its p-norms in x.

**How the definition helps.** For each test z, exchanging the integrals gives the y-integral of each slice’s pairing with z, and each pairing is at most that slice’s p-norm (our own). Taking the largest pairing gives the inequality (our own). Hölder’s inequality, with equality for z proportional to h<sup>(p−1)</sup>, shows that this norm agrees with the usual formula (our own).

**Wikipedia:** [Minkowski inequality](https://en.wikipedia.org/wiki/Minkowski_inequality). It says: “then Minkowski's integral inequality gives the usual Minkowski inequality as a special case”

**Sources:**

- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### The convex perspective of t log t gives the log-sum inequality

**Remember:** Writing a log(a/b) as the perspective b f(a/b) of convex t log t turns the log-sum bound into Jensen.

*True by definition.* Rank \#3879. MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Let f(t) = t log t. For positive a and b, the perspective of f is P(a, b) = b f(a/b) = a log(a/b). It applies f to the ratio a/b and weights the result by b.

**Problem.** For positive lists a and b with totals A and B, the sum of their perspectives P(aᵢ, bᵢ) is at least P(A, B). This gives ∑ aᵢ log(aᵢ/bᵢ) ≥ A log(A/B).

**How the definition helps.** Jensen’s inequality for the convex f, with weights bᵢ/B at the points aᵢ/bᵢ, gives f(A/B) ≤ ∑(bᵢ/B)f(aᵢ/bᵢ) (our own). Multiplying by B gives P(A, B) ≤ ∑ P(aᵢ, bᵢ) (our own).

**Wikipedia:** [Log sum inequality](https://en.wikipedia.org/wiki/Log_sum_inequality). It says: “where the inequality follows from Jensen's inequality since bᵢ/b ≥ 0, ∑ᵢ₌₁ⁿ bᵢ/b = 1, and f is convex.”

**Sources:** none listed.

### Midpoint tangents and endpoint chords sandwich every convex integral average

**Remember:** Integrating a convex function's midpoint supporting line and endpoint chord gives f((a+b)/2) ≤ avg(f) ≤ (f(a)+f(b))/2.

*True by definition.* Rank \#4412. MSC 26D15 (Inequalities for sums, series and integrals), 26A51. arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A convex function f : \[a, b\] → ℝ admits a supporting line at the midpoint (a + b)/2 lying below f and lies below the secant chord joining (a, f(a)) and (b, f(b)).

**Problem.** For every convex function f : \[a, b\] → ℝ, its integral average satisfies the Hermite–Hadamard inequality f((a + b)/2) ≤ (1/(b − a)) ∫<sub>a</sub><sup>b</sup> f(x) dx ≤ (f(a) + f(b))/2.

**How the definition helps.** Integrating the supporting line at (a + b)/2 cancels its linear slope term by symmetry to leave f((a + b)/2), while integrating the endpoint secant gives the trapezoid average (f(a) + f(b))/2 in one line (our own). The hard work of higher-dimensional generalizations is controlling boundary-to-volume ratios on convex bodies (our own).

**Wikipedia:** [Hermite–Hadamard inequality](https://en.wikipedia.org/wiki/Hermite%E2%80%93Hadamard_inequality). It says: “the Hermite–Hadamard inequality, named after Charles Hermite and Jacques Hadamard and sometimes also called Hadamard's inequality, states that if a function f : \[a, b\] → R is convex, then the following chain of inequalities hold: f(a+b2)≤1b−a∫abf(x)dx≤f(a)+f(b)2.”

**Sources:**

- C. P. Niculescu and L.-E. Persson, Convex Functions and Their Applications (2006)

### Zero mean removes the constant Fourier mode and proves Wirtinger's inequality

**Remember:** Forcing ∫ f = 0 kills the k = 0 Fourier mode, so Parseval makes ∫ \|f\|² ≤ ∫ \|f′\|² immediate from 1 ≤ k².

*Rules out counterexamples.* Rank \#5393. MSC 26D10 (Inequalities involving derivatives and differential and integral operators), 42A16. arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A 2π-periodic C¹ function f has zero mean when its integral over \[0, 2π\] equals 0, meaning its zeroth Fourier coefficient a₀ vanishes.

**Problem.** Wirtinger's inequality: every zero-mean 2π-periodic C¹ function satisfies ∫ \|f\|² ≤ ∫ \|f′\|² on \[0, 2π\], with equality only for a cos t + b sin t; this yields Hurwitz's proof of the isoperimetric inequality.

**How the definition helps.** With a₀ = 0, Parseval gives ∫\|f\|² = 2π ∑<sub>k≠0</sub> \|cₖ\|² ≤ 2π ∑<sub>k≠0</sub> k²\|cₖ\|² = ∫\|f′\|² term by term because k² ≥ 1 for every nonzero integer k (our own). Nonzero constants violate the inequality, showing why zero mean is essential (our own).

**Wikipedia:** [Wirtinger's inequality for functions](https://en.wikipedia.org/wiki/Wirtinger%27s_inequality_for_functions). It says: “and the fact that the average value of y is zero means that a0 = 0. By Parseval's identity,”

**Sources:**

- G. H. Hardy, J. E. Littlewood, and G. Pólya, Inequalities, 2nd ed. (1952)

### Integrating 1/w(u) linearizes nonlinear Volterra bounds past Grönwall

**Remember:** Defining G(x) = ∫ dy/w(y) turns the nonlinear Volterra bound u ≤ α + ∫ f w(u) into G(u) ≤ G(α) + ∫ f.

*Makes the theorem clean to state or prove.* Rank \#7850. MSC 26D20 (Other analytical inequalities), 26D10, 34A40. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a continuous nondecreasing function w on \[0, ∞) positive on (0, ∞), its reciprocal primitive is G(x) = ∫<sub>x<sub>0</sub></sub><sup>x</sup> dy/w(y), which is strictly increasing and hence invertible.

**Problem.** If nonnegative continuous u and f satisfy u(t) ≤ α + ∫<sub>0</sub><sup>t</sup> f(s) w(u(s)) ds, then u(t) ≤ G⁻¹(G(α) + ∫<sub>0</sub><sup>t</sup> f(s) ds) wherever the argument lies in the domain of G⁻¹ (Bihari–LaSalle inequality).

**How the definition helps.** Applying G to the right-hand side v(t) = α + ∫<sub>0</sub><sup>t</sup> f(s) w(u(s)) ds yields (G ∘ v)′(t) = f(t) w(u(t))/w(v(t)) ≤ f(t) because u ≤ v and w is nondecreasing; integrating once and applying G⁻¹ completes the proof (our own). The nonlinear choice of w generalizes Grönwall's exponential case w(u) = u to arbitrary Osgood uniqueness moduli (our own).

**Wikipedia:** [Bihari–LaSalle inequality](https://en.wikipedia.org/wiki/Bihari%E2%80%93LaSalle_inequality). It says: “The Bihari–LaSalle inequality was proved by the American mathematician Joseph P. LaSalle (1916–1983) in 1949 and by the Hungarian mathematician Imre Bihari (1915–1998) in 1956. It is the following nonlinear generalization of Grönwall's lemma.”

**Sources:**

- I. Bihari, A generalization of a lemma of Bellman and its application to uniqueness problems of differential equations, Acta Math. Acad. Sci. Hungar. 7 (1956) 81–94

### Maximal subset sums prove the rearrangement inequality

**Remember:** Each k-prefix of a sorted list maximizes all k-subset sums, so Abel summation maximizes matched dot products.

*True by definition.* Rank \#8541. MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The kth top sum of a list is the largest total of any k of its entries, which is the sum of its k largest entries.

**Problem.** Pairing two real lists in the same sorted order maximizes their sum of pairwise products. Pairing them in opposite orders minimizes it.

**How the definition helps.** Sort the first list in decreasing order. Then the product sum is the prefix sums of the second list weighted by nonnegative drops, plus a fixed multiple of its total (our own). The first k entries of any ordering add up to at most the kth top sum, and sorting the second list decreasingly attains every top sum at once (our own). Negating the second list gives the minimum (our own).

**Wikipedia:** [Rearrangement inequality](https://en.wikipedia.org/wiki/Rearrangement_inequality). It says: “for every permutation σ of 1, …, n.”

**Sources:**

- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### A generalized inverse keeps Young’s area bound across jumps

**Remember:** Setting g(y) = inf{x : f(x) ≥ y} flips monotone graphs cleanly across flat spots and jumps for Young's bound.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10765. MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let f be nondecreasing on \[0, A\] with f(0) = 0. Its generalized inverse is g(y) = inf{x : f(x) ≥ y} for 0 ≤ y ≤ f(A). This is the first point where the graph reaches height y, even when f jumps over y.

**Problem.** For 0 ≤ a ≤ A and 0 ≤ b ≤ f(A), Young’s inequality gives ∫₀ᵃ f(x) dx + ∫₀ᵇ g(y) dy ≥ ab.

**How the definition helps.** The region under the graph over \[0, a\] and the region of width g(y) at each height y in \[0, b\] together cover the rectangle \[0, a\] × \[0, b\] (our own). This works because f(x) &lt; y forces x ≤ g(y) when f is nondecreasing (our own). For a step from zero to one, g is defined at height ½ although no ordinary inverse is (our own).

**Wikipedia:** [Young's inequality for products](https://en.wikipedia.org/wiki/Young%27s_inequality_for_products). It says: “let f denote a real-valued, continuous and strictly increasing function on \[0, c\] with c &gt; 0 and f(0) = 0. Let f⁻¹ denote the inverse function of f.”

**Sources:** none listed.

### Normalized symmetric means keep Newton’s inequalities under differentiation

**Remember:** Dividing each k-th elementary symmetric sum by C(n, k) preserves the Sₖ sequence when differentiating.

*True by definition.* Rank \#12193. MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For the polynomial ∏(t + aᵢ) of degree n, the kth normalized coefficient Sₖ is the coefficient of tⁿ⁻ᵏ divided by (n choose k). It is the average of all products of k distinct aᵢ.

**Problem.** The polynomial is a product of factors t + aᵢ with aᵢ ≥ 0. Each interior normalized coefficient is at least the geometric mean of its two neighbors.

**How the definition helps.** Differentiating the polynomial and dividing by n keeps S₀, …, Sₙ₋₁ unchanged (our own). By Rolle’s theorem the roots of the derivative stay real and nonpositive, so induction on n gives every comparison except the last (our own). For positive entries, reversing the coefficients gives the last one, and a limit covers zeros (our own). The base case is a quadratic, whose discriminant is nonnegative (our own).

**Wikipedia:** [Newton's inequalities](https://en.wikipedia.org/wiki/Newton%27s_inequalities). It says: “Then the elementary symmetric means, given by Sₖ = eₖ/(n choose k),”

**Sources:**

- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### Real analytic functions agree locally with their Taylor series

**Remember:** Defining real-analytic via local convergent power series makes termwise derivatives recover Taylor coefficients.

*Rules out counterexamples.* Rank \#883. MSC 26E05 (Real-analytic functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A real function is analytic at a point if, near that point, it equals the sum of a convergent power series centered there.

**Problem.** A real analytic function agrees near each point of analyticity with its Taylor series there.

**How the definition helps.** A convergent power series can be differentiated term by term, and this gives aₙ = f⁽ⁿ⁾(a)/n!, so the series is the Taylor series (our own). Smoothness alone is not enough: exp(−1/x²), extended by 0 at 0, has all derivatives zero at 0 but is positive elsewhere (our own).

**Wikipedia:** [Analytic function](https://en.wikipedia.org/wiki/Analytic_function). It says: “a function that is locally represented by a convergent power series.”

**Paper or page:** [Calculus: Taylor](https://venhance.github.io/napkin/Napkin.pdf). It says: “Then aₙ = f⁽ⁿ⁾(0)/n!.”

**Sources:** none listed.

### Smooth bump functions separate C<sup>∞</sup> from analytic and localize proofs

**Remember:** Gluing exp(−1/x) smoothly to 0 builds compactly supported C<sup>∞</sup> cutoffs that no nonzero analytic map can match.

*Rules out counterexamples.* Rank \#1589. MSC 26E10 (C<sup>∞</sup>-functions, quasi-analytic functions), 26B05, 46F05. arXiv math.CA, math.FA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A bump function on ℝⁿ is a C<sup>∞</sup> function that vanishes outside a compact set (typically built from exp(−1/(1 − ‖x‖²)) on ‖x‖ &lt; 1 and 0 outside).

**Problem.** Smooth functions need not be analytic, and any compact set K inside an open set U admits a C<sup>∞</sup> cutoff equal to 1 on K and 0 outside U.

**How the definition helps.** All derivatives of exp(−1/t) vanish as t → 0⁺, so the glued function is C<sup>∞</sup> yet has zero Taylor series at the boundary, immediately separating C<sup>∞</sup> from real-analytic maps (our own). Convolving an indicator with a bump yields smooth cutoffs on any open neighborhood (our own).

**Wikipedia:** [Bump function](https://en.wikipedia.org/wiki/Bump_function). It says: “Bump functions are commonly used as cutoff functions, for example functions that are equal to 1 on a prescribed set and vanish outside a larger set, and as standard examples of kernels used to construct mollifiers.”

**Sources:**

- John M. Lee, Introduction to Smooth Manifolds, 2nd ed. (2012)

### The ultrametric inequality makes every triangle isosceles and series trivial

**Remember:** Strengthening \|x + y\| ≤ max(\|x\|, \|y\|) forces isosceles triangles and makes series converge iff aₙ → 0.

*True by definition.* Rank \#1955. MSC 26E30 (Non-Archimedean analysis), 46S10, 32P05. arXiv math.CA, math.NT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An ultrametric (or non-Archimedean) distance satisfies the strong triangle inequality d(x, z) ≤ max(d(x, y), d(y, z)) for all x, y, z; on a field, \|x + y\| ≤ max(\|x\|, \|y\|).

**Problem.** In any ultrametric space every triangle is isosceles with its two longest sides equal; in a complete non-Archimedean valued field, a series ∑ aₙ converges if and only if aₙ → 0.

**How the definition helps.** When d(x, y) ≠ d(y, z), the strong inequality applied both ways pins d(x, z) to the larger of the two, giving an isosceles triangle (our own). Likewise \|∑ₖ₌ₘⁿ aₖ\| ≤ max \|aₖ\|, so Cauchy partial sums follow immediately from aₙ → 0 (our own).

**Wikipedia:** [Ultrametric space](https://en.wikipedia.org/wiki/Ultrametric_space). It says: “for all x,y,z∈M, at least one of the three equalities d(x,y)=d(y,z) or d(x,z)=d(y,z) or d(x,y)=d(z,x) holds. That is, every triple of points in the space forms an isosceles triangle”

**Sources:**

- Alain M. Robert, A Course in p-adic Analysis (2000)

### Standard parts of infinitesimal quotients compute derivatives algebraically

**Remember:** Rounding the hyperreal quotient Δy/Δx by the standard part st(·) computes derivatives algebraically without ε–δ limits.

*True by definition.* Rank \#7920. MSC 26E35 (Nonstandard analysis), 03H05. arXiv math.CA, math.LO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In nonstandard calculus on the hyperreals \*ℝ, the standard part st(z) of a finite hyperreal z is the unique real number infinitely close to z; the derivative f′(x) is st((f(x + Δx) − f(x))/Δx) whenever this real value is independent of nonzero infinitesimal Δx.

**Problem.** Differentiation rules (sum, product, quotient, chain rule) become elementary algebraic identities followed by applying the ring homomorphism st(·), eliminating nested ε–δ quantifiers.

**How the definition helps.** Because st(·) is a ring homomorphism that kills every infinitesimal error term, expanding (f(x + Δx) − f(x))/Δx algebraically and discarding infinitesimal remainders is completely rigorous (our own). All logical work is encapsulated once and for all in constructing the hyperreal field \*ℝ via ultrafilters and Łoś's transfer principle (our own).

**Wikipedia:** [Nonstandard calculus](https://en.wikipedia.org/wiki/Nonstandard_calculus). It says: “In the hyperreal approach, the quantity Δx is taken to be an infinitesimal, a nonzero number that is closer to 0 than to any nonzero real. The manipulations displayed above then show that Δy/Δx is infinitely close to 2x, so the derivative of f at x is then 2x. Discarding the "error term" is accomplished by an application of the standard part function.”

**Sources:**

- H. J. Keisler, Elementary Calculus: An Infinitesimal Approach (1986)

### Normality and fuzzy convexity turn fuzzy numbers into closed-interval arithmetic

**Remember:** Requiring normality and fuzzy convexity makes every α-cut a closed interval, reducing fuzzy arithmetic to intervals.

*Makes the theorem clean to state or prove.* Rank \#8602. MSC 26E50 (Fuzzy real analysis), 03E72, 62E86. arXiv math.CA, math.ST. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A fuzzy number is a normalized, fuzzy-convex, upper semicontinuous membership function u : ℝ → \[0, 1\] with compact support, meaning u attains 1 somewhere and every level set (α-cut) \[u\]\_α = {x : u(x) ≥ α} for α ∈ (0, 1\] is a nonempty closed bounded interval.

**Problem.** Arithmetic operations on fuzzy numbers defined by Zadeh's extension principle coincide level by level with crisp interval arithmetic on their α-cuts, turning fuzzy calculus into families of nested closed intervals.

**How the definition helps.** Fuzzy convexity forces each α-cut to be connected, upper semicontinuity makes it closed, and normality makes it nonempty, so every α-cut is a compact interval \[a\_α, b\_α\] on which continuous operations evaluate by endpoints (our own). Reassembling the nested interval family recovers the unique fuzzy result by the representation theorem (our own).

**Wikipedia:** [Fuzzy number](https://en.wikipedia.org/wiki/Fuzzy_number). It says: “A fuzzy number is thus a special case of a convex, normalized fuzzy set of the real line.”

**Sources:**

- D. Dubois and H. Prade, Fuzzy Sets and Systems: Theory and Applications (1980)

### Geometric averages of successive ratios give Maclaurin's chain

**Remember:** Writing the kth Maclaurin mean as a geometric mean of decreasing ratios S<sub>j</sub>/S<sub>j−1</sub> makes the chain decrease.

*True by definition.* Rank \#8678. MSC 26E60 (Means), 26D15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Let Sₖ be the average of all products of k distinct positive entries, with S₀ = 1. The kth Maclaurin mean is the geometric mean of the first k ratios Sⱼ/Sⱼ₋₁. It equals the kth root of Sₖ, a formula that extends it to nonnegative entries.

**Problem.** The Maclaurin means do not increase as k increases. They start at the arithmetic mean and end at the geometric mean.

**How the definition helps.** Newton’s inequalities make the ratios Sⱼ/Sⱼ₋₁ nonincreasing, and a geometric mean cannot rise when a smaller term joins it (our own). The first mean S₁ is the arithmetic mean, and the nth root of Sₙ is the geometric mean (our own). Continuity extends the chain to zero entries (our own).

**Wikipedia:** [Maclaurin's inequality](https://en.wikipedia.org/wiki/Maclaurin%27s_inequality). It says: “Maclaurin's inequality can be proved using Newton's inequalities or a generalised version of Bernoulli's inequality.”

**Sources:**

- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### Inverting the mean-value slope of x<sup>p</sup> unifies logarithmic, identric, and power means

**Remember:** Setting S<sub>p</sub>(x,y) to the mean-value point of x<sup>p</sup> unifies the geometric, logarithmic, identric, and arithmetic means.

*Makes the theorem clean to state or prove.* Rank \#9300. MSC 26E60 (Means), 26A24. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For positive x ≠ y and real p ∉ {0, 1}, the Stolarsky mean S<sub>p</sub>(x, y) = ((x<sup>p</sup> − y<sup>p</sup>)/(p(x − y)))<sup>1/(p−1)</sup> is the unique point ξ between x and y where the derivative of t<sup>p</sup> equals its secant slope on \[x, y\], extended continuously to p = 0 and p = 1.

**Problem.** As p varies over ℝ, S<sub>p</sub>(x, y) increases continuously and recovers the geometric mean at p = −1, the logarithmic mean as p → 0, the identric mean as p → 1, and the arithmetic mean at p = 2, proving G ≤ L ≤ I ≤ A in one sweep.

**How the definition helps.** Defining the mean as the inverse of f′ on a secant slope guarantees x &lt; S<sub>p</sub>(x, y) &lt; y directly by the mean value theorem and yields the logarithmic and identric means automatically by choosing f(t) = ln t and t ln t (our own). The hard work is proving monotonicity of S<sub>p</sub> in p using convexity of the divided difference in the exponent (our own).

**Wikipedia:** [Stolarsky mean](https://en.wikipedia.org/wiki/Stolarsky_mean). It says: “It is derived from the mean value theorem, which states that a secant line, cutting the graph of a differentiable function f at (x,f(x)) and (y,f(y)), has the same slope as a line tangent to the graph at some point ξ in the interval \[x,y\].”

**Sources:**

- K. B. Stolarsky, Generalizations of the logarithmic mean, Math. Mag. 48 (1975) 87–92

### Power-weighted averages interpolate smoothly from min to max without taking roots

**Remember:** Defining the Lehmer mean L<sub>p</sub>(x) = ∑ x<sub>k</sub><sup>p</sup> / ∑ x<sub>k</sub><sup>p−1</sup> interpolates min, harmonic, arithmetic, and max monotonically.

*True by definition.* Rank \#10829. MSC 26E60 (Means), 26D15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For positive reals x<sub>1</sub>, …, x<sub>n</sub> and any real exponent p, the Lehmer mean is L<sub>p</sub>(x) = (∑ x<sub>k</sub><sup>p</sup>)/(∑ x<sub>k</sub><sup>p−1</sup>), an ordinary weighted average of the entries with weights proportional to x<sub>k</sub><sup>p−1</sup>.

**Problem.** L<sub>p</sub>(x) is nondecreasing in p across all of ℝ, equals the harmonic mean at p = 0, the geometric mean at p = 1/2 (for n = 2), the arithmetic mean at p = 1, and approaches min(x) as p → −∞ and max(x) as p → +∞.

**How the definition helps.** Writing L<sub>p</sub>(x) as a positive weighted average with self-weights x<sub>k</sub><sup>p−1</sup> immediately bounds it between min(x) and max(x) without needing pth roots, and differentiating in p gives a weighted variance of x<sub>k</sub> and ln x<sub>k</sub> that is nonnegative by Chebyshev's sum inequality (our own). This gives a rational alternative to Hölder power means (our own).

**Wikipedia:** [Lehmer mean](https://en.wikipedia.org/wiki/Lehmer_mean). It says: “The Lehmer mean is an alternative to power means for interpolating between minimum and maximum via arithmetic mean and harmonic mean.”

**Sources:**

- P. S. Bullen, Handbook of Means and Their Inequalities (2003)

### A coordinate change orders quasi-arithmetic means

**Remember:** Defining M<sub>f</sub>(x) = f⁻¹(∑ wᵢ f(xᵢ)) reduces comparing M<sub>f</sub> ≤ M<sub>g</sub> to checking whether g∘f⁻¹ is convex.

*True by definition.* Rank \#12346. MSC 26E60 (Means), 26D15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let f be continuous and strictly increasing on an interval. The f-mean applies f to each input, takes a weighted average with nonnegative weights summing to one, then applies the inverse of f. So it is the ordinary weighted mean in the coordinate u = f(x).

**Problem.** Let f and g be continuous and strictly increasing on one interval. The f-mean never exceeds the g-mean for any finite weighted list exactly when g composed with the inverse of f is convex.

**How the definition helps.** In the coordinate u = f(x), applying the increasing g turns the comparison into Jensen’s inequality for h = g composed with the inverse of f (our own). Two-point lists show that the comparison forces h to be convex (our own). Conversely, induction extends the chord inequality of h to all finite weighted lists (our own).

**Wikipedia:** [Quasi-arithmetic mean](https://en.wikipedia.org/wiki/Quasi-arithmetic_mean). It says: “in order to ensure that an average of any finite (or infinite) subset of values within J will always correspond to a value in I.”

**Sources:**

- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### Stieltjes integrals represent every continuous linear functional on C\[0, 1\]

**Remember:** Weighting partition sums by g(xᵢ) − g(xᵢ₋₁) unites point masses and densities into the dual of C\[0, 1\].

*Makes the theorem clean to state or prove.* Rank \#645. MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type), 28C05. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Riemann–Stieltjes integral of f against g weighs each piece \[xᵢ₋₁, xᵢ\] of a partition by g(xᵢ) − g(xᵢ₋₁) instead of its length. It is the limit of ∑ f(cᵢ)(g(xᵢ) − g(xᵢ₋₁)), for any tags cᵢ in the pieces, as the longest piece shrinks to zero.

**Problem.** Every continuous linear functional A on real C\[0,1\] with its supremum norm satisfies A(f) = ∫ f dα for some α of bounded variation.

**How the definition helps.** Increments of g can encode point masses, through jumps, and spread-out mass in one formula (our own). Riesz’s representation theorem supplies an integrator α of bounded variation for each continuous linear functional.

**Wikipedia:** [Riesz–Markov–Kakutani representation theorem](https://en.wikipedia.org/wiki/Riesz%E2%80%93Markov%E2%80%93Kakutani_representation_theorem), [Riemann–Stieltjes integral](https://en.wikipedia.org/wiki/Riemann%E2%80%93Stieltjes_integral). It says: “The Riemann–Stieltjes integral appears in the original formulation of F. Riesz's theorem which represents the dual space of the Banach space C\[a,b\] of continuous functions in an interval \[a,b\] as Riemann–Stieltjes integrals against functions of bounded variation.”

**Sources:**

- [T. J. Stieltjes, Recherches sur les fractions continues, Annales de la Faculté des sciences de Toulouse 8 (1894)](https://doi.org/10.5802/afst.108)

### Weak derivatives determine unique absolutely continuous representatives

**Remember:** Defining g = f′ via ∫ fφ′ = −∫ gφ forces f to agree almost everywhere with a unique integral of g.

*Makes the theorem clean to state or prove.* Rank \#1275. MSC 26A46 (Absolutely continuous real functions in one variable). arXiv math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On (a, b), an integrable g is the weak derivative of an integrable f if ∫fφ′ = −∫gφ for every smooth φ with compact support in (a, b). This is the integration by parts formula, taken as the definition.

**Problem.** Let f be an integrable real function on a bounded interval with an integrable weak derivative. Then exactly one absolutely continuous function on the closed interval equals f almost everywhere.

**How the definition helps.** The indefinite integral G of g has weak derivative g, so f − G has weak derivative zero (our own). A function with weak derivative zero on an interval is constant almost everywhere, so f agrees almost everywhere with a constant plus G (our own). That function is absolutely continuous on \[a, b\], and continuity makes it the only such function (our own).

**Wikipedia:** [Absolute continuity](https://en.wikipedia.org/wiki/Absolute_continuity). It says: “it coincides almost everywhere with an absolutely continuous function”

**Sources:** none listed.

### The Lebesgue point condition makes the indefinite integral differentiable there

**Remember:** Requiring average \|f − f(x)\| over \[x−h, x+h\] to vanish lets ∫ f differentiate to f(x) without continuity.

*True by definition. Confidence: medium.* Rank \#4664. MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems), 28A15. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A point x is a Lebesgue point of a locally integrable f if the average of \|f − f(x)\| over \[x − h, x + h\] tends to zero as h → 0. This weakens continuity at x but still controls averages of f near x, which is what difference quotients of its integral are (our own).

**Problem.** Let F(x) be the integral of f from a to x. Then F′(x) = f(x) at every Lebesgue point x of f inside the interval.

**How the definition helps.** The difference quotient of F at x minus f(x) is an average of f − f(x) over an interval of length \|h\|, at most twice the average of \|f − f(x)\| over \[x − \|h\|, x + \|h\|\] (our own). At a Lebesgue point this tends to zero. The Lebesgue differentiation theorem makes almost every point a Lebesgue point.

**Wikipedia:** [Lebesgue differentiation theorem](https://en.wikipedia.org/wiki/Lebesgue_differentiation_theorem). It says: “The points x for which this is true are called the Lebesgue points of f.”

**Sources:** none listed.

### Free tags turn gauge Riemann sums into the Lebesgue integral

**Remember:** Allowing tags tⱼ outside each piece Iⱼ ⊂ (tⱼ−δ(tⱼ), tⱼ+δ(tⱼ)) turns the gauge integral into Lebesgue's.

*Makes the theorem clean to state or prove.* Rank \#5635. MSC 26A39 (Denjoy and Perron integrals, other special integrals), 28A25. arXiv math.CA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The McShane integral is a gauge integral with free tags: each tag tⱼ may lie anywhere in \[a, b\], not only in its interval Iⱼ. For a gauge δ, which is a positive function on \[a, b\], a partition is fine if each Iⱼ lies within δ(tⱼ) of tⱼ. The integral is S if, for every ε &gt; 0, some δ makes every fine sum ∑ f(tⱼ)·length(Iⱼ) differ from S by less than ε.

**Problem.** A function on \[a, b\] is McShane integrable exactly when it is Lebesgue integrable, with the same integral.

**How the definition helps.** Freeing the tags forces absolute integrability, which is what the Lebesgue integral requires (our own). The McShane–Lebesgue equivalence theorem proves that the two integrals agree (our own).

**Wikipedia:** [McShane integral](https://en.wikipedia.org/wiki/McShane_integral). It says: “The fact that the tags are allowed to be outside the subintervals is why the partition is called free. It's also the only difference between the definitions of the Henstock-Kurzweil integral and the McShane integral.”

**Sources:**

- [E. J. McShane, A unified theory of integration, The American Mathematical Monthly 80 (1973) 349–359](https://doi.org/10.1080/00029890.1973.11993291)

### Completely monotone as a Laplace transform makes derivative signs alternate

**Remember:** Writing f(x) = ∫ e<sup>(−xt)</sup> dμ(t) pulls down (−t)ⁿ per derivative, making alternating signs (−1)ⁿf⁽ⁿ⁾ ≥ 0 instant.

*True by definition. Confidence: medium.* Rank \#7159. MSC 26A48 (Monotonic functions, generalizations), 44A10. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Call f completely monotone if f(x) = ∫ exp(−xt) dμ(t) for one positive Borel measure μ on \[0, ∞), with the integral finite for every x &gt; 0. So f is a mixture of the decaying exponentials exp(−xt), whose nth derivatives have sign (−1)ⁿ.

**Problem.** Every completely monotone function f is smooth on (0, ∞), and (−1)ⁿf⁽ⁿ⁾(x) ≥ 0 for every n and every x &gt; 0.

**How the definition helps.** Differentiating under the integral gives (−1)ⁿf⁽ⁿ⁾(x) = ∫ tⁿexp(−xt) dμ(t) ≥ 0 (our own). Near x₀ &gt; 0, a constant times exp(−x₀t/2) dominates each integrand, so dominated convergence justifies this (our own). Bernstein’s theorem gives the converse (our own).

**Wikipedia:** [Bernstein's theorem on monotone functions](https://en.wikipedia.org/wiki/Bernstein%27s_theorem_on_monotone_functions). It says: “it is the Laplace transform of a positive Borel measure”

**Sources:**

- [Serge Bernstein, Sur les fonctions absolument monotones, Acta Mathematica 52 (1929), 1–66.](https://doi.org/10.1007/BF02592679)

### Absolute monotonicity forces real analyticity

**Remember:** Requiring all derivatives to be nonnegative caps Taylor partial sums by f(y) and forces analyticity.

*Rules out counterexamples.* Rank \#8159. MSC 26A48 (Monotonic functions, generalizations), 26E05. arXiv math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A smooth real function is absolutely monotone on an interval if it and all its derivatives are nonnegative there.

**Problem.** Every absolutely monotone function on an open interval is real analytic there. That means its Taylor series equals the function near each point.

**How the definition helps.** All derivatives are nonnegative, so every Taylor partial sum at x is at most the value f(y) at any point y to the right of x (our own). Bernstein’s theorem uses these bounds to show that the Taylor remainder tends to zero. The function equal to exp(−1/x) for x &gt; 0 and zero elsewhere is smooth and nondecreasing, but its Taylor series at zero vanishes (our own).

**Wikipedia:** [Absolutely and completely monotonic functions and sequences](https://en.wikipedia.org/wiki/Absolutely_and_completely_monotonic_functions_and_sequences). It says: “A function that is absolutely monotonic on the open interval (a,b) can be extended to an analytic function on the open disk”

**Sources:** none listed.

### Dini continuity makes Fourier series converge pointwise

**Remember:** Requiring ∫ ω(r)/r dr &lt; ∞ near zero makes the Fourier difference quotient integrable for Riemann–Lebesgue.

*Rules out counterexamples.* Rank \#8907. MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable), 42A20. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Let ω(r) be the supremum of \|f(y) − f(x)\| over points y within distance r of x. Then f is Dini continuous at x if ω(r)/r has finite integral near zero, so the slope (f(x + t) − f(x))/t is integrable near t = 0.

**Problem.** The Fourier series of an integrable periodic function converges to its value at every point where it is Dini continuous.

**How the definition helps.** The Fourier error at x integrates roughly this slope against sin((n + ½)t), and Dini continuity makes it integrable (our own). The Riemann–Lebesgue lemma then sends the integral to zero (our own). Mere continuity is not enough: du Bois-Reymond gave a continuous periodic function whose Fourier series diverges at a point (our own).

**Wikipedia:** [Dini test](https://en.wikipedia.org/wiki/Dini_test). It says: “Then the Fourier series of f converges at t to f(t).”

**Sources:** none listed.

### Everywhere approximate continuity gives the intermediate value property

**Remember:** Density-one continuity makes bounded functions derivatives of their integrals, giving the Darboux property.

*Rules out counterexamples.* Rank \#9533. MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable), 26A24. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A measurable real function f is approximately continuous at x if the following holds for each ε &gt; 0. As h → 0, the fraction of \[x − h, x + h\] where f differs from f(x) by more than ε tends to zero.

**Problem.** A real function approximately continuous at every point of an open interval takes every value between any two of its values.

**How the definition helps.** Everywhere approximate continuity makes a bounded function the derivative of its indefinite integral, and Darboux’s theorem gives derivatives every intermediate value (our own). For an unbounded function, first apply arctangent, which keeps approximate continuity (our own). A step from zero to one is approximately continuous except at the jump, and it skips values (our own).

**Wikipedia:** [Approximately continuous function](https://en.wikipedia.org/wiki/Approximately_continuous_function). It says: “when f is essentially bounded, its points of approximate continuity coincide with its Lebesgue points.”

**Sources:** none listed.

### Gamma normalization makes fractional integration orders add

**Remember:** Convolving with t<sup>(α−1)</sup>/Γ(α) lets the Beta integral collapse I<sup>α∘I^β</sup> into I<sup>(α+β)</sup> for all α, β &gt; 0.

*True by definition.* Rank \#10313. MSC 26A33 (Fractional derivatives and integrals), 44A35. arXiv math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For α &gt; 0, integration of order α convolves f on \[0, t\] with the kernel tᵅ⁻¹/Γ(α), where Γ is the gamma function. That is, it sends f to the function t ↦ ∫₀ᵗ (t − s)ᵅ⁻¹ f(s) ds / Γ(α).

**Problem.** Take an integrable input on \[0,T\] and positive orders α and β. Integrating successively gives integration of order α + β almost everywhere.

**How the definition helps.** Convolving the powers tᵅ⁻¹ and tᵝ⁻¹ gives tᵅ⁺ᵝ⁻¹ times the beta integral Γ(α)Γ(β)/Γ(α + β), so dividing by Γ(α)Γ(β) leaves exactly the kernel of order α + β (our own). Substituting s = tu reduces the convolution to this integral on \[0, 1\] (our own).

**Paper or page:** [An extension of the Cartwright-McMullen theorem in fractional calculus for the smooth Stieltjes case](https://arxiv.org/abs/2309.07148v1). It says: “The Index Law holds. That is, $J<sub>a<sup>+</sup></sub><sup>\\alpha </sup> \\circ J<sub>a<sup>+</sup></sub><sup>\\beta </sup>=J<sub>a<sup>+</sup></sub><sup>\\alpha +\\beta </sup>$ for all $\\alpha ,\\beta &gt; 0$.”

**Sources:** none listed.

### Eudoxus reals multiply by composition, making multiplication associative

**Remember:** Defining reals as almost-homomorphisms ℤ → ℤ mod bounded error makes multiplication composition, hence associative.

*True by definition.* Rank \#10361. MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 12J15. arXiv math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An almost homomorphism is a map f from ℤ to ℤ with f(m + n) − f(m) − f(n) bounded over all integers m, n. A Eudoxus real is a class of almost homomorphisms whose differences are bounded, and two classes multiply by composing representatives.

**Problem.** Multiplication of Eudoxus reals is associative.

**How the definition helps.** Composition of functions is associative, so associativity holds already for representatives (our own). The work goes into showing that composition respects bounded differences (our own).

**nLab:** [Eudoxus real number](https://ncatlab.org/nlab/show/Eudoxus+real+number). It says: “becomes a commutative ring whose addition and multiplication are descended from + and ∘ on AL(ℤ).”

**Sources:** none listed.

### Dini derivatives always exist, making Denjoy–Young–Saks hypothesis-free

**Remember:** Replacing limits with one-sided lim sup and lim inf in \[−∞, +∞\] lets every real function have four derivatives.

*Makes the theorem clean to state or prove.* Rank \#11338. MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems), 26A27. arXiv math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The four Dini derivatives of f at t are the upper and lower limits of the slope (f(t + h) − f(t))/h, with ±∞ allowed. Two take h to zero from the right, and two from the left. Unlike the derivative, they exist at every interior point.

**Problem.** Almost everywhere on an interval, a real function has a finite derivative, or both upper Dini derivatives are +∞ and both lower ones are −∞. Otherwise one upper derivative equals the lower one from the opposite side and is finite, while the other upper is +∞ and the other lower is −∞.

**How the definition helps.** Because the four Dini derivatives exist for every function, the theorem needs no hypothesis on f (our own). The Denjoy–Young–Saks theorem does the work of limiting their patterns outside a null set (our own).

**Wikipedia:** [Dini derivative](https://en.wikipedia.org/wiki/Dini_derivative), [Denjoy–Young–Saks theorem](https://en.wikipedia.org/wiki/Denjoy%E2%80%93Young%E2%80%93Saks_theorem). It says: “The functions are defined in terms of the infimum and supremum in order to make the Dini derivatives as "bullet proof" as possible, so that the Dini derivatives are well-defined for almost all functions”

**Sources:**

- [Grace Chisholm Young, On the derivates of a function, Proceedings of the London Mathematical Society 15 (1917) 360–384](https://doi.org/10.1112/plms/s2-15.1.360)

### Regular variation lets scaling ratios invert growth indices

**Remember:** Requiring f(ax)/f(x) → a<sup>ρ</sup> makes asymptotics behave like power laws, so inverses scale with exponent 1/ρ.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11595. MSC 26A12 (Rate of growth of functions, orders of infinity, slowly varying functions). arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A positive measurable function f on a half-line varies regularly with index ρ if, for every a &gt; 0, the ratio f(ax)/f(x) tends to a<sup>ρ</sup> as x → ∞. So stretching the input by a stretches the output by about a<sup>ρ</sup>.

**Problem.** If a positive, continuous, strictly increasing function varies regularly with index ρ &gt; 0, its inverse varies regularly with index 1/ρ.

**How the definition helps.** Read backwards, the definition says that multiplying the output by a needs an input stretch of about a<sup>(1/ρ)</sup> (our own). For b &lt; a<sup>(1/ρ)</sup> &lt; c, it gives f(bx) &lt; a·f(x) &lt; f(cx) for large x, and f takes every large value, so the inverse ratio lies between b and c (our own). Letting b and c approach a<sup>(1/ρ)</sup> gives the limit (our own).

**Wikipedia:** [Slowly varying function](https://en.wikipedia.org/wiki/Slowly_varying_function). It says: “Similarly, a regularly varying function is a function of a real variable whose behaviour at infinity is similar to the behaviour of a power law function”

**Sources:** none listed.

### Friedrichs mollifiers approximate rough Lᵖ functions smoothly by convolution

**Remember:** Convolving f with a rescaled unit-mass smooth bump η\_ε shifts derivatives onto η\_ε while keeping f\_ε → f.

*Makes the theorem clean to state or prove.* Rank \#353. MSC 26B35 (Special properties of functions of several variables, Hölder conditions, etc.), 46F05, 41A35. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Friedrichs mollifier is a rescaled kernel η\_ε(x) = ε⁻ⁿη(x/ε) built from a nonnegative smooth compactly supported bump η with ∫ η = 1; the mollification is f\_ε = η\_ε ∗ f.

**Problem.** Smooth functions with compact support are dense in Lᵖ(ℝⁿ) for 1 ≤ p &lt; ∞, and f\_ε → f uniformly on compacta whenever f is continuous.

**How the definition helps.** Differentiation passes onto the smooth factor η\_ε inside the convolution integral, making f\_ε automatically C<sup>∞</sup>, while unit mass and shrinking support ε → 0 bound ‖f\_ε − f‖<sub>p</sub> by the translation continuity of Lᵖ (our own).

**Wikipedia:** [Mollifier](https://en.wikipedia.org/wiki/Mollifier). It says: “mollifiers (also known as approximations to the identity) are particular smooth functions, used for example in distribution theory to create sequences of smooth functions approximating nonsmooth (generalized) functions, via convolution.”

**Sources:**

- K. O. Friedrichs, The identity of weak and strong extensions of differential operators, Trans. AMS 55 (1944), 132–151

### Duality total variation is automatically lower semicontinuous in L¹

**Remember:** Defining TV(f) = sup ∫ f div φ over \|φ\| ≤ 1 expresses variation as a sup of L¹-continuous maps, so it is LSC.

*True by definition.* Rank \#473. MSC 26B30 (Absolutely continuous real functions of several variables, functions of bounded variation), 49J45, 49Q20. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For f in L¹(Ω), the total variation is the supremum of ∫ f div φ over continuously differentiable vector fields φ with compact support in Ω and \|φ\| ≤ 1.

**Problem.** If fₙ → f in L¹(Ω), then the total variation of f is at most the limit inferior of the total variations of fₙ.

**How the definition helps.** The total variation is a supremum of integrals ∫ f div φ, and each is continuous in f for the L¹ distance, since div φ is bounded (our own). So each test integral for f is the limit of those for fₙ, and it is at most the limit inferior of their variations (our own). Taking the supremum over φ gives the claim (our own).

**Wikipedia:** [Bounded variation](https://en.wikipedia.org/wiki/Bounded_variation), [Total variation](https://en.wikipedia.org/wiki/Total_variation). It says: “lim infₙ→∞ V(uₙ,Ω) ≥ V(u,Ω) which is exactly the definition of lower semicontinuity.”

**Sources:** none listed.

### Only proper closed convex functions equal their Fenchel biconjugate

**Remember:** Properness and closed sublevel sets guarantee separating hyperplanes, making f\*\* = f (Fenchel–Moreau).

*Rules out counterexamples.* Rank \#665. MSC 26B25 (Convexity of real functions of several variables, generalizations), 49N15. arXiv math.OC, math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** An extended real function f is proper if it never takes −∞ and is finite somewhere. It is lower semicontinuous if each set {x : f(x) ≤ c} is closed. Its biconjugate f\*\* is the supremum of the continuous affine functions below f, which equals the conjugate of the conjugate of f (our own).

**Problem.** On a Hausdorff locally convex space, every extended real function satisfies f\*\* ≤ f, using the continuous dual. Equality holds exactly for proper lower semicontinuous convex functions and the two constant functions +∞ and −∞.

**How the definition helps.** The biconjugate is a supremum of functions below f, so f\*\* ≤ f (our own). A supremum of continuous affine functions is convex and lower semicontinuous, and it is proper unless it is identically +∞ or −∞ (our own). Fenchel–Moreau separation shows that every proper lower semicontinuous convex f is recovered this way (our own). If f takes the value −∞, no affine function lies below it, so f\*\* is identically −∞ (our own).

**Wikipedia:** [Fenchel–Moreau theorem](https://en.wikipedia.org/wiki/Fenchel%E2%80%93Moreau_theorem), [Proper convex function](https://en.wikipedia.org/wiki/Proper_convex_function). It says: “a proper convex function is an extended real-valued convex function with a non-empty domain, that never takes on the value −∞ and also is not identically equal to +∞.”

**Sources:**

- [W. Fenchel, On conjugate convex functions, Canadian Journal of Mathematics 1 (1949)](https://doi.org/10.4153/CJM-1949-007-x)
- [J. J. Moreau, Proximité et dualité dans un espace hilbertien, Bulletin de la Société Mathématique de France 93 (1965)](https://doi.org/10.24033/bsmf.1625)

### Local Lipschitz continuity on ℝⁿ guarantees differentiability almost everywhere

**Remember:** Bounding local ratios \|f(x)−f(y)\| ≤ L\|x−y\| forces Fréchet differentiability almost everywhere on ℝⁿ (Rademacher).

*Rules out counterexamples.* Rank \#1335. MSC 26B05 (Continuity and differentiation questions), 26B35, 30L15. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A map f : U → ℝᵐ on an open set U ⊆ ℝⁿ is locally Lipschitz continuous if every point of U has a neighborhood on which \|f(x) − f(y)\| ≤ L \|x − y\| for some finite constant L.

**Problem.** Every locally Lipschitz map f : U → ℝᵐ is Fréchet differentiable at almost every point of U (Rademacher's theorem).

**How the definition helps.** A uniform local Lipschitz constant guarantees that restriction to every line is absolutely continuous, giving directional derivatives almost everywhere by Fubini's theorem and Lebesgue's one-variable theorem (our own). The hard work is upgrading directional derivatives to a single linear Fréchet approximation by integrating against smooth test functions to prove linearity and using a countable dense set of directions (our own).

**Wikipedia:** [Rademacher's theorem](https://en.wikipedia.org/wiki/Rademacher%27s_theorem). It says: “If U is an open subset of Rn and f: U → Rm is locally Lipschitz continuous, then f is differentiable almost everywhere in U; that is, the points in U at which f is not differentiable form a set of Lebesgue measure zero.”

**Sources:**

- L. C. Evans and R. F. Gariepy, Measure Theory and Fine Properties of Functions (1992)

### Log-concavity survives marginal integration

**Remember:** Writing log-concavity multiplicatively as F((1−λ)x + λy) ≥ F(x)<sup>(1−λ)</sup>F(y)<sup>λ</sup> handles zeros and Prékopa–Leindler.

*Makes the theorem clean to state or prove.* Rank \#3244. MSC 26B25 (Convexity of real functions of several variables, generalizations), 26D15. arXiv math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A nonnegative function F is log-concave if F((1 − λ)x + λy) ≥ F(x)<sup>(1−λ)</sup>·F(y)<sup>λ</sup> for every λ strictly between zero and one. Unlike asking that log F be concave, this allows zeros.

**Problem.** Let F be a nonnegative measurable log-concave function on a product of Euclidean spaces, with finite integrals over all second-variable slices. Integrating over the second variable gives a log-concave function of the first.

**How the definition helps.** On slices, log-concavity says the middle slice is at least the geometric mean of the two end slices at matching points, which is the hypothesis of the Prékopa–Leindler inequality (our own). That inequality gives the same bound for their integrals (our own).

**Wikipedia:** [Logarithmically concave function](https://en.wikipedia.org/wiki/Logarithmically_concave_function). It says: “is log-concave (see Prékopa–Leindler inequality).”

**Sources:** none listed.

### Whitney jet compatibility characterizes smooth extensions off closed sets

**Remember:** Pairing values f(x) with Taylor slopes p(x) uniformly on compacta is exact for extending off any closed set.

*Rules out counterexamples.* Rank \#4735. MSC 26B05 (Continuity and differentiation questions). arXiv math.CA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A first-order Whitney jet on a closed set in Euclidean space gives each point a value f(x) and a continuous slope vector p(x) that agree to first order. That is, on each compact subset, \|f(y) − f(x) − p(x)·(y − x)\|/‖y − x‖ tends to zero uniformly as distinct points approach each other.

**Problem.** A first-order Whitney jet on a closed subset of Euclidean space extends to a continuously differentiable function with the prescribed values and slopes.

**How the definition helps.** Whitney’s extension theorem shows that this compatibility is all an extension needs, by gluing local Taylor polynomials off the closed set (our own). It rules out, for example, value zero and slope one on {0, 1, ½, ⅓, …}, since along that sequence the slope at zero would have to be zero (our own).

**Wikipedia:** [Whitney extension theorem](https://en.wikipedia.org/wiki/Whitney_extension_theorem). It says: “it is possible to extend a given function of A in such a way as to have prescribed derivatives”

**Sources:**

- [Hassler Whitney, Analytic extensions of differentiable functions defined in closed sets (1934)](https://doi.org/10.1090/S0002-9947-1934-1501735-3)

### Level-set perimeters build BV variation via the coarea formula

**Remember:** Integrating the Caccioppoli perimeter of {f &gt; t} over t breaks BV variation into slices, so clipping lowers it.

*True by definition.* Rank \#6326. MSC 26B30 (Absolutely continuous real functions of several variables, functions of bounded variation). arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The variation of f on Ω is the integral, over all heights t, of the perimeter of the level set {x ∈ Ω : f(x) &gt; t}. The perimeter of E is the supremum of ∫<sub>E</sub> div φ over smooth compactly supported vector fields φ on Ω with ‖φ‖ ≤ 1.

**Problem.** Let f be integrable with finite variation on an open Euclidean set. Clipping its values to \[a,b\], where a ≤ 0 ≤ b, cannot increase its variation.

**How the definition helps.** Clipping to \[a, b\] keeps the level sets for heights between a and b and makes the others empty or all of Ω, which have zero perimeter in Ω (our own). So the clipped variation integrates fewer perimeters (our own). Clipping toward an interval containing zero keeps f integrable (our own), and the coarea theorem matches this variation with the usual one.

**Paper or page:** [Free-Boundary Monotonicity for Almost-Minimizers of the Relative Perimeter](https://arxiv.org/abs/2407.05039v2). It says: “\|Df\|(Ω) = ∫ℝ P(Eₜ; Ω) dt”

**Sources:** none listed.

### Subtracting quadratics gives strong monotonicity of subgradients

**Remember:** Defining ρ-strong convexity as f − (ρ/2)‖x‖² being convex immediately adds ρ‖x−y‖² to subgradient monotonicity.

*True by definition.* Rank \#7227. MSC 26B25 (Convexity of real functions of several variables, generalizations). arXiv math.CA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For ρ &gt; 0, a function on Euclidean space is strongly convex with constant ρ if subtracting ρ‖x‖²/2 leaves a convex function. A subgradient of a function at x is the slope p of an affine function that lies below the graph and touches it at x.

**Problem.** For a strongly convex function with constant ρ, subgradients p at x and q at y satisfy ⟨p − q, x − y⟩ ≥ ρ‖x − y‖².

**How the definition helps.** Subtracting the quadratic shifts each subgradient p at x to p − ρx, a subgradient of the convex remainder (our own). Adding the two supporting inequalities of the convex remainder gives ⟨(p − ρx) − (q − ρy), x − y⟩ ≥ 0 (our own). Expanding this inner product gives the bound (our own).

**Paper or page:** [New Douglas-Rashford Splitting Algorithms for Generalized DC Programming with Applications in Machine Learning](https://arxiv.org/abs/2404.14800v1). It says: “If f is ρ-strongly convex, then ∂f is ρ-strongly monotone.”

**Sources:** none listed.

### Lusin's property N prevents uncounted area in the area formula

**Remember:** Requiring null sets to map to null sets ensures nondifferentiable points contribute zero to Federer's area sum.

*Rules out counterexamples.* Rank \#8965. MSC 26B15 (Integration of real functions of several variables: length, area, volume), 26B05. arXiv math.CA. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A map f has Lusin’s property N if it sends every Lebesgue null set to a null set. An approximate derivative at x is a linear map A with f(x + h) − f(x) − Ah = o(‖h‖) as h → 0 through a set of density one at zero.

**Problem.** Let f map an open subset of ℝⁿ to ℝⁿ, with an approximate derivative almost everywhere and property N. Then the integral of the absolute determinant of that derivative equals the integral, over target points, of the number of preimages.

**How the definition helps.** Property N stops the null set where f has no approximate derivative from carrying any image area, so only the differentiable pieces count (our own). Federer’s area theorem gives the formula on those pieces (our own). The Cantor function lacks property N: it has derivative zero almost everywhere but maps the null Cantor set onto the unit interval (our own).

**Paper or page:** [Local L¹-convergence of Jacobians of Sobolev homeomorphisms via area formula](https://arxiv.org/abs/2501.11106v2). It says: “If f satisfies the Lusin condition (N), then for any measurable function”

**Sources:** none listed.

### Ridge functions reduce multivariate representation to one-dimensional profiles

**Remember:** Composing a 1D profile g with a linear projection a·x + b turns multivariate superpositions into planar waves.

*Makes the theorem clean to state or prove.* Rank \#9591. MSC 26B40 (Representation and superposition of functions), 41A63. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A ridge function on ℝᵈ is a function of the form f(x) = g(a · x + b), composing a univariate profile function g : ℝ → ℝ with an affine functional x ↦ a · x + b.

**Problem.** Linear combinations of ridge functions are dense in C(K) on compact K ⊆ ℝᵈ (and recover functions from hyperplane integrals via the Radon transform), while single-hidden-layer neural networks are finite sums of ridge functions with a fixed activation profile.

**How the definition helps.** Collapsing d variables onto a single direction a · x makes a ridge function constant along every hyperplane orthogonal to a, reducing derivatives, Fourier slices, and approximation properties to the univariate profile g (our own). The hard work in density and tomography theorems is combining directions across the sphere to reconstruct arbitrary multivariate dependence via plane-wave or Radon inversion (our own).

**Wikipedia:** [Ridge function](https://en.wikipedia.org/wiki/Ridge_function). It says: “In mathematics, a ridge function is any function f:ℝd→ℝ that can be written as the composition of an univariate function g:ℝ→ℝ, that is called a profile function, with an affine transformation, given by a direction vector a∈ℝd with shift b∈ℝ.”

**Sources:**

- A. Pinkus, Ridge Functions (2015)

### Uniform limits of real-rooted polynomials preserve real roots under differentiation

**Remember:** Closing real-rooted polynomials under locally uniform limits creates the Laguerre–Pólya monoid closed under d/dx.

*Makes the theorem clean to state or prove.* Rank \#6383. MSC 26C05 (Real polynomials: analytic properties, etc.), 30C15, 30D10. arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Laguerre–Pólya class consists of all entire functions that are locally uniform limits on ℂ of sequences of polynomials whose roots are all real.

**Problem.** A function lies in the Laguerre–Pólya class if and only if it has a Hadamard product z<sup>m</sup> exp(a + bz + cz²) ∏ (1 − z/z<sub>n</sub>) exp(z/z<sub>n</sub>) with real b, c ≤ 0, real nonzero zeros z<sub>n</sub> satisfying ∑ 1/\|z<sub>n</sub>\|² &lt; ∞; moreover, the class is closed under multiplication and differentiation.

**How the definition helps.** Completing real-rooted polynomials under locally uniform convergence transfers Rolle's theorem and real-rootedness to transcendental limits automatically via Hurwitz's theorem (our own). The hard work of Laguerre and Pólya is proving that the limit class coincides exactly with genus-two Hadamard products with c ≤ 0, which then characterizes multiplier sequences (our own).

**Wikipedia:** [Laguerre–Pólya class](https://en.wikipedia.org/wiki/Laguerre%E2%80%93P%C3%B3lya_class). It says: “The Laguerre–Pólya class is the class of entire functions consisting of those functions which are locally the limit of a series of polynomials whose roots are all real.”

**Sources:**

- B. Ja. Levin, Distribution of Zeros of Entire Functions (1980)

### Net pole jumps of a real rational function count half-plane roots algebraically

**Remember:** Counting −∞→+∞ minus +∞→−∞ pole jumps defines the Cauchy index, turning Routh–Hurwitz root counts into algebra.

*Makes the theorem clean to state or prove.* Rank \#6451. MSC 26C15 (Real rational functions), 26C10. arXiv math.CA. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Cauchy index of a real rational function r(x) = p(x)/q(x) on an interval (a, b) is the number of real poles in (a, b) where r jumps from −∞ to +∞ minus the number where it jumps from +∞ to −∞.

**Problem.** If f(iy) = q(y) + i p(y) with deg p &lt; deg q, then the Cauchy index of p/q over (−∞, ∞) equals the difference between the number of roots of f in the right and left open half-planes (Routh–Hurwitz theorem).

**How the definition helps.** Each crossing of the imaginary axis by f(iy) rotates arg f(iy) by ±π precisely according to the jump direction of p(y)/q(y) across a pole of q, so the argument principle reduces directly to the Cauchy index (our own). Euclidean division (Sturm's algorithm) then computes this index purely from coefficients without locating any roots (our own).

**Wikipedia:** [Cauchy index](https://en.wikipedia.org/wiki/Cauchy_index). It says: “Then, the Cauchy index of r over the real line is the difference between the number of roots of f(z) located in the right half-plane and those located in the left half-plane.”

**Sources:**

- F. R. Gantmacher, The Theory of Matrices, Vol. 2 (1959)

### Upper-half-plane preservation forces rational Pick functions to interlace zeros

**Remember:** Preserving Im z &gt; 0 gives rational Nevanlinna functions positive residues and interlacing real zeros and poles.

*Makes the theorem clean to state or prove.* Rank \#7295. MSC 26C15 (Real rational functions), 30E05. arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Nevanlinna (Herglotz or Pick) function is a holomorphic function mapping the open upper half-plane {z ∈ ℂ : Im z &gt; 0} into {w ∈ ℂ : Im w ≥ 0}; in the rational case it is real on ℝ away from its poles.

**Problem.** Every nonconstant rational Nevanlinna function has the form a z + b + ∑ c<sub>k</sub>/(λ<sub>k</sub> − z) with a ≥ 0, b ∈ ℝ, distinct real poles λ<sub>k</sub>, and strictly positive residues c<sub>k</sub> &gt; 0, so its derivative is positive on ℝ and its real zeros strictly interlace its poles.

**How the definition helps.** Requiring Im f(z) ≥ 0 on the upper half-plane immediately rules out non-real poles and higher-order real poles, and forces every partial-fraction residue to have the sign that keeps Im f &gt; 0 near the real axis (our own). Positive derivative between consecutive poles then forces exactly one simple zero in each gap (our own).

**Wikipedia:** [Nevanlinna function](https://en.wikipedia.org/wiki/Nevanlinna_function). It says: “In mathematics, in the field of complex analysis, a Nevanlinna function is a complex function which is an analytic function on the open upper half-plane ℋ and has a non-negative imaginary part.”

**Sources:**

- W. F. Donoghue, Monotone Matrix Functions and Analytic Continuation (1974)

### Symmetric decreasing rearrangement never increases Sobolev gradient energy

**Remember:** Replacing each level set {u &gt; t} by an equal-volume ball preserves L<sup>p</sup> norms while lowering ∫\|∇u\|<sup>p</sup> (Pólya–Szegő).

*Makes the theorem clean to state or prove.* Rank \#2732. MSC 26D10 (Inequalities involving derivatives and differential and integral operators), 46E35. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The symmetric decreasing rearrangement u\* of a nonnegative measurable function u on ℝⁿ is the radially symmetric, radially nonincreasing function whose superlevel sets {u\* &gt; t} are centered balls with the same volume as {u &gt; t}.

**Problem.** For every nonnegative u ∈ W<sup>1,p</sup>(ℝⁿ) with 1 ≤ p &lt; ∞, the rearranged function u\* satisfies ∫ \|∇u\*\|<sup>p</sup> ≤ ∫ \|∇u\|<sup>p</sup> while keeping ‖u\*‖<sub>q</sub> = ‖u‖<sub>q</sub> for all q (Pólya–Szegő inequality).

**How the definition helps.** Matching level-set volumes makes every L<sup>q</sup> norm invariant by the layer-cake representation, reducing sharp Sobolev, Faber–Krahn, and capacity inequalities immediately to radial one-variable calculus (our own). The hard work combines the coarea formula with the isoperimetric inequality—balls minimize perimeter for fixed volume—and Hölder's inequality on each level surface (our own).

**Wikipedia:** [Pólya–Szegő inequality](https://en.wikipedia.org/wiki/P%C3%B3lya%E2%80%93Szeg%C5%91_inequality). It says: “In mathematical analysis, the Pólya–Szegő inequality (or Szegő inequality) states that the Sobolev energy of a function in a Sobolev space does not increase under symmetric decreasing rearrangement.”

**Sources:**

- E. H. Lieb and M. Loss, Analysis (2nd ed., 2001)

### Symmetric decreasing rearrangement maximizes product integrals

**Remember:** Replacing each upper level set {f &gt; t} by a centered ball of equal volume maximizes overlaps in Hardy–Littlewood.

*True by definition.* Rank \#4803. MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Symmetric decreasing rearrangement replaces each upper level set {f &gt; t} of a nonnegative function f by the ball of the same volume centered at zero. These nested balls are the upper level sets of a radially decreasing function, up to null sets (our own).

**Problem.** For two nonnegative measurable functions with finite upper level volumes at every positive height, rearranging both cannot decrease the integral of their product.

**How the definition helps.** Concentric balls are nested, so two of them overlap as much as any two sets of their volumes can. By Tonelli’s theorem, the product integral is the integral over pairs of heights of the volume where both functions exceed them (our own). Each such volume is at most the smaller volume, and concentric balls attain it.

**Wikipedia:** [Hardy–Littlewood inequality](https://en.wikipedia.org/wiki/Hardy%E2%80%93Littlewood_inequality). It says: “we continue by estimating the volume of the intersection by the minimum of the volumes of the two sets.”

**Sources:** none listed.

### Lower hemicontinuity with closed convex values guarantees continuous selections

**Remember:** Requiring lower hemicontinuity with nonempty closed convex values in a Banach space yields a continuous selection (Michael).

*Makes the theorem clean to state or prove.* Rank \#4125. MSC 26E25 (Set-valued functions), 54C65, 58C06. arXiv math.CA, math.GN. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A set-valued map F : X ⇉ Y is lower hemicontinuous (lower semicontinuous) if for every open set V ⊆ Y, the set {x ∈ X : F(x) ∩ V ≠ ∅} of points whose image meets V is open in X.

**Problem.** Every lower hemicontinuous map from a paracompact space X into nonempty closed convex subsets of a Banach space admits a continuous selection f(x) ∈ F(x), and this property characterizes paracompactness (Michael selection theorem).

**How the definition helps.** Lower hemicontinuity makes the open sets {x : F(x) meets B(y, ε)} cover X, so a locally finite partition of unity on paracompact X averages local constant picks into an ε-approximate selection inside convex values (our own). Iterating with geometric tolerances 2⁻ⁿ produces a uniformly Cauchy sequence whose limit lies in the closed values F(x) (our own).

**Wikipedia:** [Michael selection theorem](https://en.wikipedia.org/wiki/Michael_selection_theorem). It says: “Conversely, if any lower semicontinuous multimap from topological space X to a Banach space, with nonempty convex closed values, admits a continuous selection, then X is paracompact.”

**Sources:**

- E. Michael, Continuous selections I, Ann. of Math. 63 (1956) 361–382

### Smooth cutoff multipliers turn every formal power series into a C<sup>∞</sup> Taylor series

**Remember:** Multiplying a<sub>k</sub> x<sup>k</sup>/k! by a shrunk bump ψ(λ<sub>k</sub> x) makes any formal series converge in C<sup>∞</sup> with prescribed derivatives.

*Makes the theorem clean to state or prove.* Rank \#4874. MSC 26E10 (C<sup>∞</sup>-functions, quasi-analytic functions), 58C25. arXiv math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given an arbitrary sequence of real numbers (a<sub>k</sub>) and a smooth bump ψ equal to 1 near 0 and supported in (−1, 1), Borel's construction forms F(x) = ∑ (a<sub>k</sub>/k!) x<sup>k</sup> ψ(λ<sub>k</sub> x) with rapidly growing scales λ<sub>k</sub>.

**Problem.** Every formal power series ∑ (a<sub>k</sub>/k!) x<sup>k</sup> is the Taylor series at 0 of some smooth function F ∈ C<sup>∞</sup>(ℝ) (Borel's lemma), proving that Taylor coefficients impose no growth restriction on C<sup>∞</sup> functions.

**How the definition helps.** Because ψ(λ<sub>k</sub> x) ≡ 1 on a neighborhood of 0, each term contributes only to the kth derivative at 0, while choosing λ<sub>k</sub> large shrinks the support so tightly that the sup-norm of every lower derivative of the kth term stays below 2⁻ᵏ (our own). Termwise uniform convergence then yields a C<sup>∞</sup> function whose derivatives match (a<sub>k</sub>) exactly (our own).

**Wikipedia:** [Borel's lemma](https://en.wikipedia.org/wiki/Borel%27s_lemma). It says: “Exactly the same construction can be applied, without the auxiliary space U, to produce a smooth function on the interval I for which the derivatives at 0 form an arbitrary sequence.”

**Sources:**

- L. Hörmander, The Analysis of Linear Partial Differential Operators I (1983)

### The last maximal-norm coefficient index bounds zeros of p-adic power series

**Remember:** For non-Archimedean series with a<sub>n</sub> → 0, the last index N attaining max \|a<sub>n</sub>\| caps the number of zeros in the unit ball at N.

*Makes the theorem clean to state or prove.* Rank \#5708. MSC 26E30 (Non-Archimedean analysis), 11S80, 37P10. arXiv math.CA, math.NT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a nonzero power series f(x) = ∑<sub>n≥0</sub> a<sub>n</sub> x<sup>n</sup> over a non-Archimedean valuation ring R with \|a<sub>n</sub>\| → 0, its Strassmann index N is the largest integer achieving the maximum coefficient norm \|a<sub>N</sub>\| = max<sub>n≥0</sub> \|a<sub>n</sub>\|.

**Problem.** Every such convergent non-Archimedean power series has at most N zeros in the valuation ring R, and in particular only finitely many zeros (Strassmann's theorem).

**How the definition helps.** Because \|a<sub>n</sub>\| → 0, the maximum norm is attained and has a well-defined largest index N; dividing out a root r ∈ R via x − r shifts the tail norms so the Strassmann index drops strictly by at least 1, making induction on N immediate (our own). The ultrametric triangle inequality guarantees that smaller trailing terms can never cancel the dominant term (our own).

**Wikipedia:** [Strassmann's theorem](https://en.wikipedia.org/wiki/Strassmann%27s_theorem). It says: “More precisely, the number of zeros is at most N, where N is the largest index with \|aN\|=maxn≥0\|an\|.”

**Sources:**

- F. Q. Gouvêa, p-adic Numbers: An Introduction (3rd ed., 2020)

### Gevrey derivative bounds interpolate between analytic and C<sup>∞</sup> with compact bumps

**Remember:** Bounding \|D<sup>α</sup> g\| ≤ C<sup>\|α\|+1</sup>(\|α\|!)<sup>σ</sup> recovers analytic functions at σ = 1 while admitting compact bumps for every σ &gt; 1.

*Makes the theorem clean to state or prove.* Rank \#7367. MSC 26E10 (C<sup>∞</sup>-functions, quasi-analytic functions), 35A20, 46F05. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For σ ≥ 1, the Gevrey class G<sup>σ</sup>(Ω) consists of smooth functions g ∈ C<sup>∞</sup>(Ω) such that on every compact K ⊂ Ω, sup<sub>K</sub> \|D<sup>α</sup> g\| ≤ C<sup>\|α\|+1</sup> (\|α\|!)<sup>σ</sup> for some constant C and all multi-indices α.

**Problem.** G¹(Ω) coincides with real-analytic functions, whereas for every σ &gt; 1 the class G<sup>σ</sup>(Ω) strictly lies between analytic and C<sup>∞</sup> and contains nonzero compactly supported bump functions (and solutions of the heat equation lie in G²).

**How the definition helps.** Relaxing the analytic factorial bound \|α\|! to (\|α\|!)<sup>σ</sup> weakens derivative control just enough to allow the Denjoy–Carleman sum ∑ (k!)<sup>-σ</sup>/((k+1)!)<sup>-σ</sup> to converge when σ &gt; 1, unlocking partitions of unity and microlocal cutoff functions (our own). The hard work is proving that G<sup>σ</sup> regularity is preserved under composition and propagated by hypoelliptic PDEs (our own).

**Wikipedia:** [Gevrey class](https://en.wikipedia.org/wiki/Gevrey_class). It says: “When σ=1, Gσ(Ω) coincides with the class of analytic functions Cω(Ω), but for σ&gt;1 there are compactly supported functions in the class that are not identically zero (an impossibility in Cω).”

**Sources:**

- L. Rodino, Linear Partial Differential Operators in Gevrey Spaces (1993)

### The natural time-scale measure makes delta integrals Lebesgue–Stieltjes integrals

**Remember:** Assigning each time-scale gap its graininess weight μ(t) turns delta integration into Lebesgue–Stieltjes integration.

*Makes the theorem clean to state or prove.* Rank \#7438. MSC 26E70 (Real analysis on time scales or measure chains), 28A12, 34N05. arXiv math.CA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** On a time scale 𝕋 (a nonempty closed subset of ℝ) with forward jump σ(t) = inf{s ∈ 𝕋 : s &gt; t} and graininess μ(t) = σ(t) − t, the natural delta measure μ\_Δ assigns interval \[a, b) ∩ 𝕋 measure b − a, putting atom mass μ(t) on each right-scattered point and Lebesgue measure on dense intervals.

**Problem.** The Hilger delta integral on any time scale 𝕋 coincides with the Lebesgue–Stieltjes integral with respect to μ\_Δ, and the delta derivative coincides almost everywhere with the Radon–Nikodym derivative with respect to μ\_Δ.

**How the definition helps.** Weighting each isolated gap \[t, σ(t)) by its exact length μ(t) makes discrete sums and continuous integrals two instances of one measure-theoretic integral, immediately importing dominated convergence, Fubini's theorem, and L<sup>p</sup> spaces to arbitrary hybrid time scales (our own). The hard work is verifying that the Carathéodory extension on half-open intervals \[a, b) ∩ 𝕋 agrees with the Hilger antiderivative on all rd-continuous functions (our own).

**Wikipedia:** [Time-scale calculus](https://en.wikipedia.org/wiki/Time-scale_calculus). It says: “The delta integral turns out to be the usual Lebesgue–Stieltjes integral with respect to this measure and the delta derivative turns out to be the Radon–Nikodym derivative with respect to this measure”

**Sources:**

- M. Bohner and A. Peterson, Dynamic Equations on Time Scales (2001)

### Upper hemicontinuity extends compactness to set-valued maps for fixed points

**Remember:** Keeping limit points inside F(lim xₙ) gives closed graphs, powering Kakutani's fixed-point and Berge's theorems.

*Makes the theorem clean to state or prove.* Rank \#8208. MSC 26E25 (Set-valued functions), 54C60. arXiv math.CA, math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A compact-valued correspondence F : X ⇉ Y into a compact Hausdorff space is upper hemicontinuous if whenever xₙ → x and yₙ ∈ F(xₙ) with yₙ → y, one has y ∈ F(x) (equivalently, F has a closed graph).

**Problem.** Kakutani's fixed-point theorem guarantees x ∈ F(x) for upper hemicontinuous nonempty convex-valued self-maps of a compact convex set; Berge's maximum theorem ensures optimal choice sets are upper hemicontinuous.

**How the definition helps.** By encoding closedness of the graph, upper hemicontinuity passes limit points of approximate fixed points or argmax sequences directly into F(x), replacing point continuity where values are sets (our own).

**Wikipedia:** [Hemicontinuity](https://en.wikipedia.org/wiki/Hemicontinuity). It says: “Upper hemicontinuity requires that, for any convergent sequence a in a domain, and for any convergent sequence b that corresponds to a, the image of the limit of a contains the limit of b.”

**Sources:**

- Claude Berge, Topological Spaces (1963)

### Convergence along direction sequences keeps the chain rule and delta method

**Remember:** Requiring (φ(θ+t<sub>n</sub> h<sub>n</sub>)−φ(θ))/t<sub>n</sub> → φ′\_θ(h) for all h<sub>n</sub> → h keeps the chain rule and functional delta method.

*Rules out counterexamples.* Rank \#8276. MSC 26E15 (Calculus of functions on infinite-dimensional spaces), 46G05. arXiv math.CA, math.ST. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A map φ : 𝔻 → 𝔼 between Banach spaces is Hadamard directionally differentiable at θ if there is a map φ′\_θ : 𝔻 → 𝔼 such that (φ(θ + t<sub>n</sub> h<sub>n</sub>) − φ(θ))/t<sub>n</sub> → φ′\_θ(h) for every sequence t<sub>n</sub> → 0 and every convergent direction sequence h<sub>n</sub> → h.

**Problem.** Hadamard directional differentiability obeys the chain rule and guarantees the functional delta method: if τ<sub>n</sub>(X<sub>n</sub> − μ) converges weakly to a separable-support limit Z, then τ<sub>n</sub>(φ(X<sub>n</sub>) − φ(μ)) converges weakly to φ′\_μ(Z).

**How the definition helps.** Letting the direction h<sub>n</sub> vary along convergent sequences matches the exact perturbation (X<sub>n</sub> − μ) produced by an inner curve or empirical process, so the difference quotient of a composition passes to the limit automatically—unlike Gateaux differentiability, which fixes h (our own). Using Skorokhod's representation then turns the functional delta method into an almost-sure limit (our own).

**Wikipedia:** [Hadamard derivative](https://en.wikipedia.org/wiki/Hadamard_derivative). It says: “A version of functional delta method holds for Hadamard directionally differentiable maps.”

**Sources:**

- A. W. van der Vaart, Asymptotic Statistics (1998)

### Infinitesimals make open, closed, and compact one-quantifier conditions

**Remember:** Hyperreal monads and standard parts collapse ε-δ and open-cover definitions into single-quantifier tests.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9651. MSC 26E35 (Nonstandard analysis), 54J05, 03H05. arXiv math.LO, math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The monad of a real r is the set of hyperreals infinitely close to r, that is, closer to r than every positive real distance. The standard part of a finite hyperreal is the one real whose monad contains it.

**Problem.** A set E ⊆ ℝ is open exactly when its hyperreal extension \*E contains the monad of each point of E, and closed exactly when every finite point of \*E has standard part in E. E is compact exactly when every point of \*E is finite and has standard part in E.

**How the definition helps.** “Within every ε” becomes “infinitely close”, so each nested ε–δ condition turns into one check on hyperreal points. For open E, a real interval around r lies in E, so its extension, which contains the monad of r, lies in \*E (our own). The transfer principle, which follows from Łoś's theorem on ultraproducts, does the real work.

**nLab:** [nonstandard analysis](https://ncatlab.org/nlab/show/nonstandard+analysis), [ultraproduct](https://ncatlab.org/nlab/show/ultraproduct). It says: “a subset E ⊂ ℝ is open iff μ(r) ⊂ \*E for all r ∈ E; E is closed iff st(x) ∈ E for all finite x ∈ \*E; and E is compact iff, for all x ∈ \*E, x is finite and st(x) ∈ E.”

**Sources:**

- [Abraham Robinson, Non-standard Analysis, North-Holland (1966); revised edition, Princeton University Press (1996)](https://doi.org/10.1515/9781400884223)

### Sup–min over level sets integrates monotonically against fuzzy measures

**Remember:** Defining the Sugeno integral as sup\_α min(α, g({h ≥ α})) integrates monotonically against any non-additive fuzzy measure.

*True by definition.* Rank \#9709. MSC 26E50 (Fuzzy real analysis), 28E10, 47S40. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a monotone set function (fuzzy measure) g with g(∅) = 0 and a measurable function h : X → \[0, 1\], the Sugeno integral over A ⊆ X is ⨍A h ∘ g = sup{α∈\[0,1\]} min(α, g(A ∩ {h ≥ α})).

**Problem.** The Sugeno integral is well-defined and monotone in both h and g for arbitrary non-additive fuzzy measures, satisfies min(h) ≤ ⨍ h ∘ g ≤ max(h), and reduces to the median-like threshold matching value α with measure g({h ≥ α}).

**How the definition helps.** Replacing linear sums with the lattice operations sup and min eliminates any need for additivity of the measure g, so monotonicity in h and g follows immediately from inclusion of the superlevel sets F\_α = {h ≥ α} (our own). The tradeoff is that the Sugeno integral is comonotonically maxitive rather than linear (our own).

**Wikipedia:** [Sugeno integral](https://en.wikipedia.org/wiki/Sugeno_integral). It says: “The Sugeno integral over the crisp set A⊆X of the function h with respect to the fuzzy measure g is defined by: ∫Ah(x)∘g=supE⊆X\[min⁡(minx∈Eh(x),g(A∩E))\]=supα∈\[0,1\]\[min⁡(α,g(A∩Fα))\] where Fα={x\|h(x)≥α}.”

**Sources:**

- Z. Wang and G. J. Klir, Generalized Measure Theory (2009)

### Dense non-zeros restore bisection for a constructive intermediate value theorem

**Remember:** Requiring every subinterval to hold a point with \|f(c)\| &gt; 0 lets bisection decide signs constructively.

*Rules out counterexamples. Confidence: medium.* Rank \#10409. MSC 26E40 (Constructive real analysis), 03F60, 26A15. arXiv math.CA, math.LO. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Say that f has dense non-zeros when every interval (a, b) inside \[0, 1\] contains a point c with \|f(c)\| &gt; 0. At such a point, f(c) is known to be positive or known to be negative (our own).

**Problem.** Constructively, a uniformly continuous f : \[0,1\] → ℝ with f(0) &lt; 0 &lt; f(1) and dense non-zeros has a zero. The usual intermediate value theorem, without the extra hypothesis, cannot be proved constructively.

**How the definition helps.** Bisection works again, because each step can find a point of known sign (our own). Pick such a point in the middle third of the current bracket, and keep the sub-bracket whose endpoints have opposite signs; uniform continuity makes the limit a zero (our own). Without the hypothesis, a flat stretch of zeros can block every sign decision (our own).

**nLab:** [intermediate value theorem](https://ncatlab.org/nlab/show/intermediate+value+theorem). It says: “As normally stated, the IVT is not valid in constructive mathematics, although there are constructively valid versions. These versions either weaken the conclusion to an approximate zero, or to strengthen the hypothesis”

**Sources:**

- [Auke B. Booij, Extensional constructive real analysis via locators (2018), arXiv:1805.06781](https://arxiv.org/abs/1805.06781)
- [Andrej Bauer, Five stages of accepting constructive mathematics, Bull. Amer. Math. Soc. 54 (2017) 481–498](https://doi.org/10.1090/bull/1556)

### Lower reals give every inhabited set a constructive supremum by union

**Remember:** Keeping only downward-closed rational cuts makes the union of any inhabited family a constructive supremum.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10461. MSC 26E40 (Constructive real analysis), 03F60. arXiv math.LO, math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A lower real is a number known only by its rational lower bounds: an inhabited, downward-closed set L of rationals with no largest member. Lower reals are ordered by inclusion, and ℚ itself stands for +∞.

**Problem.** Constructively, every inhabited set of lower reals has a supremum, namely the union of their sets of rationals. For the usual real numbers, a bounded inhabited set need not have a supremum constructively.

**How the definition helps.** Every defining condition passes from the members of an inhabited family to their union, so the union is a lower real (our own). Since the order is inclusion, the union contains each member and lies inside every common upper bound (our own).

**nLab:** [one-sided real number](https://ncatlab.org/nlab/show/one-sided+real+number). It says: “Explicitly, the supremum of any inhabited set of lower reals is a lower real and the infimum of any inhabited set of upper reals is an upper real.”

**Sources:**

- [J. Z. Reichman, Semicontinuous real numbers in a topos, Journal of Pure and Applied Algebra 28 (1983) 81–91](https://doi.org/10.1016/0022-4049(83)90075-0)

### Constructive Dedekind reals are always Cauchy complete

**Remember:** Pairing open rational rays L &lt; U with locatedness lets Cauchy sequences define a limit cut without choice.

*Rules out counterexamples.* Rank \#11649. MSC 26E40 (Constructive real analysis), 03F60. arXiv math.LO, math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Dedekind real is given by all its rational bounds at once: an inhabited set L of lower bounds and an inhabited set U of upper bounds. L is downward closed with no largest member, and U is upward closed with no smallest member. Every member of L lies below every member of U, and for rationals a &lt; b, either a ∈ L or b ∈ U.

**Problem.** The Dedekind real numbers are Cauchy complete, even without countable choice: every Cauchy sequence of Dedekind reals converges to a Dedekind real.

**How the definition helps.** The limit can be read off from the rational bounds of the terms, so no rational approximants need to be chosen (our own). Put q in L when some rational r &gt; q lies eventually below every term, define U symmetrically, and Cauchy closeness gives locatedness and convergence (our own). Lubarsky’s countermodel shows that Cauchy reals can lack this completeness without countable choice.

**nLab:** [Cauchy real number](https://ncatlab.org/nlab/show/Cauchy+real+number), [Dedekind cut](https://ncatlab.org/nlab/show/Dedekind+cut). It says: “a Cauchy sequence (even a modulated one) of Cauchy real numbers need not converge to another Cauchy real number (though it always does converge to a Dedekind real number, since the Dedekind real numbers are always Cauchy complete).”

**Sources:**

- [Robert S. Lubarsky, On the Cauchy completeness of the constructive Cauchy reals, Electronic Notes in Theoretical Computer Science 167 (2007) 225–254](https://doi.org/10.1016/j.entcs.2006.09.012)

### Testing smoothness on curves gives an exponential law for smooth maps

**Remember:** Defining smoothness by preserving smooth curves makes infinite-dimensional spaces Cartesian closed.

*Makes the theorem clean to state or prove.* Rank \#12457. MSC 26E15 (Calculus of functions on infinite-dimensional spaces), 58B10. arXiv math.FA, math.DG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A convenient vector space is a Hausdorff locally convex space X with the following property. A curve c from ℝ to X is smooth as soon as ℓ∘c is smooth for every continuous linear functional ℓ. A map between convenient spaces is smooth if it sends smooth curves to smooth curves.

**Problem.** For convenient vector spaces X, Y and Z, the exponential law C∞(X × Y, Z) ≅ C∞(X, C∞(Y, Z)) holds. So the category of convenient vector spaces and smooth maps is cartesian closed.

**How the definition helps.** Because smoothness of maps is tested only on curves, a map on X × Y and its curried form face the same tests (our own). Kriegl and Michor’s exponential law supplies the smooth structure on C∞(Y, Z) and identifies the two kinds of maps (our own).

**nLab:** [convenient vector space](https://ncatlab.org/nlab/show/convenient+vector+space), [Boman's theorem](https://ncatlab.org/nlab/show/Boman%27s+theorem), [manifold structure of mapping spaces](https://ncatlab.org/nlab/show/manifold+structure+of+mapping+spaces). It says: “The category of convenient vector spaces and smooth functions between them is a cartesian closed category.”

**Sources:**

- [Andreas Kriegl, Peter W. Michor, The convenient setting of global analysis, Mathematical Surveys and Monographs 53, AMS (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)
- [Jan Boman, Differentiability of a function and of its compositions with functions of one variable, Mathematica Scandinavica 20 (1967) 249–268](https://journals.msp.org/mscand/article/view/2491)

### The Pettis integral defines vector integration by testing against dual functionals

**Remember:** Defining ∫ f by φ(∫ f) = ∫ φ∘f for every dual functional φ reduces vector integration to scalar Lebesgue integrals.

*True by definition.* Rank \#12626. MSC 26E20 (Calculus of functions taking values in infinite-dimensional spaces), 46G10. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A function f from a measure space to a Banach space X is Pettis integrable if φ∘f is Lebesgue integrable for every continuous linear functional φ ∈ X\* and each measurable E has a vector x<sub>E</sub> ∈ X with φ(x<sub>E</sub>) = ∫<sub>E</sub> φ∘f for all φ ∈ X\*.

**Problem.** Every continuous linear operator commutes with the Pettis integral, and uniqueness of the integral holds automatically without needing separability or strong measurability.

**How the definition helps.** Hahn–Banach ensures X\* separates points, so the vector x<sub>E</sub> satisfying φ(x<sub>E</sub>) = ∫<sub>E</sub> φ∘f for all φ is unique immediately, and composing with any bounded linear T simply pulls back dual functionals T\*ψ ∈ X\* (our own).

**Wikipedia:** [Pettis integral](https://en.wikipedia.org/wiki/Pettis_integral). It says: “the Pettis integral or Gelfand–Pettis integral, named after Israel M. Gelfand and Billy James Pettis, extends the definition of the Lebesgue integral to vector-valued functions on a measure space, by exploiting duality.”

**Sources:**

- B. J. Pettis, On integration in vector spaces, Trans. AMS 44 (1938), 277–304

### Convergence at every hyperreal point makes Cauchy's continuity proof work

**Remember:** Requiring f<sub>n</sub>(x) ≈ f(x) at every hyperreal x encodes uniform convergence so Cauchy's sum proof works verbatim.

*True by definition. Confidence: medium.* Rank \#10029. MSC 26E35 (Nonstandard analysis), 40A30, 26A15. arXiv math.CA, math.HO. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Extend the functions fₙ and f on D to the hyperreals, which add infinite and infinitesimal numbers to ℝ. The sequence converges at every hyperreal point when fₙ(x) is infinitely close to f(x) for every infinite index n and every x in the extension \*D.

**Problem.** If continuous functions fₙ converge at every hyperreal point, their limit is continuous. Under this reading, Cauchy's 1821 proof of his sum theorem works as written.

**How the definition helps.** Convergence at every hyperreal point is exactly uniform convergence on D. For x infinitely close to a real a ∈ D, compare f(x) and f(a) through one standard continuous fₙ: they differ by two small errors plus an infinitesimal (our own). Uniform convergence makes the errors smaller than any positive real, so f(x) is infinitely close to f(a), and f is continuous (our own). The cited historical reading takes Cauchy’s convergence hypothesis to be this uniform condition.

**nLab:** [Cauchy sum theorem](https://ncatlab.org/nlab/show/Cauchy+sum+theorem). It says: “By this analysis, Cauchy's notion of convergence everywhere is our modern notion of uniform convergence, not pointwise convergence, and his theorem is true”

**Sources:**

- [Abraham Robinson, Non-standard Analysis, North-Holland (1966); revised edition Princeton University Press (1996)](https://doi.org/10.1515/9781400884223)
- [Imre Lakatos, Mathematics, Science and Epistemology (Philosophical Papers vol. 2), Cambridge University Press (1978), chapter 3](https://doi.org/10.1017/CBO9780511624926)

### HoTT book real numbers are complete because limits are constructors

**Remember:** Freely adding a limit constructor for Cauchy approximations to ℚ makes completeness hold without countable choice.

*True by definition.* Rank \#13119. MSC 26E40 (Constructive real analysis), 03B38. arXiv math.LO, math.CA. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The HoTT reals are ℚ with a limit freely added for every Cauchy approximation, a family x(ε) over positive rationals ε with x(ε) and x(δ) within ε + δ. Points within ε of each other for every positive rational ε are made equal.

**Problem.** The HoTT reals admit limits of regular Cauchy sequences without countable choice. In particular, analytic functions such as exp, sin and cos are well defined on them.

**How the definition helps.** A regular Cauchy sequence, with its fixed rate, is already a Cauchy approximation, so the limit constructor gives it a limit without any choice (our own). The closeness rules show that this point is its limit (our own). Power series such as exp, sin and cos then converge, as the cited examples use.

**nLab:** [HoTT book real number](https://ncatlab.org/nlab/show/HoTT+book+real+number). It says: “The analytic functions, such as the exponential function, the sine function, and the cosine function are well defined in the HoTT book real numbers, since all regular Cauchy sequences converge in the HoTT book real numbers.”

**Sources:**

- [The Univalent Foundations Program, Homotopy Type Theory: Univalent Foundations of Mathematics, Institute for Advanced Study (2013)](https://homotopytypetheory.org/book/)
- [Auke Booij, Analysis in Univalent Type Theory, PhD thesis, University of Birmingham (2020)](http://etheses.bham.ac.uk/id/eprint/10411)
