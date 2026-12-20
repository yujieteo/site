### Uniform convergence repairs Cauchy's sum theorem

**Remember:** One cutoff N(ε) for all x lets the ε/3 argument prove every uniform limit of continuous functions is continuous.

*Rules out counterexamples.* Rank \#677. MSC 40A30 (Convergence and divergence of series and sequences of functions), 26A15. arXiv math.CA. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A sequence of real functions on X converges uniformly to f if each ε &gt; 0 has one index N that works at every point: \|fₙ(x) − f(x)\| &lt; ε for all n ≥ N and all x ∈ X.

**Problem.** A uniform limit of continuous functions is continuous, as in the corrected form of Cauchy’s sum theorem.

**How the definition helps.** Uniform convergence gives one N for all points, so the ε/3 argument at x and at a nearby x + h can use one approximating function. Cauchy's proof failed because his N for x + h depended on h, and Seidel saw in 1847 that uniform convergence removes this dependence. With pointwise convergence the claim is false: fₙ(x) = xⁿ on \[0, 1\] has continuous terms and a discontinuous limit.

**nLab:** [Cauchy sum theorem](https://ncatlab.org/nlab/show/Cauchy+sum+theorem). It says: “Analysing this argument, Philipp von Seidel (first, and others afterwards) realised that it could be fixed if f converges to f∞ uniformly, so that n is independent of h.”

**Sources:**

- [Imre Lakatos, Mathematics, Science and Epistemology (Philosophical Papers vol. 2), Cambridge University Press (1978), chapter 3](https://doi.org/10.1017/CBO9780511624926)

### Absolute convergence makes rearranging a series safe

**Remember:** A series ∑aₙ converges absolutely when ∑\|aₙ\| &lt; ∞, bounding omitted tails regardless of how terms are reordered.

*Rules out counterexamples.* Rank \#861. MSC 40A05 (Convergence and divergence of series and sequences). arXiv math.CA. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A series Σaₙ converges absolutely when the series of absolute values Σ\|aₙ\| converges, so the far-out terms have small total size, however they are arranged.

**Problem.** Every rearrangement of an absolutely convergent series has the same sum.

**How the definition helps.** Pick an initial segment whose absolute tail sum is below ε; once a rearranged partial sum contains that segment, its other terms have total size below ε (our own). So every rearrangement tends to the original sum (our own). The alternating harmonic series is not absolutely convergent, and its rearrangements can have different sums.

**Wikipedia:** [Riemann series theorem](https://en.wikipedia.org/wiki/Riemann_series_theorem), [Absolute convergence](https://en.wikipedia.org/wiki/Absolute_convergence). It says: “Around the same time, Peter Gustav Lejeune Dirichlet highlighted that such phenomena are ruled out in the context of absolute convergence, and gave further examples of Cauchy's phenomenon for some other series which fail to be absolutely convergent.”

**Sources:**

- [B. Riemann, Über die Darstellbarkeit einer Function durch eine trigonometrische Reihe, Abh. Königl. Ges. Wiss. Göttingen 13 (1868), 87–132](http://resolver.sub.uni-goettingen.de/purl?PPN250442582_0013)
- [E. Steinitz, Bedingt konvergente Reihen und konvexe Systeme, J. reine angew. Math. 143 (1913), 128–176, doi:10.1515/crll.1913.143.128](https://doi.org/10.1515/crll.1913.143.128)

### Pairwise tail closeness makes one convergent subsequence enough

**Remember:** Cauchy means \|xₙ − xₘ\| &lt; ε for all late pairs, so one convergent subsequence pulls every late term to its limit.

*Rules out counterexamples.* Rank \#1063. MSC 40A05 (Convergence and divergence of series and sequences). arXiv math.CA. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A sequence is Cauchy if for each positive ε, any two terms sufficiently far out differ by less than ε. This tests all late pairs, not just adjacent terms.

**Problem.** A real Cauchy sequence with a subsequence converging to L also converges to L.

**How the definition helps.** The Cauchy condition puts every sufficiently late term within ε/2 of one sufficiently late subsequence term (our own). Choose that term within ε/2 of L, so each late term lies within ε of L (our own). Small adjacent gaps alone allow repeated trips from zero to one and back, with step size 1/k on trip k (our own).

**Paper or page:** [Convergent Subsequence of Cauchy Sequence/Metric Space](https://proofwiki.org/wiki/Convergent_Subsequence_of_Cauchy_Sequence/Metric_Space). It says: “Let xₙ be a Cauchy sequence in A.”

**Sources:** none listed.

### Monotone bounded sequences converge to their supremum

**Remember:** Completeness gives a bounded nondecreasing sequence a supremum L, trapping every late term within ε of L.

*True by definition.* Rank \#1924. MSC 40A05 (Convergence and divergence of series and sequences). arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A real sequence (aₙ) is nondecreasing if aₙ ≤ aₙ₊₁ for all n, and bounded above if aₙ ≤ K for some constant K. By completeness of ℝ, its values have a least upper bound (supremum) L.

**Problem.** Monotone convergence theorem for sequences: every bounded nondecreasing real sequence converges to its supremum, and every bounded nonincreasing sequence converges to its infimum.

**How the definition helps.** Because L is the least upper bound, for any ε &gt; 0 some term a<sub>N</sub> exceeds L − ε; monotonicity then traps L − ε &lt; a<sub>N</sub> ≤ aₙ ≤ L for every n ≥ N (our own). The proof uses no candidate limit formula—order completeness supplies the limit automatically (our own).

**Wikipedia:** [Monotone convergence theorem](https://en.wikipedia.org/wiki/Monotone_convergence_theorem). It says: “a non-decreasing bounded-above sequence of real numbers a₁ ≤ a₂ ≤ a₃ ≤ ⋯ ≤ K converges to its smallest upper bound, its supremum.”

**Sources:**

- Walter Rudin, Principles of Mathematical Analysis, 3rd ed. (1976), Theorem 3.14

### Tail bounds reveal the largest subsequential limit

**Remember:** The upper limit infₙ sup<sub>k≥n</sub> xₖ of a bounded sequence decreases to its largest subsequential limit.

*Makes the theorem clean to state or prove.* Rank \#2392. MSC 40A05 (Convergence and divergence of series and sequences), 26A03. arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The upper limit of a bounded real sequence is the greatest lower bound of its tail suprema, the least upper bounds of the terms from each index onward.

**Problem.** The upper limit of a bounded real sequence is the largest limit of any of its convergent subsequences.

**How the definition helps.** The tail suprema decrease to the upper limit, and each tail has terms arbitrarily close to its supremum (our own). At step n, choose a term beyond index n and beyond the previous choice, within 1/n of the supremum of the tail that starts there; these terms converge to the upper limit (our own). Every subsequence limit is at most every tail supremum, so it is at most the upper limit (our own).

**Paper or page:** [Bolzano-Weierstrass Theorem](https://proofwiki.org/wiki/Bolzano-Weierstrass_Theorem). It says: “Every bounded sequence of real numbers has a convergent subsequence.”

**Sources:** none listed.

### Alternating decreasing terms trap the sum between consecutive partial sums

**Remember:** Alternating signs with decreasing aₙ → 0 nest even and odd partial sums into shrinking intervals of width aₙ₊₁.

*Rules out counterexamples.* Rank \#4903. MSC 40A05 (Convergence and divergence of series and sequences). arXiv math.CA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** An alternating series ∑(−1)ⁿaₙ has real magnitudes aₙ ≥ 0 that decrease monotonically (aₙ₊₁ ≤ aₙ) and tend to zero.

**Problem.** Leibniz's alternating series test: every such alternating series converges to a sum S, and each truncation error satisfies \|S − sₙ\| ≤ aₙ₊₁.

**How the definition helps.** Monotonicity makes the even partial sums decrease and the odd ones increase while staying below the even ones, so both converge by monotone convergence (our own). Because their gap is aₙ₊₁ → 0, they share one limit S trapped between every consecutive pair sₙ and sₙ₊₁, giving \|S − sₙ\| ≤ aₙ₊₁ immediately (our own). Dropping monotonicity breaks the test even when aₙ → 0 (our own).

**Wikipedia:** [Alternating series test](https://en.wikipedia.org/wiki/Alternating_series_test). It says: “proves that an alternating series is convergent when its terms decrease monotonically in absolute value and approach zero in the limit.”

**Sources:**

- Konrad Knopp, Theory and Application of Infinite Series (1951)

### Root tests accept zero terms via upper limits

**Remember:** The root test takes lim sup ⁿ√\|aₙ\|, comparing tails with geometric series without ever dividing by zero terms.

*Makes the theorem clean to state or prove.* Rank \#4979. MSC 40A05 (Convergence and divergence of series and sequences). arXiv math.CA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The root test looks at the upper limit of ⁿ√\|aₙ\|, the limit of the suprema of its tails. These roots are defined even at zero terms, where the ratios of the ratio test are not.

**Problem.** The series Σaₙ converges absolutely if this upper limit is below one, and it diverges if this upper limit is above one. The test gives no answer when the upper limit is one.

**How the definition helps.** Below one, late terms satisfy \|aₙ\| ≤ qⁿ for some q &lt; 1, so they compare with a geometric series (our own). Above one, infinitely many terms have size at least one, so the terms do not tend to zero (our own). No term is divided by another, so zero terms cause no trouble (our own). For terms 0 at even n and 2⁻ⁿ at odd n, the ratios are undefined infinitely often, but the roots have upper limit 1/2 (our own).

**Paper or page:** [Nth Root Test](https://proofwiki.org/wiki/Nth_Root_Test). It says: “If this limit is less than one, the series converges absolutely.”

**Sources:** none listed.

### Partial sums turn series convergence into a test of late blocks

**Remember:** A series satisfies the Cauchy condition when every late consecutive block has sum &lt; ε, ruling out harmonic drift.

*Rules out counterexamples.* Rank \#7031. MSC 40A05 (Convergence and divergence of series and sequences). arXiv math.CA. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A series satisfies the Cauchy condition if, for every ε &gt; 0, every block of consecutive terms far enough out has a sum of size below ε.

**Problem.** A real series converges exactly when it satisfies the Cauchy condition. Its terms must then tend to zero.

**How the definition helps.** Each block sum is a difference of two partial sums, so the condition says the partial sums form a Cauchy sequence, which converges by completeness of ℝ (our own). Blocks of one term show that the terms tend to zero (our own). The converse of that last claim fails: in the harmonic series each block from n + 1 to 2n sums to at least 1/2 (our own).

**Paper or page:** [Cauchy's Convergence Criterion for Series](https://proofwiki.org/wiki/Cauchy's_Convergence_Criterion_for_Series). It says: “\|aₙ₊₁ + aₙ₊₂ + ⋯ + aₘ\| &lt; ε”

**Sources:** none listed.

### Monotone decay traps a series between shifted integrals

**Remember:** Decreasing f ≥ 0 traps each unit integral between f(n+1) and f(n), equating series and integral convergence.

*True by definition.* Rank \#7103. MSC 40A10 (Convergence and divergence of integrals), 40A05. arXiv math.CA. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let f be nonnegative and monotonically decreasing on \[N, ∞). Each term f(n) forms a unit-width rectangle lying above f on \[n, n + 1\] and below f on \[n − 1, n\].

**Problem.** Maclaurin–Cauchy integral test: ∑<sub>n=N</sub><sup>∞</sup> f(n) converges if and only if ∫<sub>N</sub><sup>∞</sup> f(x) dx is finite, with ∫<sub>N</sub><sup>∞</sup> f(x) dx ≤ ∑<sub>n=N</sub><sup>∞</sup> f(n) ≤ f(N) + ∫<sub>N</sub><sup>∞</sup> f(x) dx.

**How the definition helps.** Summing ∫<sub>n</sub><sup>n+1</sup> f ≤ f(n) ≤ ∫<sub>n-1</sub><sup>n</sup> f over n immediately traps the partial sums between two shifted partial integrals, so both are bounded or unbounded together (our own). This gives convergence of p-series ∑n<sup>−p</sup> for p &gt; 1 and divergence of the harmonic series in one line of calculus (our own).

**Wikipedia:** [Integral test for convergence](https://en.wikipedia.org/wiki/Integral_test_for_convergence). It says: “The proof uses the comparison test, comparing the term f(n) with the integral of f over the intervals \[n−1, n) and \[n, n+1) respectively.”

**Sources:**

- A.-L. Cauchy, Cours d'analyse (1821)

### Finite sums from any indices make nonnegative comparison immediate

**Remember:** A nonnegative series sums to the sup over all finite index sets, making termwise comparison immediate.

*True by definition.* Rank \#8482. MSC 40A05 (Convergence and divergence of series and sequences). arXiv math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The sum of a series of nonnegative terms is the least upper bound of its sums over all finite sets of indices, or +∞ if these sums are unbounded.

**Problem.** If 0 ≤ aₙ ≤ bₙ at every index, the sum of the smaller terms is at most the sum of the larger terms. A finite sum for the larger series therefore guarantees convergence of the smaller series.

**How the definition helps.** Each finite sum of the smaller terms is at most the same finite sum of the larger terms, so the least upper bounds keep the inequality, also when the larger one is +∞ (our own). This agrees with the usual sum because each finite set of indices lies in some initial segment (our own). By nonnegativity its sum is at most that initial sum, and the initial sums increase to their supremum (our own).

**Paper or page:** [Positive-Term Generalized Sum Converges iff Supremum](https://proofwiki.org/wiki/Positive-Term_Generalized_Sum_Converges_iff_Supremum). It says: “x is the supremum of:”

**Sources:** none listed.

### Symmetric cuts cancel odd singular integrals

**Remember:** Cauchy's principal value integrates over ε &lt; \|x\| ≤ a as ε → 0, so symmetric halves cancel every odd integrand.

*True by definition.* Rank \#10664. MSC 40A10 (Convergence and divergence of integrals). arXiv math.CA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Cauchy principal value of an integral over \[−a, a\] with a singularity at zero is the limit, as ε → 0, of the integral over the set where ε &lt; \|x\| ≤ a. This set is symmetric under x ↦ −x (our own).

**Problem.** An odd function that is integrable away from zero on \[−a, a\] has principal value zero there.

**How the definition helps.** Substituting −x for x shows the two halves cancel for each ε, so every cut integral of an odd function is zero (our own). The limit is therefore zero, even for 1/x, whose one-sided integrals both diverge (our own).

**nLab:** [Cauchy principal value](https://ncatlab.org/nlab/show/Cauchy+principal+value). It says: “is, if it exists, the limit of a sequence of the integrals of the function over subsets in the complement of this point as these integration domains tend to that point symmetrically from all sides.”

**Sources:** none listed.

### Infinite product convergence excludes the limit zero

**Remember:** A product converges only if dropping finitely many zero factors leaves a nonzero limit, forcing factors aₖ → 1.

*Rules out counterexamples.* Rank \#10726. MSC 40A20 (Convergence and divergence of infinite products). arXiv math.CA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A product with finitely many zero factors converges if, after leaving out the zero factors, the partial products have a finite nonzero limit. Its value is that limit, or zero if some factor is zero.

**Problem.** If an infinite product ∏ aₖ converges, then aₖ → 1. A convergent product is zero only if some factor is zero.

**How the definition helps.** Beyond the last zero factor, each factor is the ratio of two consecutive partial products, and both tend to the same nonzero limit, so the factors tend to one (our own). The value rule gives the second claim. With every factor equal to one half, the partial products tend to zero though the factors do not tend to one, so the limit zero must be excluded.

**nLab:** [infinite product](https://ncatlab.org/nlab/show/infinite+product). It says: “To avoid these "pathological" situations, we make the following modified definition.”

**Sources:**

- [Alfred Pringsheim, Ueber die Convergenz unendlicher Producte, Mathematische Annalen 33 (1888) 119–154](https://doi.org/10.1007/bf01444113)

### Finite exceptions make sequence limits independent of order

**Remember:** xₙ → L means for every ε &gt; 0 only finitely many indices have \|xₙ − L\| ≥ ε, making limits permutation-invariant.

*True by definition.* Rank \#11291. MSC 40A05 (Convergence and divergence of series and sequences). arXiv math.CA. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A real sequence converges to L if, for every ε &gt; 0, only finitely many indices have terms at distance at least ε from L.

**Problem.** Reordering a convergent sequence or keeping any infinite selection of its terms in order preserves its limit. If the odd and even terms converge to the same limit, the full sequence does too.

**How the definition helps.** Reordering the indices or selecting some of them leaves only finitely many exceptions for each ε (our own). Combining the odd and even exceptions also gives a finite set (our own). This agrees with the usual definition because finitely many exceptions all occur before some index, and each index has finitely many predecessors (our own).

**Paper or page:** [Rearrangement of Convergent Sequence Converges to Same Limit](https://proofwiki.org/wiki/Rearrangement_of_Convergent_Sequence_Converges_to_Same_Limit). It says: “Let π : ℕ → ℕ be a permutation.”

**Sources:** none listed.

### Dyadic blocks make Cauchy condensation match the original series

**Remember:** For decreasing aₙ ≥ 0, the condensed series ∑2ᵏa<sub>2ᵏ</sub> bounds every dyadic block from both sides.

*Rules out counterexamples.* Rank \#12271. MSC 40A05 (Convergence and divergence of series and sequences). arXiv math.CA. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let aₙ, n ≥ 1, be nonincreasing and nonnegative. The condensed series is Σ 2ᵏa<sub>2ᵏ</sub>, summed over k ≥ 0. Its kth term replaces the block of indices from 2ᵏ to 2ᵏ⁺¹ − 1 by the block length times the first, largest term.

**Problem.** For a nonincreasing sequence of nonnegative terms, the series Σaₙ converges if and only if its condensed series converges.

**How the definition helps.** Monotonicity puts each block sum between half the next condensed term and its own condensed term. Summing these two bounds over all blocks and using the comparison test gives convergence in both directions (our own). Without monotonicity the claim fails: our own example has aₙ = 1/n at powers of two and zero elsewhere. The original series is then geometric, but every condensed term equals one.

**Wikipedia:** [Cauchy condensation test](https://en.wikipedia.org/wiki/Cauchy_condensation_test). It says: “each run is bounded above by replacing each term by the largest term in that run.”

**Sources:** none listed.

### Viewing a series as its partial sums makes telescoping immediate

**Remember:** Identifying a series with its partial sums makes terms consecutive differences, so telescoping sums collapse.

*True by definition.* Rank \#12494. MSC 40A05 (Convergence and divergence of series and sequences). arXiv math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** View a series as its sequence of partial sums, starting from the empty sum 0. Its terms are the differences of consecutive partial sums, and its sum is their limit.

**Problem.** The series of successive differences bₙ − bₙ₋₁ converges exactly when the real sequence beginning at b₀ converges. Its sum is the sequence limit minus b₀.

**How the definition helps.** The nth partial sum of the differences telescopes to bₙ − b₀, so it converges exactly when bₙ does, with sum lim bₙ − b₀ (our own). Thus taking differences and taking partial sums undo each other (our own).

**Wikipedia:** [Series (mathematics)](https://en.wikipedia.org/wiki/Series_%28mathematics%29). It says: “Some authors directly identify a series with its sequence of partial sums.”

**Sources:** none listed.

### Separate limits remove cutoff dependence in improper integrals

**Remember:** An improper integral on ℝ converges only if (−∞, 0\] and \[0, ∞) converge separately, removing cutoff dependence.

*Rules out counterexamples.* Rank \#12526. MSC 40A10 (Convergence and divergence of integrals). arXiv math.CA. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A locally integrable f on ℝ has a convergent improper integral if the integrals over \[−R, 0\] and over \[0, R\] each have a finite limit as R → ∞, separately. Its value is the sum of the two limits.

**Problem.** If the improper integral of f converges, the integrals over \[a, b\] tend to its value as a → −∞ and b → +∞ independently.

**How the definition helps.** Split each cut interval at zero and take the two limits separately (our own). Finite-interval additivity also makes the choice of the splitting point harmless (our own). For f(x) = x, the symmetric cuts give zero, but shifting the right endpoint by one makes the integrals diverge (our own).

**Wikipedia:** [Improper integral](https://en.wikipedia.org/wiki/Improper_integral). It says: “Here both limits must converge to a finite value for the improper integral to be said to converge.”

**Sources:** none listed.

### Independent tails prevent false convergence over ℤ

**Remember:** A series over ℤ converges only if negative and nonnegative halves converge separately, blocking fake cancellation.

*Rules out counterexamples.* Rank \#13347. MSC 40A05 (Convergence and divergence of series and sequences). arXiv math.CA. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A series over ℤ converges if its negative part and its nonnegative part, each summed from zero outward, converge separately. Its sum is the sum of the two limits.

**Problem.** For a convergent series over ℤ, interval sums approach its sum as the lower and upper endpoints tend independently to −∞ and +∞.

**How the definition helps.** Separate convergence lets each endpoint control its own tail: split an interval sum at zero and add the two limits (our own). Our own counterexample takes 1 at positive indices, −1 at negative indices and 0 at zero. Every symmetric sum vanishes, but neither part converges, so interval sums with independent endpoints have no limit.

**nLab:** [doubly infinite series](https://ncatlab.org/nlab/show/doubly+infinite+series). It says: “A doubly infinite series converges if each of its constituent parts (positive and negative), converges; the sum of the series is then, by definition, the sum of the limits of the two series.”

**Sources:** none listed.

### Cesàro averaging gives periodic partial sums their cycle mean

**Remember:** The Cesàro sum averages the first n partial sums, smoothing periodic oscillations down to their exact cycle mean.

*Makes the theorem clean to state or prove.* Rank \#11683. MSC 40G05 (Cesàro, Euler, Nörlund and Hausdorff methods). arXiv math.CA. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Cesàro sum of a series is the limit of the averages of its first n partial sums.

**Problem.** If the partial sums repeat in a finite cycle, the Cesàro sum is the mean of that cycle.

**How the definition helps.** Each complete cycle of partial sums has the same mean, and the one incomplete cycle adds an error that vanishes after dividing by n (our own). For example, the partial sums of 1 − 1 + 1 − ⋯ alternate between 1 and 0, so the Cesàro sum is 1/2 (our own).

**Wikipedia:** [Cesàro summation](https://en.wikipedia.org/wiki/Ces%C3%A0ro_summation). It says: “This sequence of partial sums does not converge, so the series G is divergent. However, G is Cesàro summable.”

**Sources:** none listed.

### Poincaré asymptotic expansions approximate sharply without converging

**Remember:** f(x) − ∑<sub>k≤N</sub> aₖxᵏ = o(xᴺ) as x → 0 makes formal expansions unique and algebraic even when divergent.

*Makes the theorem clean to state or prove.* Rank \#2101. MSC 40A25 (Approximation to limiting values (summation of series, etc.)), 41A60, 34E05. arXiv math.CA, math.CV. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A formal power series ∑aₖxᵏ is a Poincaré asymptotic expansion of f(x) as x → 0 (along a sector or ray) if for every fixed N ≥ 0, f(x) − ∑<sub>k=0</sub><sup>N</sup> aₖxᵏ = o(xᴺ) as x → 0.

**Problem.** A function's Poincaré asymptotic expansion is uniquely determined by f, and asymptotic expansions can be added, multiplied, and integrated term by term even when the series diverges for every x ≠ 0.

**How the definition helps.** Fixing N and letting x → 0 rather than fixing x and letting N → ∞ recovers each coefficient recursively via a<sub>N</sub> = lim<sub>x→0</sub> x<sup>−N</sup>(f(x) − ∑<sub>k&lt;N</sub> aₖxᵏ), proving uniqueness immediately (our own). Finite-N remainder bounds o(xᴺ) combine under sums, products, and integration without needing convergence as N → ∞ (our own).

**Wikipedia:** [Asymptotic expansion](https://en.wikipedia.org/wiki/Asymptotic_expansion). It says: “Although divergent, the truncated series provides an approximation with increasing accuracy as the function's argument approaches the asymptotic limit.”

**Sources:**

- H. Poincaré, Sur les intégrales irrégulières des équations linéaires, Acta Math. 8 (1886), 295–344

### Subadditivity forces linear averages to converge to their infimum

**Remember:** If a<sub>m+n</sub> ≤ aₘ + aₙ for all m, n ≥ 1, dividing n by a fixed m forces lim aₙ/n = inf aₙ/n.

*True by definition.* Rank \#3674. MSC 40A05 (Convergence and divergence of series and sequences), 97I70. arXiv math.CA, math.HO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A real sequence (aₙ) for n ≥ 1 is subadditive if a<sub>m+n</sub> ≤ aₘ + aₙ for all positive integers m and n.

**Problem.** Fekete's subadditive lemma: for every subadditive sequence (aₙ), the limit lim<sub>n→∞</sub> aₙ/n exists and equals inf<sub>n≥1</sub> aₙ/n (possibly −∞).

**How the definition helps.** Fix any m ≥ 1 and write n = qm + r with 0 ≤ r &lt; m; subadditivity gives aₙ ≤ q aₘ + aᵣ (our own). Dividing by n and letting n → ∞ kills the remainder term aᵣ/n, yielding lim sup aₙ/n ≤ aₘ/m for every m (our own). Taking the infimum over m gives lim sup aₙ/n ≤ inf aₘ/m ≤ lim inf aₙ/n, forcing equality (our own).

**Wikipedia:** [Subadditivity](https://en.wikipedia.org/wiki/Subadditivity). It says: “A useful result pertaining to subadditive sequences is Fekete's lemma.”

**Sources:**

- M. Fekete, Über die Verteilung der Wurzeln bei gewissen algebraischen Gleichungen mit ganzzahligen Koeffizienten, Math. Z. 17 (1923), 228–249

### Summable supremum norms give uniform convergence (Weierstrass)

**Remember:** Normal convergence ∑‖fₙ‖<sub>∞</sub> &lt; ∞ bounds all pointwise tails simultaneously, giving uniform convergence in one step.

*Rules out counterexamples.* Rank \#3730. MSC 40A30 (Convergence and divergence of series and sequences of functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The supremum norm of a bounded function is the least upper bound of its magnitude over the domain. A series converges normally on a set if the sum of these norms is finite.

**Problem.** A normally convergent series of real functions converges uniformly.

**How the definition helps.** The sum of the supremum norms beyond N bounds every tail at every point at once, and it tends to zero, so the Cauchy criterion gives uniform convergence (our own). Pointwise convergence is not enough: on \[0, 1\] the continuous functions (1 − x)xⁿ, n ≥ 0, sum to 1 below 1 and to 0 at 1 (our own). That discontinuous sum rules out uniform convergence (our own).

**Wikipedia:** [Normal convergence](https://en.wikipedia.org/wiki/Normal_convergence). It says: “if the series of uniform norms of the terms of the series converges”

**Paper or page:** [Weierstrass M-Test](https://proofwiki.org/wiki/Weierstrass_M-Test). It says: “Then ∑ from i = 1 to ∞ fᵢ converges uniformly on D.”

**Sources:** none listed.

### Root upper limits pin down the exact radius of convergence

**Remember:** 1/R = lim sup \|aₙ\|<sup>1/n</sup> gives the exact disk where ∑aₙzⁿ converges absolutely and outside which it diverges.

*Makes the theorem clean to state or prove.* Rank \#3789. MSC 40A30 (Convergence and divergence of series and sequences of functions), 30B10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a complex power series ∑aₙ(z − z₀)ⁿ, the Cauchy–Hadamard radius of convergence R ∈ \[0, ∞\] is defined by 1/R = lim sup<sub>n→∞</sub> \|aₙ\|<sup>1/n</sup> (with 1/0 = ∞ and 1/∞ = 0).

**Problem.** Cauchy–Hadamard theorem: the power series converges absolutely for \|z − z₀\| &lt; R, uniformly on compact subsets of that open disk, and diverges for \|z − z₀\| &gt; R.

**How the definition helps.** Applying the root test directly to the term sequence aₙ(z − z₀)ⁿ gives lim sup \|aₙ(z − z₀)ⁿ\|<sup>1/n</sup> = \|z − z₀\|/R (our own). Inside \|z − z₀\| &lt; R this upper limit is strictly below 1, giving geometric dominance and uniform convergence on every closed subdisk; outside it exceeds 1, so terms do not even vanish (our own).

**Wikipedia:** [Cauchy–Hadamard theorem](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Hadamard_theorem). It says: “a result in complex analysis named after the French mathematicians Augustin Louis Cauchy and Jacques Hadamard, describing the radius of convergence of a power series.”

**Sources:**

- J. Hadamard, Essai sur l'étude des fonctions données par leur développement de Taylor, J. Math. Pures Appl. (4) 8 (1892), 101–186

### Equicontinuity upgrades dense convergence to uniform convergence

**Remember:** One shared δ(ε) across all fₙ spreads pointwise convergence on a dense net to uniform convergence everywhere.

*Rules out counterexamples.* Rank \#4350. MSC 40A30 (Convergence and divergence of series and sequences of functions), 54C35. arXiv math.CA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A family of real functions on a metric space X is uniformly equicontinuous if each ε &gt; 0 has one δ &gt; 0 that works for every member h: \|h(x) − h(y)\| &lt; ε whenever d(x, y) &lt; δ.

**Problem.** On a compact metric space, a uniformly equicontinuous sequence of real functions that converges pointwise on a dense subset converges uniformly everywhere.

**How the definition helps.** One shared δ lets closeness at a test point control all the functions within δ of it, and compactness gives finitely many test points from the dense set within δ of everything. Convergence at those finitely many points makes late functions close there, and the triangle inequality spreads this everywhere (our own). The sequence is therefore uniformly Cauchy and converges uniformly by completeness of ℝ (our own).

**nLab:** [equicontinuous family of functions](https://ncatlab.org/nlab/show/equicontinuous+family+of+functions). It says: “Nevertheless, given a family of functions, we may have that f(x) is arbitrarily close to f(y) for every function f in the family at once whenever x is sufficiently close to y.”

**Wikipedia:** [Arzelà–Ascoli theorem](https://en.wikipedia.org/wiki/Arzel%C3%A0%E2%80%93Ascoli_theorem). It says: “There exists an integer K such that each open interval Uⱼ, 1 ≤ j ≤ J, contains a rational xₖ with 1 ≤ k ≤ K.”

**Sources:** none listed.

### Absolute convergence of one factor saves Cauchy products

**Remember:** Cauchy products weight one series's partial sums by the other's terms, so one absolute sum guarantees Mertens.

*Rules out counterexamples.* Rank \#5728. MSC 40A05 (Convergence and divergence of series and sequences), 40B05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Cauchy product of Σaₙ and Σbₙ, indexed from zero, is the series with nth term a₀bₙ + a₁bₙ₋₁ + ⋯ + aₙb₀. A series Σaₙ converges absolutely if ∑\|aₙ\| is finite, so its terms have a small total size far out.

**Problem.** If two series converge and one converges absolutely, their Cauchy product converges to the product of their sums.

**How the definition helps.** The Nth partial sum of the Cauchy product is ∑ₖ₌₀ᴺ aₖB<sub>N−k</sub>, the partial sums B<sub>m</sub> of Σbₙ weighted by the terms aₖ (our own). Subtracting the sum B of Σbₙ, this is A<sub>N</sub>·B plus ∑ₖ aₖ(B<sub>N−k</sub> − B), where A<sub>N</sub> is a partial sum of Σaₙ (our own). The differences B<sub>m</sub> − B are bounded and tend to zero, so late weights contribute at most a bound times their small absolute total, and each early weight multiplies a vanishing difference (our own). Squaring the alternating series with magnitudes 1/√(n + 1) gives product terms of size at least one, so absolute convergence of one series cannot be dropped (our own).

**Wikipedia:** [Cauchy product](https://en.wikipedia.org/wiki/Cauchy_product). It says: “if both sequences are conditionally convergent, the Cauchy product does not have to converge towards the product of the two series, as the following example shows”

**Sources:** none listed.

### Positive denominator increments justify Stolz–Cesàro averages

**Remember:** Strictly increasing bₙ → ∞ makes long slopes weighted averages of local slopes (aₙ₊₁ − aₙ)/(bₙ₊₁ − bₙ).

*Rules out counterexamples.* Rank \#8720. MSC 40A05 (Convergence and divergence of series and sequences). arXiv math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For real sequences aₙ and bₙ, with bₙ strictly increasing to infinity, the local slope at n is (aₙ₊₁ − aₙ)/(bₙ₊₁ − bₙ).

**Problem.** If the local slopes converge to a finite limit, then aₙ/bₙ converges to the same limit.

**How the definition helps.** Every step bₙ₊₁ − bₙ is positive, so the slope (a<sub>N</sub> − a<sub>m</sub>)/(b<sub>N</sub> − b<sub>m</sub>) over a long stretch is an average of the local slopes, weighted by these steps. So a long-stretch slope approaches the limit of the local slopes, and a fixed initial part vanishes after division by bₙ (our own). Without increasing b the claim fails: our own example has aₙ = n, b(2k) = k and b(2k + 1) = (k + 1)² + 1. The local slopes tend to zero, yet a(2k)/b(2k) = 2 for every k ≥ 1.

**Wikipedia:** [Stolz–Cesàro theorem](https://en.wikipedia.org/wiki/Stolz%E2%80%93Ces%C3%A0ro_theorem). It says: “Since (bₙ) is strictly increasing, bₙ₊₁ − bₙ &gt; 0”

**Sources:** none listed.

### Matrix convergents make simple continued fractions converge

**Remember:** Encoding convergents pₖ/qₖ in 2×2 determinant −1 matrices yields alternating gaps (−1)<sup>k+1</sup>/(qₖqₖ₋₁) → 0.

*Makes the theorem clean to state or prove.* Rank \#9416. MSC 40A15 (Convergence and divergence of continued fractions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A simple continued fraction has an integer digit a₀ and positive integer digits a₁, a₂, …. Its kth convergent pₖ/qₖ is the value of the finite truncation a₀ + 1/(a₁ + 1/(⋯ + 1/aₖ)). The numbers pₖ and qₖ form the first column of the product of the matrices with rows (aⱼ, 1) and (1, 0), for j = 0 to k.

**Problem.** The convergents of every infinite simple continued fraction converge to a real number.

**How the definition helps.** Each matrix has determinant −1, so pₖqₖ₋₁ − pₖ₋₁qₖ = (−1)ᵏ⁺¹. Dividing this identity by qₖqₖ₋₁ shows that consecutive convergents differ by (−1)ᵏ⁺¹/(qₖqₖ₋₁), with alternating sign (our own). Positive digits in qₖ = aₖqₖ₋₁ + qₖ₋₂ make the denominators grow without bound (our own). The convergents are then partial sums of an alternating series whose terms decrease to zero, so they converge.

**Paper or page:** [Difference between Adjacent Convergents of Simple Continued Fraction](https://proofwiki.org/wiki/Difference_between_Adjacent_Convergents_of_Simple_Continued_Fraction). It says: “Cₖ − Cₖ₋₁ = pₖ/qₖ − pₖ₋₁/qₖ₋₁ = (−1)ᵏ⁺¹/(qₖ qₖ₋₁)”

**Sources:** none listed.

### Compact subsets capture local uniform convergence

**Remember:** Convergence is locally uniform iff uniform on every compact set, since finite subcovers merge local cutoffs.

*Makes the theorem clean to state or prove.* Rank \#9482. MSC 40A30 (Convergence and divergence of series and sequences of functions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Local uniform convergence means that every point has a neighborhood where convergence is uniform. Compact convergence means uniform convergence on each compact subset, which on the real line means a closed and bounded subset.

**Problem.** On an open interval, local uniform convergence is equivalent to uniform convergence on every compact subset.

**How the definition helps.** Compactness reduces the local bounds to finitely many, so the largest cutoff index works throughout the compact set. For the reverse implication, our own proof places each point inside a closed subinterval contained in the open interval. Uniform convergence on that closed subinterval gives the required neighborhood.

**Paper or page:** [Local Uniform Convergence Implies Compact Convergence](https://proofwiki.org/wiki/Local_Uniform_Convergence_Implies_Compact_Convergence). It says: “Let fₙ converge locally uniformly to f : X → M. Then fₙ converges compactly to f.”

**Sources:** none listed.

### Tail bounds let the ratio test work without a ratio limit

**Remember:** Testing lim sup \|aₙ₊₁/aₙ\| &lt; 1 and lim inf \|aₙ₊₁/aₙ\| &gt; 1 decides convergence even when consecutive ratios oscillate.

*Makes the theorem clean to state or prove.* Rank \#11811. MSC 40A05 (Convergence and divergence of series and sequences). arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For ratios rₙ = \|aₙ₊₁\|/\|aₙ\|, the upper limit is the infimum of the tail suprema sup<sub>k≥n</sub> r<sub>k</sub>, and the lower limit is the supremum of the tail infima. Both may be infinite.

**Problem.** For eventually nonzero terms, form each ratio by dividing the next term’s magnitude by the current one. An upper limit below 1 guarantees absolute convergence, while a lower limit above 1 guarantees divergence.

**How the definition helps.** If the upper limit is below 1, some tail supremum is below a fixed q &lt; 1, so the later magnitudes are bounded by a convergent geometric series (our own). If the lower limit is above 1, some tail infimum exceeds 1, so the magnitudes eventually increase and cannot tend to zero (our own).

**Wikipedia:** [Ratio test](https://en.wikipedia.org/wiki/Ratio_test). It says: “cases where the limit L fails to exist, if limit superior and limit inferior are used.”

**Sources:** none listed.

### Summable increments keep infinite products nonzero

**Remember:** Writing factors as 1 + tₙ with ∑\|tₙ\| &lt; ∞ makes ∑log(1 + tₙ) converge, keeping the product limit nonzero.

*Rules out counterexamples.* Rank \#11857. MSC 40A20 (Convergence and divergence of infinite products). arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A real product of factors 1 + tₙ converges absolutely when ∑\|tₙ\| is finite, so the logarithms of its late factors have a finite sum.

**Problem.** If a real product of factors 1 + tₙ converges absolutely and each factor is nonzero, its partial products tend to a nonzero limit.

**How the definition helps.** Once \|tₙ\| &lt; 1/2, \|log(1 + tₙ)\| ≤ 2\|tₙ\|, so the logarithms of the tail factors have a convergent sum (our own). Exponentiating gives a positive tail limit, and the finite product of the earlier nonzero factors is nonzero (our own). The factors 1 − 1/n for n ≥ 2 tend to one, yet their product up to N is 1/N, which tends to zero (our own).

**Paper or page:** [Absolutely Convergent Product Does not Diverge to Zero](https://proofwiki.org/wiki/Absolutely_Convergent_Product_Does_not_Diverge_to_Zero). It says: “Then it is not divergent to 0.”

**Sources:** none listed.

### Intersecting closed tails makes subsequential limits a closed set

**Remember:** Cluster points are the intersection of all tail closures, immediately making subsequential limits a closed set.

*True by definition.* Rank \#12367. MSC 40A05 (Convergence and divergence of series and sequences), 26A03. arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A cluster point of a sequence is a point in the closure of every tail, so every open interval around it contains terms with arbitrarily late indices.

**Problem.** The cluster points of a real sequence form a closed set. They are exactly the limits of its convergent subsequences.

**How the definition helps.** The set of cluster points is an intersection of closed sets, so it is closed (our own). The limit of a subsequence has terms of every tail in each interval around it, so it is a cluster point (our own). Conversely, choosing successive terms within 1/n of a cluster point, each later than the last, gives a subsequence converging to it (our own).

**nLab:** [limit point](https://ncatlab.org/nlab/show/limit+point). It says: “the closure of A is the set of all adherent points of A”

**Sources:**

- [Walter Rudin, Principles of Mathematical Analysis, 3rd ed. (1976), Theorem 3.7](https://www.lehman.edu/faculty/rbettiol/lehman_teaching/2020mat320/baby_Rudin.pdf)

### Uniformly bounded variation powers Abel's uniform test

**Remember:** One uniform bound on ∑\|wₙ₊₁(x) − wₙ(x)\| keeps summation by parts from amplifying uniformly small series tails.

*Makes the theorem clean to state or prove.* Rank \#12407. MSC 40A30 (Convergence and divergence of series and sequences of functions), 30B10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Weights wₙ(x) on X have uniformly bounded variation if one finite constant bounds the total variation ∑ₙ \|wₙ₊₁(x) − wₙ(x)\| for every x ∈ X.

**Problem.** A uniformly convergent series stays uniformly convergent under termwise multiplication by uniformly bounded weights with uniformly bounded total variation. In particular, if ∑ aₙ converges, then ∑ aₙxⁿ converges uniformly on \[0, 1\].

**How the definition helps.** Summation by parts rewrites a tail of the weighted series through partial sums of the tail and weight differences, so the total variation bounds all the differences at once. In our own proof, the largest tail partial sum is multiplied by at most the weight bound plus the variation bound, and uniform convergence makes those partial sums uniformly small. For the weights xⁿ on \[0, 1\], both the weights and their total variation are at most one.

**Paper or page:** [Abel's Test for Uniform Convergence](https://proofwiki.org/wiki/Abel's_Test_for_Uniform_Convergence). It says: “∑ \|aₙ(z) − aₙ₊₁(z)\| is convergent with a sum which is bounded in K”

**Sources:** none listed.

### Geometric error models make Aitken's Δ² step exact

**Remember:** Fitting three successive terms to L + Arʲ eliminates the geometric error in one step: L = y₀ − (Δy₀)²/Δ²y₀.

*True by definition.* Rank \#12747. MSC 40A25 (Approximation to limiting values (summation of series, etc.)). arXiv math.CA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Aitken's step treats three successive values y₀, y₁, y₂ as a limit plus a geometric error, yⱼ = L + Arʲ for j = 0, 1, 2 with 0 &lt; \|r\| &lt; 1. When this fit has a unique constant L, the step returns L.

**Problem.** For a sequence with exactly that geometric error and nonzero amplitude, one Aitken step returns the true limit.

**How the definition helps.** In our own calculation the exact model fits, and its nonzero amplitude makes the two successive increments u and v nonzero. Their ratio v/u uniquely determines r. Solving for L gives y₀−u²/(v−u), the Aitken value and the limit of the model sequence.

**Wikipedia:** [Aitken's delta-squared process](https://en.wikipedia.org/wiki/Aitken%27s_delta-squared_process). It says: “aₙ = xₙ − (Δxₙ)²/Δ²xₙ”

**Sources:** none listed.

### Uniformly small tails let limits pass through improper integrals

**Remember:** One cutoff U keeping every ∫<sub>u</sub><sup>v</sup> fₙ below ε reduces limit interchange on \[a, ∞) to a single bounded interval.

*Rules out counterexamples.* Rank \#13031. MSC 40A10 (Convergence and divergence of integrals), 26A42. arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A sequence of functions has uniformly small integral tails if each ε &gt; 0 has one cutoff U that works for every function: each integral over \[u, v\] with U ≤ u &lt; v has size below ε.

**Problem.** Suppose locally Riemann integrable functions on \[a, ∞) converge uniformly to f on every closed bounded subinterval and have uniformly small integral tails. Their improper integrals exist and converge to the improper integral of f.

**How the definition helps.** The tail condition gives each improper integral by the Cauchy test, and passes to f on each bounded interval (our own). So every integral, and that of f, is within ε of its integral up to one common cutoff, where uniform convergence finishes the proof (our own). Without tail control, fₙ = 1/n on \[0, n\] and 0 elsewhere converge uniformly to zero but have integral one (our own).

**Wikipedia:** [Riemann integral](https://en.wikipedia.org/wiki/Riemann_integral). It says: “The sequence (fₙ) converges uniformly to the zero function”

**Sources:** none listed.

### Zero natural density lets statistical limits ignore sparse outliers

**Remember:** xₙ → L statistically when \#{k ≤ n : \|xₖ − L\| ≥ ε}/n → 0, matching ordinary convergence on a density-1 set.

*Makes the theorem clean to state or prove.* Rank \#13046. MSC 40A35 (Ideal and statistical convergence), 11B05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A subset A ⊂ ℕ has natural density 0 if \|A ∩ {1, …, n}\|/n → 0 as n → ∞. A sequence (xₙ) converges statistically to L if for every ε &gt; 0 the exceptional set {k : \|xₖ − L\| ≥ ε} has natural density 0.

**Problem.** A sequence converges statistically to L if and only if it converges ordinarily to L along some index set of natural density 1.

**How the definition helps.** Because finite unions of density-0 sets still have density 0, statistical limits are unique and linear (our own). Taking nested exceptional sets Aⱼ = {k : \|xₖ − L\| ≥ 1/j} and delaying each cutoff nⱼ until the density of A₁ ∪ ⋯ ∪ Aⱼ stays below 1/j builds one density-0 set outside which xₙ → L ordinarily (our own).

**Wikipedia:** [Natural density](https://en.wikipedia.org/wiki/Natural_density). It says: “If an integer is randomly selected from the interval \[1, n\], then the probability that it belongs to A is the ratio of the number of elements of A in \[1, n\] to the total number of elements in \[1, n\].”

**Sources:**

- H. Fast, Sur la convergence statistique, Colloq. Math. 2 (1951), 241–244

### Cauchy integral tails make Dirichlet's test a single-interval bound

**Remember:** Requiring ∫<sub>u</sub><sup>v</sup> to stay small for all v &gt; u lets integration by parts bound tails uniformly by 2Mg(u).

*True by definition.* Rank \#13153. MSC 40A10 (Convergence and divergence of integrals), 26A42. arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In the Cauchy form of improper convergence, the integral over \[u, v\] must become small, for all v &gt; u at once, as u grows.

**Problem.** Let f be continuous on \[a, ∞) with a bounded primitive F, meaning F′ = f. If g is continuously differentiable, nonnegative, nonincreasing, and tends to zero, then the improper integral of fg converges.

**How the definition helps.** Integrating by parts on \[u, v\], with M a bound for \|F\|, gives boundary terms of size at most M(g(u) + g(v)) (our own). Because g′ ≤ 0, the remaining integral of Fg′ has size at most M(g(u) − g(v)) (our own). The total bound 2Mg(u) does not depend on v and tends to zero, which is the Cauchy form (our own).

**Wikipedia:** [Dirichlet's test](https://en.wikipedia.org/wiki/Dirichlet%27s_test). It says: “An analogous statement for convergence of improper integrals is proven using integration by parts.”

**Sources:** none listed.

### Quotienting out vanishing errors makes limits preserve arithmetic

**Remember:** Equating bounded sequences whose difference tends to 0 makes sum and product limit rules ring homomorphisms.

*True by definition.* Rank \#13305. MSC 40A05 (Convergence and divergence of series and sequences). arXiv math.CA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two bounded real sequences are equivalent if their termwise difference tends to zero. A sequence converges to L exactly when it is equivalent to the constant sequence L (our own).

**Problem.** The termwise sum and product of convergent real sequences converge to the sum and product of their limits, respectively.

**How the definition helps.** Termwise sums and products of equivalent sequences stay equivalent (our own). So each convergent sequence can be replaced by its constant limit, and the termwise sum and product are equivalent to the constant sequences L + M and LM (our own). Products stay equivalent because replacing one factor changes the product by a vanishing error times a bounded factor, which still tends to zero (our own).

**Paper or page:** [Sum of Convergent Sequences in Topological Vector Space is Convergent](https://proofwiki.org/wiki/Sum_of_Convergent_Sequences_in_Topological_Vector_Space_is_Convergent). It says: “xₙ + yₙ → x + y”

**Sources:** none listed.

### Dominant denominators force generalized continued fractions to converge

**Remember:** Requiring \|bₙ\| ≥ \|aₙ\| + 1 makes denominators grow inductively, forcing absolute convergence to \|x\| ≤ 1.

*Rules out counterexamples.* Rank \#13373. MSC 40A15 (Convergence and divergence of continued fractions). arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A generalized continued fraction a₁/(b₁ + a₂/(b₂ + ⋯)) satisfies the Śleszyński–Pringsheim condition if \|bₙ\| ≥ \|aₙ\| + 1 for every n ≥ 1.

**Problem.** Śleszyński–Pringsheim theorem: if \|bₙ\| ≥ \|aₙ\| + 1 for all n ≥ 1, the continued fraction converges absolutely to a limit x with \|x\| ≤ 1.

**How the definition helps.** From the recurrence Bₙ = bₙBₙ₋₁ + aₙBₙ₋₂ and \|bₙ\| ≥ \|aₙ\| + 1, induction gives \|Bₙ\| − \|Bₙ₋₁\| ≥ \|aₙ\|(\|Bₙ₋₁\| − \|Bₙ₋₂\|) ≥ \|a₁⋯aₙ\| &gt; 0 (our own). Thus the telescoping convergent differences \|Aₙ/Bₙ − Aₙ₋₁/Bₙ₋₁\| = \|a₁⋯aₙ\|/(\|Bₙ\|\|Bₙ₋₁\|) are bounded by 1/\|Bₙ₋₁\| − 1/\|Bₙ\|, whose sum is at most 1 (our own).

**Wikipedia:** [Śleszyński–Pringsheim theorem](https://en.wikipedia.org/wiki/%C5%9Aleszy%C5%84ski%E2%80%93Pringsheim_theorem). It says: “if n is a positive integer and (aₙ), (bₙ) are sequences of real numbers such that \|bₙ\| ≥ \|aₙ\| + 1 for all n”

**Sources:**

- A. Pringsheim, Ueber die Convergenz unendlicher Kettenbrüche, Sitzungsber. Math.-Phys. Kl. Bayer. Akad. Wiss. 28 (1898), 295–324

### Nonnegativity lets double series commute without finite bounds (Tonelli)

**Remember:** Nonnegative terms a<sub>m,n</sub> ≥ 0 cannot cancel, so ∑ₘ ∑ₙ a<sub>m,n</sub> = ∑ₙ ∑ₘ a<sub>m,n</sub> always holds in \[0, ∞\].

*Rules out counterexamples.* Rank \#2905. MSC 40B05 (Multiple sequences and series), 28A35. arXiv math.CA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A nonnegative double series ∑<sub>m,n</sub> a<sub>m,n</sub> has a<sub>m,n</sub> ≥ 0 for all m, n ∈ ℕ, with sums evaluated in the extended nonnegative reals \[0, ∞\].

**Problem.** Tonelli's theorem for double series: for any double sequence a<sub>m,n</sub> ≥ 0, the iterated sums ∑<sub>m</sub> ∑n a{m,n}, ∑<sub>n</sub> ∑m a{m,n}, and the unordered supremum over finite rectangles are always equal in \[0, ∞\].

**How the definition helps.** Without negative terms no partial cancellation can hide divergent blocks, so every finite rectangle sum bounds and is bounded by both iterated sums monotonically (our own). Proving finite absolute convergence for Fubini's theorem on signed series is now reduced to checking just one iterated sum of \|a<sub>m,n</sub>\| (our own).

**Wikipedia:** [Fubini's theorem](https://en.wikipedia.org/wiki/Fubini%27s_theorem). It says: “Tonelli's theorem, introduced by Leonida Tonelli in 1909, is similar but is applied to a non-negative measurable function rather than to an integrable function over its domain.”

**Sources:**

- Gerald B. Folland, Real Analysis, 2nd ed. (1999), Theorem 2.37

### Absolute convergence makes double series independent of summation order

**Remember:** If ∑\|a<sub>m,n</sub>\| &lt; ∞, one finite rectangle leaves tiny tail, so rows, columns, and diagonals give the same sum.

*Rules out counterexamples.* Rank \#3864. MSC 40B05 (Multiple sequences and series). arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A double series ∑<sub>m,n≥1</sub> a<sub>m,n</sub> converges absolutely if the sums of \|a<sub>m,n</sub>\| over all finite subsets of ℕ × ℕ share a finite upper bound.

**Problem.** Pringsheim–Fubini theorem for double series: if ∑<sub>m,n</sub> \|a<sub>m,n</sub>\| &lt; ∞, then every row sum, every column sum, both iterated sums, and every bijection enumeration converge to the same value.

**How the definition helps.** Pick a finite rectangle R whose complement has total absolute sum below ε (our own). Any partial sum—by rows, columns, squares, or diagonals—that covers R differs from the sum over R by at most ε, so all summation orders share the same limit (our own). Without absolute convergence, iterated sums can disagree.

**Wikipedia:** [Fubini's theorem](https://en.wikipedia.org/wiki/Fubini%27s_theorem). It says: “A related result is often called Fubini's theorem for infinite series, although it is due to Alfred Pringsheim.”

**Sources:**

- T. J. I'A. Bromwich, An Introduction to the Theory of Infinite Series (1908)

### Dominating bounds let limits pass through infinite sums (Tannery)

**Remember:** If aₖ(n) → bₖ and \|aₖ(n)\| ≤ Mₖ with ∑ Mₖ &lt; ∞, the uniform tail bound lets limₙ ∑ aₖ(n) = ∑ bₖ.

*Rules out counterexamples.* Rank \#4422. MSC 40B05 (Multiple sequences and series), 40A05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A double sequence aₖ(n) is dominated by a summable majorant if \|aₖ(n)\| ≤ Mₖ for all n and k with ∑<sub>k=0</sub><sup>∞</sup> Mₖ &lt; ∞, and aₖ(n) → bₖ as n → ∞ for each fixed k.

**Problem.** Tannery's theorem: if Sₙ = ∑<sub>k=0</sub><sup>n</sup> aₖ(n) has pointwise limits aₖ(n) → bₖ and a summable majorant \|aₖ(n)\| ≤ Mₖ with ∑ Mₖ &lt; ∞, then lim<sub>n→∞</sub> Sₙ = ∑<sub>k=0</sub><sup>∞</sup> bₖ.

**How the definition helps.** The single summable majorant ∑ Mₖ &lt; ∞ forces the tail ∑<sub>k&gt;N</sub> \|aₖ(n)\| to be uniformly small for all n simultaneously, reducing the limit to a finite sum of N terms (our own). In measure theory this is Lebesgue's dominated convergence theorem on ℓ¹; the work shifts to finding a convergent majorant Mₖ (such as \|x\|ᵏ/k! for (1 + x/n)ⁿ) (our own).

**Wikipedia:** [Tannery's theorem](https://en.wikipedia.org/wiki/Tannery%27s_theorem). It says: “Tannery's theorem follows directly from Lebesgue's dominated convergence theorem applied to the sequence space ℓ1.”

**Sources:**

- T. J. I'A. Bromwich, An Introduction to the Theory of Infinite Series (1908), §49

### Multi-index tuples compress multivariate series into 1D identities

**Remember:** Packaging α = (α₁,…,αₙ) with \|α\|, α!, and x<sup>α</sup> collapses multivariable Taylor and binomial series to 1D form.

*Makes the theorem clean to state or prove.* Rank \#5790. MSC 40B05 (Multiple sequences and series), 26B05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An n-dimensional multi-index α = (α₁,…,αₙ) ∈ ℕ₀ⁿ defines length \|α\| = ∑ αᵢ, factorial α! = ∏ αᵢ!, power x<sup>α</sup> = ∏ xᵢ<sup>αᵢ</sup>, and partial derivative ∂<sup>α</sup> = ∏ ∂ᵢ<sup>αᵢ</sup>.

**Problem.** Multivariate calculus identities—the multinomial theorem, Leibniz product rule, and multivariable Taylor series ∑ c\_α x<sup>α—take</sup> the exact same form as their one-variable counterparts in multi-index notation.

**How the definition helps.** Because the tuple operations factor coordinatewise, every product of 1D binomial or Taylor identities multiplies immediately into a single multi-index sum without nested summation bookkeeping (our own). The analytic work of checking domain-of-convergence shapes remains, but the algebra is completely streamlined (our own).

**Wikipedia:** [Multi-index notation](https://en.wikipedia.org/wiki/Multi-index_notation). It says: “Multi-index notation is a mathematical notation that simplifies formulas used in multivariable calculus, partial differential equations and the theory of distributions, by generalising the concept of an integer index to an ordered tuple of indices.”

**Sources:**

- Lars Hörmander, The Analysis of Linear Partial Differential Operators I (1983), Ch. 1

### Uniformity in one index makes iterated limits commute (Moore–Osgood)

**Remember:** Uniform convergence a<sub>n,m</sub> → bₘ in m plus pointwise a<sub>n,m</sub> → cₙ makes iterated limits equal the double limit.

*Rules out counterexamples.* Rank \#6413. MSC 40B05 (Multiple sequences and series), 40A30. arXiv math.CA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A double sequence (a<sub>n,m</sub>) converges uniformly in m to bₘ if each ε &gt; 0 has one N such that \|a<sub>n,m</sub> − bₘ\| &lt; ε for all n &gt; N and every m simultaneously.

**Problem.** Moore–Osgood theorem: if lim<sub>n→∞</sub> a<sub>n,m</sub> = bₘ uniformly in m and lim<sub>m→∞</sub> a<sub>n,m</sub> = cₙ exists for each n, then lim bₘ, lim cₙ, and the Pringsheim double limit all exist and are equal.

**How the definition helps.** Uniformity makes \|a<sub>n,m</sub> − a<sub>k,m</sub>\| &lt; ε/3 for all n, k &gt; N and every m; letting m → ∞ shows \|cₙ − cₖ\| ≤ ε/3, so (cₙ) is Cauchy and converges to some L (our own). The triangle inequality with one large n then puts a<sub>n,m</sub> and bₘ within ε of L for all large m, yielding all three limits equal to L (our own).

**Wikipedia:** [Iterated limit](https://en.wikipedia.org/wiki/Iterated_limit). It says: “A sufficient condition for interchanging limits is given by the Moore–Osgood theorem. The essence of the interchangeability depends on uniform convergence.”

**Sources:**

- W. F. Osgood, Lehrbuch der Funktionentheorie (1907)

### Cesàro averaging rescues Cauchy products of conditional series

**Remember:** Cauchy products of two conditionally convergent series may diverge, yet Cesàro averaging always sums them to AB.

*Makes the theorem clean to state or prove.* Rank \#9547. MSC 40B05 (Multiple sequences and series), 40G05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Cauchy product of ∑<sub>i=0</sub><sup>∞</sup> aᵢ and ∑<sub>j=0</sub><sup>∞</sup> bⱼ is the discrete convolution series ∑<sub>k=0</sub><sup>∞</sup> cₖ with cₖ = ∑<sub>l=0</sub><sup>k</sup> a<sub>l</sub> b<sub>k−l</sub>.

**Problem.** Cesàro's theorem on Cauchy products: if ∑ aₙ is (C, r)-summable to A and ∑ bₙ is (C, s)-summable to B (r, s &gt; −1), then their Cauchy product is (C, r + s + 1)-summable to AB; in particular, two convergent series have a (C, 1)-summable Cauchy product with sum AB.

**How the definition helps.** Taking the arithmetic mean of the Cauchy partial sums rewrites the average as a bilinear convolution of the two convergent partial-sum sequences Aₖ and Bₖ, smoothing out the conditional oscillations that defeat ordinary convergence (our own). More generally, binomial generating functions multiply (1 − x)<sup>−r−1</sup> and (1 − x)<sup>−s−1</sup> to give (1 − x)<sup>−(r+s+1)−1</sup>, making the order jump r + s + 1 automatic (our own).

**Wikipedia:** [Cauchy product](https://en.wikipedia.org/wiki/Cauchy_product). It says: “In cases where the two sequences are convergent but not absolutely convergent, the Cauchy product is still Cesàro summable.”

**Sources:**

- G. H. Hardy, Divergent Series (1949), Theorem 164

### Pringsheim double limits force existing iterated limits to agree

**Remember:** Requiring \|a<sub>n,m</sub> − L\| &lt; ε whenever both n, m &gt; N forces any existing row or column limits to approach L.

*True by definition.* Rank \#11907. MSC 40B05 (Multiple sequences and series). arXiv math.CA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A double sequence (a<sub>n,m</sub>) converges in Pringsheim's sense to L if for every ε &gt; 0 there is N such that \|a<sub>n,m</sub> − L\| &lt; ε whenever both n &gt; N and m &gt; N.

**Problem.** If (a<sub>n,m</sub>) has Pringsheim double limit L, and the single limits Aₙ = lim<sub>m→∞</sub> a<sub>n,m</sub> and Bₘ = lim<sub>n→∞</sub> a<sub>n,m</sub> exist for large indices, then both iterated limits exist and equal L.

**How the definition helps.** Fix any n &gt; N and let m → ∞ in the inequality \|a<sub>n,m</sub> − L\| &lt; ε; closedness of the bound gives \|Aₙ − L\| ≤ ε for all n &gt; N, so lim Aₙ = L (our own). The same argument in the other order gives lim Bₘ = L, whereas a<sub>n,m</sub> = n/(n + m) has unequal iterated limits 0 and 1 and no Pringsheim limit (our own).

**Wikipedia:** [Iterated limit](https://en.wikipedia.org/wiki/Iterated_limit). It says: “for all ε &gt; 0, there exist N = N(ε) ∈ ℕ such that n, m &gt; N implies \|a<sub>n,m</sub> − L\| &lt; ε.”

**Sources:**

- A. Pringsheim, Elementare Theorie der unendlichen Doppelreihen, Sitzungsber. Math.-Phys. Kl. Bayer. Akad. Wiss. 27 (1897), 101–152

### Row norms, unit sums, and vanishing columns make matrices regular

**Remember:** A matrix preserves all limits iff columns tend to 0, row sums tend to 1, and row ℓ¹-norms stay uniformly bounded.

*Rules out counterexamples.* Rank \#2146. MSC 40C05 (Matrix methods for summability). arXiv math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A matrix A = (aₙₖ) defines a linear summability method yₙ = ∑ₖ aₙₖxₖ; it is regular if xₙ → L implies yₙ → L. The Silverman–Toeplitz conditions require every column to tend to 0, row sums ∑ₖ aₙₖ to tend to 1, and the row ℓ¹-norms ∑ₖ \|aₙₖ\| to have a single uniform bound M.

**Problem.** Silverman–Toeplitz theorem: a matrix summability method is regular if and only if its columns tend to 0, its row sums tend to 1, and its absolute row sums are uniformly bounded.

**How the definition helps.** Splitting xₖ = L + (xₖ − L) bounds \|yₙ − L\| by \|L\|·\|∑aₙₖ − 1\|, finitely many vanishing column weights times a bound, and M times the late tail error (our own). Necessity follows by testing basis vectors eₖ, the constant sequence 1, and the uniform boundedness principle on the row functionals in c\* (our own). Without bounded row norms, xₙ + n(xₙ − xₙ₊₁) has unit row sums and vanishing columns yet blows up on (−1)ⁿ/n.

**Wikipedia:** [Silverman–Toeplitz theorem](https://en.wikipedia.org/wiki/Silverman%E2%80%93Toeplitz_theorem). It says: “A regular matrix summability method is a linear sequence transformation that preserves the limits of convergent sequences.”

**Sources:** none listed.

### Poisson's positive radial kernel turns Fourier series into harmonic functions

**Remember:** Damping modes by r<sup>\|n\|</sup> convolves with the positive Poisson kernel Pᵣ, giving a harmonic Abel sum on the disk.

*Makes the theorem clean to state or prove.* Rank \#3954. MSC 40C10 (Integral methods for summability), 42A24, 31A05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The Poisson kernel on the unit disk is Pᵣ(θ) = ∑<sub>n=−∞</sub><sup>∞</sup> r<sup>\|n\|</sup> e<sup>inθ</sup> = (1 − r²)/(1 − 2r cos θ + r²) for 0 ≤ r &lt; 1, which is positive, integrates to 1, and concentrates at θ = 0 as r → 1⁻.

**Problem.** For any continuous (or Lᵖ, 1 ≤ p &lt; ∞) periodic function f, the Abel–Poisson convolution (Pᵣ ∗ f)(θ) is harmonic on the unit disk and converges uniformly (or in Lᵖ) back to f as r → 1⁻.

**How the definition helps.** Because Pᵣ(θ) &gt; 0 everywhere with unit integral and vanishing tail outside \|θ\| ≥ δ, Abel–Poisson summation is a positive approximate identity that simultaneously solves the Dirichlet problem on the disk (our own). Passing from continuous functions to almost-everywhere boundary limits of L¹ functions still requires maximal-function estimates (our own).

**Wikipedia:** [Poisson kernel](https://en.wikipedia.org/wiki/Poisson_kernel). It says: “In mathematics, and specifically in potential theory, the Poisson kernel is an integral kernel, used for solving the two-dimensional Laplace equation, given Dirichlet boundary conditions on the unit disk.”

**Sources:**

- Yitzhak Katznelson, An Introduction to Harmonic Analysis, 3rd ed. (2004), Ch. I.2

### Summability kernels recover continuous functions by convolution

**Remember:** Kernels with ∫Kₙ = 1, bounded L¹ norm, and vanishing tails outside \|t\| &lt; δ force Kₙ \* f → f uniformly.

*True by definition.* Rank \#5850. MSC 40C10 (Integral methods for summability), 42A24. arXiv math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A sequence of integrable periodic (or real-line) functions (Kₙ) is a summability kernel (approximate identity) if ∫ Kₙ = 1, supₙ ∫ \|Kₙ\| &lt; ∞, and ∫<sub>\|t\|≥δ</sub> \|Kₙ(t)\| dt → 0 for every δ &gt; 0.

**Problem.** For any summability kernel (Kₙ) and every continuous periodic function f, the convolutions (Kₙ \* f)(x) = ∫ Kₙ(t) f(x − t) dt converge uniformly to f.

**How the definition helps.** Because ∫ Kₙ = 1, write (Kₙ \* f)(x) − f(x) = ∫ Kₙ(t)(f(x − t) − f(x)) dt (our own). Split the integral at \|t\| = δ: uniform continuity of f makes the inner part small against the bounded L¹ norm of Kₙ, while the boundedness of f makes the outer tail vanish as ∫<sub>\|t\|≥δ</sub> \|Kₙ\| → 0 (our own).

**Wikipedia:** [Summability kernel](https://en.wikipedia.org/wiki/Summability_kernel). It says: “Summability kernels are related to approximation of the identity; definitions of an approximation of identity vary, but sometimes the definition of an approximation of the identity is taken to be the same as for a summability kernel.”

**Sources:**

- Y. Katznelson, An Introduction to Harmonic Analysis, 3rd ed. (2004), Chapter I.2

### Constant-diagonal Toeplitz matrices turn matrix maps into convolution

**Remember:** Constant diagonals A<sub>i,j</sub> = a<sub>i−j</sub> turn matrix action into convolution, so Fourier symbols give exact ℓ² norms.

*Makes the theorem clean to state or prove.* Rank \#6488. MSC 40C05 (Matrix methods for summability), 47B35. arXiv math.CA, math.FA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Toeplitz matrix is a matrix whose entries are constant along every descending diagonal, A<sub>i,j</sub> = a<sub>i−j</sub>, depending only on the index difference i − j.

**Problem.** An infinite Toeplitz matrix with symbol f(e<sup>iθ</sup>) = ∑ aₖ e<sup>ikθ</sup> defines a bounded operator on ℓ² iff f ∈ L<sup>∞</sup>(𝕋), with operator norm equal to ‖f‖<sub>∞</sub>.

**How the definition helps.** Shift-invariance A<sub>i+1,j+1</sub> = A<sub>i,j</sub> turns matrix-vector multiplication (Ax)ᵢ = ∑ a<sub>i−j</sub> xⱼ into convolution on ℤ₊, which the Fourier transform diagonalizes into multiplication by f(e<sup>iθ</sup>) projected onto Hardy space H² (our own). Computing invertibility and Fredholm index then shifts to the winding number of f (our own).

**Wikipedia:** [Toeplitz matrix](https://en.wikipedia.org/wiki/Toeplitz_matrix). It says: “In linear algebra, a Toeplitz matrix or diagonal-constant matrix, named after Otto Toeplitz, is a matrix in which each descending diagonal from left to right is constant.”

**Sources:**

- Albrecht Böttcher &amp; Bernd Silbermann, Analysis of Toeplitz Operators, 2nd ed. (2006)

### Signed binomial matrices invert sequence transforms by squaring to I

**Remember:** The signed binomial matrix sₙ = ∑ (−1)ᵏ C(n, k) aₖ satisfies T² = I, inverting difference transforms instantly.

*True by definition.* Rank \#10328. MSC 40C05 (Matrix methods for summability), 05A10. arXiv math.CO, math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The binomial transform is the lower-triangular sequence transformation mapping (aₙ) to sₙ = ∑<sub>k=0</sub><sup>n</sup> (−1)ᵏ C(n, k) aₖ (equivalently computing its n-th forward differences with alternating signs).

**Problem.** Binomial inversion: the signed binomial transform matrix T satisfies T² = I, so applying the exact same matrix transform recovers aₙ = ∑<sub>k=0</sub><sup>n</sup> (−1)ᵏ C(n, k) sₖ and conjugates ordinary generating functions by x ↦ x/(1 − x).

**How the definition helps.** Representing forward differences as the operator T = (I − S) makes the binomial transform an exact matrix involution whose rows match the coefficients of (1 − x)ⁿ, so inversion is immediate from ((1 − x) composed with itself) = x (our own). Convergence improvement for alternating series then transfers via the Möbius map of singularities (our own).

**Wikipedia:** [Binomial transform](https://en.wikipedia.org/wiki/Binomial_transform). It says: “In combinatorics, the binomial transform is a sequence transformation (i.e., a transform of a sequence) that computes its forward differences.”

**Sources:**

- Donald E. Knuth, The Art of Computer Programming, Vol. 3 (1998), §5.2.2

### Riemann–Lebesgue forces Fourier coefficients of L¹ functions into c₀

**Remember:** Half-period phase cancellation bounds \|f̂(ξ)\| by ½ ∫ \|f(x) − f(x + π/ξ)\| dx, forcing every L¹ transform into c₀.

*Makes the theorem clean to state or prove.* Rank \#2980. MSC 40D20 (Summability and bounded fields of methods), 42A16. arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Riemann–Lebesgue lemma concerns the Fourier or Laplace transform f̂(ξ) = ∫ f(x) e<sup>−ix·ξ</sup> dx of any integrable function f ∈ L¹(ℝⁿ) (or periodic f ∈ L¹(𝕋)).

**Problem.** Riemann–Lebesgue lemma: the Fourier transform maps L¹(ℝⁿ) into C₀(ℝⁿ) (and Fourier coefficients map L¹(𝕋) into the null sequence space c₀), so \|f̂(ξ)\| → 0 as \|ξ\| → ∞.

**How the definition helps.** Shifting the integration variable by a half-period π/ξ flips the sign of e<sup>−ixξ</sup>, so averaging the two integrals bounds \|f̂(ξ)\| by half the L¹ translation modulus, which vanishes for dense continuous compactly supported functions (our own). Approximating general L¹ functions in norm closes the proof, while exact decay rates remain tied to smoothness (our own).

**Wikipedia:** [Riemann–Lebesgue lemma](https://en.wikipedia.org/wiki/Riemann%E2%80%93Lebesgue_lemma). It says: “In mathematics, the Riemann–Lebesgue lemma, named after Bernhard Riemann and Henri Lebesgue, states that the Fourier transform or Laplace transform of an L1 function vanishes at infinity.”

**Sources:**

- Walter Rudin, Real and Complex Analysis, 3rd ed. (1987), Theorem 5.15

### Diverging Dirichlet L¹ norms force continuous functions to diverge

**Remember:** Dirichlet kernel L¹ norms grow like (4/π²) log n, so Banach–Steinhaus forces continuous divergent Fourier series.

*Rules out counterexamples.* Rank \#4493. MSC 40D10 (Tauberian constants and oscillation limits in summability theory), 42A20. arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The n-th Lebesgue constant for trigonometric partial sums is the L¹ norm Lₙ = (1/2π) ∫<sub>−π</sub><sup>π</sup> \|Dₙ(x)\| dx of the Dirichlet kernel Dₙ(x) = sin((n + 1/2)x)/sin(x/2), which equals the operator norm of Sₙ on C(𝕋).

**Problem.** Because ‖Dₙ‖<sub>L¹</sub> = Ω(log n) → ∞, the uniform boundedness principle proves there exists a continuous periodic function (in fact a dense G\_δ set) whose Fourier partial sums diverge at a point.

**How the definition helps.** Identifying the operator norm of the partial-sum functional f ↦ (Sₙ f)(0) directly with the integral of \|Dₙ\| turns pointwise oscillation failure into a concrete elementary lower bound on ∫ \|sin((n+1/2)x)/x\| dx (our own). Replacing Dₙ by the nonnegative Fejér kernel drops the norm to 1 and restores uniform convergence (our own).

**Wikipedia:** [Dirichlet kernel](https://en.wikipedia.org/wiki/Dirichlet_kernel). It says: “Of particular importance is the fact that the L1 norm of Dn on \[0,2π\] diverges to infinity as n→∞.”

**Sources:**

- Yitzhak Katznelson, An Introduction to Harmonic Analysis, 3rd ed. (2004), Ch. II.1

### Kronecker's lemma turns weighted convergence into vanishing averages

**Remember:** If ∑ xₖ converges and 0 &lt; bₙ ↑ ∞, summation by parts forces the weighted average (1/bₙ) ∑<sub>k=1</sub><sup>n</sup> bₖ xₖ → 0.

*Makes the theorem clean to state or prove.* Rank \#5913. MSC 40D20 (Summability and bounded fields of methods), 40A05, 60F15. arXiv math.CA, math.PR. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Kronecker's lemma relates a convergent series ∑<sub>k=1</sub><sup>∞</sup> xₖ to the weighted partial sums (1/bₙ) ∑<sub>k=1</sub><sup>n</sup> bₖ xₖ for any positive nondecreasing sequence bₙ → ∞.

**Problem.** Kronecker's lemma: if ∑<sub>m=1</sub><sup>∞</sup> xₘ converges to a finite sum and 0 &lt; b₁ ≤ b₂ ≤ ⋯ with bₙ → ∞, then (1/bₙ) ∑<sub>k=1</sub><sup>n</sup> bₖ xₖ → 0 as n → ∞.

**How the definition helps.** Writing xₖ = Sₖ − S<sub>k−1</sub> and summing by parts expresses (1/bₙ) ∑ bₖ xₖ as Sₙ − (1/bₙ) ∑ (b<sub>k+1</sub> − bₖ) Sₖ, which is a regular weighted average of Sₖ subtracted from Sₙ, so both approach the same limit and cancel to 0 (our own). In probability this turns Kolmogorov's three-series convergence directly into the strong law of large numbers (our own).

**Wikipedia:** [Kronecker's lemma](https://en.wikipedia.org/wiki/Kronecker%27s_lemma). It says: “In mathematics, Kronecker's lemma (see, e.g., Shiryaev (1996, Lemma IV.3.2)) is a result about the relationship between convergence of infinite sums and convergence of sequences.”

**Sources:**

- A. N. Shiryaev, Probability, 2nd ed. (1996), Lemma IV.3.2

### Gibbs's 9% overshoot quantifies irreducible oscillation at jump discontinuities

**Remember:** Near a jump discontinuity, Fourier partial sums overshoot by (1/π)∫₀<sup>π</sup> (sin t/t) dt − 1/2 ≈ 9% for every N → ∞.

*Rules out counterexamples.* Rank \#6567. MSC 40D10 (Tauberian constants and oscillation limits in summability theory), 42A20. arXiv math.CA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Gibbs phenomenon is the non-vanishing uniform overshoot of partial Fourier sums S<sub>N</sub> f(x) near a jump discontinuity, approaching the universal Wilbraham–Gibbs constant (1/π) Si(π) − 1/2 ≈ 0.08949 of the jump height.

**Problem.** Even though S<sub>N</sub> f(x) converges pointwise at every point (and to the midpoint average at the jump), the supremum oscillation lim sup<sub>N→∞</sub> sup<sub>x</sub> \|S<sub>N</sub> f(x) − f(x)\| never tends to zero at a jump discontinuity.

**How the definition helps.** Rescaling the partial-sum integral at distance x = π/N from the jump collapses the Dirichlet kernel oscillation to the single universal sine integral Si(π), explaining why the \~9% peak narrows in width without shrinking in height (our own). Passing to nonnegative Cesàro (Fejér) means eliminates the negative lobes and removes the overshoot completely (our own).

**Wikipedia:** [Gibbs phenomenon](https://en.wikipedia.org/wiki/Gibbs_phenomenon). It says: “As more sinusoids are used, this approximation error approaches a limit of about 9% of the jump, though the infinite Fourier series sum does eventually converge almost everywhere.”

**Sources:**

- Antoni Zygmund, Trigonometric Series, 3rd ed. (2002), Vol. I, Ch. II.9

### Bounded monotone convergence factors preserve every convergent series

**Remember:** Monotone bounded factors (bₙ) have summable differences ∑\|bₙ₊₁ − bₙ\| &lt; ∞, so summation by parts preserves ∑ aₙ bₙ.

*Makes the theorem clean to state or prove.* Rank \#6634. MSC 40D15 (Convergence factors and summability factors), 40A05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A sequence (bₙ) is a convergence factor for convergent series if ∑ aₙ bₙ converges whenever ∑ aₙ converges; Abel's test states that any bounded monotone sequence (more generally, any sequence of bounded variation) has this property.

**Problem.** Abel's test: if ∑ aₙ converges (even conditionally) and (bₙ) is monotone and bounded, then ∑ aₙ bₙ converges.

**How the definition helps.** Summation by parts writes ∑ aₙ bₙ in terms of bounded partial sums Aₙ and differences bₙ − bₙ₊₁; monotonicity makes ∑ \|bₙ − bₙ₊₁\| telescope to \|b₁ − lim bₙ\| &lt; ∞, forcing absolute convergence of the transformed sum (our own). The full Banach–Steinhaus characterization shows bounded variation bv is both necessary and sufficient (our own).

**Wikipedia:** [Abel's test](https://en.wikipedia.org/wiki/Abel%27s_test). It says: “The test is mainly pertinent and useful in the context of non-absolutely convergent series ∑an. It can be proved directly using summation by parts.”

**Sources:**

- Konrad Knopp, Theory and Application of Infinite Series (1928), §43

### Exponential damping factors e<sup>−λₙx</sup> regularize general divergent series

**Remember:** Inserting smooth exponential weights e<sup>−λₙx</sup> with λₙ ↑ ∞ gives regular linear Abelian means as x → 0⁺.

*Makes the theorem clean to state or prove.* Rank \#8798. MSC 40D15 (Convergence factors and summability factors), 40G10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Given strictly increasing weights 0 ≤ λ₀ &lt; λ₁ &lt; ⋯ → ∞, the Abelian mean A\_λ of ∑ aₙ inserts exponential convergence factors f(x) = ∑ aₙ e<sup>−λₙ x</sup> and takes A\_λ(s) = lim<sub>x→0⁺</sub> f(x).

**Problem.** Every Abelian factor method A\_λ is regular and linear, specializing to Abel summation (λₙ = n), Lindelöf summation (λₙ = n log n), and Dirichlet/heat-kernel regularization.

**How the definition helps.** For every x &gt; 0 the weights e<sup>−λₙ x</sup> decrease monotonically to 0, so summation by parts converts convergent partial sums into a positive average whose tail vanishes as x → 0⁺ (our own). Unlike λₙ = n, general choices of λₙ need not be stable or mutually consistent, so comparing two λ-scales requires Tauberian hypotheses (our own).

**Wikipedia:** [Divergent series](https://en.wikipedia.org/wiki/Divergent_series). It says: “Abelian means are regular and linear, but not stable and not always consistent between different choices of λ.”

**Sources:**

- G. H. Hardy, Divergent Series (1949), §4.3

### Cesàro summability implies Abel summability

**Remember:** Summing by parts twice writes ∑aₙrⁿ = ∑(n+1)rⁿ(1−r)²cₙ, expressing Abel sums as regular averages of Cesàro means.

*True by definition.* Rank \#9604. MSC 40D25 (Inclusion and equivalence theorems in summability theory), 40G05, 40G10. arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Let cₙ be the mean of the partial sums s₀, …, sₙ. For 0 &lt; r &lt; 1, give cₙ the Abel weight (n + 1)rⁿ(1 − r)². These weights are positive and sum to one, and each fixed weight tends to zero as r → 1.

**Problem.** If the Cesàro means cₙ tend to L, the series has Abel sum L, the limit of ∑aₙrⁿ as r increases to one.

**How the definition helps.** Summation by parts twice shows that ∑aₙrⁿ equals ∑(n + 1)rⁿ(1 − r)²cₙ (our own). An average with these weights of a sequence tending to L tends to L, because each fixed prefix loses its weight. Bounded cₙ give sₙ = O(n), so the damped series converges absolutely for r &lt; 1.

**Wikipedia:** [Divergent series](https://en.wikipedia.org/wiki/Divergent_series). It says: “Abel summation is interesting in part because it is consistent with but more powerful than Cesàro summation”

**Sources:** none listed.

### Bounded bunching characterizes all convergence-preserving rearrangements

**Remember:** A permutation p preserves every convergent series iff every prefix p(\[1, n\]) splits into at most K intervals.

*Rules out counterexamples.* Rank \#9664. MSC 40D09 (Structure of summability fields), 40A05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A permutation p : ℕ → ℕ is an Agnew permutation if there exists a constant K ∈ ℕ such that for every n ≥ 1, the image p(\[1, n\]) is a union of at most K disjoint intervals of integers.

**Problem.** Agnew's theorem: a permutation p preserves convergence (and the sum) of every convergent real or complex series ∑ aᵢ if and only if p is an Agnew permutation.

**How the definition helps.** When p(\[1, n\]) splits into at most K blocks, the rearranged partial sum differs from an original partial sum by at most K Cauchy tail blocks, each vanishing as n → ∞ (our own). Conversely, unbounded block counts let a gliding-hump alternating series accumulate arbitrary error (our own).

**Wikipedia:** [Agnew's theorem](https://en.wikipedia.org/wiki/Agnew%27s_theorem). It says: “Agnew's theorem, proposed by American mathematician Ralph Palmer Agnew, characterizes reorderings of terms of infinite series that preserve convergence for all series.”

**Sources:**

- R. P. Agnew, Amer. J. Math. 62 (1940), 728–732

### Linear, stable summation methods uniquely fix geometric series

**Remember:** Stability S(a) = a₀ + S(tail) plus linearity force G = c + rG, fixing every geometric series to c/(1 − r).

*True by definition.* Rank \#10943. MSC 40D05 (General theorems on summability), 40A25. arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A summation method S is linear if it is a linear functional on a vector space of term sequences. It is stable if its domain contains each tail and S(a) = a₀ + S(tail of a) for every sequence a in it.

**Problem.** Every stable linear method that sums the geometric series Σ c rᵏ with r ≠ 1 must give c/(1 − r). In particular, Grandi's series 1 − 1 + 1 − ⋯ gets the value 1/2 whenever it is summed.

**How the definition helps.** In our own calculation, deleting the first term of the geometric series multiplies its term sequence by r. Stability and linearity therefore give G=c+rG for its assigned value G. Solving yields G=c/(1−r), which equals ½ when c=1 and r=−1.

**Wikipedia:** [Divergent series](https://en.wikipedia.org/wiki/Divergent_series). It says: “Taking regularity, linearity and stability as axioms, it is possible to sum many divergent series by elementary algebraic manipulations. This partly explains why many different summation methods give the same answer for certain series.”

**Sources:** none listed.

### Consistency aligns overlapping summability fields without contradictions

**Remember:** Requiring A(s) = B(s) on c<sub>A</sub> ∩ c<sub>B</sub> defines consistency, making method strength a coherent partial order.

*Rules out counterexamples.* Rank \#10992. MSC 40D09 (Structure of summability fields), 40D25. arXiv math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Two summability methods A and B are consistent if A(s) = B(s) for every sequence s belonging to both summability fields c<sub>A</sub> and c<sub>B</sub>; B is stronger than A if c<sub>A</sub> ⊂ c<sub>B</sub> and they are consistent.

**Problem.** Regularity is simply consistency with ordinary convergence, and requiring consistency lets classical methods (Cesàro, Hölder, Abel, Borel) form a coherent hierarchy without assigning conflicting values to the same series.

**How the definition helps.** Isolating agreement on the overlap c<sub>A</sub> ∩ c<sub>B</sub> cleanly separates enlarging a summability field from preserving its values, showing why non-constructive extensions like different Banach limits fail to be mutually consistent (our own). Proving consistency for specific pairs like bounded regular matrices carries the deep Mazur–Orlicz work (our own).

**Wikipedia:** [Divergent series](https://en.wikipedia.org/wiki/Divergent_series). It says: “A and B are consistent if for every sequence s to which both assign a value, A(s) = B(s).”

**Sources:**

- G. H. Hardy, Divergent Series (1949), Ch. III–IV

### Higher Cesàro orders include all lower orders consistently

**Remember:** Binomial weights Aₙ<sup>α</sup> from (1 − x)<sup>−α−1</sup> make (C, α) imply (C, β) consistently for every β &gt; α &gt; −1.

*Makes the theorem clean to state or prove.* Rank \#12117. MSC 40D25 (Inclusion and equivalence theorems in summability theory), 40G05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For α &gt; −1, define Aₙ<sup>α</sup> as the nth coefficient of (1 − x)<sup>−α−1</sup> ∑ aₖxᵏ and Eₙ<sup>α</sup> = C(n + α, n) as the nth coefficient of (1 − x)<sup>−α−1</sup>. A series ∑aₖ is (C, α)-summable to L if Aₙ<sup>α</sup> / Eₙ<sup>α</sup> → L.

**Problem.** Consistency and limitation theorem for Cesàro scales: if ∑aₙ is (C, α)-summable to L with α &gt; −1, then it is (C, β)-summable to L for every β &gt; α, and necessarily aₙ = o(n<sup>α</sup>).

**How the definition helps.** Multiplying generating functions by (1 − x)<sup>−(β−α)</sup> expresses Aₙ<sup>β</sup> as a nonnegative weighted average of Aₖ<sup>α</sup> with weights C(n−k+β−α−1, n−k)Eₖ<sup>α</sup> / Eₙ<sup>β</sup> that satisfy Silverman–Toeplitz regularity, proving (C, α) ⊂ (C, β) directly (our own). Differencing Aₙ<sup>α</sup> gives the necessary growth bound aₙ = o(n<sup>α</sup>) (our own).

**Wikipedia:** [Cesàro summation](https://en.wikipedia.org/wiki/Ces%C3%A0ro_summation). It says: “If ∑aₙ has a (C, α)-sum, then it also has a (C, β)-sum for every β &gt; α, and the sums agree; furthermore, using little-o notation we have aₙ = o(n<sup>α</sup>) if α &gt; −1.”

**Sources:**

- G. H. Hardy, Divergent Series (1949), Chapter V

### Little-o terms let Abel sums invert to ordinary convergence

**Remember:** Setting r = 1 − 1/n bounds \|sₙ − ∑aₖrᵏ\| by the mean and tail of \|k aₖ\|, giving Tauber's inversion theorem.

*Rules out counterexamples.* Rank \#10373. MSC 40E05 (Tauberian theorems). arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Abel sum of ∑aₙ is the limit of ∑aₙrⁿ as r increases to one.

**Problem.** A series with an Abel sum and n a(n) tending to zero converges ordinarily to its Abel sum.

**How the definition helps.** At r = 1 − 1/n, the damping removes at most the fraction k/n of each term aₖ with k ≤ n. So the gap between the partial sum sₙ and the damped sum is at most the mean of \|k aₖ\| for k ≤ n plus the largest \|k aₖ\| for k &gt; n (our own). Both tend to zero, so sₙ tends to the Abel sum. Without the condition, 1 − 1 + 1 − ⋯ has Abel sum ½ but diverges (our own).

**Wikipedia:** [Abelian and Tauberian theorems](https://en.wikipedia.org/wiki/Abelian_and_Tauberian_theorems). It says: “if the Abel sum of a series exists and the coefficients are sufficiently small (o(1/n)) then the series converges to the Abel sum.”

**Sources:**

- [Alfred Tauber, Ein Satz aus der Theorie der unendlichen Reihen (1897)](https://doi.org/10.1007/BF01696278)

### Dual supremum norms make ℓᵖ strong summability a normed vector space

**Remember:** Rewriting ‖x‖ₚ = sup<sub>‖y‖<sub>q</sub>=1</sub> \|∑ xₖ yₖ\| (1/p + 1/q = 1) makes Minkowski's triangle inequality immediate.

*True by definition.* Rank \#2216. MSC 40F05 (Absolute and strong summability), 26D15, 46B45. arXiv math.CA, math.FA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For 1 ≤ p ≤ ∞, the ℓᵖ norm of a sequence x = (xₖ) is ‖x‖ₚ = (∑ \|xₖ\|ᵖ)<sup>1/p</sup> (or sup \|xₖ\| for p = ∞), equivalently characterized by the Hölder dual supremum sup<sub>‖y‖<sub>q</sub>=1</sub> \|∑ xₖ yₖ\| with 1/p + 1/q = 1.

**Problem.** Minkowski's inequality: for all 1 ≤ p ≤ ∞ and x, y ∈ ℓᵖ, ‖x + y‖ₚ ≤ ‖x‖ₚ + ‖y‖ₚ, making strong p-power summable sequences a Banach space.

**How the definition helps.** Because the supremum of linear functionals is automatically subadditive, writing ‖x‖ₚ as sup<sub>‖y‖<sub>q</sub>=1</sub> \|∑ xₖ yₖ\| turns the nonlinear p-th root triangle inequality into a one-line consequence of subadditivity of sup (our own). The core convexity step moves to proving Hölder's inequality via Young's inequality ab ≤ aᵖ/p + b<sup>q</sup>/q (our own).

**Wikipedia:** [Minkowski inequality](https://en.wikipedia.org/wiki/Minkowski_inequality). It says: “In fact, it is a special case of the more general fact ‖f‖p=sup‖g‖q=1∫\|fg\|dμ,1p+1q=1 where it is easy to see that the right-hand side satisfies the triangular inequality.”

**Sources:**

- Walter Rudin, Real and Complex Analysis, 3rd ed. (1987), Ch. 3

### Bounded variation turns absolute convergence into monotone decompositions

**Remember:** Finite total variation V(g) &lt; ∞ splits g into two monotone pieces and makes bv the space of absolute sums.

*True by definition.* Rank \#4028. MSC 40F05 (Absolute and strong summability), 26A45. arXiv math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A function g on \[a, b\] has bounded variation if its total variation sup ∑ \|g(tₖ) − g(tₖ₋₁)\| over all partitions is finite; for a sequence (sₙ), the discrete bv norm \|s₀\| + ∑ \|sₙ − sₙ₋₁\| &lt; ∞ is exact absolute convergence of its increments.

**Problem.** Jordan decomposition and Riemann–Stieltjes characterization: a function on \[a, b\] has bounded variation iff it is a difference of two monotone functions, iff ∫<sub>a</sub><sup>b</sup> f dg exists for every continuous f.

**How the definition helps.** Defining the cumulative variation V<sub>a</sub><sup>x</sup>(g) immediately splits g(x) = V<sub>a</sub><sup>x</sup>(g) − (V<sub>a</sub><sup>x</sup>(g) − g(x)) into two nondecreasing functions, transferring monotonicity theorems directly to oscillatory functions and absolute summability transforms A : bv → bv (our own).

**Wikipedia:** [Bounded variation](https://en.wikipedia.org/wiki/Bounded_variation). It says: “A function g has bounded variation if and only if the Riemann–Stieltjes integral ∫abfdg exists for every continuous function f.”

**Sources:**

- Walter Rudin, Principles of Mathematical Analysis, 3rd ed. (1976), Ch. 6

### Hilbert's inequality bounds the discrete Hilbert form on ℓ² with constant π

**Remember:** Realizing 1/(r − s) as Fourier modes of the sawtooth i(π − t) bounds \|∑<sub>r≠s</sub> uᵣ ūₛ/(r − s)\| ≤ π ‖u‖₂² sharply.

*Makes the theorem clean to state or prove.* Rank \#5211. MSC 40F05 (Absolute and strong summability), 26D15, 47B37. arXiv math.CA, math.FA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Hilbert's inequality bounds the bilinear singular-kernel sum ∑<sub>r≠s</sub> uᵣ ūₛ/(r − s) (and the positive Hilbert matrix form ∑ uᵣ vₛ/(r + s)) in terms of ℓ² norms.

**Problem.** Hilbert–Schur inequality: \|∑<sub>r≠s</sub> uᵣ ūₛ/(r − s)\| ≤ π ∑ \|uᵣ\|² for every u ∈ ℓ², with sharp constant π, proving that the discrete Hilbert transform is a bounded operator on ℓ².

**How the definition helps.** Recognizing 1/(r − s) as the Fourier coefficient of a bounded sawtooth function on \[−π, π\] of supremum norm π turns the double sum into a single L² integral bounded by π ‖u‖₂² via Parseval's identity (our own). Schur's test with weight k<sup>−1/2</sup> gives the analogous sharp bound π for the positive Hilbert matrix 1/(r + s) (our own).

**Wikipedia:** [Hilbert's inequality](https://en.wikipedia.org/wiki/Hilbert%27s_inequality). It says: “It was first demonstrated by David Hilbert with the constant 2π instead of π; the sharp constant was found by Issai Schur. It implies that the discrete Hilbert transform is a bounded operator in ℓ2.”

**Sources:**

- G. H. Hardy, J. E. Littlewood &amp; G. Pólya, Inequalities (1934), Ch. IX

### Carleman's inequality bounds geometric averages by e times the absolute sum

**Remember:** Applying AM–GM to k·aₖ and telescoping ∑ 1/(n(n+1)) bounds ∑ (a₁⋯aₙ)<sup>1/n</sup> ≤ e ∑ aₙ with sharp constant e.

*Makes the theorem clean to state or prove.* Rank \#6696. MSC 40F05 (Absolute and strong summability), 26D15. arXiv math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Carleman's inequality bounds the sum of the geometric means (a₁ a₂ ⋯ aₙ)<sup>1/n</sup> of a nonnegative sequence by e times its ℓ¹ sum ∑ aₙ.

**Problem.** Carleman's inequality: for any sequence aₙ ≥ 0 not identically zero, ∑<sub>n=1</sub><sup>∞</sup> (a₁ a₂ ⋯ aₙ)<sup>1/n</sup> &lt; e ∑<sub>n=1</sub><sup>∞</sup> aₙ, and the constant e is best possible.

**How the definition helps.** Weighting each term by k inside AM–GM produces (n!)<sup>−1/n</sup> (1/n) ∑<sub>k=1</sub><sup>n</sup> k aₖ; Stirling's bound (n!)<sup>−1/n</sup> ≤ e/(n + 1) then leaves the telescoping sum ∑<sub>n≥k</sub> 1/(n(n + 1)) = 1/k, cancelling the factor k completely (our own). Equivalently, it is the p → ∞ limit of Hardy's inequality applied to aₙ<sup>1/p</sup> (our own).

**Wikipedia:** [Carleman's inequality](https://en.wikipedia.org/wiki/Carleman%27s_inequality). It says: “The constant e (euler number) in the inequality is optimal, that is, the inequality does not always hold if e is replaced by a smaller number.”

**Sources:**

- T. Carleman, Proc. 5th Scand. Math. Congr. (1923), 181–196

### Strong Cesàro means match statistical convergence on bounded sequences

**Remember:** Strong Cesàro (1/n)∑\|sₖ − L\| → 0 implies (C, 1) and equals statistical convergence for bounded sequences.

*Makes the theorem clean to state or prove.* Rank \#12771. MSC 40F05 (Absolute and strong summability), 40G15, 40A35. arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A sequence (sₖ) is strongly Cesàro summable (or \[C, 1\]-summable) to L if the averages of its absolute errors satisfy (1/n) ∑<sub>k=1</sub><sup>n</sup> \|sₖ − L\| → 0 as n → ∞.

**Problem.** Strong Cesàro summability implies ordinary Cesàro summability to the same limit, and for bounded sequences it is equivalent to statistical convergence to L.

**How the definition helps.** The triangle inequality \|(1/n)∑ sₖ − L\| ≤ (1/n)∑ \|sₖ − L\| gives ordinary Cesàro summability at once (our own). By Markov's inequality, \#{k ≤ n : \|sₖ − L\| ≥ ε}/n ≤ (1/(nε))∑ \|sₖ − L\| → 0 gives statistical convergence; conversely, if \|sₖ − L\| ≤ M, splitting into errors &lt; ε and the density-0 exceptional set bounds the average by ε + M·o(1) (our own).

**Wikipedia:** [Cesàro summation](https://en.wikipedia.org/wiki/Ces%C3%A0ro_summation), [Natural density](https://en.wikipedia.org/wiki/Natural_density). It says: “The sequence (aₙ) is called Cesàro summable, with Cesàro sum A ∈ ℝ, if, as n tends to infinity, the arithmetic mean of its first n partial sums s₁, s₂, …, sₙ tends to A”

**Sources:**

- J. S. Connor, The statistical and strong p-Cesàro convergence of sequences, Analysis 8 (1988), 47–63

### Cesàro means recover every continuous function (Fejér)

**Remember:** Averaging Fourier partial sums replaces the oscillating Dirichlet kernel with the nonnegative Fejér kernel.

*Makes the theorem clean to state or prove.* Rank \#1454. MSC 40G05 (Cesàro, Euler, Nörlund and Hausdorff methods), 42A24, 26D05. arXiv math.CA, math.NA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The nth Cesàro mean σₙ of a series is the average (s₀ + ⋯ + sₙ)/(n + 1) of its first n + 1 partial sums.

**Problem.** Fejér's theorem: the Cesàro means of the Fourier series of a continuous 2π-periodic function converge to it uniformly.

**How the definition helps.** For a Fourier series, σₙ is the convolution of f with the Fejér kernel, which is nonnegative with mean one (our own). So σₙ(f, x) is an average of values of f, and the kernel's mass concentrates near zero (our own). Uniform continuity of f then gives uniform convergence. The plain partial sums lack this positivity, and some continuous functions have Fourier series that diverge at a point.

**Wikipedia:** [Fejér's theorem](https://en.wikipedia.org/wiki/Fej%C3%A9r%27s_theorem), [Convergence of Fourier series](https://en.wikipedia.org/wiki/Convergence_of_Fourier_series). It says: “Sadly however, the theorem does not work in a general sense when we replace the sequence σₙ(f,x) with sₙ(f,x). This is because there exist functions whose Fourier series fails to converge at some point.”

**Sources:**

- [L. Fejér, Untersuchungen über Fouriersche Reihen, Math. Ann. 58 (1904), 51–69, doi:10.1007/BF01447779](https://doi.org/10.1007/BF01447779)

### Geometric weights make Abel summation regular

**Remember:** Summing by parts turns ∑aₙrⁿ into ∑(1 − r)rⁿsₙ, a positive unit-sum average whose fixed weights vanish as r → 1⁻.

*Makes the theorem clean to state or prove.* Rank \#3054. MSC 40G10 (Abel, Borel and power series methods). arXiv math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A series ∑aₙ has Abel sum L if ∑aₙrⁿ converges for 0 &lt; r &lt; 1 and tends to L as r increases to one.

**Problem.** If a real or complex series converges ordinarily, it has the same Abel sum.

**How the definition helps.** Summation by parts writes ∑aₙrⁿ as ∑(1 − r)rⁿsₙ, an average of the partial sums sₙ with positive weights that sum to one (our own). Each fixed weight tends to zero as r increases to one (our own). Given ε, the partial sums after some index N lie within ε of the ordinary sum, and the first N weights tend to zero (our own). So the average tends to the ordinary sum.

**Wikipedia:** [Abel's theorem](https://en.wikipedia.org/wiki/Abel%27s_theorem). It says: “Then substituting aₖ = sₖ − sₖ₋₁ and performing a simple manipulation of the series (summation by parts) results in”

**Sources:** none listed.

### Euler forward differences truncate alternating polynomial sums

**Remember:** Euler summation rewrites ∑(−1)ⁿaₙ as ∑(−1)ⁿ(Δⁿa)₀/2ⁿ⁺¹, collapsing degree-d polynomials to d + 1 terms.

*True by definition.* Rank \#12792. MSC 40G05 (Cesàro, Euler, Nörlund and Hausdorff methods). arXiv math.CA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Euler sum of ∑(−1)ⁿaₙ is ∑(−1)ⁿ(Δⁿa)₀/2ⁿ⁺¹. Here Δ is the forward difference (Δa)ₖ = aₖ₊₁ − aₖ, and Δⁿ applies it n times.

**Problem.** If aₙ is a polynomial in n of degree d, the Euler sum of ∑(−1)ⁿaₙ is a finite sum that uses only the differences Δ⁰a through Δᵈa.

**How the definition helps.** Each forward difference lowers the degree of a polynomial sequence by one, so every difference of order above d is zero. The Euler sum is therefore a finite sum of d + 1 terms (our own). The ordinary partial sums can oscillate, even for the constant sequence 1 (our own). The Euler transformation theorem shows that the Euler sum equals the ordinary sum when the series converges (our own).

**Wikipedia:** [Euler summation](https://en.wikipedia.org/wiki/Euler_summation). It says: “the inner sum would be zero for i &gt; k, so in this case Euler summation reduces an infinite series to a finite sum.”

**Sources:** none listed.

### Orthogonality turns Hilbert-space series energy into Parseval's ℓ² identity

**Remember:** Orthogonality kills cross-terms so ‖∑<sub>k=m</sub><sup>n</sup> cₖ eₖ‖² = ∑ \|cₖ\|², reducing Hilbert-space convergence to ℓ².

*True by definition.* Rank \#1726. MSC 40J05 (Summability in abstract structures), 46C05, 42C15. arXiv math.FA, math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a Hilbert space H with orthonormal basis (e\_α), Parseval's identity equates the squared norm ‖x‖² with the unordered ℓ² sum ∑\_α \|⟨x, e\_α⟩\|² of squared Fourier coefficients.

**Problem.** Riesz–Fischer and Parseval's theorem: an orthogonal series ∑ cₖ eₖ in a Hilbert space converges (unconditionally) if and only if ∑ \|cₖ\|² &lt; ∞, and for any complete orthonormal system ‖x‖² = ∑ \|⟨x, e\_α⟩\|².

**How the definition helps.** Orthogonality collapses the Cauchy tail ‖∑<sub>k=m</sub><sup>n</sup> cₖ eₖ‖² via the Pythagorean theorem directly to ∑<sub>k=m</sub><sup>n</sup> \|cₖ\|², turning vector-space convergence into a nonnegative real series with zero cancellation (our own). Verifying completeness (density of finite linear spans) of a concrete orthonormal system carries the remaining work (our own).

**Wikipedia:** [Parseval's identity](https://en.wikipedia.org/wiki/Parseval%27s_identity). It says: “Geometrically, it is a generalized Pythagorean theorem for inner-product spaces (which can have an uncountable infinity of basis vectors).”

**Sources:**

- Walter Rudin, Real and Complex Analysis, 3rd ed. (1987), Theorem 4.18

### Lévy–Steinitz makes all rearrangement sums in ℝⁿ form an affine subspace

**Remember:** Functionals f with ∑\|f(vₙ)\| &lt; ∞ cut out the exact affine subspace v + M of all rearrangement sums in ℝⁿ.

*Makes the theorem clean to state or prove.* Rank \#5280. MSC 40J05 (Summability in abstract structures), 40A05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For a series ∑ vₙ in ℝⁿ, let Γ be the subspace of linear functionals f ∈ (ℝⁿ)\* along which ∑ \|f(vₙ)\| &lt; ∞ converges absolutely; its annihilator M = Γ<sup>⊥</sup> is the set of directions of conditional oscillation.

**Problem.** Lévy–Steinitz theorem: the set of all sums of convergent rearrangements of a series ∑ vₙ in ℝⁿ is either empty or the affine subspace v + Γ<sup>⊥</sup> for any convergent rearrangement sum v.

**How the definition helps.** Testing the series against dual functionals immediately locks every rearrangement to the same value along Γ (where convergence is absolute), while Steinitz's polygonal rearrangement lemma reaches any target inside the orthogonal directions Γ<sup>⊥</sup> (our own). In infinite-dimensional Banach spaces this affine structure breaks down dramatically (our own).

**Wikipedia:** [Lévy–Steinitz theorem](https://en.wikipedia.org/wiki/L%C3%A9vy%E2%80%93Steinitz_theorem). It says: “The set of all sums of rearrangements of a given series of vectors in a finite-dimensional real Euclidean space is either the empty set or a translate of a linear subspace (i.e., a set of the form v + M, where v is a given vector and M is a linear subspace).”

**Sources:**

- M. I. Kadets &amp; V. M. Kadets, Series in Banach Spaces (1997), Ch. 2

### Unconditional convergence survives taking any subseries

**Remember:** Unordered Cauchy bounds outside a finite set F pass directly to every subseries in a Banach space.

*True by definition.* Rank \#11037. MSC 40J05 (Summability in abstract structures), 40A05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A series ∑xₙ in a normed space is unconditionally convergent if it converges under every rearrangement. It satisfies the unordered Cauchy condition if, for each ε &gt; 0, some finite index set F has this property. Every finite sum of terms with indices outside F has norm below ε.

**Problem.** In a complete normed space, every subseries of an unconditionally convergent series is unconditionally convergent.

**How the definition helps.** A finite sum from a subseries with indices outside F is also such a sum for the original series, so every subseries satisfies the condition (our own). In a complete space the condition is equivalent to convergence under every rearrangement (our own).

**Paper or page:** [Infinite Subseries of Unconditionally Convergent Series is Unconditionally Convergent](https://proofwiki.org/wiki/Infinite_Subseries_of_Unconditionally_Convergent_Series_is_Unconditionally_Convergent). It says: “∑ over n ∈ A xₙ = ∑ from n = 1 to ∞ χ<sub>A</sub>(n)xₙ is unconditionally convergent”

**Sources:** none listed.

### Absolute summability forces countable support

**Remember:** One finite bound M on all finite sums ∑\|xᵢ\| allows at most M/ε terms with \|xᵢ\| ≥ ε, forcing countable support.

*True by definition.* Rank \#13070. MSC 40J05 (Summability in abstract structures), 40A05. arXiv math.CA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A family (xᵢ) of real numbers is absolutely summable if the sums of \|xᵢ\| over finite sets of indices have a common upper bound M.

**Problem.** An absolutely summable family of real numbers has at most countably many nonzero terms.

**How the definition helps.** For each ε &gt; 0, at most M/ε indices have \|xᵢ\| ≥ ε, because the finite sums of \|xᵢ\| stay at most M (our own). The nonzero terms are the union over n of the finite sets where \|xᵢ\| ≥ 1/n, so they are countable (our own). The definition needs no ordering of the indices.

**Wikipedia:** [Absolute convergence](https://en.wikipedia.org/wiki/Absolute_convergence). It says: “the sum of f over X is absolutely convergent, then f takes non-zero values on a set that is at most countable”

**Sources:** none listed.

### Logarithmic coordinates make multiple power-series convergence convex

**Remember:** A complete Reinhardt domain is invariant under coordinate rotations, making log-modulus convergence regions convex.

*Makes the theorem clean to state or prove.* Rank \#7547. MSC 40B05 (Multiple sequences and series), 32A05, 32D05. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A domain D ⊂ ℂⁿ centered at a is a complete Reinhardt domain if whenever z⁰ ∈ D, the entire closed polydisk {z : \|z\_ν − a\_ν\| ≤ \|z\_ν⁰ − a\_ν\| for all ν} also lies in D.

**Problem.** The interior of the domain of absolute convergence of any multivariable power series ∑ c\_α (z − a)<sup>α</sup> is a logarithmically convex complete Reinhardt domain, and conversely every such domain is the exact domain of convergence of some multiple power series.

**How the definition helps.** Because absolute convergence depends only on moduli \|z\_ν − a\_ν\|, passing to coordinates x\_ν = log\|z\_ν − a\_ν\| turns the monomial bound \|c\_α\| ∏ \|z\_ν\|<sup>α\_ν</sup> ≤ M into linear inequalities ∑ α\_ν x\_ν ≤ C\_α, whose intersection is automatically convex (our own). Constructing a series with a prescribed boundary still requires careful coefficient placement (our own).

**Wikipedia:** [Function of several complex variables](https://en.wikipedia.org/wiki/Function_of_several_complex_variables). It says: “Therefore, in order to study of the domain of convergence of the power series, it was necessary to make additional restriction on the domain, this was the Reinhardt domain.”

**Sources:**

- Lars Hörmander, An Introduction to Complex Analysis in Several Variables, 3rd ed. (1990), §2.4

### Ewald splitting turns conditional lattice sums absolutely convergent

**Remember:** Splitting 1/r into a Gaussian-damped real sum plus a Poisson Fourier sum makes 3D lattice sums converge rapidly.

*Makes the theorem clean to state or prove.* Rank \#8178. MSC 40B05 (Multiple sequences and series), 42B05, 82D25. arXiv math.CA, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Ewald summation decomposes a conditionally convergent periodic lattice sum into a short-range real-space sum damped by erfc(α\|r\|) and a smooth long-range sum transformed into reciprocal space via Poisson summation.

**Problem.** For a charge-neutral 3D periodic lattice, Ewald splitting converts the conditionally convergent 1/\|r\| Coulomb series into two rapidly and absolutely convergent multiple series whose sum is independent of the splitting parameter α &gt; 0.

**How the definition helps.** Subtracting a smooth Gaussian charge cloud cancels the slow 1/\|r\| tail in real space so the direct sum decays like e<sup>−α²\|r\|²</sup>, while the smooth compensating part has rapidly decaying Fourier modes e<sup>−\|k\|²/(4α²)</sup> in reciprocal space (our own). Boundary dipole conventions still fix the exact conditional-summation geometry (our own).

**Wikipedia:** [Ewald summation](https://en.wikipedia.org/wiki/Ewald_summation). It says: “Ewald summation is a special case of the Poisson summation formula, replacing the summation of interaction energies in real space with an equivalent summation in Fourier space.”

**Sources:**

- P. P. Ewald, Annalen der Physik 369 (1921), 253–287

### Strictly ordered tuples equip multiple zeta series with a product algebra

**Remember:** Summing over strictly ordered tuples n₁ &gt; ⋯ &gt; nₖ &gt; 0 gives multiple zeta series a linear product algebra.

*Makes the theorem clean to state or prove.* Rank \#9009. MSC 40B05 (Multiple sequences and series), 11M32. arXiv math.NT, math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For complex exponents s₁,…,sₖ with Re(s₁ + ⋯ + sᵢ) &gt; i for every i, the multiple zeta function is the nested multiple series ζ(s₁,…,sₖ) = ∑<sub>n₁ &gt; n₂ &gt; ⋯ &gt; nₖ &gt; 0</sub> n₁<sup>−s₁</sup>⋯nₖ<sup>−sₖ</sup>.

**Problem.** Multiple zeta values satisfy both stuffle (quasi-shuffle) series relations and shuffle iterated-integral relations, generating an infinite web of algebraic identities among nested multiple series.

**How the definition helps.** Comparing two strictly ordered index tuples splits every pair (m, n) into three disjoint cases m &lt; n, m = n, or m &gt; n, expressing any product ζ(s)ζ(t) immediately as a finite sum of multiple zeta values of the same weight (our own). Deep linear-independence questions over ℚ remain open and shift to motivic Galois theory (our own).

**Wikipedia:** [Multiple zeta function](https://en.wikipedia.org/wiki/Multiple_zeta_function). It says: “When s1, ..., sk are all positive integers (with s1 &gt; 1) these sums are often called multiple zeta values (MZVs) or Euler sums.”

**Sources:**

- Jianqiang Zhao, Multiple Zeta Functions, Multiple Polylogarithms and Their Special Values (2016)

### Bochner–Riesz spherical weights smooth multidimensional Fourier sums

**Remember:** Spherical weights (1 − \|k\|²/R²)\_+<sup>δ</sup> preserve rotation symmetry and make kernels L¹-integrable above (n−1)/2.

*Makes the theorem clean to state or prove.* Rank \#9888. MSC 40B05 (Multiple sequences and series), 42B08. arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a periodic function f on 𝕋ⁿ with Fourier coefficients f̂(k) (k ∈ ℤⁿ), the Bochner–Riesz mean of order δ &gt; 0 is B<sub>R</sub><sup>δ</sup> f(θ) = ∑<sub>\|k\|≤R</sub> (1 − \|k\|²/R²)\_+<sup>δ</sup> f̂(k) e<sup>2πi k·θ</sup>.

**Problem.** Above the critical index δ &gt; (n − 1)/2, the Bochner–Riesz convolution kernel is integrable in L¹, making spherical Fourier means converge in Lᵖ and almost everywhere without the sharp-ball failure at δ = 0.

**How the definition helps.** Replacing the discontinuous indicator of the ball \|k\| ≤ R with the smooth radial power (1 − \|k\|²/R²)\_+<sup>δ</sup> preserves full rotation invariance while gaining kernel decay \|x\|<sup>−(n+1)/2 − δ</sup> via stationary phase (our own). Below the critical index δ ≤ (n − 1)/2, L¹ integrability fails and convergence becomes the deep Bochner–Riesz conjecture (our own).

**Wikipedia:** [Bochner–Riesz mean](https://en.wikipedia.org/wiki/Bochner%E2%80%93Riesz_mean). It says: “The Bochner–Riesz mean is a summability method often used in harmonic analysis when considering convergence of Fourier series and Fourier integrals.”

**Sources:**

- Elias M. Stein &amp; Guido Weiss, Introduction to Fourier Analysis on Euclidean Spaces (1971), Ch. VII

### Borel's singularity-cut polygon gives the exact domain of Borel summability

**Remember:** Intersecting half-planes cut perpendicular to rays to each singularity gives the exact Borel summability domain.

*Makes the theorem clean to state or prove.* Rank \#9082. MSC 40C15 (Function-theoretic methods (including power series methods and semicontinuous methods) for summability), 40G10, 30B40. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a power series A(z) with singularities S<sub>A</sub> on its Mittag-Leffler star, the Borel polygon Π<sub>A</sub> is the closure of the intersection over all P ∈ S<sub>A</sub> of the half-planes bounded by the perpendicular to segment OP through P containing 0.

**Problem.** Borel–Phragmén theorem: a power series A(z) with positive radius of convergence is Borel (B)-summable at every interior point of its Borel polygon Π<sub>A</sub> and diverges under (B) at every point outside Π<sub>A</sub>.

**How the definition helps.** Equivalently, P lies in int(Π<sub>A</sub>) iff the closed disk with diameter OP lies inside the Mittag-Leffler star, which is the exact geometric condition making the exponential factor e<sup>−t</sup> dominate the growth of the Borel transform B<sub>A</sub>(tz) along \[0, ∞) (our own). Behavior right on the boundary ∂Π<sub>A</sub> still depends on the singularity type (our own).

**Wikipedia:** [Borel summation](https://en.wikipedia.org/wiki/Borel_summation). It says: “The series A(z) is (B) summable at all z∈int⁡(ΠA), and is (B) divergent at all z∈ℂ∖ΠA.”

**Sources:**

- G. H. Hardy, Divergent Series (1949), §8.8

### Ramanujan summation assigns divergent series their Euler–Maclaurin constant

**Remember:** Taking the constant C in the Euler–Maclaurin expansion of ∑ f(k) strips off diverging integrals canonically.

*True by definition.* Rank \#9949. MSC 40C15 (Function-theoretic methods (including power series methods and semicontinuous methods) for summability), 40G99. arXiv math.CA, math.NT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Ramanujan sum of a series ∑<sub>k=1</sub><sup>∞</sup> f(k) is the unique constant C in the Euler–Maclaurin asymptotic relation ∑<sub>k=1</sub><sup>x</sup> f(k) = C + ∫₁<sup>x</sup> f(t) dt + (1/2)f(x) + ∑<sub>k=1</sub><sup>∞</sup> (B<sub>2k</sub>/(2k)!) f<sup>(2k−1)</sup>(x).

**Problem.** Ramanujan summation assigns canonical finite values to divergent polynomial and harmonic-type series—such as −1/12 for ∑ n and γ for ∑ 1/n—agreeing with zeta-function analytic continuation.

**How the definition helps.** Subtracting the smooth integral and Bernoulli derivative terms isolates a shift-invariant constant C that depends only on the analytic behavior of f rather than the cutoff x (our own). Because C depends on non-integer values of f(t), uniqueness requires fixing the analytic continuation class (such as Carlson's growth condition) (our own).

**Wikipedia:** [Ramanujan summation](https://en.wikipedia.org/wiki/Ramanujan_summation). It says: “Ramanujan summation is a technique invented by the mathematician Srinivasa Ramanujan for assigning a value to divergent infinite series.”

**Sources:**

- Bruce C. Berndt, Ramanujan's Notebooks, Part I (1985), Ch. 6

### Moment measures lift power series into integral summability methods

**Remember:** Dividing aₙ by moments μₙ = ∫xⁿ dμ and integrating ∫(∑aₙxⁿ/μₙ) dμ sums divergent series in one framework.

*True by definition.* Rank \#13337. MSC 40C15 (Function-theoretic methods (including power series methods and semicontinuous methods) for summability), 40G10. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Given a measure dμ on ℝ with finite nonzero moments μₙ = ∫ xⁿ dμ, the moment sum of ∑aₙ is ∫ (∑ aₙxⁿ/μₙ) dμ whenever the transformed series (or its analytic continuation) is μ-integrable.

**Problem.** Every convergent series (under regularity of dμ) keeps its sum under the moment method, while choices like dμ = e<sup>−x</sup> dx (μₙ = n!) recover Borel and Mittag-Leffler summation in one framework.

**How the definition helps.** Formally exchanging sum and integral cancels each μₙ against ∫ xⁿ dμ = μₙ, so termwise identity holds by construction (our own). Choosing rapidly growing moments μₙ enlarges the radius of convergence of ∑ aₙxⁿ/μₙ before integration restores the original weights (our own).

**Wikipedia:** [Divergent series](https://en.wikipedia.org/wiki/Divergent_series). It says: “Suppose that dμ is a measure on the real line such that all the moments μₙ = ∫ xⁿ dμ are finite.”

**Sources:**

- G. H. Hardy, Divergent Series (1949), Chapter IV

### Every Euler (E, q) method sits strictly inside Borel summation

**Remember:** Euler disks (E, q) expand with q ≥ 0 up to Borel's half-plane, sitting strictly inside Borel yet missing Abel.

*Makes the theorem clean to state or prove.* Rank \#11231. MSC 40D25 (Inclusion and equivalence theorems in summability theory), 40G05, 40G10. arXiv math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For q ≥ 0, the generalized Euler method (E, q) transforms partial sums by binomial weights (q + 1)<sup>−n</sup> ∑<sub>k=0</sub><sup>n</sup> C(n, k) q<sup>n−k</sup> sₖ, analytically continuing power series across the disk with diameter (−1/q + 1, 1).

**Problem.** The Euler family (E, q) is strictly increasing in q ≥ 0, every (E, q) is strictly weaker than Borel summation (B), and for q &gt; 0 every (E, q) is incomparable with Abel summation.

**How the definition helps.** Geometrically, the Euler convergence disks expand monotonically as q → ∞ toward the exact half-plane Re(z) &lt; 1 of Borel's method, making the inclusion (E, q₁) ⊂ (E, q₂) ⊂ (B) transparent (our own). Incomparability with Abel reflects that Euler handles geometric blow-up outside the unit circle whereas Abel handles slow boundary oscillations (our own).

**Wikipedia:** [Euler summation](https://en.wikipedia.org/wiki/Euler_summation). It says: “All of these methods are strictly weaker than Borel summation; for q &gt; 0 they are incomparable with Abel summation.”

**Sources:**

- G. H. Hardy, Divergent Series (1949), Ch. VIII–IX

### Integral Borel summation strictly extends weak Borel unless tails vanish

**Remember:** Integration by parts links weak Borel to integral Borel up to the single boundary tail e<sup>−t</sup> B<sub>A</sub>(tz).

*Rules out counterexamples.* Rank \#11275. MSC 40D25 (Inclusion and equivalence theorems in summability theory), 40G10. arXiv math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Weak Borel summation (wB) takes lim<sub>t→∞</sub> e<sup>−t</sup> ∑ sₙ tⁿ/n!, while integral Borel summation (B) evaluates ∫₀<sup>∞</sup> e<sup>−t</sup> B<sub>A</sub>(t) dt where B<sub>A</sub>(t) = ∑ aₙ tⁿ/n! is the Borel transform.

**Problem.** Hardy's Borel equivalence theorem: (wB)-summability always implies (B)-summability to the same value, and the converse holds if and only if the boundary term satisfies lim<sub>t→∞</sub> e<sup>−t</sup> B<sub>A</sub>(tz) = 0.

**How the definition helps.** Differentiating the weak Borel mean e<sup>−t</sup> ∑ sₙ tⁿ/n! yields exactly e<sup>−t</sup> B<sub>A</sub>(t) minus e<sup>−t</sup> B<sub>A</sub>′(t) by termwise telescoping, so the fundamental theorem of calculus exhibits the exact gap as the single boundary term e<sup>−t</sup> B<sub>A</sub>(t) (our own). Oscillatory transforms like e<sup>t</sup> sin(e<sup>t</sup>) have convergent integrals while the boundary term fails to vanish (our own).

**Wikipedia:** [Borel summation](https://en.wikipedia.org/wiki/Borel_summation). It says: “Any series A(z) that is weak Borel summable at z ∈ C is also Borel summable at z. However, one can construct examples of series which are divergent under weak Borel summation, but which are Borel summable.”

**Sources:**

- G. H. Hardy, Divergent Series (1949), §8.5

### Ingham summability sits tightly between (C, −δ) and (C, δ)

**Remember:** Weighting aₙ by (n/x)⌊x/n⌋ sandwiches Ingham summability strictly between (C, −δ) and (C, δ) for every δ &gt; 0.

*Makes the theorem clean to state or prove.* Rank \#11565. MSC 40D25 (Inclusion and equivalence theorems in summability theory), 40G05, 11N05. arXiv math.CA, math.NT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A series ∑<sub>n=1</sub><sup>∞</sup> aₙ is Ingham summable to s if lim<sub>x→∞</sub> ∑<sub>1≤n≤x</sub> aₙ (n/x) ⌊x/n⌋ = s.

**Problem.** Ingham's inclusion theorem: for every δ &gt; 0, Cesàro (C, −δ)-summability implies Ingham summability, and Ingham summability implies (C, δ)-summability (though Ingham is incomparable with ordinary convergence).

**How the definition helps.** Because (n/x)⌊x/n⌋ approximates 1 up to a fractional-part sawtooth error of size n/x, comparing it against Cesàro's continuous power weights places Ingham inside every positive Cesàro order (C, δ) while containing every negative order (C, −δ) (our own). Evaluating Ingham sums of μ(n)/n ties directly to the prime number theorem (our own).

**Wikipedia:** [Divergent series](https://en.wikipedia.org/wiki/Divergent_series). It says: “Albert Ingham showed that if δ is any positive number then (C,−δ) (Cesàro) summability implies Ingham summability, and Ingham summability implies (C,δ) summability.”

**Sources:**

- A. E. Ingham, J. London Math. Soc. 20 (1945), 171–180

### Iterated arithmetic averages match Cesàro means at every integer order

**Remember:** Iterating the Cesàro operator M gives Hölder means (H, k) = Mᵏ, matching (C, k) at every integer order.

*True by definition.* Rank \#12951. MSC 40D25 (Inclusion and equivalence theorems in summability theory), 40G05. arXiv math.CA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let M be the Cesàro averaging operator (Ms)ₙ = (s₁ + ⋯ + sₙ)/n on partial sums sₙ. The kth Hölder mean is Hₙᵏ = (Mᵏs)ₙ, and a series is (H, k)-summable to L if Hₙᵏ → L.

**Problem.** Knopp–Schnee equivalence theorem: for every integer k ≥ 0, Hölder summability (H, k) and Cesàro summability (C, k) sum the exact same series to the exact same values.

**How the definition helps.** Both (H, k) and (C, k) are Hausdorff transformations whose diagonal eigenvalues are (n + 1)<sup>−k</sup> and k!·n!/(n + k)!, respectively (our own). Their ratio and its reciprocal both generate regular Hausdorff matrices via Mercer's identity, so each mean is a regular matrix transform of the other (our own).

**Wikipedia:** [Hölder summation](https://en.wikipedia.org/wiki/H%C3%B6lder_summation). It says: “If the limit lim<sub>n→∞</sub> Hₙᵏ exists for some k, this is called the Hölder sum, or the (H, k) sum, of the series.”

**Sources:**

- O. Hölder, Grenzwerthe von Reihen an der Konvergenzgrenze, Math. Ann. 20 (1882), 535–549

### Nowhere-vanishing Fourier transforms make translates span L¹ (Wiener)

**Remember:** If f̂(ξ) ≠ 0 everywhere, translates of f span L¹(ℝ), so f \* g → c∫f forces h \* g → c∫h for every h ∈ L¹.

*Makes the theorem clean to state or prove.* Rank \#1919. MSC 40E05 (Tauberian theorems), 42A38, 43A45. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A kernel f ∈ L¹(ℝ) satisfies Wiener's Tauberian condition if its Fourier transform f̂(ξ) = ∫<sub>−∞</sub><sup>∞</sup> f(x)e<sup>−iξx</sup> dx never vanishes for any real ξ.

**Problem.** Wiener's Tauberian theorem: translates of f span a dense subspace of L¹(ℝ) iff f̂(ξ) ≠ 0 for all ξ ∈ ℝ. Consequently, if g ∈ L<sup>∞</sup>(ℝ) satisfies (f \* g)(x) → c ∫ f as x → ∞, then (h \* g)(x) → c ∫ h for every h ∈ L¹(ℝ).

**How the definition helps.** On the Fourier side, every closed translation-invariant ideal of L¹(ℝ) is annihilated by a maximal ideal, corresponding to a point ξ where f̂(ξ) = 0; nowhere-vanishing f̂ leaves no proper closed ideal, so translates of f approximate every h ∈ L¹ in norm (our own). Boundedness of g lets L¹-approximation pass the asymptotic limit from finite linear combinations of translates of f directly to h (our own).

**Wikipedia:** [Wiener's Tauberian theorem](https://en.wikipedia.org/wiki/Wiener%27s_Tauberian_theorem). It says: “linear combinations of translations of f are dense if and only if the zero set of the Fourier transform of f is empty (in the case of L¹) or of Lebesgue measure zero (in the case of L²).”

**Sources:**

- N. Wiener, Tauberian theorems, Ann. of Math. (2) 33 (1932), 1–100

### Nonnegative terms let Abel asymptotics invert to partial-sum asymptotics

**Remember:** Positivity aₙ ≥ 0 lets polynomials sandwich a step cutoff, inverting ∑aₙe<sup>−ny</sup> \~ 1/y to ∑<sub>k≤n</sub> aₖ \~ n.

*Rules out counterexamples.* Rank \#2749. MSC 40E05 (Tauberian theorems), 40G10, 44A10. arXiv math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A series ∑aₙ satisfies the one-sided positivity (or Hardy–Littlewood) Tauberian condition if aₙ ≥ 0 (or, for convergence to L, n aₙ ≥ −C for a constant C).

**Problem.** Hardy–Littlewood Tauberian theorem: if aₙ ≥ 0 and ∑<sub>n=0</sub><sup>∞</sup> aₙe<sup>−ny</sup> \~ 1/y as y → 0⁺, then the partial sums satisfy ∑<sub>k=0</sub><sup>n</sup> aₖ \~ n as n → ∞.

**How the definition helps.** Karamata's proof notes that ∑ aₙe<sup>−ny</sup> P(e<sup>−ny</sup>) \~ (1/y) ∫₀<sup>∞</sup> e<sup>−t</sup>P(e<sup>−t</sup>) dt holds for every polynomial P by linearity (our own). Because aₙ ≥ 0 preserves inequalities, sandwiching the indicator of \[e<sup>−1</sup>, 1\] between two continuous functions approximated by polynomials transfers the asymptotic directly to the sharp partial sum ∑<sub>k≤n</sub> aₖ (our own).

**Wikipedia:** [Hardy–Littlewood Tauberian theorem](https://en.wikipedia.org/wiki/Hardy%E2%80%93Littlewood_Tauberian_theorem). It says: “if the sequence aₙ ≥ 0 is such that there is an asymptotic equivalence ∑ aₙe<sup>−ny</sup> \~ 1/y as y ↓ 0 then there is also an asymptotic equivalence ∑<sub>k=0</sub><sup>n</sup> aₖ \~ n as n → ∞.”

**Sources:**

- G. H. Hardy and J. E. Littlewood, Tauberian theorems concerning power series and Dirichlet's series whose coefficients are positive, Proc. London Math. Soc. (2) 13 (1914), 174–191
- J. Karamata, Über die Hardy-Littlewoodschen Umkehrungen des Abelschen Stetigkeitssatzes, Math. Z. 32 (1930), 319–320

### Scale-invariant O(1/n) terms still invert Abel sums (Littlewood)

**Remember:** Relaxing Tauber's o(1/n) to scale-invariant O(1/n) still inverts Abel sums via polynomial approximation.

*Rules out counterexamples.* Rank \#3272. MSC 40E05 (Tauberian theorems), 40G10. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A series ∑ aₙ satisfies Littlewood's O-Tauberian condition if n\|aₙ\| ≤ C for some constant C (or Hardy–Littlewood's one-sided condition n aₙ ≥ −C).

**Problem.** Littlewood's Tauberian theorem: if ∑ aₙ xⁿ → s as x → 1⁻ and aₙ = O(1/n) (or even aₙ ≥ −C/n), then the ordinary series ∑ aₙ converges to s.

**How the definition helps.** The scale-invariant bound \|n aₙ\| ≤ C controls partial-sum drift over geometric blocks \[n, (1 + ε)n\] by Cε, letting Karamata's Weierstrass polynomial approximation turn Abel weights xⁿ into the sharp cutoff 1<sub>\[0,1\]</sub> (our own). Replacing Tauber's elementary estimate with polynomial approximation is where the deep work of Littlewood's theorem lives (our own).

**Wikipedia:** [Littlewood's Tauberian theorem](https://en.wikipedia.org/wiki/Littlewood%27s_Tauberian_theorem). It says: “In mathematics, Littlewood's Tauberian theorem is a strengthening of Tauber's theorem introduced by John Edensor Littlewood (1911).”

**Sources:**

- J. E. Littlewood, Proc. London Math. Soc. 9 (1911), 434–448
- Jacob Korevaar, Tauberian Theory (2004), Ch. I

### Boundary poles of Dirichlet series determine partial-sum asymptotics

**Remember:** If F(s) − A/(s − 1) extends continuously to Re(s) ≥ 1 for aₙ ≥ 0, then the partial sums satisfy ∑<sub>n≤x</sub> aₙ \~ Ax.

*Makes the theorem clean to state or prove.* Rank \#4740. MSC 40E05 (Tauberian theorems), 11M45. arXiv math.NT, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Dirichlet series F(s) = ∑<sub>n=1</sub><sup>∞</sup> aₙn<sup>−s</sup> with aₙ ≥ 0 satisfies the Ikehara boundary condition if F(s) converges for Re(s) &gt; 1 and F(s) − A/(s − 1) extends continuously to the closed half-plane Re(s) ≥ 1.

**Problem.** Wiener–Ikehara theorem: under the Ikehara boundary condition, the partial sums satisfy ∑<sub>n≤x</sub> aₙ \~ A x as x → ∞, yielding the Prime Number Theorem directly from −ζ′(s)/ζ(s) having no poles on Re(s) = 1 except s = 1.

**How the definition helps.** Writing F(s) as a Laplace transform of e<sup>−u</sup>A(e<sup>u</sup>) turns the continuous boundary extension of F(1 + it) − A/(it) into convergence of Fejér-smoothed convolutions of e<sup>−u</sup>A(e<sup>u</sup>) to A (our own). Monotonicity of A(x) then unsmooths the Fejér average into the pointwise limit A(x)/x → A (our own).

**Wikipedia:** [Wiener–Ikehara theorem](https://en.wikipedia.org/wiki/Wiener%E2%80%93Ikehara_theorem). It says: “It can be used to prove the prime number theorem (Chandrasekharan, 1969), under the assumption that the Riemann zeta function has no zeros on the line of real part one.”

**Sources:**

- S. Ikehara, An extension of Landau's theorem in the analytical theory of numbers, J. Math. Phys. MIT 10 (1931), 1–12

### Perron's contour integral converts Dirichlet growth into partial-sum bounds

**Remember:** Mellin inversion writes ∑<sub>n≤x</sub> aₙ = (1/2πi) ∫ g(z) xᶻ dz/z, turning vertical growth into remainder bounds.

*Makes the theorem clean to state or prove.* Rank \#4812. MSC 40E10 (Growth estimates), 11M41, 44A10. arXiv math.NT, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Perron's formula expresses the summatory function A(x) = ∑′<sub>n≤x</sub> aₙ of a Dirichlet series g(s) = ∑ aₙ n<sup>−s</sup> (converging for Re(s) &gt; σ) as the vertical Mellin-inversion integral (1/2πi) ∫<sub>c−i∞</sub><sup>c+i∞</sup> g(z) xᶻ z<sup>−1</sup> dz for c &gt; max(0, σ).

**Problem.** Shifting the truncated Perron contour to the left extracts main asymptotic terms from residues of g(z) xᶻ/z and converts polynomial vertical-strip growth bounds on g(σ + it) directly into explicit error estimates for A(x).

**How the definition helps.** Because the step kernel (1/2πi) ∫<sub>c−i∞</sub><sup>c+i∞</sup> yᶻ dz/z equals 1 for y &gt; 1, 1/2 for y = 1, and 0 for 0 &lt; y &lt; 1, integrating g(z) xᶻ/z term by term clips the Dirichlet series cleanly at n ≤ x (our own). Controlling the truncation error at height T and locating zero-free regions of g carries the analytic number theory work (our own).

**Wikipedia:** [Perron's formula](https://en.wikipedia.org/wiki/Perron%27s_formula). It says: “In mathematics, and more particularly in analytic number theory, Perron's formula is a formula discovered by Oskar Perron to calculate the sum of an arithmetic function, by means of an inverse Mellin transform.”

**Sources:**

- Gérald Tenenbaum, Introduction to Analytic and Probabilistic Number Theory, 3rd ed. (2015), Ch. II.2

### Carleman's divergent reciprocal growth forces asymptotic uniqueness

**Remember:** If \|f(z)\| &lt; \|bₙ z\|ⁿ on a right half-disk and ∑ 1/bₙ = ∞, no flat function survives and resummation is unique.

*Rules out counterexamples.* Rank \#6167. MSC 40E10 (Growth estimates), 30E15, 40G10. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A sequence of growth bounds (bₙ) satisfies Carleman's quasi-analyticity condition if ∑<sub>n=0</sub><sup>∞</sup> 1/bₙ = ∞.

**Problem.** Carleman's theorem: if f is holomorphic in the sector \|z\| &lt; C, Re(z) &gt; 0 and satisfies \|f(z)\| &lt; \|bₙ z\|ⁿ for all n with ∑ 1/bₙ = ∞, then f ≡ 0; hence an asymptotic series with such remainder bounds determines at most one analytic sum.

**How the definition helps.** The divergence of ∑ 1/bₙ rules out exponentially flat counterexamples like e<sup>−1/z<sup>α</sup></sup> (whose optimal bounds have ∑ 1/bₙ &lt; ∞), forcing the difference of any two functions with the same asymptotic expansion to vanish identically (our own). Showing an explicit function actually achieves the bound carries the Borel/Laplace work (our own).

**Wikipedia:** [Borel summation](https://en.wikipedia.org/wiki/Borel_summation). It says: “Carleman's theorem shows that a function is uniquely determined by an asymptotic series in a sector provided the errors in the finite order approximations do not grow too fast.”

**Sources:**

- T. Carleman, Les Fonctions Quasi-Analytiques (1926)

### Abscissa of convergence pins down the exact half-plane of Dirichlet series

**Remember:** Defining σ<sub>c</sub> = inf{σ : ∑ aₙ e<sup>−λₙ s</sup> converges for Re(s) &gt; σ} fixes the exact half-plane from partial sums.

*True by definition.* Rank \#7610. MSC 40E10 (Growth estimates), 30B50. arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a general Dirichlet series ∑<sub>n=1</sub><sup>∞</sup> aₙ e<sup>−λₙ s</sup> (0 ≤ λ₁ &lt; λ₂ &lt; ⋯ → ∞), the abscissa of convergence is σ<sub>c</sub> = inf{σ ∈ ℝ : the series converges for all Re(s) &gt; σ}, equal to lim sup (log\|∑<sub>k≤n</sub> aₖ\|)/λₙ when σ<sub>c</sub> &gt; 0.

**Problem.** Convergence of a general Dirichlet series at a single point s₀ forces uniform convergence in every Stolz sector \|arg(s − s₀)\| ≤ θ &lt; π/2 and fixes a sharp half-plane Re(s) &gt; σ<sub>c</sub> matching the exponential growth of partial sums.

**How the definition helps.** Summation by parts against the exponentially decaying factors e<sup>−λₙ(s−s₀)</sup> yields uniform tail bounds across every sector to the right of s₀, proving the convergence region is always a half-plane (our own). Unlike power series, the abscissas of conditional, uniform, and absolute convergence can all differ, measuring subtle cancellation growth (our own).

**Wikipedia:** [General Dirichlet series](https://en.wikipedia.org/wiki/General_Dirichlet_series). It says: “The abscissa, line and half-plane of convergence of a Dirichlet series are analogous to radius, boundary and disk of convergence of a power series.”

**Sources:**

- G. H. Hardy &amp; M. Riesz, The General Theory of Dirichlet's Series (1915), Ch. II

### Regular variation makes Karamata's Tauberian inversion scale-free

**Remember:** Regular variation f(ax)/f(x) → a<sup>ρ</sup> gives exact scale symmetry that inverts cleanly through Laplace transforms.

*Makes the theorem clean to state or prove.* Rank \#8238. MSC 40E05 (Tauberian theorems), 26A12. arXiv math.CA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A positive measurable function f on (0, ∞) is regularly varying of index ρ ∈ ℝ if f(ax)/f(x) → a<sup>ρ</sup> as x → ∞ for every a &gt; 0; when ρ = 0 it is slowly varying.

**Problem.** Karamata's characterization and Tauberian theorem: every regularly varying function has the form x<sup>ρ</sup> L(x) with L slowly varying, and for a nondecreasing function U on \[0, ∞), U(x) \~ x<sup>ρ</sup> L(x)/Γ(1 + ρ) as x → ∞ if and only if its Laplace–Stieltjes transform satisfies Û(s) \~ s<sup>−ρ</sup> L(1/s) as s → 0⁺.

**How the definition helps.** Scale invariance f(ax)/f(x) → a<sup>ρ</sup> holds uniformly on compact a-intervals, so rescaling the Laplace integral ∫ e<sup>−st</sup> dU(t) pulls out s<sup>−ρ</sup> L(1/s) while keeping the normalized measures tight (our own). By the same polynomial-sandwich argument as Hardy–Littlewood, the transform asymptotic inverts back to U(x) for every ρ ≥ 0 (our own).

**Wikipedia:** [Slowly varying function](https://en.wikipedia.org/wiki/Slowly_varying_function). It says: “a regularly varying function is a function of a real variable whose behaviour at infinity is similar to the behaviour of a power law function (like a polynomial) near infinity.”

**Sources:**

- N. H. Bingham, C. M. Goldie, and J. L. Teugels, Regular Variation (1987)

### O(k<sup>−1/2</sup>) decay inverts weak Borel sums to ordinary convergence

**Remember:** Poisson weights e<sup>−t</sup>tᵏ/k! span width √t around t, so aₖ = O(k<sup>−1/2</sup>) inverts weak Borel sums to convergence.

*Rules out counterexamples.* Rank \#8313. MSC 40E05 (Tauberian theorems), 40G10. arXiv math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A series ∑ aₖ satisfies the Borel–Tauberian condition if its terms decay at the central-limit scale aₖ = O(k<sup>−1/2</sup>).

**Problem.** Hardy–Littlewood Borel Tauberian theorem: if ∑ aₖ z₀ᵏ is weak-Borel summable to a(z₀) and aₖ z₀ᵏ = O(k<sup>−1/2</sup>), then the ordinary series ∑ aₖ z₀ᵏ converges to a(z₀).

**How the definition helps.** Because the Poisson distribution e<sup>−t</sup>tᵏ/k! has mean t and standard deviation √t, the partial sum s<sub>k</sub> varies by at most O(√t · t<sup>−1/2</sup>) = O(1) across the entire support window \|k − t\| ≤ C√t, matching the natural Gaussian width of the Borel kernel (our own). Converting this O(1) bound into exact convergence requires Schmidt's slow-oscillation machinery (our own).

**Wikipedia:** [Borel summation](https://en.wikipedia.org/wiki/Borel_summation). It says: “The principal Tauberian theorem for Borel summation provides conditions under which the weak Borel method implies convergence of the series.”

**Sources:**

- G. H. Hardy, Divergent Series (1949), Theorem 156

### Watson's π/2 angle constant sharply separates Borel-unique sectors

**Remember:** Gevrey-1 bounds C<sup>n+1</sup>n!\|z\|ⁿ on \|arg z\| &lt; π/2 + ε force Borel inversion; exp(−1/z) proves π/2 is sharp.

*Rules out counterexamples.* Rank \#8388. MSC 40E20 (Tauberian constants), 40E10, 40G10. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A function f satisfies Watson's Gevrey-1 sector condition if it is holomorphic in \|z\| &lt; R, \|arg z\| &lt; π/2 + ε with asymptotic remainder \|f(z) − ∑<sub>k=0</sub><sup>n−1</sup> aₖ zᵏ\| ≤ C<sup>n+1</sup> n! \|z\|ⁿ.

**Problem.** Watson's theorem: any function satisfying the Gevrey-1 bound on a sector wider than opening half-angle π/2 equals the Borel sum of its asymptotic series, and the threshold constant π/2 cannot be lowered.

**How the definition helps.** Opening past π/2 enters the left half-plane Re(1/z) &lt; 0 where exp(−1/z) blows up instead of decaying, killing all nontrivial flat ambiguities via Phragmén–Lindelöf (our own). On any narrower sector \|arg z\| &lt; θ &lt; π/2, f(z) = exp(−1/z) has zero asymptotic series yet satisfies the factorial bound, proving the constant π/2 is sharp (our own).

**Wikipedia:** [Borel summation](https://en.wikipedia.org/wiki/Borel_summation). It says: “This shows that the number π/2 in Watson's theorem cannot be replaced by any smaller number (unless the bound on the error is made smaller).”

**Sources:**

- G. N. Watson, Phil. Trans. Roy. Soc. A 211 (1911), 279–313
- G. H. Hardy, Divergent Series (1949), §8.11

### Zero-density exponent gaps make the circle a natural boundary (Fabry)

**Remember:** Zero-density gaps lim sup k/nₖ = 0 still block analytic continuation across every boundary arc (Fabry).

*Rules out counterexamples.* Rank \#9149. MSC 40E15 (Lacunary inversion theorems), 30B10, 30B30. arXiv math.CV, math.CA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A power series ∑<sub>k=0</sub><sup>∞</sup> aₖ z<sup>nₖ</sup> satisfies the Fabry gap condition if its increasing integer exponents have upper density D = lim sup<sub>k→∞</sub> k/nₖ = 0 (equivalently nₖ/k → ∞).

**Problem.** Fabry gap theorem (and Pólya's converse): every arc of length &gt; 2πD on the circle of convergence contains a singularity; when D = 0 the circle is a natural boundary, and for any D &gt; 0 this fails for some series.

**How the definition helps.** Zero density leaves arbitrarily large blocks of zero coefficients that prevent local cancellation of boundary singularities on any arc, strictly generalizing Hadamard's geometric gaps λ<sub>k+1</sub>/λₖ ≥ q &gt; 1 (our own). Turán's power-sum inequality (or Pólya's indicator diagram) carries the technical proof (our own).

**Wikipedia:** [Fabry gap theorem](https://en.wikipedia.org/wiki/Fabry_gap_theorem). It says: “In analysis, the Fabry gap theorem is a result about the analytic continuation of lacunary power series. Such a power series is "badly behaved" in the sense that it cannot be extended to be an analytic function anywhere on its circle of convergence.”

**Sources:**

- L. Bieberbach, Analytische Fortsetzung (1955)

### Sidon sets ban pairwise sum collisions to force sparse harmonic spectra

**Remember:** Forbidding duplicate sums aᵢ + aⱼ makes frequencies algebraically independent, driving Fourier L<sup>∞</sup> bounds into ℓ¹.

*Rules out counterexamples.* Rank \#10005. MSC 40E15 (Lacunary inversion theorems), 43A46, 11B34. arXiv math.CA, math.NT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Sidon sequence (or additive Sidon set) A = {a₀ &lt; a₁ &lt; ⋯} ⊂ ℕ has all pairwise sums aᵢ + aⱼ (i ≤ j) distinct; in harmonic analysis, a Sidon set E ⊂ ℤ is a spectrum where every continuous E-spectral function has ∑ \|f̂(n)\| &lt; ∞.

**Problem.** Distinctness of pairwise sums forces \|A ∩ \[1, N\]\| ≤ √N + O(N<sup>1/4</sup>) and gives an explicit combinatorial prototype of lacunary Fourier spectra where boundedness upgrades to absolute summability.

**How the definition helps.** Eliminating additive collisions aᵢ + aⱼ = aₖ + aₗ removes cross-terms when squaring trigonometric polynomials ∑ cₙ e<sup>iaₙ x</sup>, letting Riesz products separate every frequency independently (our own). Determining exact asymptotic density constants and characterizing all harmonic Sidon sets shifts to additive combinatorics and Pisier's theorem (our own).

**Wikipedia:** [Sidon sequence](https://en.wikipedia.org/wiki/Sidon_sequence). It says: “In number theory, a Sidon sequence is a sequence A={a0,a1,a2,…} of natural numbers in which all pairwise sums ai+aj (for i≤j) are different.”

**Sources:**

- Jorge M. Lopez &amp; Kenneth A. Ross, Sidon Sets (1975)

### Littlewood's 1/n scale is sharp: any unbounded multiplier breaks inversion

**Remember:** Bounded n\|aₙ\| ≤ C caps Abel oscillation by T·C, while any unbounded multiplier \|cₙ\|/n allows divergent Abel sums.

*Rules out counterexamples.* Rank \#10067. MSC 40E20 (Tauberian constants), 40E05. arXiv math.CA. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The sharp Tauberian scale for Abel summation is \|aₙ\| ≤ C/n: the worst-case oscillation ratio lim sup \|sₙ − A(e<sup>−α/n</sup>)\| / lim sup \|n aₙ\| is governed by a finite universal Tauberian constant T(α), whereas any factor cₙ → ∞ loses finite oscillation control.

**Problem.** Littlewood's sharpness theorem: for every unbounded sequence (cₙ), there exists a divergent series ∑ aₙ that is Abel summable even though \|aₙ\| ≤ \|cₙ\|/n for all n.

**How the definition helps.** Pinpointing C = lim sup \|n aₙ\| as the exact scale parameter separates bounded-oscillation Tauberian constants (Agnew–Hadwiger bounds) from unbounded drift; once cₙ grows without bound, slowly oscillating blocks of length proportional to n can oscillate by \~cₙ while averaging out under xⁿ (our own).

**Wikipedia:** [Littlewood's Tauberian theorem](https://en.wikipedia.org/wiki/Littlewood%27s_Tauberian_theorem). It says: “However in some sense the condition is optimal: Littlewood showed that if cn is any unbounded sequence then there is a series with \|an\| ≤ \|cn\|/n which is divergent but Abel summable.”

**Sources:**

- R. P. Agnew, Bull. Amer. Math. Soc. 55 (1949), 1143–1150
- Jacob Korevaar, Tauberian Theory (2004), Ch. I.14

### Exponential index gaps block continuation and invert Abel sums

**Remember:** Hadamard gaps λ<sub>k+1</sub>/λₖ ≥ q &gt; 1 separate scales so Abel sums invert to ordinary convergence with no term bound.

*Rules out counterexamples.* Rank \#12229. MSC 40E15 (Lacunary inversion theorems), 30B10. arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A sequence of exponents (λₖ) satisfies the Hadamard lacunary gap condition if λ<sub>k+1</sub>/λₖ ≥ q &gt; 1 for all k; a series ∑ cₖ z<sup>λₖ</sup> with such exponents is a lacunary series.

**Problem.** Hadamard gap theorem and Hardy–Littlewood high-indices theorem: a lacunary power series has its circle of convergence as a natural boundary, and if ∑ cₖ r<sup>λₖ</sup> → L as r → 1⁻ then ∑ cₖ converges ordinarily to L with no size bound on cₖ.

**How the definition helps.** Exponential gaps let each term dominate a separate scale: for the gap theorem, substituting z = w<sup>p</sup>(1 + w)/2 pushes every boundary point strictly outside the new disk if continuation existed (our own). For high-indices Tauberian inversion, scale separation makes polynomial kernels isolate individual partial sums ∑<sub>j≤k</sub> cⱼ from the Abel sum without needing cₖ = O(1/λₖ) (our own).

**Wikipedia:** [Hadamard gap theorem](https://en.wikipedia.org/wiki/Hadamard_gap_theorem), [Lacunary function](https://en.wikipedia.org/wiki/Lacunary_function). It says: “Such a power series is "badly behaved" in the sense that it cannot be extended to be an analytic function anywhere on the boundary of its disk of convergence.”

**Sources:**

- J. Hadamard, Essai sur l'étude des fonctions données par leur développement de Taylor, J. Math. Pures Appl. (4) 8 (1892), 101–186
- G. H. Hardy and J. E. Littlewood, A further note on the converse of Abel's theorem, Proc. London Math. Soc. (2) 25 (1926), 219–236

### Wiener's ℓ¹ Fourier algebra keeps nowhere-vanishing reciprocals summable

**Remember:** Norming A(𝕋) by ∑\|f̂(n)\| makes it a Banach algebra whose maximal ideals are points, so f ≠ 0 gives 1/f ∈ A(𝕋).

*Makes the theorem clean to state or prove.* Rank \#3332. MSC 40F05 (Absolute and strong summability), 42A16, 46J10. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Wiener algebra A(𝕋) is the space of periodic functions f with absolutely convergent Fourier series ‖f‖<sub>A</sub> = ∑<sub>n∈ℤ</sub> \|f̂(n)\| &lt; ∞, forming a commutative unital Banach algebra under pointwise multiplication.

**Problem.** Wiener's 1/f theorem: if f ∈ A(𝕋) never vanishes on 𝕋, then 1/f also has an absolutely convergent Fourier series (1/f ∈ A(𝕋)).

**How the definition helps.** Because ℓ¹ convolution satisfies ‖f g‖<sub>A</sub> ≤ ‖f‖<sub>A</sub> ‖g‖<sub>A</sub>, Gelfand theory shows every multiplicative linear functional on A(𝕋) is evaluation at a point x ∈ 𝕋, so nowhere-vanishing f lies in no maximal ideal and must be invertible in A(𝕋) (our own). Identifying all maximal ideals via spectral radius \|χ(e<sup>ix</sup>)\| = 1 is where the work sits (our own).

**Wikipedia:** [Wiener algebra](https://en.wikipedia.org/wiki/Wiener_algebra). It says: “Wiener (1932, 1933) proved that if f has absolutely convergent Fourier series and is never zero, then its reciprocal 1/f also has an absolutely convergent Fourier series.”

**Sources:**

- I. M. Gelfand, Mat. Sbornik 9 (1941), 3–24
- Yitzhak Katznelson, An Introduction to Harmonic Analysis, 3rd ed. (2004), Ch. I.6

### Koksma–Hlawka splits Cesàro quadrature error into discrepancy times variation

**Remember:** Integration by parts bounds \|(1/N)∑ f(xₙ) − ∫ f\| ≤ V<sub>HK</sub>(f) D<sub>N</sub>\*, separating uniformity from variation.

*Makes the theorem clean to state or prove.* Rank \#6227. MSC 40F05 (Absolute and strong summability), 11K38, 65D30. arXiv math.CA, math.NT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The star discrepancy D<sub>N</sub>\* of points x₁,…,x<sub>N</sub> ∈ \[0, 1\]ᵈ is the supremum over anchored boxes \[0, u) of \|(1/N)\#{n : xₙ ∈ \[0, u)} − vol(\[0, u))\|, paired with the Hardy–Krause bounded variation V<sub>HK</sub>(f).

**Problem.** Koksma–Hlawka inequality: for every function f of bounded Hardy–Krause variation on \[0, 1\]ᵈ, the Cesàro quadrature error satisfies \|(1/N) ∑<sub>n=1</sub><sup>N</sup> f(xₙ) − ∫<sub>\[0,1\]<sup>d</sup></sub> f(x) dx\| ≤ V<sub>HK</sub>(f) D<sub>N</sub>\*.

**How the definition helps.** Multidimensional integration by parts moves the derivative onto f while converting the empirical-minus-Lebesgue measure into the anchored box discrepancy function, so Hölder's (L¹, L<sup>∞</sup>) pairing splits integrand regularity cleanly from point-set geometry (our own). Constructing low-discrepancy sequences with D<sub>N</sub>\* = O((log N)ᵈ/N) carries the number-theoretic work (our own).

**Wikipedia:** [Low-discrepancy sequence](https://en.wikipedia.org/wiki/Low-discrepancy_sequence). It says: “A remarkable result, the Koksma–Hlawka inequality (stated below), shows that the error of such a method can be bounded by the product of two terms, one of which depends only on f, and the other one is the discrepancy of the set {x1,…,xN}.”

**Sources:**

- Lauwerens Kuipers &amp; Harald Niederreiter, Uniform Distribution of Sequences (1974), Ch. 2.5

### Quadratic Cesàro Fourier averages isolate point masses of measures

**Remember:** Averaging \|μ̂(n)\|² over \|n\| ≤ N kills continuous parts and converges to ∑ \|μ({zⱼ})\|², isolating point masses.

*Makes the theorem clean to state or prove.* Rank \#6945. MSC 40F05 (Absolute and strong summability), 42A38, 28A33. arXiv math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a finite complex Borel measure μ on 𝕋 with Fourier–Stieltjes coefficients μ̂(n) = ∫ z<sup>−n</sup> dμ(z), Wiener's lemma evaluates the strong quadratic Cesàro limit lim<sub>N→∞</sub> (1/(2N+1)) ∑<sub>n=−N</sub><sup>N</sup> \|μ̂(n)\|².

**Problem.** Wiener's lemma: the quadratic Cesàro average of \|μ̂(n)\|² converges to ∑<sub>j</sub> \|μ({zⱼ})\|², the sum of squared atomic masses; in particular, μ is continuous (atomless) iff \|μ̂(n)\|² is Cesàro-null.

**How the definition helps.** Expanding \|μ̂(n)\|² as a double integral over 𝕋 × 𝕋 and summing the geometric series (1/(2N+1)) ∑ z<sup>−n</sup> wⁿ yields a bounded kernel that converges pointwise to the diagonal indicator 1<sub>z=w</sub>, so dominated convergence evaluates (μ × μ̄)(Δ) = ∑ \|μ({z})\|² in three lines (our own).

**Wikipedia:** [Wiener's lemma](https://en.wikipedia.org/wiki/Wiener%27s_lemma). It says: “In mathematics, Wiener's lemma is a well-known identity which relates the asymptotic behaviour of the Fourier coefficients of a Borel measure on the circle to its discrete part.”

**Sources:**

- Yitzhak Katznelson, An Introduction to Harmonic Analysis, 3rd ed. (2004), Ch. I.7.13

### Convex Orlicz gauges extend strong ℓᵖ summability to general growth rates

**Remember:** The Luxemburg gauge inf{λ &gt; 0 : ∑ Φ(\|xₙ\|/λ) ≤ 1} turns any convex growth function Φ into a Banach space.

*Makes the theorem clean to state or prove.* Rank \#7684. MSC 40F05 (Absolute and strong summability), 46A45, 46E30. arXiv math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given an increasing convex Orlicz function Φ with Φ(0) = 0, the Orlicz sequence space ℓ\_Φ consists of sequences x with ∑ Φ(\|xₙ\|/λ) &lt; ∞ for some λ &gt; 0, normed by the Luxemburg gauge inf{λ &gt; 0 : ∑ Φ(\|xₙ\|/λ) ≤ 1}.

**Problem.** Orlicz spaces generalize ℓᵖ and Lᵖ spaces to Banach spaces capturing non-power summability classes such as L log⁺ L and exponential integrability.

**How the definition helps.** Replacing the raw sum ∑ Φ(\|xₙ\|) (which is not homogeneous unless Φ(t) = tᵖ) with the Minkowski gauge of the convex unit ball {∑ Φ(\|xₙ\|) ≤ 1} automatically yields a complete norm satisfying the triangle inequality (our own). Reflexivity and separability then hinge cleanly on the Δ₂ doubling condition Φ(2t) ≤ C Φ(t) (our own).

**Wikipedia:** [Orlicz space](https://en.wikipedia.org/wiki/Orlicz_space). It says: “In mathematics, and especially in harmonic analysis and functional analysis, an Orlicz space is a type of function space which generalizes Lp spaces. Like Lp spaces, they are Banach spaces.”

**Sources:**

- Joram Lindenstrauss &amp; Lior Tzafriri, Classical Banach Spaces I (1977), Ch. 4

### Finite total variation on \[0, 1) defines absolute Abel summability

**Remember:** \|A\|-summability means f(r) = ∑aₙrⁿ has finite variation ∫₀¹ \|f′(r)\| dr &lt; ∞, linking absolute and Abel sums.

*True by definition.* Rank \#13247. MSC 40F05 (Absolute and strong summability), 40G10. arXiv math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A series ∑aₙ is absolutely Abel summable, or \|A\|-summable, if f(r) = ∑<sub>n=0</sub><sup>∞</sup> aₙrⁿ converges for 0 ≤ r &lt; 1 and has finite total variation on \[0, 1), meaning ∫₀¹ \|f′(r)\| dr &lt; ∞.

**Problem.** Every absolutely convergent series is \|A\|-summable, and every \|A\|-summable series is Abel summable to a finite limit.

**How the definition helps.** Termwise differentiation gives ∫₀¹ \|f′(r)\| dr ≤ ∑<sub>n≥1</sub> \|aₙ\| ∫₀¹ n r<sup>n−1</sup> dr = ∑<sub>n≥1</sub> \|aₙ\|, proving absolute convergence implies \|A\| in one line (our own). Conversely, \|f(r₂) − f(r₁)\| ≤ ∫<sub>r₁</sub><sup>r₂</sup> \|f′(r)\| dr → 0 as r₁, r₂ → 1⁻ makes f(r) Cauchy, guaranteeing a finite Abel limit (our own).

**Wikipedia:** [Bounded variation](https://en.wikipedia.org/wiki/Bounded_variation), [Abel's theorem](https://en.wikipedia.org/wiki/Abel%27s_theorem). It says: “a function of bounded variation, also known as BV function, is a real-valued function whose total variation is bounded (finite)”

**Sources:**

- J. M. Whittaker, The absolute summability of Fourier series, Proc. Edinburgh Math. Soc. (2) 2 (1930), 1–5

### Borel summation turns Euler's divergent series into an ODE solution

**Remember:** Dividing by n! and taking the Laplace integral ∫₀<sup>∞</sup> e<sup>−t/x</sup>B(t) dt converts x²y′ + y = x into (1 + t)B = 1.

*True by definition.* Rank \#3401. MSC 40G10 (Abel, Borel and power series methods), 34M30, 44A10. arXiv math.CA, math.NA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let ∑ aₙxⁿ⁺¹ (n ≥ 0) be a formal power series. Its Borel transform is B(t) = ∑ aₙtⁿ/n!. Suppose that B converges near 0, continues analytically along the positive real axis, and grows at most exponentially there. The Borel sum is then the Laplace integral f(x) = ∫₀<sup>∞</sup> exp(−t/x)B(t) dt for small x &gt; 0. The integral puts each n! back, because ∫₀<sup>∞</sup> exp(−t/x)tⁿ dt = n!·xⁿ⁺¹.

**Problem.** Euler's series ∑ (−1)ⁿ n! xⁿ⁺¹ diverges for every x ≠ 0, and term by term it satisfies x²y′ + y = x. Its Borel sum f(x) = ∫₀<sup>∞</sup> exp(−t/x)/(1 + t) dt solves this equation for x &gt; 0. For every N ≥ 0 and every x &gt; 0, f(x) differs from the sum of the first N terms by at most N!·xᴺ⁺¹.

**How the definition helps.** The Laplace integral turns multiplication of B by t into x²·d/dx. So the equation becomes (1 + t)B = 1, and B(t) = 1/(1 + t) (our own). For the error, write 1/(1 + t) as ∑<sub>n&lt;N</sub> (−t)ⁿ plus (−t)ᴺ/(1 + t). The first part gives the first N terms. The last part is at most tᴺ in absolute value, so its integral is at most N!·xᴺ⁺¹ (our own). This is the simplest case of Watson's lemma. Watson's theorem gives uniqueness: bounds of this kind on a sector of opening more than π determine the function.

**Wikipedia:** [Borel summation](https://en.wikipedia.org/wiki/Borel_summation). It says: “This function has an asymptotic expansion as z tends to 0 that is given by the original divergent series. This is a typical example of the fact that Borel summation will sometimes "correctly" sum divergent asymptotic expansions.”

**Sources:**

- [É. Borel, Mémoire sur les séries divergentes, Annales scientifiques de l'École normale supérieure 16 (1899), 9–131](https://doi.org/10.24033/asens.463)
- [G. N. Watson, A theory of asymptotic series, Philosophical Transactions of the Royal Society of London, Series A 211 (1912), 279–313](https://doi.org/10.1098/rsta.1912.0007)

### Analytic continuation of Dirichlet series regularizes divergent sums

**Remember:** Analytically continuing ∑aₙn<sup>−s</sup> to s = 0 assigns canonical values even where stable linear methods fail.

*Makes the theorem clean to state or prove.* Rank \#10574. MSC 40G10 (Abel, Borel and power series methods), 11M06. arXiv math.CA, math.NT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Given a sequence (aₙ) whose Dirichlet series D(s) = ∑<sub>n=1</sub><sup>∞</sup> aₙn<sup>−s</sup> converges for Re(s) large and continues meromorphically to s = 0, its zeta-regularized sum is the value D(0) (or ζ<sub>A</sub>(−1) for spectral sums ∑λₙ).

**Problem.** Zeta regularization assigns canonical finite values to divergent sums such as 1 + 2 + 3 + ⋯ ↦ ζ(−1) = −1/12 and defines regularized determinants of elliptic operators, bypassing the impossibility theorem for stable linear methods.

**How the definition helps.** Lifting a numerical series to an analytic function of s lets identity-theorem uniqueness pin down a single value at s = 0 outside the convergence half-plane (our own). Shifting indices changes n<sup>−s</sup> to (n + 1)<sup>−s</sup>, so the method intentionally drops stability to escape the linear-stability obstruction (our own).

**Wikipedia:** [Zeta function regularization](https://en.wikipedia.org/wiki/Zeta_function_regularization). It says: “a type of regularization or summability method that assigns finite values to divergent sums or products, and in particular can be used to define determinants and traces of some self-adjoint operators.”

**Sources:**

- G. H. Hardy, Divergent Series (1949), Chapter XIII

### Lambert kernels link prime-number sums directly to Abel summability

**Remember:** Lambert weights n xⁿ log(1/x)/(1 − xⁿ) collapse Möbius sums to x and feed straight into Tauberian PNT proofs.

*Makes the theorem clean to state or prove.* Rank \#11614. MSC 40G10 (Abel, Borel and power series methods), 40E05. arXiv math.NT, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** With Lambert kernel L(t) = t log(1/t)/(1 − t) for 0 &lt; t &lt; 1, a series ∑aₙ is Lambert summable to A if ∑<sub>n=1</sub><sup>∞</sup> aₙ L(xⁿ) → A as x → 1⁻.

**Problem.** Lambert summability is regular, implies Abel summability, and combines with the one-sided Tauberian condition n aₙ ≥ −C to deduce ∑ μ(n)/n = 0 (equivalent to the Prime Number Theorem) directly from ∑ μ(n)xⁿ/(1 − xⁿ) = x.

**How the definition helps.** Expanding xⁿ/(1 − xⁿ) = ∑<sub>m≥1</sub> x<sup>mn</sup> applies Möbius inversion to turn ∑ μ(n)xⁿ/(1 − xⁿ) into x, so multiplying by log(1/x) immediately yields ∑ (μ(n)/n) L(xⁿ) = x log(1/x) → 0 as x → 1⁻ (our own). Wiener's Tauberian theorem then inverts Lambert summability under \|n·μ(n)/n\| ≤ 1 to ordinary convergence ∑ μ(n)/n = 0 (our own).

**Wikipedia:** [Lambert summation](https://en.wikipedia.org/wiki/Lambert_summation). It says: “Suppose that ∑ aₙ is Lambert summable to A. Then it is Abel summable to A. In particular, if ∑ aₙ is Lambert summable to A and n aₙ ≥ −C then ∑ aₙ converges to A.”

**Sources:**

- J. Korevaar, Tauberian Theory: A Century of Developments (2004), Chapter I

### Moment sequences on \[0, 1\] generate a commutative algebra of Hausdorff means

**Remember:** Conjugating diagonal moments μ by the involution Δ gives H(μ) = ΔμΔ, making all Hausdorff methods commute.

*True by definition.* Rank \#12259. MSC 40G05 (Cesàro, Euler, Nörlund and Hausdorff methods), 44A60. arXiv math.CA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let Δ be the involutive lower-triangular matrix Δ<sub>nk</sub> = (−1)ᵏ C(n, k). Given a sequence μ = (μₙ), the Hausdorff matrix H(μ) = Δ diag(μ) Δ transforms s into tₙ = ∑<sub>k=0</sub><sup>n</sup> C(n, k) (Δ<sup>n−k</sup>μ)ₖ sₖ.

**Problem.** Hausdorff's theorem: all Hausdorff matrices commute with one another, and H(μ) is regular if and only if μₙ = ∫₀¹ tⁿ dα(t) is the moment sequence of a bounded-variation measure α on \[0, 1\] with α(1) − α(0⁺) = 1 and α(0⁺) = α(0).

**How the definition helps.** Because Δ² = I, conjugation H(μ)H(ν) = Δ diag(μν) Δ turns matrix multiplication into pointwise multiplication of diagonal sequences, making commutativity and consistency immediate (our own). Row-norm boundedness ∑<sub>k</sub> C(n,k)\|Δ<sup>n-k</sup>μ<sub>k</sub>\| ≤ M is exactly Hausdorff's moment criterion on \[0, 1\], unifying Cesàro, Hölder, and Euler methods (our own).

**Wikipedia:** [Hausdorff moment problem](https://en.wikipedia.org/wiki/Hausdorff_moment_problem). It says: “asks for necessary and sufficient conditions that a given sequence (m₀, m₁, m₂, ...) be the sequence of moments mₙ = ∫₀¹ xⁿ dμ(x) of some Borel measure μ supported on the closed unit interval \[0, 1\].”

**Sources:**

- F. Hausdorff, Summationsmethoden und Momentfolgen I, Math. Z. 9 (1921), 74–109

### Continuous cutoff weights let Riesz means sum general Dirichlet series

**Remember:** Weighting terms by (1 − λₙ/λ)<sup>δ</sup> smooths sharp cutoffs into Mellin integrals that sum general Dirichlet series.

*Makes the theorem clean to state or prove.* Rank \#12678. MSC 40G05 (Cesàro, Euler, Nörlund and Hausdorff methods), 11M41. arXiv math.CA, math.NT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Given increasing frequencies 0 ≤ λ₀ &lt; λ₁ &lt; ⋯ → ∞ and order δ &gt; 0, the Riesz typical mean of ∑aₙ is R\_δ(λ) = ∑<sub>λₙ ≤ λ</sub> (1 − λₙ/λ)<sup>δ</sup> aₙ. The series is (R, λ, δ)-summable to L if R\_δ(λ) → L as λ → ∞.

**Problem.** Riesz's consistency and Perron-type theorem: (R, λ, δ) summability implies (R, λ, δ′) summability for all δ′ &gt; δ, and for λₙ = n it is equivalent to (C, δ) while turning Dirichlet series sums into smoothed inverse Mellin integrals.

**How the definition helps.** The smooth kernel (1 − x/λ)\_+<sup>δ</sup> has Mellin transform Γ(1 + δ)Γ(s)/Γ(1 + δ + s), which decays like \|s\|<sup>−1−δ</sup> on vertical lines (our own). Unlike the sharp Perron cutoff (δ = 0), taking δ &gt; 0 makes the contour integral converge absolutely so poles of ζ(s) or ∑aₙλₙ<sup>−s</sup> directly give asymptotics (our own).

**Wikipedia:** [Riesz mean](https://en.wikipedia.org/wiki/Riesz_mean). It says: “the Riesz mean is a certain mean of the terms in a series. They were introduced by Marcel Riesz in 1911 as an improvement over the Cesàro mean.”

**Sources:**

- G. H. Hardy and M. Riesz, The General Theory of Dirichlet's Series (1915)

### Gamma-weighted transforms sum power series across their Mittag-Leffler star

**Remember:** Dividing by Γ(1 + αk) makes ∑aₖzᵏ/Γ(1 + αk) entire and converge as α → 0 across the Mittag-Leffler star.

*Makes the theorem clean to state or prove.* Rank \#13190. MSC 40G10 (Abel, Borel and power series methods), 30B40. arXiv math.CA, math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a power series ∑aₖzᵏ with positive radius of convergence, the Mittag-Leffler transform is B\_α(z) = ∑ aₖzᵏ/Γ(1 + αk) for α &gt; 0, and the Mittag-Leffler sum is lim<sub>α→0⁺</sub> B\_α(z).

**Problem.** Mittag-Leffler's theorem: the Mittag-Leffler sum of a power series converges uniformly on compact subsets of its entire Mittag-Leffler star (the union of all rays from 0 along which the function continues analytically).

**How the definition helps.** Because Γ(1 + αk) grows super-exponentially for every α &gt; 0, B\_α(z) is entire and can be expressed as a Hankel contour integral of the analytic continuation along radial rays (our own). As α → 0⁺, the Mittag-Leffler kernel concentrates on the ray \[0, z\], recovering the analytic continuation everywhere in the star domain, beyond Borel's polygon (our own).

**Wikipedia:** [Mittag-Leffler summation](https://en.wikipedia.org/wiki/Mittag-Leffler_summation). It says: “Mittag-Leffler summation is any of several variations of the Borel summation method for summing possibly divergent formal power series, introduced by Gösta Mittag-Leffler (1908)”

**Sources:**

- G. Mittag-Leffler, Sur la représentation arithmétique des fonctions analytiques d'une variable complexe, Atti IV Congr. Int. Mat. Roma 1 (1908), 67–86

### Regular Nörlund means forget fixed prefixes

**Remember:** Reversing positive weights p₀, …, pₙ in (pₙs₀ + ⋯ + p₀sₙ)/Pₙ preserves all limits iff pₙ/Pₙ → 0.

*Rules out counterexamples.* Rank \#13263. MSC 40G05 (Cesàro, Euler, Nörlund and Hausdorff methods). arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Take positive weights p₀, p₁, … with totals Pₙ = p₀ + ⋯ + pₙ. The nth Nørlund mean of a sequence s₀, s₁, … is (pₙs₀ + pₙ₋₁s₁ + ⋯ + p₀sₙ)/Pₙ. The oldest term s₀ gets the share pₙ/Pₙ.

**Problem.** The Nørlund means of every convergent sequence converge to the same limit exactly when pₙ/Pₙ tends to zero.

**How the definition helps.** The sequence 1, 0, 0, … has mean pₙ/Pₙ, so the condition is necessary. Conversely, a fixed sₖ has share pₙ₋ₖ/Pₙ ≤ pₙ₋ₖ/Pₙ₋ₖ, which tends to zero, and a positive average that forgets each fixed term preserves limits (our own). Doubling weights pₙ = 2ⁿ fail, since s₀ keeps a share near ½.

**Wikipedia:** [Divergent series](https://en.wikipedia.org/wiki/Divergent_series). It says: “The Nørlund mean is regular, linear, and stable.”

**Paper or page:** [Approximation by Nörlund means with respect to Vilenkin system in Lebesgue spaces](https://arxiv.org/abs/2312.00810). It says: “Nörlund means generated by non-decreasing sequence {qₖ: k ∈ ℕ} satisfying regularity condition”

**Sources:** none listed.

### Poisson averages make weak Borel summation regular

**Remember:** Weak Borel summation averages partial sums with Poisson weights e<sup>−t</sup>tⁿ/n!, which sum to 1 and vanish termwise.

*True by definition.* Rank \#13402. MSC 40G10 (Abel, Borel and power series methods). arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Weak Borel summation averages the partial sums sₙ with Poisson weights exp(−t)tⁿ/n!, which are nonnegative and sum to one, then lets t tend to infinity. Each fixed weight tends to zero as t grows.

**Problem.** Weak Borel summation gives an ordinarily convergent series its ordinary sum.

**How the definition helps.** An average whose weights sum to one and leave every fixed index behind preserves limits (our own). The finitely many early errors get vanishing weight, and every later error is below any chosen ε.

**Wikipedia:** [Borel summation](https://en.wikipedia.org/wiki/Borel_summation). It says: “A weak form of Borel's summation method defines the Borel sum of A to be”

**Sources:** none listed.

### Banach–Steinhaus turns pointwise matrix convergence into row-norm bounds

**Remember:** On a Banach space like c, pointwise convergence of row sums fₙ(x) = ∑ a<sub>nk</sub> xₖ forces supₙ ∑\|a<sub>nk</sub>\| &lt; ∞.

*Makes the theorem clean to state or prove.* Rank \#1343. MSC 40H05 (Functional analytic methods in summability), 46A20. arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The uniform boundedness principle (Banach–Steinhaus theorem) asserts that any pointwise bounded family {T\_α} of bounded linear operators from a Banach space X into a normed space Y is uniformly bounded in operator norm.

**Problem.** Applying Banach–Steinhaus to matrix row functionals fₙ(x) = ∑ a<sub>nk</sub> xₖ on c or c₀ immediately derives the Silverman–Toeplitz row-norm condition supₙ ∑ \|a<sub>nk</sub>\| &lt; ∞ and proves convergence-preserving maps are bounded.

**How the definition helps.** Completeness of the domain Banach space supplies Baire category, trapping the functionals on a ball where pointwise bounds upgrade automatically to a single uniform operator-norm bound ‖fₙ‖ = ∑k \|a{nk}\| ≤ M (our own). Without completeness of the domain space, gliding-hump counterexamples show pointwise bounds fail to control operator norms (our own).

**Wikipedia:** [Uniform boundedness principle](https://en.wikipedia.org/wiki/Uniform_boundedness_principle). It says: “In its basic form, it asserts that for a family of continuous linear operators (and thus bounded operators) whose domain is a Banach space, pointwise boundedness is equivalent to uniform boundedness in operator norm.”

**Sources:**

- Walter Rudin, Functional Analysis, 2nd ed. (1991), Theorem 2.6

### Schauder bases give infinite-dimensional spaces unique series coordinates

**Remember:** Requiring every x to have a unique norm-convergent series ∑ cₙ eₙ makes partial-sum projections uniformly bounded.

*True by definition.* Rank \#4892. MSC 40H05 (Functional analytic methods in summability), 46B15. arXiv math.FA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A sequence (eₙ) in a Banach space X is a Schauder basis if every x ∈ X has a unique norm-convergent series representation x = ∑<sub>n=1</sub><sup>∞</sup> cₙ eₙ with scalar coefficients cₙ.

**Problem.** Banach's basis theorem: the coordinate functionals fₙ(x) = cₙ and partial-sum projections P<sub>N</sub>(x) = ∑<sub>n=1</sub><sup>N</sup> cₙ eₙ of every Schauder basis are automatically continuous and uniformly bounded (sup<sub>N</sub> ‖P<sub>N</sub>‖ &lt; ∞), embedding X as a BK-AK sequence space.

**How the definition helps.** Equipping X with the complete auxiliary norm ‖x‖\* = sup<sub>N</sub> ‖∑<sub>n=1</sub><sup>N</sup> cₙ eₙ‖ makes the identity map (X, ‖·‖\*) → (X, ‖·‖) a continuous bijection, so the Open Mapping Theorem immediately forces ‖P<sub>N</sub>‖ ≤ C (our own). Constructing a basis—or showing Enflo's separable Banach space has none—carries the deep geometric work (our own).

**Wikipedia:** [Schauder basis](https://en.wikipedia.org/wiki/Schauder_basis). It says: “In mathematics, a Schauder basis or countable basis is similar to the usual (Hamel) basis of a vector space; the difference is that Hamel bases use linear combinations that are finite sums, while for Schauder bases they may be infinite sums.”

**Sources:**

- Joram Lindenstrauss &amp; Lior Tzafriri, Classical Banach Spaces I (1977), Ch. 1

### Banach limits average every periodic sequence

**Remember:** A positive, shift-invariant linear extension of lim on ℓ<sup>∞</sup> forces every periodic sequence to equal its period mean.

*True by definition.* Rank \#7012. MSC 40H05 (Functional analytic methods in summability). arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Banach limit is a linear functional on bounded real sequences that extends the ordinary limit and is unchanged when the sequence is shifted by one place. It is also positive: nonnegative sequences get nonnegative values.

**Problem.** Every Banach limit of a periodic sequence equals the mean over one period.

**How the definition helps.** Shift invariance gives all p shifts of a sequence with period p the same value (our own). Their average is the constant sequence equal to the period mean, so linearity and the ordinary limit finish the proof (our own). That Banach limits exist is a separate theorem, from the Hahn–Banach theorem (our own).

**Wikipedia:** [Banach limit](https://en.wikipedia.org/wiki/Banach_limit). It says: “In other words, a Banach limit extends the usual limits, is linear, shift-invariant and positive.”

**Sources:** none listed.

### Banach–Saks extracts norm-Cesàro-summable subsequences from bounded sets

**Remember:** A Banach–Saks space extracts a norm-Cesàro-summable subsequence from every bounded sequence, forcing reflexivity.

*Makes the theorem clean to state or prove.* Rank \#7758. MSC 40H05 (Functional analytic methods in summability), 46B20. arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Banach space has the Banach–Saks property if every bounded sequence (xₙ) contains a subsequence (x<sub>nₖ</sub>) whose Cesàro arithmetic means (x<sub>n₁</sub> + ⋯ + x<sub>n<sub>m</sub></sub>)/m converge in norm.

**Problem.** Banach–Saks–Kakutani theorem: every uniformly convex Banach space—in particular every Lᵖ space for 1 &lt; p &lt; ∞—has the Banach–Saks property, and every Banach–Saks space is reflexive.

**How the definition helps.** Strengthening Mazur's arbitrary convex weights to uniform Cesàro weights 1/m builds compactness straight into unweighted arithmetic averaging, using orthogonality or uniform convexity to kill cross-terms of a weakly null subsequence (our own). Separating reflexive spaces that lack Banach–Saks (Baernstein's space) carries the subtle Banach-space geometry work (our own).

**Wikipedia:** [Banach-Saks property](https://en.wikipedia.org/wiki/Banach-Saks_property). It says: “Banach-Saks property is a property of certain normed vector spaces stating that every bounded sequence of points in the space has a subsequence that is convergent in the mean (also known as Cesàro summation or limesable).”

**Sources:**

- S. Banach &amp; S. Saks, Studia Math. 2 (1930), 51–57

### Coordinate continuity makes every matrix map between FK-spaces continuous

**Remember:** Continuous coordinates on a Fréchet sequence space let Closed Graph make every matrix map automatically continuous.

*True by definition.* Rank \#8454. MSC 40H05 (Functional analytic methods in summability), 46A45. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An FK-space (Fréchet coordinate space) is a vector space of scalar sequences equipped with a complete metrizable locally convex topology in which every coordinate functional x ↦ xₙ is continuous.

**Problem.** Every matrix operator A : X → Y between FK-spaces is automatically continuous, every inclusion X ⊂ Y between FK-spaces is continuous, and a sequence space admits at most one FK-topology.

**How the definition helps.** Because each coordinate functional is continuous on X and Y, the graph of any matrix map A : X → Y (or inclusion X ⊂ Y) is closed directly from coordinatewise convergence (our own). Completeness and metrizability then invoke the Closed Graph Theorem to give continuity automatically, turning summability inclusions into pure functional analysis (our own).

**Wikipedia:** [FK-space](https://en.wikipedia.org/wiki/FK-space). It says: “a FK-space or Fréchet coordinate space is a sequence space equipped with a topological structure such that it becomes a Fréchet space.”

**Sources:**

- A. Wilansky, Summability through Functional Analysis (1984)

### Normed BK-spaces make coordinate completeness yield matrix boundedness

**Remember:** A Banach sequence space with continuous coordinates has a unique norm and makes every matrix map bounded.

*True by definition.* Rank \#10137. MSC 40H05 (Functional analytic methods in summability), 46A45. arXiv math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A BK-space (Banach coordinate space) is a sequence space equipped with a complete norm under which every coordinate projection x ↦ xₖ is continuous—examples include c₀, c, ℓ<sup>∞</sup>, ℓᵖ (p ≥ 1), and bv.

**Problem.** Every BK-space admits at most one complete BK-norm up to equivalence, and every infinite matrix mapping one BK-space into another is automatically a bounded linear operator.

**How the definition helps.** Continuous coordinates force the graph of the identity map (or any matrix map) between BK-spaces to be closed whenever coordinate series converge, so the Closed Graph Theorem immediately delivers norm continuity without direct operator estimates (our own). Computing exact operator norms still relies on dual-space characterizations (our own).

**Wikipedia:** [BK-space](https://en.wikipedia.org/wiki/BK-space). It says: “In functional analysis and related areas of mathematics, a BK-space or Banach coordinate space is a sequence space endowed with a suitable norm to turn it into a Banach space. All BK-spaces are normable FK-spaces.”

**Sources:**

- Albert Wilansky, Summability through Functional Analysis (1984), Ch. 4

### Schur's property upgrades weak convergence to norm convergence in ℓ¹

**Remember:** Schur's property equates weak and norm sequential convergence; ℓ¹ has it, characterizing all (ℓ<sup>∞</sup>, c) matrices.

*Makes the theorem clean to state or prove.* Rank \#10643. MSC 40H05 (Functional analytic methods in summability), 46B45. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A normed space X has Schur's property if every weakly convergent sequence (xₙ) in X converges in norm (‖xₙ − x‖ → 0).

**Problem.** Schur's theorem: ℓ¹ has Schur's property. Equivalently, an infinite matrix maps every bounded sequence to a convergent sequence iff its columns converge and its rows converge in ℓ¹-norm.

**How the definition helps.** If a weakly null sequence in ℓ¹ stayed bounded away from 0 in norm, a gliding-hump construction picks disjoint finite blocks carrying most of each vector's ℓ¹-mass and builds a sign sequence in ℓ<sup>∞</sup> = (ℓ¹)\* testing against those blocks that fails to tend to 0 (our own). Applying Schur's theorem to the rows of a matrix gives Schur's matrix characterization immediately (our own).

**Wikipedia:** [Schur's property](https://en.wikipedia.org/wiki/Schur%27s_property). It says: “We say that X has Schur's property if (xₙ) converging weakly to x implies that lim<sub>n→∞</sub> ‖xₙ − x‖ = 0. In other words, the weak and strong topologies share the same convergent sequences.”

**Sources:**

- I. Schur, Über lineare Transformationen in der Theorie der unendlichen Reihen, J. reine angew. Math. 151 (1921), 79–111

### Uniform moving averages detect almost convergence (Lorentz)

**Remember:** Every Banach limit assigns L iff long block averages converge to L uniformly over all starting indices.

*Makes the theorem clean to state or prove.* Rank \#11668. MSC 40H05 (Functional analytic methods in summability), 40G05. arXiv math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A bounded real sequence is almost convergent to L if every Banach limit gives it the value L. A Banach limit is a positive linear functional on bounded real sequences that extends the ordinary limit and ignores shifts.

**Problem.** A bounded real sequence is almost convergent to L exactly when its long block averages approach L uniformly over all starting positions.

**How the definition helps.** Banach limits ignore shifts, so they give a sequence the same value as its averages over blocks of length p (our own). Positivity bounds that value by the largest distance of those averages from L, so uniform block averages near L force the value L. Lorentz's theorem supplies the converse.

**Wikipedia:** [Almost convergent sequence](https://en.wikipedia.org/wiki/Almost_convergent_sequence). It says: “Lorentz proved that (xₙ) is almost convergent if and only if lim<sub>p→∞</sub> (xₙ + ⋯ + x<sub>n+p−1</sub>)/p = L uniformly in n.”

**Sources:**

- [G. G. Lorentz, A contribution to the theory of divergent sequences (1948).](https://doi.org/10.1007/bf02393648)

### Sectional convergence gives FK-AK spaces a coordinate Schauder basis

**Remember:** Sectional convergence x<sup>\[n\]</sup> → x in an FK-space makes unit vectors eₖ a Schauder basis with dual = β-dual.

*True by definition.* Rank \#12968. MSC 40H05 (Functional analytic methods in summability), 46A45. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An FK-space X containing all finitely supported sequences has the AK property (sectional convergence) if every x ∈ X is the limit in X of its finite sections x<sup>\[n\]</sup> = ∑<sub>k=1</sub><sup>n</sup> xₖeₖ.

**Problem.** In every FK-AK space (such as c₀ and ℓᵖ for 1 ≤ p &lt; ∞), the unit vectors (eₖ) form a Schauder basis and every continuous linear functional takes the unique series form f(x) = ∑<sub>k=1</sub><sup>∞</sup> f(eₖ)xₖ.

**How the definition helps.** Convergence of x<sup>\[n\]</sup> → x is literally the Schauder basis expansion x = ∑ xₖeₖ (our own). Applying any continuous linear functional f to x<sup>\[n\]</sup> immediately yields f(x) = lim ∑<sub>k=1</sub><sup>n</sup> f(eₖ)xₖ = ∑ f(eₖ)xₖ, identifying the dual X\* with the space of convergence multipliers (the β-dual) (our own).

**Wikipedia:** [FK-AK space](https://en.wikipedia.org/wiki/FK-AK_space). It says: “an FK-AK space or FK-space with the AK property is an FK-space which contains the space of finite sequences and has a Schauder basis.”

**Sources:**

- K. Zeller, Allgemeine Eigenschaften von Limitierungsverfahren, Math. Z. 53 (1951), 463–487

### Translation-invariant means generalize Banach limits to amenable groups

**Remember:** An amenable group carries a translation-invariant mean on ℓ<sup>∞</sup>(G), extending Banach limits via Følner sets.

*True by definition.* Rank \#3485. MSC 40J05 (Summability in abstract structures), 43A07, 20F69. arXiv math.GR, math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A discrete (or locally compact) group G is amenable if ℓ<sup>∞</sup>(G) admits a left-translation-invariant mean—a positive linear functional M with M(1) = 1 and M(g · f) = M(f) for all g ∈ G.

**Problem.** Følner's theorem: a discrete group G is amenable iff it admits a net of finite Følner sets F\_α with \|g F\_α Δ F\_α\| / \|F\_α\| → 0, enabling Cesàro-style ergodic averaging over G and ruling out paradoxical decompositions.

**How the definition helps.** Directly axiomatizing a shift-invariant averaging functional extends Banach limits from (ℕ, +) to general groups, while averaging over Følner sets constructs invariant means explicitly because boundary shifts cancel in the limit (our own). Proving non-amenability of free groups F₂ and equivalence of Følner's geometric criterion carries the deep work (our own).

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “In mathematics, an amenable group is a locally compact topological group G carrying a kind of averaging operation on bounded functions that is invariant under translation by group elements.”

**Sources:**

- Alan L. T. Paterson, Amenability (1988), Ch. 0–4

### Weak subseries convergence automatically upgrades to norm convergence

**Remember:** Weak convergence of every subseries ∑x<sub>nₖ</sub> in a Banach space automatically upgrades to norm convergence.

*Makes the theorem clean to state or prove.* Rank \#5520. MSC 40J05 (Summability in abstract structures), 46B15, 28B05. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A series ∑xₙ in a locally convex (or Banach) space X is weakly subseries convergent if every subseries ∑ x<sub>nₖ</sub> converges in the weak topology σ(X, X\*) to an element of X.

**Problem.** Orlicz–Pettis theorem: every weakly subseries convergent series in a Banach space (or Hausdorff locally convex space) is subseries—hence unconditionally—convergent in the original norm (or Mackey) topology.

**How the definition helps.** Assuming norm unconditional convergence failed, a gliding-hump selection of disjoint finite blocks with norms bounded below yields an operator mapping the weak subseries limits into ℓ¹ via functionals in X\*, where Schur's property forces norm convergence and produces a contradiction (our own). Equivalently, weakly countably additive vector measures are automatically norm countably additive (our own).

**Wikipedia:** [Orlicz–Pettis theorem](https://en.wikipedia.org/wiki/Orlicz%E2%80%93Pettis_theorem). It says: “If a series ∑ xₙ is weakly subseries convergent in X (i.e., is subseries convergent in X with respect to its weak topology σ(X, X\*)), then it is (subseries) convergent”

**Sources:**

- B. J. Pettis, On integration in vector spaces, Trans. Amer. Math. Soc. 44 (1938), 277–304

### Infinite dimensions separate unconditional from absolute convergence

**Remember:** Unconditional convergence ∑εₙxₙ strictly weakens absolute convergence ∑‖xₙ‖ &lt; ∞ in every ∞-dim Banach space.

*Rules out counterexamples.* Rank \#7827. MSC 40J05 (Summability in abstract structures), 46B15. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A series ∑xₙ in a Banach space X converges unconditionally if every rearrangement converges (equivalently, ∑εₙxₙ converges for every sign choice εₙ ∈ {−1, +1}), whereas it converges absolutely if ∑‖xₙ‖ &lt; ∞.

**Problem.** Dvoretzky–Rogers theorem: a Banach space is finite-dimensional if and only if every unconditionally convergent series in it converges absolutely.

**How the definition helps.** In ℝᵈ, applying Riemann's rearrangement theorem to each coordinate makes unconditional and absolute convergence coincide (our own). In any infinite-dimensional Banach space, John's ellipsoid theorem extracts arbitrarily large nearly Euclidean finite-dimensional subspaces in which orthogonal-like vectors satisfy ∑‖xₙ‖ = ∞ while all signed sums stay bounded (our own).

**Wikipedia:** [Unconditional convergence](https://en.wikipedia.org/wiki/Unconditional_convergence). It says: “if X is an infinite-dimensional Banach space, then by Dvoretzky–Rogers theorem there always exists an unconditionally convergent series in this space that is not absolutely convergent.”

**Sources:**

- A. Dvoretzky and C. A. Rogers, Absolute and unconditional convergence in normed linear spaces, Proc. Natl. Acad. Sci. USA 36 (1950), 192–197

### Ultrafilters assign every bounded sequence a multiplicative limit

**Remember:** A non-principal ultrafilter U on ℕ gives every bounded sequence a unique multiplicative limit extending lim.

*True by definition.* Rank \#9220. MSC 40J05 (Summability in abstract structures), 40A35. arXiv math.CA, math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A non-principal ultrafilter U on ℕ is a maximal family of infinite subsets closed under finite intersections and supersets. A sequence (xₙ) has ultralimit lim<sub>U</sub> xₙ = L if {n : \|xₙ − L\| &lt; ε} ∈ U for every ε &gt; 0.

**Problem.** For any non-principal ultrafilter U on ℕ, every bounded real or complex sequence has a unique ultralimit, and lim<sub>U</sub> : ℓ<sup>∞</sup> → ℂ is a multiplicative linear functional extending the ordinary limit.

**How the definition helps.** Because U is a 0-1-valued finitely additive measure on P(ℕ), bisecting a compact interval containing (xₙ) repeatedly puts exactly one half in U at each step, pinning down a unique limit L (our own). Finite intersections of sets in U stay in U, so sums, products, and inequalities pass directly to the ultralimit without choosing subsequences (our own).

**Wikipedia:** [Ultrafilter](https://en.wikipedia.org/wiki/Ultrafilter), [Ultralimit](https://en.wikipedia.org/wiki/Ultralimit). It says: “An ultrafilter on a set X may be considered as a finitely additive 0-1-valued measure on P(X).”

**Sources:**

- N. Bourbaki, General Topology, Chapter I (1940)

### Unordered sums in topological semigroups split over disjoint pieces

**Remember:** Defining ∑<sub>k∈K</sub> gₖ as the net limit over finite subsets F ⊂ K makes sums over disjoint index sets add immediately.

*True by definition.* Rank \#13274. MSC 40J05 (Summability in abstract structures), 54A20, 54H15. arXiv math.CA, math.GN. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let (gₖ) be a family in a commutative topological semigroup G, indexed by a set K. Its generalized sum is the limit of the sums over nonempty finite subsets F of K, as F grows under inclusion. So each neighborhood of the limit contains the sum over every finite F that contains some fixed finite set.

**Problem.** Let G be a Hausdorff commutative topological semigroup. If a family in G has generalized sums over disjoint nonempty index sets I and J, then its generalized sum over I∪J is the sum of those two.

**How the definition helps.** A finite subset of the disjoint union I∪J is a finite subset of I together with one of J, so its sum splits in two. For finite subsets of I∪J that contain suitable nonempty finite subsets of I and of J, both parts lie in chosen neighborhoods of their limits (our own). Continuity of addition puts the total near the sum of the limits, and the Hausdorff property makes the limit unique.

**Paper or page:** [Generalized Sum over Union of Disjoint Index Sets](https://proofwiki.org/wiki/Generalized_Sum_over_Union_of_Disjoint_Index_Sets). It says: “the generalized sum ∑ₖ gₖ converges and: ∑ₖ gₖ = (∑ᵢ gᵢ) + (∑ⱼ gⱼ)”

**Sources:**

- [ProofWiki, Generalized Sum over Union of Disjoint Index Sets](https://proofwiki.org/wiki/Generalized_Sum_over_Union_of_Disjoint_Index_Sets)

### Ideal convergence frees Olivier's theorem from monotonicity

**Remember:** Ignoring index sets with ∑<sub>n∈A</sub> 1/n &lt; ∞ lets every convergent positive series satisfy n aₙ → 0 along the ideal.

*True by definition.* Rank \#13519. MSC 40A35 (Ideal and statistical convergence), 26D15. arXiv math.CA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An ideal on ℕ is a family of index sets that contains every finite set but not ℕ, and is closed under subsets and finite unions. A sequence converges to L along an ideal I if each exceptional set {n : \|xₙ − L\| ≥ ε} lies in I. The summable ideal holds the sets A with finite harmonic sum ∑ over n ∈ A of 1/n.

**Problem.** For an ideal I on ℕ, n aₙ → 0 along I for every convergent series ∑aₙ of positive terms exactly when I contains the summable ideal. Olivier's theorem gives ordinary convergence n aₙ → 0 only under the extra hypothesis that the terms decrease.

**How the definition helps.** On the set where n aₙ ≥ ε we have 1/n ≤ aₙ/ε, so its harmonic sum is at most (∑aₙ)/ε (our own). Conversely, for A with finite harmonic sum, put aₙ = 1/n on A and aₙ = 1/(2n²) elsewhere. Then {n : n aₙ ≥ 1} = A, so convergence along I forces A ∈ I.

**Paper or page:** [The ideal test for the divergence of a series](https://arxiv.org/abs/2307.01506v1), [The ideal test for the divergence of a series](https://arxiv.org/abs/2307.01506v1). It says: “we either drop the monotonicity assumption completely or we relax it to the monotonicity on a large set of indices. In both cases, the convergence of (n aₙ) is replaced by ideal convergence.”

**Sources:**

- [Rafał Filipów, Adam Kwela, Jacek Tryba, The ideal test for the divergence of a series, Rev. R. Acad. Cienc. Exactas Fís. Nat. Ser. A Mat. RACSAM 117 (2023), no. 3, Paper No. 98, arXiv:2307.01506](https://doi.org/10.1007/s13398-023-01430-w)
