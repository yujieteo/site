### Adding all pairs of rationals makes cut addition associative

**Remember:** A lower Dedekind cut is a nonempty proper subset of ℚ closed below with no greatest element, and the sum of two cuts is all sums a + b from them.

*True by definition.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 12J15. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A lower Dedekind cut is a nonempty proper subset of ℚ that contains every rational below each member and has no greatest member. The sum of two cuts is the set of all sums a + b with a from the first cut and b from the second.

**Problem.** Addition of lower Dedekind cuts is associative.

**How the definition helps.** Both groupings give the set of all sums a + b + c with one rational from each cut, because rational addition is associative. The only work is to check that a set of such sums is again a cut.

**Paper or page:** [Addition of Cuts is Associative](https://proofwiki.org/wiki/Addition_of_Cuts_is_Associative). It says: “(α + β) + γ = α + (β + γ)”

**Sources:** none listed.

### Constant sequences embed the rationals in the Cauchy reals

**Remember:** A Cauchy real is a class of rational Cauchy sequences, whose late terms stay arbitrarily close, identified when their difference tends to zero.

*True by definition.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 12J15. arXiv math.CA. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A rational Cauchy sequence is one whose late terms all lie within any given tolerance of each other. A Cauchy real is a class of such sequences, where two sequences are in the same class when their difference tends to zero. Sums and products are taken term by term.

**Problem.** Constant sequences give distinct Cauchy reals for distinct rationals and preserve addition and multiplication.

**How the definition helps.** A rational q maps to the constant sequence q, q, q, …, and term-by-term operations give q + r and qr at every position. For q ≠ r the difference of the constant sequences stays at \|q − r\|, so they lie in different classes. One must still check that term-by-term operations respect the classes.

**Paper or page:** [Embedding Division Ring into Quotient Ring of Cauchy Sequences](https://proofwiki.org/wiki/Embedding_Division_Ring_into_Quotient_Ring_of_Cauchy_Sequences). It says: “φ is a distance-preserving ring monomorphism.”

**Sources:** none listed.

### Counting single points as intervals gives the intermediate value theorem without exceptions

**Remember:** An interval is a set of reals containing every number between any two of its elements, including single points and the empty set.

*Makes the theorem clean to state or prove.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 26A15. arXiv math.CA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An interval is a set of real numbers that contains every number between any two of its elements. So the empty set, single points and the whole real line are intervals.

**Problem.** The image of a real interval under a continuous real-valued function is an interval.

**How the definition helps.** Intervals in this sense are exactly the connected subsets of ℝ, and continuous images of connected sets are connected. So every image is an interval, including the single point that a constant function produces (our own).

**Wikipedia:** [Interval (mathematics)](https://en.wikipedia.org/wiki/Interval_%28mathematics%29). It says: “The intervals are precisely the connected subsets of ℝ. It follows that the image of an interval by any continuous function from ℝ to ℝ is also an interval. This is one formulation of the intermediate value theorem.”

**Sources:** none listed.

### Keeping endpoints makes nested closed intervals share a point

**Remember:** A closed interval \[a, b\] consists of all reals x with a ≤ x ≤ b, and intervals are nested when each one lies inside the previous.

*Rules out counterexamples.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line). arXiv math.CA. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A closed interval \[a, b\] keeps its endpoints: it contains every real x with a ≤ x ≤ b. Intervals are nested when each lies inside the one before.

**Problem.** Nested nonempty bounded closed intervals have a common point. If their lengths tend to zero, the common point is unique.

**How the definition helps.** Nesting puts every left endpoint at or below every right endpoint, so completeness gives the left endpoints a least upper bound s (our own). Each interval keeps its endpoints, and s lies between them, so s is in every interval (our own). Two distinct common points would keep every length at least their distance (our own). The open intervals (0, 1/n) show that endpoints matter: they have no common point (our own).

**Wikipedia:** [Nested intervals](https://en.wikipedia.org/wiki/Nested_intervals). It says: “Every interval in the sequence is contained in the previous one”

**Sources:** none listed.

### Lim sup and lim inf always exist, so convergence means they agree

**Remember:** The lim sup of a sequence is the limit of its tail suprema and the lim inf is the limit of its tail infima, both existing in the extended reals.

*Makes the theorem clean to state or prove.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 40A05. arXiv math.CA. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The limit superior of a sequence is the limit of the suprema of its tails, and the limit inferior is the limit of their infima. The suprema decrease, the infima increase, and every term lies between them, so both limits exist in the extended reals.

**Problem.** A sequence of extended reals converges exactly when its limit inferior equals its limit superior. Theorems such as Fatou’s lemma can be stated for sequences that need not converge.

**How the definition helps.** Each term lies between its tail infimum and tail supremum, so if both tend to the same value, the sequence is squeezed to it. Conversely, convergence eventually puts each tail inside any neighbourhood of the limit, so both tail limits equal it (our own). Fatou’s lemma uses these always-defined lower limits for nonnegative measurable functions (our own).

**Wikipedia:** [Limit inferior and limit superior](https://en.wikipedia.org/wiki/Limit_inferior_and_limit_superior). It says: “If the terms in the sequence are real numbers, the limit superior and limit inferior always exist, as the real numbers together with ±∞ (i.e. the extended real number line) are complete.”

**Sources:** none listed.

### Nearby set members make closed sets attain their bounds

**Remember:** A supremum or infimum is an upper or lower bound approached arbitrarily closely, and a closed set contains the limit of every convergent sequence in it.

*True by definition.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line). arXiv math.CA. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A supremum is an upper bound that set members approach arbitrarily closely, and an infimum is a lower bound with the same property. A set is closed if it contains the limit of every convergent sequence of its members.

**Problem.** A nonempty closed set of real numbers that is bounded above contains its supremum. If bounded below, it contains its infimum.

**How the definition helps.** Choose a member within 1/n of the supremum for each n; these members converge to the supremum, so closedness puts it in the set (our own). The approximation property matches the least upper bound definition, since any smaller number fails to bound the set (our own). Reversing inequalities gives the infimum case (our own).

**Paper or page:** [Closed Subset of Real Numbers with Lower Bound contains Infimum](https://proofwiki.org/wiki/Closed_Subset_of_Real_Numbers_with_Lower_Bound_contains_Infimum). It says: “Then A contains its infimum.”

**Sources:** none listed.

### Negation turns least upper bounds into greatest lower bounds

**Remember:** The infimum of a set is defined by negating every member, taking the supremum of the negated set, and negating the result.

*True by definition.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Define the infimum of a set by negation: negate every member, take the supremum, the least upper bound, and negate the result.

**Problem.** For every nonempty real set bounded below, this infimum exists and is the greatest lower bound of the set.

**How the definition helps.** Negation reverses order, so it turns the lower bounds of the set into the upper bounds of the negatives (our own). So it turns the greatest lower bound into the least upper bound (our own). Completeness gives the negatives a supremum because they form a nonempty set bounded above (our own).

**Wikipedia:** [Infimum and supremum](https://en.wikipedia.org/wiki/Infimum_and_supremum). It says: “The infimum is, in a precise sense, dual to the concept of a supremum.”

**Paper or page:** [Negative of Supremum is Infimum of Negatives](https://proofwiki.org/wiki/Negative_of_Supremum_is_Infimum_of_Negatives). It says: “where sup and inf denote the supremum and infimum respectively.”

**Sources:** none listed.

### Open lower cuts give a rational boundary only one copy

**Remember:** A lower Dedekind cut is a set of some but not all rationals that contains every rational below each member and has no greatest member.

*Rules out counterexamples.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 12J15. arXiv math.CA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A lower Dedekind cut is a set containing some but not all rationals, containing every rational below each member, and having no greatest member.

**Problem.** For each rational q, exactly one lower Dedekind cut has q as its least rational upper bound.

**How the definition helps.** The cut cannot contain q, since q would then be its greatest member. So it lies inside the rationals below q, and it contains each of them since none can bound the cut (our own). All rationals below q do form a cut, because another rational always lies between two distinct rationals. Allowing a greatest member would give a second cut, the same set with q added.

**nLab:** [Dedekind cut](https://ncatlab.org/nlab/show/Dedekind+cut). It says: “we get two cuts for each rational number and must (as in the previous section) pass to a quotient”

**Sources:**

- [Richard Dedekind, Continuity and Irrational Numbers, § IV, “Creation of Irrational Numbers,” excerpt in Classics of Mathematics, p. 585.](https://tildesites.geneseo.edu/~johannes/dedekind.pdf)

### Tail bounds make limit superiors subadditive

**Remember:** The limit superior of a bounded real sequence is the limit of the least upper bounds of its tails from each index onward.

*True by definition.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 40A05. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The limit superior of a bounded real sequence is the limit of the least upper bounds of its tails, the terms from some index onward.

**Problem.** For bounded real sequences, the limit superior of their sum cannot exceed the sum of their limit superiors.

**How the definition helps.** On every tail, each term aₙ + bₙ is at most the sum of the two tail least upper bounds (our own). So the least upper bound of the tail of the sum is at most that sum, and taking limits gives the inequality (our own).

**Wikipedia:** [Limit inferior and limit superior](https://en.wikipedia.org/wiki/Limit_inferior_and_limit_superior). It says: “lim supₙ→∞ (aₙ + bₙ) ≤ lim supₙ→∞ aₙ + lim supₙ→∞ bₙ.”

**Sources:** none listed.

### The approximation definition makes suprema add

**Remember:** The supremum of a set is an upper bound s such that for every ε &gt; 0, some set member exceeds s − ε.

*True by definition.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The supremum of a set is an upper bound s that members approach arbitrarily closely: for every ε &gt; 0, some member exceeds s − ε.

**Problem.** Let A and B be nonempty real sets bounded above. The supremum of all sums with one member from each set equals the sum of their suprema.

**How the definition helps.** Pick members within ε/2 of each supremum; their sum lies within ε of sup A + sup B, which bounds every sum (our own). So sup A + sup B is the supremum of the sums. This approximation property agrees with the least upper bound definition (our own).

**Paper or page:** [Supremum of Sum equals Sum of Suprema](https://proofwiki.org/wiki/Supremum_of_Sum_equals_Sum_of_Suprema). It says: “sup(A + B) = sup A + sup B”

**Sources:** none listed.

### The betweenness definition makes intersections of real intervals intervals

**Remember:** A subset of ℝ is an interval if it contains every real number between any two of its members.

*True by definition. Confidence: medium.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 54F05. arXiv math.CA, math.GN. Level 1: early undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A subset of ℝ is an interval if it contains every real number between any two of its members.

**Problem.** The intersection of any family of real intervals is an interval.

**How the definition helps.** If two points belong to the intersection, each interval contains both points and hence every real number between them (our own). This verifies the interval condition, even when there are no two distinct points to test.

**Paper or page:** [Equivalence of Definitions of Real Interval](https://proofwiki.org/wiki/Equivalence_of_Definitions_of_Real_Interval). It says: “To prove the other direction, we distinguish according to if the subset is bounded on the left or on the right, and use the Continuum Property.”

**Sources:** none listed.

### Using lim sup gives a radius of convergence for every power series

**Remember:** The limit superior of a sequence is the limit of its tail suprema in the extended reals, with reciprocals 1/0 = +∞ and 1/(+∞) = 0.

*Makes the theorem clean to state or prove.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 30B10. arXiv math.CA, math.CV. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The limit superior of a sequence is the limit of the suprema of its tails, which always exists in the extended reals. With the rules 1/0 = +∞ and 1/(+∞) = 0 for non-negative values, its reciprocal is always defined.

**Problem.** The radius of convergence R of a power series Σcₙ(z − a)ⁿ is given by 1/R = lim sup ⁿ√\|cₙ\|. In words, 1/R is the largest limit point of the nth roots of the sizes of the coefficients.

**How the definition helps.** Because tail suprema always have a limit, the Cauchy–Hadamard formula applies to every coefficient sequence. This holds even when the nth roots have no limit, as for coefficients alternating between zero and one (our own). The root test gives convergence inside the radius and divergence outside it, including R = 0 and R = ∞ (our own).

**Wikipedia:** [Cauchy–Hadamard theorem](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Hadamard_theorem), [Extended real number line](https://en.wikipedia.org/wiki/Extended_real_number_line). It says: “Thus, if one allows 1/0 to take the value +∞, then one can use this formula regardless of whether the limit-supremum is 0 or not.”

**Sources:**

- [J. Hadamard, Essai sur l'étude des fonctions données par leur développement de Taylor, J. Math. Pures Appl. (4) 8 (1892)](https://archive.org/details/essaisurltuded00hadauoft)

### With Dedekind cuts, the least upper bound is a union

**Remember:** A real as a lower Dedekind cut is a nonempty proper subset of ℚ closed downward with no greatest member, ordered by inclusion.

*True by definition.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line). arXiv math.CA. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A lower Dedekind cut is a nonempty proper subset of ℚ that contains every rational below each member and has no greatest member. In the cut construction, a real number is a lower Dedekind cut, and reals are ordered by inclusion. So an upper bound of a set of cuts is a cut that contains all of them.

**Problem.** Every non-empty set S of real numbers with an upper bound has a least upper bound, namely the union ⋃S of its cuts.

**How the definition helps.** Since the order is inclusion, the union contains every cut in S and lies inside every upper bound (our own). The union is nonempty, and it is proper because it lies inside a given upper bound (our own). Each member comes from a cut that supplies every smaller rational and a larger member (our own).

**Wikipedia:** [Construction of the real numbers](https://en.wikipedia.org/wiki/Construction_of_the_real_numbers), [Least-upper-bound property](https://en.wikipedia.org/wiki/Least-upper-bound_property). It says: “If a nonempty set S of real numbers has any upper bound in R, then it has a least upper bound in R that is equal to ⋃S.”

**Sources:** none listed.

### Mean value tags turn the integral of a derivative into endpoint subtraction

**Remember:** A tagged Riemann sum adds piece length times value at any tag per piece, and the integral is their common limit for all tags as the longest piece shrinks.

*True by definition. Confidence: medium.* MSC 26A06 (One-variable calculus), 26A42. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A tagged Riemann sum adds, over the pieces of a partition, the piece length times the function value at a freely chosen tag there. The integral is the common limit of these sums, for every choice of tags, as the longest piece shrinks.

**Problem.** Suppose F is continuous on \[a, b\], differentiable on (a, b), and its derivative extends to a Riemann integrable function on \[a, b\]. The integral of that extension is F(b) − F(a).

**How the definition helps.** By the mean value theorem, each piece has a tag where F′ equals the average slope of F on that piece (our own). With these tags each term is the change of F across its piece, so the sum telescopes to F(b) − F(a) (our own). Integrability means these particular sums also tend to the integral (our own).

**Paper or page:** [Fundamental Theorem of Calculus/Second Part](https://proofwiki.org/wiki/Fundamental_Theorem_of_Calculus/Second_Part). It says: “∫ₐᵇ f(t) dt = F(b) − F(a)”

**Sources:** none listed.

### Sequences turn the quotient limit into a sequence limit law

**Remember:** A function f has sequential limit L at a if f(xₙ) tends to L for every sequence of domain points xₙ ≠ a tending to a.

*True by definition.* MSC 26A06 (One-variable calculus). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A real function f has sequential limit L at a if f(xₙ) tends to L whenever domain points xₙ distinct from a tend to a.

**Problem.** Suppose f and g have limits L and M at a point approached by other points of their common domain. If M ≠ 0, then f/g has limit L/M there.

**How the definition helps.** The sequential definition reduces the claim to the quotient law for sequences, applied along each sequence xₙ → a with xₙ ≠ a. Along such a sequence g(xₙ) → M ≠ 0, so the denominators are eventually nonzero. This uses the equivalence of the sequential test with the usual distance test (our own).

**Paper or page:** [Combination Theorem for Limits of Functions/Real/Quotient Rule](https://proofwiki.org/wiki/Combination_Theorem_for_Limits_of_Functions/Real/Quotient_Rule). It says: “provided that m ≠ 0.”

**Sources:** none listed.

### Signed limits give one derivative rule for two moving endpoints

**Remember:** A signed integral allows limits in either order, defining the integral from u to v as minus the integral from v to u for v &lt; u, and zero at u = v.

*Makes the theorem clean to state or prove.* MSC 26A06 (One-variable calculus), 26A42. arXiv math.CA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A signed integral allows its limits in either order. For v &lt; u, the integral from u to v is minus the integral from v to u, and the integral from u to u is zero.

**Problem.** Let f be continuous on an open interval containing the values of differentiable functions p and q. The derivative of the signed integral of f from p(x) to q(x) is f(q(x))q′(x) − f(p(x))p′(x), even where the endpoints cross.

**How the definition helps.** Let F(x) be the signed integral of f from a fixed point a to x. Signed limits write the moving integral as F(q(x)) − F(p(x)) whether or not p(x) ≤ q(x) (our own). The fundamental theorem gives F′ = f, and the chain rule applied twice gives the formula (our own).

**nLab:** [fundamental theorem of calculus](https://ncatlab.org/nlab/show/fundamental+theorem+of+calculus). It says: “Taking for granted that ∫ᵤᵛ = ∫ₐᵛ − ∫ₐᵘ, this generalizes to”

**Sources:** none listed.

### A single series term makes the exponential outgrow powers

**Remember:** The exponential function exp(x) is the sum of the series xⁿ/n! over n ≥ 0.

*True by definition.* MSC 26A09 (Elementary functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The exponential function exp(x) is the sum of the series xⁿ/n! over n ≥ 0.

**Problem.** For every nonnegative integer k, exp(x) divided by x to power k tends to infinity as x tends to infinity.

**How the definition helps.** For x &gt; 0 every term of the series is positive, so exp(x) exceeds each single term. The term of degree k + 1 gives exp(x) &gt; xᵏ⁺¹/(k + 1)!. Dividing by xᵏ leaves x/(k + 1)!, which tends to infinity.

**Paper or page:** [Exponential Dominates Polynomial](https://proofwiki.org/wiki/Exponential_Dominates_Polynomial). It says: “exp(αx) &gt; xᵏ”

**Sources:**

- [Walter Rudin, Principles of Mathematical Analysis, third edition (1976), Theorem 8.6(f).](https://www.lehman.edu/faculty/rbettiol/lehman_teaching/2020mat320/baby_Rudin.pdf)

### A symmetric restriction makes arcsine odd

**Remember:** Arcsine is the inverse of sine restricted to the symmetric interval \[−π/2, π/2\], where sine takes each value in \[−1, 1\] exactly once.

*Rules out counterexamples.* MSC 26A09 (Elementary functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Arcsine is the inverse of sine restricted to \[−π/2, π/2\]. This interval is symmetric about zero, and sine takes each value in \[−1, 1\] exactly once on it (our own).

**Problem.** Arcsine is a function on \[−1, 1\] and satisfies arcsin(−x) = −arcsin(x).

**How the definition helps.** If arcsin x = y, then −y lies in the same interval and sin(−y) = −x, so arcsin(−x) = −y (our own). A non-symmetric choice fails: on \[π/2, 3π/2\] the inverse sends 0 to π, so it is not odd (our own).

**Wikipedia:** [Inverse trigonometric functions](https://en.wikipedia.org/wiki/Inverse_trigonometric_functions). It says: “Since none of the six trigonometric functions are one-to-one, they must be restricted in order to have inverse functions.”

**Paper or page:** [Inverse Sine is Odd Function](https://proofwiki.org/wiki/Inverse_Sine_is_Odd_Function). It says: “arcsin(−x) = −arcsin x”

**Sources:** none listed.

### Allowing real powers only for positive bases keeps the exponent laws

**Remember:** For every positive real base b and real exponent x, the real power bˣ is defined as exp(x ln b).

*Rules out counterexamples.* MSC 26A09 (Elementary functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For every positive real b and every real exponent x, define bˣ = exp(x ln b).

**Problem.** Let the bases b and c be positive. Then (bʳ)ˢ = bʳˢ, bʳbˢ = bʳ⁺ˢ and (bc)ʳ = bʳcʳ for all real r and s.

**How the definition helps.** Since ln(bʳ) = r ln b, each law reduces to exp(u + v) = exp(u)exp(v) and ln(bc) = ln b + ln c (our own). Negative bases break the first law: ((−1)²) raised to ½ is 1, but (−1) raised to 2 · ½ is −1 (our own).

**Wikipedia:** [Exponentiation](https://en.wikipedia.org/wiki/Exponentiation). It says: “exponentiation to a real power of a negative real number is much more difficult to define consistently, as it may be non-real and have several values.”

**Sources:** none listed.

### As a power series, exp carries its derivative and addition laws

**Remember:** The exponential exp(x) is the power series sum of xⁿ/n! over n ≥ 0, converging absolutely for every real or complex x.

*True by definition.* MSC 26A09 (Elementary functions), 33B10. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Define exp(x) as the power series sum of xⁿ/n! over n ≥ 0, which converges absolutely for every real or complex x.

**Problem.** The exponential function satisfies exp′ = exp, exp(0) = 1 and exp(x+y) = exp(x)exp(y).

**How the definition helps.** Every law follows by manipulating the series term by term, which absolute convergence justifies. Termwise differentiation shifts the index and returns the same series, and only the constant term survives at zero (our own). The Cauchy product of exp(x) and exp(y) groups terms of total degree n into (x + y)ⁿ/n! by the binomial theorem.

**Wikipedia:** [Characterizations of the exponential function](https://en.wikipedia.org/wiki/Characterizations_of_the_exponential_function). It says: “In the sense of definition 2, the equation exp(x+y) = exp(x)exp(y) follows from the term-by-term manipulation of power series justified by uniform convergence, and the resulting equality of coefficients is just the Binomial theorem.”

**Sources:** none listed.

### As the area under 1/t, the logarithm turns products into sums

**Remember:** For a &gt; 0, the natural logarithm ln a is the area under 1/t from 1 to a, counted negative when a &lt; 1.

*True by definition.* MSC 26A09 (Elementary functions), 26A42. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The natural logarithm ln a, for a &gt; 0, is the area under the curve 1/t from 1 to a, counted negative when a &lt; 1.

**Problem.** For all positive x and y, ln(xy) = ln x + ln y. Also ln′(x) = 1/x, and ln is a bijection onto the real line.

**How the definition helps.** Stretching \[1, y\] by a factor x leaves the area under 1/t unchanged, so the piece of ln(xy) from x to xy equals ln y (our own). The fundamental theorem of calculus gives ln′(x) = 1/x &gt; 0, so ln is continuous and strictly increasing. Since ln(2ⁿ) = n ln 2 and ln 2 &gt; 0, ln is unbounded both ways (our own). So the intermediate value theorem gives every real value (our own).

**Wikipedia:** [Natural logarithm](https://en.wikipedia.org/wiki/Natural_logarithm), [Characterizations of the exponential function](https://en.wikipedia.org/wiki/Characterizations_of_the_exponential_function). It says: “The simplicity of this definition, which is matched in many other formulas involving the natural logarithm, leads to the term "natural".”

**Sources:**

- [R. P. Burn, Alphonse Antonio de Sarasa and logarithms, Historia Mathematica 28 (2001) 1–17](https://doi.org/10.1006/hmat.2000.2295)

### Defining exp by f(x+y) = f(x)f(y) needs a regularity condition

**Remember:** The exponential equation is f(x+y) = f(x)f(y) on ℝ, and regularity means continuity at a point, monotonicity on a positive-length interval, or Lebesgue measurability.

*Rules out counterexamples.* MSC 26A09 (Elementary functions), 39B22. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function f: ℝ → ℝ solves the exponential equation if f(x+y) = f(x)f(y) for all real x and y. A regularity condition on f is one of these: continuous at one point, monotone on an interval of positive length, or Lebesgue measurable.

**Problem.** Every solution f of the exponential equation with f(1) = e and one regularity condition equals eˣ.

**How the definition helps.** Such f is positive, since f(x) = f(x/2)² and f(x)f(−x) = f(0) = 1, so ln f is additive with value 1 at 1 (our own). The regularity theorem for Cauchy’s equation makes ln f linear under each listed condition, so f(x) = eˣ. Without regularity, exponentiating a discontinuous additive function, built from a basis of ℝ over ℚ, gives a counterexample (our own).

**Wikipedia:** [Characterizations of the exponential function](https://en.wikipedia.org/wiki/Characterizations_of_the_exponential_function), [Cauchy's functional equation](https://en.wikipedia.org/wiki/Cauchy%27s_functional_equation). It says: “For the uniqueness, one must impose some regularity condition, since other functions satisfying f(x+y)=f(x)f(y) can be constructed using a basis for the real numbers over the rationals, as described by Hewitt and Stromberg.”

**Sources:**

- [Georg Hamel, Eine Basis aller Zahlen und die unstetigen Lösungen der Funktionalgleichung f(x+y) = f(x) + f(y), Mathematische Annalen (1905)](https://doi.org/10.1007/BF01457624)

### Defining ln x as an integral makes its derivative 1/x immediate

**Remember:** For x &gt; 0, the natural logarithm ln x is the integral ∫₁ˣ (1/t) dt, the area under 1/t from 1 to x.

*True by definition.* MSC 26A09 (Elementary functions), 26A06. arXiv math.CA, math.HO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The natural logarithm ln x, for x &gt; 0, is ∫₁ˣ (1/t) dt, the area under the curve 1/t from 1 to x.

**Problem.** For x &gt; 0, the derivative of ln x is 1/x.

**How the definition helps.** By the fundamental theorem of calculus, the area under a continuous curve grows at the rate of the curve’s height at the moving right edge. Here the height at x is 1/x. If ln is instead the inverse of exp, one needs the derivative of exp and the inverse function rule (our own comparison).

**nLab:** [logarithm](https://ncatlab.org/nlab/show/logarithm). It says: “The real logarithms are handily defined using the Riemann integral of the reciprocal”

**Wikipedia:** [Natural logarithm](https://en.wikipedia.org/wiki/Natural_logarithm). It says: “The natural logarithm can be defined as the area under the graph of a rectangular hyperbola with equation y = 1/x between x = 1 and x = a.”

**Sources:** none listed.

### Defining ln x as area under 1/t gives rectangle bounds on it

**Remember:** For x &gt; 0, the natural logarithm ln x is the signed area under 1/t between 1 and x, counted negative when x &lt; 1.

*True by definition. Confidence: medium.* MSC 26A09 (Elementary functions), 26D07. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For x &gt; 0, ln x is the signed area under the curve 1/t between 1 and x, counted negative when x &lt; 1.

**Problem.** For every x &gt; 0, 1 − 1/x ≤ ln x ≤ x − 1.

**How the definition helps.** The curve 1/t decreases, so the area lies between two rectangles on the same interval, with heights the values of 1/t at the two ends (our own). For x &gt; 1 the rectangles have areas (x − 1)/x and x − 1. For 0 &lt; x &lt; 1 the area from x to 1 lies between 1 − x and (1 − x)/x (our own). The minus sign then gives the same bounds (our own).

**Wikipedia:** [Characterizations of the exponential function](https://en.wikipedia.org/wiki/Characterizations_of_the_exponential_function). It says: “Here, the natural logarithm function is defined in terms of a definite integral as above.”

**Paper or page:** [Bounds of Natural Logarithm](https://proofwiki.org/wiki/Bounds_of_Natural_Logarithm). It says: “1 − 1/x ≤ ln x ≤ x − 1”

**Sources:** none listed.

### Radian measure makes the derivative of sine exactly cosine

**Remember:** The radian measure of an oriented angle is its signed circular arc length divided by the radius, making a full turn 2π radians.

*Makes the theorem clean to state or prove.* MSC 26A09 (Elementary functions), 97I40. arXiv math.CA, math.HO. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The radian measure of an oriented angle is its signed arc length on a circle divided by the radius. A full turn is 2π radians.

**Problem.** If x measures an angle in radians, the derivative of sin x is cos x. If x measures an angle in degrees, the derivative is (π/180) cos x, with cosine also evaluated in degrees.

**How the definition helps.** On the unit circle an angle of h radians cuts an arc of length h, and its height sin h is nearly as long. So the derivative of sine at 0, the limit of sin h/h, is 1 in radians by the triangle and sector bounds. The addition formula and (cos h − 1)/h → 0 move this to every x, giving cos x (our own). A degree increment is π/180 times a radian increment, so the chain rule gives the degree formula (our own).

**Wikipedia:** [Radian](https://en.wikipedia.org/wiki/Radian). It says: “For example, the use of radians leads to the simple limit formula lim (h→0) sin h / h = 1, which is the basis of many other identities in mathematics, including d/dx sin x = cos x”

**Sources:** none listed.

### Real powers defined by exp and ln obey the power rule

**Remember:** For b &gt; 0 and real x, the power bˣ is defined as exp(x ln b), where ln is the inverse of exp.

*True by definition. Confidence: medium.* MSC 26A09 (Elementary functions), 26A24. arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For b &gt; 0 and real x, the power bˣ is exp(x ln b), where ln is the inverse of exp.

**Problem.** For x &gt; 0 and every real r, the derivative of xʳ is r xʳ⁻¹. Also, for b &gt; 0, the derivative of bˣ is bˣ ln b.

**How the definition helps.** Each power is exp of a differentiable inner function, so the chain rule differentiates it (our own). For fixed r, exp(r ln x) has derivative r exp(r ln x)/x = r xʳ⁻¹. For fixed b, exp(x ln b) has derivative exp(x ln b) ln b = bˣ ln b (our own).

**Wikipedia:** [Exponentiation](https://en.wikipedia.org/wiki/Exponentiation). It says: “So, eˣ ˡⁿ ᵇ can be used as an alternative definition of bˣ for any positive real b.”

**Sources:** none listed.

### The logarithm integral bounds its growth by every positive power

**Remember:** For x &gt; 0, the natural logarithm ln x is defined as the area under the curve 1/t from 1 to x.

*True by definition.* MSC 26A09 (Elementary functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For x &gt; 0, the natural logarithm ln x is the area under the curve 1/t from 1 to x.

**Problem.** For every a &gt; 0, ln x / xᵃ → 0 as x → ∞.

**How the definition helps.** For t ≥ 1 and a &gt; 0, the curve 1/t lies on or below the power t<sup>(a/2 − 1)</sup> (our own). Comparing the areas under both from 1 to x gives ln x ≤ (2/a)(√(xᵃ) − 1) for x ≥ 1 (our own). Dividing by xᵃ leaves a bound below (2/a)/√(xᵃ), which tends to zero.

**Wikipedia:** [Natural logarithm](https://en.wikipedia.org/wiki/Natural_logarithm). It says: “("slowly" as compared to any power law of x).”

**Sources:**

- [Walter Rudin, Principles of Mathematical Analysis, third edition (1976), equation (45) and its proof.](https://www.lehman.edu/faculty/rbettiol/lehman_teaching/2020mat320/baby_Rudin.pdf)

### The logarithm integral gives the exponential limit

**Remember:** The logarithm L(y) is the integral ∫₁ʸ dt/t for y &gt; 0, and exp is defined as the inverse of L.

*True by definition.* MSC 26A09 (Elementary functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Here the logarithm L(y) is the area ∫₁ʸ dt/t for y &gt; 0, and exp is the inverse of L, not a power series.

**Problem.** For every real x, (1 + x/n) to the nth power tends to exp(x) as n grows.

**How the definition helps.** The logarithm turns powers into multiples, L(yⁿ) = nL(y), and has slope L′(1) = 1 (our own). So for x ≠ 0 and large n, L sends (1 + x/n)ⁿ to nL(1 + x/n) = x · (L(1 + x/n) − L(1))/(x/n). This tends to x because L′(1) = 1. Applying the continuous inverse exp gives the limit, and the case x = 0 is trivial (our own).

**Wikipedia:** [Characterizations of the exponential function](https://en.wikipedia.org/wiki/Characterizations_of_the_exponential_function). It says: “Define eˣ to be the unique number y &gt; 0 such that ∫₁ʸ dt/t = x.”

**Sources:** none listed.

### The logarithm integral gives the Mercator series

**Remember:** Since ln x is the area under 1/t from 1 to x for x &gt; 0, ln(1 + x) for x &gt; −1 is the signed area under 1/(1 + t) from 0 to x.

*True by definition.* MSC 26A09 (Elementary functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For x &gt; 0, ln x is the area under 1/t from 1 to x. So ln(1 + x) is the signed area under 1/(1 + t) from 0 to x, for x &gt; −1.

**Problem.** For −1 &lt; x ≤ 1, ln(1 + x) = x − x²/2 + x³/3 − ⋯.

**How the definition helps.** The integrand 1/(1 + t) is the finite geometric sum 1 − t + ⋯ ± tᴺ⁻¹ plus the remainder ±tᴺ/(1 + t) (our own). Each power tᵏ integrates from 0 to x to xᵏ⁺¹/(k + 1), which gives the terms of the series. For \|x\| &lt; 1 the integrated remainder is at most \|x\|ᴺ⁺¹/((N + 1)(1 − \|x\|)), which tends to zero. At x = 1 it is at most ∫₀¹ tᴺ dt = 1/(N + 1) (our own).

**Wikipedia:** [Natural logarithm](https://en.wikipedia.org/wiki/Natural_logarithm). It says: “This is the Taylor series for ln x around 1.”

**Sources:** none listed.

### The sine series gives the limit of sin x / x

**Remember:** For every real x, sin x is defined by the convergent power series x − x³/3! + x⁵/5! − ⋯.

*True by definition.* MSC 26A09 (Elementary functions), 33B10. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For real x, sin x is the sum of the power series x − x³/3! + x⁵/5! − ⋯, which converges for every x.

**Problem.** sin x / x → 1 as x → 0.

**How the definition helps.** Every term of the sine series has a factor x. So for x ≠ 0, sin x / x = 1 − x²/3! + x⁴/5! − ⋯, a power series that converges everywhere. Power series are continuous, so this tends to its value 1 at zero (our own).

**Wikipedia:** [Trigonometric functions](https://en.wikipedia.org/wiki/Trigonometric_functions). It says: “In fact, the functions sin and cos can be defined for all complex numbers in terms of the exponential function, via power series,”

**Paper or page:** [Limit of Sine of X over X at Zero](https://proofwiki.org/wiki/Limit_of_Sine_of_X_over_X_at_Zero). It says: “lim (x → 0) sin x / x = 1”

**Sources:** none listed.

### Punctured limits let us fill isolated holes

**Remember:** The punctured limit of f at a is L when every ε &gt; 0 has δ &gt; 0 making \|f(x) − L\| &lt; ε for domain points with 0 &lt; \|x − a\| &lt; δ.

*True by definition.* MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable). arXiv math.CA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The punctured limit of f at a is the number L that f(x) approaches as x approaches a, ignoring the value at a itself. For every ε &gt; 0 some δ &gt; 0 gives \|f(x) − L\| &lt; ε at each domain point x with 0 &lt; \|x − a\| &lt; δ.

**Problem.** Suppose other domain points approach a and f has finite punctured limit L there. Assigning f(a) = L is the unique way to make f continuous at a.

**How the definition helps.** Continuity at a is the punctured test plus the point a itself, where the choice f(a) = L makes the error zero (our own). Any other value fails, because continuity forces f(a) to equal the punctured limit, which is unique since other domain points approach a.

**nLab:** [limit of a function](https://ncatlab.org/nlab/show/limit+of+a+function). It says: “Weierstrass's definition is also referred to as the punctured limit of a function”

**Paper or page:** [Limit of Functions that Agree](https://proofwiki.org/wiki/Limit_of_Functions_that_Agree). It says: “Let f and g agree for all x in a deleted neighborhood of c.”

**Sources:** none listed.

### Testing continuity only inside the domain makes endpoints and restrictions work

**Remember:** A function f on D is continuous at x₀ ∈ D if every ε &gt; 0 has δ &gt; 0 giving \|f(x) − f(x₀)\| &lt; ε for all x ∈ D with \|x − x₀\| &lt; δ.

*Rules out counterexamples. Confidence: medium.* MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable). arXiv math.CA. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A function f with domain D is continuous at a point x₀ of D if for each ε &gt; 0 some δ &gt; 0 works. That is, \|f(x) − f(x₀)\| &lt; ε for all x in D with \|x − x₀\| &lt; δ. Only points of the domain are tested, so D need not contain an interval around x₀.

**Problem.** A real function on \[a,b\] can be continuous at its endpoints. Every restriction of a continuous real function is continuous, and the reciprocal of a continuous function is continuous wherever it is defined.

**How the definition helps.** Since only domain points count, an endpoint of \[a,b\] is tested from one side only, and a restriction is tested at fewer points (our own). Weierstrass’s version, which demanded an interval around x₀ inside the domain, fails at the endpoints. On the set where f ≠ 0, 1/f is the restriction of f followed by the continuous map y ↦ 1/y (our own).

**Wikipedia:** [Continuous function](https://en.wikipedia.org/wiki/Continuous_function). It says: “Weierstrass had required that the interval x₀ − δ &lt; x &lt; x₀ + δ be entirely within the domain D, but Jordan removed that restriction.”

**Sources:** none listed.

### Uniform continuity makes continuous functions on closed intervals integrable

**Remember:** Uniform continuity is continuity with one δ for the whole domain.

*True by definition. Confidence: medium.* MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable), 26A42. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function f on D ⊆ ℝ is uniformly continuous if one δ works at every point. That is, for every ε &gt; 0 there is δ &gt; 0 with \|f(x) − f(y)\| &lt; ε whenever x, y ∈ D and \|x − y\| &lt; δ.

**Problem.** Every continuous function on a closed bounded interval \[a,b\] is Riemann integrable, in Darboux's form with upper and lower sums.

**How the definition helps.** One δ controls every piece of a partition at once. If all pieces are shorter than δ, the upper and lower sums differ by at most ε(b − a) (our own). Plain continuity gives a δ that depends on the point. The Heine–Cantor theorem supplies the single δ, since \[a,b\] is compact.

**Wikipedia:** [Uniform continuity](https://en.wikipedia.org/wiki/Uniform_continuity). It says: “The Darboux integrability of continuous functions follows almost immediately from this theorem.”

**Sources:**

- [E. Heine, Die Elemente der Functionenlehre, J. reine angew. Math. 74 (1872), 172–188, doi:10.1515/crll.1872.74.172](https://doi.org/10.1515/crll.1872.74.172)

### An affine approximation makes differentiability imply continuity

**Remember:** A real function f has derivative m at a when f(a + h) = f(a) + mh + r(h) with r(h)/h → 0 as h → 0.

*True by definition.* MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A real function f has derivative m at a if f(a + h) = f(a) + mh + r(h), with an error r(h) that is small even compared with h. That is, r(h)/h → 0 as h → 0.

**Problem.** Every real function differentiable at a point is continuous there.

**How the definition helps.** The change f(a + h) − f(a) is mh + r(h), and both terms tend to zero. The error does because r(h) = h · (r(h)/h) is a product of two terms that tend to zero (our own).

**Paper or page:** [Differentiable Function is Continuous](https://proofwiki.org/wiki/Differentiable_Function_is_Continuous). It says: “Let x₀ ∈ I such that f is differentiable at x₀. Then f is continuous at x₀.”

**Sources:** none listed.

### Carathéodory's definition of the derivative gives a two-line chain rule

**Remember:** Carathéodory says f has derivative q(a) at a if f(x) − f(a) = q(x)(x − a) on an open interval around a for some q continuous at a.

*True by definition.* MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems). arXiv math.CA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Let f be a real function on an open interval containing a. Carathéodory calls f differentiable at a if f(x) − f(a) = q(x)(x − a) on the interval, for some function q continuous at a. The derivative is q(a), and q is the slope function of f at a.

**Problem.** If g is differentiable at a and f is differentiable at g(a), then f∘g is differentiable at a with derivative f′(g(a))g′(a).

**How the definition helps.** Factoring both increments gives f(g(x)) − f(g(a)) = q(g(x))r(x)(x − a), with q and r the slope functions of f and g (our own). The factor q(g(x))r(x) is continuous at a because g is, and its value there is f′(g(a))g′(a) (our own).

**Wikipedia:** [Chain rule](https://en.wikipedia.org/wiki/Chain_rule). It says: “Constantin Carathéodory's alternative definition of the differentiability of a function can be used to give an elegant proof of the chain rule.”

**Sources:**

- [Stephen Kuhn, The derivative à la Carathéodory, The American Mathematical Monthly 98 (1991) 40–44](https://doi.org/10.2307/2324035)

### Derivatives give exact Lipschitz bounds

**Remember:** The Lipschitz bound of f on an open interval is the supremum of \|f(x) − f(y)\|/\|x − y\| over all distinct x and y.

*True by definition.* MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems), 26A15. arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Lipschitz bound of a real function f on an open interval is the supremum of \|f(x) − f(y)\|/\|x − y\| over distinct x and y. These quotients are the absolute chord slopes, and the supremum may be infinite. When it is finite, it is the smallest constant C with \|f(x) − f(y)\| ≤ C\|x − y\| for all x and y.

**Problem.** For a differentiable function on an open interval, the Lipschitz bound equals the supremum of the absolute derivative, allowing infinity.

**How the definition helps.** By the mean value theorem each chord slope equals some derivative value, so the Lipschitz bound is at most sup \|f′\| (our own). Each derivative value is a limit of chord slopes, which gives the reverse inequality, also when the suprema are infinite (our own).

**nLab:** [Lipschitz map](https://ncatlab.org/nlab/show/Lipschitz+map). It says: “its Lipschitz norm is the supremum norm ‖f′‖∞ of its derivative f′.”

**Sources:** none listed.

### Logarithmic derivatives turn products into sums

**Remember:** The logarithmic derivative of a differentiable function f where f ≠ 0 is the derivative of ln \|f\|, namely f′/f.

*True by definition.* MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems). arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The logarithmic derivative of a differentiable real function f, at points where f is nonzero, is the derivative of ln \|f\|. By the chain rule it equals f′/f.

**Problem.** At a point where each of finitely many differentiable real factors is nonzero, their product has logarithmic derivative equal to the sum of theirs.

**How the definition helps.** Near the point, ln \|f₁ ⋯ fₙ\| = ln \|f₁\| + ⋯ + ln \|fₙ\| for the factors f₁, …, fₙ (our own). Differentiating that sum term by term gives the result, and the chain rule turns each term into f′/f (our own).

**Wikipedia:** [Logarithmic derivative](https://en.wikipedia.org/wiki/Logarithmic_derivative). It says: “the logarithmic derivative of a product is the sum of the logarithmic derivatives of the factors”

**Sources:** none listed.

### Normalized Taylor coefficients equal derivatives

**Remember:** The order-n Taylor polynomial of f at c is ∑ₖ₌₀ⁿ f⁽ᵏ⁾(c)(x − c)ᵏ/k!, built from the normalized basis (x − c)ᵏ/k!.

*True by definition.* MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The order-n Taylor polynomial at c of a function f with derivatives through order n at c is ∑ₖ₌₀ⁿ f⁽ᵏ⁾(c)(x − c)ᵏ/k!. It is written in the basis of the polynomials (x − c)ᵏ/k!.

**Problem.** Suppose f has derivatives through order n at c. Its order-n Taylor polynomial is the only polynomial of degree at most n that matches f(c) and those derivatives.

**How the definition helps.** The jth derivative at c of (x − c)ᵏ/k! is 1 when j = k and 0 otherwise. So in the basis of these polynomials, the jth derivative at c of a polynomial is exactly its jth coefficient (our own). So prescribing f(c) and the derivatives through order n fixes every coefficient once and only once (our own).

**nLab:** [Taylor's theorem](https://ncatlab.org/nlab/show/Taylor%27s+theorem). It says: “whose derivatives at c match those of f up to order k.”

**Sources:** none listed.

### Summing over set partitions turns the higher chain rule into simple induction

**Remember:** A partition of {1,…,n} splits it into disjoint nonempty blocks, tracking which differentiations land on each inner factor.

*Makes the theorem clean to state or prove.* MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems), 05A18. arXiv math.CA, math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A partition of {1,…,n} splits it into disjoint nonempty blocks. In the higher chain rule, each block lists the differentiations that land on one inner factor (our own).

**Problem.** Let f and g have derivatives through order n, and for a partition π of {1,…,n} let k be its number of blocks. Then (f∘g)⁽ⁿ⁾(x) is the sum over all π of f⁽ᵏ⁾(g(x)) times the product of g⁽ᵐ⁾(x) over the blocks of π, with m the block size.

**How the definition helps.** Differentiating a term once more can hit the outer factor, which adds a new singleton block (our own). Or it can hit one inner factor, which adds the new label to that block (our own). Removing the newest label recovers the unique earlier partition, so each partition arises exactly once. Induction from f′(g(x))g′(x) finishes the proof (our own).

**Paper or page:** [A one-sentence elementary proof of the combinatorial Faà di Bruno's formula](https://arxiv.org/abs/2206.02031v2). It says: “where π ranges over the set Πₙ of all partitions of {1, …, n} and B ranges over the blocks in π.”

**Sources:**

- [Samuel Allen Alexander, A one-sentence elementary proof of the combinatorial Faà di Bruno's formula, arXiv:2206.02031v2 (2022)](https://arxiv.org/abs/2206.02031v2)

### Two-sided slopes force a zero derivative at interior extrema

**Remember:** The two-sided derivative of f at a is the finite limit of (f(x) − f(a))/(x − a) as x → a from both left and right.

*Rules out counterexamples.* MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The two-sided derivative of f at a is the finite limit of the slopes (f(x) − f(a))/(x − a) as x approaches a. The slopes from the left and from the right must approach the same number.

**Problem.** If a real function has a local maximum or minimum at an interior point and a two-sided derivative there, that derivative is zero.

**How the definition helps.** At a local maximum, left slopes are ≥ 0 and right slopes are ≤ 0, so their common limit is 0. A minimum reverses the signs. The symmetric derivative, the limit of (f(a + h) − f(a − h))/(2h), does not suffice. For example, \|x\| + x/2 has a minimum at 0 but symmetric derivative 1/2 (our own).

**Paper or page:** [Theorem 4.3. (Fermat's theorem on stationary points)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Suppose f : U → ℝ is differentiable and p ∈ U is a local extrema. Then f′(p) = 0.”

**Sources:** none listed.

### Uniform derivative limits allow differentiation

**Remember:** Derivatives fₙ′ converge uniformly to g on I if every ε &gt; 0 has N with \|fₙ′(x) − g(x)\| &lt; ε for all n ≥ N and x ∈ I.

*Rules out counterexamples. Confidence: medium.* MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems), 40A30. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The derivatives fₙ′ converge uniformly to g on I if they come within any ε of g at all points of I at once. That is, for every ε &gt; 0 some N gives \|fₙ′(x) − g(x)\| &lt; ε for all n ≥ N and all x ∈ I.

**Problem.** Let fₙ be continuous on a closed bounded interval and differentiable inside, with fₙ converging at one point and fₙ′ converging uniformly inside. Then fₙ converges uniformly, and its limit has derivative lim fₙ′ at each interior point.

**How the definition helps.** By the mean value theorem, uniformly close derivatives give uniformly close secant slopes, so convergence at one point makes fₙ uniformly Cauchy (our own). Fixing the secant, letting the index grow and then shrinking the secant gives the limit’s derivative (our own). Without the derivative condition it fails: √(x² + 1/n) tends uniformly to \|x\| on \[−1, 1\], which has no derivative at 0 (our own).

**Wikipedia:** [Uniform convergence](https://en.wikipedia.org/wiki/Uniform_convergence). It says: “With additional hypotheses, differentiability can be transferred to the limit function as well.”

**Sources:** none listed.

### Defining the integral by antiderivatives makes integration by parts the product rule

**Remember:** For continuous f on \[a, b\], the integral of f is F(b) − F(a), the net change of any antiderivative F of f.

*True by definition. Confidence: medium.* MSC 26A36 (Antidifferentiation), 26A42. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For continuous f on \[a, b\], the integral of f is F(b) − F(a), the total change of any antiderivative F of f.

**Problem.** For continuously differentiable u and v on \[a, b\], the integral of uv′ plus the integral of u′v equals u(b)v(b) − u(a)v(a).

**How the definition helps.** The product rule makes uv an antiderivative of u′v + uv′, so the two integrals add up to the change in uv (our own). The mean value theorem makes this change independent of the chosen antiderivative. The fundamental theorem of calculus gives every continuous f an antiderivative and matches this integral with Riemann’s (our own).

**nLab:** [fundamental theorem of calculus](https://ncatlab.org/nlab/show/fundamental+theorem+of+calculus). It says: “the antiderivatives and indefinite integrals of a function”

**Paper or page:** [Integration by Parts/Definite Integral](https://proofwiki.org/wiki/Integration_by_Parts/Definite_Integral). It says: “Let f and g have primitives F and G respectively on \[a, b\].”

**Sources:** none listed.

### Defining the integral by antiderivatives makes substitution the chain rule

**Remember:** For continuous f and any antiderivative F, the signed integral of f from u to v is F(v) − F(u).

*True by definition. Confidence: medium.* MSC 26A36 (Antidifferentiation), 26A42. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let f be a continuous real function on an interval, and let F be any antiderivative of f. The signed integral of f from u to v is F(v) − F(u), the change of F between the two points.

**Problem.** Let g be continuously differentiable on \[a, b\], and let f be continuous on an interval containing g(\[a, b\]). Then the integral of f(g(x))g′(x) from a to b equals the signed integral of f from g(a) to g(b), even when g is not one-to-one.

**How the definition helps.** By the chain rule, F ∘ g is an antiderivative of f(g(x))g′(x). So both integrals equal F(g(b)) − F(g(a)), in whichever order the endpoints come (our own). The fundamental theorem of calculus supplies F and matches this integral with the Riemann integral (our own).

**Wikipedia:** [Integration by substitution](https://en.wikipedia.org/wiki/Integration_by_substitution). It says: “combining the chain rule and the definition of an antiderivative gives:”

**Sources:** none listed.

### Darboux bounds ignore changes at finitely many points

**Remember:** A bounded f on \[a, b\] is Darboux integrable when partitions make the length-weighted sup sum minus inf sum smaller than any ε &gt; 0.

*True by definition. Confidence: medium.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a bounded f on \[a,b\] and a partition, the upper sum adds each piece length times the supremum of f on that piece. The lower sum uses the infimum instead, and the integral of f lies between every lower sum and every upper sum. The function f is Darboux integrable if, for every ε &gt; 0, some partition makes the upper sum minus the lower sum smaller than ε.

**Problem.** Changing finitely many values of a Riemann integrable function on a closed interval leaves it integrable and preserves its integral.

**How the definition helps.** The difference h of the two functions is zero except at finitely many points, so only pieces containing those points add to its Darboux sums (our own). Making those pieces short makes both sums as small as wanted, so h is integrable with integral 0 (our own). Linearity and the equivalence of Darboux and Riemann integrals give the unchanged integral (our own).

**Wikipedia:** [Riemann integral](https://en.wikipedia.org/wiki/Riemann_integral). It says: “a finite number of points can always be covered by a finite collection of intervals with arbitrarily small total length”

**Sources:** none listed.

### Darboux bounds make accumulated area change at a bounded rate

**Remember:** For integrable f on \[a, b\], the accumulated area at x is the integral of f from a to x, trapped by bounding Darboux rectangles.

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For an integrable f on \[a, b\], the accumulated area at x is the integral of f from a to x. Darboux sums trap the integral over any interval between rectangles whose heights bound f there.

**Problem.** Suppose \|f\| ≤ M on \[a, b\] and f is Riemann integrable there. Its accumulated area changes by at most M\|y − x\| between any two points x and y.

**How the definition helps.** By interval additivity, the change in accumulated area from x to y is the integral over the interval between them (our own). The Darboux bounds with constant heights −M and M put this integral within M\|y − x\| of zero (our own). Unlike a derivative argument, this needs no continuity of f (our own).

**Paper or page:** [Darboux's Theorem](https://proofwiki.org/wiki/Darboux's_Theorem). It says: “M is an upper bound of f on \[a, b\]”

**Sources:** none listed.

### Darboux gaps show that products stay integrable

**Remember:** The Darboux gap sums each piece length times the spread sup \|f(x) − f(y)\|, and bounded f is integrable when partitions make it under any ε &gt; 0.

*True by definition. Confidence: medium.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The spread of a bounded f on a piece of a partition of \[a,b\] is the supremum of \|f(x) − f(y)\| there. The Darboux gap of the partition adds each spread times the piece length. The function f is integrable when, for every ε &gt; 0, some partition makes this gap smaller than ε.

**Problem.** The product of two Riemann integrable functions on a closed interval is Riemann integrable.

**How the definition helps.** The identity f(x)g(x) − f(y)g(y) = f(x)(g(x) − g(y)) + g(y)(f(x) − f(y)) controls the spread of fg (our own). If M bounds \|f\| and \|g\|, each spread of fg is at most M times the sum of the spreads of f and g (our own). On a common refinement of small-gap partitions for f and g, the gap of fg is at most M times the sum of their gaps (our own). Darboux and Riemann integrability agree, so fg is Riemann integrable (our own).

**Paper or page:** [Condition for Darboux Integrability](https://proofwiki.org/wiki/Condition_for_Darboux_Integrability). It says: “there exists a finite subdivision S of \[a, b\] such that U(S) – L(S) &lt; ε”

**Sources:** none listed.

### Darboux gaps split at any cut

**Remember:** The Darboux gap sums piece length times the oscillation sup f − inf f, and bounded f is integrable when partitions make it under any ε &gt; 0.

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The oscillation of a bounded f on a piece of a partition of \[a,b\] is its supremum minus its infimum there. The Darboux gap of the partition adds each oscillation times the piece length. The function f is integrable when, for every ε &gt; 0, some partition makes this gap smaller than ε.

**Problem.** Let f be bounded on \[a, b\] and let c lie strictly between a and b. The function f is integrable on \[a, b\] exactly when it is integrable on \[a, c\] and on \[c, b\].

**How the definition helps.** A partition containing c splits into partitions of \[a, c\] and \[c, b\], and its gap is the sum of their gaps (our own). Adding the point c to a partition never increases its gap, so a small-gap partition of \[a, b\] gives small-gap partitions of both pieces (our own). Conversely, small-gap partitions of the two pieces combine to a small-gap partition of \[a, b\] (our own). Darboux and Riemann integrability agree (our own).

**Paper or page:** [Existence of Integral on Union of Adjacent Intervals](https://proofwiki.org/wiki/Existence_of_Integral_on_Union_of_Adjacent_Intervals). It says: “f is Darboux integrable on \[a, c\] and \[c, b\]”

**Sources:** none listed.

### Darboux rectangles give the area under an integrable graph

**Remember:** A region has Jordan area A if finite unions of rectangles inside it and containing it both approach area A arbitrarily closely.

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A region has Jordan area A if finite unions of rectangles inside it and finite unions containing it both have areas arbitrarily close to A.

**Problem.** The region between a nonnegative Riemann integrable function and the horizontal axis on a closed interval has Jordan area equal to the integral.

**How the definition helps.** For a nonnegative f, the lower and upper Darboux sums are the areas of rectangle unions inside and around the region under the graph (our own). For integrable f, some partition puts both Darboux sums within ε of the integral (our own). So the inner and outer rectangle unions pin the area to the integral (our own). Darboux integrability matches Riemann integrability, which gives the stated form (our own).

**Paper or page:** [Area under Curve/Lemma](https://proofwiki.org/wiki/Area_under_Curve/Lemma). It says: “Then A equals the Darboux integral of f over \[a, b\].”

**Sources:** none listed.

### Darboux sums make every monotone function integrable by a telescoping sum

**Remember:** A bounded f on \[a, b\] is Darboux integrable when the infimum of upper sup-sums equals the supremum of lower inf-sums.

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type), 26A48. arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For bounded f on \[a,b\] and a partition, the upper sum adds each piece length times the supremum of f there. The lower sum uses the infimum instead. The function f is Darboux integrable when the infimum of the upper sums equals the supremum of the lower sums.

**Problem.** Every monotone real function on a closed bounded interval \[a, b\] is Darboux integrable, and hence Riemann integrable.

**How the definition helps.** For monotone f, the supremum and infimum on each piece are the values at its two ends (our own). So on n equal pieces, the upper sum minus the lower sum telescopes to (b − a)\|f(b) − f(a)\|/n (our own). This tends to zero, so the two bounds agree (our own). Darboux and Riemann integrability are equivalent (our own).

**Paper or page:** [Monotone Real Function is Darboux Integrable](https://proofwiki.org/wiki/Monotone_Real_Function_is_Darboux_Integrable). It says: “Then f is Darboux integrable over \[a,b\].”

**Sources:** none listed.

### Darboux sums reject the rational indicator

**Remember:** A bounded f on \[a, b\] is Darboux integrable if for every ε &gt; 0 some partition makes its upper sup-sum minus lower inf-sum under ε.

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a bounded f on \[a,b\] and a partition, the upper sum adds each piece length times the supremum of f on that piece. The lower sum uses the infimum instead. The function f is Darboux integrable if, for every ε &gt; 0, some partition makes the upper sum minus the lower sum smaller than ε.

**Problem.** The function on \[0, 1\] that equals one on rational numbers and zero elsewhere is not Riemann integrable.

**How the definition helps.** Every piece contains rational and irrational numbers, so every lower sum is 0 and every upper sum is 1 (our own). The gap is always 1, so the function fails the Darboux test (our own). Darboux and Riemann integrability agree, which gives the conclusion (our own).

**Wikipedia:** [Riemann integral](https://en.wikipedia.org/wiki/Riemann_integral). It says: “This function does not have a Riemann integral.”

**Paper or page:** [Equivalence of Definitions of Riemann and Darboux Integrals](https://proofwiki.org/wiki/Equivalence_of_Definitions_of_Riemann_and_Darboux_Integrals). It says: “the Darboux integral of f over \[a, b\] exists and is equal to L.”

**Sources:** none listed.

### Darboux sums turn integrability into one test on a single partition

**Remember:** A bounded f on \[a, b\] is Darboux integrable when inf U(P) = sup L(P) over finite partitions for upper sup-sums U(P) and lower inf-sums L(P).

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For bounded f on \[a,b\] and a finite partition P, the upper sum U(P) adds each piece length times the supremum of f there. The lower sum L(P) uses the infimum instead. The function f is Darboux integrable when inf U(P) = sup L(P) over all partitions.

**Problem.** A bounded f is Darboux integrable exactly when, for every ε &gt; 0, some partition has upper sum minus lower sum below ε. So every monotone function on \[a, b\] is Darboux integrable.

**How the definition helps.** One partition traps both inf U(P) and sup L(P) between its own L(P) and U(P), so a small gap forces equality (our own). Conversely, the common refinement of two near-optimal partitions has a small gap (our own). For monotone f, the gap on n equal pieces telescopes to (b − a)\|f(b) − f(a)\|/n, which tends to zero (our own). Darboux and Riemann integrability agree (our own).

**Wikipedia:** [Darboux integral](https://en.wikipedia.org/wiki/Darboux_integral). It says: “An equivalent and sometimes useful criterion for the integrability of f is to show that for every ε &gt; 0 there exists a partition Pε of \[a, b\] such that”

**Sources:**

- [Gaston Darboux, Mémoire sur les fonctions discontinues, Annales scientifiques de l'École normale supérieure 4 (1875)](https://doi.org/10.24033/asens.122)

### Reduced denominators make Thomae’s function integrable with integral zero

**Remember:** Thomae’s function is 0 at every irrational and 1/q at each rational p/q in lowest terms with q &gt; 0.

*Rules out counterexamples.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Thomae’s function is 0 at each irrational number and 1/q at each rational p/q in lowest terms with q &gt; 0.

**Problem.** Thomae’s function is Riemann integrable on every closed bounded interval and has integral zero.

**How the definition helps.** The function exceeds 1/N only at rationals with denominator less than N, and a bounded interval holds finitely many of those (our own). On a fine partition, the pieces touching those points have tiny total length, and all other heights are at most 1/N (our own). So upper sums tend to zero, and every lower sum is 0 because each piece contains an irrational number (our own). Giving every rational the height 1 instead makes every upper sum equal the interval length (our own).

**Wikipedia:** [Thomae's function](https://en.wikipedia.org/wiki/Thomae%27s_function). It says: “f is Riemann integrable on any interval”

**Sources:** none listed.

### Reversing the limits flips the sign, so interval additivity always holds

**Remember:** For a &lt; b, the signed integral from b to a is minus the integral from a to b, and the integral from a to a is zero.

*Makes the theorem clean to state or prove.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type), 26A06. arXiv math.CA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a &lt; b, the integral from b to a is minus the integral from a to b, and the integral from a to a is zero. This makes the integral signed, so going from a to b and back again gives zero.

**Problem.** If f is Riemann integrable on an interval, then ∫ᵤᵛ f + ∫ᵥʷ f = ∫ᵤʷ f for all points u, v, w of the interval, in any order. For continuous f, F(x) = ∫ₐˣ f has derivative f(x) at interior points on either side of a.

**How the definition helps.** With signs, each ordering of u, v and w is the ordered additivity rule after moving terms across the equality (our own). For x &lt; a, F(x) = −∫ₓᵃ f, so the fundamental theorem of calculus gives F′ = f on both sides of a (our own).

**Wikipedia:** [Integral](https://en.wikipedia.org/wiki/Integral). It says: “The first convention is necessary in consideration of taking integrals over subintervals of \[a, b\]; the second says that an integral taken over a degenerate interval, or a point, should be zero.”

**Sources:** none listed.

### Signed heights make integration linear

**Remember:** The integral is I if Riemann sums S(P) of piece lengths times signed tag values come within any ε &gt; 0 of I when all pieces are shorter than some δ &gt; 0.

*Rules out counterexamples.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A Riemann sum S(P) of a tagged partition P of \[a,b\] adds each piece length times the signed value of f at its tag. So negative values subtract. The integral is I if for every ε &gt; 0 some δ &gt; 0 gives \|S(P) − I\| &lt; ε whenever every piece is shorter than δ.

**Problem.** Let f and g be Riemann integrable on the same closed bounded interval. Every real linear combination is integrable there, and integration preserves that combination.

**How the definition helps.** With signed values, the Riemann sum of αf + βg is α times that of f plus β times that of g, for every tagged partition (our own). So the limit laws give the same combination of integrals (our own). Unsigned area fails: the constant functions 1 and −1 each bound area 1, but their sum bounds area 0 (our own).

**Paper or page:** [Linear Combination of Integrals/Definite](https://proofwiki.org/wiki/Linear_Combination_of_Integrals/Definite). It says: “The integral of this linear combination equals the same linear combination of their integrals.”

**Sources:** none listed.

### Uniform limits preserve Riemann integrals

**Remember:** A sequence fₙ converges uniformly to f on E if every ε &gt; 0 has N with \|fₙ(x) − f(x)\| &lt; ε for all n ≥ N and all x ∈ E.

*Rules out counterexamples.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type), 40A30. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A sequence fₙ converges uniformly to f on E if the errors shrink everywhere at once. That is, for every ε &gt; 0 some N gives \|fₙ(x) − f(x)\| &lt; ε for all n ≥ N and all x in E.

**Problem.** If Riemann integrable functions on a closed bounded interval converge uniformly, their limit is integrable. Its integral is the limit of their integrals.

**How the definition helps.** If \|fₙ − f\| &lt; ε on \[a, b\], each upper or lower sum of f is within ε(b − a) of the matching sum of fₙ (our own). So f passes the Darboux test, and its integral is within ε(b − a) of that of fₙ (our own). Pointwise convergence is not enough: the function equal to n on (0, 1/n) and 0 elsewhere has integral 1 but tends to 0 (our own).

**Wikipedia:** [Uniform convergence](https://en.wikipedia.org/wiki/Uniform_convergence). It says: “the uniform limit of Riemann integrable functions is automatically Riemann integrable.”

**Paper or page:** [Definite Integral of Limit of Uniformly Convergent Sequence of Integrable Functions](https://proofwiki.org/wiki/Definite_Integral_of_Limit_of_Uniformly_Convergent_Sequence_of_Integrable_Functions). It says: “Then f is integrable, and”

**Sources:** none listed.

### Convex chords order slopes

**Remember:** A real function f on an interval is convex if every chord lies on or above its graph, so f((1−t)u + tw) ≤ (1−t)f(u) + tf(w) for all u, w and t ∈ \[0, 1\].

*True by definition.* MSC 26A51 (Convexity of real functions in one variable, generalizations). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A real function f on an interval is convex if every chord lies on or above the graph. In symbols, f((1−t)u + tw) ≤ (1−t)f(u) + tf(w) for all u, w in the interval and t ∈ \[0,1\].

**Problem.** For u &lt; v &lt; w, a convex function has nondecreasing slopes on \[u, v\], \[u, w\], and \[v, w\], in that order.

**How the definition helps.** Write v = (1 − t)u + tw with t = (v − u)/(w − u), and apply the chord bound at v. Rearranging gives slope\[u, v\] ≤ slope\[u, w\] and slope\[u, w\] ≤ slope\[v, w\] (our own). No derivative is needed (our own).

**nLab:** [convex function](https://ncatlab.org/nlab/show/convex+function). It says: “The proof is virtually trivial; just write v as a convex combination t u + (1−t)w and use the definition of convexity.”

**Sources:** none listed.

### Epigraph intersections preserve convexity

**Remember:** A function is convex if its epigraph, the points on or above its graph, contains the segment between any two of its points.

*True by definition.* MSC 26A51 (Convexity of real functions in one variable, generalizations). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function is convex if its epigraph, the set of points on or above its graph, contains the segment between any two of its points.

**Problem.** On a common interval, the pointwise supremum of convex functions is convex if it is finite everywhere there.

**How the definition helps.** A point lies on or above the pointwise supremum of a family exactly when it lies on or above every member. So the epigraph of the supremum is the intersection of the epigraphs (our own). A segment between two points of the intersection lies in every epigraph, hence in the intersection (our own).

**nLab:** [convex function](https://ncatlab.org/nlab/show/convex+function). It says: “The pointwise maximum of two convex functions on D is again convex.”

**Paper or page:** [Pointwise Supremum of Family of Convex Real Functions is Convex](https://proofwiki.org/wiki/Pointwise_Supremum_of_Family_of_Convex_Real_Functions_is_Convex). It says: “Then f is convex.”

**Sources:** none listed.

### Ordered slopes give one-sided derivatives

**Remember:** A function f on an interval is convex when chord slopes rise left to right: for x &lt; y &lt; z, the slope on \[x, y\] is at most that on \[y, z\].

*True by definition.* MSC 26A51 (Convexity of real functions in one variable, generalizations), 26A24. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function f on an interval is convex when its chord slopes rise from left to right. That is, for x &lt; y &lt; z, the slope from x to y is at most the slope from y to z. This agrees with the usual definition, that every chord lies on or above the graph (our own).

**Problem.** A finite convex function on an open real interval has finite left and right derivatives at each point.

**How the definition helps.** The slope from x to z is a weighted average of the two adjacent slopes, so it lies between them (our own). Hence slopes with one end fixed rise as the other end moves right (our own). Near an interior point, chords to fixed points on each side bound these monotone slopes, so both one-sided limits exist and are finite (our own).

**Wikipedia:** [Convex function](https://en.wikipedia.org/wiki/Convex_function). It says: “Moreover, f admits left and right derivatives, and these are monotonically non-decreasing.”

**Sources:** none listed.

### Reflection makes increasing convex inverses concave

**Remember:** A function on an interval is convex when the region on or above its graph is convex, and concave when the region on or below it is convex.

*True by definition.* MSC 26A51 (Convexity of real functions in one variable, generalizations). arXiv math.CA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A function on an interval is convex if the region on or above its graph is a convex set. It is concave if the region on or below its graph is a convex set.

**Problem.** The inverse of a strictly increasing convex function on an open interval is concave on its range.

**How the definition helps.** Since f strictly increases, swapping coordinates sends the region above f onto the region below f⁻¹, both cut to domain I and range J (our own). The cut region above f is convex and swapping preserves segments, so the region below f⁻¹ is convex (our own). A convex function on an open interval is continuous, so the range J is an interval (our own).

**Paper or page:** [Inverse of Strictly Increasing Convex Real Function is Concave](https://proofwiki.org/wiki/Inverse_of_Strictly_Increasing_Convex_Real_Function_is_Concave). It says: “If f be strictly increasing on I, then f⁻¹ is concave on J.”

**Sources:** none listed.

### Strict convexity makes minima unique

**Remember:** A real function on an interval is strictly convex if every chord between two distinct graph points lies strictly above the graph between them.

*Rules out counterexamples.* MSC 26A51 (Convexity of real functions in one variable, generalizations). arXiv math.CA. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A real function on an interval is strictly convex if each chord between two distinct graph points lies strictly above the graph between them.

**Problem.** A strictly convex function on an interval has at most one point where it attains its minimum.

**How the definition helps.** If two distinct points were both minimizers, the chord between them would be flat at the minimum value (our own). Strict convexity would then put the midpoint value strictly below the minimum, which is impossible (our own). Ordinary convexity allows several minimizers, as the constant zero function on \[0, 1\] shows (our own).

**Wikipedia:** [Convex function](https://en.wikipedia.org/wiki/Convex_function). It says: “A strictly convex function will have at most one global minimum.”

**Sources:** none listed.

### One linear derivative gives every directional derivative

**Remember:** The total derivative of f at a is the linear map L with f(a + h) = f(a) + Lh + r(h) where r(h)/\|h\| → 0 as h → 0.

*True by definition.* MSC 26B05 (Continuity and differentiation questions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The total derivative of a map f at a point a is the linear map L with f(a + h) = f(a) + Lh + r(h). Here the error r(h), divided by the length of h, tends to zero as h → 0. So one linear map approximates f in every direction at once.

**Problem.** If f has total derivative L at a, then for every vector v, the function t ↦ f(a + tv) has slope Lv at t = 0.

**How the definition helps.** For nonzero v, put h = tv: then (f(a + tv) − f(a))/t = Lv + r(tv)/t, and r(tv)/t → 0 because r(tv)/\|tv\| → 0 (our own). For v = 0 the slope is 0 = Lv.

**nLab:** [differentiable map](https://ncatlab.org/nlab/show/differentiable+map). It says: “then dfₓ(v) is its directional derivative along v.”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Theorem 2-7](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### Twice differentiable maps have symmetric second derivatives

**Remember:** A map f from an open set in ℝⁿ to ℝᵐ is twice differentiable if its derivative df, sending x to the linear map dfₓ, is itself differentiable.

*Rules out counterexamples.* MSC 26B05 (Continuity and differentiation questions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A map f from an open set in ℝⁿ to ℝᵐ is twice differentiable if its derivative df is itself differentiable. Here df sends each point x to the linear map dfₓ from ℝⁿ to ℝᵐ. The second derivative d(df)ₓ takes two vectors v and w and is linear in each.

**Problem.** If f is twice differentiable, its mixed partial derivatives are equal: ∂²f/∂xᵢ∂xⱼ = ∂²f/∂xⱼ∂xᵢ. Equivalently, the bilinear map d(df) is symmetric at every point.

**How the definition helps.** Write Q(t) for the quotient \[f(x + tv + tw) − f(x + tv) − f(x + tw) + f(x)\]/t². Differentiability of df at x and the mean value theorem show that Q(t) tends to d(df)ₓ(v, w) as t → 0 (our own). The quotient Q(t) does not change when v and w swap, so neither does the limit (our own). Second partials alone are not enough: xy(x² − y²)/(x² + y²), extended by 0 at the origin, has unequal mixed partials there (our own).

**nLab:** [differentiable map](https://ncatlab.org/nlab/show/differentiable+map). It says: “However, the theorem shows that if we require f to actually be twice differentiable rather than merely having second-order partial derivatives, then this cannot happen.”

**Sources:** none listed.

### Unit directions reveal steepest slopes

**Remember:** For f on an open set in ℝⁿ, its directional slope at a along unit vector u is the limit of (f(a + tu) − f(a))/t as t → 0.

*Makes the theorem clean to state or prove.* MSC 26B05 (Continuity and differentiation questions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let f be a real function on an open subset of ℝⁿ. Its directional slope at a point a along a unit vector u is the limit of (f(a + tu) − f(a))/t as t → 0. Unit vectors compare steps of equal length.

**Problem.** For a differentiable real function, the greatest directional slope equals the length of its gradient. If the gradient is nonzero, that slope occurs in the gradient direction.

**How the definition helps.** By the chain rule the slope along u is ∇f(a) · u = \|∇f(a)\| cos θ, where θ is the angle to the gradient (our own). This is largest, equal to \|∇f(a)\|, when u points along a nonzero gradient (our own). Without unit length, scaling an uphill vector would make the rate arbitrarily large (our own).

**Wikipedia:** [Gradient](https://en.wikipedia.org/wiki/Gradient). It says: “The steepness of the slope at that point is given by the magnitude of the gradient vector.”

**Sources:**

- [Gilbert Strang and Edwin Herman, Calculus Volume 3, OpenStax (2016), §4.6.](https://openstax.org/books/calculus-volume-3/pages/4-6-directional-derivatives-and-the-gradient)

### Bilinearity gives one product rule for vector products

**Remember:** A bilinear map takes two vectors to a vector and is linear in each input when the other is fixed.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 26B12 (Calculus of vector functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A bilinear map B takes two vectors and gives a vector, and it is linear in each input when the other is held fixed. The product of numbers and the dot product are examples. Here all vector spaces are real and finite-dimensional.

**Problem.** Let u and v be differentiable at a, with derivatives U and V. The derivative of x ↦ B(u(x),v(x)) sends h to B(Uh,v(a)) + B(u(a),Vh).

**How the definition helps.** Bilinearity splits the change in B(u, v) as B(Δu, v) + B(u, Δv) + B(Δu, Δv), where u and v are the values at a (our own). The two linear terms give B(Uh, v(a)) + B(u(a), Vh) up to errors small compared with \|h\| (our own). In finite dimensions the cross term is at most a constant times \|Δu\|\|Δv\|, which is also small compared with \|h\|.

**nLab:** [bilinear map](https://ncatlab.org/nlab/show/bilinear+map). It says: “a bilinear map f : A × B → C is a function of sets”

**Paper or page:** [Derivative of Dot Product of Vector-Valued Functions](https://proofwiki.org/wiki/Derivative_of_Dot_Product_of_Vector-Valued_Functions). It says: “The derivative of their dot product is given by”

**Sources:** none listed.

### Unit speed makes acceleration perpendicular

**Remember:** A curve γ is parametrized by arc length when it has unit speed, ‖γ′(s)‖ = 1 at every s.

*True by definition.* MSC 26B12 (Calculus of vector functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A curve γ is parametrized by arc length if it has unit speed, that is, ‖γ′(s)‖ = 1 at every s. Then the part of the curve over each parameter interval \[s, t\] has length t − s.

**Problem.** When a twice continuously differentiable curve is parametrized by arc length, its acceleration is perpendicular to its velocity.

**How the definition helps.** Unit speed says γ′ · γ′ = 1, and differentiating gives 2γ′ · γ″ = 0, so acceleration is perpendicular to velocity (our own). Every regular curve can be reparametrized this way, since arc length has derivative equal to the speed (our own).

**Wikipedia:** [Differentiable curve](https://en.wikipedia.org/wiki/Differentiable_curve). It says: “is at a constant unit speed.”

**Sources:** none listed.

### Scalar line integrals ignore direction

**Remember:** The scalar line integral of continuous f along smooth γ on \[a, b\] is ∫ₐᵇ f(γ(t))‖γ′(t)‖ dt, weighting f by speed.

*True by definition.* MSC 26B15 (Integration of real functions of several variables: length, area, volume). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The scalar line integral of a continuous function f along a smooth path γ on \[a, b\] is ∫ₐᵇ f(γ(t))‖γ′(t)‖ dt. It weights f by the speed ‖γ′‖, which has no direction.

**Problem.** Reversing a smooth curve leaves the scalar line integral of a continuous function unchanged.

**How the definition helps.** The reversed path t ↦ γ(a + b − t) has velocity −γ′(a + b − t), with the same speed (our own). The substitution s = a + b − t turns its integral into the original one (our own).

**nLab:** [line integral](https://ncatlab.org/nlab/show/line+integral). It says: “whether increasing or decreasing”

**Wikipedia:** [Line integral](https://en.wikipedia.org/wiki/Line_integral). It says: “Line integrals of scalar fields over a curve C do not depend on the chosen parametrization r of C.”

**Sources:**

- [Gilbert Strang and Edwin Herman, Calculus Volume 3, OpenStax (2016), §6.2.](https://openstax.org/books/calculus-volume-3/pages/6-2-line-integrals)

### Clockwise inner boundaries preserve Green’s theorem

**Remember:** A boundary curve is positively oriented when walking along it keeps the region on your left, going clockwise around holes.

*Rules out counterexamples.* MSC 26B20 (Integral formulas of real functions of several variables (Stokes, Gauss, Green, etc.)). arXiv math.CA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A boundary curve is positively oriented if walking along it keeps the region on your left. This sends you counterclockwise around the outer boundary and clockwise around each hole.

**Problem.** Let a bounded plane region have a boundary of finitely many disjoint, simple, piecewise smooth closed curves, oriented positively. For a vector field with continuous first derivatives near the closed region, the circulation around this boundary equals the area integral of the scalar curl.

**How the definition helps.** Cut the region into pieces without holes, and orient the boundary of each piece positively (our own). Green’s theorem holds on each piece, and each cut is walked once in each direction, so the cut integrals cancel (our own). With all circles counterclockwise it fails: on a ring around the origin, (−y, x)/(x² + y²) has zero curl, but each circle has circulation 2π (our own).

**Wikipedia:** [Green's theorem](https://en.wikipedia.org/wiki/Green%27s_theorem). It says: “where the path of integration along C is counterclockwise.”

**Sources:**

- [Gilbert Strang and Edwin Herman, Calculus Volume 3, OpenStax (2016), §6.4.](https://openstax.org/books/calculus-volume-3/pages/6-4-greens-theorem)

### Differentials turn gradient line integrals into endpoint differences

**Remember:** The differential df maps velocity v to ∇f · v, and its integral along a path γ integrates df(γ′(t)) over t.

*True by definition.* MSC 26B20 (Integral formulas of real functions of several variables (Stokes, Gauss, Green, etc.)). arXiv math.CA. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The differential df of a function f takes a velocity v and returns the rate of change of f in that direction, ∇f · v. The integral of df along a path γ is the integral of df(γ′(t)) over the time t.

**Problem.** Let f have continuous first derivatives. The line integral of its gradient ∇f along a piecewise smooth path from a to b is f(b) − f(a).

**How the definition helps.** The line integral of ∇f along γ is the integral of df, and by the chain rule df(γ′(t)) = (f ∘ γ)′(t) (our own). So on each smooth piece the fundamental theorem of calculus makes the integral a change in f (our own). Adding the pieces, the intermediate values cancel, leaving f(b) − f(a) (our own).

**Paper or page:** [Fundamental Theorem of Line Integrals](https://proofwiki.org/wiki/Fundamental_Theorem_of_Line_Integrals). It says: “∫₍C₎ ∇f · d𝐫 = f(𝐫(b)) − f(𝐫(a))”

**Sources:** none listed.

### All directions detect joint convexity

**Remember:** A function on a convex set is convex when it is convex along every line segment in the set, in every direction.

*Rules out counterexamples.* MSC 26B25 (Convexity of real functions of several variables, generalizations). arXiv math.CA. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A function on a convex set is convex if it is convex along every line segment in the set, in every direction. Convexity along lines parallel to the axes only, called separate convexity, is weaker.

**Problem.** A twice continuously differentiable function on an open convex set is convex exactly when its Hessian is positive semidefinite everywhere. That means the matrix of second derivatives gives a nonnegative quadratic value in every direction.

**How the definition helps.** Along the line through x in direction v, the second derivative is the Hessian’s quadratic value at v, so the one-variable second derivative test gives the result (our own). Directions between the axes matter: xy is linear along each coordinate line but concave along y = −x (our own).

**nLab:** [convex function](https://ncatlab.org/nlab/show/convex+function). It says: “a twice-differentiable function f: D → ℝ is convex iff its Hessian is a positive semidefinite bilinear form.”

**Sources:** none listed.

### Derivatives lower root multiplicity by one

**Remember:** The multiplicity of a root a of a nonzero real polynomial p is the order of the first derivative of p nonzero at a.

*True by definition.* MSC 26C05 (Real polynomials: analytic properties, etc.). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The multiplicity of a root a of a nonzero real polynomial p is the order of the first derivative of p that is not zero at a. So multiplicity k means that p and its derivatives up to order k − 1 are zero at a, and the k-th derivative is not.

**Problem.** Differentiating a nonzero real polynomial lowers the multiplicity of each root by one. A root of multiplicity one is no longer a root.

**How the definition helps.** The derivatives of p′ at a are those of p shifted one place, so the first nonzero one comes one order earlier (our own). Multiplicity one means p′(a) ≠ 0, so a is no longer a root. Taylor’s formula for polynomials shows that this count equals the number of factors x − a (our own).

**Wikipedia:** [Multiplicity (mathematics)](https://en.wikipedia.org/wiki/Multiplicity_%28mathematics%29). It says: “If a is a root of multiplicity k of a polynomial, then it is a root of multiplicity k − 1 of the derivative”

**Sources:** none listed.

### Odd multiplicity makes roots cross

**Remember:** The multiplicity of a real root a of a nonzero real polynomial P is the largest m with P(x) = (x − a)ᵐQ(x) for some polynomial Q.

*True by definition.* MSC 26C05 (Real polynomials: analytic properties, etc.). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The multiplicity of a real root a of a nonzero real polynomial P is the largest m with P(x) = (x − a)ᵐQ(x) for some polynomial Q.

**Problem.** A nonzero real polynomial changes sign across a real root exactly when that root has odd multiplicity.

**How the definition helps.** Because m is the largest, Q(a) ≠ 0, so by continuity Q keeps one sign near a (our own). So near a, P has the sign of (x − a)ᵐ times a fixed sign, and (x − a)ᵐ changes sign at a exactly when m is odd (our own). The root 0 of x² is a root where the graph does not cross (our own).

**Wikipedia:** [Multiplicity (mathematics)](https://en.wikipedia.org/wiki/Multiplicity_%28mathematics%29). It says: “The graph traverses the x-axis at roots of odd multiplicity and does not traverse it at roots of even multiplicity”

**Sources:** none listed.

### Tangent lines give Bernoulli’s inequality for real exponents

**Remember:** A differentiable function on an open interval is convex when its graph lies above every tangent line, f(y) ≥ f(x) + f′(x)(y − x).

*True by definition.* MSC 26D07 (Inequalities involving other types of functions), 26A51. arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A differentiable function f on an open interval is convex when its graph lies above every tangent line: f(y) ≥ f(x) + f′(x)(y − x) for all x, y there. It is concave when its graph lies below every tangent line.

**Problem.** For x &gt; −1 and r ≥ 1, the rth power of 1 + x is at least 1 + rx. For 0 &lt; r &lt; 1, the inequality reverses.

**How the definition helps.** The tangent line to (1 + x)ʳ at x = 0 is 1 + rx, so the inequality is the tangent-line test at zero (our own). On x &gt; −1 the second derivative r(r − 1)(1 + x)ʳ⁻² is ≥ 0 for r ≥ 1 and ≤ 0 for 0 &lt; r &lt; 1, which fixes the direction (our own).

**Wikipedia:** [Bernoulli's inequality](https://en.wikipedia.org/wiki/Bernoulli%27s_inequality). It says: “(1 + x)ʳ ≥ 1 + rx for every real number r ≥ 1 and x ≥ −1”

**Sources:** none listed.

### Pairwise covariance proves Chebyshev’s sum inequality

**Remember:** The covariance of two lists a and b of length n is half the average of (aᵢ − aⱼ)(bᵢ − bⱼ) over all n² ordered pairs (i, j).

*True by definition.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The covariance of two lists a and b of length n is half the average, over all n² ordered pairs (i, j), of (aᵢ − aⱼ)(bᵢ − bⱼ). It equals the mean of the products aᵢbᵢ minus the product of the means.

**Problem.** If two real lists are both sorted in decreasing order, their covariance is at least zero. That is, the mean of their termwise products is at least the product of their means.

**How the definition helps.** When both lists are sorted the same way, each product (aᵢ − aⱼ)(bᵢ − bⱼ) is ≥ 0, so the covariance is ≥ 0 (our own). Expanding the pairwise sum gives the second form, which is the inequality (our own).

**Paper or page:** [Chebyshev's Sum Inequality/Discrete](https://proofwiki.org/wiki/Chebyshev's_Sum_Inequality/Discrete). It says: “Then: (1/n) ∑ₖ₌₁ⁿ aₖbₖ ≥ ((1/n) ∑ₖ₌₁ⁿ aₖ)((1/n) ∑ₖ₌₁ⁿ bₖ)”

**Sources:** none listed.

### Strict convexity rules out equality for different inputs

**Remember:** A function on an interval is strictly convex when its graph lies strictly below every chord except at the two ends.

*Rules out counterexamples. Confidence: medium.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function on an interval is strictly convex if its graph lies strictly below every chord, except at the two ends of the chord. A chord joins two distinct points of the graph. So the graph has no straight piece.

**Problem.** Take a weighted average with nonnegative weights totaling one. For a strictly convex function, averaging before or after applying the function gives equal results exactly when all positive-weight inputs coincide.

**How the definition helps.** If two distinct inputs have positive weight, replacing them by their weighted mean makes the weighted average of f-values strictly drop (our own). Ordinary Jensen for the shortened list then gives a strict inequality (our own). The function \|x\| is convex but not strictly, and the inputs 1 and 3 with equal weights give equality (our own).

**nLab:** [convex function](https://ncatlab.org/nlab/show/convex+function). It says: “A function f is strictly convex if the inequality holds strictly whenever 0 &lt; t &lt; 1.”

**Sources:** none listed.

### Strict ordering makes the best rearrangement unique

**Remember:** A list is strictly increasing when each entry is larger than the one before it, so no two entries tie.

*Rules out counterexamples.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A list is strictly increasing if each entry is larger than the one before it, so no two entries tie.

**Problem.** For two strictly increasing real lists of the same finite length, only pairing equal positions maximizes the sum of pairwise products.

**How the definition helps.** Swapping a reversed pair changes the sum by a product of two positive differences, so it strictly increases the sum (our own). Every pairing other than the identity has a reversed pair, so it is not a maximum (our own). With ties, such as (1, 1) against (2, 3), both pairings give 5 (our own).

**Wikipedia:** [Rearrangement inequality](https://en.wikipedia.org/wiki/Rearrangement_inequality). It says: “If y₁ &lt; ⋯ &lt; yₙ, then the only such σ is the identity.”

**Sources:** none listed.

### The convex unit ball keeps the triangle inequality

**Remember:** For p ≥ 1, the p-norm ‖x‖ is the infimum of s &gt; 0 scaling the unit ball ∑\|yᵢ\|ᵖ ≤ 1 to contain x.

*Rules out counterexamples.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For p ≥ 1, let B be the set of vectors x with ∑\|xᵢ\|ᵖ ≤ 1, the unit ball. The p-norm ‖x‖ of a vector x is the infimum of the s &gt; 0 with x in sB, the ball scaled by s. This infimum equals (∑\|xᵢ\|ᵖ)¹⁄ᵖ.

**Problem.** For finite vectors and p ≥ 1, the p-norm of a sum is at most the sum of the two p-norms.

**How the definition helps.** The ball B is convex, because t ↦ \|t\|ᵖ is convex for p ≥ 1 (our own). For nonzero x and y, x + y is (‖x‖ + ‖y‖) times a weighted average of x/‖x‖ and y/‖y‖, and convexity keeps that average in B (our own). At p = ½ the ball is not convex: the two coordinate vectors in the plane have length one, but their sum has length four (our own).

**nLab:** [p-norm](https://ncatlab.org/nlab/show/p-norm). It says: “For 0 ≤ p &lt; 1 one may still make sense of the formulas that define p-norms for p ≥ 1 (see at Generalizations below), but the resulting concepts are no longer genuine norms.”

**Sources:** none listed.

### The maximum norm includes Hölder’s endpoint

**Remember:** The ∞-norm ‖b‖∞ of a finite list b is its largest absolute entry, with 1/∞ read as 0.

*Makes the theorem clean to state or prove.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The ∞-norm ‖b‖∞ of a finite list b is its largest absolute entry. With 1/∞ read as 0, the pair p = 1, q = ∞ satisfies 1/p + 1/q = 1, so Hölder’s inequality covers it.

**Problem.** For finite lists a and b of the same length, ∑\|aᵢbᵢ\| ≤ (∑\|aᵢ\|)‖b‖∞.

**How the definition helps.** Each \|bᵢ\| is at most ‖b‖∞, so each term \|aᵢbᵢ\| is at most \|aᵢ\|‖b‖∞, and summing gives the bound (our own). The name fits because the p-norm tends to the largest absolute entry as p → ∞ (our own).

**nLab:** [p-norm](https://ncatlab.org/nlab/show/p-norm). It says: “For p = ∞ the p-norm (found by taking the limit p → ∞) is the supremum (or essential supremum in the continuous case) of the absolute values of the components of vectors, then called the supremum norm.”

**Sources:** none listed.

### Analytic functions equal their Taylor series

**Remember:** A real function is analytic at a point when near that point it equals the sum of a convergent power series centered there.

*Rules out counterexamples.* MSC 26E05 (Real-analytic functions). arXiv math.CA. Level 1: early undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A real function is analytic at a point if, near that point, it equals the sum of a convergent power series centered there.

**Problem.** A real analytic function agrees near each point of analyticity with its Taylor series there.

**How the definition helps.** A convergent power series can be differentiated term by term, and this gives aₙ = f⁽ⁿ⁾(a)/n!, so the series is the Taylor series (our own). Smoothness alone is not enough: exp(−1/x²), extended by 0 at 0, has all derivatives zero at 0 but is positive elsewhere (our own).

**Wikipedia:** [Analytic function](https://en.wikipedia.org/wiki/Analytic_function). It says: “a function that is locally represented by a convergent power series.”

**Paper or page:** [Calculus: Taylor](https://venhance.github.io/napkin/Napkin.pdf). It says: “Then aₙ = f⁽ⁿ⁾(0)/n!.”

**Sources:** none listed.

### Logarithmic averaging gives the arithmetic–geometric mean inequality

**Remember:** For positive inputs and positive weights summing to 1, the weighted geometric mean exponentiates the weighted log average.

*True by definition.* MSC 26E60 (Means), 26D15. arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For positive inputs and positive weights that sum to one, the weighted geometric mean is the exponential of the weighted average of the logarithms. It equals the product of the inputs raised to their weights (our own).

**Problem.** The weighted arithmetic mean is at least the weighted geometric mean for the same positive inputs and weights. Equality holds exactly when all inputs are equal.

**How the definition helps.** With yᵢ = log xᵢ, the claim says that exp of an average is at most the average of exp, which is Jensen’s inequality for the strictly convex exponential (our own). Strict convexity gives equality only when all yᵢ, hence all inputs, are equal (our own).

**Wikipedia:** [Geometric mean](https://en.wikipedia.org/wiki/Geometric_mean). It says: “The geometric mean can also be expressed as the exponential of the arithmetic mean of logarithms.”

**Sources:**

- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### With M₀ the geometric mean, power means form one monotone family

**Remember:** For positive x₁, …, xₙ, the power mean Mₚ is the p-th root of the mean p-th power for p ≠ 0, with M₀ the geometric mean.

*Makes the theorem clean to state or prove.* MSC 26E60 (Means), 26D15. arXiv math.CA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For positive x₁, …, xₙ and real p ≠ 0, the power mean Mₚ is the p-th root of the average of the p-th powers. Set M₀ to the geometric mean, the limit of Mₚ as p → 0, and M₊∞ and M₋∞ to the maximum and the minimum.

**Problem.** The power mean inequality says that the p-th power mean is at most the q-th power mean whenever p &lt; q. For p in {−1, 0, 1} it gives harmonic ≤ geometric ≤ arithmetic.

**How the definition helps.** With the missing exponents filled by limits, one monotone statement covers every exponent (our own). Jensen’s inequality gives Mₚ ≤ M<sub>q</sub> for nonzero p &lt; q, and the cases with 0 or ±∞ follow by taking limits (our own). L’Hôpital’s rule on log Mₚ at p = 0 gives the average logarithm (our own).

**Wikipedia:** [Generalized mean](https://en.wikipedia.org/wiki/Generalized_mean). It says: “For p = 0 we set it equal to the geometric mean (which is the limit of means with exponents approaching zero, as proved below)”

**Sources:** none listed.

### A fixed positive gap makes the order of Cauchy reals well-defined

**Remember:** One Cauchy real exceeds another when, from some term on, its rational terms lead by at least a fixed positive rational.

*Rules out counterexamples.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 12J15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Cauchy real is a class of rational Cauchy sequences, two sequences being equal when their difference tends to zero. One class is larger than another if, from some term on, its terms exceed the other’s by at least a fixed positive rational.

**Problem.** Strict comparison of Cauchy reals does not depend on which sequences represent them.

**How the definition helps.** A fixed gap ε survives a change of representatives: each new sequence eventually differs from the old one by less than ε/4, which leaves a gap of at least ε/2 (our own). Eventual strict inequality alone is not well defined, since 1, 1/2, 1/3, … exceeds 0, 0, 0, … but represents zero.

**nLab:** [Cauchy real number](https://ncatlab.org/nlab/show/Cauchy+real+number). It says: “with two sequences considered equivalent if their difference converges to zero.”

**Sources:** none listed.

### Allowing infinite values makes the monotone convergence theorem statable

**Remember:** The extended nonnegative reals \[0, +∞\] adjoin +∞ to the nonnegative reals so every increasing sequence has a limit, with 0 · ∞ = 0.

*Makes the theorem clean to state or prove.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 28A25. arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The extended nonnegative reals \[0, +∞\] add +∞ to the nonnegative reals, so that every increasing sequence has a limit, its supremum (our own). Measure theory sets 0 · ∞ = 0.

**Problem.** For an increasing sequence of measurable functions with values in \[0, +∞\], the integral of the limit equals the limit of the integrals.

**How the definition helps.** Both the limit of the functions and the limit of their integrals then exist, possibly +∞, so the equation makes sense for every such sequence (our own). The proof that the two sides agree approximates from below by nonnegative simple functions (our own).

**Wikipedia:** [Extended real number line](https://en.wikipedia.org/wiki/Extended_real_number_line). It says: “Without allowing functions to take on infinite values, such essential results as the monotone convergence theorem and the dominated convergence theorem would not make sense.”

**Sources:** none listed.

### Dedekind cuts are subsets of ℚ, so ℝ injects into P(ℕ)

**Remember:** A lower Dedekind cut is a nonempty proper subset of ℚ that is closed downward and has no largest element.

*True by definition. Confidence: medium.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 03E10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A real number is a lower Dedekind cut: a nonempty proper subset of ℚ that is closed downward and has no largest element. So each real is a subset of ℚ, and different reals are different subsets (our own).

**Problem.** There is an injection from ℝ into the power set of ℕ, the set of all subsets of ℕ.

**How the definition helps.** A fixed bijection between ℚ and ℕ sends each cut to a subset of ℕ, and distinct cuts to distinct subsets (our own). With Cauchy sequences a real is a class of sequences, so one must first pick a canonical subset (our own).

**nLab:** [Dedekind cut](https://ncatlab.org/nlab/show/Dedekind+cut). It says: “Any such set L of rational numbers is a lower cut.”

**Sources:** none listed.

### Quotienting by null sequences makes the Cauchy reals a field

**Remember:** The Cauchy reals are the ring of rational Cauchy sequences quotiented by the null sequences tending to zero.

*True by definition.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 12J15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Cauchy reals are the quotient of the ring of rational Cauchy sequences, with termwise operations, by the null sequences, those tending to zero. In the quotient, changing finitely many terms of a sequence does not change its class.

**Problem.** The Cauchy reals form a field under termwise operations on representatives.

**How the definition helps.** A nonzero class eventually stays a fixed distance from zero, so after changing finitely many terms its reciprocals form a Cauchy sequence (our own). Their product with the original sequence eventually equals one, which gives an inverse in the quotient (our own). The ring laws pass to the quotient because the null sequences form an ideal (our own).

**Paper or page:** [Quotient Ring of Cauchy Sequences is Division Ring/Corollary 1](https://proofwiki.org/wiki/Quotient_Ring_of_Cauchy_Sequences_is_Division_Ring/Corollary_1). It says: “Then the quotient ring 𝒞 / 𝒩 is a field.”

**Sources:** none listed.

### Rational Cauchy sequences supply limits of real Cauchy sequences

**Remember:** A Cauchy real is an equivalence class of rational Cauchy sequences, two being equal when their difference tends to zero.

*True by definition.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 12J15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Cauchy real is a class of rational Cauchy sequences, two being equal when their difference tends to zero. So each real comes with rational approximations, and a limit can be built from them.

**Problem.** Every Cauchy sequence of Cauchy reals converges to a Cauchy real.

**How the definition helps.** Choose a rational qₙ within 1/n of the nth real xₙ; the class of (qₙ) is the limit (our own). The triangle inequality shows both that (qₙ) is Cauchy and that (xₙ) converges to its class (our own).

**Paper or page:** [Quotient of Cauchy Sequences is Metric Completion](https://proofwiki.org/wiki/Quotient_of_Cauchy_Sequences_is_Metric_Completion). It says: “(𝒞 / 𝒩, d′) is the metric completion of (R, d)”

**Sources:** none listed.

### Taking ln a as the slope of aˣ at zero differentiates aˣ

**Remember:** For a &gt; 0, extend aˣ from ℚ to ℝ by continuity and define ln a as its slope at x = 0, the limit of (aʰ − 1)/h as h → 0.

*True by definition. Confidence: medium.* MSC 26A09 (Elementary functions), 26A24. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a &gt; 0, define aˣ for rational x by roots and powers and extend it to real x by continuity. Then define ln a as the slope of aˣ at x = 0, the limit of (aʰ − 1)/h as h → 0.

**Problem.** For a &gt; 0 and every real x, the derivative of aˣ is aˣ ln a.

**How the definition helps.** The exponent law gives (aˣ⁺ʰ − aˣ)/h = aˣ · (aʰ − 1)/h, and the second factor tends to ln a by definition (our own). The work moves to proving that this limit exists and agrees with the usual logarithm (our own).

**Paper or page:** [Derivative of General Exponential Function](https://proofwiki.org/wiki/Derivative_of_General_Exponential_Function), [Natural Logarithm as Derivative of Exponential at Zero](https://proofwiki.org/wiki/Natural_Logarithm_as_Derivative_of_Exponential_at_Zero). It says: “d(aˣ)/dx = aˣ ln a”

**Sources:** none listed.

### Cauchy continuity lets a function extend to missing endpoints

**Remember:** A function is Cauchy continuous when it sends every Cauchy sequence to a Cauchy sequence.

*True by definition. Confidence: medium.* MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable). arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A function is Cauchy continuous if it sends every Cauchy sequence, one whose terms eventually stay arbitrarily close together, to a Cauchy sequence.

**Problem.** A Cauchy continuous real function on an interval extends uniquely and continuously to its finite endpoints. In particular, every uniformly continuous real function on an interval has this extension.

**How the definition helps.** A sequence tending to a missing endpoint is Cauchy, so its image is Cauchy and converges in ℝ; that limit is the value at the endpoint (our own). Interleaving two such sequences gives a Cauchy sequence, so all of them give the same limit, and the extension is continuous (our own). A uniformly continuous function is Cauchy continuous, because one input bound works for all pairs (our own).

**Paper or page:** [Uniformly Continuous Function to Complete Metric Space has Unique Continuous Extension to Closure of Domain](https://proofwiki.org/wiki/Uniformly_Continuous_Function_to_Complete_Metric_Space_has_Unique_Continuous_Extension_to_Closure_of_Domain). It says: “Then there exists a unique continuous function g : A⁻ → Y”

**Sources:** none listed.

### Closed sublevel sets give minima

**Remember:** A real function is lower semicontinuous when every sublevel set {x : f(x) ≤ t} is closed.

*True by definition. Confidence: medium.* MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable). arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A real function is lower semicontinuous if each sublevel set {x : f(x) ≤ t}, the points where f is at most t, is closed.

**Problem.** A real-valued lower semicontinuous function on a nonempty compact interval attains its minimum.

**How the definition helps.** In a compact interval, nested nonempty closed sets have a common point (our own). Let m be the infimum: the sets {f ≤ m + 1/n} are nonempty, closed and nested, so a common point attains m (our own). If m were −∞, the sets {f ≤ −n} would share a point where f has no real value (our own).

**nLab:** [semicontinuous map](https://ncatlab.org/nlab/show/semicontinuous+map). It says: “for each y ∈ U, f(y) &gt; a.”

**Sources:** none listed.

### Moduli of continuity compose with their functions

**Remember:** A modulus of continuity for f is a nondecreasing ω on \[0, ∞) vanishing continuously at 0 with \|f(x) − f(y)\| ≤ ω(\|x − y\|).

*True by definition.* MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable). arXiv math.CA. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A modulus of continuity for f is a function ω with \|f(x) − f(y)\| ≤ ω(\|x − y\|) for all inputs x, y. Here ω is nondecreasing from \[0, ∞) to \[0, ∞), with ω(0) = 0 and ω(t) → 0 as t → 0.

**Problem.** If f has modulus ω and g has modulus η on the range of f, then g ∘ f has modulus η ∘ ω.

**How the definition helps.** The bound \|g(f(x)) − g(f(y))\| ≤ η(\|f(x) − f(y)\|) becomes ≤ η(ω(\|x − y\|)), since η is nondecreasing (our own). The composite η ∘ ω is again nondecreasing and tends to 0 at 0, so it is a modulus (our own).

**Wikipedia:** [Modulus of continuity](https://en.wikipedia.org/wiki/Modulus_of_continuity). It says: “then the composition map g ∘ f : X → Z has modulus of continuity ω₂ ∘ ω₁.”

**Sources:** none listed.

### Open rays make a strictly monotone inverse continuous

**Remember:** A map g into a real interval is continuous precisely when {g &gt; c} and {g &lt; c} are open in its domain for every cutoff c.

*True by definition. Confidence: medium.* MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let g be a map into a real interval. It is continuous exactly when, for every cutoff c, the sets {g &gt; c} and {g &lt; c} are open in its domain. A set is open in the domain if it is the domain cut by an open subset of the line.

**Problem.** A strictly monotone real function on an interval has a continuous inverse on its range, even if the function itself has jumps.

**How the definition helps.** For increasing f and a cutoff c in the interval, the inverse sends a value above c exactly when that value is above f(c) (our own). So the set is the range cut by an open ray, which is open in the range (our own). Sets below a cutoff work the same way, and a decreasing f swaps the two kinds (our own). Jumps of f leave gaps in the range, but these do not affect the argument (our own).

**Paper or page:** [Continuous Inverse Theorem](https://proofwiki.org/wiki/Continuous_Inverse_Theorem). It says: “Then g is strictly monotone and continuous on J.”

**Sources:** none listed.

### Oscillation shows that the points of continuity form a G-delta set

**Remember:** The oscillation of f at x is the limit as r → 0 of the supremum of \|f(u) − f(v)\| over u, v in (x − r, x + r).

*Makes the theorem clean to state or prove.* MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable), 26A21. arXiv math.CA, math.GN. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The oscillation of f at x is the limit, as r → 0, of the spread of f on (x − r, x + r). The spread of f on a set is the supremum of \|f(u) − f(v)\| over u, v in the set, and it may be +∞.

**Problem.** For any function f on the real line, the set of points where f is continuous is a countable intersection of open sets. So no function is continuous exactly at the rational numbers.

**How the definition helps.** A function is continuous at x exactly when its oscillation at x is zero. The set where the oscillation is less than 1/n is open, and the continuity points are the intersection of these sets over all n. The rationals are not such an intersection, by the Baire category theorem (our own).

**Wikipedia:** [Oscillation (mathematics)](https://en.wikipedia.org/wiki/Oscillation_%28mathematics%29). It says: “the continuous points are the intersection of the sets where the oscillation is less than ε (hence a Gδ set) – and gives a very quick proof of one direction of the Lebesgue integrability condition.”

**Sources:** none listed.

### Shrinking oscillation tests for a limit without guessing its value

**Remember:** The oscillation of f on a set is the supremum of \|f(x) − f(y)\| over x, y in the set, applied on punctured balls 0 &lt; \|x − a\| &lt; r.

*Makes the theorem clean to state or prove.* MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable). arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The oscillation of f on a set is the supremum of \|f(x) − f(y)\| over x, y in the set, the width of its range there. Near a point a, write Pᵣ for the set of domain points x with 0 &lt; \|x − a\| &lt; r.

**Problem.** Suppose other domain points approach a. Then f(x) has a finite limit as x → a with x ≠ a exactly when the oscillation of f on Pᵣ tends to zero as r → 0.

**How the definition helps.** Values within ε of a limit differ from each other by at most 2ε, so the oscillation tends to zero. Conversely, the closed intervals spanned by the values of f on Pᵣ are nested and shrink to width zero as r → 0 (our own). The nested interval theorem gives one number in all of them, and that number is the limit (our own).

**Wikipedia:** [Oscillation (mathematics)](https://en.wikipedia.org/wiki/Oscillation_%28mathematics%29). It says: “The oscillation of f on an interval I in its domain is the difference between the supremum and infimum of f:”

**Sources:** none listed.

### Distance cones extend Lipschitz functions

**Remember:** For L-Lipschitz f on A, the McShane extension F(x) is the infimum of f(a) + L\|x − a\| over all a in A.

*True by definition.* MSC 26A16 (Lipschitz (Hölder) classes). arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let f on a set A satisfy \|f(a) − f(b)\| ≤ L\|a − b\|. Its McShane extension is F(x) = inf over a in A of f(a) + L\|x − a\|, the lowest of the slope-L cones above the known values.

**Problem.** Let f be a real function on a nonempty subset A of the line with \|f(a) − f(b)\| ≤ L\|a − b\|. Its McShane extension agrees with f on A and satisfies the same bound on the whole line.

**How the definition helps.** Each cone x ↦ f(a) + L\|x − a\| changes by at most L times the change in x, and a finite infimum of such functions keeps this bound (our own). The infimum is finite because each cone lies above f(b) − L\|x − b\| for a fixed b in A (our own). At a point x of A the infimum is f(x), attained at a = x (our own).

**nLab:** [Lipschitz map](https://ncatlab.org/nlab/show/Lipschitz+map). It says: “d(f(a), f(b)) ≤ K d(a, b)”

**Sources:**

- [E. J. McShane, Extension of range of functions (1934)](https://doi.org/10.1090/S0002-9904-1934-05978-0)

### Defining Baire class one by limits makes derivatives Baire class one

**Remember:** A real function has Baire class one when it is the pointwise limit of a sequence of continuous functions.

*True by definition.* MSC 26A21 (Classification of real functions; Baire classification of sets and functions), 03E15, 26A24. arXiv math.CA, math.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A real function has Baire class one if it is the pointwise limit of a sequence of continuous functions.

**Problem.** Let f be differentiable at every point of the real line. Then its derivative f′ has Baire class one.

**How the definition helps.** The difference quotients n(f(x + 1/n) − f(x)) are continuous, because a differentiable f is continuous, and they tend to f′(x) at every x (our own).

**Wikipedia:** [Baire function](https://en.wikipedia.org/wiki/Baire_function). It says: “The derivative of any differentiable function is of class 1.”

**Sources:** none listed.

### A determinant states Cauchy's mean value theorem without division

**Remember:** The determinant of plane vectors (u, v) and (s, t) is ut − vs, which is zero exactly when they are parallel or one is zero.

*Makes the theorem clean to state or prove.* MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems). arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The determinant of plane vectors (u, v) and (s, t) is ut − vs. It is zero exactly when the vectors are parallel or one of them is zero, and it needs no division.

**Problem.** Let f and g be continuous on \[a, b\] and differentiable on (a, b), with a &lt; b. For some c in (a, b), the vectors (f′(c), g′(c)) and (f(b) − f(a), g(b) − g(a)) have determinant zero.

**How the definition helps.** Let D be the endpoint displacement and apply Rolle’s theorem to h(t) = det((f(t), g(t)), D) (our own). Then h(b) − h(a) = det(D, D) = 0, so h′(c) = 0 for some c in (a, b), and h′(c) is the stated determinant (our own).

**nLab:** [mean value theorem](https://ncatlab.org/nlab/show/mean+value+theorem). It says: “f′(c) (g(b) − g(a)) = g′(c) (f(b) − f(a))”

**Sources:** none listed.

### Factoring differences gives the derivative of an inverse

**Remember:** A function f has derivative m at a when f(x) − f(a) = (x − a)q(x) near a for a slope function q continuous at a with q(a) = m.

*True by definition. Confidence: medium.* MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems). arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A function f has derivative m at a if f(x) − f(a) = (x − a)q(x) near a, for a slope function q that is continuous at a with q(a) = m.

**Problem.** Let f have a continuous inverse on an open interval about f(a). If f′(a) ≠ 0, that inverse is differentiable at f(a) with derivative 1/f′(a).

**How the definition helps.** Put y = f(x); then x − a = (y − f(a)) / q(f⁻¹(y)), so the inverse has slope function 1/q(f⁻¹(y)) (our own). This is continuous at f(a), because f⁻¹ and q are continuous and q(a) ≠ 0, and its value there is 1/f′(a) (our own).

**Paper or page:** [Derivative of Inverse Function](https://proofwiki.org/wiki/Derivative_of_Inverse_Function). It says: “∀ y ∈ Jᵒ: Df⁻¹(y) = 1/Df(x)”

**Sources:** none listed.

### Strict differentiability makes a nonzero derivative force local injectivity

**Remember:** A function f has strict derivative a at x when (f(y) − f(z))/(y − z) tends to a as y and z both tend to x with y ≠ z.

*True by definition. Confidence: medium.* MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems). arXiv math.CA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A function f has strict derivative a at x if the chord slope (f(y) − f(z))/(y − z) tends to a as y and z both tend to x with y ≠ z. The ordinary derivative fixes one end of the chord at x.

**Problem.** Suppose a real function is defined on an open interval containing x and has a nonzero strict derivative there at x. It is one-to-one on some interval around x.

**How the definition helps.** For a ≠ 0, every chord slope near x lies within \|a\|/2 of a, so it is nonzero (our own). A nonzero chord slope means f(y) ≠ f(z), so f is one-to-one near x (our own).

**Wikipedia:** [Strict differentiability](https://en.wikipedia.org/wiki/Strict_differentiability). It says: “the definition is made more restrictive by allowing both points used in the difference quotient to "move".”

**Sources:** none listed.

### Taylor's small remainder gives the second derivative test

**Remember:** A second-order Peano remainder is an error term r(h) satisfying r(h)/h² → 0 as h → 0.

*True by definition.* MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A second-order Peano remainder is an error term r(h) that is small compared with h², which means r(h)/h² → 0 as h → 0.

**Problem.** At an interior point a where f′(a) = 0 and f″(a) exists, f″(a) &gt; 0 gives a strict local minimum. If f″(a) &lt; 0, it gives a strict local maximum.

**How the definition helps.** Taylor's theorem says that if f″(a) exists, then f(a + h) = f(a) + f′(a)h + ½f″(a)h² + r(h) with a second-order Peano remainder r. With f′(a) = 0, dividing by h² gives (f(a + h) − f(a))/h² → f″(a)/2 (our own). So for small h ≠ 0, f(a + h) − f(a) has the sign of f″(a), which gives the strict extremum (our own).

**Wikipedia:** [Taylor's theorem](https://en.wikipedia.org/wiki/Taylor%27s_theorem). It says: “This is called the Peano form of the remainder.”

**Sources:**

- [Angelo Genocchi and Giuseppe Peano, Calcolo differenziale e principii di calcolo integrale (1884), note 67, pp. XVII–XIX.](https://archive.org/details/calcolodifferenz00genouoft)

### Caputo derivatives vanish on constants

**Remember:** For 0 &lt; α &lt; 1 and I(g)(t) = ∫₀ᵗ (t − s)⁻ᵅ g(s) ds / Γ(1 − α) on t &gt; 0, the Caputo derivative of continuously differentiable f is I(f′).

*True by definition.* MSC 26A33 (Fractional derivatives and integrals). arXiv math.CA, math.AP. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Fix 0 &lt; α &lt; 1 and let I(g)(t) = ∫₀ᵗ (t − s)⁻ᵅ g(s) ds / Γ(1 − α) for t &gt; 0. For continuously differentiable f, the Caputo derivative I(f′) differentiates first, and the Riemann–Liouville derivative (I(f))′ integrates first.

**Problem.** The Caputo derivative of a constant is zero. The Riemann–Liouville derivative of a nonzero constant on positive time is not zero.

**How the definition helps.** A constant has derivative zero, so the Caputo rule integrates zero (our own). For a constant c, I(c)(t) = c t¹⁻ᵅ / Γ(2 − α), whose derivative c t⁻ᵅ / Γ(1 − α) is nonzero for c ≠ 0 (our own).

**Wikipedia:** [Caputo fractional derivative](https://en.wikipedia.org/wiki/Caputo_fractional_derivative). It says: “The Caputo fractional derivative of a constant c is given by”

**Sources:**

- [M. Caputo, Linear Models of Dissipation whose Q is almost Frequency Independent—II (1967)](https://doi.org/10.1111/j.1365-246x.1967.tb02303.x)

### The Henstock integral makes every derivative integrable

**Remember:** The Henstock integral is I when every ε &gt; 0 has a gauge δ(t) &gt; 0 keeping tagged Riemann sums within ε of I for pieces in (t − δ(t), t + δ(t)).

*Makes the theorem clean to state or prove.* MSC 26A39 (Denjoy and Perron integrals, other special integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A gauge δ gives each point of \[a, b\] a positive radius. A tagged partition is δ-fine if each piece lies in (t − δ(t), t + δ(t)) for its tag t, a point of that piece. The Henstock integral is I if for every ε &gt; 0 some gauge makes every δ-fine Riemann sum lie within ε of I.

**Problem.** If f is differentiable on \[a, b\], then f′ is Henstock integrable and its integral from a to b is f(b) − f(a). No further hypothesis on f′ is needed.

**How the definition helps.** Differentiability lets the gauge be chosen point by point, so that \|f(v) − f(u) − f′(t)(v − u)\| ≤ ε(v − u) for every piece \[u, v\] with tag t inside (t − δ(t), t + δ(t)) (our own). Summing these, the Riemann sum for f′ differs from the telescoping sum f(b) − f(a) by at most ε(b − a) (our own). Cousin’s lemma gives a δ-fine partition for every gauge (our own).

**nLab:** [Henstock integral](https://ncatlab.org/nlab/show/Henstock+integral). It says: “The Henstock integral satisfies a very nice form of the fundamental theorem of calculus”

**Sources:**

- [Ralph Henstock, Definitions of Riemann type of the variational integrals, Proc. London Math. Soc. (3) 11 (1961) 402–418](https://doi.org/10.1112/plms/s3-11.1.402)

### With the Henstock integral, improper integrals are ordinary integrals

**Remember:** The Henstock integral is I when every ε &gt; 0 has a gauge δ(t) &gt; 0 keeping tagged Riemann sums within ε of I for pieces in (t − δ(t), t + δ(t)).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 26A39 (Denjoy and Perron integrals, other special integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A gauge δ gives each point of \[a, b\] a positive radius. A tagged partition is δ-fine if each piece lies in (t − δ(t), t + δ(t)) for its tag t, a point of that piece. The Henstock integral is I if for every ε &gt; 0 some gauge makes every δ-fine Riemann sum lie within ε of I.

**Problem.** Suppose f on \[a, b\] is Henstock integrable on \[a, c\] for every a &lt; c &lt; b. Then f is Henstock integrable on \[a, b\] exactly when ∫ₐᶜ f has a finite limit as c increases to b, and the integral equals that limit.

**How the definition helps.** A gauge can be very small near b, so Henstock sums already control the bad endpoint without a separate limit. Thus the improper limit is a theorem, Hake’s theorem, rather than a definition, and its proof is the real work.

**nLab:** [Henstock integral](https://ncatlab.org/nlab/show/Henstock+integral). It says: “in the strong sense that if either side exists, then so does the other, and they are equal.”

**Sources:**

- [Heinrich Hake, Über de la Vallée Poussins Ober- und Unterfunktionen einfacher Integrale und die Integraldefinition von Perron, Mathematische Annalen 83 (1921) 119–142 (for the Perron integral, which is equivalent to the Henstock integral)](https://doi.org/10.1007/BF01464233)

### A step integrator makes the integral a weighted point value

**Remember:** The Riemann–Stieltjes integral ∫ f dg is the limit of partition sums f(t)(g(v) − g(u)) over pieces \[u, v\] as the longest piece shrinks.

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Riemann–Stieltjes sum weights the sample f(t) on each piece \[u, v\] of a partition by g(v) − g(u). The integral ∫ f dg is the limit of these sums as the longest piece shrinks.

**Problem.** Let g be zero before an interior point c and equal to J at and after c. If f is bounded and continuous at c, then ∫ f dg exists and equals Jf(c).

**How the definition helps.** For this step g, every weight g(v) − g(u) is zero except on the one piece with u &lt; c ≤ v, where it is J (our own). So each sum equals J f(t) for the tag t of that piece, and t tends to c as the pieces shrink (our own). Continuity of f at c gives the limit J f(c) (our own).

**Paper or page:** [Riemann-Stieltjes Integral with Step Integrator](https://proofwiki.org/wiki/Riemann-Stieltjes_Integral_with_Step_Integrator). It says: “∫ₐᵇ f dα = f(c)(α(b) − α(a))”

**Sources:** none listed.

### Continuous changes of values preserve Riemann integrability

**Remember:** A bounded f on \[a, b\] is Riemann integrable if every ε &gt; 0 has a partition whose Darboux gap, summing (sup f − inf f) times piece length, is below ε.

*True by definition. Confidence: medium.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A bounded f on \[a, b\] is Riemann integrable if for every ε &gt; 0 some partition has Darboux gap below ε. The gap is the sum over the pieces of the spread of f there, supremum minus infimum, times the piece length.

**Problem.** Let f be Riemann integrable and let φ be continuous on a closed bounded interval containing the values of f. Then φ composed with f is Riemann integrable.

**How the definition helps.** A gap below εη forces the pieces where f spreads by more than η to have total length below ε (our own). Choose η by uniform continuity of φ, so φ ∘ f spreads little on the other pieces, and boundedness of φ caps the bad pieces (our own).

**Paper or page:** [Condition for Darboux Integrability](https://proofwiki.org/wiki/Condition_for_Darboux_Integrability). It says: “there exists a finite subdivision S of \[a, b\] such that U(S) – L(S) &lt; ε”

**Sources:** none listed.

### Continuous Stieltjes weights integrate every monotone function

**Remember:** For bounded f and nondecreasing g, the Stieltjes gap sums (sup f − inf f)(g(v) − g(u)) over \[u, v\], and the mesh criterion sends it to zero as the longest piece shrinks.

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For bounded f and nondecreasing g on \[a, b\], the Stieltjes gap of a partition adds, over the pieces \[u, v\], the spread sup f − inf f times the weight g(v) − g(u). The mesh criterion asks this gap to tend to zero as the longest piece shrinks.

**Problem.** If f is monotone and g is continuous and nondecreasing on a closed interval, the mesh-limit Riemann–Stieltjes integral ∫ f dg exists.

**How the definition helps.** For monotone f, the spreads on consecutive pieces add up to \|f(b) − f(a)\|, so the gap is at most \|f(b) − f(a)\| times the largest increment of g (our own). Uniform continuity of g makes that increment tend to zero with the mesh (our own). A small gap traps every tagged sum, so the integral exists (our own).

**Wikipedia:** [Riemann–Stieltjes integral](https://en.wikipedia.org/wiki/Riemann%E2%80%93Stieltjes_integral). It says: “if f is of bounded variation and g is continuous”

**Paper or page:** [Monotone Real Function is Darboux Integrable](https://proofwiki.org/wiki/Monotone_Real_Function_is_Darboux_Integrable). It says: “Let f: \[a, b\] → ℝ be a monotone real function. Then f is Darboux integrable over \[a, b\].”

**Sources:** none listed.

### Darboux bounds and tagged Riemann sums give the same integral

**Remember:** A bounded f on \[a, b\] is Darboux integrable when every ε &gt; 0 has a partition whose Darboux sums, using sup f and inf f on each piece, differ by less than ε.

*Makes the theorem clean to state or prove.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a bounded f on \[a, b\] and a partition, the lower and upper Darboux sums use the infimum and supremum of f on each piece as heights. The function f is Darboux integrable if for every ε &gt; 0 some partition has upper sum minus lower sum below ε.

**Problem.** A bounded function on a closed interval is Darboux integrable exactly when its tagged Riemann sums converge as the longest piece shrinks. The two values agree.

**How the definition helps.** On each partition, the Darboux sums are the infimum and supremum of all tagged Riemann sums, so convergence of tagged sums forces their difference to shrink (our own). Conversely, add the cuts of a partition with a small difference to any fine partition (our own). Only the pieces that cross those cuts change, and their total length tends to zero (our own).

**Paper or page:** [Equivalence of Definitions of Riemann and Darboux Integrals](https://proofwiki.org/wiki/Equivalence_of_Definitions_of_Riemann_and_Darboux_Integrals). It says: “the Riemann integral of f over \[a, b\] exists and is equal to L”

**Sources:** none listed.

### Darboux brackets recover Lebesgue integrals

**Remember:** A bounded function on \[a, b\] is Darboux integrable when lower and upper step functions on partitions squeeze it with arbitrarily close integrals.

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type), 28A25. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A bounded function on \[a, b\] is Darboux integrable if lower and upper step functions on partitions squeeze it, with integrals that differ by arbitrarily little.

**Problem.** Every Darboux integrable function on a compact interval is Lebesgue integrable with the same integral.

**How the definition helps.** Refine so the lower step functions increase and the upper ones decrease, with integral gap tending to zero (our own). Their limits ℓ ≤ f ≤ u have equal integrals by bounded convergence, so ℓ = u almost everywhere (our own). Completeness of Lebesgue measure makes f measurable, with the common Darboux value as its integral (our own).

**Paper or page:** [Lebesgue Integral is Extension of Darboux Integral](https://proofwiki.org/wiki/Lebesgue_Integral_is_Extension_of_Darboux_Integral). It says: “Then it is also Lebesgue integrable, and furthermore:”

**Sources:** none listed.

### Darboux rectangles show an integrable graph has zero area

**Remember:** A bounded f on \[a, b\] is Darboux integrable when every ε &gt; 0 has a partition whose Darboux gap, summing piece length times (sup f − inf f), is below ε.

*True by definition. Confidence: medium.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Darboux gap of a partition of \[a, b\] is the sum over the pieces of the piece length times the spread of f there, supremum minus infimum. A bounded f is Darboux integrable if for every ε &gt; 0 some partition has gap below ε.

**Problem.** The graph of a Riemann integrable function on a closed interval has Jordan area zero. This means finite rectangle covers of the graph can have arbitrarily small total area.

**How the definition helps.** On each piece, the graph lies in a rectangle with the piece as base and the spread as height (our own). So the gap is the total area of finitely many rectangles that cover the graph, and it can be made arbitrarily small (our own). Riemann and Darboux integrability agree, so this applies to every Riemann integrable f (our own).

**Wikipedia:** [Darboux integral](https://en.wikipedia.org/wiki/Darboux_integral). It says: “the upper and lower sums add together the areas of rectangular slices”

**Sources:** none listed.

### Indicators turn boundary length into a test for integrability

**Remember:** E's indicator is 1 on E, 0 off E; boundary points have every neighborhood meet E and its complement; length zero means countable interval covers of arbitrarily small total length.

*Makes the theorem clean to state or prove.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The indicator of a set E is the function that is 1 on E and 0 elsewhere. The boundary of E is the set of points where every neighborhood meets both E and its complement. A set has length zero if countably many intervals of arbitrarily small total length cover it.

**Problem.** Let E be a bounded set of real numbers inside an open interval (a, b). The indicator of E is Riemann integrable on \[a, b\] exactly when the boundary of E has length zero.

**How the definition helps.** The indicator takes both values near each boundary point and is constant near every other point, so it is discontinuous exactly on the boundary of E (our own). Lebesgue’s criterion says a bounded function is Riemann integrable exactly when its discontinuities have length zero (our own).

**nLab:** [Jordan content](https://ncatlab.org/nlab/show/Jordan+content). It says: “A Jordan content is a kind of content which may be used to define the Riemann integral of indicator functions over a bounded set”

**Wikipedia:** [Peano–Jordan measure](https://en.wikipedia.org/wiki/Peano%E2%80%93Jordan_measure). It says: “From this it follows that a bounded set is Jordan measurable if and only if its topological boundary has Lebesgue measure zero.”

**Sources:** none listed.

### Nonnegative Stieltjes weights give an integral mean value theorem

**Remember:** The Riemann–Stieltjes integral ∫ f dg is the limit of partition sums f(t)(g(v) − g(u)) over pieces \[u, v\] as the longest piece shrinks.

*Rules out counterexamples. Confidence: medium.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Riemann–Stieltjes sum weights the sample f(t) on each piece \[u, v\] of a partition by g(v) − g(u). The integral ∫ f dg is the limit of these sums as the longest piece shrinks.

**Problem.** Suppose f is continuous and g is nondecreasing on \[a, b\]. Some c in \[a, b\] then satisfies ∫ f dg = f(c)(g(b) − g(a)).

**How the definition helps.** For nondecreasing g, the weights are nonnegative and add up to g(b) − g(a), so every sum lies between min f and max f times g(b) − g(a) (our own). So does the integral, which exists for continuous f (our own). If g(b) &gt; g(a), the intermediate value theorem gives c, and if g(b) = g(a), any c works (our own). Without monotone g this fails: f(t) = t and g(t) = t(1 − t) on \[0, 1\] give total weight 0 but integral −1/6 (our own).

**Paper or page:** [Riemann-Stieltjes Integral of Constant Integrand](https://proofwiki.org/wiki/Riemann-Stieltjes_Integral_of_Constant_Integrand). It says: “∫ₐᵇ f dα = c α(b) − c α(a)”

**Sources:** none listed.

### Refinement lets adjacent Stieltjes integrals join at a jump

**Remember:** The refinement Stieltjes integral is L if every ε &gt; 0 has a partition P whose refinements, keeping all cuts of P, always yield tagged sums Σ f(t)(g(v) − g(u)) within ε of L.

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A Stieltjes sum adds f(t)(g(v) − g(u)) over the pieces \[u, v\] with tags t. A refinement of a partition P keeps all cuts of P. The refinement integral is L if each tolerance has a partition P whose every refinement gives sums within it of L, for all tags.

**Problem.** Fix a &lt; c &lt; b. If the refinement Stieltjes integrals on \[a, c\] and \[c, b\] exist, their sum is the refinement integral on \[a, b\].

**How the definition helps.** Join the partitions that control \[a, c\] and \[c, b\]. Every refinement keeps the cut c, so each sum splits there and the two errors add (our own). In the mesh version a piece may straddle c: take g zero up to 0 and one after, and f one before 0 and zero from 0 on (our own). Fine partitions of \[−1, 1\] then give sums 0 or 1, though both halves have integral 0 (our own).

**Paper or page:** [Sum of Riemann-Stieltjes Integrals on Adjacent Intervals/Part to Whole](https://proofwiki.org/wiki/Sum_of_Riemann-Stieltjes_Integrals_on_Adjacent_Intervals/Part_to_Whole). It says: “Then, f is Riemann-Stieltjes integrable with respect to α on \[a, b\], and:”

**Sources:** none listed.

### Refining partitions let some Stieltjes integrals with shared jumps exist

**Remember:** The refinement Stieltjes integral is I when every ε &gt; 0 has a partition P whose refinements, keeping P's cuts, put all sums Σ f(t)(g(v) − g(u)) with t ∈ \[u, v\] within ε of I.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A tagged Stieltjes sum adds f(t)(g(v) − g(u)) over pieces \[u, v\] with tags t in \[u, v\]. A refinement of a partition P is a partition that keeps all cuts of P. The refinement integral equals I if for every ε &gt; 0 some P makes all tagged sums on all refinements of P lie within ε of I.

**Problem.** For nondecreasing g, the refinement integral ∫ f dg can exist when f and g jump at the same point but are continuous there from opposite sides. For such g, the limit of the sums as the longest piece shrinks never exists when f and g share an interior discontinuity.

**How the definition helps.** Putting the shared jump point into P keeps it as a cut, so no piece straddles it (our own). For example, let g jump from 0 to 1 just after 0 and let f drop from 1 to 0 at 0 (our own). With 0 as a cut, every product is zero (our own). Without a fixed cut, fine pieces straddle a shared interior discontinuity, and two tag choices keep the sums apart (our own).

**Wikipedia:** [Riemann–Stieltjes integral](https://en.wikipedia.org/wiki/Riemann%E2%80%93Stieltjes_integral). It says: “A consequence is that with this definition, the integral ∫ f(x) dg(x) can still be defined in cases where f and g have a point of discontinuity in common.”

**Sources:** none listed.

### Small Stieltjes increments isolate finitely many discontinuities

**Remember:** For bounded f and nondecreasing g, the Stieltjes gap sums (sup f − inf f)(g(v) − g(u)) over \[u, v\], and the mesh criterion sends it to zero as the longest piece shrinks.

*Rules out counterexamples. Confidence: medium.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For bounded f and nondecreasing g on \[a, b\], the Stieltjes gap of a partition adds, over the pieces \[u, v\], the spread sup f − inf f times the weight g(v) − g(u). The mesh criterion asks this gap to tend to zero as the longest piece shrinks.

**Problem.** Let f be bounded on \[a, b\] and continuous except at finitely many points. If g is nondecreasing and continuous at each of those points, then the mesh-limit Riemann–Stieltjes integral ∫ f dg exists.

**How the definition helps.** Continuity of g at the bad points gives them small neighborhoods of tiny total weight, where boundedness of f caps the gap (our own). Outside slightly smaller neighborhoods f is uniformly continuous, so its spreads are small on fine pieces (our own). If f and g both jump from 0 to 1 at the same interior point, different tags give sums 0 or 1 (our own).

**Wikipedia:** [Riemann–Stieltjes integral](https://en.wikipedia.org/wiki/Riemann%E2%80%93Stieltjes_integral). It says: “if f and g share any points of discontinuity”

**Sources:** none listed.

### Smooth Stieltjes increments become ordinary derivative weights

**Remember:** The Riemann–Stieltjes integral ∫ f dg is the limit of partition sums Σ f(t)(g(v) − g(u)) over pieces \[u, v\] as the longest piece shrinks.

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Riemann–Stieltjes sum weights the sample f(t) on each piece \[u, v\] of a partition by g(v) − g(u). The integral ∫ f dg is the limit of these sums as the longest piece shrinks.

**Problem.** Suppose f is bounded, ∫ f dg exists on \[a, b\], and g has a continuous derivative there. Then fg′ is Riemann integrable and its ordinary integral equals ∫ f dg.

**How the definition helps.** The mean value theorem writes each weight g(v) − g(u) as g′(s)(v − u) for some s in the piece (our own). By uniform continuity of g′, g′(s) is close to g′(t) at the tag t (our own). So the Stieltjes sum and the Riemann sum of fg′ differ by at most (b − a) sup\|f\| times a small bound (our own). Hence the Riemann sums of fg′ converge to ∫ f dg (our own).

**Paper or page:** [Reduction of Riemann-Stieltjes Integral to Identity Integrator](https://proofwiki.org/wiki/Reduction_of_Riemann-Stieltjes_Integral_to_Identity_Integrator). It says: “Let g : \[a, b\] → ℝ be defined as: g(x) = f(x) α′(x)”

**Sources:** none listed.

### Splitting at each tag makes Stieltjes integration by parts telescope

**Remember:** The Riemann–Stieltjes integral ∫ f dg is the limit of partition sums Σ f(t)(g(v) − g(u)) using f at tags t and g at cuts u, v as the longest piece shrinks.

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Riemann–Stieltjes sum weights the sample f(t) on each piece \[u, v\] by g(v) − g(u), and ∫ f dg is the limit of these sums as the longest piece shrinks. Only values of f at tags and of g at cuts enter the sum.

**Problem.** If ∫ f dg exists for bounded f and g on \[a, b\], then ∫ g df exists too. Their sum equals f(b)g(b) − f(a)g(a).

**How the definition helps.** Summation by parts turns a sum for ∫ g df into f(b)g(b) − f(a)g(a) minus a sum for ∫ f dg, whose cuts are the old tags and whose tags are the old cuts (our own). The new pieces are at most twice as long as the old ones, so the second sum tends to ∫ f dg (our own).

**Paper or page:** [Integration by Parts/Riemann-Stieltjes Integral](https://proofwiki.org/wiki/Integration_by_Parts/Riemann-Stieltjes_Integral). It says: “∫ₐᵇ f dα + ∫ₐᵇ α df = f(b) α(b) − f(a) α(a)”

**Sources:** none listed.

### Stieltjes increments follow an increasing change of variable

**Remember:** The Riemann–Stieltjes integral ∫ f dg is the limit of partition sums Σ f(t)(g(v) − g(u)) using f at tags t and g at cuts u, v as the longest piece shrinks.

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Riemann–Stieltjes sum weights the sample f(t) on each piece \[u, v\] by g(v) − g(u), and ∫ f dg is the limit of these sums as the longest piece shrinks. Only values of f at tags and of g at cuts enter the sum.

**Problem.** Let φ be continuous and strictly increasing on \[a, b\], and suppose ∫ f dg exists from φ(a) to φ(b). The integral of f composed with φ against g composed with φ exists on \[a, b\] and equals it.

**How the definition helps.** Mapping the cuts and tags of a partition of \[a, b\] by φ gives a partition of \[φ(a), φ(b)\] with the same Stieltjes sum (our own). Uniform continuity of φ makes the longest image piece shrink with the longest original piece (our own).

**Paper or page:** [Integration by Substitution/Riemann-Stieltjes Integral/Increasing](https://proofwiki.org/wiki/Integration_by_Substitution/Riemann-Stieltjes_Integral/Increasing). It says: “h is Riemann-Stieltjes integrable with respect to β on \[a, b\]”

**Sources:** none listed.

### Strictly increasing integrators make zero area detect the zero function

**Remember:** The Riemann–Stieltjes integral ∫ f dg is the limit of sums Σ f(t)(g(v) − g(u)) over pieces \[u, v\] as the longest piece shrinks, with g(v) − g(u) &gt; 0 for strictly increasing g.

*Rules out counterexamples. Confidence: medium.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Riemann–Stieltjes sum weights the sample f(t) on each piece \[u, v\] by g(v) − g(u), and ∫ f dg is the limit of these sums as the longest piece shrinks. A strictly increasing g gives every piece of positive length a positive weight.

**Problem.** Let a &lt; b, let f be continuous and nonnegative on \[a, b\], and let g be strictly increasing. If ∫ f dg = 0, then f is zero everywhere.

**How the definition helps.** If f(x₀) &gt; 0, continuity keeps f above f(x₀)/2 on an interval of positive length, which has positive weight, so the integral is positive (our own). Nonnegativity of f prevents cancellation elsewhere (our own). With a flat part, g(t) = max(0, t − ½) and f(t) = max(0, ½ − t) on \[0, 1\] give integral zero although f(0) &gt; 0 (our own).

**Paper or page:** [Riemann-Stieltjes Integral of Constant Integrand](https://proofwiki.org/wiki/Riemann-Stieltjes_Integral_of_Constant_Integrand). It says: “∫ₐᵇ f dα = c α(b) − c α(a)”

**Sources:** none listed.

### Tagged Stieltjes sums are linear in the integrator

**Remember:** The Riemann–Stieltjes integral ∫ f dg exists when all partition sums Σ f(t)(g(v) − g(u)) over pieces \[u, v\] approach one value as the longest piece shrinks.

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** On each piece \[u, v\], a Riemann–Stieltjes sum multiplies a sampled value of f by g(v) − g(u). The integral ∫ f dg exists if all such sums approach one value as the longest piece shrinks.

**Problem.** Whenever both original integrals exist, taking a linear combination of two integrators gives the same linear combination of their integrals. The same rule holds for two integrands with a fixed integrator.

**How the definition helps.** The increment of c₁g₁ + c₂g₂ is c₁ times the increment of g₁ plus c₂ times the increment of g₂, so each tagged sum splits the same way (our own). Linearity of limits then gives the law, and the same argument works for two integrands (our own).

**Paper or page:** [Linear Combination of Riemann-Stieltjes Integrals/Integrator](https://proofwiki.org/wiki/Linear_Combination_of_Riemann-Stieltjes_Integrals/Integrator). It says: “∫ₐᵇ f dγ = c₁ A + c₂ B”

**Sources:** none listed.

### The Darboux criterion makes the positive part of integrable f integrable

**Remember:** A bounded f on \[a, b\] is integrable when every ε &gt; 0 has a finite partition whose Darboux gap, summing (sup f − inf f) times piece length, is below ε.

*True by definition. Confidence: medium.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A bounded f on \[a, b\] is integrable if for every ε &gt; 0 some finite partition has Darboux gap below ε. The gap is the sum over the pieces of the spread of f there, supremum minus infimum, times the piece length.

**Problem.** If f is Riemann integrable on \[a, b\], then so is f⁺ = max(f, 0).

**How the definition helps.** The map t ↦ max(t, 0) never moves two values further apart, so the spread of f⁺ on each piece is at most that of f (our own). Hence every partition with small gap for f has small gap for f⁺, and Darboux and Riemann integrability agree (our own).

**Paper or page:** [Positive Part of Darboux Integrable Function is Integrable](https://proofwiki.org/wiki/Positive_Part_of_Darboux_Integrable_Function_is_Integrable). It says: “Then f⁺ is Darboux integrable over \[a, b\].”

**Sources:** none listed.

### The identity integrator recovers the ordinary Riemann integral

**Remember:** The Riemann–Stieltjes integral ∫ f dg is the limit of partition sums f(t)(g(v) − g(u)) over pieces \[u, v\] as the longest piece shrinks.

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Riemann–Stieltjes sum weights the sample f(t) on each piece \[u, v\] of a partition by g(v) − g(u). The integral ∫ f dg is the limit of these sums as the longest piece shrinks.

**Problem.** On a closed interval, f is Riemann–Stieltjes integrable with respect to g(x) = x exactly when it is Riemann integrable. The integrals agree.

**How the definition helps.** For g(x) = x, each weight g(v) − g(u) is the piece length v − u (our own). So each Stieltjes sum is the ordinary tagged Riemann sum, and the two limits are the same limit (our own).

**Paper or page:** [Riemann-Stieltjes Integral by Norm of Subdivision/Riemann Integral](https://proofwiki.org/wiki/Riemann-Stieltjes_Integral_by_Norm_of_Subdivision/Riemann_Integral). It says: “∫ₐᵇ f dι = ∫ₐᵇ f(x) dx”

**Sources:**

- [T. J. Stieltjes, Recherches sur les fractions continues (1894), pp. J1–J122](https://doi.org/10.5802/afst.108)

### The regulated integral, extended from step functions, passes to uniform limits

**Remember:** A regulated function on \[a, b\] is a uniform limit of step functions, and its regulated integral is the limit of their step integrals.

*True by definition.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type), 40A30. arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A regulated function on \[a, b\] is a uniform limit of step functions, and its integral is the limit of the step integrals. So the regulated integral is the continuous extension of the step integral to the uniform closure of the step functions.

**Problem.** The integral of a regulated function exists and does not depend on the approximating sequence. The integral of a uniform limit of regulated functions is the limit of their integrals.

**How the definition helps.** The step integral is linear with \|∫ s\| ≤ (b − a) sup\|s\|, so it is continuous for uniform convergence. The continuous linear extension theorem then extends it uniquely to all uniform limits of step functions, which gives existence and independence of the sequence. Uniform limits of regulated functions are regulated, and continuity of the extension passes the integral to the limit.

**Wikipedia:** [Regulated integral](https://en.wikipedia.org/wiki/Regulated_integral). It says: “One must check that this limit exists and is independent of the chosen sequence, but this is an immediate consequence of the continuous linear extension theorem of elementary functional analysis”

**Sources:**

- [S. K. Berberian, Regulated functions: Bourbaki's alternative to the Riemann integral, The American Mathematical Monthly 86 (1979)](https://doi.org/10.1080/00029890.1979.11994771)

### The Stieltjes integral gives one expectation formula for every distribution

**Remember:** The Stieltjes integral ∫ f dg is the limit of Σ f(t)(g(v) − g(u)) over pieces \[u, v\] with tags t ∈ \[u, v\] as the largest piece shrinks, taking ±∞ limits separately on ℝ.

*Makes the theorem clean to state or prove.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type), 60E05, 46E15. arXiv math.CA, math.PR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Stieltjes integral ∫ f dg weights each value of f by the growth of g, not by interval length. It is the limit of the sums of f(t)(g(v)−g(u)) over the pieces \[u,v\] of a partition, with any tag t in each piece, as the largest piece shrinks to zero. On ℝ, take the limits at −∞ and +∞ separately.

**Problem.** Let X have distribution function g, and let f be Borel measurable with E\[\|f(X)\|\] finite. If the improper Riemann–Stieltjes integral ∫ f dg exists, it equals E\[f(X)\], whatever kind of distribution X has.

**How the definition helps.** Each weight g(v)−g(u) is exactly the probability that u &lt; X ≤ v, for every distribution (our own). So the expectation over a finite interval lies between the lower and upper Stieltjes sums, which meet when the integral exists (our own). Finite E\[\|f(X)\|\] lets the finite-interval expectations converge to E\[f(X)\] (our own).

**Wikipedia:** [Riemann–Stieltjes integral](https://en.wikipedia.org/wiki/Riemann%E2%80%93Stieltjes_integral). It says: “holds if g is any cumulative probability distribution function on the real line, no matter how ill-behaved.”

**Sources:**

- [T. J. Stieltjes, Recherches sur les fractions continues, Ann. Fac. Sci. Toulouse 8 (1894), J1–J122](http://www.numdam.org/item?id=AFST_1894_1_8_4_J1_0)

### The supremum norm gives a sharp bound on the integral

**Remember:** The supremum norm ‖f‖ on \[a, b\] is the least upper bound of \|f\|, bounding f between −‖f‖ and ‖f‖.

*True by definition. Confidence: medium.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The supremum norm ‖f‖ is the least upper bound of \|f\| on \[a, b\], so f lies between the constant functions −‖f‖ and ‖f‖.

**Problem.** For Riemann integrable f on \[a, b\], the absolute value of its integral is at most (b − a)‖f‖. So integration is continuous for the supremum norm, and the constant function one attains equality.

**How the definition helps.** Integration preserves order, so the bounds −‖f‖ ≤ f ≤ ‖f‖ give \|∫f\| ≤ (b − a)‖f‖ (our own). For a linear map, such a bound is continuity (our own). The constant function one gives equality, so no smaller constant works (our own).

**Paper or page:** [Riemann Integral Operator is Continuous Linear Transformation](https://proofwiki.org/wiki/Riemann_Integral_Operator_is_Continuous_Linear_Transformation). It says: “Then T is a continuous mapping.”

**Sources:** none listed.

### Total variation bounds the cost of resampling a Stieltjes sum

**Remember:** Total variation of g on \[a, b\] is sup Σ \|g(v) − g(u)\| over partition pieces \[u, v\], finite for bounded variation, where g(v) − g(u) weights f in a Stieltjes sum.

*True by definition. Confidence: medium.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type), 26A45. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The total variation of g on \[a, b\] is the least upper bound of the sums of \|g(v) − g(u)\| over the pieces \[u, v\] of a partition. Bounded variation means that it is finite. A Stieltjes sum weights a sample of f on each piece by the increment g(v) − g(u).

**Problem.** Every continuous f on \[a, b\] has a Riemann–Stieltjes integral against any g of bounded variation there. Its absolute value is at most the maximum of \|f\| times the total variation of g.

**How the definition helps.** The absolute weights of a Stieltjes sum total at most the variation V, so changing each sampled value by at most ε changes the sum by at most εV (our own). Refining moves samples only within original pieces, so by uniform continuity of f, two fine partitions have sums near their common refinement’s (our own). Completeness gives the limit, and the bound by max\|f\| times V gives its size (our own).

**Wikipedia:** [Riemann–Stieltjes integral](https://en.wikipedia.org/wiki/Riemann%E2%80%93Stieltjes_integral). It says: “if f is continuous and g is of bounded variation”

**Sources:** none listed.

### Arc length as a polygon supremum ignores every reparametrization

**Remember:** The arc length of a continuous path γ on \[a, b\] is the supremum of polygon lengths through ordered points γ(t₀), …, γ(tₖ) over partitions a = t₀ &lt; … &lt; tₖ = b.

*True by definition. Confidence: medium.* MSC 26A45 (Functions of bounded variation, generalizations), 53A04. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The length of a continuous path γ on \[a, b\] is the supremum of the lengths of the polygons through γ(t₀), …, γ(tₖ), over partitions a = t₀ &lt; … &lt; tₖ = b. Each polygon uses only points of the path, in the order the path visits them.

**Problem.** Let φ map \[c, d\] onto \[a, b\], and let φ be continuous and strictly increasing. Then the paths γ and γ ∘ φ have the same length.

**How the definition helps.** The increasing bijection φ and its inverse carry partitions to partitions in both directions, and corresponding partitions give the same polygon (our own). So both paths have the same polygon lengths and the same supremum (our own).

**Wikipedia:** [Arc length](https://en.wikipedia.org/wiki/Arc_length). It says: “The arc length of the curve is the same regardless of the parameterization used to define the curve.”

**Sources:** none listed.

### Bounded variation extends Dirichlet's Fourier test to more functions

**Remember:** A function f on \[a, b\] has bounded variation when the supremum of Σ \|f(xᵢ) − f(xᵢ₋₁)\| over all partitions of \[a, b\] is finite.

*Makes the theorem clean to state or prove.* MSC 26A45 (Functions of bounded variation, generalizations), 42A20. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function f on \[a,b\] has bounded variation when its total up-and-down movement is finite. That movement is the supremum of Σ\|f(xᵢ) − f(xᵢ₋₁)\| over partitions of \[a,b\].

**Problem.** Let f be 2π-periodic and of bounded variation on a period. Then the Fourier series of f converges at every x to (f(x+) + f(x−))/2, the average of its one-sided limits.

**How the definition helps.** Jordan's theorem says that the functions of bounded variation are exactly the differences of two non-decreasing functions. Dirichlet proved this convergence for monotone functions, and Fourier partial sums depend linearly on the function, so it passes to these differences (our own).

**Wikipedia:** [Dirichlet–Jordan test](https://en.wikipedia.org/wiki/Dirichlet%E2%80%93Jordan_test), [Bounded variation](https://en.wikipedia.org/wiki/Bounded_variation). It says: “It was extended in the late 19th century by Camille Jordan to functions of bounded variation in each period (any function of bounded variation is the difference of two monotonically increasing functions).”

**Sources:**

- [P. G. L. Dirichlet, Sur la convergence des séries trigonométriques qui servent à représenter une fonction arbitraire entre des limites données, J. reine angew. Math. 4 (1829), 157–169, doi:10.1515/crll.1829.4.157](https://doi.org/10.1515/crll.1829.4.157)

### Lower bounds control reciprocal variation

**Remember:** A function f is bounded away from zero when some fixed constant M &gt; 0 satisfies \|f(x)\| ≥ M for every x.

*Rules out counterexamples.* MSC 26A45 (Functions of bounded variation, generalizations). arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A function f is bounded away from zero when one constant M &gt; 0 satisfies \|f(x)\| ≥ M for every x. This is stronger than never being zero.

**Problem.** Let f have bounded variation on a closed interval and be bounded away from zero, with \|f\| ≥ M &gt; 0. Then the variation of 1/f is at most the variation of f divided by M².

**How the definition helps.** Each increment of 1/f has size \|f(y)−f(x)\|/\|f(x)f(y)\|, which is at most \|f(y)−f(x)\|/M² because \|f(x)f(y)\| ≥ M² (our own). Summing over the pieces of a partition gives the bound (our own). On \[0,1\], f(0)=1 and f(x)=x for x&gt;0 has bounded variation and never vanishes, but 1/f is unbounded (our own).

**Paper or page:** [Reciprocal of Function of Bounded Variation Bounded away from Zero is of Bounded Variation](https://proofwiki.org/wiki/Reciprocal_of_Function_of_Bounded_Variation_Bounded_away_from_Zero_is_of_Bounded_Variation). It says: “That is, there exists M ∈ ℝ such that: \|f(x)\| ≥ M &gt; 0”

**Sources:** none listed.

### The monotone-difference description of bounded variation gives countably many discontinuities

**Remember:** On a compact interval, a function of bounded variation is a difference of two bounded monotone functions, meaning Σ \|f(xᵢ) − f(xᵢ₋₁)\| has one finite bound over all partitions.

*True by definition.* MSC 26A45 (Functions of bounded variation, generalizations), 26A48. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** On a compact interval, a function of bounded variation is a difference of two bounded monotone functions. This is equivalent to the usual finite bound on Σ\|f(xᵢ) − f(xᵢ₋₁)\| over all partitions.

**Problem.** A function of bounded variation on a compact interval has at most countably many discontinuities.

**How the definition helps.** Each monotone part has at most countably many jumps, and f is continuous wherever both parts are, so f has at most countably many discontinuities (our own). The work lies in Jordan's decomposition, which builds the monotone parts from the variation of f on \[a, x\] (our own).

**Wikipedia:** [Bounded variation](https://en.wikipedia.org/wiki/Bounded_variation). It says: “In particular, a BV function may have discontinuities, but at most countably many.”

**Sources:** none listed.

### Absolute continuity leaves out the Cantor function

**Remember:** A function f on \[a, b\] is absolutely continuous when every ε &gt; 0 has δ &gt; 0 keeping Σ \|f(yᵢ) − f(xᵢ)\| &lt; ε for any finite disjoint subintervals (xᵢ, yᵢ) with Σ (yᵢ − xᵢ) &lt; δ.

*Makes the theorem clean to state or prove.* MSC 26A46 (Absolutely continuous real functions in one variable), 26A42. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function f on \[a,b\] is absolutely continuous if intervals of small total length always give small total change in f. Precisely, for every ε &gt; 0 there is δ &gt; 0 such that Σ\|f(yᵢ) − f(xᵢ)\| &lt; ε for every finite family of disjoint subintervals (xᵢ, yᵢ) with Σ(yᵢ − xᵢ) &lt; δ.

**Problem.** If f is absolutely continuous on \[a,b\], then f′ exists almost everywhere. For every x in \[a,b\], f(x) = f(a) + ∫ₐˣ f′(t) dt.

**How the definition helps.** An absolutely continuous f has bounded variation, so Lebesgue’s theorem on monotone functions gives f′ almost everywhere, and f′ is integrable (our own). The difference f(x) − ∫ₐˣ f′ is absolutely continuous with derivative zero almost everywhere, and absolute continuity forces such a function to be constant (our own). The Cantor function shows the need: it rises by one across intervals of total length tending to zero, though its derivative is zero almost everywhere (our own).

**Wikipedia:** [Absolute continuity](https://en.wikipedia.org/wiki/Absolute_continuity), [Cantor function](https://en.wikipedia.org/wiki/Cantor_function). It says: “The notion of absolute continuity allows one to generalize the fundamental theorem of calculus, originally in the framework of Riemann integration, to Lebesgue integration.”

**Sources:** none listed.

### Lipschitz implies absolute continuity

**Remember:** Lipschitz means \|f(x) − f(y)\| ≤ K\|x − y\| for some K; absolute continuity gives each ε &gt; 0 a δ &gt; 0 forcing total change under ε on finite disjoint intervals of total length under δ.

*True by definition.* MSC 26A46 (Absolutely continuous real functions in one variable), 26A16. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function f is absolutely continuous on an interval if for every ε &gt; 0 there is a δ &gt; 0 with the following property. Finitely many disjoint subintervals of total length below δ always have total change of f below ε. A Lipschitz function is one with \|f(x) − f(y)\| ≤ K\|x − y\| for some constant K.

**Problem.** Every Lipschitz real function on a closed bounded interval is absolutely continuous.

**How the definition helps.** The Lipschitz bound limits the change on each subinterval to K times its length. Summing bounds the total change by K times the total length, so δ = ε/K works (our own).

**Paper or page:** [Lipschitz Continuous Real Function is Absolutely Continuous](https://proofwiki.org/wiki/Lipschitz_Continuous_Real_Function_is_Absolutely_Continuous). It says: “Let f be Lipschitz continuous on I. Then f is absolutely continuous on I.”

**Sources:** none listed.

### Coefficient ratios control quotient monotonicity

**Remember:** For power series f = Σ aₙxⁿ and g = Σ bₙxⁿ with common radius r &gt; 0 and every bₙ &gt; 0, the coefficient ratios of f over g are the numbers aₙ/bₙ.

*Rules out counterexamples.* MSC 26A48 (Monotonic functions, generalizations), 30B10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let f = Σaₙxⁿ and g = Σbₙxⁿ be power series with the same radius of convergence r &gt; 0, and with every bₙ &gt; 0. The coefficient ratios of f over g are the numbers aₙ/bₙ.

**Problem.** If the coefficient ratios aₙ/bₙ never decrease, then f(x)/g(x) never decreases on (0,r).

**How the definition helps.** For 0 &lt; x &lt; r, f(x)/g(x) is the average of the ratios aₙ/bₙ with weights bₙxⁿ/g(x), and larger x shifts weight toward larger n (our own). Shifting weight toward higher indices cannot lower the average of a nondecreasing sequence (our own). Precisely, the derivative of f/g is the sum over i &lt; j of (j−i)(aⱼ/bⱼ−aᵢ/bᵢ)bᵢbⱼxⁱ⁺ʲ⁻¹/g(x)², which is nonnegative (our own). For f = 1/(1−x) and g = 1/(1−x)², the ratios 1/(n+1) decrease, and so does f/g = 1−x (our own).

**Paper or page:** [On Kaluza's sign criterion for reciprocal power series](https://arxiv.org/abs/1010.5337v3). It says: “Then the function x ↦ f(x)/g(x) is increasing (decreasing) on (0,r) if the sequence {aₙ/bₙ} is increasing (decreasing).”

**Sources:** none listed.

### Disjoint jump intervals make monotone discontinuities countable

**Remember:** At an interior domain point of a monotone real function, the jump interval is the open interval between the left and right limits there.

*True by definition.* MSC 26A48 (Monotonic functions, generalizations), 26A15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** At an interior point of the domain of a monotone real function, the jump interval is the open interval between the left limit and the right limit there.

**Problem.** A monotone real function on an interval has at most countably many interior discontinuities. Each occurs where the jump interval is nonempty.

**How the definition helps.** A monotone function is discontinuous at an interior point exactly when its jump interval there is nonempty. Monotonicity makes the jump intervals at different points disjoint. Disjoint nonempty open intervals each contain a different rational number, so there are at most countably many of them (our own).

**Wikipedia:** [Discontinuities of monotone functions](https://en.wikipedia.org/wiki/Discontinuities_of_monotone_functions). It says: “all discontinuities of such a (monotone) function are necessarily jump discontinuities and there are at most countably many of them.”

**Sources:** none listed.

### Continuity upgrades midpoint convexity

**Remember:** A real function f on an interval is midpoint-convex when f((x + y)/2) ≤ (f(x) + f(y))/2 for all x, y in the interval.

*Rules out counterexamples.* MSC 26A51 (Convexity of real functions in one variable, generalizations). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A real function f on an interval is midpoint-convex if f((x+y)/2) ≤ (f(x)+f(y))/2 for all x, y in the interval.

**Problem.** A continuous midpoint-convex function on a real interval is convex.

**How the definition helps.** Repeated halving gives the chord inequality f((1−t)x + ty) ≤ (1−t)f(x) + tf(y) for every dyadic t in \[0,1\], and these t are dense (our own). Continuity carries the inequality from the dyadic weights to every weight, which is convexity (our own). Without continuity, a rational-linear map ℝ → ℝ that is not x ↦ cx has midpoint equality but is discontinuous (our own). It is not convex, because every finite convex function on ℝ is continuous (our own).

**Wikipedia:** [Cauchy's functional equation](https://en.wikipedia.org/wiki/Cauchy%27s_functional_equation). It says: “Such functions are sometimes called Hamel functions.”

**Paper or page:** [Continuous Midpoint-Convex Function is Convex](https://proofwiki.org/wiki/Continuous_Midpoint-Convex_Function_is_Convex). It says: “Let f be midpoint-convex and continuous on I. Then f is convex.”

**Sources:** none listed.

### Increasing ratios allow one turn

**Remember:** A positive sequence aₙ is log-convex when the ratios aₙ₊₁/aₙ never decrease, equivalently aₙ² ≤ aₙ₋₁aₙ₊₁ for every interior n.

*True by definition.* MSC 26A51 (Convexity of real functions in one variable, generalizations). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A positive sequence aₙ is log-convex if the ratios aₙ₊₁/aₙ never decrease. Equivalently, aₙ² ≤ aₙ₋₁aₙ₊₁ for every interior n.

**Problem.** A positive log-convex sequence is monotone or first decreases and then increases, with ties allowed.

**How the definition helps.** A step goes up exactly when its ratio is at least one. The ratios never decrease, so every step with ratio below one comes before every step with ratio at least one (our own).

**Paper or page:** [On Kaluza's sign criterion for reciprocal power series](https://arxiv.org/abs/1010.5337v3). It says: “If a₀ ≤ a₁, then a₀ ≤ a₁ ≤ a₂ ≤ …;”

**Sources:** none listed.

### Log-convexity singles out the gamma function among extensions of the factorial

**Remember:** A positive function f on an interval is log-convex when log f is convex, meaning the chord slopes of log f increase from left to right.

*Rules out counterexamples. Confidence: medium.* MSC 26A51 (Convexity of real functions in one variable, generalizations), 33B15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A positive function f on an interval is log-convex if log f is convex, so the chord slopes of log f increase from left to right.

**Problem.** The gamma function is the only positive function f on x &gt; 0 with three properties. The properties are f(1) = 1, f(x + 1) = x·f(x), and f is log-convex.

**How the definition helps.** The recurrence fixes the chord slopes of log f between integers: log(n−1) on \[n−1, n\] and log n on \[n, n+1\] (our own). Log-convexity traps the slope on \[n, n+x\] between them, so (n−1)ˣ ≤ f(n+x)/f(n) ≤ nˣ for 0 &lt; x ≤ 1 (our own). The recurrence writes the middle as f(x) times a known factor, and the ratio of the bounds tends to one, so f(x) is determined (our own). The gamma function satisfies all three conditions, so it is the only such function (our own).

**Wikipedia:** [Bohr–Mollerup theorem](https://en.wikipedia.org/wiki/Bohr%E2%80%93Mollerup_theorem). It says: “Therefore, there is no other function defined on x &gt; 0 with all the properties assigned to Γ(x).”

**Sources:** none listed.

### Ordered secants give convex functions a local Lipschitz bound

**Remember:** A function on an interval is convex when for u &lt; v &lt; w, the chord slope from u to v is at most that from v to w.

*True by definition.* MSC 26A51 (Convexity of real functions in one variable, generalizations), 26A15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function on an interval is convex if its chord slopes increase. That is, for u &lt; v &lt; w, the slope from u to v is at most the slope from v to w.

**Problem.** A convex real function on an open interval is Lipschitz on each closed bounded subinterval inside it. That is, one constant bounds \|f(x) − f(y)\|/\|x − y\| for distinct x, y in that subinterval.

**How the definition helps.** Let \[c, d\] be the closed subinterval, and pick s &lt; c and t &gt; d in the open interval (our own). Increasing slopes place every chord slope inside \[c, d\] between the slope from s to c and the slope from d to t (our own). The larger absolute value of these two slopes is a Lipschitz constant (our own).

**nLab:** [convex function](https://ncatlab.org/nlab/show/convex+function). It says: “If f : (a, b) → ℝ is convex and u &lt; v &lt; w ∈ (a, b), then (f(u) − f(v))/(u − v) ≤ (f(u) − f(w))/(u − w) ≤ (f(v) − f(w))/(v − w).”

**Paper or page:** [Convex Real Function is Continuous](https://proofwiki.org/wiki/Convex_Real_Function_is_Continuous). It says: “Then f is continuous on (a, b).”

**Sources:** none listed.

### Ordered slopes make differentiable convex functions continuously differentiable

**Remember:** A function on an interval is convex if its chord slope from u to v is at most that from v to w for all u &lt; v &lt; w.

*True by definition.* MSC 26A51 (Convexity of real functions in one variable, generalizations), 26A24. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function on an interval is convex if its chord slopes increase. That is, for u &lt; v &lt; w, the slope from u to v is at most the slope from v to w.

**Problem.** If a real convex function on an open interval is differentiable everywhere, its derivative is continuous there.

**How the definition helps.** Increasing chord slopes put f′(x) between every chord slope ending at x and every chord slope starting at x. Fix u &lt; a &lt; v: for x near a, f′(x) lies between the slopes from u to x and from x to v (our own). As x → a, these tend to the slopes from u to a and from a to v (our own). Letting u and v tend to a squeezes both to f′(a), so f′(x) tends to f′(a) (our own).

**Wikipedia:** [Convex function](https://en.wikipedia.org/wiki/Convex_function). It says: “If a function is differentiable and convex then it is also continuously differentiable.”

**Sources:** none listed.

### Sums preserve log-convexity

**Remember:** A positive function is log-convex if its value at any weighted mean is at most the weighted geometric mean of its endpoint values.

*True by definition.* MSC 26A51 (Convexity of real functions in one variable, generalizations), 26D15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A positive function f is log-convex if f((1−t)x + ty) ≤ f(x)¹⁻ᵗf(y)ᵗ for 0 ≤ t ≤ 1, so its value at a weighted mean is at most the weighted geometric mean of the end values. This is the same as log f being convex.

**Problem.** Any finite sum of positive log-convex functions on a real interval is log-convex.

**How the definition helps.** Adding the bounds for each summand gives ∑ fₖ(x)¹⁻ᵗfₖ(y)ᵗ (our own). For 0 &lt; t &lt; 1, Hölder’s inequality with exponents 1/(1−t) and 1/t bounds this by (∑fₖ(x))¹⁻ᵗ(∑fₖ(y))ᵗ, the same bound for the sum (our own).

**Wikipedia:** [Logarithmically convex function](https://en.wikipedia.org/wiki/Logarithmically_convex_function). It says: “log ∘ f is convex”

**Sources:** none listed.

### Supporting tangents show when a derivative is nondecreasing

**Remember:** A differentiable function on an open interval is convex when every tangent line lies on or below its graph.

*True by definition.* MSC 26A51 (Convexity of real functions in one variable, generalizations), 26A24. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A differentiable function f on an open interval is convex if every tangent line lies on or below the graph. In symbols, f(y) ≥ f(x) + f′(x)(y − x) for all x, y in the interval. This agrees with the usual chord definition.

**Problem.** A differentiable real function on an open interval is convex exactly when its derivative is nondecreasing.

**How the definition helps.** For x &lt; y, the tangent inequalities at x and at y give f′(x) ≤ (f(y)−f(x))/(y−x) ≤ f′(y), so f′ is nondecreasing. Conversely, if f′ is nondecreasing, the mean value theorem puts that chord slope between f′(x) and f′(y), which gives both tangent inequalities (our own). The separate geometric work is to show that the tangent and chord definitions agree.

**Paper or page:** [Tangent Line to Convex Graph](https://proofwiki.org/wiki/Tangent_Line_to_Convex_Graph). It says: “Then all the tangent lines to f are below the graph of f.”

**Sources:** none listed.

### Continuous partial derivatives give a total derivative

**Remember:** The partial derivatives of f are continuous at a when each coordinate slope ∂ᵢf(x) approaches ∂ᵢf(a) as x approaches a.

*Rules out counterexamples.* MSC 26B05 (Continuity and differentiation questions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The partial derivative ∂ᵢf(x) is the slope of f along the ith coordinate direction at x. The partial derivatives are continuous at a when each ∂ᵢf(x) tends to ∂ᵢf(a) as x tends to a.

**Problem.** If all first partial derivatives exist near a and are continuous at a, the total derivative at a exists. Its matrix consists of those partial derivatives at a.

**How the definition helps.** Split the step from a to a + h into coordinate segments (our own). On each segment, the mean value theorem gives a slope ∂ᵢf at a nearby point, which is close to ∂ᵢf(a) by continuity (our own). So f(a + h) − f(a) differs from ∑ ∂ᵢf(a)hᵢ by an error small compared with ‖h‖ (our own). Without continuity, xy/(x²+y²), with value zero at the origin, has both partial derivatives at the origin but is not continuous there.

**Paper or page:** [Diffgeo: Multivar](https://venhance.github.io/napkin/Napkin.pdf). It says: “Let f : U → ℝ and suppose that ∂f/∂eᵢ is defined for each i and moreover is continuous. Then f is differentiable”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Theorem 2-8](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### Continuous total derivatives stay continuous under composition

**Remember:** A map is continuously differentiable, or C¹, when its derivative matrix depends continuously on the point.

*True by definition.* MSC 26B05 (Continuity and differentiation questions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A map is continuously differentiable, or C¹, when its derivative matrix depends continuously on the point. In finite dimensions this means that every entry of the matrix is continuous.

**Problem.** The composition of two C¹ maps between open sets in Euclidean spaces is C¹ wherever it is defined.

**How the definition helps.** The chain rule gives D(g∘f)(x) = Dg(f(x))Df(x), a product of two continuous matrix-valued functions (our own). Matrix multiplication is continuous, so the product is continuous (our own).

**nLab:** [Jacobian](https://ncatlab.org/nlab/show/Jacobian). It says: “The chain rule may be phrased by saying that the Jacobian matrix of the composition”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Theorem 2-2](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### Linear approximations compose by the chain rule

**Remember:** The total derivative of f at a is the linear map L approximating f with (f(a+h) − f(a) − Lh)/‖h‖ → 0 as nonzero h → 0.

*True by definition.* MSC 26B05 (Continuity and differentiation questions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The total derivative of f at a is the linear map L that approximates f near a, with error f(a+h) − f(a) − Lh small compared with ‖h‖. Precisely, this error divided by ‖h‖ tends to zero as nonzero h tends to zero.

**Problem.** If f is differentiable at a and g at f(a), then g∘f is differentiable at a. Its total derivative is Dg(f(a))∘Df(a).

**How the definition helps.** Composing the two linear approximations gives a linear approximation of g∘f, so the chain rule is a composition of maps (our own). The inner change f(a+h) − f(a) is at most a constant times ‖h‖, so both errors divided by ‖h‖ tend to zero (our own).

**Paper or page:** [Derivative of Composite Function/Jacobians](https://proofwiki.org/wiki/Derivative_of_Composite_Function/Jacobians). It says: “The Jacobian matrix of a composite function g ∘ f is obtained by multiplying the Jacobian matrices of f and g”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Theorem 2-2](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### Only degenerate critical points can leave the Hessian test undecided

**Remember:** A critical point with vanishing first derivative is nondegenerate when its Hessian of second partials has no zero eigenvalue.

*Rules out counterexamples.* MSC 26B05 (Continuity and differentiation questions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A critical point, where the first derivative vanishes, is nondegenerate if its Hessian, the matrix of second partial derivatives, has no zero eigenvalue. Then every eigenvalue of the Hessian is strictly positive or strictly negative.

**Problem.** At a nondegenerate critical point of a C² real function, a Hessian with only positive eigenvalues gives a strict local minimum. Only negative eigenvalues give a strict local maximum, and mixed signs give a saddle point.

**How the definition helps.** With no zero eigenvalue, the quadratic Taylor term outweighs the remainder, uniformly in direction when it is definite and along eigenvectors of each sign when it is not (our own). The examples x⁴+y⁴, −x⁴−y⁴ and x⁴−y⁴ have the same zero Hessian but give a minimum, a maximum and a saddle (our own).

**Wikipedia:** [Second partial derivative test](https://en.wikipedia.org/wiki/Second_partial_derivative_test). It says: “The following test can be applied at any critical point a for which the Hessian matrix is invertible”

**Sources:** none listed.

### Repeated directions turn Taylor expansion into one variable

**Remember:** The second total derivative D²f(a) differentiates Df into a map linear in two vectors, giving the t = 0 second derivative of f(a + th) on (h, h).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 26B05 (Continuity and differentiation questions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The second total derivative D²f(a) is the derivative of x ↦ Df(x), a map that takes two vectors and is linear in each. Applied to the same step h twice, it gives the second derivative of t ↦ f(a + th) at t = 0.

**Problem.** For a C² function, the second-order Taylor polynomial is f(a) + Df(a)h + ½D²f(a)(h,h). The error divided by ‖h‖² tends to zero as h tends to zero.

**How the definition helps.** Taylor’s theorem in one variable along t ↦ a + th writes the error with D²f at points between a and a + h, applied to (h,h) (our own). Continuity of D²f at a makes this error small compared with ‖h‖² (our own).

**nLab:** [Taylor's theorem](https://ncatlab.org/nlab/show/Taylor%27s+theorem). It says: “The Taylor polynomials of a differentiable function approximate it by polynomial functions”

**Sources:** none listed.

### Uniform difference quotients let a parameter derivative pass through an integral

**Remember:** The quotients (f(x+h,y) − f(x,y))/h converge uniformly to ∂ₓf(x,y) when one error bound tending to 0 with h works for all y in the interval.

*Makes the theorem clean to state or prove.* MSC 26B05 (Continuity and differentiation questions), 26B15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The difference quotients (f(x+h,y) − f(x,y))/h converge uniformly to ∂ₓf(x,y) when one error bound, tending to zero with h, works for every y in the integration interval.

**Problem.** Suppose f and its partial derivative in x are continuous on a closed rectangle. At interior x, the derivative of ∫ f(x,y) dy is ∫ (∂f/∂x)(x,y) dy, over the same fixed y interval.

**How the definition helps.** Uniform convergence lets the limit pass through the integral, because the integral error is at most the interval length times the common bound (our own). The mean value theorem writes each quotient as ∂ₓf at a nearby point, and uniform continuity of ∂ₓf on the closed rectangle gives the common bound (our own).

**Wikipedia:** [Leibniz integral rule](https://en.wikipedia.org/wiki/Leibniz_integral_rule). It says: “so we can take the limit where h approaches zero.”

**Paper or page:** [Definite Integral of Partial Derivative](https://proofwiki.org/wiki/Definite_Integral_of_Partial_Derivative). It says: “Let f(x, y) and (∂f/∂x)(x, y) be continuous functions of x and y”

**Sources:** none listed.

### A differentiable inverse has the inverse derivative

**Remember:** A C¹ diffeomorphism is a bijection between open sets where both the map and its inverse have continuous first derivatives.

*Rules out counterexamples.* MSC 26B10 (Implicit function theorems, Jacobians, transformations with several variables). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A C¹ diffeomorphism is a bijection between open sets such that both the map and its inverse have continuous first derivatives.

**Problem.** For a C¹ diffeomorphism f the derivative Df(a) is invertible. The derivative of the inverse at f(a) is the inverse linear map of Df(a).

**How the definition helps.** Both maps are differentiable, so the chain rule applies to the identities f⁻¹∘f = id and f∘f⁻¹ = id, and the two derivatives undo each other. In our own counterexample, x ↦ x³ is a smooth bijection whose derivative vanishes at zero, and its inverse has no derivative there.

**Wikipedia:** [Inverse function theorem](https://en.wikipedia.org/wiki/Inverse_function_theorem). It says: “the existence and differentiability of f⁻¹”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Theorem 2-11 and its proof](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### An absolute Jacobian makes substitution independent of orientation

**Remember:** For a C¹ coordinate change g, the local volume factor is the absolute Jacobian Jg = \|det Dg\|, discarding any orientation-reversing sign.

*Rules out counterexamples.* MSC 26B10 (Implicit function theorems, Jacobians, transformations with several variables), 26B15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a C¹ coordinate change g, the local volume factor is the absolute Jacobian Jg = \|det Dg\|. Volume is never negative, while det Dg is negative where g reverses orientation.

**Problem.** Let g be a one-to-one C¹ map between Euclidean spaces of equal dimension, with open domain and invertible derivative everywhere. For continuous f supported on a compact subset of the image, integrating f there gives the domain integral of (f∘g)Jg.

**How the definition helps.** A linear map scales volume by the absolute value of its determinant, whatever its orientation, so one formula serves both orientations. With the signed determinant, our own reflection across a coordinate plane would give negative volume. The proof still has to pass from linear maps to variable derivatives.

**Wikipedia:** [Integration by substitution](https://en.wikipedia.org/wiki/Integration_by_substitution). It says: “the absolute value of the determinant of a matrix equals the volume of the parallelotope spanned by its columns or rows.”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Theorem 3-13](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### Constant rank rules out extra output directions nearby

**Remember:** A map has constant rank r near a point when its derivative has image dimension r at every point in some neighborhood.

*Rules out counterexamples.* MSC 26B10 (Implicit function theorems, Jacobians, transformations with several variables). arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The rank of a derivative is the dimension of its image. A map has constant rank r near a point when every derivative in some neighborhood has rank exactly r, so no new output direction appears nearby.

**Problem.** A continuously differentiable map of constant rank r locally has the form (x₁,…,xᵣ,0,…,0) after continuously differentiable changes of input and output coordinates.

**How the definition helps.** The inverse function theorem makes r independent outputs into input coordinates, and constant rank forces the other outputs to depend only on these (our own). Subtracting that dependence straightens the map (our own). The map (x,y) ↦ (x,y²) has rank one at the origin and rank two where y ≠ 0 (our own).

**Wikipedia:** [Rank (differential topology)](https://en.wikipedia.org/wiki/Rank_%28differential_topology%29). It says: “Constant rank maps have a nice description in terms of local coordinates.”

**Sources:**

- [Walter Rudin, Principles of Mathematical Analysis, 3rd ed. (1976), Theorem 9.32](https://david92jackson.neocities.org/images/Principles_of_Mathematical_Analysis-Rudin.pdf)

### Continuous derivatives rule out oscillation that defeats local inversion

**Remember:** A map is C¹ near a point when its total derivative exists throughout a neighborhood and varies continuously there.

*Rules out counterexamples.* MSC 26B10 (Implicit function theorems, Jacobians, transformations with several variables). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A map is C¹ near a point if its total derivative exists throughout a neighborhood and varies continuously there. So derivatives at nearby points stay close to the derivative at the point, which is stronger than having a derivative at each point.

**Problem.** A C¹ map between open sets of the same Euclidean dimension has a local C¹ inverse wherever its total derivative is invertible.

**How the definition helps.** Nearby derivatives close to the invertible one make a contraction, so the contraction mapping theorem gives each nearby output a unique nearby input. Our own example (x,y) ↦ (x + 2x² sin(1/x), y), with first component zero at x = 0, has the identity as derivative at the origin. Its first component’s slope changes sign arbitrarily close to zero, so it is not injective near the origin.

**Wikipedia:** [Inverse function theorem](https://en.wikipedia.org/wiki/Inverse_function_theorem). It says: “the function should also be invertible near that point”

**Sources:**

- [Michael Spivak, Calculus on Manifolds (1965), Theorem 2-11](https://web.math.ucsb.edu/~bigelow/books/spivak.pdf)

### Defining smoothness recursively gives the inverse the same regularity

**Remember:** A map is C¹ when its total derivative is continuous, and Cᵏ for integer k &gt; 1 when its total derivative is Cᵏ⁻¹.

*True by definition.* MSC 26B10 (Implicit function theorems, Jacobians, transformations with several variables). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A map is C¹ when its total derivative is continuous, and for an integer k &gt; 1 it is Cᵏ when its total derivative, as a map to matrices, is Cᵏ⁻¹.

**Problem.** If a Cᵏ map between open sets of the same Euclidean dimension has an invertible derivative at a point, its local inverse is Cᵏ.

**How the definition helps.** The inverse function theorem gives a C¹ inverse g with Dg = (Df∘g)⁻¹, and matrix inversion is smooth. If g is Cʲ with j &lt; k, the right side is Cʲ, so g is Cʲ⁺¹ by the recursive definition (our own).

**Wikipedia:** [Inverse function theorem](https://en.wikipedia.org/wiki/Inverse_function_theorem). It says: “the same is true for the inverse function.”

**Sources:** none listed.

### Independent constraint gradients make Lagrange multipliers unique

**Remember:** Regular constraints have linearly independent gradients, and Lagrange multipliers are the coefficients writing the objective gradient as their combination.

*Rules out counterexamples.* MSC 26B10 (Implicit function theorems, Jacobians, transformations with several variables). arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Equality constraints are regular at a point when their gradients there are linearly independent. Lagrange multipliers are the coefficients that write the objective’s gradient as a combination of the constraint gradients.

**Problem.** At a local extremum of a C¹ objective under regular C¹ equality constraints, the Lagrange multiplier vector exists and is unique.

**How the definition helps.** Linearly independent vectors give each vector in their span only one set of coefficients, and the Lagrange multiplier theorem gives existence. In our own example, minimize y subject to y = 0 and 2y = 0, where both (1,0) and (0,½) solve the multiplier equation.

**Wikipedia:** [Lagrange multiplier](https://en.wikipedia.org/wiki/Lagrange_multiplier). It says: “The constraint qualification assumption when there are multiple constraints is that the constraint gradients at the relevant point are linearly independent.”

**Sources:** none listed.

### The derivative kernel gives tangents to regular level sets

**Remember:** A tangent vector to a level set F = c is the velocity of a differentiable curve inside it, and F = c is regular when DF is onto everywhere on it.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 26B10 (Implicit function theorems, Jacobians, transformations with several variables). arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A tangent vector to a level set at a point a is the velocity at a of a differentiable curve that stays in the level set. The level set F = c is regular if the derivative DF maps onto the output space at each of its points.

**Problem.** On a regular level set F = c of a C¹ map F, the tangent vectors at a are exactly the vectors v with DF(a)v = 0.

**How the definition helps.** F is constant along a curve γ in the level set, so the chain rule applied to F(γ(t)) = c gives DF(a)v = 0 for its velocity v. For the converse, our own proof uses the implicit function theorem to write the level set near a as a graph over free coordinates. Lines in those coordinates give curves with every velocity v that satisfies DF(a)v = 0.

**nLab:** [Lagrange multiplier](https://ncatlab.org/nlab/show/Lagrange+multiplier). It says: “and such that dGₓ is surjective for each x ∈ S.”

**Sources:** none listed.

### The Lagrangian Hessian gives the second derivative along constraints

**Remember:** For constraints G = 0, the Lagrangian L = f − λ·G equals f on G = 0, and at a critical point a with DG(a) onto, λ is chosen so DL(a) = 0.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 26B10 (Implicit function theorems, Jacobians, transformations with several variables), 26B05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For constraints G(x) = 0 and a multiplier vector λ, the Lagrangian L = f − λ·G equals f on the constraint set. At a constrained critical point a where DG(a) is onto, choose λ with DL(a) = 0. This choice removes the first-order term of L at a.

**Problem.** For C² functions f and G, the second derivative of f along every C² curve in the constraint set through a with velocity v is D²L(a)\[v,v\]. If D²L(a)\[v,v\] &gt; 0 for every nonzero v with DG(a)v = 0, then a is a strict constrained local minimum of f.

**How the definition helps.** Along a constraint curve γ, f∘γ = L∘γ, whose second derivative is D²L(a)\[v,v\] + DL(a)γ″(0), and the second term vanishes. The implicit function theorem supplies local coordinates on the constraint set, where the ordinary second derivative test proves the minimum.

**nLab:** [Lagrange multiplier](https://ncatlab.org/nlab/show/Lagrange+multiplier). It says: “there is a function(al) l in Y\* such that x is a critical point of the function F − l∘G”

**Wikipedia:** [Hessian matrix](https://en.wikipedia.org/wiki/Hessian_matrix). It says: “The second derivative test consists here of sign restrictions of the determinants”

**Sources:** none listed.

### The operator norm gives a vector mean value bound

**Remember:** The operator norm ‖A‖ of a linear map A is its largest stretch, the maximum of ‖Av‖ over vectors v with ‖v‖ ≤ 1.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 26B12 (Calculus of vector functions), 26B05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The operator norm ‖A‖ of a linear map A between Euclidean spaces is its largest stretch, the greatest length of Av over vectors v of length at most one. So ‖Av‖ ≤ ‖A‖‖v‖ for every v.

**Problem.** Let f be differentiable on an open set containing the segment from a to b. If ‖Df‖ ≤ M on that segment, then ‖f(b) − f(a)‖ ≤ M‖b − a‖.

**How the definition helps.** If f(b) ≠ f(a), let u be the unit vector along f(b) − f(a), so t ↦ u·f(a + t(b − a)) changes by ‖f(b) − f(a)‖ on \[0, 1\] (our own). The ordinary mean value theorem bounds that change by ‖Df‖‖b − a‖ ≤ M‖b − a‖ at some point of the segment (our own).

**nLab:** [operator norm](https://ncatlab.org/nlab/show/operator+norm). It says: “the supremum of the norms of A-images of unit-norm vectors v ∈ V”

**Sources:** none listed.

### Divergence of the gradient puts Green’s identities in product form

**Remember:** The Laplacian Δv is the divergence of the gradient ∇v, and the boundary normal derivative ∂ₙv is ∇v·n for the outward unit normal n.

*True by definition.* MSC 26B20 (Integral formulas of real functions of several variables (Stokes, Gauss, Green, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Laplacian Δv of a function v is the divergence of its gradient ∇v. The normal derivative ∂ₙv on the boundary of a region is ∇v·n, where n is the outward unit normal.

**Problem.** Take functions u and v smooth up to the boundary of a smooth bounded region. The boundary integrals of u∂ₙv and u∂ₙv − v∂ₙu equal the interior integrals of uΔv + ∇u·∇v and uΔv − vΔu, respectively.

**How the definition helps.** Because Δv is the divergence of ∇v, the product rule gives div(u∇v) = uΔv + ∇u·∇v (our own). The divergence theorem turns the interior integral of div(u∇v) into the boundary integral of u∂ₙv (our own). Exchanging u and v and subtracting cancels ∇u·∇v (our own).

**Paper or page:** [Divergence of Product of Scalar Field with Gradient of Scalar Field](https://proofwiki.org/wiki/Divergence_of_Product_of_Scalar_Field_with_Gradient_of_Scalar_Field). It says: “div(U grad W) = U∇²W + (grad U) · (grad W)”

**Sources:** none listed.

### Flux forms make divergence the limit of average outward flux

**Remember:** In ℝ³, the flux form β(u, v) = det(F, u, v) measures parallelogram flux, and divergence div F satisfies dβ = (div F) times the volume form.

*True by definition.* MSC 26B20 (Integral formulas of real functions of several variables (Stokes, Gauss, Green, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a smooth field F in ℝ³, the flux form β sends vectors u, v to det(F, u, v), the flux of F through the parallelogram they span. The divergence div F is the function with dβ = (div F) times the volume form, where dβ is the exterior derivative of β.

**Problem.** Let smooth bounded regions of positive volume lie inside balls centered at p whose radii tend to zero. For a smooth field near p, outward flux divided by volume tends to the divergence at p.

**How the definition helps.** By Stokes’s theorem, the integral of dβ over a region is the integral of β over its boundary, which is the outward flux. So outward flux divided by volume is the average of div F over the region (our own). The regions shrink to p and div F is continuous, so the average tends to div F(p) (our own). A coordinate calculation shows that this divergence is the usual sum of three partial derivatives (our own).

**nLab:** [divergence](https://ncatlab.org/nlab/show/divergence). It says: “The formula does not depend on the shape of boundaries taken in limiting process”

**Sources:** none listed.

### Simply connected domains give curl-free fields potentials

**Remember:** A domain is simply connected if it is path connected and every loop shrinks to a point inside it, and a field's potential has gradient equal to the field.

*Rules out counterexamples.* MSC 26B20 (Integral formulas of real functions of several variables (Stokes, Gauss, Green, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A domain is simply connected if it is path connected and every loop in it can shrink to a point inside it. A potential for a vector field is a function whose gradient is that field.

**Problem.** On a simply connected open subset of ℝ³, every continuously differentiable vector field with zero curl has a potential.

**How the definition helps.** A shrinking loop sweeps out a surface, so Stokes’s theorem makes the circulation of a curl-free field around the loop zero (our own). Zero circulation makes line integrals independent of path, so integrating from a fixed point gives a potential. Passing from a continuous contraction to a smooth one takes a smoothing theorem (our own). Off the z-axis, (−y,x,0)/(x² + y²) has zero curl but circulation 2π around the unit circle, counterclockwise as seen from above (our own).

**nLab:** [Poincaré lemma](https://ncatlab.org/nlab/show/Poincar%C3%A9+lemma). It says: “a closed differential 1-form ω is exact, with potential function given at x ∈ X by the integral of ω from any fixed base point along any smooth path to x.”

**Sources:** none listed.

### Small disk circulation recovers the normal component of curl

**Remember:** In oriented ℝ³, the circulation 1-form α(u) = F·u defines curl F by dα(u, v) = det(curl F, u, v).

*True by definition.* MSC 26B20 (Integral formulas of real functions of several variables (Stokes, Gauss, Green, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a smooth field F in oriented ℝ³, the 1-form α(u) = F·u measures circulation. The curl of F is the field curl F with dα(u, v) = det(curl F, u, v), where dα is the exterior derivative of α. So the integral of dα over a surface is the flux of curl F through it.

**Problem.** Take disks centered at p with unit normal n and traverse their boundaries counterclockwise as seen from the tip of n. As their radii shrink, the line integral of F divided by disk area tends to curl F(p) · n.

**How the definition helps.** By Stokes’s theorem, the circulation around a disk’s boundary is the flux of curl F through the disk, the integral of curl F·n. Dividing by area gives the average of curl F·n over the disk, which tends to curl F(p)·n by continuity (our own).

**nLab:** [curl](https://ncatlab.org/nlab/show/curl). It says: “the integral of a vector field v along the boundary of an oriented surface D in X is equal to the integral of the vector field's curl across the surface”

**Sources:** none listed.

### Equalizing transfers give the derivative test for Schur convexity

**Remember:** An equalizing transfer shifts weight from a larger to a smaller entry without reversing order, and x majorizes y via permutations and finitely many transfers.

*True by definition.* MSC 26B25 (Convexity of real functions of several variables, generalizations), 26D15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An equalizing transfer moves an amount from a larger entry to a smaller one without reversing their order. Say x majorizes y if permutations and finitely many such transfers turn x into y.

**Problem.** Let f be symmetric and continuously differentiable on ℝⁿ. Then f(x) ≥ f(y) whenever x majorizes y, exactly when xᵢ &gt; xⱼ implies ∂ᵢf(x) ≥ ∂ⱼf(x) for all x, i and j.

**How the definition helps.** Along a transfer from xᵢ to xⱼ, f changes at rate ∂ⱼf − ∂ᵢf, which the condition makes nonpositive, so f cannot increase (our own). A tiny transfer gives the converse (our own). The work is to show that transfers give the usual majorization by sorted prefix sums (our own).

**Wikipedia:** [Schur-convex function](https://en.wikipedia.org/wiki/Schur-convex_function). It says: “(xᵢ − xⱼ)(∂f/∂xᵢ − ∂f/∂xⱼ) ≥ 0”

**Sources:** none listed.

### Fenchel's inequality is one line from the definition of the convex conjugate

**Remember:** The convex conjugate of f on nonempty D ⊆ ℝⁿ is f\*(p) = sup over x ∈ D of (⟨p, x⟩ − f(x)), the largest gap between ⟨p, ·⟩ and f.

*True by definition.* MSC 26B25 (Convexity of real functions of several variables, generalizations), 49N15. arXiv math.OC, math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let f be a real function on a nonempty set D ⊆ ℝⁿ. Its convex conjugate is f\*(p) = sup over x ∈ D of (⟨p,x⟩ − f(x)). This is the largest gap between the linear function ⟨p,·⟩ and f.

**Problem.** Fenchel’s inequality gives ⟨p,x⟩ ≤ f(x) + f\*(p) for every x ∈ D and p ∈ ℝⁿ. For x,y ≥ 0 and r,s &gt; 1 with 1/r + 1/s = 1, Young’s inequality gives xy ≤ xʳ/r + yˢ/s.

**How the definition helps.** A supremum is at least each of its terms, so ⟨p,x⟩ − f(x) ≤ f\*(p). For f(t) = tʳ/r on t ≥ 0, ty − tʳ/r is largest at t = yˢ⁻¹, with value yˢ/s, which gives Young’s inequality (our own).

**Wikipedia:** [Convex conjugate](https://en.wikipedia.org/wiki/Convex_conjugate). It says: “The proof follows from the definition of convex conjugate:”

**Sources:**

- [W. Fenchel, On conjugate convex functions, Canadian Journal of Mathematics 1 (1949)](https://doi.org/10.4153/CJM-1949-007-x)

### Gradients of strongly convex functions are invertible maps of space

**Remember:** A convex potential flow is x ↦ ∇f(x) for a differentiable strongly convex f that clears every tangent plane by c‖z − x‖² with fixed c &gt; 0.

*True by definition.* MSC 26B25 (Convexity of real functions of several variables, generalizations), 90C25. arXiv cs.LG, math.OC. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A convex potential flow is the map x ↦ ∇f(x) for a differentiable strongly convex potential f. Strong convexity means f(z) ≥ f(x) + ⟨∇f(x),z−x⟩ + c‖z−x‖² for a fixed c &gt; 0. So f clears every tangent plane by a quadratic margin.

**Problem.** For a differentiable strongly convex potential on all of Euclidean space, its gradient is one-to-one and onto.

**How the definition helps.** For each y, the tangent bound at zero makes f(x) − ⟨y,x⟩ tend to infinity, so this continuous function has a minimizer, unique by strong convexity (our own). For differentiable convex functions the minimizers are exactly the points with ∇f(x) = y (our own).

**Paper or page:** [Convex Potential Flows: Universal Probability Distributions with Optimal Transport and Convex Optimization](https://arxiv.org/abs/2012.05942v2). It says: “The convexity implies invertibility and allows us to resort to convex optimization to solve the convex conjugate for efficient inversion.”

**Sources:**

- [Chin-Wei Huang, Ricky T. Q. Chen, Christos Tsirigotis, Aaron Courville, Convex Potential Flows: Universal Probability Distributions with Optimal Transport and Convex Optimization, arXiv:2012.05942v2 (2021)](https://arxiv.org/abs/2012.05942v2)

### The value +∞ turns constrained convex problems into unconstrained ones

**Remember:** The convex-analysis indicator ι of a set A equals 0 on A and +∞ outside A, ruling out points off A when added to f.

*Makes the theorem clean to state or prove.* MSC 26B25 (Convexity of real functions of several variables, generalizations), 90C25. arXiv math.OC, math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The convex-analysis indicator ι of a set A is zero on A and +∞ off A. Adding it to f leaves f unchanged on A and rules out every point outside A.

**Problem.** Let f be convex with values in ℝ ∪ {+∞} and finite somewhere on the convex set A. Minimizing f over A is equivalent to minimizing f + ι over the whole space, so theorems on unconstrained minima apply under their usual hypotheses.

**How the definition helps.** The sum agrees with f on A and is +∞ elsewhere, so both problems have the same infimum and minimizers (our own). A convex set has a convex indicator, so the sum is convex (our own).

**Wikipedia:** [Indicator function (convex analysis)](https://en.wikipedia.org/wiki/Indicator_function_%28convex_analysis%29), [Convex function](https://en.wikipedia.org/wiki/Convex_function). It says: “It is similar to the indicator function used in probability, but assigns +∞ instead of 0 to the outside elements.”

**Sources:**

- [R. Tyrrell Rockafellar, Convex Analysis, Princeton University Press (1970)](https://doi.org/10.1515/9781400873173)

### Averaging dilations gives the integral Hardy inequality

**Remember:** The Hardy average of f at x &gt; 0 is (1/x)∫₀ˣ f(s) ds, which equals the dilation average ∫₀¹ f(tx) dt.

*True by definition.* MSC 26D10 (Inequalities involving derivatives and differential and integral operators). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Hardy average of f at x &gt; 0 is (1/x)∫₀ˣ f(s) ds. Substituting s = tx writes it as ∫₀¹ f(tx) dt, an average over t of the dilations x ↦ f(tx) (our own).

**Problem.** Let f be nonnegative and measurable on (0, ∞), with finite p-norm for p &gt; 1. Its Hardy average has p-norm at most p/(p − 1) times that of f.

**How the definition helps.** The Hardy average is an average of dilations, and the dilation x ↦ f(tx) has p-norm t<sup>(−1/p)</sup> times that of f (our own). Minkowski’s integral inequality bounds the norm of the average by the average of the norms, ∫₀¹ t<sup>(−1/p)</sup> dt times the p-norm of f. That integral is p/(p − 1) for p &gt; 1 (our own).

**Wikipedia:** [Hardy's inequality](https://en.wikipedia.org/wiki/Hardy%27s_inequality). It says: “by Minkowski's integral inequality.”

**Sources:**

- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### Log coordinates give the exact Hardy bound

**Remember:** For p &gt; 1, the Hardy operator averages nonnegative f on \[0, x\], and log coordinates g(s) = exp(s/p) f(exp(s)) preserve the p-norm.

*True by definition. Confidence: medium.* MSC 26D10 (Inequalities involving derivatives and differential and integral operators). arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For p &gt; 1, the Hardy operator H averages a nonnegative function f over each interval \[0, x\]. The logarithmic coordinates of f are g(s) = exp(s/p) f(exp(s)) for real s, and g has the same p-norm as f (our own).

**Problem.** For nonnegative measurable functions of finite p-norm on (0, ∞), the smallest C satisfying ‖Hf‖ₚ ≤ C‖f‖ₚ is p/(p − 1).

**How the definition helps.** In these coordinates, H integrates g(s − u) against exp(−(1 − 1/p)u) over u ≥ 0, a weight of total mass p/(p − 1) (our own). Translation preserves norms, so the integral triangle inequality gives the bound (our own). Taking g to be the indicator of \[0, L\], with L tending to infinity, shows that no smaller constant works (our own).

**Wikipedia:** [Hardy's inequality](https://en.wikipedia.org/wiki/Hardy%27s_inequality). It says: “An integral version of Hardy's inequality states the following”

**Sources:**

- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### Testing against unit functions gives Minkowski’s integral inequality

**Remember:** For p, q &gt; 1 with 1/p + 1/q = 1, the p-norm of continuous h ≥ 0 on \[0, 1\] is the largest ∫₀¹ hz over continuous z ≥ 0 with q-norm ≤ 1.

*True by definition.* MSC 26D10 (Inequalities involving derivatives and differential and integral operators). arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** On \[0, 1\], take p, q &gt; 1 with 1/p + 1/q = 1, and let the q-norm of z be the usual (∫₀¹ zᑫ)<sup>(1/q)</sup>. Define the p-norm of a continuous nonnegative h as its largest pairing ∫₀¹ hz with a continuous nonnegative z of q-norm at most one.

**Problem.** Let F be continuous and nonnegative on \[0, 1\]². The p-norm in x of its y-integral is at most the y-integral of its p-norms in x.

**How the definition helps.** For each test z, exchanging the integrals gives the y-integral of each slice’s pairing with z, and each pairing is at most that slice’s p-norm (our own). Taking the largest pairing gives the inequality (our own). Hölder’s inequality, with equality for z proportional to h<sup>(p−1)</sup>, shows that this norm agrees with the usual formula (our own).

**Wikipedia:** [Minkowski inequality](https://en.wikipedia.org/wiki/Minkowski_inequality). It says: “then Minkowski's integral inequality gives the usual Minkowski inequality as a special case”

**Sources:**

- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### A convex perspective gives the log-sum bound

**Remember:** For f(t) = t log t and a, b &gt; 0, the perspective of f is P(a, b) = b f(a/b) = a log(a/b).

*True by definition.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let f(t) = t log t. For positive a and b, the perspective of f is P(a, b) = b f(a/b) = a log(a/b). It applies f to the ratio a/b and weights the result by b.

**Problem.** For positive lists a and b with totals A and B, the sum of their perspectives P(aᵢ, bᵢ) is at least P(A, B). This gives ∑ aᵢ log(aᵢ/bᵢ) ≥ A log(A/B).

**How the definition helps.** Jensen’s inequality for the convex f, with weights bᵢ/B at the points aᵢ/bᵢ, gives f(A/B) ≤ ∑(bᵢ/B)f(aᵢ/bᵢ) (our own). Multiplying by B gives P(A, B) ≤ ∑ P(aᵢ, bᵢ) (our own).

**Wikipedia:** [Log sum inequality](https://en.wikipedia.org/wiki/Log_sum_inequality). It says: “where the inequality follows from Jensen's inequality since bᵢ/b ≥ 0, ∑ᵢ₌₁ⁿ bᵢ/b = 1, and f is convex.”

**Sources:** none listed.

### A convex set above unit length reverses Minkowski’s inequality

**Remember:** For 0 &lt; p &lt; 1, let U be nonnegative vectors with average pth power ≥ 1; the power mean of nonzero x is the largest t &gt; 0 with x/t ∈ U, and 0 for x = 0.

*True by definition.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Fix 0 &lt; p &lt; 1. Let U be the set of nonnegative vectors whose pth powers average at least one, a convex set because t ↦ tᵖ is concave. The power mean of nonzero x is the largest t &gt; 0 with x/t in U, and the zero vector has mean zero.

**Problem.** For 0 &lt; p &lt; 1, the power mean obeys a reverse triangle inequality for nonnegative vectors of the same size. The power mean of their sum is at least the sum of their power means.

**How the definition helps.** Dividing nonzero x and y by their means puts both in U, and their average with weights proportional to the means is x + y divided by the sum of the means (our own). Convexity keeps this point in U, so the mean of x + y is at least that sum (our own). Solving for t shows that the mean is the pth root of the average of pth powers (our own).

**Paper or page:** [Minkowski's Inequality for Sums/Index Less than 1](https://proofwiki.org/wiki/Minkowski's_Inequality_for_Sums/Index_Less_than_1). It says: “If p &lt; 1, p ≠ 0, then: (∑ₖ₌₁ⁿ (aₖ + bₖ)ᵖ)¹⁄ᵖ ≥ (∑ₖ₌₁ⁿ aₖᵖ)¹⁄ᵖ + (∑ₖ₌₁ⁿ bₖᵖ)¹⁄ᵖ”

**Sources:** none listed.

### A decreasing step function transfers Hardy’s bound to sums

**Remember:** The decreasing step function of a finite nonnegative list equals its kth largest entry on \[k − 1, k) and 0 beyond the list.

*True by definition.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The decreasing step function of a finite nonnegative list takes the kth largest entry on \[k − 1, k) and zero beyond the list.

**Problem.** For p &gt; 1, take a nonnegative sequence with finite p-norm, the pth root of the sum of its pth powers. The sequence of averages of its first n entries has p-norm at most p/(p − 1) times the original norm.

**How the definition helps.** Sorting can only raise each initial sum, and at each integer n the step function’s integral average equals the average of the first n sorted entries (our own). This integral average decreases, so its pth power on \[n − 1, n\] is at least its value at n, and the integral Hardy inequality bounds the sum (our own). Truncation extends the result to infinite sequences (our own).

**Wikipedia:** [Hardy's inequality](https://en.wikipedia.org/wiki/Hardy%27s_inequality). It says: “This follows directly from the integral form”

**Sources:**

- [G. H. Hardy, Note on a theorem of Hilbert, Mathematische Zeitschrift 6 (1920), 314–317. Early discrete bound.](https://doi.org/10.1007/BF01199965)

### A generalized inverse keeps Young’s area bound across jumps

**Remember:** For nondecreasing f on \[0, A\] with f(0) = 0, its generalized inverse g(y) = inf{x : f(x) ≥ y} on \[0, f(A)\] gives the first x reaching height y.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let f be nondecreasing on \[0, A\] with f(0) = 0. Its generalized inverse is g(y) = inf{x : f(x) ≥ y} for 0 ≤ y ≤ f(A). This is the first point where the graph reaches height y, even when f jumps over y.

**Problem.** For 0 ≤ a ≤ A and 0 ≤ b ≤ f(A), Young’s inequality gives ∫₀ᵃ f(x) dx + ∫₀ᵇ g(y) dy ≥ ab.

**How the definition helps.** The region under the graph over \[0, a\] and the region of width g(y) at each height y in \[0, b\] together cover the rectangle \[0, a\] × \[0, b\] (our own). This works because f(x) &lt; y forces x ≤ g(y) when f is nondecreasing (our own). For a step from zero to one, g is defined at height ½ although no ordinary inverse is (our own).

**Wikipedia:** [Young's inequality for products](https://en.wikipedia.org/wiki/Young%27s_inequality_for_products). It says: “let f denote a real-valued, continuous and strictly increasing function on \[0, c\] with c &gt; 0 and f(0) = 0. Let f⁻¹ denote the inverse function of f.”

**Sources:** none listed.

### A supremum over test vectors gives Minkowski’s inequality

**Remember:** For p &gt; 1 with 1/p + 1/q = 1, the p-norm of a real vector x is the largest \|x·z\| over vectors z with q-norm ≤ 1.

*True by definition. Confidence: medium.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Take p &gt; 1 and q with 1/p + 1/q = 1, and let the q-norm of z be the usual (∑ \|zᵢ\|ᑫ)<sup>(1/q)</sup>. Define the p-norm of a real vector x as the largest \|x·z\| over vectors z with q-norm at most one. So the p-norm is a supremum of absolute values of linear functions of x.

**Problem.** For real vectors x and y, Minkowski’s inequality bounds the p-norm of x + y by the sum of their p-norms.

**How the definition helps.** For each test z, \|(x + y)·z\| ≤ \|x·z\| + \|y·z\|, so taking the supremum gives Minkowski’s inequality (our own). Hölder’s inequality and the test z proportional to sign(xᵢ)\|xᵢ\|<sup>(p−1)</sup> show that this norm agrees with the pth-root formula (our own).

**Paper or page:** [Minkowski's Inequality for Sums](https://proofwiki.org/wiki/Minkowski's_Inequality_for_Sums). It says: “If p &gt; 1, then: (∑ₖ₌₁ⁿ (aₖ + bₖ)ᵖ)¹⁄ᵖ ≤ (∑ₖ₌₁ⁿ aₖᵖ)¹⁄ᵖ + (∑ₖ₌₁ⁿ bₖᵖ)¹⁄ᵖ”

**Sources:** none listed.

### Averaging permuted exponents gives Muirhead’s inequality

**Remember:** Vector a majorizes b when b is a convex mixture of permutations of a; the symmetric monomial average averages exponent-permuted monomials at positive x.

*True by definition.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Say a majorizes b if b is a mixture of permutations of a, with nonnegative weights totaling one. For fixed positive inputs x, the symmetric monomial average of an exponent vector a averages the products ∏ᵢ xᵢ<sup>(a\_σ(i))</sup> over all permutations σ.

**Problem.** For fixed positive inputs, the symmetric monomial average for a is at least the one for b whenever a majorizes b.

**How the definition helps.** Each monomial is the exponential of a linear function of the exponents, so the average is convex and unchanged by permuting them (our own). Jensen’s inequality over the mixture then bounds the value at b by the value at a (our own). Rado’s theorem shows that this majorization agrees with the usual sorted-sum test (our own).

**Wikipedia:** [Muirhead's inequality](https://en.wikipedia.org/wiki/Muirhead%27s_inequality). It says: “where the sum extends over all permutations σ of { 1, ..., n }.”

**Sources:**

- [R. F. Muirhead, Some Methods applicable to Identities and Inequalities of Symmetric Algebraic Functions of n Letters, Proceedings of the Edinburgh Mathematical Society 21, 144–162.](https://doi.org/10.1017/S001309150003460X)

### Maximal subset sums give the rearrangement inequality

**Remember:** The kth top sum of a list is the largest sum of any k entries, which equals the sum of its k largest entries.

*True by definition.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The kth top sum of a list is the largest total of any k of its entries, which is the sum of its k largest entries.

**Problem.** Pairing two real lists in the same sorted order maximizes their sum of pairwise products. Pairing them in opposite orders minimizes it.

**How the definition helps.** Sort the first list in decreasing order. Then the product sum is the prefix sums of the second list weighted by nonnegative drops, plus a fixed multiple of its total (our own). The first k entries of any ordering add up to at most the kth top sum, and sorting the second list decreasingly attains every top sum at once (our own). Negating the second list gives the minimum (our own).

**Wikipedia:** [Rearrangement inequality](https://en.wikipedia.org/wiki/Rearrangement_inequality). It says: “for every permutation σ of 1, …, n.”

**Sources:**

- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### Mixing permutations makes Karamata’s inequality Jensen’s inequality

**Remember:** Vector x majorizes y when y is a weighted average of coordinate permutations of x with nonnegative weights summing to one.

*True by definition.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Say x majorizes y if y is a weighted average of coordinate permutations of x, with nonnegative weights summing to one.

**Problem.** If x majorizes y, the sum of a convex function’s values on x is at least its sum on y. For a strictly convex function, equality holds exactly when y is a permutation of x.

**How the definition helps.** Jensen’s inequality at each coordinate bounds f(yᵢ) by the weighted average of f at the permuted entries, and summing gives the claim because each permutation keeps the sum (our own). For strictly convex f, equality forces all permutations with positive weight to give the same vector, so y is a permutation of x (our own). Rado’s theorem shows this definition agrees with the usual test by sorted prefix sums (our own).

**Wikipedia:** [Majorization](https://en.wikipedia.org/wiki/Majorization). It says: “we have x ≺ y if and only if x is in the convex hull of all vectors obtained by permuting the coordinates of y.”

**Sources:**

- [R. Rado, An Inequality, Journal of the London Mathematical Society 27 (1952), 1–6.](https://doi.org/10.1112/jlms/s1-27.1.1)
- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### Normalized coefficients make Newton’s inequalities survive differentiation

**Remember:** For ∏(t + aᵢ) of degree n, the kth normalized coefficient Sₖ divides the tⁿ⁻ᵏ coefficient by (n choose k), averaging all products of k distinct aᵢ.

*True by definition.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For the polynomial ∏(t + aᵢ) of degree n, the kth normalized coefficient Sₖ is the coefficient of tⁿ⁻ᵏ divided by (n choose k). It is the average of all products of k distinct aᵢ.

**Problem.** The polynomial is a product of factors t + aᵢ with aᵢ ≥ 0. Each interior normalized coefficient is at least the geometric mean of its two neighbors.

**How the definition helps.** Differentiating the polynomial and dividing by n keeps S₀, …, Sₙ₋₁ unchanged (our own). By Rolle’s theorem the roots of the derivative stay real and nonpositive, so induction on n gives every comparison except the last (our own). For positive entries, reversing the coefficients gives the last one, and a limit covers zeros (our own). The base case is a quadratic, whose discriminant is nonnegative (our own).

**Wikipedia:** [Newton's inequalities](https://en.wikipedia.org/wiki/Newton%27s_inequalities). It says: “Then the elementary symmetric means, given by Sₖ = eₖ/(n choose k),”

**Sources:**

- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### Strict convexity identifies equality in Minkowski’s inequality

**Remember:** A norm is strictly convex when its unit sphere contains no line segment, so the midpoint of two distinct unit vectors has norm less than 1.

*Rules out counterexamples.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A norm is strictly convex if its unit sphere contains no line segment: the midpoint of two distinct unit vectors has norm less than one.

**Problem.** Two nonzero vectors in a strictly convex norm attain equality in the triangle inequality exactly when one is a positive multiple of the other. This applies to the p-norm when 1 &lt; p &lt; ∞.

**How the definition helps.** Normalize both vectors and average the two unit vectors with weights proportional to the norms; strict convexity makes the triangle inequality strict unless the unit vectors coincide (our own). The p-norm for 1 &lt; p &lt; ∞ is strictly convex because the pth power of the absolute value is strictly convex (our own). In the 1-norm, (1, 0) and (0, 1) give equality, so the condition is needed (our own).

**Wikipedia:** [Minkowski inequality](https://en.wikipedia.org/wiki/Minkowski_inequality). It says: “with equality for 1 &lt; p &lt; ∞ if and only if f and g are positively linearly dependent”

**Paper or page:** [Minkowski's Inequality for Sums](https://proofwiki.org/wiki/Minkowski's_Inequality_for_Sums). It says: “If p &gt; 1, then: (∑ₖ₌₁ⁿ (aₖ + bₖ)ᵖ)¹⁄ᵖ ≤ (∑ₖ₌₁ⁿ aₖᵖ)¹⁄ᵖ + (∑ₖ₌₁ⁿ bₖᵖ)¹⁄ᵖ”

**Sources:** none listed.

### Taking an infimum of linear functions proves Hölder’s inequality

**Remember:** For p, q &gt; 1 with 1/p + 1/q = 1, the weighted geometric mean of u, v ≥ 0 is the infimum of su/p + tv/q over s, t &gt; 0 with s<sup>(1/p)</sup>·t<sup>(1/q)</sup> = 1.

*True by definition.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Take p, q &gt; 1 with 1/p + 1/q = 1. The weighted geometric mean of u, v ≥ 0 is the infimum of su/p + tv/q over positive scales s, t with s<sup>(1/p)</sup>·t<sup>(1/q)</sup> = 1.

**Problem.** For nonnegative lists a and b of equal length, ∑ aᵢbᵢ is at most the weighted geometric mean of ∑ aᵢᵖ and ∑ bᵢᑫ. This bound is the p-norm of a times the q-norm of b.

**How the definition helps.** For fixed scales, su/p + tv/q is additive in the pair (u, v), so the infimum for a sum of pairs is at least the sum of their infima (our own). Each aᵢbᵢ is the mean of aᵢᵖ and bᵢᑫ, so this gives the bound for the sums (our own). The weighted arithmetic–geometric mean inequality shows that the infimum equals u<sup>(1/p)</sup>·v<sup>(1/q)</sup> (our own).

**Paper or page:** [Hölder's Inequality for Sums/Finite](https://proofwiki.org/wiki/Hölder's_Inequality_for_Sums/Finite). It says: “∑ₖ₌₁ⁿ \|xₖyₖ\| ≤ (∑ₖ₌₁ⁿ \|xₖ\|ᵖ)¹⁄ᵖ (∑ₖ₌₁ⁿ \|yₖ\|ᑫ)¹⁄ᑫ”

**Sources:** none listed.

### Tests with all convex functions force equal totals

**Remember:** Sorted decreasingly, equal-length real lists satisfy x majorizes y when every k-prefix sum of x is at least y’s and both totals are equal.

*Rules out counterexamples.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Sort two equal-length real lists in decreasing order. Then x majorizes y if each sum of the first k entries of x is at least the matching sum for y, and the two totals are equal.

**Problem.** A list x majorizes y exactly when the sum of f on x is at least the sum on y for every convex f.

**How the definition helps.** The linear tests f(t) = t and f(t) = −t force equal totals, and the tests max(t − c, 0) give the prefix inequalities (our own). Conversely, Rado’s theorem writes y as an average of permutations of x, so Jensen’s inequality applies (our own). Without equal totals, (2, 2) beats (1, 1) on every prefix, but f(t) = −t reverses the bound (our own).

**Wikipedia:** [Majorization](https://en.wikipedia.org/wiki/Majorization). It says: “For every convex function h: ℝ → ℝ, ∑ᵢ₌₁ᵈ h(xᵢ) ≥ ∑ᵢ₌₁ᵈ h(yᵢ).”

**Sources:**

- [R. Rado, An Inequality, Journal of the London Mathematical Society 27 (1952), 1–6.](https://doi.org/10.1112/jlms/s1-27.1.1)

### The adjoint of Hardy averaging gives Copson’s bound

**Remember:** The Copson operator C is the transpose of Hardy’s averaging matrix H, whose row n averages the first n entries, giving (Cb)ₙ = ∑ₖ≥ₙ bₖ/k.

*True by definition. Confidence: medium.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The Copson operator C is the transpose of Hardy’s averaging matrix H, whose row n averages the first n entries. So (Cb)ₙ = ∑ₖ≥ₙ bₖ/k, and ⟨a, Cb⟩ = ⟨Ha, b⟩ for nonnegative sequences a and b.

**Problem.** For q &gt; 1, take a nonnegative sequence b with finite q-norm, the qth root of the sum of its qth powers. The q-norm of Cb is at most q times the q-norm of b.

**How the definition helps.** The q-norm of Cb is the supremum of ⟨a, Cb⟩ over nonnegative a of unit p-norm, where 1/p + 1/q = 1, and transposing turns this into ⟨Ha, b⟩ (our own). Hardy’s inequality bounds the p-norm of Ha by q times that of a, and Hölder’s inequality finishes (our own). Truncation and a limit handle infinite sequences (our own).

**Wikipedia:** [Hardy's inequality](https://en.wikipedia.org/wiki/Hardy%27s_inequality). It says: “Its discrete version states that if a₁, a₂, a₃, … is a sequence of non-negative real numbers, then for every real number p &gt; 1 one has”

**Sources:**

- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### Threshold sums give the inequality for weak majorization

**Remember:** Equal-length real list x weakly majorizes y when x’s total excess ∑ max(xᵢ − c, 0) is at least y’s at every real threshold c.

*True by definition.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For equal-length real lists, x weakly majorizes y if at every threshold c the total excess ∑ max(xᵢ − c, 0) of x is at least that of y. This matches the usual test that compares the sums of the k largest entries.

**Problem.** If x weakly majorizes y, the sum of any increasing convex function’s values on x is at least the sum on y.

**How the definition helps.** On the list entries, every increasing convex function agrees with a constant plus nonnegative multiples of max(t − c, 0), and the threshold test compares each such term (our own). To see this, join its values at the entries of both lists by straight segments and extend it constantly to the left (our own). Placing the threshold between consecutive sorted entries gives the match with sorted sums (our own).

**Paper or page:** [Integral means of solutions of the one-dimensional Poisson equation with Robin boundary conditions](https://arxiv.org/abs/2312.12535). It says: “Under these assumptions, the following inequality holds φ(x₁) + ⋯ + φ(xₙ) ≤ φ(y₁) + ⋯ + φ(yₙ).”

**Sources:** none listed.

### A change of coordinates orders quasi-arithmetic means

**Remember:** For continuous strictly increasing f, the f-mean applies f to each input, takes a weighted average with weights ≥ 0 summing to 1, then applies f⁻¹.

*True by definition.* MSC 26E60 (Means), 26D15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let f be continuous and strictly increasing on an interval. The f-mean applies f to each input, takes a weighted average with nonnegative weights summing to one, then applies the inverse of f. So it is the ordinary weighted mean in the coordinate u = f(x).

**Problem.** Let f and g be continuous and strictly increasing on one interval. The f-mean never exceeds the g-mean for any finite weighted list exactly when g composed with the inverse of f is convex.

**How the definition helps.** In the coordinate u = f(x), applying the increasing g turns the comparison into Jensen’s inequality for h = g composed with the inverse of f (our own). Two-point lists show that the comparison forces h to be convex (our own). Conversely, induction extends the chord inequality of h to all finite weighted lists (our own).

**Wikipedia:** [Quasi-arithmetic mean](https://en.wikipedia.org/wiki/Quasi-arithmetic_mean). It says: “in order to ensure that an average of any finite (or infinite) subset of values within J will always correspond to a value in I.”

**Sources:**

- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### Averages of successive ratios give Maclaurin’s chain

**Remember:** For positive entries with S₀ = 1 and Sₖ averaging k-fold products, the kth Maclaurin mean is the geometric mean of Sⱼ/Sⱼ₋₁ for j ≤ k, or the kth root of Sₖ.

*True by definition.* MSC 26E60 (Means), 26D15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Let Sₖ be the average of all products of k distinct positive entries, with S₀ = 1. The kth Maclaurin mean is the geometric mean of the first k ratios Sⱼ/Sⱼ₋₁. It equals the kth root of Sₖ, a formula that extends it to nonnegative entries.

**Problem.** The Maclaurin means do not increase as k increases. They start at the arithmetic mean and end at the geometric mean.

**How the definition helps.** Newton’s inequalities make the ratios Sⱼ/Sⱼ₋₁ nonincreasing, and a geometric mean cannot rise when a smaller term joins it (our own). The first mean S₁ is the arithmetic mean, and the nth root of Sₙ is the geometric mean (our own). Continuity extends the chain to zero entries (our own).

**Wikipedia:** [Maclaurin's inequality](https://en.wikipedia.org/wiki/Maclaurin%27s_inequality). It says: “Maclaurin's inequality can be proved using Newton's inequalities or a generalised version of Bernoulli's inequality.”

**Sources:**

- [G. H. Hardy, J. E. Littlewood and G. Pólya, Inequalities, 2nd ed. (1952).](https://books.google.com/books?vid=ISBN9780521358804)

### Eudoxus reals multiply by composition, so multiplication is associative for free

**Remember:** A Eudoxus real is a bounded-difference class of almost homomorphisms f : ℤ → ℤ with f(m + n) − f(m) − f(n) bounded, multiplied by composition.

*True by definition.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 12J15. arXiv math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An almost homomorphism is a map f from ℤ to ℤ with f(m + n) − f(m) − f(n) bounded over all integers m, n. A Eudoxus real is a class of almost homomorphisms whose differences are bounded, and two classes multiply by composing representatives.

**Problem.** Multiplication of Eudoxus reals is associative.

**How the definition helps.** Composition of functions is associative, so associativity holds already for representatives (our own). The work goes into showing that composition respects bounded differences (our own).

**nLab:** [Eudoxus real number](https://ncatlab.org/nlab/show/Eudoxus+real+number). It says: “becomes a commutative ring whose addition and multiplication are descended from + and ∘ on AL(ℤ).”

**Sources:** none listed.

### Two-sided Dedekind cuts put a rational between any two ordered reals

**Remember:** A two-sided Dedekind cut pairs nonempty open rational rays L &lt; U where a &lt; b gives a ∈ L or b ∈ U, with x &lt; y when Uₓ ∩ Lᵧ ≠ ∅.

*True by definition.* MSC 26A03 (Foundations: limits and generalizations, elementary topology of the line), 03F60. arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A two-sided Dedekind cut is a pair of nonempty sets of rationals: a downward closed L with no greatest member, and an upward closed U with no least member. Every member of L lies below every member of U, and for rationals a &lt; b, either a ∈ L or b ∈ U. Set x &lt; y when Uₓ and Lᵧ share a rational.

**Problem.** If x &lt; y are real numbers, then a rational number lies strictly between them.

**How the definition helps.** A rational q in both Uₓ and Lᵧ lies between x and y (our own). Since Uₓ has no least member, it contains a rational below q, so x &lt; q; in the same way, q &lt; y (our own).

**nLab:** [Dedekind cut](https://ncatlab.org/nlab/show/Dedekind+cut). It says: “We define x &lt; y to mean that there exists a rational number a such that x &lt; a &lt; y”

**Sources:** none listed.

### Scaling ratios invert growth indices

**Remember:** A positive measurable function f on a half-line varies regularly with index ρ when f(ax)/f(x) → a<sup>ρ</sup> as x → ∞ for every a &gt; 0.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 26A12 (Rate of growth of functions, orders of infinity, slowly varying functions). arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A positive measurable function f on a half-line varies regularly with index ρ if, for every a &gt; 0, the ratio f(ax)/f(x) tends to a<sup>ρ</sup> as x → ∞. So stretching the input by a stretches the output by about a<sup>ρ</sup>.

**Problem.** If a positive, continuous, strictly increasing function varies regularly with index ρ &gt; 0, its inverse varies regularly with index 1/ρ.

**How the definition helps.** Read backwards, the definition says that multiplying the output by a needs an input stretch of about a<sup>(1/ρ)</sup> (our own). For b &lt; a<sup>(1/ρ)</sup> &lt; c, it gives f(bx) &lt; a·f(x) &lt; f(cx) for large x, and f takes every large value, so the inverse ratio lies between b and c (our own). Letting b and c approach a<sup>(1/ρ)</sup> gives the limit (our own).

**Wikipedia:** [Slowly varying function](https://en.wikipedia.org/wiki/Slowly_varying_function). It says: “Similarly, a regularly varying function is a function of a real variable whose behaviour at infinity is similar to the behaviour of a power law function”

**Sources:** none listed.

### Dini continuity gives pointwise Fourier convergence

**Remember:** A function f is Dini continuous at x when ω(r)/r has finite integral near 0 for ω(r) = sup \|f(y) − f(x)\| over \|y − x\| ≤ r.

*Rules out counterexamples.* MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable), 42A20. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let ω(r) be the supremum of \|f(y) − f(x)\| over points y within distance r of x. Then f is Dini continuous at x if ω(r)/r has finite integral near zero, so the slope (f(x + t) − f(x))/t is integrable near t = 0.

**Problem.** The Fourier series of an integrable periodic function converges to its value at every point where it is Dini continuous.

**How the definition helps.** The Fourier error at x integrates roughly this slope against sin((n + ½)t), and Dini continuity makes it integrable (our own). The Riemann–Lebesgue lemma then sends the integral to zero (our own). Mere continuity is not enough: du Bois-Reymond gave a continuous periodic function whose Fourier series diverges at a point (our own).

**Wikipedia:** [Dini test](https://en.wikipedia.org/wiki/Dini_test). It says: “Then the Fourier series of f converges at t to f(t).”

**Sources:** none listed.

### Everywhere approximate continuity gives intermediate values

**Remember:** A measurable real f is approximately continuous at x when for each ε &gt; 0, the fraction of \[x − h, x + h\] with \|f − f(x)\| &gt; ε tends to 0 as h → 0.

*Rules out counterexamples.* MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable), 26A24. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A measurable real function f is approximately continuous at x if the following holds for each ε &gt; 0. As h → 0, the fraction of \[x − h, x + h\] where f differs from f(x) by more than ε tends to zero.

**Problem.** A real function approximately continuous at every point of an open interval takes every value between any two of its values.

**How the definition helps.** Everywhere approximate continuity makes a bounded function the derivative of its indefinite integral, and Darboux’s theorem gives derivatives every intermediate value (our own). For an unbounded function, first apply arctangent, which keeps approximate continuity (our own). A step from zero to one is approximately continuous except at the jump, and it skips values (our own).

**Wikipedia:** [Approximately continuous function](https://en.wikipedia.org/wiki/Approximately_continuous_function). It says: “when f is essentially bounded, its points of approximate continuity coincide with its Lebesgue points.”

**Sources:** none listed.

### Uniform continuity with infinitesimals gives a short Heine–Cantor proof

**Remember:** A function f on I is uniformly continuous when its hyperreal extension f\* sends any two infinitely close points of I\* to infinitely close values.

*True by definition. Confidence: medium.* MSC 26A15 (Continuity and related questions (modulus of continuity, semicontinuity, discontinuities, etc.) for real functions in one variable), 26E35. arXiv math.CA, math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Nonstandard analysis extends f on I to f\* on I\*, the hyperreal points of I, and calls two points infinitely close if their difference is infinitesimal. Then f is uniformly continuous on I if f\* sends any two infinitely close points of I\* to infinitely close values. Plain continuity asks this only when one of the two points is real.

**Problem.** Every continuous function on a closed bounded interval is uniformly continuous.

**How the definition helps.** On a closed bounded interval, every hyperreal point is infinitely close to a real point of the interval, its standard part, so the uniform test reduces to the plain one (our own). Infinitely close x and y share a standard part s, and continuity at s makes f\*(x) and f\*(y) both infinitely close to f(s) (our own).

**Wikipedia:** [Nonstandard calculus](https://en.wikipedia.org/wiki/Nonstandard_calculus), [Uniform continuity](https://en.wikipedia.org/wiki/Uniform_continuity). It says: “The fact that a continuous function on a compact interval I is necessarily uniformly continuous (the Heine–Cantor theorem) admits a succinct hyperreal proof.”

**Sources:**

- [Abraham Robinson, Non-standard analysis, Indagationes Mathematicae (Proceedings) 64 (1961)](https://doi.org/10.1016/S1385-7258(61)50044-3)

### Baire-one functions have dense continuity points

**Remember:** A real function is of Baire class one when it is the pointwise limit of a sequence of continuous functions.

*Makes the theorem clean to state or prove.* MSC 26A21 (Classification of real functions; Baire classification of sets and functions), 26A15. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A real function is of Baire class one if it is the pointwise limit of a sequence of continuous functions.

**Problem.** Every Baire class one real function on the real line is continuous on a dense set of points.

**How the definition helps.** Baire’s theorem finds, in every interval, a subinterval where the tail terms stay within ε of each other, so the limit stays within ε of one continuous term there (our own). Shrinking that subinterval bounds the oscillation of the limit by 3ε, so small oscillation holds on a dense open set (our own). Intersecting these sets for ε = 1/n gives a dense set of continuity points, again by Baire’s theorem (our own).

**Wikipedia:** [Baire function](https://en.wikipedia.org/wiki/Baire_function). It says: “the pointwise limit of a sequence of Baire class 0 functions.”

**Sources:** none listed.

### Dini derivatives exist for every function, so Denjoy–Young–Saks needs no hypothesis

**Remember:** The four Dini derivatives of f at t are the one-sided limsup and liminf of (f(t + h) − f(t))/h as h → 0⁺ or 0⁻, allowing ±∞.

*Makes the theorem clean to state or prove.* MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems), 26A27. arXiv math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The four Dini derivatives of f at t are the upper and lower limits of the slope (f(t + h) − f(t))/h, with ±∞ allowed. Two take h to zero from the right, and two from the left. Unlike the derivative, they exist at every interior point.

**Problem.** Almost everywhere on an interval, a real function has a finite derivative, or both upper Dini derivatives are +∞ and both lower ones are −∞. Otherwise one upper derivative equals the lower one from the opposite side and is finite, while the other upper is +∞ and the other lower is −∞.

**How the definition helps.** Because the four Dini derivatives exist for every function, the theorem needs no hypothesis on f (our own). The Denjoy–Young–Saks theorem does the work of limiting their patterns outside a null set (our own).

**Wikipedia:** [Dini derivative](https://en.wikipedia.org/wiki/Dini_derivative), [Denjoy–Young–Saks theorem](https://en.wikipedia.org/wiki/Denjoy%E2%80%93Young%E2%80%93Saks_theorem). It says: “The functions are defined in terms of the infimum and supremum in order to make the Dini derivatives as "bullet proof" as possible, so that the Dini derivatives are well-defined for almost all functions”

**Sources:**

- [Grace Chisholm Young, On the derivates of a function, Proceedings of the London Mathematical Society 15 (1917) 360–384](https://doi.org/10.1112/plms/s2-15.1.360)

### The Lebesgue point condition makes the indefinite integral differentiable there

**Remember:** A point x is a Lebesgue point of locally integrable f when the average of \|f − f(x)\| over \[x − h, x + h\] tends to 0 as h → 0.

*True by definition. Confidence: medium.* MSC 26A24 (Differentiation (real functions of one variable): general theory, generalized derivatives, mean value theorems), 28A15. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A point x is a Lebesgue point of a locally integrable f if the average of \|f − f(x)\| over \[x − h, x + h\] tends to zero as h → 0. This weakens continuity at x but still controls averages of f near x, which is what difference quotients of its integral are (our own).

**Problem.** Let F(x) be the integral of f from a to x. Then F′(x) = f(x) at every Lebesgue point x of f inside the interval.

**How the definition helps.** The difference quotient of F at x minus f(x) is an average of f − f(x) over an interval of length \|h\|, at most twice the average of \|f − f(x)\| over \[x − \|h\|, x + \|h\|\] (our own). At a Lebesgue point this tends to zero. The Lebesgue differentiation theorem makes almost every point a Lebesgue point.

**Wikipedia:** [Lebesgue differentiation theorem](https://en.wikipedia.org/wiki/Lebesgue_differentiation_theorem). It says: “The points x for which this is true are called the Lebesgue points of f.”

**Sources:** none listed.

### Clock changes preserve fractional composition

**Remember:** For a C¹ clock ψ with ψ′ &gt; 0 on \[a, b\] and α &gt; 0, the ψ-fractional integral of order α integrates f(s)ψ′(s)(ψ(t) − ψ(s))ᵅ⁻¹/Γ(α) on \[a, t\].

*True by definition.* MSC 26A33 (Fractional derivatives and integrals), 45D05. arXiv math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Fix a clock ψ on \[a, b\], continuously differentiable with ψ′ &gt; 0. For α &gt; 0, the integral of order α for ψ integrates f(s) from a to t against ψ′(s)(ψ(t) − ψ(s))ᵅ⁻¹/Γ(α). With ψ(s) = s it is the usual Riemann–Liouville fractional integral of order α.

**Problem.** On continuous inputs, applying these integrals successively with positive orders α and β gives the integral of order α + β for the same clock.

**How the definition helps.** Substituting u = ψ(s) turns each operator into the usual fractional integral with lower endpoint ψ(a), so the usual composition law transfers (our own). That law combines the two power kernels by the beta integral.

**Wikipedia:** [Riemann–Liouville integral](https://en.wikipedia.org/wiki/Riemann%E2%80%93Liouville_integral). It says: “the latter of which is a semigroup property.”

**Paper or page:** [Existence and Ulam-Hyers Mittag-Leffler stability of ψ-Hilfer fractional functional integrodifferential equation](https://arxiv.org/abs/2001.01567v1). It says: “Then, we have the following semigroup property given by \\(I\_{a<sup>+</sup>}<sup>\\alpha ,\\psi </sup>I\_{a<sup>+</sup>}<sup>\\beta ,\\psi </sup>(\\cdot )=I\_{a<sup>+</sup>}<sup>\\alpha +\\beta ,\\psi </sup>(\\cdot )\\)”

**Sources:** none listed.

### Gamma normalization adds fractional orders

**Remember:** For α &gt; 0, fractional integration of order α convolves f on \[0, t\] with the gamma-normalized kernel tᵅ⁻¹/Γ(α).

*True by definition.* MSC 26A33 (Fractional derivatives and integrals), 44A35. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For α &gt; 0, integration of order α convolves f on \[0, t\] with the kernel tᵅ⁻¹/Γ(α), where Γ is the gamma function. That is, it sends f to the function t ↦ ∫₀ᵗ (t − s)ᵅ⁻¹ f(s) ds / Γ(α).

**Problem.** Take an integrable input on \[0,T\] and positive orders α and β. Integrating successively gives integration of order α + β almost everywhere.

**How the definition helps.** Convolving the powers tᵅ⁻¹ and tᵝ⁻¹ gives tᵅ⁺ᵝ⁻¹ times the beta integral Γ(α)Γ(β)/Γ(α + β), so dividing by Γ(α)Γ(β) leaves exactly the kernel of order α + β (our own). Substituting s = tu reduces the convolution to this integral on \[0, 1\] (our own).

**Paper or page:** [An extension of the Cartwright-McMullen theorem in fractional calculus for the smooth Stieltjes case](https://arxiv.org/abs/2309.07148v1). It says: “The Index Law holds. That is, $J<sub>a<sup>+</sup></sub><sup>\\alpha </sup> \\circ J<sub>a<sup>+</sup></sub><sup>\\beta </sup>=J<sub>a<sup>+</sup></sub><sup>\\alpha +\\beta </sup>$ for all $\\alpha ,\\beta &gt; 0$.”

**Sources:** none listed.

### Half integration squares to integration

**Remember:** On L²(\[0, 1\]), half integration maps f to x ↦ ∫₀ˣ f(s)/√(π(x − s)) ds.

*True by definition.* MSC 26A33 (Fractional derivatives and integrals), 45P05. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** On L²(\[0, 1\]), half integration sends f to the function whose value at x is the integral of f(s)/√(π(x − s)) from zero to x.

**Problem.** Applying this operator twice gives ordinary integration from zero to x.

**How the definition helps.** Applying the operator twice convolves the kernel 1/√(πx) with itself, after exchanging the two integrals (our own). Rescaling the inner interval to \[0, 1\] gives (1/π)∫₀¹ ds/√(s(1 − s)) = 1, the kernel of ordinary integration (our own).

**Wikipedia:** [Riemann–Liouville integral](https://en.wikipedia.org/wiki/Riemann%E2%80%93Liouville_integral). It says: “the latter of which is a semigroup property.”

**Paper or page:** [Square roots of some classical operators](https://arxiv.org/abs/2109.13688v1). It says: “The operators ±Y are the only two square roots of V.”

**Sources:** none listed.

### Free tags turn gauge Riemann sums into the Lebesgue integral

**Remember:** The McShane integral is the gauge integral on \[a, b\] with free tags tⱼ ∈ \[a, b\], requiring each interval Iⱼ to lie within δ(tⱼ) of tⱼ.

*Makes the theorem clean to state or prove.* MSC 26A39 (Denjoy and Perron integrals, other special integrals), 28A25. arXiv math.CA. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The McShane integral is a gauge integral with free tags: each tag tⱼ may lie anywhere in \[a, b\], not only in its interval Iⱼ. For a gauge δ, which is a positive function on \[a, b\], a partition is fine if each Iⱼ lies within δ(tⱼ) of tⱼ. The integral is S if, for every ε &gt; 0, some δ makes every fine sum ∑ f(tⱼ)·length(Iⱼ) differ from S by less than ε.

**Problem.** A function on \[a, b\] is McShane integrable exactly when it is Lebesgue integrable, with the same integral.

**How the definition helps.** Freeing the tags forces absolute integrability, which is what the Lebesgue integral requires (our own). The McShane–Lebesgue equivalence theorem proves that the two integrals agree (our own).

**Wikipedia:** [McShane integral](https://en.wikipedia.org/wiki/McShane_integral). It says: “The fact that the tags are allowed to be outside the subintervals is why the partition is called free. It's also the only difference between the definitions of the Henstock-Kurzweil integral and the McShane integral.”

**Sources:**

- [E. J. McShane, A unified theory of integration, The American Mathematical Monthly 80 (1973) 349–359](https://doi.org/10.1080/00029890.1973.11993291)

### Stieltjes integrals describe every continuous linear functional on C\[0, 1\]

**Remember:** The Riemann–Stieltjes integral of f against g is the mesh-to-zero limit of ∑ f(cᵢ)(g(xᵢ) − g(xᵢ₋₁)) for tags cᵢ ∈ \[xᵢ₋₁, xᵢ\].

*Makes the theorem clean to state or prove.* MSC 26A42 (Integrals of Riemann, Stieltjes and Lebesgue type), 28C05. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Riemann–Stieltjes integral of f against g weighs each piece \[xᵢ₋₁, xᵢ\] of a partition by g(xᵢ) − g(xᵢ₋₁) instead of its length. It is the limit of ∑ f(cᵢ)(g(xᵢ) − g(xᵢ₋₁)), for any tags cᵢ in the pieces, as the longest piece shrinks to zero.

**Problem.** Every continuous linear functional A on real C\[0,1\] with its supremum norm satisfies A(f) = ∫ f dα for some α of bounded variation.

**How the definition helps.** Increments of g can encode point masses, through jumps, and spread-out mass in one formula (our own). Riesz’s representation theorem supplies an integrator α of bounded variation for each continuous linear functional.

**Wikipedia:** [Riesz–Markov–Kakutani representation theorem](https://en.wikipedia.org/wiki/Riesz%E2%80%93Markov%E2%80%93Kakutani_representation_theorem), [Riemann–Stieltjes integral](https://en.wikipedia.org/wiki/Riemann%E2%80%93Stieltjes_integral). It says: “The Riemann–Stieltjes integral appears in the original formulation of F. Riesz's theorem which represents the dual space of the Banach space C\[a,b\] of continuous functions in an interval \[a,b\] as Riemann–Stieltjes integrals against functions of bounded variation.”

**Sources:**

- [T. J. Stieltjes, Recherches sur les fractions continues, Annales de la Faculté des sciences de Toulouse 8 (1894)](https://doi.org/10.5802/afst.108)

### A variation clock gives compactness

**Remember:** For a continuous curve on \[a, b\] of finite length L and prefix length ℓ(t), its variation clock is s(t) = (t − a + ℓ(t))/(b − a + L).

*Makes the theorem clean to state or prove.* MSC 26A45 (Functions of bounded variation, generalizations), 26B12. arXiv math.CA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Take a continuous curve in ℝⁿ on \[a, b\] with finite length L, and let ℓ(t) be its length up to time t. Its variation clock is s(t) = (t − a + ℓ(t))/(b − a + L), which rises strictly from zero to one.

**Problem.** Suppose a sequence of such curves has bounded lengths and bounded starting points. Reparametrized by their variation clocks, some subsequence converges uniformly on \[0, 1\].

**How the definition helps.** In its variation clock, a curve is Lipschitz with constant b − a + L, because it moves at most ℓ(t₂) − ℓ(t₁) between two times (our own). Bounded lengths give the reparametrized curves a common Lipschitz constant, and bounded starting points keep them in one compact ball (our own). The Arzelà–Ascoli theorem then gives a uniformly convergent subsequence (our own).

**Paper or page:** [On the relaxation of polyconvex functionals with linear growth under strict convergence in BV](https://arxiv.org/abs/2508.11041v1). It says: “are Lipschitz continuous with uniformly bounded Lipschitz constants”

**Sources:** none listed.

### Continuity removes exponential jump terms

**Remember:** Locally bounded variation bounds total increments on compact intervals, giving a Stieltjes measure df with df((a, b\]) = f(b) − f(a) when f is right-continuous.

*Rules out counterexamples.* MSC 26A45 (Functions of bounded variation, generalizations), 26A24. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function of locally bounded variation, one whose sums of absolute increments stay bounded on each compact interval, has a signed Stieltjes measure df. For right-continuous f, df gives (a, b\] the mass f(b) − f(a). A jump puts mass at one point, so continuity means df has no point masses.

**Problem.** For continuous f of locally bounded variation, d(exp f) = exp(f) df.

**How the definition helps.** Without jumps, every increment on a fine partition is small, so each change of exp(f) equals exp(f) times the change of f up to an error quadratic in the increment (our own). The total error is at most a constant times the largest increment times the total variation, which tends to zero (our own). For a right-continuous jump from zero to one, the two sides give masses e − 1 and e (our own).

**Paper or page:** [Semiclassical estimates for measure potentials on the real line](https://arxiv.org/abs/2303.17722v2). It says: “Then, as measures on a bounded Borel set of ℝ, d(eᶠ) = eᶠ df.”

**Sources:** none listed.

### Absolute continuity as an indefinite integral makes zero derivative force constancy

**Remember:** A function f on \[a, b\] is absolutely continuous when it is an indefinite integral f(x) = f(a) + ∫ₐˣ g(t) dt for some Lebesgue integrable g.

*True by definition. Confidence: medium.* MSC 26A46 (Absolutely continuous real functions in one variable), 26A42. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function f on \[a, b\] is absolutely continuous if it is an indefinite integral: f(x) = f(a) + ∫ₐˣ g(t) dt on \[a, b\] for some Lebesgue integrable g.

**Problem.** If f is absolutely continuous on \[a, b\] and f′ = 0 almost everywhere, then f is constant. Almost everywhere means outside a set of length zero.

**How the definition helps.** The Lebesgue differentiation theorem gives g = f′ = 0 almost everywhere, so every integral of g vanishes and f(x) = f(a) (our own). The fundamental theorem for the Lebesgue integral shows that this definition agrees with the usual one by sums over small intervals.

**nLab:** [absolutely continuous function](https://ncatlab.org/nlab/show/absolutely+continuous+function). It says: “That the next definition is equivalent is the fundamental theorem of calculus for the Lebesgue integral on the real line.”

**Sources:** none listed.

### Defining absolute continuity by indefinite integrals reduces the fundamental theorem to differentiation

**Remember:** A function f on \[a, b\] is absolutely continuous when f(x) = f(a) + ∫ₐˣ g(t) dt for a Lebesgue integrable density g.

*True by definition. Confidence: medium.* MSC 26A46 (Absolutely continuous real functions in one variable), 26A36. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A function f on \[a, b\] is absolutely continuous if it is an indefinite integral: f(x) = f(a) + ∫ₐˣ g(t) dt on \[a, b\] for some Lebesgue integrable g.

**Problem.** An absolutely continuous function f on \[a, b\] is differentiable almost everywhere, and f(x) = f(a) + ∫ₐˣ f′ for all x.

**How the definition helps.** The definition already supplies a density g, so only g = f′ almost everywhere remains, and the Lebesgue differentiation theorem gives it (our own). The real work moves into showing that this integral form agrees with the usual definition by sums over small intervals, which Wikipedia lists as equivalent.

**Wikipedia:** [Absolute continuity](https://en.wikipedia.org/wiki/Absolute_continuity). It says: “there exists a Lebesgue integrable function g on \[a,b\] such that f(x) = f(a) + ∫ₐˣ g(t) dt for all x in \[a,b\].”

**Sources:** none listed.

### Weak derivatives determine continuous representatives

**Remember:** An integrable g on (a, b) is the weak derivative of an integrable f when ∫fφ′ = −∫gφ for every compactly supported smooth φ on (a, b).

*Makes the theorem clean to state or prove.* MSC 26A46 (Absolutely continuous real functions in one variable). arXiv math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** On (a, b), an integrable g is the weak derivative of an integrable f if ∫fφ′ = −∫gφ for every smooth φ with compact support in (a, b). This is the integration by parts formula, taken as the definition.

**Problem.** Let f be an integrable real function on a bounded interval with an integrable weak derivative. Then exactly one absolutely continuous function on the closed interval equals f almost everywhere.

**How the definition helps.** The indefinite integral G of g has weak derivative g, so f − G has weak derivative zero (our own). A function with weak derivative zero on an interval is constant almost everywhere, so f agrees almost everywhere with a constant plus G (our own). That function is absolutely continuous on \[a, b\], and continuity makes it the only such function (our own).

**Wikipedia:** [Absolute continuity](https://en.wikipedia.org/wiki/Absolute_continuity). It says: “it coincides almost everywhere with an absolutely continuous function”

**Sources:** none listed.

### Absolute monotonicity forces analyticity

**Remember:** A smooth real function is absolutely monotone on an interval when it and all its derivatives are nonnegative there.

*Rules out counterexamples.* MSC 26A48 (Monotonic functions, generalizations), 26E05. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A smooth real function is absolutely monotone on an interval if it and all its derivatives are nonnegative there.

**Problem.** Every absolutely monotone function on an open interval is real analytic there. That means its Taylor series equals the function near each point.

**How the definition helps.** All derivatives are nonnegative, so every Taylor partial sum at x is at most the value f(y) at any point y to the right of x (our own). Bernstein’s theorem uses these bounds to show that the Taylor remainder tends to zero. The function equal to exp(−1/x) for x &gt; 0 and zero elsewhere is smooth and nondecreasing, but its Taylor series at zero vanishes (our own).

**Wikipedia:** [Absolutely and completely monotonic functions and sequences](https://en.wikipedia.org/wiki/Absolutely_and_completely_monotonic_functions_and_sequences). It says: “A function that is absolutely monotonic on the open interval (a,b) can be extended to an analytic function on the open disk”

**Sources:** none listed.

### Completely monotone as a Laplace transform makes derivative signs alternate

**Remember:** A function f is completely monotone when f(x) = ∫ exp(−xt) dμ(t) is finite for all x &gt; 0 for some positive Borel measure μ on \[0, ∞).

*True by definition. Confidence: medium.* MSC 26A48 (Monotonic functions, generalizations), 44A10. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Call f completely monotone if f(x) = ∫ exp(−xt) dμ(t) for one positive Borel measure μ on \[0, ∞), with the integral finite for every x &gt; 0. So f is a mixture of the decaying exponentials exp(−xt), whose nth derivatives have sign (−1)ⁿ.

**Problem.** Every completely monotone function f is smooth on (0, ∞), and (−1)ⁿf⁽ⁿ⁾(x) ≥ 0 for every n and every x &gt; 0.

**How the definition helps.** Differentiating under the integral gives (−1)ⁿf⁽ⁿ⁾(x) = ∫ tⁿexp(−xt) dμ(t) ≥ 0 (our own). Near x₀ &gt; 0, a constant times exp(−x₀t/2) dominates each integrand, so dominated convergence justifies this (our own). Bernstein’s theorem gives the converse (our own).

**Wikipedia:** [Bernstein's theorem on monotone functions](https://en.wikipedia.org/wiki/Bernstein%27s_theorem_on_monotone_functions). It says: “it is the Laplace transform of a positive Borel measure”

**Sources:**

- [Serge Bernstein, Sur les fonctions absolument monotones, Acta Mathematica 52 (1929), 1–66.](https://doi.org/10.1007/BF02592679)

### Affine minorants prove conditional Jensen

**Remember:** An affine minorant of a function is a line lying below it, and a finite function on ℝ is convex when it is the supremum of countably many such lines.

*True by definition.* MSC 26A51 (Convexity of real functions in one variable, generalizations), 28A25. arXiv math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** An affine minorant of a function is a straight line that lies below it. Call a finite function on the line convex if it is the supremum of countably many affine minorants. This is equivalent to the usual chord condition.

**Problem.** Let X and f(X) be integrable, with f finite and convex on the line. For every σ-algebra 𝒢 of events, f(E\[X \| 𝒢\]) ≤ E\[f(X) \| 𝒢\] with probability one, where E\[· \| 𝒢\] is the conditional mean.

**How the definition helps.** Conditional expectation commutes with each affine minorant ℓ, so ℓ(E\[X \| 𝒢\]) = E\[ℓ(X) \| 𝒢\] ≤ E\[f(X) \| 𝒢\] almost surely (our own). With countably many ℓ, the null sets combine into one, and taking the supremum gives the claim (our own). Supporting lines at rational points suffice, by continuity of f and local bounds on their slopes (our own).

**Paper or page:** [Conditional Jensen's Inequality](https://proofwiki.org/wiki/Conditional_Jensen's_Inequality). It says: “f(E\[X \| 𝒢\]) ≤ E\[f(X) \| 𝒢\]”

**Sources:** none listed.

### Whitney compatibility excludes impossible slopes

**Remember:** A first-order Whitney jet on a closed Euclidean set pairs f(x) with continuous slope p(x) so \|f(y) − f(x) − p(x)·(y − x)\|/‖y − x‖ → 0 uniformly on compacta.

*Rules out counterexamples.* MSC 26B05 (Continuity and differentiation questions). arXiv math.CA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A first-order Whitney jet on a closed set in Euclidean space gives each point a value f(x) and a continuous slope vector p(x) that agree to first order. That is, on each compact subset, \|f(y) − f(x) − p(x)·(y − x)\|/‖y − x‖ tends to zero uniformly as distinct points approach each other.

**Problem.** A first-order Whitney jet on a closed subset of Euclidean space extends to a continuously differentiable function with the prescribed values and slopes.

**How the definition helps.** Whitney’s extension theorem shows that this compatibility is all an extension needs, by gluing local Taylor polynomials off the closed set (our own). It rules out, for example, value zero and slope one on {0, 1, ½, ⅓, …}, since along that sequence the slope at zero would have to be zero (our own).

**Wikipedia:** [Whitney extension theorem](https://en.wikipedia.org/wiki/Whitney_extension_theorem). It says: “it is possible to extend a given function of A in such a way as to have prescribed derivatives”

**Sources:**

- [Hassler Whitney, Analytic extensions of differentiable functions defined in closed sets (1934)](https://doi.org/10.1090/S0002-9947-1934-1501735-3)

### Null-set preservation prevents uncounted area

**Remember:** Map f has Lusin’s property N when it preserves Lebesgue null sets, and approximate derivative A at x satisfies f(x + h) − f(x) − Ah = o(‖h‖) as h → 0 in a set of density 1 at 0.

*Rules out counterexamples.* MSC 26B15 (Integration of real functions of several variables: length, area, volume), 26B05. arXiv math.CA. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A map f has Lusin’s property N if it sends every Lebesgue null set to a null set. An approximate derivative at x is a linear map A with f(x + h) − f(x) − Ah = o(‖h‖) as h → 0 through a set of density one at zero.

**Problem.** Let f map an open subset of ℝⁿ to ℝⁿ, with an approximate derivative almost everywhere and property N. Then the integral of the absolute determinant of that derivative equals the integral, over target points, of the number of preimages.

**How the definition helps.** Property N stops the null set where f has no approximate derivative from carrying any image area, so only the differentiable pieces count (our own). Federer’s area theorem gives the formula on those pieces (our own). The Cantor function lacks property N: it has derivative zero almost everywhere but maps the null Cantor set onto the unit interval (our own).

**Paper or page:** [Local L¹-convergence of Jacobians of Sobolev homeomorphisms via area formula](https://arxiv.org/abs/2501.11106v2). It says: “If f satisfies the Lusin condition (N), then for any measurable function”

**Sources:** none listed.

### Averaging gradients gives a center that splits expected Bregman divergence exactly

**Remember:** For strictly convex differentiable F, Bregman divergence D(s‖x) is F's gap from its x-tangent at s, and X's center x\* has ∇F(x\*) = E\[∇F(X)\].

*True by definition.* MSC 26B25 (Convexity of real functions of several variables, generalizations), 62C05. arXiv cs.LG, stat.ML. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let F be differentiable and strictly convex on an open convex set. The Bregman divergence D(s‖x) = F(s) − F(x) − ⟨∇F(x), s − x⟩ is the gap at s between F and its tangent at x. The center of a random X is the point x\* whose gradient is the mean gradient, ∇F(x\*) = E\[∇F(X)\], when such a point exists.

**Problem.** If x\* exists and the expectations are finite, then E\[D(s‖X)\] = D(s‖x\*) + E\[D(x\*‖X)\] for every s. This gives a bias–variance decomposition for squared error and for the log loss of exponential families.

**How the definition helps.** The difference D(s‖X) − D(x\*‖X) equals F(s) − F(x\*) − ⟨∇F(X), s − x\*⟩, which is affine in ∇F(X) (our own). Taking expectations replaces ∇F(X) by its mean ∇F(x\*), which gives exactly D(s‖x\*) (our own).

**Paper or page:** [A Generalized Bias-Variance Decomposition for Bregman Divergences](https://arxiv.org/abs/2511.08789v1). It says: “Let F : 𝒮 → ℝ be a strictly convex differentiable function, and X be a random variable on 𝒮. Then for any point s ∈ 𝒮, the expected Bregman divergences have the following exact decomposition: 𝔼\[D<sub>F</sub>\[s\|\|X\]\] = D<sub>F</sub>\[s\|\|x\*\] + 𝔼\[D<sub>F</sub>\[x\*\|\|X\]\], where x\* = argmin<sub>z</sub> 𝔼\[D<sub>F</sub>\[z\|\|X\]\]”

**Sources:**

- [David Pfau, A Generalized Bias-Variance Decomposition for Bregman Divergences, arXiv:2511.08789v1 (2025)](https://arxiv.org/abs/2511.08789v1)

### Besides ±∞, only proper closed convex functions equal their biconjugate

**Remember:** Proper means never −∞ and finite somewhere, lower semicontinuous means closed {f ≤ c}, and biconjugate f\*\* is the supremum of continuous affine functions below f.

*Rules out counterexamples.* MSC 26B25 (Convexity of real functions of several variables, generalizations), 49N15. arXiv math.OC, math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** An extended real function f is proper if it never takes −∞ and is finite somewhere. It is lower semicontinuous if each set {x : f(x) ≤ c} is closed. Its biconjugate f\*\* is the supremum of the continuous affine functions below f, which equals the conjugate of the conjugate of f (our own).

**Problem.** On a Hausdorff locally convex space, every extended real function satisfies f\*\* ≤ f, using the continuous dual. Equality holds exactly for proper lower semicontinuous convex functions and the two constant functions +∞ and −∞.

**How the definition helps.** The biconjugate is a supremum of functions below f, so f\*\* ≤ f (our own). A supremum of continuous affine functions is convex and lower semicontinuous, and it is proper unless it is identically +∞ or −∞ (our own). Fenchel–Moreau separation shows that every proper lower semicontinuous convex f is recovered this way (our own). If f takes the value −∞, no affine function lies below it, so f\*\* is identically −∞ (our own).

**Wikipedia:** [Fenchel–Moreau theorem](https://en.wikipedia.org/wiki/Fenchel%E2%80%93Moreau_theorem), [Proper convex function](https://en.wikipedia.org/wiki/Proper_convex_function). It says: “a proper convex function is an extended real-valued convex function with a non-empty domain, that never takes on the value −∞ and also is not identically equal to +∞.”

**Sources:**

- [W. Fenchel, On conjugate convex functions, Canadian Journal of Mathematics 1 (1949)](https://doi.org/10.4153/CJM-1949-007-x)
- [J. J. Moreau, Proximité et dualité dans un espace hilbertien, Bulletin de la Société Mathématique de France 93 (1965)](https://doi.org/10.24033/bsmf.1625)

### Curvature bounds survive limits

**Remember:** For K ≥ 0, a function on a convex domain is K-semiconcave if subtracting K‖x‖²/2 leaves a concave function.

*True by definition.* MSC 26B25 (Convexity of real functions of several variables, generalizations). arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For K ≥ 0, a function on a convex domain is K-semiconcave if subtracting K‖x‖²/2 leaves a concave function. This bounds second derivatives above by K without asking that they exist.

**Problem.** A uniform limit of functions with the same semiconcavity constant K is K-semiconcave.

**How the definition helps.** After subtracting the same quadratic, each function satisfies the concavity inequality, and such pointwise inequalities pass to uniform limits (our own). For twice differentiable functions, the definition means that every second derivative along a unit direction is at most K (our own).

**Paper or page:** [Global propagation of singularities for magnetic mechanical systems](https://arxiv.org/abs/2509.13433v1). It says: “then ψ is K-semiconcave.”

**Sources:** none listed.

### Log-concavity survives integration

**Remember:** A nonnegative function F is log-concave when F((1 − λ)x + λy) ≥ F(x)<sup>(1−λ)</sup>·F(y)<sup>λ</sup> for every λ ∈ (0, 1).

*Makes the theorem clean to state or prove.* MSC 26B25 (Convexity of real functions of several variables, generalizations), 26D15. arXiv math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A nonnegative function F is log-concave if F((1 − λ)x + λy) ≥ F(x)<sup>(1−λ)</sup>·F(y)<sup>λ</sup> for every λ strictly between zero and one. Unlike asking that log F be concave, this allows zeros.

**Problem.** Let F be a nonnegative measurable log-concave function on a product of Euclidean spaces, with finite integrals over all second-variable slices. Integrating over the second variable gives a log-concave function of the first.

**How the definition helps.** On slices, log-concavity says the middle slice is at least the geometric mean of the two end slices at matching points, which is the hypothesis of the Prékopa–Leindler inequality (our own). That inequality gives the same bound for their integrals (our own).

**Wikipedia:** [Logarithmically concave function](https://en.wikipedia.org/wiki/Logarithmically_concave_function). It says: “is log-concave (see Prékopa–Leindler inequality).”

**Sources:** none listed.

### Strict epigraphs make partial minimization a projection

**Remember:** The strict epigraph of f is the set of points (x, t) with t &gt; f(x), which is convex exactly when f is convex.

*True by definition. Confidence: medium.* MSC 26B25 (Convexity of real functions of several variables, generalizations), 90C25. arXiv math.OC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The strict epigraph of f is the set of points (x, t) with t &gt; f(x). A function is convex exactly when its strict epigraph is convex.

**Problem.** Let f(x, y) be jointly convex and let C be a convex set. If the infimum of f(x, y) over y in C is never −∞, then it is convex as a function of x.

**How the definition helps.** A height lies strictly above an infimum exactly when it lies strictly above one of its values (our own). So the strict epigraph of the infimum is the projection, dropping y, of the convex set of (x, y, t) with y ∈ C and t &gt; f(x, y) (our own). Linear projections keep sets convex. The ordinary epigraph fails here when the infimum is not attained.

**Wikipedia:** [Convex function](https://en.wikipedia.org/wiki/Convex_function). It says: “provided that C is a convex set and that g(x) ≠ −∞.”

**Sources:** none listed.

### Subtracting quadratics gives strong monotonicity

**Remember:** For ρ &gt; 0, a function is strongly convex with constant ρ if subtracting ρ‖x‖²/2 leaves it convex, and a subgradient at x is the slope of a touching affine lower bound.

*True by definition.* MSC 26B25 (Convexity of real functions of several variables, generalizations). arXiv math.CA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For ρ &gt; 0, a function on Euclidean space is strongly convex with constant ρ if subtracting ρ‖x‖²/2 leaves a convex function. A subgradient of a function at x is the slope p of an affine function that lies below the graph and touches it at x.

**Problem.** For a strongly convex function with constant ρ, subgradients p at x and q at y satisfy ⟨p − q, x − y⟩ ≥ ρ‖x − y‖².

**How the definition helps.** Subtracting the quadratic shifts each subgradient p at x to p − ρx, a subgradient of the convex remainder (our own). Adding the two supporting inequalities of the convex remainder gives ⟨(p − ρx) − (q − ρy), x − y⟩ ≥ 0 (our own). Expanding this inner product gives the bound (our own).

**Paper or page:** [New Douglas-Rashford Splitting Algorithms for Generalized DC Programming with Applications in Machine Learning](https://arxiv.org/abs/2404.14800v1). It says: “If f is ρ-strongly convex, then ∂f is ρ-strongly monotone.”

**Sources:** none listed.

### The epigraph cone shows why a perspective stays convex

**Remember:** The perspective of f is g(x, t) = t·f(x/t) for t &gt; 0 with x/t in the domain of f.

*True by definition. Confidence: medium.* MSC 26B25 (Convexity of real functions of several variables, generalizations), 52A41. arXiv math.OC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The perspective of f is g(x, t) = t·f(x/t) for t &gt; 0 and x/t in the domain of f.

**Problem.** If f is convex, its perspective is jointly convex in (x, t).

**How the definition helps.** The epigraph of g, the set of points on or above its graph, is the set of positive multiples of the points (u, 1, r) with r ≥ f(u) (our own). Indeed, (x, t, s) lies on or above the graph of g exactly when t &gt; 0 and s/t ≥ f(x/t) (our own). Positive multiples of a convex set form a convex cone, so g has a convex epigraph and is convex (our own).

**Wikipedia:** [Convex function](https://en.wikipedia.org/wiki/Convex_function). It says: “If f is convex, then its perspective g(x, t) = t f(x/t) with domain {(x,t) : x/t ∈ Dom(f), t &gt; 0} is convex.”

**Sources:** none listed.

### Clipping removes perimeter levels

**Remember:** The variation of f on Ω integrates over t the perimeter of {f &gt; t} in Ω, where E's perimeter is sup ∫<sub>E</sub> div φ over smooth compactly supported vector fields φ on Ω with ‖φ‖ ≤ 1.

*True by definition.* MSC 26B30 (Absolutely continuous real functions of several variables, functions of bounded variation). arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The variation of f on Ω is the integral, over all heights t, of the perimeter of the level set {x ∈ Ω : f(x) &gt; t}. The perimeter of E is the supremum of ∫<sub>E</sub> div φ over smooth compactly supported vector fields φ on Ω with ‖φ‖ ≤ 1.

**Problem.** Let f be integrable with finite variation on an open Euclidean set. Clipping its values to \[a,b\], where a ≤ 0 ≤ b, cannot increase its variation.

**How the definition helps.** Clipping to \[a, b\] keeps the level sets for heights between a and b and makes the others empty or all of Ω, which have zero perimeter in Ω (our own). So the clipped variation integrates fewer perimeters (our own). Clipping toward an interval containing zero keeps f integrable (our own), and the coarea theorem matches this variation with the usual one.

**Paper or page:** [Free-Boundary Monotonicity for Almost-Minimizers of the Relative Perimeter](https://arxiv.org/abs/2407.05039v2). It says: “\|Df\|(Ω) = ∫ℝ P(Eₜ; Ω) dt”

**Sources:** none listed.

### Smoothing cannot increase variation

**Remember:** Total variation of f is the mass of its integration-by-parts derivative measure Df; smoothing averages f's translates against a nonnegative smooth compact-support bump of integral 1.

*True by definition.* MSC 26B30 (Absolutely continuous real functions of several variables, functions of bounded variation). arXiv math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The total variation of an integrable function f of bounded variation is the mass of its derivative Df, a vector measure defined by integration by parts. Smoothing f averages its translates against a nonnegative smooth bump with compact support and integral one.

**Problem.** On all of Euclidean space, smoothing an integrable function of bounded variation cannot increase its total variation.

**How the definition helps.** Smoothing averages translates of f, so by the cited identity the derivative of the result is the same average of translates of Df. The mass of an average is at most the average of the masses, and translation keeps mass, so smoothing cannot increase total variation (our own).

**Paper or page:** [Weighted Bounded Variation Revisited](https://arxiv.org/abs/2510.14105v1). It says: “D(f ∗ ηε) = \[Df\] ∗ ηε”

**Sources:** none listed.

### The duality definition of total variation makes it lower semicontinuous in L¹

**Remember:** For f ∈ L¹(Ω), total variation is the supremum of ∫ f div φ over continuously differentiable compactly supported vector fields φ on Ω with \|φ\| ≤ 1.

*True by definition.* MSC 26B30 (Absolutely continuous real functions of several variables, functions of bounded variation), 49J45. arXiv math.CA, math.AP. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For f in L¹(Ω), the total variation is the supremum of ∫ f div φ over continuously differentiable vector fields φ with compact support in Ω and \|φ\| ≤ 1.

**Problem.** If fₙ → f in L¹(Ω), then the total variation of f is at most the limit inferior of the total variations of fₙ.

**How the definition helps.** The total variation is a supremum of integrals ∫ f div φ, and each is continuous in f for the L¹ distance, since div φ is bounded (our own). So each test integral for f is the limit of those for fₙ, and it is at most the limit inferior of their variations (our own). Taking the supremum over φ gives the claim (our own).

**Wikipedia:** [Bounded variation](https://en.wikipedia.org/wiki/Bounded_variation), [Total variation](https://en.wikipedia.org/wiki/Total_variation). It says: “lim infₙ→∞ V(uₙ,Ω) ≥ V(u,Ω) which is exactly the definition of lower semicontinuity.”

**Sources:** none listed.

### Centered balls maximize rearranged overlap

**Remember:** The symmetric decreasing rearrangement of nonnegative f replaces each level set {f &gt; t} with the centered ball of the same volume.

*Makes the theorem clean to state or prove.* MSC 26D15 (Inequalities for sums, series and integrals), 28A25. arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The symmetric decreasing rearrangement of a nonnegative function f replaces each level set {f &gt; t} by the centered ball of the same volume. These nested balls are the level sets of the rearranged function.

**Problem.** Take two nonnegative measurable functions on Euclidean space whose level sets {f &gt; t} have finite volume for every t &gt; 0. Replacing both by their symmetric decreasing rearrangements cannot decrease the integral of their product.

**How the definition helps.** Centered balls are nested, so two of them overlap in the whole smaller ball, the most that two sets of those volumes can share. By the layer cake formula, the integral of a product is the integral over pairs of heights of the volume where both functions exceed them (our own). That volume is at most the smaller of the two volumes, which the centered balls attain. Tonelli’s theorem allows the change of integration order (our own).

**Wikipedia:** [Hardy–Littlewood inequality](https://en.wikipedia.org/wiki/Hardy%E2%80%93Littlewood_inequality). It says: “is exactly the smaller one of the two balls:”

**Sources:** none listed.

### Concentration is convex by supremum

**Remember:** On a finite interval, an integrable function's concentration at length t is the supremum of its integrals over measurable subsets of length t.

*True by definition.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** On a finite interval, the concentration of an integrable real function at a length t is the supremum of its integrals over measurable subsets of length t.

**Problem.** On a finite interval, concentration at fixed length is convex as a function of the input function.

**How the definition helps.** The integral over a fixed subset is linear in the function, and a supremum of linear functions is convex (our own). The decreasing rearrangement, which takes the highest values first, shows which sets attain the supremum (our own).

**Paper or page:** [Symmetrization of measures and the one-dimensional Poisson equation with Dirichlet boundary conditions](https://arxiv.org/abs/2506.13311v1). It says: “there exists a Borel set E ⊂ \[−π, π\] with λ(E) = t”

**Sources:**

- [Symmetrization of measures and the one-dimensional Poisson equation with Dirichlet boundary conditions](https://arxiv.org/abs/2506.13311v1)

### Concentric levels maximize product integrals

**Remember:** Symmetric decreasing rearrangement replaces each upper level set {f &gt; t} of nonnegative f by the zero-centered ball of the same volume.

*True by definition.* MSC 26D15 (Inequalities for sums, series and integrals). arXiv math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Symmetric decreasing rearrangement replaces each upper level set {f &gt; t} of a nonnegative function f by the ball of the same volume centered at zero. These nested balls are the upper level sets of a radially decreasing function, up to null sets (our own).

**Problem.** For two nonnegative measurable functions with finite upper level volumes at every positive height, rearranging both cannot decrease the integral of their product.

**How the definition helps.** Concentric balls are nested, so two of them overlap as much as any two sets of their volumes can. By Tonelli’s theorem, the product integral is the integral over pairs of heights of the volume where both functions exceed them (our own). Each such volume is at most the smaller volume, and concentric balls attain it.

**Wikipedia:** [Hardy–Littlewood inequality](https://en.wikipedia.org/wiki/Hardy%E2%80%93Littlewood_inequality). It says: “we continue by estimating the volume of the intersection by the minimum of the volumes of the two sets.”

**Sources:** none listed.

### Frequency gaps bound mean squares

**Remember:** For a finite sum P(t) = ∑ aⱼ exp(itλⱼ) with at least two distinct real frequencies, the frequency gap δ &gt; 0 is the minimum distance between any two λⱼ.

*Rules out counterexamples.* MSC 26D15 (Inequalities for sums, series and integrals), 30B50. arXiv math.CA, math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let P(t) = ∑ aⱼ exp(itλⱼ) be a finite sum of at least two terms with distinct real frequencies. The gap δ &gt; 0 is the smallest distance between two of the frequencies.

**Problem.** On every interval of length T, the integral of \|P(t)\|² equals (T + O(1/δ))∑ \|aⱼ\|². The implied constant is absolute.

**How the definition helps.** Expanding \|P\|² gives the diagonal T∑ \|aⱼ\|² plus cross terms, whose integrals are endpoint sums with denominators λⱼ − λₖ (our own). Montgomery and Vaughan’s Hilbert inequality bounds these sums by an absolute constant times ∑ \|aⱼ\|²/δ (our own). With δ = 0, two equal frequencies with unit coefficients give 4T against a diagonal of only 2T (our own).

**Wikipedia:** [Hilbert's inequality](https://en.wikipedia.org/wiki/Hilbert%27s_inequality). It says: “Montgomery &amp; Vaughan reported several generalizations of Hilbert's inequality”

**Paper or page:** [Negative moments of the Riemann zeta-function](https://arxiv.org/abs/2302.07226). It says: “\\int \_T<sup>2T</sup> \\Big\|\\sum <sub>n\\leq N</sub> \\frac{a(n)}{n<sup>1/2+it</sup>}\\Big\|<sup>2</sup> \\,  dt = \\big(T+O(N)\\big)\\sum <sub>n\\leq N</sub>\\frac{\|a(n)\|<sup>2}{n}</sup>.”

**Sources:**

- [H. L. Montgomery and R. C. Vaughan, Hilbert’s inequality, J. London Math. Soc. 8 (1974), 73–82](https://doi.org/10.1112/jlms/s2-8.1.73)

### Local gaps sharpen mean squares

**Remember:** In a finite sum P(t) = ∑ aⱼ exp(itλⱼ) with at least two distinct real frequencies, each term's local gap δⱼ is the distance from λⱼ to its nearest other frequency.

*Makes the theorem clean to state or prove.* MSC 26D15 (Inequalities for sums, series and integrals), 30B50. arXiv math.CA, math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let P(t) = ∑ aⱼ exp(itλⱼ) be a finite sum of at least two terms with distinct real frequencies λⱼ. Each coefficient aⱼ carries its own gap δⱼ, the distance from λⱼ to its nearest other frequency.

**Problem.** On any interval of length T, the integral of \|P(t)\|² differs from T∑ \|aⱼ\|² by at most C∑ \|aⱼ\|²/δⱼ. The constant C is absolute.

**How the definition helps.** Each coefficient pays only for the gap at its own frequency, which the weighted Hilbert inequality allows. Expanding the square gives T∑ \|aⱼ\|² plus endpoint sums over pairs of unequal frequencies (our own). Montgomery and Vaughan’s weighted Hilbert inequality bounds those sums by an absolute constant times ∑ \|aⱼ\|²/δⱼ.

**Wikipedia:** [Hilbert's inequality](https://en.wikipedia.org/wiki/Hilbert%27s_inequality). It says: “are distinct real numbers.”

**Paper or page:** [Negative moments of the Riemann zeta-function](https://arxiv.org/abs/2302.07226). It says: “\\int \_T<sup>2T</sup> \\Big\|\\sum <sub>n\\leq N</sub> \\frac{a(n)}{n<sup>1/2+it</sup>}\\Big\|<sup>2</sup> \\,  dt = \\big(T+O(N)\\big)\\sum <sub>n\\leq N</sub>\\frac{\|a(n)\|<sup>2}{n}</sup>.”

**Sources:**

- [H. L. Montgomery and R. C. Vaughan, Hilbert’s inequality, J. London Math. Soc. 8 (1974), 73–82](https://doi.org/10.1112/jlms/s2-8.1.73)

### Testing smoothness on curves gives the exponential law for smooth maps

**Remember:** A Hausdorff locally convex space is convenient if curves c: ℝ → X are smooth when ℓ∘c is smooth for all continuous linear ℓ, and maps are smooth when preserving smooth curves.

*Makes the theorem clean to state or prove.* MSC 26E15 (Calculus of functions on infinite-dimensional spaces), 58B10. arXiv math.FA, math.DG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A convenient vector space is a Hausdorff locally convex space X with the following property. A curve c from ℝ to X is smooth as soon as ℓ∘c is smooth for every continuous linear functional ℓ. A map between convenient spaces is smooth if it sends smooth curves to smooth curves.

**Problem.** For convenient vector spaces X, Y and Z, the exponential law C∞(X × Y, Z) ≅ C∞(X, C∞(Y, Z)) holds. So the category of convenient vector spaces and smooth maps is cartesian closed.

**How the definition helps.** Because smoothness of maps is tested only on curves, a map on X × Y and its curried form face the same tests (our own). Kriegl and Michor’s exponential law supplies the smooth structure on C∞(Y, Z) and identifies the two kinds of maps (our own).

**nLab:** [convenient vector space](https://ncatlab.org/nlab/show/convenient+vector+space), [Boman's theorem](https://ncatlab.org/nlab/show/Boman%27s+theorem), [manifold structure of mapping spaces](https://ncatlab.org/nlab/show/manifold+structure+of+mapping+spaces). It says: “The category of convenient vector spaces and smooth functions between them is a cartesian closed category.”

**Sources:**

- [Andreas Kriegl, Peter W. Michor, The convenient setting of global analysis, Mathematical Surveys and Monographs 53, AMS (1997)](https://www.mat.univie.ac.at/~michor/apbookh.pdf)
- [Jan Boman, Differentiability of a function and of its compositions with functions of one variable, Mathematica Scandinavica 20 (1967) 249–268](https://journals.msp.org/mscand/article/view/2491)

### Infinitesimals make open, closed and compact one-quantifier conditions

**Remember:** The monad of r ∈ ℝ is all hyperreals closer to r than every positive real, and a finite hyperreal's standard part is the unique real in whose monad it lies.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 26E35 (Nonstandard analysis), 54J05, 03H05. arXiv math.LO, math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The monad of a real r is the set of hyperreals infinitely close to r, that is, closer to r than every positive real distance. The standard part of a finite hyperreal is the one real whose monad contains it.

**Problem.** A set E ⊆ ℝ is open exactly when its hyperreal extension \*E contains the monad of each point of E, and closed exactly when every finite point of \*E has standard part in E. E is compact exactly when every point of \*E is finite and has standard part in E.

**How the definition helps.** “Within every ε” becomes “infinitely close”, so each nested ε–δ condition turns into one check on hyperreal points. For open E, a real interval around r lies in E, so its extension, which contains the monad of r, lies in \*E (our own). The transfer principle, which follows from Łoś's theorem on ultraproducts, does the real work.

**nLab:** [nonstandard analysis](https://ncatlab.org/nlab/show/nonstandard+analysis), [ultraproduct](https://ncatlab.org/nlab/show/ultraproduct). It says: “a subset E ⊂ ℝ is open iff μ(r) ⊂ \*E for all r ∈ E; E is closed iff st(x) ∈ E for all finite x ∈ \*E; and E is compact iff, for all x ∈ \*E, x is finite and st(x) ∈ E.”

**Sources:**

- [Abraham Robinson, Non-standard Analysis, North-Holland (1966); revised edition, Princeton University Press (1996)](https://doi.org/10.1515/9781400884223)

### A dense set of non-zeros gives a constructive intermediate value theorem

**Remember:** A function f has dense non-zeros on \[0, 1\] if every subinterval (a, b) ⊂ \[0, 1\] has a point c with \|f(c)\| &gt; 0, making f(c) known positive or negative.

*Rules out counterexamples. Confidence: medium.* MSC 26E40 (Constructive real analysis), 03F60, 26A15. arXiv math.CA, math.LO. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Say that f has dense non-zeros when every interval (a, b) inside \[0, 1\] contains a point c with \|f(c)\| &gt; 0. At such a point, f(c) is known to be positive or known to be negative (our own).

**Problem.** Constructively, a uniformly continuous f : \[0,1\] → ℝ with f(0) &lt; 0 &lt; f(1) and dense non-zeros has a zero. The usual intermediate value theorem, without the extra hypothesis, cannot be proved constructively.

**How the definition helps.** Bisection works again, because each step can find a point of known sign (our own). Pick such a point in the middle third of the current bracket, and keep the sub-bracket whose endpoints have opposite signs; uniform continuity makes the limit a zero (our own). Without the hypothesis, a flat stretch of zeros can block every sign decision (our own).

**nLab:** [intermediate value theorem](https://ncatlab.org/nlab/show/intermediate+value+theorem). It says: “As normally stated, the IVT is not valid in constructive mathematics, although there are constructively valid versions. These versions either weaken the conclusion to an approximate zero, or to strengthen the hypothesis”

**Sources:**

- [Auke B. Booij, Extensional constructive real analysis via locators (2018), arXiv:1805.06781](https://arxiv.org/abs/1805.06781)
- [Andrej Bauer, Five stages of accepting constructive mathematics, Bull. Amer. Math. Soc. 54 (2017) 481–498](https://doi.org/10.1090/bull/1556)

### Dedekind real numbers are always Cauchy complete

**Remember:** A Dedekind real is inhabited rational sets L &lt; U, L downward closed with no max and U upward closed with no min, such that a &lt; b implies a ∈ L or b ∈ U.

*Rules out counterexamples.* MSC 26E40 (Constructive real analysis), 03F60. arXiv math.LO, math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Dedekind real is given by all its rational bounds at once: an inhabited set L of lower bounds and an inhabited set U of upper bounds. L is downward closed with no largest member, and U is upward closed with no smallest member. Every member of L lies below every member of U, and for rationals a &lt; b, either a ∈ L or b ∈ U.

**Problem.** The Dedekind real numbers are Cauchy complete, even without countable choice: every Cauchy sequence of Dedekind reals converges to a Dedekind real.

**How the definition helps.** The limit can be read off from the rational bounds of the terms, so no rational approximants need to be chosen (our own). Put q in L when some rational r &gt; q lies eventually below every term, define U symmetrically, and Cauchy closeness gives locatedness and convergence (our own). Lubarsky’s countermodel shows that Cauchy reals can lack this completeness without countable choice.

**nLab:** [Cauchy real number](https://ncatlab.org/nlab/show/Cauchy+real+number), [Dedekind cut](https://ncatlab.org/nlab/show/Dedekind+cut). It says: “a Cauchy sequence (even a modulated one) of Cauchy real numbers need not converge to another Cauchy real number (though it always does converge to a Dedekind real number, since the Dedekind real numbers are always Cauchy complete).”

**Sources:**

- [Robert S. Lubarsky, On the Cauchy completeness of the constructive Cauchy reals, Electronic Notes in Theoretical Computer Science 167 (2007) 225–254](https://doi.org/10.1016/j.entcs.2006.09.012)

### With lower reals, every inhabited set has a supremum constructively

**Remember:** A lower real is an inhabited downward-closed set of rationals with no largest member, ordered by inclusion with ℚ as +∞.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 26E40 (Constructive real analysis), 03F60. arXiv math.LO, math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A lower real is a number known only by its rational lower bounds: an inhabited, downward-closed set L of rationals with no largest member. Lower reals are ordered by inclusion, and ℚ itself stands for +∞.

**Problem.** Constructively, every inhabited set of lower reals has a supremum, namely the union of their sets of rationals. For the usual real numbers, a bounded inhabited set need not have a supremum constructively.

**How the definition helps.** Every defining condition passes from the members of an inhabited family to their union, so the union is a lower real (our own). Since the order is inclusion, the union contains each member and lies inside every common upper bound (our own).

**nLab:** [one-sided real number](https://ncatlab.org/nlab/show/one-sided+real+number). It says: “Explicitly, the supremum of any inhabited set of lower reals is a lower real and the infimum of any inhabited set of upper reals is an upper real.”

**Sources:**

- [J. Z. Reichman, Semicontinuous real numbers in a topos, Journal of Pure and Applied Algebra 28 (1983) 81–91](https://doi.org/10.1016/0022-4049(83)90075-0)

### The genuine integral of cogerm forms ignores second-order terms

**Remember:** A cogerm form's genuine integral is the gauge-fine limit of tagged sums, and it is o(dx) if for every ε &gt; 0 short intervals around t contribute at most ε(v − u) in magnitude.

*True by definition. Confidence: medium.* MSC 26A39 (Denjoy and Perron integrals, other special integrals), 58A10. arXiv math.CA, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Along a smooth curve, a cogerm form has a contribution on each small interval \[u, v\] tagged at a point t of it. Its genuine integral is the limit of sums of these contributions over tagged partitions that are fine for a gauge. The form is o(dx) if, for each ε &gt; 0 and tag t, every short enough interval has contribution at most ε(v − u) in absolute value.

**Problem.** The genuine integral of every o(dx) form, such as dx² or d²x, is zero. So the trapezoid integrand f(x) dx + ½ f′(x) dx² has the same genuine integral as f(x) dx.

**How the definition helps.** A fine tagged partition adds contributions of absolute value at most ε times each length (our own). So every fine sum on \[a, b\] has absolute value at most ε(b − a), and the genuine integral is zero because ε is arbitrary (our own). The radii that make intervals short enough at each tag serve as the gauge that makes the partition fine (our own). The forms dx², d²x and ½ f′(x) dx² satisfy the bound, so adding them changes no integral (our own).

**nLab:** [cogerm differential form](https://ncatlab.org/nlab/show/cogerm+differential+form). It says: “The answer 0 given by the genuine integral is preferable if we regard dx as a "first-order change in x", so that dx² or d²x are "second-order" quantities and hence ought to be negligible.”

**Sources:** none listed.

### Flat directions block convex smoothing

**Remember:** The graph of a finite convex function f on Euclidean space contains a full line precisely when f is affine along some entire straight line.

*Rules out counterexamples.* MSC 26B25 (Convexity of real functions of several variables, generalizations). arXiv math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The graph of a finite convex function f on Euclidean space contains a full line when f is affine along some entire straight line. Such a line lets a corner of f, like the crease of \|x\| in the plane, run on forever (our own).

**Problem.** Let f be finite and convex on Euclidean space, without a locally Lipschitz gradient. For every ε &gt; 0, f has a convex approximation with locally Lipschitz gradient that differs from f on a set of measure below ε, exactly when the graph of f contains no full line.

**How the definition helps.** Excluding full lines rules out a corner that repeats unchanged along an infinite direction (our own). For f(x, y) = \|x\|, small disagreement forces agreement far up and down almost every vertical line, and convexity then makes the approximation equal \|x\|, corner included (our own). The cited theorem proves that having no full line suffices.

**Paper or page:** [C²-Lusin approximation of convex functions: one variable case](https://arxiv.org/abs/2505.22975v2). It says: “The graph of f does not contain any line isometric to ℝ.”

**Sources:** none listed.

### Retained slopes preserve contact

**Remember:** For proper closed convex f and compact slope set C containing some affine lower bound's slope, g is the supremum of all affine functions below f with slopes in C.

*True by definition.* MSC 26B25 (Convexity of real functions of several variables, generalizations). arXiv math.CA. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let f be a proper closed convex function on Euclidean space, that is, convex, lower semicontinuous, never −∞ and finite somewhere. Let C be a compact set of slopes that contains the slope of at least one affine function below f. Let g be the supremum of all affine functions below f whose slopes lie in C.

**Problem.** The function g is globally Lipschitz, meaning its changes are bounded by a constant times distance. It equals f at x exactly when some affine function below f with slope in C touches f at x.

**How the definition helps.** Each allowed affine function has Lipschitz constant at most the largest norm of a slope in C, and the supremum keeps that bound (our own). A touching allowed function forces g(x) = f(x) (our own). Conversely, the best height at x for slope p, inf<sub>y</sub> (f(y) + ⟨p, x − y⟩), is upper semicontinuous in p, so its maximum on compact C gives a touching function (our own).

**Paper or page:** [Singularities of Fitzpatrick and convex functions](https://arxiv.org/abs/2212.09954v3). It says: “∂f(x) ∩ C ≠ ∅ ⇔ f(x) = f꜀(x)”

**Sources:** none listed.

### Height absorbs variation weights

**Remember:** For positive lower semicontinuous w, the lift of f takes value f(x) on 0 &lt; t &lt; w(x), and f's weighted variation integrates w against Df's total variation measure.

*Makes the theorem clean to state or prove.* MSC 26B30 (Absolutely continuous real functions of several variables, functions of bounded variation). arXiv math.CA. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let w be a positive weight on an open set, lower semicontinuous so that the region 0 &lt; t &lt; w(x) is open. The lift of f gives the value f(x) to every point (x, t) of this region. The weighted variation of f integrates w against the total variation measure of the distributional derivative of f.

**Problem.** Suppose the weighted integral of \|f\| and the weighted variation of f are both finite. Then the ordinary integral of the absolute value of the lift and its ordinary variation equal these weighted quantities.

**How the definition helps.** Each vertical interval has length w(x), so integrating the lift counts the value at x with weight w(x) (our own). For variation, the lifting theorem shows that only horizontal changes contribute. Integrating their mass up each interval gives the same factor w(x) (our own).

**Paper or page:** [Weighted Bounded Variation Revisited](https://arxiv.org/abs/2510.14105v1). It says: “is an isometric embedding”

**Sources:**

- [Weighted Bounded Variation Revisited](https://arxiv.org/abs/2510.14105v1)

### Derivative growth bounds make Taylor data unique

**Remember:** A function is in the Denjoy–Carleman class of weights Mₖ when one C ≥ 1 bounds every kth derivative by Cᵏ⁺¹Mₖ, with M₀ = 1, Mₖ/Mₖ₋₁ increasing to ∞, and ∑ Mₖ₋₁/Mₖ = ∞.

*Rules out counterexamples.* MSC 26E10 (C<sup>∞</sup>-functions, quasi-analytic functions). arXiv math.CA. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A function lies in the Denjoy–Carleman class of the weights Mₖ when one constant C ≥ 1 bounds its kth derivative everywhere by Cᵏ⁺¹Mₖ, for every k. The weights are positive with M₀ = 1, their successive ratios Mₖ/Mₖ₋₁ increase to infinity, and the reciprocals of these ratios have divergent sum.

**Problem.** Two functions in this class on a closed interval coincide if their values and all their derivatives agree at one interior point.

**How the definition helps.** The Denjoy–Carleman theorem says that a divergent sum is exactly what makes derivatives at one point determine the function. For a convergent sum, our own counterexample is the bump exp(−1/(1 − x²)) on \|x\| &lt; 1, extended by zero, which fits weights on \[−2, 2\] with ratios at least k². At the interior point 1, the bump and zero have the same derivatives of every order (our own).

**Wikipedia:** [Quasi-analytic function](https://en.wikipedia.org/wiki/Quasi-analytic_function). It says: “the only function in it having all its partial derivatives equal to zero at a point is the function identically equal to zero.”

**Paper or page:** [Ultradifferentiable extension theorems: a survey](https://arxiv.org/abs/2107.01061v2). It says: “∑ₖ 1/μₖ = ∞.”

**Sources:** none listed.

### Convergence at every nonstandard point makes Cauchy's proof correct

**Remember:** On the hyperreal extension \*D, fₙ converges to f at every hyperreal point when fₙ(x) is infinitely close to f(x) for all infinite n and all x ∈ \*D.

*True by definition. Confidence: medium.* MSC 26E35 (Nonstandard analysis), 40A30, 26A15. arXiv math.CA, math.HO. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Extend the functions fₙ and f on D to the hyperreals, which add infinite and infinitesimal numbers to ℝ. The sequence converges at every hyperreal point when fₙ(x) is infinitely close to f(x) for every infinite index n and every x in the extension \*D.

**Problem.** If continuous functions fₙ converge at every hyperreal point, their limit is continuous. Under this reading, Cauchy's 1821 proof of his sum theorem works as written.

**How the definition helps.** Convergence at every hyperreal point is exactly uniform convergence on D. For x infinitely close to a real a ∈ D, compare f(x) and f(a) through one standard continuous fₙ: they differ by two small errors plus an infinitesimal (our own). Uniform convergence makes the errors smaller than any positive real, so f(x) is infinitely close to f(a), and f is continuous (our own). The cited historical reading takes Cauchy’s convergence hypothesis to be this uniform condition.

**nLab:** [Cauchy sum theorem](https://ncatlab.org/nlab/show/Cauchy+sum+theorem). It says: “By this analysis, Cauchy's notion of convergence everywhere is our modern notion of uniform convergence, not pointwise convergence, and his theorem is true”

**Sources:**

- [Abraham Robinson, Non-standard Analysis, North-Holland (1966); revised edition Princeton University Press (1996)](https://doi.org/10.1515/9781400884223)
- [Imre Lakatos, Mathematics, Science and Epistemology (Philosophical Papers vol. 2), Cambridge University Press (1978), chapter 3](https://doi.org/10.1017/CBO9780511624926)

### The HoTT book real numbers are complete because limits are constructors

**Remember:** The HoTT reals freely add limits to ℚ for Cauchy approximations x(ε) with x(ε), x(δ) within ε + δ, equating points within every rational ε &gt; 0.

*True by definition.* MSC 26E40 (Constructive real analysis), 03B38. arXiv math.LO, math.CA. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The HoTT reals are ℚ with a limit freely added for every Cauchy approximation, a family x(ε) over positive rationals ε with x(ε) and x(δ) within ε + δ. Points within ε of each other for every positive rational ε are made equal.

**Problem.** The HoTT reals admit limits of regular Cauchy sequences without countable choice. In particular, analytic functions such as exp, sin and cos are well defined on them.

**How the definition helps.** A regular Cauchy sequence, with its fixed rate, is already a Cauchy approximation, so the limit constructor gives it a limit without any choice (our own). The closeness rules show that this point is its limit (our own). Power series such as exp, sin and cos then converge, as the cited examples use.

**nLab:** [HoTT book real number](https://ncatlab.org/nlab/show/HoTT+book+real+number). It says: “The analytic functions, such as the exponential function, the sine function, and the cosine function are well defined in the HoTT book real numbers, since all regular Cauchy sequences converge in the HoTT book real numbers.”

**Sources:**

- [The Univalent Foundations Program, Homotopy Type Theory: Univalent Foundations of Mathematics, Institute for Advanced Study (2013)](https://homotopytypetheory.org/book/)
- [Auke Booij, Analysis in Univalent Type Theory, PhD thesis, University of Birmingham (2020)](http://etheses.bham.ac.uk/id/eprint/10411)

### Changed coordinates reveal mean convexity

**Remember:** For continuous strictly increasing f, the f-mean applies f⁻¹ to a weighted average of f-values, making the f-scale midpoint H(u, v) = f((f⁻¹(u) + f⁻¹(v))/2).

*Makes the theorem clean to state or prove.* MSC 26E60 (Means), 26B25. arXiv math.CA. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** For a continuous strictly increasing f on an interval, the f-mean of a list averages the f-values with nonnegative weights summing to one, then applies f⁻¹. In the f-scale, taking a midpoint becomes H(u, v) = f((f⁻¹(u) + f⁻¹(v))/2).

**Problem.** For two lists with common weights, the f-mean of their coordinatewise midpoints never exceeds the midpoint of their f-means, for all lists and weights, exactly when H is concave.

**How the definition helps.** Applying f turns the comparison into ∑ wᵢ H(uᵢ, vᵢ) ≤ H(∑ wᵢuᵢ, ∑ wᵢvᵢ), which is Jensen’s inequality for H (our own). Every pair in the range comes from some entries, so the comparisons for all lists give every weighted concavity inequality for H (our own).

**Paper or page:** [Hölder- and Minkowski-type inequalities for generalized quasi-arithmetic means](https://arxiv.org/abs/2511.05411v1). It says: “The function f is continuous and the function Ψ: f(I)² → ℝ defined by”

**Sources:** none listed.
