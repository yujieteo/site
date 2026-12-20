### Viewing probability as a function of θ gives the likelihood

**Remember:** Defining likelihood L(θ) ∝ p(x \| θ) for fixed observed x lets inference ignore unobserved sampling plans.

*Makes the theorem clean to state or prove.* Rank \#290. MSC 62A01 (Foundations and philosophical topics in statistics), 62F10. arXiv math.ST, stat.TH. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given observed data x from a model with densities or mass functions p(x \| θ), the likelihood function is L(θ) = c·p(x \| θ) viewed as a function of θ up to any positive constant c independent of θ.

**Problem.** Two experiments yielding proportional likelihood functions for their observed data induce the same maximum likelihood estimates, likelihood ratios, and Bayesian posteriors.

**How the definition helps.** Equating likelihoods that differ only by a positive θ-free factor cancels any stopping-rule or sampling constant in ratios L(θ₁)/L(θ₂) and in Bayes' rule (our own). The work shifts to checking that the chosen model correctly specifies p(x \| θ) (our own).

**Wikipedia:** [Likelihood function](https://en.wikipedia.org/wiki/Likelihood_function), [Likelihood principle](https://en.wikipedia.org/wiki/Likelihood_principle). It says: “For a probability function (or probability density function) Pr\[x \| θ\] that gives the probability (or probability density) of data x for a given model-specifying parameter θ, the likelihood is any function of θ equal to cPr\[x \| θ\] for some positive value c.”

**Sources:**

- R. A. Fisher, On the Mathematical Foundations of Theoretical Statistics, Phil. Trans. R. Soc. A 222 (1922) 309–368
- A. Birnbaum, On the Foundations of Statistical Inference, J. Amer. Statist. Assoc. 57 (1962) 269–306

### Plotting sample against model quantiles turns location–scale laws into lines

**Remember:** Plotting sample against model quantiles turns X = μ + σZ into y = μ + σx, exposing location and scale.

*True by definition.* Rank \#11036. MSC 62A09 (Graphical methods in statistics), 62G30. arXiv stat.ME, math.ST. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Q–Q plot graphs the ordered quantiles Q<sub>2</sub>(p) of one distribution (or empirical sample) against the matching quantiles Q<sub>1</sub>(p) of a reference distribution as p ranges over (0, 1).

**Problem.** Two distributions belong to the same location–scale family F<sub>2</sub>(y) = F<sub>1</sub>((y − μ)/σ) if and only if their Q–Q plot is a straight line y = μ + σx with slope σ and intercept μ.

**How the definition helps.** Inverting F<sub>2</sub>(μ + σx) = F<sub>1</sub>(x) yields Q<sub>2</sub>(p) = μ + σQ<sub>1</sub>(p) identically for all p, turning goodness-of-fit across an entire location–scale family into a single visual linearity test without pre-estimating μ or σ (our own). Curvature at the ends immediately diagnoses skewness or heavy tails (our own).

**Wikipedia:** [Q–Q plot](https://en.wikipedia.org/wiki/Q%E2%80%93Q_plot). It says: “If the distributions are linearly related, the points in the Q–Q plot will approximately lie on a line, but not necessarily on the line y = x. Q–Q plots can also be used as a graphical means of estimating parameters in a location-scale family of distributions.”

**Sources:**

- M. B. Wilk and R. Gnanadesikan, Probability Plotting Methods for the Analysis of Data, Biometrika 55 (1968) 1–17

### Cumulative share against population rank turns inequality into area on a Lorenz curve

**Remember:** Integrating the quantile function L(p) = (1/μ)∫₀ᵖ Q(u) du makes inequality convex and half the Gini index.

*True by definition.* Rank \#11506. MSC 62A09 (Graphical methods in statistics), 62P20. arXiv stat.AP, econ.EM. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a nonnegative random variable X with positive mean μ and quantile function Q, the Lorenz curve is L(p) = (1/μ) ∫₀ᵖ Q(u) du for p ∈ \[0, 1\], plotting the cumulative share of total value held by the bottom fraction p.

**Problem.** The Lorenz curve is nondecreasing and convex from (0, 0) to (1, 1), equals the diagonal iff X is constant, has Gini coefficient G = 1 − 2 ∫₀¹ L(p) dp, and orders distributions identically to second-order stochastic dominance for equal means (Atkinson's theorem).

**How the definition helps.** Since Q(u) is nondecreasing, its normalized integral L(p) is automatically convex and scale-invariant, and integrating by parts equates every convex transfer-principle inequality with pointwise dominance of Lorenz curves (our own).

**Wikipedia:** [Lorenz curve](https://en.wikipedia.org/wiki/Lorenz_curve). It says: “The curve is a graph showing the proportion of overall income or wealth assumed by the bottom x% of the people, although this is not rigorously true for a finite population (see below).”

**Sources:**

- M. O. Lorenz, Methods of Measuring the Concentration of Wealth, Publ. Amer. Statist. Assoc. 9 (1905) 209–219
- A. B. Atkinson, On the Measurement of Inequality, J. Econ. Theory 2 (1970) 244–263

### Squared error loss splits risk orthogonally into squared bias plus variance

**Remember:** Adding and subtracting E\[θ̂\] inside squared error cancels the cross term, giving MSE(θ̂) = Bias(θ̂)² + Var(θ̂).

*True by definition.* Rank \#1502. MSC 62C05 (General considerations in statistical decision theory), 62F10. arXiv math.ST, stat.ML. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For an estimator θ̂ of a parameter θ under squared error loss L(θ, a) = (a − θ)², its risk is the mean squared error MSE(θ̂) = E\_θ\[(θ̂ − θ)²\], with bias B(θ̂) = E\_θ\[θ̂\] − θ and variance Var\_θ(θ̂) = E\_θ\[(θ̂ − E\_θ\[θ̂\])²\].

**Problem.** Every finite-variance estimator satisfies the exact decomposition MSE(θ̂) = B(θ̂)² + Var\_θ(θ̂), explaining why slight bias can strictly reduce total risk when it cuts variance by more.

**How the definition helps.** Writing θ̂ − θ = (θ̂ − E\[θ̂\]) + (E\[θ̂\] − θ) makes the cross term 2(E\[θ̂\] − θ)E\[θ̂ − E\[θ̂\]\] vanish identically because the first factor is deterministic and the second has mean zero (our own). In prediction, the same orthogonality adds irreducible noise variance σ² (our own).

**Wikipedia:** [Bias–variance tradeoff](https://en.wikipedia.org/wiki/Bias%E2%80%93variance_tradeoff). It says: “The bias–variance decomposition is a way of analyzing a learning algorithm's expected generalization error with respect to a particular problem as a sum of three terms, the bias, variance, and a quantity called the irreducible error, resulting from noise in the problem itself.”

**Sources:**

- E. L. Lehmann and G. Casella, Theory of Point Estimation, 2nd ed. (1998)

### Without-replacement sampling shrinks mean variance by finite population correction

**Remember:** Equal size-n subset probabilities induce negative covariance, scaling Var(X̄) by (N − n)/(N − 1).

*True by definition.* Rank \#10422. MSC 62D05 (Sampling theory, sample surveys). arXiv stat.ME, math.ST. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A simple random sample without replacement (SRSWOR) of size n from a finite population of size N chooses each of the C(N, n) subsets of size n with equal probability 1/C(N, n).

**Problem.** The sample mean X̄ of an SRSWOR is unbiased for the population mean and has exact variance ((N − n)/N)·(S²/n), shrinking to zero as n approaches N.

**How the definition helps.** Equal subset probabilities make every unit have inclusion probability n/N and every distinct pair have identical covariance Cov(X<sub>i</sub>, X<sub>j</sub>) = −S²/N (our own). Summing n variances plus n(n − 1) negative covariances yields the exact finite population correction factor (1 − n/N) immediately (our own).

**Wikipedia:** [Simple random sample](https://en.wikipedia.org/wiki/Simple_random_sample), [Standard error](https://en.wikipedia.org/wiki/Standard_error). It says: “In SRS, each subset of k individuals has the same probability of being chosen for the sample as any other subset of k individuals.”

**Sources:**

- W. G. Cochran, Sampling Techniques, 3rd ed. (1977)

### Applying a continuous CDF maps any random variable directly to Uniform(0, 1)

**Remember:** Passing X \~ F through its continuous CDF yields F(X) \~ Uniform(0, 1), reducing sampling and testing to U(0,1).

*True by definition.* Rank \#1927. MSC 62E10 (Characterization and structure theory of statistical distributions), 62G10. arXiv math.ST, math.PR. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a real random variable X with continuous cumulative distribution function F, the probability integral transform is U = F(X), and its inverse F⁻¹(U) generates X from a uniform draw.

**Problem.** Whenever F is continuous, F(X) is exactly Uniform(0, 1) regardless of the shape of F, turning goodness-of-fit testing into testing uniformity and enabling inverse-transform simulation of any distribution.

**How the definition helps.** Because F is continuous and nondecreasing, P(F(X) ≤ u) = P(X ≤ F⁻¹(u)) = F(F⁻¹(u)) = u for every u ∈ (0, 1) (our own). Thus every continuous null hypothesis collapses to one universal reference law Uniform(0, 1) (our own).

**Wikipedia:** [Probability integral transform](https://en.wikipedia.org/wiki/Probability_integral_transform). It says: “In probability theory, the probability integral transform (also known as universality of the uniform) relates to the result that data values that are modeled as being random variables from any given continuous distribution can be converted to random variables having a standard uniform distribution.”

**Sources:**

- R. A. Fisher, Statistical Methods for Research Workers, 4th ed. (1932)

### Affine shifts reduce a location–scale family to one standard law

**Remember:** Generating a family via X = μ + σZ makes (X − μ)/σ an exact pivot and scales all quantiles linearly.

*True by definition.* Rank \#11525. MSC 62E10 (Characterization and structure theory of statistical distributions), 62F25. arXiv math.ST, stat.TH. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A location–scale family consists of all distributions of X = μ + σZ for a fixed standard variable Z, location μ ∈ ℝ, and scale σ &gt; 0, so its CDF satisfies F<sub>μ,σ</sub>(x) = F<sub>0</sub>((x − μ)/σ).

**Problem.** For any member of a location–scale family, (X − μ)/σ has the parameter-free law of Z, every quantile satisfies Q<sub>μ,σ</sub>(p) = μ + σQ<sub>0</sub>(p), and the family is closed under positive affine transforms.

**How the definition helps.** Inverting X = μ + σZ yields (X − μ)/σ = Z directly, stripping away μ and σ in one step (our own). The same affine formula maps quantiles, moments, and densities from one prototype Z to the entire family (our own).

**Wikipedia:** [Location–scale family](https://en.wikipedia.org/wiki/Location%E2%80%93scale_family). It says: “a class Ω of probability distributions is a location–scale family if for all cumulative distribution functions F ∈ Ω and any real numbers a ∈ ℝ and b &gt; 0, the distribution function G(x) = F(a + bx) is also a member of Ω.”

**Sources:**

- G. Casella and R. L. Berger, Statistical Inference, 2nd ed. (2002)

### Step mass 1/n per point makes the empirical CDF converge uniformly

**Remember:** Placing mass 1/n at each observation builds a step CDF F̂<sub>n</sub> that converges uniformly to F almost surely.

*True by definition.* Rank \#930. MSC 62G30 (Order statistics; empirical distribution functions), 62G05. arXiv math.ST, math.PR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For real observations X₁, …, X<sub>n</sub>, the empirical distribution function F̂<sub>n</sub>(x) is the fraction (1/n) ∑ 1(X<sub>i</sub> ≤ x) of observations at or below x, jumping by 1/n at each data point.

**Problem.** For independent draws from any distribution function F, sup<sub>x</sub> \|F̂<sub>n</sub>(x) − F(x)\| converges to 0 almost surely (Glivenko–Cantelli) and has finite-sample exponential tails (DKW).

**How the definition helps.** At every x, n·F̂<sub>n</sub>(x) is Binomial(n, F(x)), so the strong law gives pointwise convergence and monotonicity turns finitely many grid points into uniform convergence (our own). Nonparametric plug-in estimation then replaces F with F̂<sub>n</sub> directly (our own).

**Wikipedia:** [Empirical distribution function](https://en.wikipedia.org/wiki/Empirical_distribution_function). It says: “This cumulative distribution function is a step function that jumps up by 1/n at each of the n data points. It converges with probability 1 to that underlying distribution, according to the Glivenko–Cantelli theorem.”

**Sources:**

- A. W. van der Vaart, Asymptotic Statistics (1998)
- A. Dvoretzky, J. Kiefer, and J. Wolfowitz, Asymptotic Minimax Character of the Sample Distribution Function, Ann. Math. Statist. 27 (1956) 642–669

### Pooled two-sample ranks make the Mann–Whitney U test completely distribution-free

**Remember:** Counting pairwise wins U = ∑ 1(X<sub>i</sub> &gt; Y<sub>j</sub>) uses only pooled ranks, giving exact null laws and 3/π efficiency.

*True by definition.* Rank \#4500. MSC 62G10 (Nonparametric hypothesis testing), 62G30. arXiv math.ST, stat.ME. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For two independent samples X₁, …, X<sub>m</sub> and Y₁, …, Y<sub>n</sub>, the Mann–Whitney U statistic counts ordered pairs with X<sub>i</sub> &gt; Y<sub>j</sub> (equivalently, the Wilcoxon rank-sum of X in the pooled sample minus m(m + 1)/2).

**Problem.** Under any continuous common distribution F = G, U has an exact distribution-free null law determined solely by combinatorics, achieves Pitman asymptotic relative efficiency 3/π ≈ 0.955 against the two-sample t-test at normal data, and never drops below 0.864 for any continuous shift model (Hodges–Lehmann bound).

**How the definition helps.** Replacing raw observations by pooled ranks discards all scale and shape information invariant under strictly monotone transforms, making every assignment of m ranks out of m + n equally likely under H₀ (our own). Normalized by mn, U unbiasedly estimates the stochastic superiority probability P(X &gt; Y) (our own).

**Wikipedia:** [Mann–Whitney U test](https://en.wikipedia.org/wiki/Mann%E2%80%93Whitney_U_test). It says: “The Mann–Whitney U test (also called the Mann–Whitney–Wilcoxon (MWW/MWU), Wilcoxon rank-sum test, or Wilcoxon–Mann–Whitney test) is a nonparametric statistical test of the null hypothesis that randomly selected values X and Y from two populations have the same distribution.”

**Sources:**

- H. B. Mann and D. R. Whitney, On a Test of Whether One of Two Random Variables Is Stochastically Larger Than the Other, Ann. Math. Statist. 18 (1947) 50–60
- F. Wilcoxon, Individual Comparisons by Ranking Methods, Biometrics Bull. 1 (1945) 80–83

### Cross-validation splits estimate prediction risk without parametric assumptions

**Remember:** Scoring a fitted learner on held-out folds removes optimism bias and estimates risk nonparametrically.

*True by definition.* Rank \#4530. MSC 62G09 (Nonparametric statistical resampling methods), 62J20. arXiv stat.ME, stat.ML. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** K-fold cross-validation partitions n observations into K disjoint folds, fits the estimator f̂<sup>(−k)</sup> leaving out fold k, evaluates loss on the held-out fold, and averages the out-of-sample errors across all K folds.

**Problem.** Holding out validation folds makes each validation error conditionally independent of the fitted model, providing an almost unbiased nonparametric estimate of prediction risk for selecting bandwidths, penalties, and models.

**How the definition helps.** Training error underestimates prediction error because the same data both shape and evaluate f̂; splitting into disjoint training and validation sets restores independence between model and test point without assuming a noise variance or degrees-of-freedom formula (our own). Correlated overlap across folds still makes cross-validation variance subtle (our own).

**Wikipedia:** [Cross-validation (statistics)](https://en.wikipedia.org/wiki/Cross-validation_%28statistics%29). It says: “One round of cross-validation involves partitioning a sample of data into complementary subsets, performing the analysis on one subset (called the training set), and validating the analysis on the other subset (called the validation set or testing set).”

**Sources:**

- M. Stone, Cross-Validatory Choice and Assessment of Statistical Predictions, J. Roy. Statist. Soc. B 36 (1974) 111–147
- S. Arlot and A. Celisse, A Survey of Cross-Validation Procedures for Model Selection, Statist. Surv. 4 (2010) 40–79

### Ranking absolute differences yields an exact distribution-free symmetry test

**Remember:** Summing ranks of \|X<sub>i</sub>\| weighted by signs gives a distribution-free symmetry test with 3/π normal efficiency.

*True by definition.* Rank \#8997. MSC 62G10 (Nonparametric hypothesis testing), 62G30. arXiv math.ST, stat.ME. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For continuous observations X₁, …, X<sub>n</sub> (or paired differences), the Wilcoxon signed-rank statistic W⁺ sums the ranks R<sub>i</sub> of \|X<sub>i</sub>\| over observations with X<sub>i</sub> &gt; 0.

**Problem.** Whenever the distribution of X<sub>i</sub> is continuous and symmetric about zero, the signs are independent of the magnitudes \|X<sub>i</sub>\| and fair (±1 with probability ½), making W⁺ exactly distribution-free with Pitman efficiency 3/π ≈ 0.955 relative to the paired t-test at normality.

**How the definition helps.** Symmetry around zero decouples sign(X<sub>i</sub>) from \|X<sub>i</sub>\|, so conditioning on all magnitudes leaves 2<sup>n</sup> equally likely sign assignments on the fixed ranks 1, …, n regardless of the underlying distribution's shape or tails (our own). Unlike the sign test, weighting by rank preserves magnitude ordering while rejecting outlier explosions (our own).

**Wikipedia:** [Wilcoxon signed-rank test](https://en.wikipedia.org/wiki/Wilcoxon_signed-rank_test). It says: “The Wilcoxon test is a good alternative to the t-test when the normal distribution of the differences between paired individuals cannot be assumed. Instead, it assumes a weaker hypothesis that the distribution of this difference is symmetric around a central value and it aims to test whether this center value differs significantly from zero.”

**Sources:**

- F. Wilcoxon, Individual Comparisons by Ranking Methods, Biometrics Bull. 1 (1945) 80–83

### Counting signs above a median reduces location testing to an exact binomial test

**Remember:** Discarding magnitudes to keep only 1(X<sub>i</sub> &gt; m₀) makes the median test exact Binomial(n, ½) for every continuous law.

*True by definition.* Rank \#11053. MSC 62G10 (Nonparametric hypothesis testing). arXiv math.ST, stat.ME. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** To test whether a continuous population (or paired difference) has median m₀, the sign test counts S = ∑ 1(X<sub>i</sub> &gt; m₀), retaining only the signs of X<sub>i</sub> − m₀.

**Problem.** Under the null hypothesis that the true median is m₀, S follows Binomial(n, ½) exactly for every continuous distribution—requiring no symmetry, normality, or finite moments—and is uniformly most powerful among all tests valid for the entire nonparametric median class.

**How the definition helps.** By the very definition of the median, P(X<sub>i</sub> &gt; m₀) = ½ for every continuous law with median m₀, so discarding magnitudes collapses the entire infinite-dimensional null class to n fair coin flips (our own). The price of discarding magnitudes is lower Pitman efficiency (2/π ≈ 0.637 at normality, though 2.0 at heavy-tailed Laplace data) (our own).

**Wikipedia:** [Sign test](https://en.wikipedia.org/wiki/Sign_test). It says: “If X and Y are quantitative variables, the sign test can be used to test the hypothesis that the difference between the X and Y has zero median, assuming continuous distributions of the two random variables X and Y, in the situation when we can draw paired samples from X and Y.”

**Sources:**

- J. Arbuthnot, An Argument for Divine Providence, Taken from the Constant Regularity Observ'd in the Births of Both Sexes, Phil. Trans. R. Soc. 27 (1710) 186–190
- E. L. Lehmann and J. P. Romano, Testing Statistical Hypotheses, 3rd ed. (2005)

### Counting observations below a threshold gives order statistic laws

**Remember:** The kth order statistic is ≤ x iff at least k observations are ≤ x, giving exact binomial tail laws.

*Makes the theorem clean to state or prove.* Rank \#11904. MSC 62G30 (Order statistics; empirical distribution functions), 60E05. arXiv math.PR. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For 1 ≤ k ≤ n, the kth order statistic is the kth smallest of n observations, with each repeated value counted once for each occurrence. So it is at most x exactly when at least k observations are at most x.

**Problem.** Take n independent observations with the same distribution function F, where F(x) is the chance of a value at most x. The chance that the kth smallest is at most x equals the chance of at least k successes in n independent trials with probability F(x).

**How the definition helps.** The event that the kth smallest is at most x is the event that at least k observations are at most x, and that count is binomial with n trials and probability F(x) (our own). Counting repeats separately keeps this exact, with no density or tie assumption (our own).

**Wikipedia:** [Order statistic](https://en.wikipedia.org/wiki/Order_statistic). It says: “P(X₍ₖ₎ ≤ x) = P(there are at least k observations less than or equal to x)”

**Sources:** none listed.

### Breakdown point pinpoints when outliers can ruin an estimator

**Remember:** The smallest outlier share that breaks an estimator cleanly separates the median (50%) from the mean (0%).

*Makes the theorem clean to state or prove.* Rank \#12744. MSC 62G35 (Nonparametric robustness), 62F35. arXiv math.ST, stat.ME. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The finite-sample breakdown point of an estimator on n points is the smallest fraction m/n of observations that, when replaced by arbitrary values, can push the estimate arbitrarily far from the uncontaminated value.

**Problem.** No location-equivariant estimator can have breakdown point above 1/2, the sample mean breaks down at 1/n (asymptotically 0), and the sample median attains the optimal asymptotic breakdown point of 1/2.

**How the definition helps.** Replacing more than half the sample makes a shifted copy of the data indistinguishable from the original, giving the universal 1/2 ceiling (our own). One extreme point drags the mean to infinity, whereas moving the median requires corrupting at least half the ranks (our own).

**Wikipedia:** [Robust statistics](https://en.wikipedia.org/wiki/Robust_statistics). It says: “Described in terms of breakdown points, the median has a breakdown point of 50%, meaning that half the points must be outliers before the median can be moved outside the range of the non-outliers, while the mean has a breakdown point of 0”

**Sources:**

- D. L. Donoho and P. J. Huber, The Notion of Breakdown Point, in A Festschrift for Erich L. Lehmann (1983) 157–184

### Normalized squared cell deviations make Pearson's test asymptotically chi-squared

**Remember:** Dividing (O<sub>i</sub> − E<sub>i</sub>)² by E<sub>i</sub> whitens multinomial counts onto a sphere, making X² converge to χ²<sub>k − 1 − s</sub>.

*True by definition.* Rank \#2406. MSC 62H17 (Contingency tables), 62F05. arXiv math.ST, stat.ME. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For observed cell counts O<sub>i</sub> and null expected counts E<sub>i</sub> = n p<sub>i</sub> across k categories (or an r × c contingency table), Pearson's chi-squared statistic is X² = ∑ (O<sub>i</sub> − E<sub>i</sub>)² / E<sub>i</sub>.

**Problem.** Pearson's theorem proves that under a multinomial null (with s parameters estimated efficiently, so df = (r − 1)(c − 1) for r × c independence), X² converges in distribution to χ²<sub>k − 1 − s</sub>.

**How the definition helps.** Scaling each centered count by 1/√(n p<sub>i</sub>) transforms the singular multinomial covariance I − √p √pᵀ into an orthogonal projection matrix of rank k − 1, so the squared Euclidean norm ∑ (O<sub>i</sub> − E<sub>i</sub>)²/E<sub>i</sub> equals the sum of k − 1 independent squared standard normals in the limit (our own).

**Wikipedia:** [Pearson's chi-squared test](https://en.wikipedia.org/wiki/Pearson%27s_chi-squared_test). It says: “Pearson's chi-squared test or Pearson's χ2 test is a statistical test applied to sets of categorical data to evaluate how likely it is that any observed difference between the sets arose by chance.”

**Sources:**

- K. Pearson, On the Criterion That a Given System of Deviations from the Probable in the Case of a Correlated System of Variables Is Such That It Can Be Reasonably Supposed to Have Arisen from Random Sampling, Phil. Mag. 50 (1900) 157–175

### Cross-product odds ratios stay invariant under case-control and cohort sampling

**Remember:** Forming OR = (p₁₁p₂₂)/(p₁₂p₂₁) cancels row and column scaling, letting case-control studies match cohort odds.

*True by definition.* Rank \#5447. MSC 62H17 (Contingency tables), 62P10, 92B15. arXiv stat.ME, stat.AP. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For two binary events A and B with joint cell probabilities p<sub>ij</sub>, the odds ratio is OR = \[P(A \| B)/P(A<sup>c</sup> \| B)\] / \[P(A \| B<sup>c</sup>)/P(A<sup>c</sup> \| B<sup>c</sup>)\] = (p₁₁ p₂₂) / (p₁₂ p₂₁).

**Problem.** The odds ratio equals 1 iff A and B are independent, is symmetric in A and B, and remains completely unchanged under arbitrary row or column rescaling—meaning retrospective case-control sampling yields the exact same OR as a prospective cohort study (Cornfield's theorem).

**How the definition helps.** Multiplying rows by α<sub>i</sub> or columns by β<sub>j</sub> multiplies numerator and denominator of (p₁₁ p₂₂)/(p₁₂ p₂₁) by the exact same factor α₁ α₂ β₁ β₂, which cancels identically (our own). In logistic regression, this invariance makes every non-intercept slope identifiable from case-control data (our own).

**Wikipedia:** [Odds ratio](https://en.wikipedia.org/wiki/Odds_ratio). It says: “The odds ratio is defined as the ratio of the odds of event A taking place in the presence of B, and the odds of A in the absence of B. Due to symmetry, odds ratio reciprocally calculates the ratio of the odds of B occurring in the presence of A, and the odds of B in the absence of A.”

**Sources:**

- J. Cornfield, A Method of Estimating Comparative Rates from Clinical Data, J. Natl. Cancer Inst. 11 (1951) 1269–1275
- A. Agresti, Categorical Data Analysis, 3rd ed. (2013)

### Concordant minus discordant pairs make Kendall's tau invariant to monotone maps

**Remember:** Measuring P((X₁ − X₂)(Y₁ − Y₂) &gt; 0) − P(&lt; 0) depends only on the copula, invariant to monotone marginal maps.

*True by definition.* Rank \#8273. MSC 62H20 (Measures of association (correlation, canonical correlation, etc.)), 62G10. arXiv math.ST, stat.ME. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For independent copies (X₁, Y₁) and (X₂, Y₂) from a continuous bivariate law, Kendall's rank correlation is τ = P((X₁ − X₂)(Y₁ − Y₂) &gt; 0) − P((X₁ − X₂)(Y₁ − Y₂) &lt; 0), estimated by the U-statistic of concordant minus discordant sample pairs divided by C(n, 2).

**Problem.** Kendall's τ equals 4 ∬ C(u, v) dC(u, v) − 1 purely in terms of the copula C, is strictly invariant under all increasing marginal transforms, equals 0 under independence, and takes exact values (2/π) arcsin ρ for bivariate normal and elliptical laws.

**How the definition helps.** Because strictly increasing maps preserve the sign of X₁ − X₂ and Y₁ − Y₂ on every pair, concordance is completely blind to marginal scales and outliers, isolating pure monotone dependence (our own). Writing sample τ as a degree-2 U-statistic makes its unbiasedness and asymptotic normality immediate (our own).

**Wikipedia:** [Kendall rank correlation coefficient](https://en.wikipedia.org/wiki/Kendall_rank_correlation_coefficient). It says: “In statistics, the Kendall rank correlation coefficient, commonly referred to as Kendall's τ coefficient (after the Greek letter τ, tau), is a statistic used to measure the ordinal association between two measured quantities.”

**Sources:**

- M. G. Kendall, A New Measure of Rank Correlation, Biometrika 30 (1938) 81–93

### Orthogonal between- and within-group sums of squares yield the exact ANOVA F-test

**Remember:** Splitting SST = SSB + SSW orthogonally makes (SSB/(k−1))/(SSW/(n−k)) follow an exact F<sub>k−1, n−k</sub> null law.

*True by definition.* Rank \#2435. MSC 62J10 (Analysis of variance and covariance (ANOVA)). arXiv stat.ME, math.ST. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** One-way analysis of variance (ANOVA) decomposes total variation ∑<sub>i,j</sub> (Y<sub>ij</sub> − Ȳ)² = ∑ n<sub>i</sub> (Ȳ<sub>i</sub> − Ȳ)² + ∑<sub>i,j</sub> (Y<sub>ij</sub> − Ȳ<sub>i</sub>)² into between-group sum of squares SSB and within-group sum of squares SSW, forming F = \[SSB/(k − 1)\] / \[SSW/(n − k)\].

**Problem.** For independent normal groups with common variance σ², the F-statistic follows an exact F<sub>k−1, n−k</sub> distribution under H₀ : μ₁ = ⋯ = μ<sub>k</sub> (and a noncentral F otherwise), testing all k group means simultaneously without inflating false positives.

**How the definition helps.** Group indicators span a k-dimensional subspace whose orthogonal projection separates group-mean deviations from within-group residuals identically (cross term sums to zero inside each group) (our own). Dividing mean squares cancels the unknown σ² completely (our own).

**Wikipedia:** [Analysis of variance](https://en.wikipedia.org/wiki/Analysis_of_variance). It says: “Specifically, ANOVA compares the amount of variation between the group means to the amount of variations within each group. If the between-group variation is substantially larger than the within-group variation, it suggests that the group means are likely different. This comparison is done using an F-test.”

**Sources:**

- R. A. Fisher, Statistical Methods for Research Workers (1925)
- H. Scheffé, The Analysis of Variance (1959)

### Full factorial designs orthogonalize main effects and interactions

**Remember:** Testing every combination of coded factor levels makes main effects and interactions orthogonal in one experiment.

*True by definition.* Rank \#3079. MSC 62K15 (Factorial statistical designs). arXiv stat.ME, stat.AP. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A full factorial experiment tests every possible combination of levels across multiple factors simultaneously, rather than varying one factor at a time.

**Problem.** All main-effect and interaction contrasts become mutually orthogonal and use every run in the experiment, detecting interactions while matching the precision of dedicated one-factor experiments at a fraction of the total runs.

**How the definition helps.** Crossing every level of every factor creates a balanced product grid whose ±1 contrast columns are pairwise orthogonal, decoupling effect estimates and ANOVA sums of squares (our own). Managing exponential run growth 2<sup>k</sup> as factors increase motivates fractional factorials (our own).

**Wikipedia:** [Factorial experiment](https://en.wikipedia.org/wiki/Factorial_experiment). It says: “Each factor is tested at distinct values, or levels, and the experiment includes every possible combination of these levels across all factors. This comprehensive approach lets researchers see not only how each factor individually affects the response, but also how the factors interact and influence each other.”

**Sources:**

- G. E. P. Box, J. S. Hunter, and W. G. Hunter, Statistics for Experimenters (2005)

### Grouping homogeneous units into blocks strips nuisance variance from error

**Remember:** Randomizing treatments inside homogeneous blocks makes block effects orthogonal to contrasts and cuts error variance.

*True by definition.* Rank \#4559. MSC 62K10 (Statistical block designs). arXiv stat.ME, stat.AP. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Blocking partitions experimental units into homogeneous groups (blocks) based on nuisance variables and assigns treatments independently within each block.

**Problem.** In a randomized complete block design, treatment contrasts are orthogonal to block totals, so between-block variability is subtracted cleanly from the residual error variance in ANOVA.

**How the definition helps.** Comparing treatments exclusively within matched blocks cancels additive block shifts identically in every treatment difference (our own). Choosing blocking covariates that actually predict outcome without losing too many residual degrees of freedom is where practical efficiency is won (our own).

**Wikipedia:** [Blocking (statistics)](https://en.wikipedia.org/wiki/Blocking_%28statistics%29). It says: “In the statistical theory of the design of experiments, blocking is the arranging of experimental units that are similar to one another in groups (blocks) based on one or more variables. These variables are chosen carefully to minimize the effect of their variability on the observed outcomes.”

**Sources:**

- R. A. Fisher, The Design of Experiments (1935)

### Quadratic quality loss splits target deviation into bias² plus variance

**Remember:** Replacing pass/fail tolerance steps with squared target deviation turns expected quality loss into bias² plus variance.

*True by definition.* Rank \#10447. MSC 62K25 (Robust parameter designs), 62P30. arXiv stat.ME, stat.AP. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Taguchi loss function models quality loss as a smooth quadratic function L(y) = k(y − τ)² of deviation from the target value τ, rather than a zero–one step at specification limits.

**Problem.** Taking expectations gives E\[L(Y)\] = k((E\[Y\] − τ)² + Var(Y)), proving that reducing variance around target always improves quality even when every unit already lies inside engineering tolerances.

**How the definition helps.** A smooth quadratic penalty makes expected loss obey the exact mean-squared-error decomposition into squared bias and variance (our own). Estimating the economic cost constant k and handling asymmetric or one-sided targets require domain calibration (our own).

**Wikipedia:** [Taguchi loss function](https://en.wikipedia.org/wiki/Taguchi_loss_function). It says: “it made clear the concept that quality does not suddenly plummet when, for instance, a machinist exceeds a rigid blueprint tolerance. Instead 'loss' in value progressively increases as variation increases from the intended condition.”

**Sources:**

- G. Taguchi, Introduction to Quality Engineering (1986)

### Defining reliability as survival probability enables series–parallel algebra

**Remember:** Defining reliability R(t) = P(T &gt; t) lets independent series and parallel systems compose by products and complements.

*True by definition.* Rank \#9882. MSC 62N05 (Reliability and life testing). arXiv stat.AP, stat.ME. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The reliability function R(t) is the probability that a component or system performs its intended function without failure throughout the interval \[0, t\].

**Problem.** For independent components, series system reliability is the exact product ∏ R<sub>i</sub>(t) (so hazard rates add) and parallel reliability is 1 − ∏ (1 − R<sub>i</sub>(t)), extending via minimal path and cut sets to any coherent system.

**How the definition helps.** Expressing system survival as monotone Boolean operations on component survival indicators converts complex network reliability into polynomial multilinear algebra in R<sub>i</sub>(t) (our own). Computing exact reliability for large general networks with shared components is \#P-hard and shifts work to Birnbaum–Esary bounds (our own).

**Wikipedia:** [Reliability engineering](https://en.wikipedia.org/wiki/Reliability_engineering). It says: “Reliability is defined as the probability that a product, system, or service will perform its intended function adequately for a specified period of time; or will operate in a defined environment without failure.”

**Sources:**

- R. E. Barlow and F. Proschan, Statistical Theory of Reliability and Life Testing (1975)

### Separating MTBF from MTTF ties memoryless failure rates directly to 1/λ

**Remember:** Integrating the survival curve gives MTTF = ∫₀<sup>∞</sup> R(t) dt, collapsing to 1/λ for constant-hazard repairable systems.

*True by definition.* Rank \#11926. MSC 62N05 (Reliability and life testing). arXiv stat.AP. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Mean time between failures (MTBF) is the expected operating time between consecutive failures of a repairable system, while mean time to failure (MTTF) is the expected lifetime ∫₀<sup>∞</sup> R(t) dt of a non-repairable item.

**Problem.** Under constant failure rate λ, both MTTF and MTBF equal 1/λ exactly, and steady-state availability simplifies to MTBF/(MTBF + MTTR).

**How the definition helps.** Integrating survival probability directly bypasses density differentiation and links average uptime algebraically to failure and repair rates (our own). Applying constant-λ MTBF formulas blindly to wear-out components where hazard rises with age is the classic reliability pitfall (our own).

**Wikipedia:** [Mean time between failures](https://en.wikipedia.org/wiki/Mean_time_between_failures). It says: “Mean time between failures (MTBF) is the predicted elapsed time between inherent failures of a mechanical or electronic system during normal system operation. MTBF can be calculated as the arithmetic mean (average) time between failures of a system. The term is used for repairable systems while mean time to failure (MTTF) denotes the expected time to failure for a non-repairable system.”

**Sources:**

- R. E. Barlow and F. Proschan, Mathematical Theory of Reliability (1965)

### The bathtub hazard curve separates burn-in, useful life, and wear-out

**Remember:** Partitioning hazard rates into decreasing burn-in, flat useful life, and rising wear-out guides optimal replacement.

*Makes the theorem clean to state or prove.* Rank \#12206. MSC 62N05 (Reliability and life testing). arXiv stat.AP. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A bathtub curve models a component's instantaneous failure rate over its lifecycle in three regimes: decreasing early-life (infant mortality), nearly constant mid-life (random failures), and increasing late-life (wear-out).

**Problem.** Because preventive replacement only lowers failure risk when the hazard rate is strictly increasing, the bathtub partition explains precisely when burn-in screening helps (early DFR) and when scheduled replacement pays off (late IFR).

**How the definition helps.** Viewing lifecycle behavior through instantaneous hazard shape rather than raw CDF separates defect-driven early failures from cumulative aging directly (our own). Identifying the exact change-points between regimes from censored field data carries the statistical estimation difficulty (our own).

**Wikipedia:** [Bathtub curve](https://en.wikipedia.org/wiki/Bathtub_curve). It says: “In reliability engineering and deterioration modeling, a bathtub curve is a failure rate graph that curves up at both ends, similar in shape to a bathtub.”

**Sources:**

- W. Q. Meeker and L. A. Escobar, Statistical Methods for Reliability Data (1998)

### Inverse-variance weights minimize pooled meta-analysis estimator variance

**Remember:** Weighting independent study estimates by their reciprocal variances achieves minimum-variance unbiased meta-analytic pooling.

*True by definition.* Rank \#4582. MSC 62P10 (Applications of statistics to biology and medical sciences; meta analysis), 62F10, 97D10. arXiv stat.ME, stat.AP. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Inverse-variance weighting pools independent unbiased effect estimates Y<sub>i</sub> with variances σ<sub>i</sub>² via the precision-weighted average (∑ Y<sub>i</sub> / σ<sub>i</sub>²) / (∑ 1 / σ<sub>i</sub>²).

**Problem.** By Cauchy–Schwarz, no other unbiased linear combination of the studies has smaller variance, and replacing σ<sub>i</sub>² by σ<sub>i</sub>² + τ² extends the exact optimum immediately to random-effects meta-analysis with between-study heterogeneity τ².

**How the definition helps.** Minimizing ∑ w<sub>i</sub>² σ<sub>i</sub>² subject to ∑ w<sub>i</sub> = 1 forces w<sub>i</sub> ∝ 1/σ<sub>i</sub>² in one Lagrange step, so total precision simply adds across studies (our own). Estimating between-study heterogeneity τ² accurately and detecting publication bias carry the real-world meta-analytic difficulty (our own).

**Wikipedia:** [Inverse-variance weighting](https://en.wikipedia.org/wiki/Inverse-variance_weighting). It says: “In statistics, inverse-variance weighting is a method of aggregating two or more random variables to minimize the variance of the weighted average. Each random variable is weighted in inverse proportion to its variance (i.e., proportional to its precision).”

**Sources:**

- R. DerSimonian and N. Laird, Controlled Clinical Trials 7 (1986)

### Shewhart control limits separate common-cause noise from assignable shifts

**Remember:** Plotting subgroup statistics against ±3σ limits separates random common-cause noise from assignable shifts.

*Makes the theorem clean to state or prove.* Rank \#6305. MSC 62P30 (Applications of statistics in engineering and industry; control charts). arXiv stat.AP, stat.ME. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Shewhart control chart plots sequential subgroup statistics (such as sample means or ranges) against a center line and upper/lower control limits (typically ±3 standard errors) to test whether a process stays in statistical control.

**Problem.** By distinguishing routine common-cause variation from out-of-control special causes, control charts prevent counterproductive over-adjustment (tampering) while flagging large process shifts rapidly.

**How the definition helps.** Setting limits three standard errors from the target fixes a tiny in-control false-alarm probability (\~0.27% under normality) so out-of-limit points signal genuine parameter shifts (our own). Detecting small persistent mean shifts quickly requires memory charts such as CUSUM or EWMA (our own).

**Wikipedia:** [Control chart](https://en.wikipedia.org/wiki/Control_chart). It says: “A control chart plots a process statistic, such as a mean, range, or proportion, over time together with a centre line and upper and lower control limits that distinguish common-cause variation from special-cause variation.”

**Sources:**

- W. A. Shewhart, Economic Control of Quality of Manufactured Product (1931)

### Independent recapture ratios identify unobserved wildlife abundance

**Remember:** Equating the recaptured marked fraction to the population marked fraction estimates total wildlife size without a census.

*True by definition.* Rank \#9025. MSC 62P12 (Applications of statistics to environmental and related topics), 62D05. arXiv stat.AP, q-bio.PE. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Mark–recapture (Lincoln–Petersen estimation) captures and marks M individuals from a closed population of unknown size N, releases them, and draws an independent second sample of size C containing R marked recaptures, estimating N̂ = MC/R.

**Problem.** Under equal, independent capture probabilities, R follows a hypergeometric law whose maximum likelihood estimator is ⌊MC/R⌋, identifying hidden population totals in ecology and epidemiology without complete enumeration.

**How the definition helps.** Independence makes the sample recapture ratio R/C an unbiased estimate of the population marked fraction M/N, so one ratio inversion recovers N (our own). Relaxing closed-population and equal-catchability assumptions shifts the hard work to Chapman bias correction and Cormack–Jolly–Seber open-population models (our own).

**Wikipedia:** [Mark and recapture](https://en.wikipedia.org/wiki/Mark_and_recapture). It says: “Since the number of marked individuals within the second sample should be proportional to the number of marked individuals in the whole population, an estimate of the total population size can be obtained by dividing the number of marked individuals by the proportion of marked individuals in the second sample.”

**Sources:**

- G. A. F. Seber, The Estimation of Animal Abundance (1982)

### ROC area equals the probability a positive outranks a negative

**Remember:** Plotting sensitivity against false-positive rate across thresholds makes AUC equal P(X₁ &gt; X₀).

*True by definition.* Rank \#12875. MSC 62P10 (Applications of statistics to biology and medical sciences; meta analysis), 62G10. arXiv stat.AP, stat.ME. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** For a real-valued classifier score X with continuous distributions F₁ on positives and F₀ on negatives, the ROC curve plots true-positive rate 1 − F₁(t) against false-positive rate 1 − F₀(t) as threshold t varies, and AUC is the area under it.

**Problem.** The area under the ROC curve equals P(X₁ &gt; X₀) for an independent positive score X₁ and negative score X₀, and its empirical estimate is the normalized Mann–Whitney U statistic.

**How the definition helps.** Substituting u = 1 − F₀(t) turns the area integral ∫ (1 − F₁(t)) d(−F₀(t)) directly into ∫ P(X₁ &gt; t) f₀(t) dt = P(X₁ &gt; X₀) (our own). Because the curve depends only on score order, AUC is invariant under strictly increasing score transforms (our own).

**Wikipedia:** [Receiver operating characteristic](https://en.wikipedia.org/wiki/Receiver_operating_characteristic). It says: “The area under the curve (often referred to as simply the AUC) is equal to the probability that a classifier will rank a randomly chosen positive instance higher than a randomly chosen negative one”

**Sources:**

- J. A. Hanley and B. J. McNeil, The Meaning and Use of the Area under a Receiver Operating Characteristic (ROC) Curve, Radiology 143 (1982) 29–36

### The probability integral transform reduces any continuous law to Uniform(0,1)

**Remember:** Applying any continuous variable's own CDF yields Uniform(0,1), letting one uniform table simulate or test any law.

*True by definition.* Rank \#1526. MSC 62Q05 (Statistical tables), 62E10. arXiv math.ST, stat.CO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The probability integral transform maps a continuous random variable X with strictly increasing CDF F to U = F(X), and inversely generates X = F⁻¹(U) from a standard uniform variable U \~ Uniform(0, 1).

**Problem.** U = F(X) is always exactly Uniform(0, 1) regardless of F, which turns goodness-of-fit testing for any continuous model into testing uniformity and lets a single uniform random-number table generate samples from any distribution.

**How the definition helps.** Because P(F(X) ≤ u) = P(X ≤ F⁻¹(u)) = F(F⁻¹(u)) = u, the CDF itself is the universal conjugating map flattening every continuous density to constant 1 on \[0, 1\] (our own). Inverting F⁻¹ quickly when F has no closed form and handling discrete jumps carry the numerical work (our own).

**Wikipedia:** [Probability integral transform](https://en.wikipedia.org/wiki/Probability_integral_transform). It says: “the probability integral transform (also known as universality of the uniform) relates to the result that data values that are modeled as being random variables from any given continuous distribution can be converted to random variables having a standard uniform distribution.”

**Sources:**

- R. A. Fisher, Statistical Methods for Research Workers, 4th ed. (1932)

### Z-score standardization collapses every normal law onto one Φ table

**Remember:** Standardizing Z = (X − μ)/σ reduces all infinite normal distributions to one universal cumulative table Φ(z).

*True by definition.* Rank \#3110. MSC 62Q05 (Statistical tables), 62E15. arXiv stat.OT, stat.ME. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A standard normal table tabulates the cumulative distribution function Φ(z) = P(Z ≤ z) for the single centered, unit-variance normal distribution N(0, 1), accessed for any N(μ, σ²) via the z-score Z = (X − μ)/σ.

**Problem.** Because every nondegenerate normal distribution is an affine shift-and-scale of N(0, 1), one compact table evaluates probabilities, p-values, and critical quantiles for the entire two-parameter Gaussian family.

**How the definition helps.** Modding out location μ and scale σ maps every normal CDF onto the single canonical curve Φ(z) without losing exactness (our own). Computing Φ(z) and its inverse probit Φ⁻¹(p) to machine precision in far tails shifts numerical work to rational Chebyshev approximations (our own).

**Wikipedia:** [Standard normal table](https://en.wikipedia.org/wiki/Standard_normal_table). It says: “Since probability tables cannot be printed for every normal distribution, as there are an infinite variety of normal distributions, it is common practice to convert a normal to a standard normal (known as a z-score) and then use the standard normal table to find probabilities.”

**Sources:**

- M. Abramowitz and I. A. Stegun, Handbook of Mathematical Functions (1964)

### Conditionality and sufficiency together force the likelihood principle

**Remember:** Conditionality (ignoring unrealized draws) plus sufficiency forces equal likelihoods to carry equal evidence.

*True by definition.* Rank \#2600. MSC 62A01 (Foundations and philosophical topics in statistics), 62B05. arXiv math.ST, stat.TH. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The conditionality principle states that if an experiment is chosen at random independently of θ from two candidate experiments, the evidential meaning of the outcome depends only on the experiment actually performed. The sufficiency principle states that outcomes sharing the same value of a sufficient statistic carry identical evidence.

**Problem.** Birnbaum's theorem proves that the sufficiency principle and the conditionality principle together are logically equivalent to the likelihood principle: proportional likelihoods yield identical statistical evidence.

**How the definition helps.** Construct a 50–50 mixture of two experiments whose observed outcomes have proportional likelihoods; collapsing those two outcomes into one value defines a sufficient statistic of the mixture (our own). Conditionality equates each experiment's evidence with the mixture's, and sufficiency equates the two mixture outcomes (our own).

**Wikipedia:** [Birnbaum's theorem](https://en.wikipedia.org/wiki/Birnbaum%27s_theorem), [Conditionality principle](https://en.wikipedia.org/wiki/Conditionality_principle). It says: “The theorem formally demonstrates that the likelihood principle is logically equivalent to the combination of two more widely accepted statistical principles: the sufficiency principle and the conditionality principle.”

**Sources:**

- A. Birnbaum, On the Foundations of Statistical Inference, J. Amer. Statist. Assoc. 57 (1962) 269–306

### Parameter-free ancillary statistics let inference condition on actual precision

**Remember:** A statistic whose law ignores θ carries zero parameter info, so conditioning isolates realized precision.

*Makes the theorem clean to state or prove.* Rank \#9223. MSC 62A01 (Foundations and philosophical topics in statistics), 62B05. arXiv math.ST, stat.TH. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A statistic A(X) is ancillary for a parametric model {P\_θ} if its sampling distribution does not depend on θ. For example, in a location family, the sample range X\_(n) − X\_(1) is ancillary.

**Problem.** Conditioning inference on an ancillary statistic preserves Fisher information on average while focusing confidence intervals and variance statements on the relevant reference subset of samples actually observed.

**How the definition helps.** Because the marginal density of A has no θ, factoring p\_θ(x) = p(a)·p\_θ(x \| a) leaves the likelihood function and score unchanged after conditioning on A = a (our own). Choosing among multiple non-unique maximal ancillaries remains the main subtlety (our own).

**Wikipedia:** [Ancillary statistic](https://en.wikipedia.org/wiki/Ancillary_statistic). It says: “An ancillary statistic has the same distribution regardless of the value of the parameters and thus provides no information about them.”

**Sources:**

- R. A. Fisher, Two New Properties of Mathematical Likelihood, Proc. R. Soc. A 144 (1934) 285–307
- D. Basu, Recovery of Ancillary Information, Sankhyā A 26 (1964) 3–16

### Low-rank inner products plot samples and variables together on one biplot

**Remember:** Factoring Y ≈ G Hᵀ plots rows as points and columns as arrows whose inner products reconstruct every entry.

*True by definition.* Rank \#12052. MSC 62A09 (Graphical methods in statistics), 62H25. arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A biplot of an n × p data matrix Y uses a rank-2 approximation Y ≈ G Hᵀ (typically from its SVD U D Vᵀ) to plot each row i as a point g<sub>i</sub> ∈ ℝ² and each column j as a vector h<sub>j</sub> ∈ ℝ² in the same plane.

**Problem.** By the Eckart–Young theorem, the SVD biplot gives the optimal rank-2 Frobenius approximation to Y, with inner products g<sub>i</sub> · h<sub>j</sub> reconstructing entries Y<sub>ij</sub>, vector lengths encoding column variances, and cosines between column arrows encoding correlations.

**How the definition helps.** Splitting the singular values D = D<sup>α</sup> D<sup>1−α</sup> between row coordinates G = U D<sup>α</sup> and column coordinates H = V D<sup>1−α</sup> preserves every bilinear entry G Hᵀ identically while letting α = 0 preserve variable covariances H Hᵀ ≈ YᵀY and α = 1 preserve Mahalanobis distances among samples (our own).

**Wikipedia:** [Biplot](https://en.wikipedia.org/wiki/Biplot). It says: “A biplot overlays a score plot with a loading plot. A biplot allows information on both samples and variables of a data matrix to be displayed graphically. Samples are displayed as points while variables are displayed either as vectors, linear axes or nonlinear trajectories.”

**Sources:**

- K. R. Gabriel, The Biplot Graphic Display of Matrices with Application to Principal Component Analysis, Biometrika 58 (1971) 453–467

### Sufficiency makes the Rao–Blackwell estimator computable from the data

**Remember:** A statistic T is sufficient when the data law given T ignores θ, making Rao–Blackwell estimators computable.

*True by definition.* Rank \#41. MSC 62B05 (Sufficient statistics and fields), 62F10. arXiv math.ST. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A statistic T(X) is sufficient for θ when the conditional law of the data X given T(X) does not depend on θ.

**Problem.** For a square-integrable estimator δ(X) and a sufficient statistic T, E\[δ(X) ∣ T\] is an estimator with mean squared error no larger than δ’s.

**How the definition helps.** Sufficiency makes the conditional expectation E\[δ(X) ∣ T\] the same function of T under every θ, so it is a genuine estimator. Conditional Jensen’s inequality for squared error gives a conditional risk no larger than δ’s, and averaging over T gives the bound (our own).

**Wikipedia:** [Rao–Blackwell theorem](https://en.wikipedia.org/wiki/Rao%E2%80%93Blackwell_theorem), [Sufficient statistic](https://en.wikipedia.org/wiki/Sufficient_statistic). It says: “Generally, the conditional expected value of one function of these data given another function of these data does depend on θ, but the very definition of sufficiency given above entails that this one does not.”

**Sources:**

- [Blackwell, D. (1947). Conditional expectation and unbiased sequential estimation. Annals of Mathematical Statistics 18, 105–110.](https://doi.org/10.1214/aoms/1177730497)
- [Halmos, P. R.; Savage, L. J. (1949). Application of the Radon–Nikodym theorem to the theory of sufficient statistics. Annals of Mathematical Statistics 20, 225–241.](https://doi.org/10.1214/aoms/1177730032)
- [Fisher, R. A. (1922). On the mathematical foundations of theoretical statistics. Philosophical Transactions of the Royal Society A 222, 309–368.](https://doi.org/10.1098/rsta.1922.0009)

### Natural statistics add when exponential family observations are pooled

**Remember:** Writing densities as h(x) exp(η·T(x) − A(η)) makes sufficient statistics add across independent draws.

*True by definition.* Rank \#522. MSC 62B05 (Sufficient statistics and fields), 62E10. arXiv math.ST. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** An exponential family in natural form has density h(x) exp\[η·T(x) − A(η)\], so the parameter η meets the data only through the summary T(x). Here A(η) makes the density integrate to one.

**Problem.** For n independent observations from one member of the family, the sum T(x₁) + … + T(xₙ) is sufficient for η. Its number of components does not grow with n.

**How the definition helps.** Multiplying exponentials adds exponents, so the joint density is ∏h(xᵢ) times exp\[η·∑T(xᵢ) − nA(η)\] (our own). This is the product form of the factorization theorem, with the sum as the statistic (our own).

**Wikipedia:** [Exponential family](https://en.wikipedia.org/wiki/Exponential_family). It says: “the dimension of the sufficient statistic does not grow with the data size”

**Sources:** none listed.

### Log-ratio expectation makes KL divergence nonnegative and turns MLE into projection

**Remember:** Defining D<sub>KL</sub>(P‖Q) = E<sub>P</sub>\[log(p/q)\] gives nonnegativity by Jensen and makes MLE minimize empirical KL.

*True by definition.* Rank \#533. MSC 62B10 (Statistical aspects of information-theoretic topics), 62F12. arXiv math.ST, stat.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For probability laws P and Q with P absolutely continuous with respect to Q and densities p, q, the Kullback–Leibler divergence is D<sub>KL</sub>(P‖Q) = E<sub>P</sub>\[log(p(X)/q(X))\].

**Problem.** Gibbs' inequality holds: D<sub>KL</sub>(P‖Q) ≥ 0 with equality iff P = Q almost everywhere; consequently, maximizing expected log-likelihood over a parametric family uniquely recovers the true distribution when identifiable.

**How the definition helps.** Strict concavity of log gives −D<sub>KL</sub>(P‖Q) = E<sub>P</sub>\[log(q/p)\] ≤ log E<sub>P</sub>\[q/p\] = log 1 = 0, with equality iff q/p = 1 P-a.s. (our own). Expanding D<sub>KL</sub>(P\_θ₀‖P\_θ) = E\[log p\_θ₀\] − E\[log p\_θ\] shows maximizing expected log-likelihood minimizes KL divergence (our own).

**Wikipedia:** [Kullback–Leibler divergence](https://en.wikipedia.org/wiki/Kullback%E2%80%93Leibler_divergence). It says: “KL divergence is always a non-negative real number, with value 0 if and only if the two distributions in question are identical.”

**Sources:**

- S. Kullback and R. A. Leibler, On Information and Sufficiency, Ann. Math. Statist. 22 (1951) 79–86

### Expected log likelihood curvature makes Fisher information add

**Remember:** Defining Fisher information as expected curvature −E\_θ\[∂² log f\] makes independent samples add.

*True by definition.* Rank \#652. MSC 62B10 (Statistical aspects of information-theoretic topics), 62F10. arXiv math.ST. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a scalar parameter, Fisher information is the expected downward curvature of the log likelihood, I(θ) = −Eθ\[∂²θ log f(X; θ)\].

**Problem.** For independent observations, Fisher information values add. Assume positive densities on fixed supports, integrable derivatives, and normalization integrals that can be differentiated twice under the integral sign.

**How the definition helps.** Independence makes the joint log likelihood a sum of single log likelihoods, so its second derivative and its expectation are sums too (our own). The regularity conditions make this curvature formula agree with the score-variance formula, so the sum rule holds for both (our own).

**Wikipedia:** [Fisher information](https://en.wikipedia.org/wiki/Fisher_information). It says: “the Fisher information will necessarily be the sum of the single-sample Fisher information values, one for each single sample from its distribution.”

**Sources:**

- [Fisher (1922), On the Mathematical Foundations of Theoretical Statistics](https://doi.org/10.1098/rsta.1922.0009)

### A support that does not move gives the Cramér–Rao bound

**Remember:** Fixed support and integral differentiation give zero-mean score and turn Cauchy–Schwarz into Var(T) ≥ 1/I(θ).

*Rules out counterexamples.* Rank \#662. MSC 62B10 (Statistical aspects of information-theoretic topics), 62F10. arXiv stat.TH, math.ST. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A regular model has densities pθ, for θ in an open interval, on one positive support that does not move with θ. The densities are differentiable in θ, and ∫pθ = 1 can be differentiated under the integral sign. Its Fisher information Iθ, the mean square of the score ∂θ log pθ(X), must be positive and finite.

**Problem.** In a regular model, every unbiased estimator T of θ with finite variance has Varθ(T) ≥ 1/Iθ, provided Eθ\[T\] can be differentiated under the integral sign.

**How the definition helps.** Differentiating ∫pθ = 1 gives the score mean zero, and differentiating unbiasedness gives Eθ\[T·score\] = 1 (our own). Cauchy–Schwarz then gives 1 ≤ Varθ(T)Iθ (our own). For the uniform law on \[0, θ\] the support moves, so differentiation adds a boundary term and the bound can fail (our own).

**Wikipedia:** [Fisher information](https://en.wikipedia.org/wiki/Fisher_information), [Cramér–Rao bound](https://en.wikipedia.org/wiki/Cram%C3%A9r%E2%80%93Rao_bound). It says: “It is easy to find an example of a density that does not satisfy the regularity conditions: The density of a Uniform(0, θ) variable fails to satisfy conditions 1 and 3.”

**Sources:**

- [R. A. Fisher, Theory of Statistical Estimation, Mathematical Proceedings of the Cambridge Philosophical Society 22 (1925)](https://doi.org/10.1017/S0305004100009580)

### Factorized likelihood makes maximizers depend only on the sufficient statistic

**Remember:** Factoring densities as h(x)g(θ, T(x)) with h free of θ forces maximum likelihood to depend only on T.

*True by definition.* Rank \#828. MSC 62B05 (Sufficient statistics and fields), 62F10. arXiv math.ST. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a model with densities relative to one measure, T is sufficient when the density factors as f(x; θ) = h(x)·g(θ, T(x)), with h and g nonnegative and h free of θ. By the Fisher–Neyman theorem, this agrees with the conditional-law definition.

**Problem.** For data x with h(x) &gt; 0, the set of parameters that maximize the likelihood depends only on T(x). If there is just one maximizer, it is a function of T(x).

**How the definition helps.** For fixed x with h(x) &gt; 0, maximizing f(x; θ) over θ is the same as maximizing g(θ, T(x)) (our own). That set of maximizers depends on x only through T(x).

**Wikipedia:** [Sufficient statistic](https://en.wikipedia.org/wiki/Sufficient_statistic). It says: “From this factorization, it can easily be seen that the maximum likelihood estimate of θ will interact with X only through T(X).”

**Sources:**

- [P. R. Halmos and L. J. Savage, Application of the Radon–Nikodym theorem to the theory of sufficient statistics, Annals of Mathematical Statistics 20 (1949) 225–241](https://doi.org/10.1214/aoms/1177730032)

### Factoring the probability mass characterizes every sufficient statistic

**Remember:** A statistic T is sufficient iff p\_θ(x) = h(x)g(θ, T(x)), because θ-dependent factors cancel on {T = t}.

*Makes the theorem clean to state or prove.* Rank \#1052. MSC 62B05 (Sufficient statistics and fields). arXiv math.ST. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For countable data X, a statistic T is sufficient if the conditional probability Pθ(X = x ∣ T = t) does not depend on θ. This is required for each t and each θ with Pθ(T = t) &gt; 0.

**Problem.** In a countable sample space, T is sufficient exactly when the joint mass function factors as h(x)g(θ, T(x)), with nonnegative factors and h free of θ.

**How the definition helps.** If the mass function factors, g(θ, t) is constant on {T = t}, so it cancels when we divide by Pθ(T = t) (our own). Conversely, the mass function equals the conditional probability, which is free of θ, times Pθ(T = T(x)), and that product is a factorization (our own).

**Wikipedia:** [Sufficient statistic](https://en.wikipedia.org/wiki/Sufficient_statistic). It says: “the density ƒ can be factored into a product such that one factor, h, does not depend on θ and the other factor, which does depend on θ, depends on x only through T(x).”

**Sources:**

- [Halmos and Savage (1949), Application of the Radon-Nikodym Theorem to the Theory of Sufficient Statistics](https://doi.org/10.1214/aoms/1177730032)

### Completeness makes the best unbiased estimator unique

**Remember:** Completeness forces E\_θ\[g(T)\] = 0 for all θ to imply g(T) = 0 a.s., making the UMVUE unique.

*Makes the theorem clean to state or prove.* Rank \#1269. MSC 62B05 (Sufficient statistics and fields), 62F10. arXiv math.ST. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A statistic T is complete if no non-zero function of T is unbiased for zero. That is, whenever Eθ\[g(T)\] = 0 for every θ, g(T) = 0 almost surely under every θ. So two unbiased estimators of the same quantity that are both functions of T agree almost surely (our own).

**Problem.** Let T be complete and sufficient, and let h(T) be an unbiased estimator with finite variance under every parameter value. Then h(T) uniquely minimizes variance uniformly among unbiased estimators, up to almost sure equality under every parameter value.

**How the definition helps.** Rao–Blackwell conditioning turns any unbiased competitor into an unbiased function of T with no larger variance (our own). Completeness makes that function equal to h(T) almost surely (our own). If the competitor also has the least variance, its conditional variance given T is zero, so it equals h(T) almost surely (our own).

**Wikipedia:** [Completeness (statistics)](https://en.wikipedia.org/wiki/Completeness_%28statistics%29), [Lehmann–Scheffé theorem](https://en.wikipedia.org/wiki/Lehmann%E2%80%93Scheff%C3%A9_theorem). It says: “Most parametric models have a sufficient statistic which is not complete. This is important because the Lehmann–Scheffé theorem cannot be applied to such models.”

**Sources:** none listed.

### Identifiability is the condition that lets maximum likelihood be consistent

**Remember:** A model is identifiable when distinct parameters give distinct laws, the condition needed for consistency.

*Rules out counterexamples.* Rank \#2069. MSC 62B15 (Theory of statistical experiments), 62F12. arXiv stat.TH, math.ST. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A statistical model is identifiable when different parameter values give different laws of the data, so the map from θ to its law is one-to-one.

**Problem.** Suppose an identifiable model has a compact metric parameter space, and the expected log likelihood under the true law is finite and continuous. If the average log likelihood converges to it uniformly in probability, every maximum likelihood estimator converges in probability to the true parameter.

**How the definition helps.** The expected log likelihood falls below its value at the truth by the Kullback–Leibler divergence, which identifiability makes positive at every other parameter (our own). Compactness and continuity give a positive gap outside each neighbourhood of the truth, and uniform convergence keeps that gap with probability tending to one (our own). If a normal mean is a + b, all pairs with the same sum give one law, so no estimator recovers the pair (our own).

**Wikipedia:** [Identifiability](https://en.wikipedia.org/wiki/Identifiability), [Maximum likelihood estimation](https://en.wikipedia.org/wiki/Maximum_likelihood_estimation). It says: “The identification condition is absolutely necessary for the ML estimator to be consistent. When this condition holds, the limiting likelihood function ℓ(θ\|·) has unique global maximum at θ₀.”

**Sources:**

- [A. Wald, Note on the Consistency of the Maximum Likelihood Estimate, Annals of Mathematical Statistics 20 (1949)](https://doi.org/10.1214/aoms/1177729952)

### Averaging posterior loss makes Bayes decisions pointwise

**Remember:** Averaging loss over prior and data lets Fubini reduce Bayes optimality to pointwise posterior minimization.

*True by definition.* Rank \#1673. MSC 62C10 (Bayesian problems; characterization of Bayes procedures), 62F10. arXiv math.ST. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Bayes risk of a decision rule δ is the average of the loss L(θ, δ(X)) over the prior on θ and the data X. The posterior expected loss of an action a at an observation x is E\[L(θ, a) ∣ X = x\].

**Problem.** Suppose observations and actions take finitely many values and all expected losses are finite. Choosing an action of least posterior expected loss at every observation of positive probability minimizes Bayes risk.

**How the definition helps.** Conditioning on X = x writes the Bayes risk as a sum over x of P(X = x) times the posterior expected loss of δ(x) (our own). Each term depends only on the action chosen at its own x, and its weight P(X = x) is nonnegative (our own). So minimizing every term separately minimizes the sum (our own).

**Wikipedia:** [Bayes estimator](https://en.wikipedia.org/wiki/Bayes_estimator). It says: “the estimator which minimizes the posterior expected loss E(L(θ, θ̂) \| x) for each x also minimizes the Bayes risk and therefore is a Bayes estimator.”

**Sources:** none listed.

### Absolute error loss makes the posterior median the unique Bayes estimator

**Remember:** Minimizing posterior E\[\|θ − a\| \| x\] differentiates to P(θ ≤ a \| x) = ½, so L₁ loss picks the posterior median.

*True by definition.* Rank \#5654. MSC 62C10 (Bayesian problems; characterization of Bayes procedures), 62F15. arXiv math.ST, stat.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Bayes estimator under absolute error loss L(θ, a) = \|θ − a\| chooses a(x) minimizing the posterior expected absolute deviation ∫ \|θ − a\| dπ(θ \| x).

**Problem.** Every median of the posterior distribution π(θ \| x) is a Bayes estimator under L₁ loss, contrasting cleanly with the posterior mean under squared error loss and the posterior mode under 0–1 loss.

**How the definition helps.** Splitting the integral at a and differentiating with respect to a gives P(θ &lt; a \| x) − P(θ &gt; a \| x) = 0, which holds precisely at any posterior median (our own). Replacing \|θ − a\| with asymmetric check loss generalizes this immediately to any posterior τ-quantile (our own).

**Wikipedia:** [Bayes estimator](https://en.wikipedia.org/wiki/Bayes_estimator). It says: “In estimation theory and decision theory, a Bayes estimator or a Bayes action is an estimator or decision rule that minimizes the posterior expected value of a loss function (i.e., the posterior expected loss).”

**Sources:**

- J. O. Berger, Statistical Decision Theory and Bayesian Analysis, 2nd ed. (1985)

### Admissibility singles out Pareto-optimal rules no competitor uniformly dominates

**Remember:** A rule is admissible iff no competitor has ≤ risk everywhere and &lt; risk somewhere, screening dominated rules.

*True by definition.* Rank \#7475. MSC 62C15 (Admissibility in statistical decision theory), 62C05. arXiv math.ST, stat.TH. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A decision rule δ is admissible if there exists no competitor δ' with R(θ, δ') ≤ R(θ, δ) for all θ ∈ Θ and strict inequality for at least one θ.

**Problem.** Admissibility provides the minimal rational filter in statistical decision theory: every rule with strictly positive prior Bayes uniqueness is admissible, while inadmissible rules can be uniformly improved without knowing θ.

**How the definition helps.** Ordering procedures by pointwise dominance across Θ defines a partial order whose minimal elements are the admissible rules, mirroring Pareto optimality in multi-objective optimization (our own). Proving admissibility of non-Bayes rules (like the sample mean in d ≤ 2) still requires deep limit-of-Bayes arguments such as Blyth's method (our own).

**Wikipedia:** [Admissible decision rule](https://en.wikipedia.org/wiki/Admissible_decision_rule). It says: “In statistical decision theory, an admissible decision rule is a rule for making a decision such that there is no other rule that is always "better" than it (or at least sometimes better and never worse), in the precise sense of "better" defined below. This concept is analogous to Pareto efficiency.”

**Sources:**

- A. Wald, Contributions to the Theory of Statistical Estimation and Testing Hypotheses, Ann. Math. Statist. 10 (1939) 299–326

### Ruling out dominated rules makes every unique Bayes rule admissible

**Remember:** Calling a rule admissible when no competitor dominates its risk makes every unique Bayes rule admissible.

*True by definition.* Rank \#8485. MSC 62C15 (Admissibility in statistical decision theory), 62C10. arXiv math.ST, stat.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A decision rule δ dominates δ' if its risk satisfies R(θ, δ) ≤ R(θ, δ') for all θ with strict inequality for at least one θ; a rule is admissible if no rule dominates it.

**Problem.** If δ\* is the unique Bayes rule (up to equivalence) for a prior π, or a Bayes rule for a strictly positive prior on a continuous risk space, then δ\* is admissible.

**How the definition helps.** If another rule δ dominated δ\*, integrating R(θ, δ) ≤ R(θ, δ\*) against π would give Bayes risk r(π, δ) ≤ r(π, δ\*), contradicting uniqueness (or strict inequality on an open set) (our own). The hard work moves to checking admissibility of boundary or improper-prior rules (our own).

**Wikipedia:** [Admissible decision rule](https://en.wikipedia.org/wiki/Admissible_decision_rule). It says: “In statistical decision theory, an admissible decision rule is a rule for making a decision such that there is no other rule that is always "better" than it (or at least sometimes better and never worse)”

**Sources:**

- A. Wald, Statistical Decision Functions (1950)
- E. L. Lehmann and G. Casella, Theory of Point Estimation, 2nd ed. (1998)

### Expected utility axioms turn rational choice under risk into linear expectation

**Remember:** Ordering, continuity, and independence represent rational lottery preferences as E\[u(X)\] uniquely up to scale.

*True by definition.* Rank \#10631. MSC 62C05 (General considerations in statistical decision theory), 91B06. arXiv math.ST, econ.TH. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In the von Neumann–Morgenstern framework, a preference relation over probability lotteries is rational if it is complete, transitive, continuous in mixtures, and satisfies the independence axiom (mixing two lotteries with a third preserves preference).

**Problem.** The von Neumann–Morgenstern expected utility theorem proves that a preference over lotteries obeys these four axioms if and only if it is represented by expected utility U(p) = ∑ u(x<sub>k</sub>) p<sub>k</sub> for a cardinal utility u unique up to positive affine transformations.

**How the definition helps.** Independence makes indifference classes parallel hyperplanes in the simplex of lotteries, and continuity fixes each outcome's utility as the unique probability weight matching it to a gamble between the best and worst outcomes (our own). Concavity of u then directly encodes risk aversion via Jensen's inequality (our own).

**Wikipedia:** [Expected utility hypothesis](https://en.wikipedia.org/wiki/Expected_utility_hypothesis). It says: “The expected utility hypothesis states an agent chooses between risky prospects by comparing expected utility values (i.e., the weighted sum of adding the respective utility values of payoffs multiplied by their probabilities).”

**Sources:**

- J. von Neumann and O. Morgenstern, Theory of Games and Economic Behavior (1944)

### Wald's maximin criterion ranks non-probabilistic decisions purely by worst outcomes

**Remember:** Scoring each action purely by its worst payoff inf<sub>s</sub> u(a, s) ranks decisions without needing any prior.

*True by definition.* Rank \#12065. MSC 62C20 (Minimax procedures in statistical decision theory), 91B06. arXiv math.ST, econ.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Wald's maximin model evaluates each decision a under severe, non-probabilistic uncertainty over states s ∈ S by its worst-case outcome v(a) = inf<sub>s ∈ S</sub> u(a, s) and chooses an action maximizing v(a).

**Problem.** Without requiring a prior distribution over states, maximin guarantees the highest attainable security level across every state and underpins modern robust optimization.

**How the definition helps.** Collapsing each act's state-by-state payoff profile to its infimum produces a total preorder directly without probability weights, and by minimax duality equals the infimum expected payoff over all probability measures on S (our own).

**Wikipedia:** [Wald's maximin model](https://en.wikipedia.org/wiki/Wald%27s_maximin_model). It says: “In decision theory and game theory, Wald's maximin model is a non-probabilistic decision-making model according to which decisions are ranked on the basis of their worst-case outcomes – the optimal decision is one with the least bad outcome.”

**Sources:**

- A. Wald, Statistical Decision Functions (1950)

### Potential outcomes define causal effects as within-unit counterfactual contrasts

**Remember:** Lifting each unit to counterfactuals (Y(0), Y(1)) turns causal identification into a missing-data problem.

*Makes the theorem clean to state or prove.* Rank \#2091. MSC 62D20 (Causal inference from observational studies). arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** In the Neyman–Rubin potential outcomes model, each unit i possesses two potential outcomes Y<sub>i</sub>(1) under treatment and Y<sub>i</sub>(0) under control, with only Y<sub>i</sub> = Z<sub>i</sub> Y<sub>i</sub>(1) + (1 − Z<sub>i</sub>) Y<sub>i</sub>(0) observed under assignment Z<sub>i</sub> ∈ {0, 1} and no interference (SUTVA).

**Problem.** Because individual effects Y<sub>i</sub>(1) − Y<sub>i</sub>(0) are never simultaneously observed, random assignment (or conditional ignorability (Y(0), Y(1)) ⊥ Z \| X) identifies the average treatment effect E\[Y(1) − Y(0)\] directly from observed group means.

**How the definition helps.** Writing observed outcome as Y = Z Y(1) + (1 − Z) Y(0) makes the missing counterfactual explicit; independence of Z from (Y(0), Y(1)) equates E\[Y \| Z = 1\] = E\[Y(1) \| Z = 1\] = E\[Y(1)\], turning causal identification into a one-line conditioning step (our own).

**Wikipedia:** [Rubin causal model](https://en.wikipedia.org/wiki/Rubin_causal_model). It says: “The Rubin causal model (RCM), also known as the Neyman–Rubin causal model, is an approach to the statistical analysis of cause and effect based on the framework of potential outcomes, named after Donald Rubin.”

**Sources:**

- J. Neyman, On the Application of Probability Theory to Agricultural Experiments, Statist. Sci. 5 (1990 \[1923\]) 465–472
- D. B. Rubin, Estimating Causal Effects of Treatments in Randomized and Nonrandomized Studies, J. Educ. Psychol. 66 (1974) 688–701

### Density-ratio weighting turns proposal samples into unbiased target expectations

**Remember:** Weighting by p(x)/q(x) rewrites E<sub>p</sub>\[f(X)\] as E<sub>q</sub>\[f(X)p/q\], letting any covering proposal estimate target means.

*True by definition.* Rank \#3989. MSC 62D05 (Sampling theory, sample surveys), 65C05. arXiv stat.CO, math.ST. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given a target density p and a proposal density q with q(x) &gt; 0 whenever f(x)p(x) ≠ 0, importance sampling draws X₁, …, X<sub>n</sub> \~ q and estimates E<sub>p</sub>\[f(X)\] by the weighted average (1/n) ∑ f(X<sub>i</sub>) p(X<sub>i</sub>)/q(X<sub>i</sub>).

**Problem.** The importance sampling estimator is unbiased for E<sub>p</sub>\[f(X)\], and by Cauchy–Schwarz its variance is minimized uniquely by choosing proposal q\*(x) ∝ \|f(x)\|p(x) (reaching zero variance when f ≥ 0).

**How the definition helps.** Multiplying and dividing the integrand by q(x) shifts the integrating measure from p to q in one line: ∫ f(x)p(x) dx = ∫ f(x)(p(x)/q(x)) q(x) dx (our own). Keeping importance weights bounded requires proposal tails at least as heavy as the target tails, otherwise estimator variance explodes (our own).

**Wikipedia:** [Importance sampling](https://en.wikipedia.org/wiki/Importance_sampling). It says: “Importance sampling is a Monte Carlo method for evaluating properties of a particular distribution, while only having samples generated from a different distribution than the distribution of interest.”

**Sources:**

- H. Kahn and A. W. Marshall, Methods of Reducing Sample Size in Monte Carlo Computations, J. Oper. Res. Soc. Amer. 1 (1953) 263–278
- A. B. Owen, Monte Carlo Theory, Methods and Examples (2013)

### Parallel trends let difference-in-differences cancel time-invariant confounding

**Remember:** Equal untreated trends make double differencing across groups and time cancel additive hidden confounding.

*True by definition.* Rank \#6508. MSC 62D20 (Causal inference from observational studies), 62P20. arXiv econ.EM, stat.ME. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Difference-in-differences (DiD) estimates the average treatment effect on the treated by contrasting the before-after change in the treated group against the before-after change in an untreated control group: (Ȳ<sub>1,post</sub> − Ȳ<sub>1,pre</sub>) − (Ȳ<sub>0,post</sub> − Ȳ<sub>0,pre</sub>).

**Problem.** Under the parallel-trends assumption E\[Y<sub>post</sub>(0) − Y<sub>pre</sub>(0) \| D = 1\] = E\[Y<sub>post</sub>(0) − Y<sub>pre</sub>(0) \| D = 0\], DiD identifies the average treatment effect on the treated even with arbitrary time-invariant unobserved confounding.

**How the definition helps.** Differencing over time eliminates each group's fixed baseline difference, and differencing across groups eliminates the shared time shock, leaving solely E\[Y<sub>post</sub>(1) − Y<sub>post</sub>(0) \| D = 1\] (our own). Any group-specific time-varying shock violates parallel trends and biases the contrast (our own).

**Wikipedia:** [Difference in differences](https://en.wikipedia.org/wiki/Difference_in_differences). It says: “It calculates the effect of a treatment (i.e., an explanatory variable or an independent variable) on an outcome (i.e., a response variable or dependent variable) by comparing the average change over time in the outcome variable for the treatment group to the average change over time for the control group.”

**Sources:**

- D. Card and A. B. Krueger, Minimum Wages and Employment, Amer. Econ. Rev. 84 (1994) 772–793
- J. D. Angrist and J.-S. Pischke, Mostly Harmless Econometrics (2009)

### Sharp treatment cutoffs identify local causal effects by continuity at the threshold

**Remember:** Assigning treatment at cutoff X ≥ c makes the jump in E\[Y \| X\] at c equal the local causal treatment effect.

*True by definition.* Rank \#9250. MSC 62D20 (Causal inference from observational studies), 62G08. arXiv econ.EM, stat.ME. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a sharp regression discontinuity design (RDD), treatment is assigned by a deterministic threshold rule Z = 1(X ≥ c) on a running variable X, and the local effect is estimated by the discontinuity lim<sub>x↓c</sub> E\[Y \| X = x\] − lim<sub>x↑c</sub> E\[Y \| X = x\].

**Problem.** If the conditional expected potential outcomes E\[Y(0) \| X = x\] and E\[Y(1) \| X = x\] are continuous at x = c, the observed jump at the cutoff nonparametrically identifies the local average treatment effect E\[Y(1) − Y(0) \| X = c\].

**How the definition helps.** Continuity makes units just above and just below c identical in expectation under control, so subtracting left and right limits cancels all smooth observed and unobserved confounding at c (our own). Estimation then reduces to local linear regression on either side of the boundary (our own).

**Wikipedia:** [Regression discontinuity design](https://en.wikipedia.org/wiki/Regression_discontinuity_design). It says: “Regression discontinuity designs (RDD) are a quasi-experimental pretest–posttest design that attempts to determine the causal effects of interventions by assigning a cutoff or threshold above or below which an intervention is assigned.”

**Sources:**

- D. L. Thistlethwaite and D. T. Campbell, Regression-Discontinuity Analysis, J. Educ. Psychol. 51 (1960) 309–317
- J. Hahn, P. Todd, and W. Van der Klaauw, Identification and Estimation of Treatment Effects with a Regression-Discontinuity Design, Econometrica 69 (2001) 201–209

### Multiple imputation captures missing-data uncertainty via between-imputation variance

**Remember:** Combining m posterior imputations adds (1 + 1/m)B to within-variance W to restore valid confidence intervals.

*Makes the theorem clean to state or prove.* Rank \#10655. MSC 62D10 (Missing data). arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Multiple imputation replaces missing entries with m independent draws from their posterior predictive distribution, computes complete-data estimates Q̂<sub>k</sub> and variances U<sub>k</sub> on each filled dataset, and combines them via Q̄ = (1/m) ∑ Q̂<sub>k</sub> and total variance T = W̄ + (1 + 1/m) B.

**Problem.** Under missing at random with proper imputations, Rubin's rules yield consistent point estimates and valid confidence intervals, fixing the downward variance bias of single imputation.

**How the definition helps.** Applying the law of total variance to the posterior of Q given observed data splits total variance into mean complete-data variance W̄ plus between-imputation variance B, with the extra B/m correcting for finite m (our own). Single imputation sets B = 0 and treats guessed values as true observations, producing overly narrow intervals (our own).

**Wikipedia:** [Imputation (statistics)](https://en.wikipedia.org/wiki/Imputation_%28statistics%29). It says: “Imputation preserves all cases by replacing missing data with an estimated value based on other available information. Once all missing values have been imputed, the data set can then be analysed using standard techniques for complete data.”

**Sources:**

- D. B. Rubin, Multiple Imputation for Nonresponse in Surveys (1987)

### Design effect scales cluster variance by cluster size and intraclass correlation

**Remember:** Comparing complex-design variance to SRS defines Deff = 1 + (m − 1)ρ, giving exact effective sample size n/Deff.

*Makes the theorem clean to state or prove.* Rank \#11219. MSC 62D05 (Sampling theory, sample surveys). arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The design effect Deff of a survey sampling plan is the ratio Var<sub>design</sub>(θ̂) / Var<sub>SRS</sub>(θ̂) of an estimator's variance under the actual design to its variance under simple random sampling of the same total sample size n.

**Problem.** For one-stage equal-size cluster sampling with cluster size m and intraclass correlation ρ, the design effect equals Deff = 1 + (m − 1)ρ, converting effective sample size immediately to n<sub>eff</sub> = n / Deff.

**How the definition helps.** Splitting variance into within-cluster pairwise covariances adds m(m − 1)ρσ² per cluster on top of the mσ² diagonal terms, dividing out cleanly to 1 + (m − 1)ρ (our own). Thus even tiny positive intraclass correlation ρ inflates variance sharply when clusters are large (our own).

**Wikipedia:** [Design effect](https://en.wikipedia.org/wiki/Design_effect), [Cluster sampling](https://en.wikipedia.org/wiki/Cluster_sampling). It says: “The design effect is a positive real number, represented by the symbol Deff. If Deff=1, then the sample was selected in a way that is just as good as if people were picked randomly. When Deff&gt;1, then inference from the data collected is not as accurate as it could have been if people were picked randomly.”

**Sources:**

- L. Kish, Survey Sampling (1965)

### Independent missingness preserves respondent distributions

**Remember:** Missing completely at random makes observation independent of data, so complete cases keep the true law.

*Rules out counterexamples.* Rank \#11665. MSC 62D10 (Missing data). arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Data are missing completely at random when whether values are missing is independent of all the data, including the values that would have been recorded.

**Problem.** Suppose data are missing completely at random and a case is complete, with no missing value, with positive probability. Then the complete cases have the same distribution as all cases.

**How the definition helps.** The event of complete observation is independent of the data, so conditioning on it changes no data probability (our own). If high earners skip an income question more often, missingness depends on income and respondents underrepresent high earners (our own).

**Wikipedia:** [Missing data](https://en.wikipedia.org/wiki/Missing_data). It says: “the participants with completely observed data are in effect a random sample of all the participants assigned a particular intervention.”

**Sources:**

- [D. B. Rubin, Inference and missing data](https://doi.org/10.1093/biomet/63.3.581)

### Inverse inclusion weights recover totals

**Remember:** Dividing each sampled value by its inclusion probability gives an unbiased population total under any design.

*True by definition.* Rank \#12286. MSC 62D05 (Sampling theory, sample surveys). arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Horvitz–Thompson estimator of a population total divides each sampled member’s value by its inclusion probability and adds the results. The inclusion probability of a member is its chance of entering the sample.

**Problem.** In a finite population where every inclusion probability is known and positive, the Horvitz–Thompson estimator is unbiased for the total. This holds even when members are not selected independently.

**How the definition helps.** Member i, with value yᵢ and inclusion probability πᵢ, contributes yᵢ/πᵢ with probability πᵢ and zero otherwise, so its expected contribution is yᵢ (our own). Summing over members gives the total, and only each member’s own inclusion probability enters, not the joint selection (our own).

**Wikipedia:** [Horvitz–Thompson estimator](https://en.wikipedia.org/wiki/Horvitz%E2%80%93Thompson_estimator). It says: “Taking the expectation of the estimator we can prove it is unbiased as follows:”

**Sources:**

- [D. G. Horvitz and D. J. Thompson, A Generalization of Sampling Without Replacement from a Finite Universe](https://www.tandfonline.com/doi/full/10.1080/01621459.1952.10483446)

### Missing at random lets likelihood inference ignore the missingness mechanism

**Remember:** Letting missingness depend only on observed data makes the missingness factor drop out of the observed likelihood.

*Rules out counterexamples.* Rank \#12657. MSC 62D10 (Missing data), 62F10. arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Data are missing at random (MAR) if the probability of the observed missingness pattern R given full data (Y<sub>obs</sub>, Y<sub>mis</sub>) depends only on the observed part Y<sub>obs</sub> and not on the unobserved values Y<sub>mis</sub>.

**Problem.** Under MAR with distinct parameters for the data model and missingness mechanism, integrating out Y<sub>mis</sub> factors the joint likelihood into a data term and a missingness term, making likelihood and Bayesian inference valid without modeling R (Rubin's ignorability).

**How the definition helps.** Because P(R \| Y<sub>obs</sub>, Y<sub>mis</sub>; ψ) = P(R \| Y<sub>obs</sub>; ψ) does not contain Y<sub>mis</sub>, it pulls outside the integral ∫ p(Y<sub>obs</sub>, Y<sub>mis</sub>; θ) dY<sub>mis</sub> (our own). Without MAR, the missingness probability stays inside the integral and couples ψ with θ (our own).

**Wikipedia:** [Missing data](https://en.wikipedia.org/wiki/Missing_data). It says: “Missing at random (MAR) occurs when the missingness is not random, but where missingness can be fully accounted for by variables where there is complete information.”

**Sources:**

- D. B. Rubin, Inference and Missing Data, Biometrika 63 (1976) 581–592

### Slutsky's theorem lets consistent plug-in scales preserve convergence in distribution

**Remember:** Combining X<sub>n</sub> ⇒ X with Y<sub>n</sub> → c in probability gives joint (X<sub>n</sub>, Y<sub>n</sub>) ⇒ (X, c), validating plug-in scales.

*True by definition.* Rank \#2111. MSC 62E20 (Asymptotic distribution theory in statistics), 60F05. arXiv math.ST, math.PR. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** Slutsky's theorem states that if X<sub>n</sub> converges in distribution to X and Y<sub>n</sub> converges in probability to a constant c, then X<sub>n</sub> + Y<sub>n</sub> ⇒ X + c, X<sub>n</sub> Y<sub>n</sub> ⇒ cX, and X<sub>n</sub> / Y<sub>n</sub> ⇒ X/c (for c ≠ 0).

**Problem.** Replacing an unknown standard deviation σ by any consistent estimator σ̂<sub>n</sub> leaves the asymptotic normal distribution of √n(X̄<sub>n</sub> − μ)/σ̂<sub>n</sub> completely unchanged, making Wald intervals and studentized tests valid.

**How the definition helps.** Convergence in probability to a deterministic constant c forces joint weak convergence (X<sub>n</sub>, Y<sub>n</sub>) ⇒ (X, c) without needing independence between X<sub>n</sub> and Y<sub>n</sub>, and the continuous mapping theorem immediately pushes sums, products, and ratios through (our own). If Y<sub>n</sub> converged only to a nonconstant random variable Y, joint convergence could fail without knowing their dependence (our own).

**Wikipedia:** [Slutsky's theorem](https://en.wikipedia.org/wiki/Slutsky%27s_theorem). It says: “In probability theory, Slutsky's theorem extends some properties of algebraic operations on convergent sequences of real numbers to sequences of random variables.”

**Sources:**

- A. W. van der Vaart, Asymptotic Statistics (1998)

### Differentiability at the limit propagates asymptotic normality via the delta method

**Remember:** Differentiability of g at θ turns √n(T<sub>n</sub> − θ) → N(0, σ²) into √n(g(T<sub>n</sub>) − g(θ)) → N(0, g'(θ)²σ²).

*Makes the theorem clean to state or prove.* Rank \#2624. MSC 62E20 (Asymptotic distribution theory in statistics), 62F12. arXiv math.ST, stat.TH. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A map g is differentiable at θ if g(θ + h) − g(θ) = g'(θ)h + o(h); the delta method applies this local linearization to a sequence of estimators satisfying √n(T<sub>n</sub> − θ) → N(0, σ²) in distribution.

**Problem.** If √n(T<sub>n</sub> − θ) converges in distribution to N(0, σ²) and g is differentiable at θ, then √n(g(T<sub>n</sub>) − g(θ)) converges in distribution to N(0, g'(θ)²σ²), and analogously ∇g(θ)ᵀΣ∇g(θ) in higher dimensions.

**How the definition helps.** By definition of the derivative, √n(g(T<sub>n</sub>) − g(θ)) = g'(θ)√n(T<sub>n</sub> − θ) + o<sub>P</sub>(1) (our own). Slutsky's theorem drops the remainder, turning nonlinear asymptotic variance calculations into one derivative (our own).

**Wikipedia:** [Delta method](https://en.wikipedia.org/wiki/Delta_method). It says: “In statistics, the delta method is a method of deriving the asymptotic distribution of a random variable. It is applicable when the random variable being considered can be defined as a differentiable function of a random variable which is asymptotically Gaussian.”

**Sources:**

- A. W. van der Vaart, Asymptotic Statistics (1998)

### The sum-of-squares definition makes independent chi-squared variables add

**Remember:** Defining χ²(k) as the sum of k squared standard normals makes independent chi-squared variables add.

*True by definition.* Rank \#3280. MSC 62E15 (Exact distribution theory in statistics), 60E05. arXiv math.ST, math.PR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For each positive integer k, the chi-squared law with k degrees of freedom is the law of ∑ⱼ Zⱼ² for k independent standard normal variables.

**Problem.** Let X and Y be independent chi-squared variables with positive integer degrees of freedom j and k. Then X + Y is chi-squared with j + k degrees of freedom.

**How the definition helps.** The definition lets us build X and Y from two disjoint blocks of j and k independent standard normals (our own). Independence makes this pair have the law of (X, Y) (our own). Then X + Y is a sum of j + k squared independent standard normals, which is chi-squared with j + k degrees of freedom.

**Wikipedia:** [Chi-squared distribution](https://en.wikipedia.org/wiki/Chi-squared_distribution). It says: “It follows from the definition of the chi-squared distribution that the sum of independent chi-squared variables is also chi-squared distributed.”

**Sources:** none listed.

### The ratio definition gives the one-sample t law

**Remember:** Defining t(k) as Z/√(V/k) for independent normal Z and χ²(k) variable V gives the one-sample t law.

*True by definition.* Rank \#4016. MSC 62E15 (Exact distribution theory in statistics), 62F03. arXiv math.ST. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Student’s t with k degrees of freedom is the law of Z/√(V/k), with Z standard normal. Here V is independent of Z and chi-squared with k degrees of freedom, a sum of k squared standard normals.

**Problem.** Take n ≥ 2 independent observations from a normal law with mean μ and variance σ² &gt; 0. With sample mean X̄ and sample standard deviation S of divisor n − 1, √n(X̄ − μ)/S has Student’s t law with n − 1 degrees of freedom.

**How the definition helps.** Write √n(X̄ − μ)/S as Z/√(V/(n − 1)), with Z = √n(X̄ − μ)/σ and V = (n − 1)S²/σ² (our own). The normal-sample theorem makes Z standard normal, V chi-squared with n − 1 degrees of freedom, and the two independent.

**Wikipedia:** [Student's t-distribution](https://en.wikipedia.org/wiki/Student%27s_t-distribution). It says: “it is possible to show that these two random variables (the normally distributed one Z and the chi-squared-distributed one V) are independent.”

**Sources:** none listed.

### Log moment-generating functions make independent sums add cumulants term-by-term

**Remember:** Taking K(t) = log E\[e<sup>tX</sup>\] makes independent sums add cumulants, with κ<sub>n</sub> = 0 for n ≥ 3 iff X is normal.

*True by definition.* Rank \#4044. MSC 62E10 (Characterization and structure theory of statistical distributions), 60E10. arXiv math.ST, math.PR. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The cumulant-generating function of X is K<sub>X</sub>(t) = log E\[e<sup>tX</sup>\], and its Taylor coefficients κ<sub>n</sub> = K<sub>X</sub><sup>(n)</sup>(0) are the cumulants of X (with κ₁ = mean, κ₂ = variance, κ₃ = third central moment).

**Problem.** For independent random variables X and Y, every order-n cumulant adds linearly: κ<sub>n</sub>(X + Y) = κ<sub>n</sub>(X) + κ<sub>n</sub>(Y), and Marcinkiewicz's theorem shows that normals are the only distributions with finitely many nonzero cumulants beyond degree two.

**How the definition helps.** Because independence multiplies moment-generating functions M<sub>X+Y</sub>(t) = M<sub>X</sub>(t)M<sub>Y</sub>(t), taking logarithms turns products into sums K<sub>X+Y</sub>(t) = K<sub>X</sub>(t) + K<sub>Y</sub>(t), so every derivative at zero adds directly (our own). Under √n-scaling, cumulants of order r ≥ 3 shrink as n<sup>1 − r/2</sup>, making CLT and Edgeworth expansions algebraic (our own).

**Wikipedia:** [Cumulant](https://en.wikipedia.org/wiki/Cumulant). It says: “In particular, when two or more random variables are statistically independent, the nth-order cumulant of their sum is equal to the sum of their nth-order cumulants. Also, the third and higher-order cumulants of a normal distribution are zero, and it is the only distribution with this property.”

**Sources:**

- R. A. Fisher, Moments and Product Moments of Sampling Distributions, Proc. London Math. Soc. 30 (1929) 199–238
- P. McCullagh, Tensor Methods in Statistics (1987)

### Chi-squared ratios give reciprocal F laws and squared t laws

**Remember:** Defining F as (X/d₁)/(Y/d₂) of independent chi-squares makes 1/F swap degrees of freedom and T² \~ F(1, n).

*True by definition.* Rank \#7509. MSC 62E15 (Exact distribution theory in statistics), 60E05. arXiv math.ST. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The F law with degrees of freedom (d₁, d₂) is the law of the ratio (X/d₁)/(Y/d₂) of independent chi-squared variables with those degrees of freedom. Student’s t law with n degrees of freedom is the law of Z/√(V/n), with Z standard normal and V independent chi-squared with n degrees of freedom.

**Problem.** If U has the F law with degrees of freedom (d₁, d₂), then 1/U has the F law with degrees of freedom (d₂, d₁). If T has the t law with n degrees of freedom, then T² has the F law with degrees of freedom (1, n).

**How the definition helps.** Taking the reciprocal of the F ratio swaps the roles of X and Y (our own). Squaring the t ratio gives (Z²/1)/(V/n), and Z² is chi-squared with one degree of freedom and independent of V (our own).

**Wikipedia:** [F-distribution](https://en.wikipedia.org/wiki/F-distribution), [Student's t-distribution](https://en.wikipedia.org/wiki/Student%27s_t-distribution). It says: “If X ∼ F(d₁, d₂) then X⁻¹ ∼ F(d₂, d₁).”

**Sources:** none listed.

### Shifted squared normals make noncentral chi-squared depend only on mean norm squared

**Remember:** Orthogonal rotation collapses ∑(Z<sub>i</sub> + μ<sub>i</sub>)² to depend only on k and λ = ‖μ‖², giving exact test power laws.

*True by definition.* Rank \#9283. MSC 62E15 (Exact distribution theory in statistics), 62F03. arXiv math.ST, stat.TH. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For independent standard normal variables Z₁, …, Z<sub>k</sub> and means μ₁, …, μ<sub>k</sub>, the noncentral chi-squared distribution χ²<sub>k</sub>(λ) is the law of ∑ (Z<sub>i</sub> + μ<sub>i</sub>)² with noncentrality parameter λ = ∑ μ<sub>i</sub>².

**Problem.** The distribution of ∑ (Z<sub>i</sub> + μ<sub>i</sub>)² depends on the mean vector μ solely through its squared norm λ = ‖μ‖², adds both k and λ across independent sums, and equals a Poisson(λ/2)-weighted mixture of central chi-squared laws χ²<sub>k + 2J</sub>.

**How the definition helps.** Rotating ℝ<sup>k</sup> by an orthogonal matrix sending μ to (√λ, 0, …, 0) leaves the standard Gaussian vector Z invariant in law and preserves squared Euclidean norm, immediately collapsing all k shifts into one coordinate √λ (our own). This exact law governs the local power of every likelihood-ratio, Wald, and ANOVA F-test (our own).

**Wikipedia:** [Noncentral chi-squared distribution](https://en.wikipedia.org/wiki/Noncentral_chi-squared_distribution). It says: “It often arises in the power analysis of statistical tests in which the null distribution is (perhaps asymptotically) a chi-squared distribution; important examples of such tests are the likelihood-ratio tests.”

**Sources:**

- R. A. Fisher, The General Sampling Distribution of the Multiple Correlation Coefficient, Proc. R. Soc. A 121 (1928) 654–673
- N. L. Johnson, S. Kotz, and N. Balakrishnan, Continuous Univariate Distributions, Vol. 2, 2nd ed. (1995)

### A likelihood ratio cutoff makes the most powerful test

**Remember:** Thresholding f₁/f₀ maximizes power minus c times size pointwise, proving the Neyman–Pearson lemma.

*True by definition.* Rank \#421. MSC 62F03 (Parametric hypothesis testing), 94A13. arXiv math.ST, cs.IT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let f₀ and f₁ be the data densities under a fixed null and a fixed alternative. For c ≥ 0, the likelihood ratio cutoff test rejects where f₁ &gt; cf₀, accepts where f₁ &lt; cf₀, and may randomize on ties. Its size and power are its rejection probabilities under f₀ and f₁.

**Problem.** A likelihood ratio cutoff test of size α has greatest power among tests of size at most α. If c is positive and ties never occur under either law, the test is unique except on events of probability zero.

**How the definition helps.** At each outcome, the cutoff rule rejects exactly where f₁ − cf₀ is positive, so it maximizes power minus c times size among all tests (our own). Choosing c and the tie probability to give size α, no test of size at most α has more power. With c &gt; 0 and no ties, a test that differs on a set of positive probability strictly lowers power minus c times size (our own).

**Wikipedia:** [Neyman–Pearson lemma](https://en.wikipedia.org/wiki/Neyman%E2%80%93Pearson_lemma). It says: “then it is a uniformly most powerful (UMP) test in the set of level α tests.”

**Sources:**

- [Neyman and Pearson (1933), On the Problem of the Most Efficient Tests of Statistical Hypotheses](https://doi.org/10.1098/rsta.1933.0009)

### Quadratic log-likelihood expansion makes nested likelihood ratios chi-squared

**Remember:** Expanding −2 log Λ quadratically around an interior MLE collapses nested likelihood ratios to χ²<sub>d</sub> (Wilks).

*True by definition.* Rank \#1295. MSC 62F05 (Asymptotic properties of parametric tests), 62F03. arXiv math.ST, stat.TH. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a nested null hypothesis Θ₀ ⊂ Θ of codimension d, the likelihood-ratio test statistic is −2 log Λ = 2\[ℓ(θ̂) − ℓ(θ̂₀)\], comparing the unrestricted and restricted maximum log-likelihoods.

**Problem.** Wilks' theorem states that in a regular model when the true parameter lies in the interior of Θ₀, −2 log Λ converges in distribution to χ²<sub>d</sub> under H₀ regardless of nuisance parameters.

**How the definition helps.** Second-order Taylor expansion of ℓ(θ) around the MLE turns 2\[ℓ(θ̂) − ℓ(θ̂₀)\] into a quadratic form in the asymptotically normal score projected onto the d constrained directions, normalized automatically by Fisher information into a sum of d independent squared standard normals (our own). Boundary nulls break the symmetric quadratic expansion and yield chi-bar-squared mixtures instead (our own).

**Wikipedia:** [Wilks' theorem](https://en.wikipedia.org/wiki/Wilks%27_theorem). It says: “A convenient result by Samuel S. Wilks says that as the sample size approaches ∞, the distribution of the test statistic −2log⁡(Λ) asymptotically approaches the chi-squared (χ2) distribution under the null hypothesis H0.”

**Sources:**

- S. S. Wilks, The Large-Sample Distribution of the Likelihood Ratio for Testing Composite Hypotheses, Ann. Math. Statist. 9 (1938) 60–62

### Keeping the parameter values a test does not reject gives coverage

**Remember:** Collecting all parameters not rejected by level-α tests guarantees exact 1 − α coverage by duality.

*True by definition.* Rank \#1688. MSC 62F25 (Parametric tolerance and confidence regions), 62F03. arXiv math.ST. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The confidence set from a family of tests keeps every parameter value whose test of “this value is true” does not reject. So the set misses the true value exactly when the true value’s own test rejects.

**Problem.** If each test rejects its own true value with probability at most α, the resulting confidence set covers the truth with probability at least 1−α. Conversely, rejecting each value outside a set with that coverage gives tests with false rejection probability at most α.

**How the definition helps.** Coverage fails on exactly the event that the test of the true value rejects, which has probability at most α (our own). For the converse, the test that rejects values outside the set rejects the truth exactly when the set misses it (our own).

**Wikipedia:** [Binomial proportion confidence interval](https://en.wikipedia.org/wiki/Binomial_proportion_confidence_interval). It says: “these intervals may be employed as significance tests, with identical results to the source test”

**Sources:**

- [Neyman (1937), Outline of a Theory of Statistical Estimation Based on the Classical Theory of Probability](https://doi.org/10.1098/rsta.1937.0005)
- [Casella and Berger (2002), Statistical Inference, second edition, Theorem 9.2.2](https://pages.stat.wisc.edu/~shao/stat610/Casella_Berger_Statistical_Inference.pdf)

### Matching sample and population moments estimates parameters without a full likelihood

**Remember:** Minimizing ḡ<sub>n</sub>(θ)ᵀ W ḡ<sub>n</sub>(θ) for zero-mean moments gives consistent, efficient semiparametric GMM estimates.

*True by definition.* Rank \#3297. MSC 62F10 (Point estimation), 62P20. arXiv econ.EM, math.ST. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Given moment conditions E\[g(X, θ₀)\] = 0, the generalized method of moments (GMM) estimator minimizes the weighted quadratic norm ḡ<sub>n</sub>(θ)ᵀ W<sub>n</sub> ḡ<sub>n</sub>(θ) of sample averages ḡ<sub>n</sub>(θ) = (1/n) ∑ g(X<sub>i</sub>, θ), reducing to Pearson's method of moments when the system is exactly identified.

**Problem.** Under regularity and identification, GMM is consistent and asymptotically normal without specifying a full parametric density, and choosing W<sub>n</sub> = Ω⁻¹ (the inverse moment covariance) attains the smallest possible asymptotic variance among all estimators using those moment conditions (Hansen's theorem).

**How the definition helps.** Replacing the full density with finitely many unbiased moment restrictions drops distributional fragility while letting the law of large numbers force ḡ<sub>n</sub>(θ̂) → 0 at θ₀ (our own). Weighting overidentified moments by Ω⁻¹ is generalized least squares in moment space, achieving the Cauchy–Schwarz efficiency bound and giving Hansen's J-test for overidentification (our own).

**Wikipedia:** [Generalized method of moments](https://en.wikipedia.org/wiki/Generalized_method_of_moments), [Method of moments (statistics)](https://en.wikipedia.org/wiki/Method_of_moments_%28statistics%29). It says: “The GMM estimators are known to be consistent, asymptotically normal, and most efficient in the class of all estimators that do not use any extra information aside from that contained in the moment conditions.”

**Sources:**

- K. Pearson, Contributions to the Mathematical Theory of Evolution, Phil. Trans. R. Soc. A 185 (1894) 71–110
- L. P. Hansen, Large Sample Properties of Generalized Method of Moments Estimators, Econometrica 50 (1982) 1029–1054

### Defining p-values by rejecting levels controls false rejections

**Remember:** Defining the p-value as the smallest level whose nested test rejects bounds null false rejections by α.

*True by definition.* Rank \#4063. MSC 62F03 (Parametric hypothesis testing), 62A01. arXiv math.ST. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Take nested rejection regions Rα that grow with α, with P(Rα) ≤ α for every null law P and R₁ the whole sample space. The p-value at x is the smallest level that rejects x, the infimum of all α with x in Rα.

**Problem.** For any null law and any level α in \[0, 1\], the probability that the p-value is at most α is at most α.

**How the definition helps.** If the p-value is at most α, then x lies in every Rβ with β &gt; α, by nesting, even if the infimum is not attained (our own). So the probability is at most P(Rβ) ≤ β, and letting β decrease to α gives the bound (our own). The case α = 1 is immediate (our own).

**Wikipedia:** [P-value](https://en.wikipedia.org/wiki/P-value). It says: “the probability of obtaining a p-value less than or equal to any number between 0 and 1 is still less than or equal to that number”

**Sources:** none listed.

### Quadratic-to-linear Huber loss bounds outlier pull with near-Gaussian efficiency

**Remember:** Switching from ½r² to linear δ(\|r\| − ½δ) caps the score at ±δ for minimax robustness under ε-contamination.

*True by definition.* Rank \#4784. MSC 62F35 (Robustness and adaptive procedures (parametric inference)), 62G35. arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For threshold δ &gt; 0, the Huber loss is L\_δ(r) = ½r² for \|r\| ≤ δ and δ(\|r\| − ½δ) for \|r\| &gt; δ, yielding a continuous, convex loss whose derivative ψ\_δ(r) = clip(r, −δ, δ) is bounded.

**Problem.** Huber's minimax theorem proves that the M-estimator minimizing ∑ L\_δ(X<sub>i</sub> − μ) minimizes the worst-case asymptotic variance over all ε-contaminated Gaussian neighborhoods (1 − ε)N(μ, σ²) + εH, retaining 95% efficiency at clean normal data (δ = 1.345σ).

**How the definition helps.** Capping the derivative ψ\_δ at ±δ directly bounds the estimator's influence function so extreme outliers exert only constant pull, while keeping the quadratic center preserves near-MLE efficiency on clean data (our own). The least-favorable contaminated density is literally the exponential-tail Huber density whose negative log-density is L\_δ (our own).

**Wikipedia:** [Huber loss](https://en.wikipedia.org/wiki/Huber_loss). It says: “In statistics, the Huber loss is a loss function used in robust regression, that is less sensitive to outliers in data than the squared error loss.”

**Sources:**

- P. J. Huber, Robust Estimation of a Location Parameter, Ann. Math. Statist. 35 (1964) 73–101
- P. J. Huber and E. M. Ronchetti, Robust Statistics, 2nd ed. (2009)

### Total variation gives the smallest sum of testing errors

**Remember:** Defining TV(P₀, P₁) as sup<sub>A</sub> \|P₁(A) − P₀(A)\| makes 1 − TV the exact minimum sum of testing errors.

*True by definition.* Rank \#5690. MSC 62F03 (Parametric hypothesis testing), 62B10. arXiv math.ST. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The total variation distance between laws P₀ and P₁ is the largest value of \|P₁(A) − P₀(A)\| over events A.

**Problem.** Suppose each hypothesis specifies one probability law. The smallest sum of the two error probabilities, rejecting a true null and accepting a false null, equals one minus total variation distance.

**How the definition helps.** A test that rejects on the event A has error probabilities P₀(A) and 1 − P₁(A), which sum to 1 − (P₁(A) − P₀(A)) (our own). Minimizing the error sum means maximizing P₁(A) − P₀(A), and passing to complements shows that this largest gain equals the largest absolute difference (our own). The region where the density of P₁ exceeds that of P₀ attains it (our own).

**Paper or page:** [Detecting weighted hidden cliques](https://arxiv.org/abs/2506.21543v1). It says: “R(T⋆) = 1 − dₜᵥ(ℙ₀, ℙ₁) = 1 − ½𝔼₀\[\|L(X) − 1\|\]”

**Sources:** none listed.

### Exponential-family conjugate priors update by adding counts and totals

**Remember:** Choosing a prior matching the exponential-family form turns Bayesian updating into adding counts and totals.

*True by definition.* Rank \#5719. MSC 62F15 (Bayesian inference), 62E10, 97C30. arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** For densities h(x) exp(η · T(x) − A(η)), the conjugate prior has density proportional to exp(η · χ − νA(η)), provided its integral is finite and positive. It looks like the likelihood of ν pseudo-observations whose statistics T add up to χ (our own).

**Problem.** For n independent observations from this model, the updated density for η has the same form whenever the observed data give a finite, positive normalizer. The new count is ν + n, and the new total is χ + T(x₁) + ⋯ + T(xₙ).

**How the definition helps.** The likelihood of n observations is exp(η · ∑T(xᵢ) − nA(η)) times terms free of η, so multiplying by the prior just adds totals and counts (our own). The main work is to find which χ and ν give a finite normalizer, as Diaconis and Ylvisaker did (our own).

**Wikipedia:** [Exponential family](https://en.wikipedia.org/wiki/Exponential_family), [Conjugate prior](https://en.wikipedia.org/wiki/Conjugate_prior). It says: “ν corresponds to the effective number of observations that the prior distribution contributes, and χ corresponds to the total amount that these pseudo-observations contribute to the sufficient statistic over all observations and pseudo-observations.”

**Sources:**

- [P. Diaconis and D. Ylvisaker, Conjugate priors for exponential families, Annals of Statistics 7 (1979) 269–281](https://doi.org/10.1214/aos/1176344611)

### Evaluating the score at the null tests constraints without fitting alternatives

**Remember:** Testing U(θ̂₀)ᵀ I(θ̂₀)⁻¹ U(θ̂₀) evaluates the gradient only at the null fit yet matches the LRT asymptotically.

*True by definition.* Rank \#5744. MSC 62F05 (Asymptotic properties of parametric tests), 62F03. arXiv math.ST, stat.TH. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** Rao's score test (or Lagrange multiplier test) evaluates the log-likelihood gradient U(θ̂₀) = ∇ℓ(θ̂₀) at the null-restricted MLE θ̂₀ and forms the quadratic statistic S = U(θ̂₀)ᵀ I(θ̂₀)⁻¹ U(θ̂₀).

**Problem.** Under a regular null hypothesis of codimension d, the score statistic converges to χ²<sub>d</sub> and is asymptotically equivalent to both the likelihood-ratio and Wald tests under √n-local alternatives, without ever fitting the unrestricted model.

**How the definition helps.** Because the score at the true θ₀ has mean zero and covariance I(θ₀), scaling U(θ̂₀) by I(θ̂₀)⁻¹ immediately standardizes the constrained gradient into an asymptotic χ²<sub>d</sub> norm, remaining well-defined even when the unrestricted MLE is intractable or lies on a boundary (our own).

**Wikipedia:** [Score test](https://en.wikipedia.org/wiki/Score_test). It says: “The main advantage of the score test over the Wald test and likelihood-ratio test is that the score test only requires the computation of the restricted estimator.”

**Sources:**

- C. R. Rao, Large Sample Tests of Statistical Hypotheses Concerning Several Parameters with Applications to Problems of Estimation, Proc. Cambridge Philos. Soc. 44 (1948) 50–57

### Precision-weighted distance turns asymptotic normality into the Wald χ² test

**Remember:** Weighting (θ̂ − θ₀) by estimated precision V̂⁻¹ gives a χ²<sub>d</sub> test using only the unrestricted model fit.

*True by definition.* Rank \#6541. MSC 62F05 (Asymptotic properties of parametric tests), 62F03. arXiv math.ST, stat.TH. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Given an asymptotically normal unrestricted estimator θ̂ with estimated covariance V̂, the Wald test of H₀ : R(θ) = 0 uses the precision-weighted quadratic distance W = R(θ̂)ᵀ \[∇R(θ̂) V̂ ∇R(θ̂)ᵀ\]⁻¹ R(θ̂).

**Problem.** Under H₀, the Wald statistic converges in distribution to χ²<sub>d</sub> and needs only the unrestricted estimate θ̂ (making simultaneous testing of many restrictions immediate), though nonlinear reparameterizations alter its finite-sample value.

**How the definition helps.** Whitening the asymptotically Gaussian vector R(θ̂) by the inverse of its delta-method covariance produces a standard normal vector whose squared Euclidean norm is χ²<sub>d</sub> (our own). Because the Taylor linearization depends on how R(θ) = 0 is written, algebraically equivalent nonlinear nulls can give different finite-sample p-values (our own).

**Wikipedia:** [Wald test](https://en.wikipedia.org/wiki/Wald_test). It says: “In statistics, the Wald test (named after Abraham Wald) assesses constraints on statistical parameters based on the weighted distance between the unrestricted estimate and its hypothesized value under the null hypothesis, where the weight is the precision of the estimate.”

**Sources:**

- A. Wald, Tests of Statistical Hypotheses Concerning Several Parameters When the Number of Observations Is Large, Trans. Amer. Math. Soc. 54 (1943) 426–482

### Fixing margins makes Fisher's exact test free of nuisance probabilities

**Remember:** Conditioning on total successes turns equal-probability Bernoulli counts into a parameter-free hypergeometric law.

*True by definition.* Rank \#6579. MSC 62F03 (Parametric hypothesis testing), 62B05. arXiv math.ST. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Fisher’s upper-tail test compares two groups of fixed sizes and conditions on the total number of successes. It rejects when the conditional chance of at least the first group’s observed count is at most the chosen level (our own).

**Problem.** For independent trials with one common success probability, the first group’s count given the total successes has the hypergeometric law of sampling without replacement. Fisher’s upper-tail test therefore has false rejection probability at most the chosen level.

**How the definition helps.** Given the total, every placement of the successes among the trials is equally likely under the null, whatever the common success probability (our own). Counting equally likely placements gives the hypergeometric law, which is free of the success probability. The conditional false rejection probability is then at most the level for every total, so the overall one is too (our own).

**Wikipedia:** [Fisher's exact test](https://en.wikipedia.org/wiki/Fisher%27s_exact_test). It says: “Fisher showed that conditional on the margins of the table, a is distributed as a hypergeometric distribution”

**Sources:** none listed.

### Leave-one-out jackknife pseudovalues cancel O(1/n) estimator bias automatically

**Remember:** Combining full θ̂ with leave-one-out average θ̄\_(·) via nθ̂ − (n − 1)θ̄\_(·) cancels O(1/n) bias identically.

*True by definition.* Rank \#7544. MSC 62F40 (Bootstrap, jackknife and other resampling methods), 62G09. arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given an estimator θ̂ on n observations and leave-one-out estimates θ̂\_(−i) dropping observation i, the Quenouille–Tukey jackknife estimator is θ̂<sub>jack</sub> = nθ̂ − (n − 1)θ̄\_(·), with variance estimate ((n − 1)/n) ∑ (θ̂\_(−i) − θ̄\_(·))².

**Problem.** For any smooth estimator whose bias expands as E\[θ̂\] = θ + a₁/n + O(1/n²), the jackknife reduces bias from O(1/n) to O(1/n²) and estimates asymptotic variance consistently without computing analytical derivatives.

**How the definition helps.** Because each leave-one-out estimate has bias a₁/(n − 1) + O(1/n²), taking n times the full estimate minus (n − 1) times the leave-one-out average cancels a₁ − a₁ = 0 identically (our own). For non-smooth statistics like the sample median, however, the leave-one-out differences fail to capture the true sampling variance (our own).

**Wikipedia:** [Jackknife resampling](https://en.wikipedia.org/wiki/Jackknife_resampling). It says: “Given a sample of size n, a jackknife estimator can be built by aggregating the parameter estimates from each subsample of size (n−1) obtained by omitting one observation.”

**Sources:**

- M. H. Quenouille, Notes on Bias in Estimation, Biometrika 43 (1956) 353–360
- B. Efron, The Jackknife, the Bootstrap and Other Resampling Plans (1982)

### Pivot inversion gives exact coverage

**Remember:** A data-and-parameter pivot with a θ-free law inverts fixed quantiles into exact confidence regions.

*True by definition.* Rank \#8512. MSC 62F25 (Parametric tolerance and confidence regions). arXiv math.ST. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A pivot is a function of data and parameter whose law is the same for every parameter value. The confidence set keeps every parameter value that puts the observed pivot in a fixed acceptance region. It covers the true parameter exactly when the pivot at that parameter lands in the region.

**Problem.** If the acceptance region has pivot probability 1 − α, the resulting confidence set covers the true parameter with probability 1 − α.

**How the definition helps.** Coverage is the event that the pivot lands in the region, which has probability 1 − α under the common law at every parameter value (our own). The remaining work is finding a pivot and its law.

**Wikipedia:** [Pivotal quantity](https://en.wikipedia.org/wiki/Pivotal_quantity). It says: “A pivot need not be a statistic — the function and its value can depend on the parameters of the model, but its distribution must not.”

**Sources:** none listed.

### Posterior density level sets minimize the volume of a Bayesian credible region

**Remember:** Collecting all θ with posterior density π(θ \| x) ≥ c produces the minimum-volume credible region of mass γ.

*True by definition.* Rank \#10048. MSC 62F15 (Bayesian inference), 62F25. arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A γ-credible region C satisfies P(θ ∈ C \| x) = γ under the posterior distribution; a highest posterior density (HPD) region chooses C = {θ : π(θ \| x) ≥ c\_γ} for the threshold c\_γ achieving posterior mass γ.

**Problem.** Among all measurable regions with posterior probability at least γ, the HPD region uniquely minimizes Lebesgue volume (length in one dimension), and every parameter inside C has higher posterior density than every parameter outside.

**How the definition helps.** Just as in the Neyman–Pearson lemma, maximizing density per unit volume means trading any unit of volume outside {π ≥ c} for one inside strictly raises posterior mass without increasing volume (our own). Unlike equal-tailed quantiles, however, HPD regions depend on the choice of parameterization through the Jacobian (our own).

**Wikipedia:** [Credible interval](https://en.wikipedia.org/wiki/Credible_interval). It says: “In Bayesian statistics, a credible interval is an interval used to characterize a probability distribution. It is defined such that an unobserved parameter value has a particular probability γ to fall within it.”

**Sources:**

- G. E. P. Box and G. C. Tiao, Bayesian Inference in Statistical Analysis (1973)

### Uniform order statistics turn binomial tail cutoffs into beta quantiles

**Remember:** Beta(a, b) as a uniform order statistic converts binomial tail equations into exact Clopper–Pearson quantiles.

*True by definition.* Rank \#10074. MSC 62F25 (Parametric tolerance and confidence regions), 62F03. arXiv math.ST. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For positive integers a and b, Beta(a, b) is the law of the ath smallest of a + b − 1 independent uniform draws on \[0, 1\].

**Problem.** Observe k successes in n independent Bernoulli trials with common success probability, where 0 &lt; k &lt; n and 0 &lt; α &lt; 1. The equal-tailed Clopper–Pearson interval uses the α/2 quantile of Beta(k,n−k+1) below and the 1−α/2 quantile of Beta(k+1,n−k) above.

**How the definition helps.** The kth smallest of n uniform draws is at most p exactly when at least k draws are at most p (our own). So each binomial tail probability is a beta cumulative probability or one minus it (our own). The Clopper–Pearson endpoints solve the tail equations P(at least k successes) = α/2 and P(at most k successes) = α/2, which gives the stated quantiles (our own).

**Wikipedia:** [Order statistic](https://en.wikipedia.org/wiki/Order_statistic). It says: “the kth order statistic of the uniform distribution is a beta-distributed random variable.”

**Paper or page:** [Unbiased Statistical Estimation and Valid Confidence Intervals Under Differential Privacy](https://arxiv.org/abs/2110.14465v2). It says: “\\Pr \\left( F<sub>B(c,n-c+1)</sub><sup>-1</sup> (\\alpha ) \\leq p \\right) \\geq 1 - \\alpha”

**Sources:**

- [Clopper and Pearson (1934), The Use of Confidence or Fiducial Limits Illustrated in the Case of the Binomial](https://doi.org/10.1093/biomet/26.4.404)

### A boundary null can break the chi-squared likelihood ratio law

**Remember:** Requiring an interior null avoids boundary truncation that breaks Wilks' chi-squared likelihood-ratio law.

*Rules out counterexamples.* Rank \#11238. MSC 62F03 (Parametric hypothesis testing). arXiv math.ST. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The likelihood ratio statistic is twice the gap between the largest log likelihood over the allowed means and the log likelihood at the null mean. A null mean is interior if an open interval around it lies among the allowed means. At a boundary null, the fitted mean can move only one way (our own).

**Problem.** For independent normal observations with one unrestricted mean and known common positive variance, the statistic under a specified null mean has the one-degree chi-squared law. At null mean zero with only nonnegative means allowed, its law instead mixes a point mass at zero and that chi-squared law equally.

**How the definition helps.** With unrestricted means, the fitted mean is the sample mean and the statistic is Z², with Z the standardized sample mean (our own). With nonnegative means and null mean zero, the fitted mean is the larger of zero and the sample mean, so the statistic is max(0, Z)² (our own). Z is negative half the time, independently of Z², which gives the even mixture (our own).

**Wikipedia:** [Wilks' theorem](https://en.wikipedia.org/wiki/Wilks%27_theorem). It says: “The theorem no longer applies when the true value of the parameter is on the boundary of the parameter space”

**Sources:**

- [Wilks (1938), The Large-Sample Distribution of the Likelihood Ratio for Testing Composite Hypotheses](https://doi.org/10.1214/aoms/1177732360)
- [Chernoff (1954), On the Distribution of the Likelihood Ratio](https://doi.org/10.1214/aoms/1177728725)

### Median unbiasedness survives strictly monotone reparameterization

**Remember:** Defining unbiasedness by P\_θ(T ≤ θ) ≥ ½ and P\_θ(T ≥ θ) ≥ ½ makes it invariant under monotone maps.

*True by definition.* Rank \#11256. MSC 62F10 (Point estimation). arXiv stat.TH. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An estimator T is median-unbiased if, for every true value θ, both Pθ(T ≤ θ) and Pθ(T ≥ θ) are at least one half.

**Problem.** A strictly monotone transformation of a median-unbiased real estimate is median-unbiased for the transformed parameter.

**How the definition helps.** A strictly increasing transformation preserves both inequalities, and a strictly decreasing transformation exchanges them (our own). Either way, both probabilities still meet the required bound (our own).

**Wikipedia:** [Median](https://en.wikipedia.org/wiki/Median). It says: “and has the additional property that it is invariant under one-to-one transformation.”

**Sources:** none listed.

### Tolerance intervals bound a population proportion with stated sampling confidence

**Remember:** Requiring P<sub>X</sub>(F(I(X)) ≥ p) ≥ 1 − α separates sampling confidence (1 − α) from population coverage content (p).

*True by definition.* Rank \#11680. MSC 62F25 (Parametric tolerance and confidence regions), 62G15. arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A (p, 1 − α) tolerance interval I(X) constructed from a random sample X satisfies P<sub>X</sub>(F(I(X)) ≥ p) ≥ 1 − α: with sampling confidence at least 1 − α, the random interval covers at least a proportion p of the underlying population.

**Problem.** Unlike confidence intervals (which shrink to a point around a mean) or prediction intervals (which cover a single future draw), tolerance intervals guarantee simultaneous coverage of a fixed fraction p of all future observations—and in nonparametric form reduce directly to order statistics via Wilks' beta formula.

**How the definition helps.** Nesting the population coverage quantile F(U) − F(L) ≥ p inside the outer sampling probability keeps both uncertainty layers explicit (our own). For continuous distributions, F(X\_(s)) − F(X\_(r)) \~ Beta(s − r, n − s + r + 1), giving exact distribution-free tolerance intervals immediately (our own).

**Wikipedia:** [Tolerance interval](https://en.wikipedia.org/wiki/Tolerance_interval). It says: “A (p, 1−α) tolerance interval (TI) based on a sample is constructed so that it would include at least a proportion p of the sampled population with confidence 1−α”

**Sources:**

- S. S. Wilks, Determination of Sample Sizes for Setting Tolerance Limits, Ann. Math. Statist. 12 (1941) 91–96
- K. Krishnamoorthy and T. Mathew, Statistical Tolerance Regions (2009)

### Marginal likelihood ratios update model odds multiplicatively

**Remember:** Defining the Bayes factor as p(x \| M₁)/p(x \| M₀) multiplies prior odds into posterior odds cleanly.

*True by definition.* Rank \#12298. MSC 62F15 (Bayesian inference), 62F03. arXiv stat.TH, math.ST. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Bayes factor comparing models M₁ and M₀ on data x is the ratio of their marginal (prior-integrated) likelihoods BF₁₀ = p(x \| M₁)/p(x \| M₀), where p(x \| M<sub>i</sub>) = ∫ p(x \| θ, M<sub>i</sub>) π<sub>i</sub>(θ) dθ.

**Problem.** Posterior model odds equal prior model odds times the Bayes factor, P(M₁ \| x)/P(M₀ \| x) = BF₁₀ · P(M₁)/P(M₀), and integrating over parameter priors automatically penalizes unnecessary model complexity.

**How the definition helps.** Dividing Bayes' theorem for M₁ by Bayes' theorem for M₀ cancels the common evidence p(x), leaving prior odds times BF₁₀ immediately (our own). Because a higher-dimensional prior spreads mass thinly across parameter space, unsupported extra parameters shrink the integral p(x \| M<sub>i</sub>) (our own).

**Wikipedia:** [Bayes factor](https://en.wikipedia.org/wiki/Bayes_factor). It says: “The Bayes factor (BF) is a ratio of two competing statistical models represented by their evidence, and is used to quantify the support for one model over the other.”

**Sources:**

- H. Jeffreys, Theory of Probability (1939)
- R. E. Kass and A. E. Raftery, Bayes Factors, J. Amer. Statist. Assoc. 90 (1995) 773–795

### Resampling the empirical distribution approximates any estimator's sampling law

**Remember:** Drawing with replacement from the empirical CDF F̂<sub>n</sub> approximates any statistic's sampling law by plug-in.

*True by definition.* Rank \#1320. MSC 62G09 (Nonparametric statistical resampling methods), 62F40, 65C20. arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Given a sample X₁, …, X<sub>n</sub> with empirical distribution F̂<sub>n</sub>, Efron's nonparametric bootstrap draws independent resamples X₁\*, …, X<sub>n</sub>\* from F̂<sub>n</sub> and uses the distribution of T(X\*) − T(X) to approximate T(X) − θ(F).

**Problem.** For smooth functionals of the empirical distribution (such as means, quantiles, and M-estimators), the bootstrap law is consistent for the true sampling distribution and studentized bootstraps achieve second-order accuracy.

**How the definition helps.** Treating F̂<sub>n</sub> as a known population replaces intractable analytic formulas for Var<sub>F</sub>(T) with direct Monte Carlo sampling from F̂<sub>n</sub> (our own). Consistency follows whenever the map F ↦ law<sub>F</sub>(√n(T − θ(F))) is continuous at the true F (our own).

**Wikipedia:** [Bootstrapping (statistics)](https://en.wikipedia.org/wiki/Bootstrapping_%28statistics%29). It says: “Bootstrapping estimates the properties of an estimand (such as its variance) by measuring those properties when sampling from an approximating distribution. One standard choice for an approximating distribution is the empirical distribution function of the observed data.”

**Sources:**

- B. Efron, Bootstrap Methods: Another Look at the Jackknife, Ann. Statist. 7 (1979) 1–26

### Asymmetric check loss turns conditional quantile estimation into a linear program

**Remember:** Minimizing check loss ρ\_τ(u) = u(τ − 1(u &lt; 0)) turns conditional τ-quantile regression into a linear program.

*True by definition.* Rank \#4086. MSC 62G08 (Nonparametric regression and quantile regression), 62J05. arXiv stat.ME, econ.EM. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For τ ∈ (0, 1), Koenker–Bassett quantile regression estimates conditional τ-quantiles Q\_τ(Y \| X = x) = xᵀβ(τ) by minimizing ∑ ρ\_τ(Y<sub>i</sub> − x<sub>i</sub>ᵀβ) under the asymmetric check loss ρ\_τ(u) = u(τ − 1(u &lt; 0)).

**Problem.** Because check loss is piecewise linear and convex, quantile regression reduces to a linear program whose estimates are equivariant under monotone response transformations, robust to vertical outliers, and reveal heterogeneous covariate effects across the entire response distribution.

**How the definition helps.** Differentiating E\[ρ\_τ(Y − q) \| X = x\] with respect to q yields τ − F<sub>Y\|X</sub>(q \| x) = 0, so the population minimizer is identically the conditional τ-quantile (our own). Introducing nonnegative positive and negative residual slacks converts the sample objective directly into a standard LP (our own).

**Wikipedia:** [Quantile regression](https://en.wikipedia.org/wiki/Quantile_regression). It says: “Whereas the method of least squares estimates the conditional mean of the response variable across values of the predictor variables, quantile regression estimates the conditional median (or other quantiles) of the response variable.”

**Sources:**

- R. Koenker and G. Bassett, Regression Quantiles, Econometrica 46 (1978) 33–50
- R. Koenker, Quantile Regression (2005)

### Sup-norm EDF distance makes the Kolmogorov–Smirnov test distribution-free

**Remember:** Taking sup<sub>x</sub> \|F̂<sub>n</sub>(x) − F(x)\| makes the null test law completely free of continuous F via F(X) \~ Unif(0,1).

*True by definition.* Rank \#4818. MSC 62G10 (Nonparametric hypothesis testing), 62G30. arXiv math.ST, stat.TH. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For an empirical distribution function F̂<sub>n</sub> and a continuous reference CDF F, the one-sample Kolmogorov–Smirnov statistic is the uniform distance D<sub>n</sub> = sup<sub>x</sub> \|F̂<sub>n</sub>(x) − F(x)\|.

**Problem.** Under the null hypothesis X<sub>i</sub> \~ F with continuous F, both the exact finite-sample law of D<sub>n</sub> and the limit law of √n D<sub>n</sub> (the supremum of a Brownian bridge) do not depend on F at all.

**How the definition helps.** Because F is continuous, U<sub>i</sub> = F(X<sub>i</sub>) are i.i.d. Uniform(0, 1) and F(x) ranges over (0, 1), rewriting D<sub>n</sub> = sup<sub>u ∈ \[0,1\]</sub> \|F̂<sub>n,U</sub>(u) − u\| (our own). The unknown shape of F vanishes completely before computing a single probability (our own).

**Wikipedia:** [Kolmogorov–Smirnov test](https://en.wikipedia.org/wiki/Kolmogorov%E2%80%93Smirnov_test). It says: “If F is continuous then under the null hypothesis √n D<sub>n</sub> converges to the Kolmogorov distribution, which does not depend on F.”

**Sources:**

- A. N. Kolmogorov, Sulla determinazione empirica di una legge di distribuzione, Giorn. Ist. Ital. Attuari 4 (1933) 83–91

### Mean integrated squared error splits KDE error into bias and variance to pick h

**Remember:** Integrating E\[(f̂<sub>n</sub> − f)²\] splits KDE error into O(h⁴) bias² + O((nh)⁻¹) variance, pinning h\* ≍ n<sup>-1/5</sup>.

*True by definition.* Rank \#7568. MSC 62G07 (Density estimation), 62G20. arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The mean integrated squared error (MISE) of a density estimator f̂<sub>n</sub> is E\[∫ (f̂<sub>n</sub>(x) − f(x))² dx\] = ∫ Bias²(f̂<sub>n</sub>(x)) dx + ∫ Var(f̂<sub>n</sub>(x)) dx.

**Problem.** For a twice-differentiable density and symmetric second-order kernel with bandwidth h, MISE expands to ¼ μ₂(K)² h⁴ ∫ (f'')² + R(K)/(nh), fixing the optimal bandwidth at h\* ≍ n<sup>-1/5</sup>, minimax rate n<sup>-4/5</sup>, and Epanechnikov as the optimal nonnegative kernel.

**How the definition helps.** Integrating the pointwise bias–variance decomposition over x via Fubini's theorem balances smoothing bias h⁴ against local variance (nh)⁻¹ in closed form, so differentiating in h yields the exact asymptotic rate and kernel efficiency factor directly (our own).

**Wikipedia:** [Mean integrated squared error](https://en.wikipedia.org/wiki/Mean_integrated_squared_error), [Kernel density estimation](https://en.wikipedia.org/wiki/Kernel_density_estimation). It says: “The MISE of an estimate of an unknown probability density is given by E⁡‖fn−f‖22=E⁡∫(fn(x)−f(x))2dx where ƒ is the unknown density, ƒn is its estimate based on a sample of n independent and identically distributed random variables.”

**Sources:**

- B. W. Silverman, Density Estimation for Statistics and Data Analysis (1986)
- M. P. Wand and M. C. Jones, Kernel Smoothing (1995)

### Counting originals validates permutation tests

**Remember:** Including the observed score among permuted scores makes exchangeability yield exact finite-sample validity.

*Rules out counterexamples.* Rank \#8534. MSC 62G10 (Nonparametric hypothesis testing). arXiv stat.ME. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Monte Carlo p-value compares an observed score with one score per simulation. It is the fraction of all these scores, the observed one included, that are at least as large as the observed score.

**Problem.** Suppose that, under the hypothesis being tested, permuting the scores leaves their joint distribution unchanged. Then the Monte Carlo p-value is at most α with probability at most α, for 0 ≤ α ≤ 1.

**How the definition helps.** The p-value is the observed score’s rank from the top, divided by the number of scores (our own). Unchanged joint law under permutations makes every rank of the observed score equally likely, so the p-value is at most α with probability at most α (our own). Counting ties gives the largest rank in each tied group, which can only raise the p-value. With one simulation and distinct scores, leaving out the observed score gives a p-value of zero half the time (our own).

**Paper or page:** [Differentially Private Permutation Tests: Applications to Kernel Methods](https://arxiv.org/abs/2310.19043v2). It says: “Suppose that X₁, …, Xₙ, Xₙ₊₁ are exchangeable random variables.”

**Sources:**

- [Differentially Private Permutation Tests: Applications to Kernel Methods](https://arxiv.org/abs/2310.19043v2)
- [Phipson and Smyth (2010), Permutation P-values Should Never Be Zero: Calculating Exact P-values When Permutations Are Randomly Drawn](https://doi.org/10.2202/1544-6115.1585)

### Kernel-weighted local fits estimate smooth regression curves without global forms

**Remember:** Fitting local weighted constants or lines adapts to any smooth curve m(x), with local lines fixing edge bias.

*True by definition.* Rank \#8561. MSC 62G08 (Nonparametric regression and quantile regression). arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Nadaraya–Watson kernel regression estimates m(x) = E\[Y \| X = x\] by the locally weighted average ∑ K((x − X<sub>i</sub>)/h) Y<sub>i</sub> / ∑ K((x − X<sub>i</sub>)/h), while local polynomial regression (LOESS) fits a weighted degree-p polynomial around each x.

**Problem.** As h → 0 and nh → ∞, local linear regression consistently estimates any smooth regression function m(x) at the minimax rate n<sup>-4/5</sup> while automatically eliminating the O(h) design and boundary bias that afflicts Nadaraya–Watson.

**How the definition helps.** Localizing least squares inside a window of width h replaces global parametric rigidity with Taylor approximation around x: fitting a local slope cancels the first-derivative asymmetry at boundaries and uneven covariate densities automatically (our own).

**Wikipedia:** [Kernel regression](https://en.wikipedia.org/wiki/Kernel_regression), [Local regression](https://en.wikipedia.org/wiki/Local_regression). It says: “LOESS combines much of the simplicity of linear least squares regression with the flexibility of nonlinear regression. It does this by fitting simple models to localized subsets of the data to build up a function that describes the deterministic part of the variation in the data, point by point.”

**Sources:**

- E. A. Nadaraya, On Estimating Regression, Theory Probab. Appl. 9 (1964) 141–142
- J. Fan and I. Gijbels, Local Polynomial Modelling and Its Applications (1996)

### Integrating squared EDF gaps turns goodness-of-fit into an L² bridge norm

**Remember:** Integrating (F̂<sub>n</sub> − F)² w(F) dF yields distribution-free Cramér–von Mises tests with explicit bridge eigenvalues.

*True by definition.* Rank \#9309. MSC 62G10 (Nonparametric hypothesis testing), 62G30. arXiv math.ST, math.PR. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Given empirical CDF F̂<sub>n</sub> and continuous null CDF F\*, the Cramér–von Mises statistic is n ∫ (F̂<sub>n</sub>(x) − F\*(x))² dF\*(x), and the Anderson–Darling statistic weights the integrand by \[F\*(x)(1 − F\*(x))\]⁻¹ to emphasize the tails.

**Problem.** Both statistics are completely distribution-free for any continuous null F\* and converge in distribution to explicit infinite weighted sums of independent χ²₁ variables determined by the Karhunen–Loève expansion of a Brownian bridge.

**How the definition helps.** Substituting u = F\*(x) maps the integral directly onto \[0, 1\] as ∫₀¹ B<sub>n</sub>(u)² w(u) du, erasing F\* completely (our own). Expanding the limiting Brownian bridge B(u) in its L²(w) eigenfunctions diagonalizes the quadratic form into ∑ λ<sub>k</sub> Z<sub>k</sub>² (with λ<sub>k</sub> = (πk)⁻² for Cramér–von Mises and (k(k+1))⁻¹ for Anderson–Darling) (our own).

**Wikipedia:** [Cramér–von Mises criterion](https://en.wikipedia.org/wiki/Cram%C3%A9r%E2%80%93von_Mises_criterion), [Anderson–Darling test](https://en.wikipedia.org/wiki/Anderson%E2%80%93Darling_test). It says: “In statistics the Cramér–von Mises criterion is a criterion used for judging the goodness of fit of a cumulative distribution function (CDF) F∗ compared to a given empirical distribution function Fn, or for comparing two empirical distributions.”

**Sources:**

- H. Cramér, On the Composition of Elementary Errors, Skand. Aktuarietidskr. 11 (1928) 13–74
- T. W. Anderson and D. A. Darling, Asymptotic Theory of Certain 'Goodness of Fit' Criteria Based on Stochastic Processes, Ann. Math. Statist. 23 (1952) 193–212

### Taking the median of pairwise slopes gives Theil–Sen regression a 29% breakdown point

**Remember:** Taking the median of pairwise slopes (Y<sub>j</sub> − Y<sub>i</sub>)/(X<sub>j</sub> − X<sub>i</sub>) zeroes Kendall's τ and resists 29.3% outliers.

*True by definition.* Rank \#9339. MSC 62G35 (Nonparametric robustness), 62G08. arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Given planar points (X₁, Y₁), …, (X<sub>n</sub>, Y<sub>n</sub>), the Theil–Sen estimator sets the slope β̂ to the median of all pairwise slopes (Y<sub>j</sub> − Y<sub>i</sub>)/(X<sub>j</sub> − X<sub>i</sub>) for X<sub>j</sub> ≠ X<sub>i</sub>, and the intercept to median(Y<sub>i</sub> − β̂ X<sub>i</sub>).

**Problem.** Theil–Sen is unbiased for symmetric errors, achieves a breakdown point of 1 − 1/√2 ≈ 29.3% (versus 0% for ordinary least squares), and maintains asymptotic relative efficiency 3/π ≈ 0.955 at Gaussian errors with uniform x-spacing.

**How the definition helps.** Corrupting a fraction ε of points corrupts only 1 − (1 − ε)² of all point pairs; keeping fewer than half the pairs corrupted holds up to (1 − ε)² &gt; ½, i.e., ε &lt; 1 − 1/√2 ≈ 0.293 (our own). Equivalently, β̂ solves Kendall's rank correlation τ(X, Y − βX) = 0, tying it directly to rank tests (our own).

**Wikipedia:** [Theil–Sen estimator](https://en.wikipedia.org/wiki/Theil%E2%80%93Sen_estimator). It says: “In non-parametric statistics, the Theil–Sen estimator is a method for robustly fitting a line to sample points in the plane (a form of simple linear regression) by choosing the median of the slopes of all lines through pairs of points.”

**Sources:**

- H. Theil, A Rank-Invariant Method of Linear and Polynomial Regression Analysis, Indag. Math. 12 (1950) 85–91
- P. K. Sen, Estimates of the Regression Coefficient Based on Kendall's Tau, J. Amer. Statist. Assoc. 63 (1968) 1379–1389

### Median of pairwise Walsh averages matches rank-test efficiency with high robustness

**Remember:** Inverting the Wilcoxon signed-rank test gives median{(X<sub>i</sub> + X<sub>j</sub>)/2}, with 29.3% breakdown and 3/π efficiency.

*True by definition.* Rank \#10100. MSC 62G35 (Nonparametric robustness), 62G05. arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For a sample X₁, …, X<sub>n</sub>, the one-sample Hodges–Lehmann location estimator is the median of all Walsh averages (X<sub>i</sub> + X<sub>j</sub>)/2 over 1 ≤ i ≤ j ≤ n (and in two samples, the median of all pairwise differences X<sub>i</sub> − Y<sub>j</sub>).

**Problem.** The Hodges–Lehmann estimator is median-unbiased for any symmetric distribution, inherits the exact Pitman efficiency of the Wilcoxon test (3/π ≈ 0.955 at normality and never below 0.864 for any continuous distribution), and attains a 29.3% breakdown point.

**How the definition helps.** Inverting the Wilcoxon signed-rank statistic W⁺(X − θ) = E<sub>0</sub>\[W⁺\] solves directly for the shift θ where half of all pairwise sums X<sub>i</sub> + X<sub>j</sub> lie above 2θ, transferring every distribution-free rank efficiency property directly to point estimation (our own).

**Wikipedia:** [Hodges–Lehmann estimator](https://en.wikipedia.org/wiki/Hodges%E2%80%93Lehmann_estimator). It says: “For populations that are symmetric about one median, such as the Gaussian or normal distribution or the Student t-distribution, the Hodges–Lehmann estimator is a consistent and median-unbiased estimate of the population median.”

**Sources:**

- J. L. Hodges Jr. and E. L. Lehmann, Estimates of Location Based on Rank Tests, Ann. Math. Statist. 34 (1963) 598–611

### Linear combinations of order statistics unify robust trimmed means as L-estimators

**Remember:** Weighting sorted data ∑ c<sub>i</sub> X\_(i) unifies means, medians, and α-trimmed means with breakdown point α.

*True by definition.* Rank \#10680. MSC 62G30 (Order statistics; empirical distribution functions), 62G35. arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An L-estimator is a linear combination T<sub>n</sub> = ∑<sub>i=1</sub><sup>n</sup> c<sub>n,i</sub> X\_(i) of the order statistics X\_(1) ≤ ⋯ ≤ X\_(n), commonly generated by a weight function J(u) on \[0, 1\] via ∫₀¹ J(u) F̂<sub>n</sub>⁻¹(u) du.

**Problem.** Whenever J vanishes outside \[α, 1 − α\], the resulting L-estimator (such as the α-trimmed mean) achieves breakdown point α, has bounded influence function, and is asymptotically normal with explicit variance ∫∫ J(F(x)) J(F(y)) \[min(F(x), F(y)) − F(x)F(y)\] dx dy.

**How the definition helps.** Zeroing weights on the extreme α-tails eliminates outlier corruption immediately without iterative M-estimation, while expressing T<sub>n</sub> as a linear functional of the quantile process F̂<sub>n</sub>⁻¹ makes asymptotic normality follow straight from the quantile process limit (our own).

**Wikipedia:** [L-estimator](https://en.wikipedia.org/wiki/L-estimator). It says: “In statistics, an L-estimator (or L-statistic) is an estimator which is a linear combination of order statistics of the measurements. This can be as little as a single point, as in the median (of an odd number of values), or as many as all points, as in the mean.”

**Sources:**

- R. J. Serfling, Approximation Theorems of Mathematical Statistics (1980)
- P. J. Huber and E. M. Ronchetti, Robust Statistics, 2nd ed. (2009)

### Convolving the empirical measure with a kernel yields smooth density estimates

**Remember:** Convolving the empirical point masses with a scaled kernel K<sub>h</sub> gives a smooth density with explicit bias-variance.

*True by definition.* Rank \#11273. MSC 62G07 (Density estimation). arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Given observations X₁, …, X<sub>n</sub>, a kernel K integrating to 1, and bandwidth h &gt; 0, the Parzen–Rosenblatt kernel density estimator is f̂<sub>h</sub>(x) = (1/(nh)) ∑ K((x − X<sub>i</sub>)/h).

**Problem.** For a twice-differentiable density f and symmetric second-moment kernel, f̂<sub>h</sub>(x) has squared bias O(h⁴) and variance O(1/(nh)), achieving optimal mean integrated squared error O(n⁻⁴/⁵) at bandwidth h ≍ n⁻¹/⁵.

**How the definition helps.** Replacing Dirac spikes by smooth bumps K<sub>h</sub> lets Taylor expansion of E\[f̂<sub>h</sub>(x)\] = (K<sub>h</sub> \* f)(x) isolate the h² f''(x) bias term directly (our own). Independence of the n terms immediately gives variance ≈ f(x)∫K²/(nh), balancing the two powers of h (our own).

**Wikipedia:** [Kernel density estimation](https://en.wikipedia.org/wiki/Kernel_density_estimation). It says: “In statistics, kernel density estimation (KDE) is the application of kernel smoothing for probability density estimation, i.e., a non-parametric method to estimate the probability density function of a random variable based on kernels as weights.”

**Sources:**

- M. Rosenblatt, Remarks on Some Nonparametric Estimates of a Density Function, Ann. Math. Statist. 27 (1956) 832–837
- E. Parzen, On Estimation of a Probability Density Function and Mode, Ann. Math. Statist. 33 (1962) 1065–1076

### The largest minimizer of check loss is a sample quantile

**Remember:** Check loss q(x − t)₊ + (1 − q)(t − x)₊ makes the sample q-quantile an exact convex minimizer.

*True by definition.* Rank \#12306. MSC 62G30 (Order statistics; empirical distribution functions), 62G08. arXiv cs.LG, stat.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For 0 &lt; q &lt; 1, the check loss at threshold t charges q(x − t) for an observation x ≥ t and (1 − q)(t − x) for x &lt; t. A sample q-quantile is a value t with at most a fraction q of the sample below t. At least a fraction q of the sample must also be at or below t.

**Problem.** For a nonempty finite sample and 0 &lt; q &lt; 1, the largest minimizer of total check loss is a sample q-quantile.

**How the definition helps.** Raising t lowers the total check loss at rate q per point above t and raises it at rate 1 − q per point below (our own). The total is convex, so at a minimizer the left slope is nonpositive and the right slope is nonnegative (our own). Divided by n, these slopes are the fraction below t minus q and the fraction at or below t minus q, which gives the two quantile inequalities (our own).

**Paper or page:** [Kandinsky Conformal Prediction: Beyond Class- and Covariate-Conditional Coverage](https://arxiv.org/abs/2502.17264v2). It says: “Then, the largest θ\* ∈ ℝ such that θ\* ∈ argmin<sub>θ ∈ ℝ</sub> Σ<sub>i ∈ \[n\]</sub> ℓ\_α(θ, sᵢ) is a (1−α)-quantile of {sᵢ}<sub>i ∈ \[n\]</sub>.”

**Sources:**

- [Konstantina Bairaktari, Jiayun Wu, Zhiwei Steven Wu, Kandinsky Conformal Prediction: Beyond Class- and Covariate-Conditional Coverage, arXiv:2502.17264v2 (2025)](https://arxiv.org/abs/2502.17264v2)
- [Roger Koenker, Gilbert Bassett, Regression Quantiles, Econometrica 46(1), 33 (1978)](https://doi.org/10.2307/1913643)

### Distinct tuples give unbiased averages

**Remember:** Averaging a symmetric kernel over distinct k-tuples avoids diagonal bias and gives unbiased U-statistics.

*Rules out counterexamples.* Rank \#12475. MSC 62G05 (Nonparametric estimation). arXiv stat.TH. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A U-statistic estimates the mean of a symmetric function of k independent draws. It averages that function over all sets of k distinct sample indices.

**Problem.** For an independent and identically distributed sample of size at least k, the U-statistic is unbiased for that mean whenever the function has finite mean.

**How the definition helps.** Distinct indices give each term k different observations, so each term has the target mean and so does their average (our own). For two observations of variance σ² &gt; 0, averaging ½(Xᵢ − Xⱼ)² over all four ordered pairs gives mean σ²/2, because two pairs repeat an index (our own).

**Wikipedia:** [U-statistic](https://en.wikipedia.org/wiki/U-statistic). It says: “a U-statistic is a class of statistics defined as the average over the application of a given function applied to all tuples of a fixed size.”

**Sources:** none listed.

### Defining multivariate normals by linear projections makes affine closure instant

**Remember:** Calling X multivariate normal iff every linear projection aᵀX is univariate normal makes affine closure instant.

*True by definition.* Rank \#841. MSC 62H05 (Characterization and structure theory for multivariate probability distributions; copulas), 60E05. arXiv math.ST, math.PR. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A random vector X in ℝᵈ is multivariate normal if every scalar linear combination aᵀX (for a ∈ ℝᵈ) has a univariate normal distribution (allowing degenerate point masses of variance 0).

**Problem.** Every affine transformation AX + b and every marginal subvector of a multivariate normal vector is multivariate normal, and the law is uniquely determined by its mean vector and covariance matrix, even when singular.

**How the definition helps.** For any vector c, cᵀ(AX + b) = (Aᵀc)ᵀX + cᵀb is an affine function of a linear combination of X, hence univariate normal immediately (our own). The characteristic function E\[exp(i tᵀX)\] is just a 1D normal characteristic function, avoiding non-invertible covariance densities (our own).

**Wikipedia:** [Multivariate normal distribution](https://en.wikipedia.org/wiki/Multivariate_normal_distribution). It says: “One definition is that a random vector is said to be k-variate normally distributed if every linear combination of its k components has a univariate normal distribution.”

**Sources:**

- T. W. Anderson, An Introduction to Multivariate Statistical Analysis, 3rd ed. (2003)

### Maximizing projected variance reduces PCA to covariance eigenvectors

**Remember:** Choosing orthogonal unit directions of maximal projected variance reduces PCA to eigenvectors of the covariance.

*True by definition.* Rank \#1065. MSC 62H25 (Factor analysis and principal components; correspondence analysis), 62H10. arXiv stat.ME, stat.ML. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Principal component analysis defines successive unit vectors v₁, …, v<sub>k</sub> orthogonal to previous ones that maximize the projected variance vᵀΣv (equivalently minimizing average squared perpendicular reconstruction error).

**Problem.** The principal directions are the top eigenvectors of the covariance matrix Σ, their projected scores are uncorrelated with variances equal to the eigenvalues, and the top k span the optimal rank-k approximation.

**How the definition helps.** Maximizing the Rayleigh quotient vᵀΣv over unit orthogonal vectors directly characterizes the eigenvectors of symmetric Σ by the spectral theorem (our own). By Pythagoras, maximizing projected variance is identical to minimizing perpendicular residual squared distance (our own).

**Wikipedia:** [Principal component analysis](https://en.wikipedia.org/wiki/Principal_component_analysis). It says: “The principal components of a collection of points in a real coordinate space are a sequence of p unit vectors, where the i-th vector is the direction of a line that best fits the data while being orthogonal to the first i−1 vectors.”

**Sources:**

- H. Hotelling, Analysis of a Complex of Statistical Variables into Principal Components, J. Educ. Psychol. 24 (1933) 417–441
- I. T. Jolliffe, Principal Component Analysis, 2nd ed. (2002)

### Maximizing geometric margin turns linear classification into a kernelized QP

**Remember:** Minimizing ½‖w‖² subject to y<sub>i</sub>(wᵀx<sub>i</sub> + b) ≥ 1 yields a convex dual built solely from support-vector kernels.

*True by definition.* Rank \#1709. MSC 62H30 (Classification and discrimination; cluster analysis (statistical aspects)), 68T05. arXiv stat.ML, cs.LG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A hard-margin support vector machine (SVM) seeks a hyperplane wᵀx + b = 0 maximizing the geometric margin 2/‖w‖ separating labeled classes y<sub>i</sub> ∈ {−1, +1}, equivalently minimizing ½‖w‖² subject to y<sub>i</sub>(wᵀx<sub>i</sub> + b) ≥ 1 (with hinge slacks in the soft-margin case).

**Problem.** Strong Lagrange duality yields a unique convex quadratic program whose optimal classifier w = ∑ α<sub>i</sub> y<sub>i</sub> x<sub>i</sub> depends only on boundary support vectors (α<sub>i</sub> &gt; 0) and pairwise inner products ⟨x<sub>i</sub>, x<sub>j</sub>⟩, enabling exact nonlinear classification via positive-definite kernels and margin generalization bounds.

**How the definition helps.** Normalizing the functional margin to 1 turns maximizing 2/‖w‖ into minimizing convex ½‖w‖² with linear constraints; passing to the dual replaces every feature vector x<sub>i</sub> by Gram entries k(x<sub>i</sub>, x<sub>j</sub>) (the kernel trick), while complementary slackness zeroes α<sub>i</sub> for every interior point (our own).

**Wikipedia:** [Support vector machine](https://en.wikipedia.org/wiki/Support_vector_machine). It says: “In addition to performing linear classification, SVMs can efficiently perform non-linear classification using the kernel trick, representing the data only through a set of pairwise similarity comparisons between the original data points using a kernel function, thereby transforming them into coordinates in a higher-dimensional feature space.”

**Sources:**

- C. Cortes and V. Vapnik, Support-Vector Networks, Mach. Learn. 20 (1995) 273–297
- B. Schölkopf and A. J. Smola, Learning with Kernels (2002)

### Directed acyclic parent factorization encodes independence in Bayesian networks

**Remember:** Factoring p(x) = ∏ p(x<sub>v</sub> \| x<sub>pa(v)</sub>) along a DAG equates the local Markov property with global d-separation.

*True by definition.* Rank \#2129. MSC 62H22 (Probabilistic graphical models), 62D20. arXiv stat.ML, cs.AI. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Bayesian network pairs a directed acyclic graph (DAG) G with a joint distribution that factors recursively along parents as p(x₁, …, x<sub>d</sub>) = ∏<sub>v</sub> p(x<sub>v</sub> \| x<sub>pa(v)</sub>).

**Problem.** A distribution factors over a DAG G if and only if it satisfies the local Markov condition (every node is conditionally independent of its non-descendants given its parents), which in turn is equivalent to global d-separation across all graph paths.

**How the definition helps.** Acyclicity permits a topological ordering of vertices so the chain rule of probability simplifies directly to parent conditioning, reducing exponential joint tables to compact local conditional tables (our own). Checking any conditional independence then reduces purely to graphical path-blocking via d-separation (our own).

**Wikipedia:** [Bayesian network](https://en.wikipedia.org/wiki/Bayesian_network), [Causal Markov condition](https://en.wikipedia.org/wiki/Causal_Markov_condition). It says: “In a DAG, this local Markov condition is equivalent to the global Markov condition, which states that d-separations in the graph also correspond to conditional independence relations.”

**Sources:**

- J. Pearl, Probabilistic Reasoning in Intelligent Systems (1988)
- S. L. Lauritzen, Graphical Models (1996)

### Zero entries in the precision matrix encode Gaussian conditional independence

**Remember:** Inverting Σ to Ω = Σ⁻¹ makes Ω<sub>ij</sub> = 0 equivalent to X<sub>i</sub> ⊥ X<sub>j</sub> given all remaining Gaussian coordinates.

*True by definition.* Rank \#3322. MSC 62H05 (Characterization and structure theory for multivariate probability distributions; copulas), 62H22. arXiv math.ST, stat.ML. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a nondegenerate multivariate normal vector X \~ N(μ, Σ), the precision (or concentration) matrix is Ω = Σ⁻¹, which appears directly as the quadratic-form coefficients in the log-density −½(x − μ)ᵀ Ω (x − μ).

**Problem.** In a multivariate Gaussian distribution, coordinates X<sub>i</sub> and X<sub>j</sub> are conditionally independent given all other variables X<sub>−ij</sub> if and only if Ω<sub>ij</sub> = 0, with exact partial correlation ρ<sub>ij · rest</sub> = −Ω<sub>ij</sub> / √(Ω<sub>ii</sub> Ω<sub>jj</sub>).

**How the definition helps.** The Gaussian density factors into a product over pairs whenever cross-terms Ω<sub>ij</sub> x<sub>i</sub> x<sub>j</sub> vanish in the exponent; thus Ω<sub>ij</sub> = 0 kills the (i, j) interaction directly in the joint density, turning conditional independence into simple matrix sparsity (our own).

**Wikipedia:** [Precision (statistics)](https://en.wikipedia.org/wiki/Precision_%28statistics%29). It says: “In statistics, the precision matrix or concentration matrix is the matrix inverse of the covariance matrix or dispersion matrix, P=Σ−1.”

**Sources:**

- A. P. Dempster, Covariance Selection, Biometrics 28 (1972) 157–175
- S. L. Lauritzen, Graphical Models (1996)

### Minimizing within-cluster squared distance forces k-means into Voronoi cells

**Remember:** Minimizing ∑‖x − μ<sub>j</sub>‖² forces Voronoi clusters and mean centers, making Lloyd's steps strictly descend.

*True by definition.* Rank \#4106. MSC 62H30 (Classification and discrimination; cluster analysis (statistical aspects)), 91C20. arXiv stat.ML, cs.LG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The k-means clustering objective partitions observations x₁, …, x<sub>n</sub> ∈ ℝ<sup>d</sup> into k clusters C₁, …, C<sub>k</sub> with centers μ₁, …, μ<sub>k</sub> minimizing total within-cluster squared Euclidean distance ∑<sub>j=1</sub><sup>k</sup> ∑<sub>x<sub>i</sub> ∈ C<sub>j</sub></sub> ‖x<sub>i</sub> − μ<sub>j</sub>‖².

**Problem.** In any optimal partition, each point belongs to its nearest center (forming a convex Voronoi tessellation) and each center equals its cluster mean, guaranteeing that alternating assignment and mean updates (Lloyd's algorithm) monotonically decreases the objective to a local minimum in finite steps.

**How the definition helps.** Holding centers fixed makes nearest-center assignment optimal point by point, while holding assignments fixed makes the sample mean the unique minimizer of squared Euclidean distance in each cluster (our own). Global optimization over all partitions remains NP-hard, making initialization crucial (our own).

**Wikipedia:** [K-means clustering](https://en.wikipedia.org/wiki/K-means_clustering). It says: “k-means clustering is a method of vector quantization, originally from signal processing, that aims to partition n observations into k clusters in which each observation belongs to the cluster with the nearest mean (cluster centers or cluster centroid). This results in a partitioning of the data space into Voronoi cells.”

**Sources:**

- S. P. Lloyd, Least Squares Quantization in PCM, IEEE Trans. Inform. Theory 28 (1982 \[1957\]) 129–137
- J. MacQueen, Some Methods for Classification and Analysis of Multivariate Observations, Proc. 5th Berkeley Symp. (1967) 281–297

### Scaled Mahalanobis distance gives Hotelling's T² an exact affine-invariant F law

**Remember:** Forming T² = n(X̄ − μ₀)ᵀ S⁻¹ (X̄ − μ₀) cancels unknown Σ, yielding an exact F<sub>p, n−p</sub> multivariate mean test.

*True by definition.* Rank \#4847. MSC 62H10 (Multivariate distribution of statistics), 62H15. arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For n i.i.d. observations from N<sub>p</sub>(μ, Σ) with sample mean X̄ and sample covariance S, Hotelling's T² statistic is T² = n (X̄ − μ₀)ᵀ S⁻¹ (X̄ − μ₀), generalizing the squared univariate Student t-statistic to p dimensions.

**Problem.** Under H₀ : μ = μ₀, ((n − p)/(p(n − 1))) T² follows an exact F<sub>p, n−p</sub> distribution free of Σ, and T² is the exact likelihood-ratio test and uniformly most powerful invariant test for a multivariate normal mean.

**How the definition helps.** Because (X̄ − μ₀)ᵀ S⁻¹ (X̄ − μ₀) is invariant under every nonsingular linear map A ∈ GL(p), whitening by Σ<sup>-1/2</sup> reduces Σ to I<sub>p</sub> in one line, where Wishart–normal independence decomposes T² into the ratio of a χ²<sub>p</sub> and an independent χ²<sub>n−p</sub> variable (our own).

**Wikipedia:** [Hotelling's T-squared distribution](https://en.wikipedia.org/wiki/Hotelling%27s_T-squared_distribution). It says: “The Hotelling's t-squared statistic (t2) is a generalization of Student's t-statistic that is used in multivariate hypothesis testing.”

**Sources:**

- H. Hotelling, The Generalization of Student's Ratio, Ann. Math. Statist. 2 (1931) 360–378
- T. W. Anderson, An Introduction to Multivariate Statistical Analysis, 3rd ed. (2003)

### Maximizing linear correlation reduces CCA to whitened cross-covariance SVD

**Remember:** Whitening X and Y reduces maximizing Corr(aᵀX, bᵀY) to the singular values of Σ<sub>XX</sub><sup>-1/2</sup> Σ<sub>XY</sub> Σ<sub>YY</sub><sup>-1/2</sup>.

*True by definition.* Rank \#4875. MSC 62H20 (Measures of association (correlation, canonical correlation, etc.)). arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Given random vectors X ∈ ℝ<sup>p</sup> and Y ∈ ℝ<sup>q</sup>, canonical correlation analysis (CCA) sequentially seeks unit-variance linear combinations U<sub>k</sub> = a<sub>k</sub>ᵀ X and V<sub>k</sub> = b<sub>k</sub>ᵀ Y uncorrelated with earlier pairs that maximize Corr(U<sub>k</sub>, V<sub>k</sub>).

**Problem.** Hotelling's CCA theorem proves that the canonical correlations ρ₁ ≥ ⋯ ≥ ρ<sub>r</sub> are the singular values of Σ<sub>XX</sub><sup>-1/2</sup> Σ<sub>XY</sub> Σ<sub>YY</sub><sup>-1/2</sup>, are invariant under separate nonsingular linear transforms of X and Y, and subsume multiple regression, MANOVA, and LDA as special cases.

**How the definition helps.** Changing coordinates to u = Σ<sub>XX</sub><sup>1/2</sup> a and v = Σ<sub>YY</sub><sup>1/2</sup> b turns the unit-variance constraints into unit spheres ‖u‖ = ‖v‖ = 1, where maximizing uᵀ (Σ<sub>XX</sub><sup>-1/2</sup> Σ<sub>XY</sub> Σ<sub>YY</sub><sup>-1/2</sup>) v is literally the singular value decomposition (our own).

**Wikipedia:** [Canonical correlation](https://en.wikipedia.org/wiki/Canonical_correlation). It says: “If we have two vectors X = (X1, ..., Xn) and Y = (Y1, ..., Ym) of random variables, and there are correlations among the variables, then canonical-correlation analysis will find linear combinations of X and Y that have a maximum correlation with each other.”

**Sources:**

- H. Hotelling, Relations Between Two Sets of Variates, Biometrika 28 (1936) 321–377

### Latent factor loadings split covariance into low-rank plus diagonal unique error

**Remember:** Modeling X = μ + ΛF + ε with diagonal Cov(ε) = Ψ splits Σ = ΛΛᵀ + Ψ into shared factors and unique noise.

*True by definition.* Rank \#5768. MSC 62H25 (Factor analysis and principal components; correspondence analysis). arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The k-factor model represents observed variables as X = μ + Λ F + ε, where F ∈ ℝ<sup>k</sup> are uncorrelated unit-variance latent common factors, Λ is the p × k loading matrix, and ε has diagonal covariance Ψ of unique variances.

**Problem.** The covariance matrix decomposes cleanly as Σ = Λ Λᵀ + Ψ—capturing all off-diagonal cross-correlations inside a rank-k matrix—and is identifiable up to orthogonal factor rotations Λ ↦ Λ Q (QᵀQ = I<sub>k</sub>) once Ψ is fixed.

**How the definition helps.** Isolating idiosyncratic noise into a diagonal matrix Ψ lets factor analysis explain covariances rather than total variances (unlike PCA), making maximum likelihood factor loadings invariant to rescaling individual variables (our own). Rotational invariance ΛQ(ΛQ)ᵀ = ΛΛᵀ creates the classic factor-rotation interpretability problem (our own).

**Wikipedia:** [Factor analysis](https://en.wikipedia.org/wiki/Factor_analysis). It says: “The observed variables are modelled as linear combinations of the potential factors plus "error" terms, hence factor analysis can be thought of as a special case of errors-in-variables models.”

**Sources:**

- C. Spearman, 'General Intelligence,' Objectively Determined and Measured, Amer. J. Psychol. 15 (1904) 201–293
- T. W. Anderson and H. Rubin, Statistical Inference in Factor Analysis, Proc. 3rd Berkeley Symp. (1956) 111–150

### Comparing between- and within-group scatter matrices generalizes ANOVA to MANOVA

**Remember:** Replacing scalar sums of squares by matrices H and E reduces multivariate group comparison to eigenvalues of E⁻¹H.

*True by definition.* Rank \#7599. MSC 62H15 (Hypothesis testing in multivariate analysis), 62J10. arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Multivariate analysis of variance (MANOVA) partitions the total p × p sum-of-squares-and-cross-products matrix T = H + E into between-group hypothesis scatter H and within-group error scatter E to test equality of group mean vectors μ₁ = ⋯ = μ<sub>g</sub>.

**Problem.** Every affine-invariant MANOVA test—Wilks' lambda ∏(1 + λ<sub>i</sub>)⁻¹, Pillai's trace ∑ λ<sub>i</sub>/(1 + λ<sub>i</sub>), Hotelling–Lawley trace ∑ λ<sub>i</sub>, and Roy's largest root λ₁—is an explicit function of the eigenvalues λ<sub>i</sub> of E⁻¹H, detecting correlated group shifts that separate univariate ANOVAs miss.

**How the definition helps.** Lifting scalar sums of squares to outer-product matrices preserves cross-response correlations, and requiring invariance under nonsingular linear transformations Y ↦ YA forces every test statistic to depend on (H, E) solely through the generalized eigenvalues of H v = λ E v (our own).

**Wikipedia:** [Multivariate analysis of variance](https://en.wikipedia.org/wiki/Multivariate_analysis_of_variance). It says: “In statistics, multivariate analysis of variance (MANOVA) is a procedure for comparing multivariate sample means. As a multivariate procedure, it is used when there are two or more dependent variables”

**Sources:**

- S. N. Roy, On a Heuristic Method of Test Construction and Its Use in Multivariate Analysis, Ann. Math. Statist. 24 (1953) 220–238
- T. W. Anderson, An Introduction to Multivariate Statistical Analysis, 3rd ed. (2003)

### Correlating projected residuals isolates direct association via partial correlation

**Remember:** Correlating residuals after regressing out Z removes linear bias and equals Gaussian conditional correlation.

*True by definition.* Rank \#9366. MSC 62H20 (Measures of association (correlation, canonical correlation, etc.)), 62J05. arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The partial correlation ρ<sub>XY·Z</sub> between X and Y controlling for a vector Z is the Pearson correlation between the linear regression residuals e<sub>X</sub> = X − Proj<sub>Z</sub>(X) and e<sub>Y</sub> = Y − Proj<sub>Z</sub>(Y).

**Problem.** Partial correlation lies in \[−1, 1\], removes all linear confounding induced by Z, satisfies the exact recursion ρ<sub>XY·Z</sub> = (ρ<sub>XY</sub> − ρ<sub>XZ</sub>ρ<sub>YZ</sub>)/√((1 − ρ<sub>XZ</sub>²)(1 − ρ<sub>YZ</sub>²)), and coincides with the exact conditional correlation for multivariate normal and elliptical distributions.

**How the definition helps.** Projecting both X and Y onto the orthogonal complement of span(1, Z) strips out every linear path through Z before taking their inner product (our own). In a joint Gaussian law, the linear projection equals the conditional expectation, making ρ<sub>XY·Z</sub> = −Ω<sub>XY</sub>/√(Ω<sub>XX</sub>Ω<sub>YY</sub>) directly (our own).

**Wikipedia:** [Partial correlation](https://en.wikipedia.org/wiki/Partial_correlation). It says: “The partial correlation coincides with the conditional correlation if the random variables are jointly distributed as the multivariate normal, other elliptical, multivariate hypergeometric, multivariate negative hypergeometric, multinomial, or Dirichlet distribution, but not in general otherwise.”

**Sources:**

- G. U. Yule, On the Theory of Correlation for Any Number of Variables, Treated by a New System of Notation, Proc. R. Soc. A 79 (1907) 182–193

### Cosine concentration defines the von Mises circular analogue of the normal law

**Remember:** Putting f(θ) ∝ exp(κ cos(θ − μ)) makes the sample mean direction the exact MLE and maximizes entropy on the circle.

*True by definition.* Rank \#10126. MSC 62H11 (Directional data; spatial statistics), 62E10. arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The von Mises distribution on the circle \[−π, π) has density f(θ; μ, κ) = exp(κ cos(θ − μ)) / (2π I₀(κ)), where μ is the mean direction, κ ≥ 0 is concentration, and I₀ is the modified Bessel function.

**Problem.** The von Mises law is the unique maximum-entropy circular distribution with given first trigonometric moment (E\[cos θ\], E\[sin θ\]), forms an exponential family whose MLE of μ is the exact circular mean angle atan2(∑ sin θ<sub>i</sub>, ∑ cos θ<sub>i</sub>), and limits to Uniform at κ = 0 and Normal(μ, κ⁻¹) as κ → ∞.

**How the definition helps.** Writing cos(θ − μ) = cos μ cos θ + sin μ sin θ embeds the circle into ℝ² as an exponential family with sufficient statistic (∑ cos θ<sub>i</sub>, ∑ sin θ<sub>i</sub>), so maximizing log-likelihood aligns the unit vector (cos μ, sin μ) directly with the resultant vector sum (our own).

**Wikipedia:** [Von Mises distribution](https://en.wikipedia.org/wiki/Von_Mises_distribution). It says: “The von Mises distribution is the maximum entropy distribution for circular data when the real and imaginary parts of the first circular moment are specified.”

**Sources:**

- R. von Mises, Über die 'Ganzzahligkeit' der Atomgewichte und verwandte Fragen, Phys. Z. 19 (1918) 490–500
- K. V. Mardia and P. E. Jupp, Directional Statistics (2000)

### Additive log-expected counts turn multiway table independence into linear spaces

**Remember:** Writing log μ<sub>ijk</sub> as main plus interaction terms turns multiway table independence into Poisson GLM subspaces.

*True by definition.* Rank \#10155. MSC 62H17 (Contingency tables), 62J12. arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A hierarchical log-linear model for a multiway contingency table expresses log expected cell counts log μ<sub>ijk…</sub> as a sum of main effects and interaction terms, where omitting an interaction term encodes conditional independence.

**Problem.** Log-linear models belong to the Poisson exponential family whose minimal sufficient statistics are precisely the marginal subtables of included interactions, making MLEs match those observed marginals exactly (Birch's theorem).

**How the definition helps.** Taking logarithms converts multiplicative factorization of independent cell probabilities into additive linear subspaces, immediately linking multiway contingency tables to Poisson GLMs and undirected graphical models (our own). Setting the score to zero equates expected and observed marginal tables directly (our own).

**Wikipedia:** [Log-linear analysis](https://en.wikipedia.org/wiki/Log-linear_analysis). It says: “Log-linear analysis is a technique used in statistics to examine the relationship between more than two categorical variables. The technique is used for both hypothesis testing and model building.”

**Sources:**

- M. W. Birch, Maximum Likelihood in Three-Way Contingency Tables, J. Roy. Statist. Soc. B 25 (1963) 220–233
- Y. M. M. Bishop, S. E. Fienberg, and P. W. Holland, Discrete Multivariate Analysis (1975)

### Neighbor-weighted cross-products make Moran's I test spatial autocorrelation directly

**Remember:** The weighted Rayleigh quotient (N/S₀)(zᵀWz)/(zᵀz) turns any spatial graph W into a scale-free correlation test.

*True by definition.* Rank \#10706. MSC 62H11 (Directional data; spatial statistics), 62M30. arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given observations x₁, …, x<sub>N</sub> with deviations z<sub>i</sub> = x<sub>i</sub> − x̄ and spatial weight matrix W = (w<sub>ij</sub>) summing to S₀ = ∑<sub>i,j</sub> w<sub>ij</sub>, Moran's I is I = (N / S₀) · (zᵀ W z) / (zᵀ z).

**Problem.** Moran's I is invariant to affine shifts of x, has exact null expectation E\[I\] = −1/(N − 1) under random spatial permutation (or Gaussian independence), and detects spatial clustering (I &gt; E\[I\]) versus spatial repulsion (I &lt; E\[I\]) on arbitrary graphs.

**How the definition helps.** Expressing spatial correlation as a normalized quadratic form zᵀWz / zᵀz cancels location and scale while letting exact permutation moments follow algebraically from traces of W and W² (our own). Bounding the spectrum of W also bounds the extreme values of I directly via the Rayleigh quotient (our own).

**Wikipedia:** [Moran's I](https://en.wikipedia.org/wiki/Moran%27s_I). It says: “In statistics, Moran's I is a measure of spatial autocorrelation developed by Patrick Alfred Pierce Moran. Spatial autocorrelation is characterized by a correlation in a signal among nearby locations in space.”

**Sources:**

- P. A. P. Moran, Notes on Continuous Stochastic Phenomena, Biometrika 37 (1950) 17–23
- N. A. C. Cressie, Statistics for Spatial Data, rev. ed. (1993)

### Between-to-within variance ratio solves linear classification in closed form

**Remember:** Maximizing (wᵀ(μ₁ − μ₀))² / (wᵀΣ<sub>W</sub> w) solves linear discriminant analysis in closed form via Σ<sub>W</sub>⁻¹(μ₁ − μ₀).

*True by definition.* Rank \#11289. MSC 62H30 (Classification and discrimination; cluster analysis (statistical aspects)). arXiv stat.ML, stat.ME. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Fisher's linear discriminant seeks the projection vector w maximizing the separation ratio (wᵀ(μ₁ − μ₀))² / (wᵀΣ<sub>W</sub> w) of squared projected mean difference to within-class variance.

**Problem.** For invertible within-class covariance Σ<sub>W</sub>, the maximizing direction is unique up to scale: w ∝ Σ<sub>W</sub>⁻¹(μ₁ − μ₀), coinciding with the Bayes-optimal classifier for homoscedastic Gaussian classes.

**How the definition helps.** Writing u = Σ<sub>W</sub>¹/²w turns the ratio into (uᵀΣ<sub>W</sub>⁻¹/²(μ₁ − μ₀))² / ‖u‖², which Cauchy–Schwarz maximizes directly at u ∝ Σ<sub>W</sub>⁻¹/²(μ₁ − μ₀) (our own). Multiplying by Σ<sub>W</sub>⁻¹/² recovers w ∝ Σ<sub>W</sub>⁻¹(μ₁ − μ₀) without iterative optimization (our own).

**Wikipedia:** [Linear discriminant analysis](https://en.wikipedia.org/wiki/Linear_discriminant_analysis). It says: “Fisher defined the separation between these two distributions to be the ratio of the variance between the classes to the variance within the classes”

**Sources:**

- R. A. Fisher, The Use of Multiple Measurements in Taxonomic Problems, Ann. Eugenics 7 (1936) 179–188

### Soft membership weights turn hard clustering into smooth fuzzy c-means updates

**Remember:** Relaxing binary cluster labels to u<sub>ij</sub> ∈ \[0, 1\] with fuzzifier m &gt; 1 yields closed-form alternating updates.

*True by definition.* Rank \#11697. MSC 62H86 (Multivariate analysis and fuzziness), 62H30. arXiv stat.ML, cs.LG. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Fuzzy c-means minimizes ∑<sub>i</sub> ∑j u{ij}<sup>m</sup> ‖x<sub>i</sub> − c<sub>j</sub>‖² over cluster centers c<sub>j</sub> and soft memberships u<sub>ij</sub> ∈ \[0, 1\] satisfying ∑j u{ij} = 1, with fuzzifier exponent m &gt; 1 (reducing to hard k-means as m ↓ 1).

**Problem.** Relaxing discrete {0, 1} assignments to the simplex makes each alternating subproblem strictly convex with closed-form updates c<sub>j</sub> = ∑ u<sub>ij</sub><sup>m</sup> x<sub>i</sub> / ∑ u<sub>ij</sub><sup>m</sup> and u<sub>ij</sub> ∝ ‖x<sub>i</sub> − c<sub>j</sub>‖<sup>−2/(m−1)</sup>, converging monotonically to a stationary point.

**How the definition helps.** Raising memberships to power m &gt; 1 prevents degenerate corner solutions while keeping the Lagrangian equations explicitly solvable for both centers and soft weights in one line, smoothly capturing points that straddle overlapping clusters (our own).

**Wikipedia:** [Fuzzy clustering](https://en.wikipedia.org/wiki/Fuzzy_clustering). It says: “Fuzzy clustering (also referred to as soft clustering or soft k-means) is a form of clustering in which each data point can belong to more than one cluster.”

**Sources:**

- J. C. Dunn, A Fuzzy Relative of the ISODATA Process and Its Use in Detecting Compact Well-Separated Clusters, J. Cybernet. 3 (1973) 32–57
- J. C. Bezdek, Pattern Recognition with Fuzzy Objective Function Algorithms (1981)

### Covariance whitening makes Mahalanobis distance affine-invariant

**Remember:** Measuring squared distance as (x − μ)ᵀΣ⁻¹(x − μ) whitens correlations and stays invariant under affine maps.

*True by definition.* Rank \#12669. MSC 62H10 (Multivariate distribution of statistics), 62H30, 97C40. arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a distribution with mean μ and positive definite covariance Σ, the Mahalanobis distance of x from μ is √((x − μ)ᵀΣ⁻¹(x − μ)), the Euclidean norm of the whitened vector Σ⁻¹/²(x − μ).

**Problem.** Mahalanobis distance is invariant under every invertible affine transformation x ↦ Ax + b, and for multivariate normal X its square follows χ²(d).

**How the definition helps.** Under x ↦ Ax + b, the mean shifts to Aμ + b and covariance becomes AΣAᵀ, so A and A⁻¹ cancel inside (A(x − μ))ᵀ(AΣAᵀ)⁻¹A(x − μ) (our own). In whitened coordinates, Σ⁻¹/²(X − μ) is standard normal, so its squared norm is χ²(d) (our own).

**Wikipedia:** [Mahalanobis distance](https://en.wikipedia.org/wiki/Mahalanobis_distance). It says: “If each of these axes is re-scaled to have unit variance, and whitened to be uncorrelated, then the Mahalanobis distance corresponds to standard Euclidean distance in the transformed space. The Mahalanobis distance is thus unitless, scale-invariant, and takes into account the correlations of the data set.”

**Sources:**

- P. C. Mahalanobis, On the Generalised Distance in Statistics, Proc. Natl. Inst. Sci. India 2 (1936) 49–55

### Normalized gamma variables make Dirichlet laws closed under merging coordinates

**Remember:** Normalizing independent unit-scale gammas makes Dirichlet laws closed under merging coordinates.

*True by definition.* Rank \#13147. MSC 62H05 (Characterization and structure theory for multivariate probability distributions; copulas), 62E15. arXiv math.ST, math.PR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Take independent gamma variables Y₁, …, Yₖ with positive shapes α₁, …, αₖ and common scale 1. The Dirichlet law with these parameters is the distribution of (Y₁/S, …, Yₖ/S), where S is their sum.

**Problem.** For a Dirichlet vector with at least three coordinates, merge two distinct coordinates Xᵢ and Xⱼ by summing them. The result is Dirichlet, with their two shape parameters replaced by αᵢ + αⱼ.

**How the definition helps.** Merging Xᵢ and Xⱼ gives (Yᵢ + Yⱼ)/S, with the same total S (our own). A sum of independent gamma variables with scale 1 is gamma with the added shape (our own). It stays independent of the other Y’s, so the merged vector is Dirichlet (our own).

**Wikipedia:** [Dirichlet distribution](https://en.wikipedia.org/wiki/Dirichlet_distribution). It says: “This aggregation property may be used to derive the marginal distribution of Xᵢ mentioned above.”

**Sources:** none listed.

### An orthogonal fit gives the least variable linear unbiased estimate

**Remember:** Projecting y orthogonally onto the column span makes OLS minimum variance among linear unbiased fits.

*True by definition.* Rank \#671. MSC 62J05 (Linear regression; mixed models), 62F10, 93E24. arXiv math.ST. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The least squares fit projects the response onto the span of the predictor columns, leaving an error vector perpendicular to that span.

**Problem.** Take fixed, linearly independent predictor columns and uncorrelated, zero-mean errors of common variance. For each linear combination of coefficients, least squares has minimum variance among linear unbiased estimators.

**How the definition helps.** Each least squares estimate of a coefficient combination is the response dotted with a weight vector in the predictor span (our own). Any other linear unbiased estimate of the same combination uses those weights plus extra weights perpendicular to the predictor span (our own). With uncorrelated errors of common variance σ², the variance is σ² times the squared length of the weights (our own). Pythagoras shows that perpendicular extra weights can only add length (our own).

**Wikipedia:** [Gauss–Markov theorem](https://en.wikipedia.org/wiki/Gauss%E2%80%93Markov_theorem). It says: “The main idea of the proof is that the least-squares estimator is uncorrelated with every linear unbiased estimator of zero”

**Sources:** none listed.

### Expected false discovery proportion scales multiple testing to high dimensions

**Remember:** Controlling expected false-discovery share E\[V/max(R,1)\] instead of FWER scales power to thousands of tests.

*Makes the theorem clean to state or prove.* Rank \#1731. MSC 62J15 (Paired and multiple comparisons; multiple testing), 62F03. arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** For m simultaneous tests with V false rejections among R total rejections, the false discovery rate is FDR = E\[V / max(R, 1)\], the expected proportion of rejected hypotheses that are true nulls.

**Problem.** Under independent null p-values, the Benjamini–Hochberg step-up rule—rejecting up to the largest k with p\_(k) ≤ (k/m)q—guarantees FDR ≤ (m₀/m)q ≤ q while retaining far higher power than Bonferroni.

**How the definition helps.** Relaxing the rigid demand P(V ≥ 1) ≤ q to an expected ratio allows the rejection threshold (k/m)q to grow linearly with the number of discoveries k (our own). The proof bounds each null's contribution to V/R by conditioning on the remaining p-values (our own).

**Wikipedia:** [False discovery rate](https://en.wikipedia.org/wiki/False_discovery_rate). It says: “FDR-controlling procedures are designed to control the FDR, which is the expected proportion of "discoveries" (rejected null hypotheses) that are false (incorrect rejections of the null).”

**Sources:**

- Y. Benjamini and Y. Hochberg, Controlling the False Discovery Rate: A Practical and Powerful Approach to Multiple Testing, J. Roy. Statist. Soc. B 57 (1995) 289–300

### Orthogonal sums of squares are independent

**Remember:** Projecting a Gaussian vector onto orthogonal subspaces gives independent chi-squared sums of squares.

*Rules out counterexamples.* Rank \#2647. MSC 62J10 (Analysis of variance and covariance (ANOVA)). arXiv math.ST. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Orthogonal sums of squares are the squared lengths of the projections of one observation vector onto mutually orthogonal subspaces of positive dimension.

**Problem.** For a centered Gaussian vector with covariance σ²I and σ &gt; 0, orthogonal sums of squares are independent. Each sum divided by σ² has the chi-squared law whose degrees of freedom equal the subspace dimension.

**How the definition helps.** Each sum uses its own group of coordinates in an orthonormal basis that combines bases of the subspaces. Covariance σ²I makes these coordinates independent centered normal variables of variance σ², which gives independence and the chi-squared laws (our own). Using the same line twice gives identical nonconstant sums, which are not independent (our own counterexample).

**Wikipedia:** [Cochran's theorem](https://en.wikipedia.org/wiki/Cochran%27s_theorem). It says: “Cochran's theorem then states that Q₁ and Q₂ are independent, with chi-squared distributions with n − 1 and 1 degree of freedom respectively.”

**Sources:** none listed.

### Adding an L₂ penalty makes collinear normal equations strictly invertible

**Remember:** Adding λ‖β‖₂² shifts every eigenvalue of XᵀX up by λ &gt; 0, making collinear normal equations uniquely invertible.

*True by definition.* Rank \#4133. MSC 62J07 (Ridge regression; shrinkage estimators (Lasso)), 62J05. arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For penalty λ &gt; 0, ridge regression minimizes the penalized sum of squares ‖y − Xβ‖₂² + λ‖β‖₂², yielding the closed-form estimator β̂\_λ = (XᵀX + λI)⁻¹Xᵀy.

**Problem.** Even when X has rank deficiency or more predictors than observations, XᵀX + λI is strictly positive definite for all λ &gt; 0, and there always exists λ &gt; 0 with strictly smaller mean squared error than OLS.

**How the definition helps.** Because XᵀX is positive semidefinite, adding λI shifts every eigenvalue from σ<sub>j</sub>² ≥ 0 to σ<sub>j</sub>² + λ &gt; 0, guaranteeing invertibility and shrinking noisy small-eigenvalue directions (our own). Near λ = 0, squared bias grows as O(λ²) while variance drops linearly in λ, guaranteeing an MSE improvement (our own).

**Wikipedia:** [Ridge regression](https://en.wikipedia.org/wiki/Ridge_regression). It says: “Ridge regression was developed as a possible solution to the imprecision of least square estimators when linear regression models have some multicollinear (highly correlated) independent variables—by creating a ridge regression estimator (RR).”

**Sources:**

- A. E. Hoerl and R. W. Kennard, Ridge Regression: Biased Estimation for Nonorthogonal Problems, Technometrics 12 (1970) 55–67

### Step-down Holm–Bonferroni thresholds beat Bonferroni while keeping FWER ≤ α

**Remember:** Comparing sorted p\_(k) against α/(m + 1 − k) keeps union-bound FWER ≤ α under any dependence with more power.

*True by definition.* Rank \#4911. MSC 62J15 (Paired and multiple comparisons; multiple testing). arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Given m p-values sorted as p\_(1) ≤ ⋯ ≤ p\_(m), the Holm–Bonferroni step-down method rejects H\_(1), …, H\_(k−1) up to the first index k with p\_(k) &gt; α / (m + 1 − k), strictly relaxing Bonferroni's flat cutoff α/m.

**Problem.** Holm–Bonferroni controls the family-wise error rate FWER = P(any false rejection) ≤ α under arbitrary dependence among tests while being uniformly at least as powerful as Bonferroni.

**How the definition helps.** Let m₀ ≤ m be the true null count and k\* the first true null in the sorted list; at most m − m₀ false nulls precede it, so k\* ≤ m − m₀ + 1 and its threshold α/(m + 1 − k\*) is at most α/m₀ (our own). A single union bound over the m₀ true nulls then bounds the chance that any true null crosses α/m₀ by m₀(α/m₀) = α (our own).

**Wikipedia:** [Holm–Bonferroni method](https://en.wikipedia.org/wiki/Holm%E2%80%93Bonferroni_method), [Bonferroni correction](https://en.wikipedia.org/wiki/Bonferroni_correction). It says: “It is intended to control the family-wise error rate (FWER) and offers a simple test uniformly more powerful than the Bonferroni correction.”

**Sources:**

- S. Holm, A Simple Sequentially Rejective Multiple Test Procedure, Scand. J. Statist. 6 (1979) 65–70

### Jacobian linearization solves nonlinear least squares via iterated Gauss–Newton steps

**Remember:** Linearizing f(x<sub>i</sub>; θ) by Jacobian J solves nonlinear least squares via OLS steps with variance σ²(JᵀJ)⁻¹.

*True by definition.* Rank \#5793. MSC 62J02 (General nonlinear regression), 65K10. arXiv stat.ME, math.NA. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** Nonlinear least squares estimates θ ∈ ℝ<sup>p</sup> in Y<sub>i</sub> = f(x<sub>i</sub>; θ) + ε<sub>i</sub> by minimizing ∑ (Y<sub>i</sub> − f(x<sub>i</sub>; θ))². Starting from θ<sup>(k)</sup>, the Gauss–Newton step replaces f by its tangent approximation f(θ<sup>(k)</sup>) + J<sub>k</sub>(θ − θ<sup>(k)</sup>) and solves the resulting linear least squares problem.

**Problem.** Near a regular true parameter θ₀ with full-rank Jacobian J(θ₀), the nonlinear least squares estimator is consistent and asymptotically normal with covariance σ²(J(θ₀)ᵀ J(θ₀))⁻¹, and Gauss–Newton converges rapidly without computing second derivatives.

**How the definition helps.** Replacing the nonlinear response surface locally by its tangent plane maps the problem straight back into linear regression geometry: JᵀJ approximates the Hessian positively whenever residuals are small, giving both a descent direction and the exact asymptotic Fisher-type covariance (our own). Damping JᵀJ + λI yields Levenberg–Marquardt when J is ill-conditioned (our own).

**Wikipedia:** [Gauss–Newton algorithm](https://en.wikipedia.org/wiki/Gauss%E2%80%93Newton_algorithm), [Non-linear least squares](https://en.wikipedia.org/wiki/Non-linear_least_squares). It says: “Non-linear least squares is the form of least squares analysis used to fit a set of m observations with a model that is non-linear in n unknown parameters (m ≥ n). It is used in some forms of nonlinear regression. The basis of the method is to approximate the model by a linear one and to refine the parameters by successive iterations.”

**Sources:**

- D. M. Bates and D. G. Watts, Nonlinear Regression Analysis and Its Applications (1988)
- G. A. F. Seber and C. J. Wild, Nonlinear Regression (1989)

### Twice the saturated log-likelihood gap generalizes RSS to GLM deviance

**Remember:** Defining D = 2φ\[ℓ<sub>sat</sub> − ℓ(μ̂)\] turns Gaussian RSS into a KL-based goodness-of-fit statistic for every GLM.

*True by definition.* Rank \#5821. MSC 62J12 (Generalized linear models (logistic models)). arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In a generalized linear model with dispersion φ, the deviance of fitted means μ̂ is D(y; μ̂) = 2φ \[ℓ(y; y) − ℓ(μ̂; y)\], twice the log-likelihood gap between the saturated model (one parameter per observation) and the fitted model.

**Problem.** Deviance equals the ordinary residual sum of squares ∑ (y<sub>i</sub> − μ̂<sub>i</sub>)² for Gaussian models, equals twice the Kullback–Leibler divergence between saturated and fitted laws, and makes nested GLM comparisons D₀ − D₁ = −2 log Λ asymptotically φ χ²<sub>d</sub>.

**How the definition helps.** Anchoring every model against the same saturated ceiling ℓ(y; y) makes nested model differences D₀ − D₁ cancel the saturated term identically into the exact likelihood ratio, generalizing ANOVA sum-of-squares tables seamlessly to logistic, Poisson, and gamma regression (our own).

**Wikipedia:** [Deviance (statistics)](https://en.wikipedia.org/wiki/Deviance_%28statistics%29). It says: “In statistics, deviance is a goodness-of-fit statistic for a statistical model; it is often used for statistical hypothesis testing. It is a generalization of the idea of using the sum of squares of residuals (SSR) in ordinary least squares to cases where model-fitting is achieved by maximum likelihood.”

**Sources:**

- J. A. Nelder and R. W. M. Wedderburn, Generalized Linear Models, J. Roy. Statist. Soc. A 135 (1972) 370–384
- P. McCullagh and J. A. Nelder, Generalized Linear Models, 2nd ed. (1989)

### Counting residual directions gives an unbiased estimate of error variance

**Remember:** Projecting errors onto the (n − p)-dimensional orthogonal complement makes RSS/(n − p) unbiased for σ².

*True by definition. Confidence: medium.* Rank \#6599. MSC 62J05 (Linear regression; mixed models), 62F10. arXiv math.ST. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For n observations and a predictor span of dimension p, the residual degrees of freedom are n − p. This is the dimension of the space perpendicular to the predictor span.

**Problem.** In a fixed design, suppose the mean response lies in the predictor span of dimension p &lt; n, where n counts observations. With uncorrelated errors of common variance, dividing the residual sum of squares by n − p estimates that variance without bias.

**How the definition helps.** Because the mean response lies in the span, the residual is the error’s part in the perpendicular directions (our own). Its squared length is a sum of n − p squared coordinates in an orthonormal basis of those directions (our own). Each such coordinate has mean square equal to the error variance, because the errors are uncorrelated with common variance (our own). Summing over the n − p directions gives the expected residual sum of squares, so n − p is the right divisor (our own).

**Wikipedia:** [Ordinary least squares](https://en.wikipedia.org/wiki/Ordinary_least_squares). It says: “The denominator, n−p, is the statistical degrees of freedom.”

**Sources:** none listed.

### Projecting out other predictors preserves the selected regression coefficient

**Remember:** Projecting out other predictors turns a multiple regression coefficient into a simple regression of residuals.

*True by definition.* Rank \#8585. MSC 62J05 (Linear regression; mixed models), 62F10. arXiv math.ST. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Partialling out the other predictors from a variable replaces it by its least squares residual on them, the part perpendicular to their span. The response residual and the predictor residual are the results for the response and for the selected predictor.

**Problem.** Fit the response by least squares on linearly independent predictor columns. The selected predictor’s coefficient equals the slope from fitting the response residual to the predictor residual through the origin (our own).

**How the definition helps.** The selected predictor’s residual is perpendicular to every other predictor and to the full fit’s residual, so projecting the response onto it sees only the selected coefficient (our own). That projection is the slope through the origin, which therefore equals the selected coefficient (our own).

**Paper or page:** [A First Course in Causal Inference](https://arxiv.org/abs/2305.18793v2). It says: “The coefficient of x₁ in the OLS fit of y on (x₁, x₂, …, xₚ) equals the coefficient of x̃₁ in the OLS fit of y or ỹ on x̃₁”

**Sources:**

- [Frisch and Waugh (1933), Partial Time Regressions as Compared with Individual Trends](https://doi.org/10.2307/1907330)
- [Lovell (1963), Seasonal Adjustment of Economic Time Series and Multiple Regression Analysis](https://doi.org/10.1080/01621459.1963.10480682)

### Studentized range quantiles give exact simultaneous bands for all pairwise means

**Remember:** Bounding max \|Ȳ<sub>i</sub> − Ȳj\|/SE by studentized range q{k, ν, α} covers every pairwise mean gap at exact level 1 − α.

*True by definition.* Rank \#9391. MSC 62J15 (Paired and multiple comparisons; multiple testing), 62J10. arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Tukey's honestly significant difference (HSD) procedure forms simultaneous confidence intervals (Ȳ<sub>i</sub> − Ȳj) ± (q{k, ν, α}/√2) s √(2/n) using the upper α-quantile of the studentized range Q = (max<sub>i</sub> Z<sub>i</sub> − min<sub>i</sub> Z<sub>i</sub>) / √(V/ν).

**Problem.** For balanced normal groups with common variance, Tukey's range test controls the exact family-wise error rate at α across all C(k, 2) pairwise mean comparisons simultaneously, yielding strictly tighter intervals than Bonferroni or Scheffé for pairwise contrasts.

**How the definition helps.** All C(k, 2) pairwise differences \|Ȳ<sub>i</sub> − Ȳ<sub>j</sub> − (μ<sub>i</sub> − μ<sub>j</sub>)\| are bounded simultaneously by the single range max(Ȳ<sub>i</sub> − μ<sub>i</sub>) − min(Ȳ<sub>i</sub> − μ<sub>i</sub>), collapsing quadratically many comparisons into one exact pivotal distribution (our own).

**Wikipedia:** [Tukey's range test](https://en.wikipedia.org/wiki/Tukey%27s_range_test). It says: “Tukey's range test, also known as Tukey's test, Tukey method, Tukey's honest significance test, or Tukey's HSD (honestly significant difference) test, is a single-step multiple comparison procedure and statistical test. It can be used to correctly interpret the statistical significance of the difference between means that have been selected for comparison because of their extreme values.”

**Sources:**

- J. W. Tukey, The Problem of Multiple Comparisons (1953)

### F-projected contrast ellipsoids let Scheffé test all linear contrasts at once

**Remember:** Projecting the joint F ellipsoid onto every direction c via Cauchy–Schwarz covers all contrasts simultaneously.

*True by definition.* Rank \#10187. MSC 62J15 (Paired and multiple comparisons; multiple testing), 62J10. arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Scheffé's method constructs simultaneous confidence intervals cᵀβ̂ ± √((k − 1) F<sub>k−1, n−k, α</sub>) · SE(cᵀβ̂) for every linear contrast cᵀμ (with ∑ c<sub>i</sub> = 0) in a linear model or ANOVA.

**Problem.** With exact simultaneous probability 1 − α, Scheffé's intervals contain every single one of the infinitely many linear contrasts simultaneously—including data-snooped contrasts chosen after seeing the data—and reject some contrast iff the overall ANOVA F-test rejects.

**How the definition helps.** By Cauchy–Schwarz duality, a vector μ lies inside an ellipsoid iff every linear functional cᵀμ lies inside the corresponding projected interval, so the single F-ellipsoid immediately covers all contrasts simultaneously at zero extra error cost (our own).

**Wikipedia:** [Scheffé's method](https://en.wikipedia.org/wiki/Scheff%C3%A9%27s_method). It says: “Scheffé's method is a single-step multiple comparison procedure which applies to the set of estimates of all possible contrasts among the factor level means, not just the pairwise differences considered by the Tukey–Kramer method.”

**Sources:**

- H. Scheffé, A Method for Judging All Contrasts in the Analysis of Variance, Biometrika 40 (1953) 87–104

### Leverage and residuals measure single-point influence in closed form via Cook's D

**Remember:** Fitted shift ‖ŷ − ŷ\_(−i)‖²/(p s²) simplifies via rank-1 updates to (r<sub>i</sub>²/p)·h<sub>ii</sub>/(1 − h<sub>ii</sub>) without refitting.

*True by definition.* Rank \#10729. MSC 62J20 (Diagnostics, and linear inference and regression). arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Cook's distance for observation i in OLS regression is D<sub>i</sub> = (β̂ − β̂\_(−i))ᵀ (XᵀX) (β̂ − β̂\_(−i)) / (p s²) = ‖ŷ − ŷ\_(−i)‖² / (p s²), measuring the normalized shift in all fitted values when point i is deleted.

**Problem.** Cook's distance factors identically as D<sub>i</sub> = (r<sub>i</sub>² / p) · \[h<sub>ii</sub> / (1 − h<sub>ii</sub>)\], revealing that a point moves the regression fit strongly only when it combines both a large standardized residual r<sub>i</sub> and high leverage h<sub>ii</sub>, computed in O(1) from one OLS fit.

**How the definition helps.** Applying the Sherman–Morrison rank-one matrix inverse identity to (XᵀX − x<sub>i</sub> x<sub>i</sub>ᵀ)⁻¹ expresses β̂ − β̂\_(−i) explicitly in terms of e<sub>i</sub> and h<sub>ii</sub>, eliminating the need to refit n separate regressions (our own).

**Wikipedia:** [Cook's distance](https://en.wikipedia.org/wiki/Cook%27s_distance). It says: “In statistics, Cook's distance or Cook's D is a commonly used estimate of the influence of a data point when performing a least-squares regression analysis.”

**Sources:**

- R. D. Cook, Detection of Influential Observation in Linear Regression, Technometrics 19 (1977) 15–18

### Reciprocal tolerance 1/(1 − R<sub>j</sub>²) quantifies collinearity variance inflation directly

**Remember:** Regressing X<sub>j</sub> on other predictors splits Var(β̂<sub>j</sub>) by exact factor VIF<sub>j</sub> = 1/(1 − R<sub>j</sub>²), measuring collinearity.

*True by definition.* Rank \#11299. MSC 62J20 (Diagnostics, and linear inference and regression), 62J05. arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The variance inflation factor (VIF) of predictor j in multiple linear regression is VIF<sub>j</sub> = 1 / (1 − R<sub>j</sub>²), where R<sub>j</sub>² is the coefficient of determination from regressing column X<sub>j</sub> onto all other predictors.

**Problem.** In homoskedastic linear regression, Var(β̂j) = \[σ² / ∑(x{ij} − x̄<sub>j</sub>)²\] · VIF<sub>j</sub> holds identically, showing that collinearity inflates standard error variance by exact factor 1/(1 − R<sub>j</sub>²) relative to orthogonal predictors.

**How the definition helps.** By the Frisch–Waugh–Lovell projection, β̂<sub>j</sub> depends only on the residual component X<sub>j</sub><sup>⊥</sup> orthogonal to the remaining columns, whose squared length is (1 − R<sub>j</sub>²) times the total variance of X<sub>j</sub> (our own). Inverting that residual sum of squares immediately yields VIF<sub>j</sub> = 1/(1 − R<sub>j</sub>²) (our own).

**Wikipedia:** [Variance inflation factor](https://en.wikipedia.org/wiki/Variance_inflation_factor). It says: “The VIF provides an index that measures how much the variance (the square of the estimate's standard deviation) of an estimated regression coefficient is increased because of collinearity.”

**Sources:**

- D. W. Marquardt, Generalized Inverses, Ridge Regression, Biased Linear Estimation, and Nonlinear Estimation, Technometrics 12 (1970) 591–612

### The idempotent hat matrix gives leverage variances and fast leave-one-out residuals

**Remember:** Encoding OLS as the symmetric idempotent projection H = X(XᵀX)⁻¹Xᵀ gives Var(e<sub>i</sub>) = (1 − h<sub>ii</sub>)σ² and LOO shortcut.

*True by definition.* Rank \#11712. MSC 62J20 (Diagnostics, and linear inference and regression), 62J05. arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In full-rank linear regression, the hat (projection) matrix H = X(XᵀX)⁻¹Xᵀ maps responses y to fitted values ŷ = Hy, with diagonal entries h<sub>ii</sub> called leverages.

**Problem.** Because H and I − H are symmetric and idempotent, residuals e = (I − H)y have covariance (I − H)σ², trace(I − H) = n − p gives unbiased error variance ‖e‖²/(n − p), and deleting point i changes its prediction error by exactly e<sub>i</sub>/(1 − h<sub>ii</sub>).

**How the definition helps.** Idempotence (I − H)² = I − H yields Cov(e) = (I − H)σ² and E\[eᵀe\] = σ² tr(I − H) = (n − p)σ² in one line (our own). Applying the Sherman–Morrison rank-one update to H yields the exact leave-one-out residual e<sub>i</sub>/(1 − h<sub>ii</sub>) without refitting (our own).

**Wikipedia:** [Projection matrix](https://en.wikipedia.org/wiki/Projection_matrix). It says: “In statistics, the projection matrix (P), sometimes also called the influence matrix or hat matrix (H), maps the vector of response values (dependent variable values) to the vector of fitted values (or predicted values). The diagonal elements of the projection matrix are the leverages”

**Sources:**

- D. C. Hoaglin and R. E. Welsch, The Hat Matrix in Regression and ANOVA, Amer. Statist. 32 (1978) 17–22

### Rescaling the errors turns generalized least squares into ordinary least squares

**Remember:** Whitening correlated errors by Ω⁻¹/² turns generalized least squares directly into ordinary least squares.

*True by definition.* Rank \#11726. MSC 62J05 (Linear regression; mixed models), 62F10. arXiv math.ST. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Generalized least squares, for errors with a known positive definite covariance matrix Ω, minimizes rᵀΩ⁻¹r for the residual vector r instead of rᵀr.

**Problem.** Take a square factor C with Ω = CCᵀ, so C is invertible. Multiplying the response and every predictor by C⁻¹ gives an ordinary least squares problem with the same solutions and errors of identity covariance.

**How the definition helps.** If Ω = CCᵀ, the weighted length rᵀΩ⁻¹r is the ordinary squared length of C⁻¹r (our own). So the generalized problem is ordinary least squares for the response and predictors multiplied by C⁻¹ (our own). The transformed errors C⁻¹ε have covariance C⁻¹ΩC⁻ᵀ = I (our own).

**Wikipedia:** [Generalized least squares](https://en.wikipedia.org/wiki/Generalized_least_squares). It says: “GLS is equivalent to applying ordinary least squares (OLS) to a linearly transformed version of the data.”

**Sources:** none listed.

### Fractional factorial generators trade high-order interactions for run savings

**Remember:** Choosing a subgroup fraction via defining relations maps exact aliasing so low-order effects stay unconfounded.

*True by definition.* Rank \#4158. MSC 62K15 (Factorial statistical designs). arXiv stat.ME. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A fractional factorial design runs a carefully chosen algebraic fraction (such as 2<sup>k−p</sup>) of a full factorial experiment defined by equating higher-order interaction contrasts to ±1.

**Problem.** Under the sparsity-of-effects principle, a resolution R fractional factorial design keeps main effects and low-order interactions unaliased with each other while cutting experimental runs by a factor of 2<sup>p</sup>.

**How the definition helps.** Representing design runs as a linear subspace over 𝔽₂ makes the defining contrast subgroup determine every alias pair automatically by group multiplication (our own). Choosing generators of maximum resolution and minimum aberration to avoid confounding active two-factor interactions carries the hard work (our own).

**Wikipedia:** [Fractional factorial design](https://en.wikipedia.org/wiki/Fractional_factorial_design). It says: “Instead of testing every single combination of factors, it tests only a carefully selected portion. This "fraction" of the full design is chosen to reveal the most important information about the system being studied (sparsity-of-effects principle), while significantly reducing the number of runs required.”

**Sources:**

- C. F. J. Wu and M. S. Hamada, Experiments: Planning, Analysis, and Optimization (2009)

### Latin squares eliminate two crossed blocking factors in n² runs

**Remember:** Placing each of n treatments once per row and column cancels two crossed nuisance factors in only n² runs.

*True by definition.* Rank \#8613. MSC 62K10 (Statistical block designs), 05B15, 97D40. arXiv stat.ME, math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Latin square design is an n × n array of n treatment symbols in which every symbol appears exactly once in each row and exactly once in each column.

**Problem.** Under an additive model, row totals, column totals, and treatment totals are mutually orthogonal, so both crossed nuisance factors are eliminated simultaneously using n² runs instead of n³.

**How the definition helps.** Equal occurrence of every treatment across every row and column forces row and column sums to cancel out of every treatment contrast (our own). Ruling out row-by-column or treatment-by-block interactions—which are confounded with residual error—carries the modeling assumption (our own).

**Wikipedia:** [Latin square](https://en.wikipedia.org/wiki/Latin_square). It says: “In combinatorics and in experimental design, a Latin square is an n × n array filled with n different symbols, each occurring exactly once in each row and exactly once in each column.”

**Sources:**

- R. A. Bailey, Design of Comparative Experiments (2008)

### Marginal grid stratification cuts Monte Carlo variance via Latin hypercubes

**Remember:** Placing one point per equiprobable stratum on every axis makes Latin hypercube sampling beat simple random sampling.

*True by definition.* Rank \#9417. MSC 62K05 (Optimal statistical designs), 65C05. arXiv stat.ME, stat.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Latin hypercube sample divides each of N input variables into M equally probable intervals and places M points so that every axis-aligned hyperplane contains exactly one sample point.

**Problem.** For any function that is monotone in each coordinate (or additive across coordinates), a Latin hypercube estimator has strictly smaller variance than simple random sampling of the same size M, without requiring M to grow exponentially with dimension N.

**How the definition helps.** Simultaneous one-dimensional stratification removes all main-effect variance across every coordinate margin at once, leaving only interaction residuals (our own). Controlling high-order interactions and non-monotonicity shifts the hard work to space-filling or orthogonal-array Latin hypercubes (our own).

**Wikipedia:** [Latin hypercube sampling](https://en.wikipedia.org/wiki/Latin_hypercube_sampling). It says: “A Latin hypercube is the generalisation of this concept to an arbitrary number of dimensions, whereby each sample is the only one in each axis-aligned hyperplane containing it.”

**Sources:**

- M. D. McKay, R. J. Beckman, and W. J. Conover, Technometrics 21 (1979)

### Hadamard-based Plackett–Burman designs saturate main-effect screening

**Remember:** Orthogonal ±1 columns of an N×N Hadamard matrix estimate N − 1 main effects with minimal variance in N runs.

*True by definition.* Rank \#10216. MSC 62K15 (Factorial statistical designs), 05B20. arXiv stat.ME, math.CO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A two-level Plackett–Burman design uses the N − 1 non-constant orthogonal ±1 columns of an N × N Hadamard matrix (with N a multiple of 4) as a screening design for N − 1 factors in N runs.

**Problem.** When interactions are negligible, Plackett–Burman designs achieve the D-optimal and A-optimal minimum variance for estimating N − 1 main effects simultaneously using far fewer runs than power-of-two factorials.

**How the definition helps.** Because columns of a Hadamard matrix are mutually orthogonal with maximum entry magnitude ±1, XᵀX = N·I achieves Hadamard's maximal determinant bound instantly (our own). Complex partial aliasing of two-factor interactions when N is not a power of 2 shifts the follow-up work to foldover runs (our own).

**Wikipedia:** [Plackett–Burman design](https://en.wikipedia.org/wiki/Plackett%E2%80%93Burman_design). It says: “For the case of two levels (L = 2), Plackett and Burman used the method found in 1933 by Raymond Paley for generating orthogonal matrices whose elements are all either 1 or −1 (Hadamard matrices).”

**Sources:**

- R. L. Plackett and J. P. Burman, Biometrika 33 (1946)

### Central composite star points fit full quadratics sequentially

**Remember:** Augmenting a 2<sup>k</sup> cube with axial star and center points fits full quadratics without a costly 3<sup>k</sup> factorial.

*True by definition.* Rank \#10250. MSC 62K20 (Response surface designs). arXiv stat.ME. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A central composite design (CCD) combines an embedded two-level factorial (or fractional factorial) cube with center-point replicates and 2k axial star points placed at distance α along each coordinate axis.

**Problem.** A CCD estimates all intercept, linear, interaction, and pure-quadratic terms in far fewer runs than a 3<sup>k</sup> factorial, and choosing α = (n<sub>f</sub>)<sup>1/4</sup> achieves exact rotatability (constant prediction variance on spheres around the center).

**How the definition helps.** Separating the design into a linear/interaction cube plus pure-curvature axial arms lets an experiment start linearly and augment to quadratic only if curvature is detected (our own). Checking whether axial points at ±α stay inside physical operating bounds motivates face-centered or Box–Behnken variants (our own).

**Wikipedia:** [Central composite design](https://en.wikipedia.org/wiki/Central_composite_design). It says: “In statistics, a central composite design is an experimental design, useful in response surface methodology, for building a second order (quadratic) model for the response variable without needing to use a complete three-level factorial experiment.”

**Sources:**

- R. H. Myers, D. C. Montgomery, and C. M. Anderson-Cook, Response Surface Methodology (2016)

### Local second-order surfaces turn empirical optimization into quadratic algebra

**Remember:** Sequential first- and second-degree polynomial fits locate process optima without needing a mechanistic model.

*Makes the theorem clean to state or prove.* Rank \#10750. MSC 62K20 (Response surface designs). arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Response surface methodology (RSM) models an unknown smooth input–output relationship locally by sequential first-order (linear) and second-order (quadratic) polynomial designs to navigate toward an optimal operating point.

**Problem.** Linear designs identify the direction of steepest ascent away from an optimum, and a local quadratic fit then locates stationary points, ridges, and saddles via eigenvalue analysis of the fitted Hessian.

**How the definition helps.** Taylor-approximating the unknown surface locally replaces intractable black-box optimization with ordinary least squares and symmetric-matrix canonical analysis (our own). Guarding against lack of fit outside the local region and random noise along steepest-ascent paths carries the experimental work (our own).

**Wikipedia:** [Response surface methodology](https://en.wikipedia.org/wiki/Response_surface_methodology). It says: “The main idea of RSM is to use a sequence of designed experiments to obtain an optimal response. Box and Wilson suggest using a second-degree polynomial model to do this.”

**Sources:**

- G. E. P. Box and K. B. Wilson, J. R. Stat. Soc. B 13 (1951)

### Balanced crossover sequences turn each subject into their own control

**Remember:** Giving each subject a balanced sequence of treatments eliminates between-subject variance within every contrast.

*True by definition.* Rank \#11319. MSC 62K10 (Statistical block designs), 62P10. arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A balanced crossover design assigns each participant a sequence of two or more treatments over successive periods so that every subject receives the same treatments in a balanced, randomized order.

**Problem.** Comparing treatments within the same subject removes between-subject variability completely, sharply shrinking the sample size needed to detect treatment effects compared to parallel-group trials.

**How the definition helps.** Because each subject serves as their own block, individual baseline effects cancel identically in within-subject differences (our own). Preventing or separating residual carryover effects from earlier periods shifts the hard work to washout intervals and carryover-balanced Williams squares (our own).

**Wikipedia:** [Crossover study](https://en.wikipedia.org/wiki/Crossover_study). It says: “A crossover trial has a repeated measures design in which each patient is assigned to a sequence of two or more treatments, of which one may be a standard treatment or a placebo. Nearly all crossover are designed to have "balance", whereby all subjects receive the same number of treatments and participate for the same number of periods.”

**Sources:**

- B. Jones and M. G. Kenward, Design and Analysis of Cross-Over Trials (2014)

### Crossed control-by-noise designs exploit interactions to cut variance

**Remember:** Crossing controllable factors with an outer noise array finds settings insensitive to uncontrollable field variation.

*Makes the theorem clean to state or prove.* Rank \#11339. MSC 62K25 (Robust parameter designs). arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Taguchi's robust parameter design partitions experimental variables into controllable design factors (inner array) and hard-to-control environmental or manufacturing noise factors (outer array), testing them together.

**Problem.** By estimating control-by-noise interactions explicitly, robust parameter design chooses control settings that minimize response sensitivity to noise first and then adjust the mean on target without costly tolerance tightening.

**How the definition helps.** Bringing uncontrollable noise variables deliberately into the experimental design makes process dispersion directly observable as a function of control settings (our own). Replacing large crossed product arrays with economical combined single arrays carries the modern design optimization work (our own).

**Wikipedia:** [Taguchi methods](https://en.wikipedia.org/wiki/Taguchi_methods). It says: “Professional statisticians have welcomed the goals and improvements brought about by Taguchi methods, particularly by Taguchi's development of designs for studying variation, but have criticized the inefficiency of some of Taguchi's proposals.”

**Sources:**

- C. F. J. Wu and M. S. Hamada, Experiments: Planning, Analysis, and Optimization (2009)

### Box–Behnken edge-midpoint designs fit quadratics without extreme corners

**Remember:** Placing three-level runs on edge midpoints plus the center fits quadratics spherically while avoiding extreme corners.

*True by definition.* Rank \#12076. MSC 62K20 (Response surface designs). arXiv stat.ME. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Box–Behnken design is a three-level (−1, 0, +1) response surface design built by combining balanced incomplete block designs with 2² factorials at edge midpoints plus center replicates, omitting all cube corners.

**Problem.** It estimates full second-order response surfaces efficiently with nearly rotatable (radius-only) prediction variance while avoiding simultaneous extreme factor combinations that may damage equipment or fail physically.

**How the definition helps.** Placing all non-center points on a single sphere of radius √2 with BIBD symmetry balances quadratic and interaction variances without touching (±1,…,±1) corners (our own). Losing extreme-corner leverage means predictions near the corners of the hypercube extrapolate and are less precise (our own).

**Wikipedia:** [Box–Behnken design](https://en.wikipedia.org/wiki/Box%E2%80%93Behnken_design). It says: “The design should be sufficient to fit a quadratic model, that is, one containing squared terms, products of two factors, linear terms and an intercept.”

**Sources:**

- G. E. P. Box and D. W. Behnken, Technometrics 2 (1960)

### Pairwise block balance makes every treatment contrast equally precise

**Remember:** Requiring every pair of treatments to share exactly λ blocks makes all pairwise contrasts equally precise.

*True by definition.* Rank \#13275. MSC 62K10 (Statistical block designs). arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A balanced incomplete block design (BIBD) arranges v treatments in b blocks of size k &lt; v so that each treatment appears in r blocks and every pair of distinct treatments appears together in exactly λ blocks.

**Problem.** In any BIBD, the parameters satisfy bk = vr and λ(v − 1) = r(k − 1), and the reduced normal equations for treatment effects become a scalar multiple of I − (1/v)J, giving every pairwise contrast the same variance 2kσ²/(λv).

**How the definition helps.** Pairwise balance makes every off-diagonal entry of the concurrence matrix N Nᵀ equal to λ, so the information matrix C = rI − (1/k)N Nᵀ is completely symmetric across treatments (our own). Its Moore–Penrose inverse is immediate without solving an irregular linear system (our own).

**Wikipedia:** [Block design](https://en.wikipedia.org/wiki/Block_design). It says: “we define a 2-design (or BIBD, standing for balanced incomplete block design) B to be a family of k-element subsets of X, called blocks, such that any x in X is contained in r blocks, and any pair of distinct points x and y in X is contained in λ blocks.”

**Sources:**

- F. Yates, Incomplete Randomized Blocks, Ann. Eugenics 7 (1936) 121–140
- R. C. Bose, A Note on Fisher's Inequality for Balanced Incomplete Block Designs, Ann. Math. Statist. 20 (1949) 619–620

### Graded \[0,1\] membership lifts experimental design to imprecise responses

**Remember:** Replacing binary {0,1} indicators by \[0,1\] membership functions extends factor-level analysis to imprecise observations.

*True by definition.* Rank \#13331. MSC 62K86 (Fuzziness and design of statistical experiments), 03E72. arXiv stat.ME, math.LO. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A fuzzy set replaces a crisp indicator function valued in {0, 1} by a membership function μ : X → \[0, 1\] assigning each outcome a continuous degree of membership, decomposing into nested crisp α-cuts {x : μ(x) ≥ α}.

**Problem.** Representing imprecise sensory or linguistic experimental responses as fuzzy sets allows ANOVA contrasts, block comparisons, and optimality criteria to be evaluated cleanly across all α-cut levels.

**How the definition helps.** Relaxing binary membership to \[0, 1\] preserves classical crisp designs as the {0, 1} special case while encoding vagueness quantitatively via α-cuts (our own). Defining appropriate fuzzy metrics and bootstrap hypothesis tests for fuzzy responses carries the statistical inference work (our own).

**Wikipedia:** [Fuzzy set](https://en.wikipedia.org/wiki/Fuzzy_set). It says: “By contrast, fuzzy set theory permits the gradual assessment of the membership of elements in a set; this is described with the aid of a membership function valued in the real unit interval \[0,1\].”

**Sources:**

- L. A. Zadeh, Information and Control 8 (1965)

### Unbiased minibatch gradients scale optimization to massive data via SGD

**Remember:** Replacing full-sample gradients with unbiased noisy minibatch estimates cuts step cost to O(1) while preserving convergence.

*True by definition.* Rank \#1760. MSC 62L20 (Stochastic approximation), 90C15. arXiv stat.ML, math.OC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Stochastic gradient descent (SGD) updates parameters along the negative gradient of a randomly sampled datum or minibatch—an unbiased stochastic estimate of the true population or empirical gradient—using diminishing step sizes.

**Problem.** For convex or smooth objectives, SGD attains the information-theoretically optimal O(1/√T) (or O(1/T) under strong convexity) excess risk rate while touching only one datum per iteration.

**How the definition helps.** Requiring only conditional unbiasedness E\[g<sub>t</sub> \| θ<sub>t</sub>\] = ∇F(θ<sub>t</sub>) ensures expected objective decrease once step sizes damp gradient variance (our own). Accelerating rates via variance reduction, Polyak–Ruppert averaging, and non-convex saddle escape carries the modern theory (our own).

**Wikipedia:** [Stochastic gradient descent](https://en.wikipedia.org/wiki/Stochastic_gradient_descent). It says: “It can be regarded as a stochastic approximation of gradient descent optimization, since it replaces the actual gradient (calculated from the entire data set) by an estimate thereof, calculated from a randomly selected subset of the data.”

**Sources:**

- H. Robbins and S. Monro, Annals of Mathematical Statistics 22 (1951)
- B. T. Polyak and A. B. Juditsky, SIAM J. Control Optim. 30 (1992)

### Cumulative regret turns sequential arm allocation into an exact benchmark

**Remember:** Benchmarking sequential arm rewards against the unknown best arm yields sharp O(log T) exploration bounds.

*Makes the theorem clean to state or prove.* Rank \#2669. MSC 62L05 (Sequential statistical design), 68T05. arXiv stat.ML, math.ST. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In a multi-armed bandit problem, a decision maker iteratively selects one of K arms with unknown reward distributions; cumulative regret is the expected total reward gap relative to always pulling the single optimal arm.

**Problem.** Measuring performance by regret separates consistent exploration–exploitation algorithms from naive greedy policies and yields the Lai–Robbins Ω(log T) asymptotic lower bound matched by upper-confidence-bound policies.

**How the definition helps.** Subtracting the unknown optimal-arm baseline turns an uncalibrated reward maximization into a scale-free excess loss that decomposes into suboptimal-arm pull counts times reward gaps (our own). Bounding the number of suboptimal pulls via concentration inequalities carries the proof work (our own).

**Wikipedia:** [Multi-armed bandit](https://en.wikipedia.org/wiki/Multi-armed_bandit). It says: “Instances of the multi-armed bandit problem include the task of iteratively allocating a fixed, limited set of resources between competing (alternative) choices in a way that minimizes the regret.”

**Sources:**

- T. L. Lai and H. Robbins, Advances in Applied Mathematics 6 (1985)

### Adapted stopping times factor expected stopped sums via Wald's equation

**Remember:** Requiring a stopping time not to peek ahead makes expected stopped i.i.d. sums factor cleanly as E\[N\]·E\[X₁\].

*True by definition.* Rank \#3345. MSC 62L10 (Sequential statistical analysis), 60G40. arXiv math.PR, math.ST. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A random sample size N is a stopping time if the event {N ≥ k} depends only on X₁, …, X<sub>k−1</sub> and is therefore independent of the k-th increment X<sub>k</sub>; Wald's equation states E\[∑<sub>k=1</sub><sup>N</sup> X<sub>k</sub>\] = E\[N\]·E\[X₁\].

**Problem.** Wald's equation immediately yields the expected sample size of the Sequential Probability Ratio Test and other sequential procedures directly from their boundary expectations and Kullback–Leibler drift.

**How the definition helps.** Rewriting the stopped sum as ∑<sub>k=1</sub><sup>∞</sup> 1<sub>N ≥ k</sub> X<sub>k</sub> makes each indicator independent of X<sub>k</sub> by non-anticipation, so expectations factor term by term (our own). Justifying the interchange of sum and expectation requires finite E\[N\] and E\[\|X₁\|\] via dominated convergence (our own).

**Wikipedia:** [Wald's equation](https://en.wikipedia.org/wiki/Wald%27s_equation). It says: “it relates the expectation of a sum of randomly many finite-mean, independent and identically distributed random variables to the expected number of terms in the sum and the random variables' common expectation under the condition that the number of terms in the sum is independent of the summands.”

**Sources:**

- A. Wald, Sequential Analysis (1947)

### Scheduled interim looks let trials stop early for efficacy or futility

**Remember:** Allocating error boundaries across staged interim analyses permits ethical early stopping without inflating false positives.

*Makes the theorem clean to state or prove.* Rank \#10771. MSC 62L05 (Sequential statistical design), 62L10. arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An interim analysis evaluates accumulating trial data at pre-planned stages before enrollment or follow-up completes, applying group-sequential stopping boundaries for clear efficacy, harm, or futility.

**Problem.** Using Brownian-motion information-fraction boundaries (such as O'Brien–Fleming or Lan–DeMets alpha spending) controls the familywise Type-I error across multiple looks while sharply reducing expected trial duration.

**How the definition helps.** Standardized test statistics across sequential stages have independent normal increments, so boundary-crossing probabilities reduce to low-dimensional Gaussian integrals (our own). Accounting for delayed outcomes and bias in stopped point estimates shifts the technical work to sequential estimation adjustments (our own).

**Wikipedia:** [Interim analysis](https://en.wikipedia.org/wiki/Interim_analysis). It says: “If a treatment can be proven to be clearly beneficial or harmful compared to the concurrent control, or to be obviously futile, based on a pre-defined analysis of an incomplete data set while the study is on-going, the investigators may stop the study early.”

**Sources:**

- C. Jennison and B. W. Turnbull, Group Sequential Methods with Applications to Clinical Trials (2000)

### Pre-specified interim rules let adaptive trials adjust without bias

**Remember:** Locking adaptation rules in the protocol before unblinding lets trials adjust dose or sample size without Type-I inflation.

*Rules out counterexamples.* Rank \#11365. MSC 62L05 (Sequential statistical design), 62P10. arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An adaptive clinical trial design pre-specifies in the initial protocol how interim data analyses may modify ongoing trial parameters—such as sample size, dosage, arm dropping, or patient enrichment—while the study continues.

**Problem.** Because the adaptation schedule and combination tests are fixed before observing data, adaptive designs preserve exact Type-I error control while reducing expected patient exposure to inferior treatments.

**How the definition helps.** Fixing the adaptation mapping up front keeps stage-wise p-values conditionally valid given past stages, allowing combination tests or error-spending functions to control overall alpha (our own). Preventing operational bias from interim unblinding and estimating treatment effects without selection bias carry the remaining work (our own).

**Wikipedia:** [Adaptive design (medicine)](https://en.wikipedia.org/wiki/Adaptive_design_%28medicine%29). It says: “The adaptation process takes place at certain points in the trial, prescribed in the trial protocol. Importantly, this trial protocol is set before the trial begins with the adaptation schedule and processes specified.”

**Sources:**

- P. Bauer and K. Köhne, Biometrics 50 (1994)

### Rational ARMA polynomials parametrize stationary spectra parsimoniously

**Remember:** Putting AR and MA lag polynomial roots outside the unit circle yields unique causal and invertible stationary models.

*True by definition.* Rank \#2689. MSC 62M10 (Time series, auto-correlation, regression, etc. in statistics (GARCH)). arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An ARMA(p, q) model relates a weakly stationary series X<sub>t</sub> to white noise ε<sub>t</sub> by φ(B)X<sub>t</sub> = θ(B)ε<sub>t</sub>, where φ and θ are polynomials of degrees p and q in the backshift operator B.

**Problem.** Whenever φ(z) and θ(z) have all complex roots strictly outside the unit circle, X<sub>t</sub> has a unique causal MA(∞) expansion and invertible AR(∞) representation, and rational ARMA spectra are dense in all continuous positive spectral densities.

**How the definition helps.** Encoding lag dynamics as polynomials in the shift operator B reduces stationarity, causality, and invertibility to elementary root locations outside \|z\| ≤ 1 (our own). Avoiding near-canceling common roots and estimating nonlinear MA parameters shift the work to innovation likelihood optimization (our own).

**Wikipedia:** [Autoregressive moving-average model](https://en.wikipedia.org/wiki/Autoregressive_moving-average_model). It says: “The AR component specifies that the current value of the series depends linearly on its own past values (lags), while the MA component specifies that the current value depends on a linear combination of past error terms.”

**Sources:**

- G. E. P. Box and G. M. Jenkins, Time Series Analysis: Forecasting and Control (1970)

### Markov optimal substructure turns HMM decoding into linear Viterbi paths

**Remember:** Markov conditional independence gives optimal substructure, reducing K<sup>T</sup> path maximization to O(T·K²) Viterbi steps.

*True by definition.* Rank \#3372. MSC 62M05 (Markov processes: estimation; hidden Markov models), 90C39. arXiv stat.ML, cs.IT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Viterbi algorithm computes the single most probable hidden state sequence (the Viterbi path) explaining an observation sequence by tracking, for each time t and state k, the highest-probability path ending in state k.

**Problem.** Instead of searching all K<sup>T</sup> candidate state sequences, dynamic programming finds the exact global maximum a posteriori hidden path in O(T·K²) time.

**How the definition helps.** Because transition probabilities depend only on the previous state, any prefix of an optimal path must itself be optimal for its endpoint, collapsing the search to K surviving backpointers per step (our own). Distinguishing the most likely entire path from pointwise posterior marginal states shifts model choice to the loss function (our own).

**Wikipedia:** [Viterbi algorithm](https://en.wikipedia.org/wiki/Viterbi_algorithm). It says: “The Viterbi algorithm is a dynamic programming algorithm that finds the most likely sequence of hidden events that would explain a sequence of observed events. The result of the algorithm is often called the Viterbi path.”

**Sources:**

- A. J. Viterbi, IEEE Trans. Inform. Theory 13 (1967)

### The periodogram decomposes sample variance orthogonally across frequencies

**Remember:** Squaring the discrete Fourier transform estimates spectral density unbiasedly while decoupling Fourier frequencies.

*True by definition.* Rank \#5841. MSC 62M15 (Inference from stochastic processes and spectral analysis). arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The periodogram I<sub>n</sub>(ω) = (1/n)\|∑<sub>t=1</sub><sup>n</sup> X<sub>t</sub> e<sup>−iωt</sup>\|² is the squared modulus of the discrete Fourier transform of a length-n time series, equal to the Fourier transform of the sample autocovariance.

**Problem.** At distinct Fourier frequencies ω<sub>k</sub> = 2πk/n, periodogram ordinates are asymptotically independent exponential random variables with mean f(ω<sub>k</sub>), so smoothing across neighboring frequencies yields consistent spectral density estimators.

**How the definition helps.** Orthogonality of complex exponentials diagonalizes the sample autocovariance into asymptotically independent frequency bins (our own). Because raw periodogram variance does not shrink with n, achieving consistency shifts the work to kernel smoothing and taper bias-variance tradeoffs (our own).

**Wikipedia:** [Periodogram](https://en.wikipedia.org/wiki/Periodogram). It says: “In signal processing, a periodogram is an estimate of the spectral density of a signal. The term was coined by Arthur Schuster in 1898.”

**Sources:**

- D. R. Brillinger, Time Series: Data Analysis and Theory (1981)

### Predictive variance reduction turns Granger causality into VAR zero tests

**Remember:** Defining causality by reduced forecast MSE given past history reduces testing in VARs to zero restrictions on lag blocks.

*True by definition.* Rank \#6626. MSC 62M10 (Time series, auto-correlation, regression, etc. in statistics (GARCH)), 62P20. arXiv econ.EM, stat.ME. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A time series X Granger-causes Y if conditioning on past values of both X and Y produces strictly better predictions of future Y than conditioning on past values of Y (and other background variables) alone.

**Problem.** In a stationary vector autoregression (VAR), Granger non-causality is equivalent to the exact algebraic condition that all cross-lag coefficients of X in the Y-equation equal zero, testable by standard F or Wald tests.

**How the definition helps.** Operationalizing precedence via optimal linear prediction replaces philosophical causation with a checkable orthogonality condition on lagged regression blocks (our own). Ruling out omitted common drivers or instantaneous contemporaneous effects—which can mimic or mask Granger causality—remains outside the test (our own).

**Wikipedia:** [Granger causality](https://en.wikipedia.org/wiki/Granger_causality). It says: “A time series X is said to Granger-cause Y if it can be shown, usually through a series of t-tests and F-tests on lagged values of X (and with lagged values of Y also included), that those X values provide statistically significant information about future”

**Sources:**

- C. W. J. Granger, Econometrica 37 (1969)

### Regressing out intermediate lags makes PACF cut off sharply at AR order p

**Remember:** Projecting out lags 1 to k−1 makes partial autocorrelation vanish identically beyond lag p for any causal AR(p).

*True by definition.* Rank \#7616. MSC 62M10 (Time series, auto-correlation, regression, etc. in statistics (GARCH)). arXiv stat.ME. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The partial autocorrelation function (PACF) at lag k is the correlation between X<sub>t</sub> and X<sub>t−k</sub> after removing their best linear predictions from all intermediate observations X<sub>t−1</sub>, …, X<sub>t−k+1</sub>.

**Problem.** While ordinary autocorrelation tails off exponentially for autoregressive models, the PACF of any causal AR(p) process equals zero identically for every lag k &gt; p, diagnosing autoregressive order directly.

**How the definition helps.** Orthogonalizing against intermediate lags strips away indirect lag-to-lag propagation, leaving only the direct lag-k partial regression coefficient φ<sub>kk</sub> (our own). Computing φ<sub>kk</sub> recursively in O(p²) via Durbin–Levinson and guarding against sampling noise in finite series carry the practical work (our own).

**Wikipedia:** [Partial autocorrelation function](https://en.wikipedia.org/wiki/Partial_autocorrelation_function). It says: “In time series analysis, the partial autocorrelation function (PACF) gives the partial correlation of a stationary time series with its own lagged values, regressed the values of the time series at all shorter lags.”

**Sources:**

- P. J. Brockwell and R. A. Davis, Time Series: Theory and Methods (1991)

### Lag-only covariance turns stationary time series into Toeplitz linear equations

**Remember:** Constant mean and lag-only covariance γ(h) make covariance matrices Toeplitz and yield Yule–Walker equations.

*True by definition.* Rank \#8637. MSC 62M10 (Time series, auto-correlation, regression, etc. in statistics (GARCH)). arXiv math.ST, stat.ME. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A second-order time series (X<sub>t</sub>) is weakly stationary if E\[X<sub>t</sub>\] = μ is constant and Cov(X<sub>t</sub>, X<sub>t+h</sub>) = γ(h) depends only on the lag h, not on the time index t.

**Problem.** Weak stationarity ensures that every finite covariance matrix is symmetric Toeplitz and positive semidefinite, and for an AR(p) process multiplying by lagged values yields the linear Yule–Walker system Γ<sub>p</sub> φ = γ<sub>p</sub>.

**How the definition helps.** Shift invariance reduces an n×n covariance matrix from O(n²) parameters to n lag values γ(0), …, γ(n−1) (our own). Taking expectations of X<sub>t</sub> = ∑ φ<sub>j</sub> X<sub>t−j</sub> + ε<sub>t</sub> against X<sub>t−k</sub> eliminates the innovation ε<sub>t</sub> and yields a linear Toeplitz system directly (our own).

**Wikipedia:** [Stationary process](https://en.wikipedia.org/wiki/Stationary_process). It says: “a stationary process (also called a strict/strictly stationary process or strong/strongly stationary process) is a stochastic process whose statistical properties, such as mean and variance, do not change over time.”

**Sources:**

- P. J. Brockwell and R. A. Davis, Time Series: Theory and Methods, 2nd ed. (1991)

### Weighted autocorrelation sums give the Ljung–Box portmanteau white-noise test

**Remember:** Weighting squared sample autocorrelations by n(n+2)/(n−k) restores an accurate χ² null test for overall serial dependence.

*True by definition.* Rank \#10276. MSC 62M07 (Non-Markovian processes: hypothesis testing), 62M10. arXiv stat.ME, econ.EM. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Ljung–Box Q statistic sums squared sample autocorrelations across lags k = 1, …, h with finite-sample weights n(n + 2)/(n − k) to test overall randomness against general serial correlation.

**Problem.** Under white-noise (or fitted ARMA residual) nulls, Q closely follows a chi-squared distribution even in moderate samples, avoiding the severe finite-sample downward bias of unweighted Box–Pierce sums.

**How the definition helps.** Matching the exact finite-sample variance (n − k)/(n(n + 2)) of each sample autocorrelation rescales every lag to unit variance before summing (our own). Choosing the lag horizon h and adjusting degrees of freedom for estimated ARMA parameters carry the diagnostic subtlety (our own).

**Wikipedia:** [Ljung–Box test](https://en.wikipedia.org/wiki/Ljung%E2%80%93Box_test). It says: “The Ljung–Box test (named for Greta M. Ljung and George E. P. Box) is a type of statistical test of whether any of a group of autocorrelations of a time series are different from zero. Instead of testing randomness at each distinct lag, it tests the "overall" randomness based on a number of lags, and is therefore a portmanteau test.”

**Sources:**

- G. M. Ljung and G. E. P. Box, Biometrika 65 (1978)

### Neighbor-weighted cross-products test spatial clustering via Moran's I

**Remember:** Normalizing spatial-weight quadratic forms by total variance tests multi-directional clustering without a grid order.

*True by definition.* Rank \#11391. MSC 62M30 (Inference from spatial processes). arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Moran's I measures spatial autocorrelation across irregular locations by normalizing the neighbor-weighted quadratic form ∑<sub>i,j</sub> w<sub>ij</sub>(x<sub>i</sub> − x̄)(x<sub>j</sub> − x̄) by total variance and weight sum.

**Problem.** Under spatial randomness (permutation or Gaussian null), Moran's I has exact closed-form mean −1/(n − 1), exact variance, and asymptotic normality, providing a pivotal global test of spatial dependence.

**How the definition helps.** Encoding arbitrary multi-dimensional neighbor graphs into a weight matrix W generalizes one-dimensional lag-1 autocorrelation cleanly to irregular geographic regions (our own). Choosing the spatial weight matrix W and guarding against non-constant spatial means carry the modeling sensitivity (our own).

**Wikipedia:** [Moran's I](https://en.wikipedia.org/wiki/Moran%27s_I). It says: “In statistics, Moran's I is a measure of spatial autocorrelation developed by Patrick Alfred Pierce Moran. Spatial autocorrelation is characterized by a correlation in a signal among nearby locations in space.”

**Sources:**

- P. A. P. Moran, Biometrika 37 (1950)

### Factoring survival into step probabilities handles right-censoring nonparametrically

**Remember:** Multiplying conditional step survivals (1 − d<sub>i</sub>/n<sub>i</sub>) across event times estimates S(t) under right censoring.

*True by definition.* Rank \#3408. MSC 62N02 (Estimation in survival analysis and censored data), 62G05, 92B15. arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For event times t₁ &lt; t₂ &lt; … with d<sub>i</sub> events among n<sub>i</sub> subjects still alive and uncensored just before t<sub>i</sub>, the Kaplan–Meier product-limit estimator is Ŝ(t) = ∏<sub>t<sub>i</sub> ≤ t</sub> (1 − d<sub>i</sub>/n<sub>i</sub>).

**Problem.** Under independent right censoring, the Kaplan–Meier curve is the nonparametric maximum likelihood estimator of the survival function S(t) and reduces to 1 − F̂<sub>n</sub>(t) when there is no censoring.

**How the definition helps.** Factoring P(T &gt; t) into a telescoping product of conditional probabilities P(T &gt; t<sub>i</sub> \| T ≥ t<sub>i</sub>) isolates each jump to subjects still in the risk set n<sub>i</sub> (our own). Censored individuals simply leave n<sub>i</sub> after their last observed time without biasing prior factors (our own).

**Wikipedia:** [Kaplan–Meier estimator](https://en.wikipedia.org/wiki/Kaplan%E2%80%93Meier_estimator). It says: “The estimator of the survival function S(t) (the probability that life is longer than t) is given by: Ŝ(t) = ∏<sub>i: t<sub>i</sub> ≤ t</sub> (1 − d<sub>i</sub> / n<sub>i</sub>), with t<sub>i</sub> a time when at least one event happened, d<sub>i</sub> the number of events that happened at time t<sub>i</sub>, and n<sub>i</sub> the individuals known to have survived up to time t<sub>i</sub>.”

**Sources:**

- E. L. Kaplan and P. Meier, Nonparametric Estimation from Incomplete Observations, J. Amer. Statist. Assoc. 53 (1958) 457–481

### Non-informative censoring factors censoring laws out of survival likelihoods

**Remember:** When censoring is independent of failure times, each censored unit contributes only S(c) and the censoring law factors out.

*Rules out counterexamples.* Rank \#4937. MSC 62N01 (Censored data models). arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Right-censoring records min(T, C) and an event indicator 1<sub>T ≤ C</sub>, knowing only that a censored lifetime exceeds C; censoring is non-informative when C is independent of T (given covariates) and its distribution shares no parameters with T.

**Problem.** Under non-informative censoring, the full observed-data likelihood factors into a product of failure densities f(t<sub>i</sub>) for observed events and survival tails S(c<sub>j</sub>) for censored units times an ignorable censoring factor.

**How the definition helps.** Independence splits the joint event probability cleanly so the unknown censoring distribution drops out of score equations and likelihood ratios (our own). When dropout depends on deteriorating health (informative censoring), identifiability breaks and requires inverse-probability-of-censoring weights (our own).

**Wikipedia:** [Censoring (statistics)](https://en.wikipedia.org/wiki/Censoring_%28statistics%29). It says: “In statistics, censoring is a condition in which the value of a measurement or observation is only partially known. For example, suppose a study is conducted to measure the impact of a drug on mortality rate. In such a study, it may be known that an individual's age at death is at least 75 years (but may be more).”

**Sources:**

- J. D. Kalbfleisch and R. L. Prentice, The Statistical Analysis of Failure Time Data (2002)

### A single Weibull shape exponent unifies decreasing, constant, and wear-out hazards

**Remember:** Power-law survival exp(−(t/λ)<sup>k</sup>) unifies infant mortality (k&lt;1), memoryless (k=1), and wear-out (k&gt;1) laws in one family.

*True by definition.* Rank \#4966. MSC 62N05 (Reliability and life testing), 62E10. arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Weibull distribution has survival function S(t) = exp(−(t/λ)<sup>k</sup>) for scale λ &gt; 0 and shape k &gt; 0, giving power-law hazard rate h(t) = (k/λ)(t/λ)<sup>k−1</sup>.

**Problem.** It is both a minimum-extreme-value limit for weakest-link systems and the only continuous parametric family that simultaneously satisfies both proportional-hazards and accelerated-failure-time models.

**How the definition helps.** Taking log(−log S(t)) = k log t − k log λ linearizes the survival curve completely, making shape k immediately diagnose decreasing (k &lt; 1), constant (k = 1), or increasing (k &gt; 1) failure rate (our own). Non-monotone (bathtub) hazards require mixtures or generalized families (our own).

**Wikipedia:** [Weibull distribution](https://en.wikipedia.org/wiki/Weibull_distribution). It says: “It models a broad range of random variables, largely in the nature of a time to failure or time between events.”

**Sources:**

- W. Weibull, Journal of Applied Mechanics 18 (1951)

### Risk-set jump ratios give the unbiased Nelson–Aalen cumulative hazard

**Remember:** Summing observed event-to-risk-set ratios d<sub>i</sub>/n<sub>i</sub> estimates cumulative hazard nonparametrically under right-censoring.

*True by definition.* Rank \#4993. MSC 62N02 (Estimation in survival analysis and censored data). arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Nelson–Aalen estimator of the cumulative hazard function H(t) = ∫₀<sup>t</sup> λ(u) du sums the observed jump ratios H̃(t) = ∑<sub>t<sub>i</sub> ≤ t</sub> d<sub>i</sub> / n<sub>i</sub>, where d<sub>i</sub> events occur among n<sub>i</sub> individuals at risk at time t<sub>i</sub>.

**Problem.** H̃(t) is nearly unbiased, uniformly consistent, and asymptotically Gaussian under right-censoring, and its empirical convexity directly distinguishes infant mortality (concave) from wear-out aging (convex).

**How the definition helps.** Writing H̃(t) − H\*(t) = ∫₀<sup>t</sup> (1<sub>Y(s)&gt;0</sub>/Y(s)) dM(s) represents estimation error directly as a martingale integral with immediate variance estimator ∑ d<sub>i</sub> / n<sub>i</sub>² (our own). Handling tiny risk sets Y(s) near the upper follow-up tail carries the finite-sample caveat (our own).

**Wikipedia:** [Nelson–Aalen estimator](https://en.wikipedia.org/wiki/Nelson%E2%80%93Aalen_estimator). It says: “The estimator is given by H\~(t)=∑ti≤tdini, with di the number of events at time ti and ni the total individuals at risk at ti. The curvature of the Nelson–Aalen estimator gives an idea of the hazard rate shape.”

**Sources:**

- O. O. Aalen, Annals of Statistics 6 (1978)
- W. Nelson, Technometrics 14 (1972)

### Proportional hazards reduce covariate survival tests to constant hazard ratios

**Remember:** Assuming covariates scale the baseline hazard by a time-constant factor reduces group comparison to one scalar ratio test.

*True by definition.* Rank \#5865. MSC 62N03 (Testing in survival analysis and censored data), 62N02. arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A proportional hazards model assumes that the hazard rate λ(t \| X) = λ₀(t) exp(βᵀX) factors into an arbitrary baseline time function λ₀(t) multiplied by a time-constant covariate hazard ratio.

**Problem.** Under proportional hazards, the score test of β = 0 coincides with the log-rank test and attains local Pitman asymptotic optimality among all nonparametric two-sample survival tests.

**How the definition helps.** Multiplicative separation makes the hazard ratio constant across time, so testing equality of entire survival curves collapses to testing a single scalar parameter β = 0 (our own). Detecting crossing hazards where proportionality fails shifts diagnostic work to Schoenfeld-residual tests and time-varying coefficients (our own).

**Wikipedia:** [Proportional hazards model](https://en.wikipedia.org/wiki/Proportional_hazards_model). It says: “In a proportional hazards model, the unique effect of a unit increase in a covariate is multiplicative with respect to the hazard rate.”

**Sources:**

- D. R. Cox, J. R. Stat. Soc. B 34 (1972)

### Time-rescaling covariates linearize log-lifetimes in AFT survival models

**Remember:** Modeling covariates as accelerating or slowing biological time turns survival regression into linear regression on log T.

*True by definition.* Rank \#7648. MSC 62N02 (Estimation in survival analysis and censored data). arXiv stat.ME. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** An accelerated failure time (AFT) model specifies that covariates X multiply survival time directly—S(t \| X) = S₀(t · exp(βᵀX))—equivalently writing log T = −βᵀX + ε for a baseline error distribution.

**Problem.** Unlike proportional-hazards models, AFT coefficients are invariant to omitted independent frailty terms and interpret directly as multiplicative fold-changes in median survival time.

**How the definition helps.** Taking logarithms conjugates multiplicative time scaling into an ordinary linear location-scale regression model amenable to censored MLE or rank-based estimation (our own). Choosing the baseline error distribution (or fitting semiparametric rank estimators under censoring) carries the inferential work (our own).

**Wikipedia:** [Accelerated failure time model](https://en.wikipedia.org/wiki/Accelerated_failure_time_model). It says: “Whereas a proportional hazards model assumes that the effect of a covariate is to multiply the hazard by some constant, an AFT model assumes that the effect of a covariate is to accelerate or decelerate the life course of a disease by some constant.”

**Sources:**

- L. J. Wei, Statistics in Medicine 11 (1992)

### Instantaneous hazard rate turns survival laws into exponentials

**Remember:** Defining hazard h(t) = −d/dt log S(t) writes survival as exp(−∫h) and turns independent competing risks into sums.

*True by definition.* Rank \#9443. MSC 62N01 (Censored data models), 62N05. arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a positive lifetime T with survival function S(t) = P(T &gt; t) and density f(t), the hazard function is h(t) = f(t)/S(t) = −d/dt log S(t), with cumulative hazard H(t) = ∫₀ᵗ h(u) du.

**Problem.** Every continuous lifetime law is uniquely recovered as S(t) = exp(−H(t)), any nonnegative function with ∫₀∞ h = ∞ is a valid hazard, and the minimum of independent lifetimes has hazard equal to the sum of their hazards.

**How the definition helps.** Integrating −S'(t)/S(t) = h(t) from 0 to t gives S(t) = exp(−H(t)) in one line, removing the monotonicity constraint on S (our own). Taking the logarithm of S<sub>min</sub>(t) = ∏ S<sub>j</sub>(t) immediately sums the individual hazards (our own).

**Wikipedia:** [Survival analysis](https://en.wikipedia.org/wiki/Survival_analysis). It says: “The hazard function h is defined as the event rate at time t, conditional on survival at time t. The hazard function must be non-negative, λ(t) ≥ 0, and its integral over \[0, ∞) must be infinite”

**Sources:**

- J. D. Kalbfleisch and R. L. Prentice, The Statistical Analysis of Failure Time Data, 2nd ed. (2002)

### Delayed-entry conditioning removes selection bias from truncated lifetimes

**Remember:** Conditioning each truncated lifetime on exceeding its entry threshold eliminates length-biased survival distortion.

*Rules out counterexamples.* Rank \#9468. MSC 62N01 (Censored data models). arXiv stat.ME. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Left truncation (delayed entry) omits every subject whose failure time T falls below an entry threshold L completely from the sample, observing only pairs (L, T) conditional on T &gt; L.

**Problem.** Dividing each unit's likelihood contribution by S(L) (equivalently, entering the unit into the risk set only after time L) yields consistent Kaplan–Meier and Cox estimates without immortal-time or length bias.

**How the definition helps.** Because unobserved pre-entry deaths are absent even from the sample count, conditioning on T &gt; L restores the exact conditional hazard at every post-entry risk time (our own). Estimating the lower tail below the earliest observed entry time remains unidentifiable without parametric assumptions (our own).

**Wikipedia:** [Truncation (statistics)](https://en.wikipedia.org/wiki/Truncation_%28statistics%29). It says: “A truncated sample can be thought of as being equivalent to an underlying sample with all values outside the bounds entirely omitted, with not even a count of those omitted being kept.”

**Sources:**

- J. P. Klein and M. L. Moeschberger, Survival Analysis (2003)

### Relative survival isolates disease mortality from competing background deaths

**Remember:** Dividing patient survival by matched population survival separates excess disease mortality without cause-of-death labels.

*True by definition.* Rank \#12088. MSC 62N01 (Censored data models), 62P10. arXiv stat.AP, stat.ME. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Relative survival is the ratio S<sub>obs</sub>(t)/S<sub>exp</sub>(t) of observed overall survival in a patient cohort to the expected survival of a demographically matched general population free of the disease.

**Problem.** Under an additive excess-hazard decomposition λ<sub>obs</sub> = λ<sub>exp</sub> + λ<sub>excess</sub>, relative survival equals exp(−∫₀<sup>t</sup> λ<sub>excess</sub>(u) du), isolating net disease mortality even when death certificates misclassify competing causes.

**How the definition helps.** Because multiplicative survival ratios correspond to subtracting the known population background hazard, competing background mortality cancels without requiring unreliable cause-of-death coding (our own). Ensuring the reference life table truly matches patient comorbidities and adjusting for informative censoring carry the epidemiological work (our own).

**Wikipedia:** [Relative survival](https://en.wikipedia.org/wiki/Relative_survival). It says: “Relative survival of a disease, in survival analysis, is calculated by dividing the overall survival after diagnosis by the survival as observed in a similar population not diagnosed with that disease.”

**Sources:**

- P. W. Dickman, A. Sloggett, M. Hills, and T. Hakulinen, Statistics in Medicine 23 (2004)

### Parallel trends let difference-in-differences cancel fixed bias and common shocks

**Remember:** Under parallel untreated trends, subtracting control-group changes from treated changes cancels group gaps and time shocks.

*Rules out counterexamples.* Rank \#2710. MSC 62P20 (Applications of statistics to economics), 62D20, 97B10. arXiv econ.EM, stat.ME. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Difference-in-differences (DiD) estimates the average treatment effect on the treated by subtracting the pre-to-post average outcome change in an untreated control group from the corresponding change in the treated group.

**Problem.** Whenever treated and control groups would have followed parallel trends absent treatment, the double difference identifies the causal treatment effect nonparametrically despite arbitrary time-invariant selection differences and common macro shocks.

**How the definition helps.** Differencing over time kills fixed group heterogeneity, and differencing across groups kills shared time trends simultaneously (our own). Verifying parallel trends (which are scale-dependent) and avoiding negative-weight bias under staggered treatment adoption carry the modern econometric work (our own).

**Wikipedia:** [Difference in differences](https://en.wikipedia.org/wiki/Difference_in_differences). It says: “It calculates the effect of a treatment (i.e., an explanatory variable or an independent variable) on an outcome (i.e., a response variable or dependent variable) by comparing the average change over time in the outcome variable for the treatment group to the average change over time for the control group.”

**Sources:**

- D. Card and A. B. Krueger, American Economic Review 84 (1994)

### An exogenous instrument identifies causal slopes under unobserved confounding

**Remember:** A variable shifting treatment X while orthogonal to error ε identifies causal slope β as Cov(Z,Y)/Cov(Z,X).

*True by definition.* Rank \#5890. MSC 62P20 (Applications of statistics to economics), 62D20. arXiv econ.EM, stat.ME. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** In a linear model Y = α + βX + ε where X may correlate with unobserved error ε, an instrumental variable Z satisfies relevance (Cov(Z, X) ≠ 0) and exclusion/exogeneity (Cov(Z, ε) = 0).

**Problem.** Even when OLS is inconsistent because Cov(X, ε) ≠ 0, the causal slope is identified by β = Cov(Z, Y)/Cov(Z, X), estimated consistently by two-stage least squares.

**How the definition helps.** Taking the covariance of both sides of Y = α + βX + ε with the probe Z gives Cov(Z, Y) = β·Cov(Z, X) + Cov(Z, ε) (our own). Exogeneity kills the error term and relevance lets us divide by Cov(Z, X) (our own).

**Wikipedia:** [Instrumental variables](https://en.wikipedia.org/wiki/Instrumental_variables). It says: “When used, a valid instrument changes the explanatory variable (the variable correlated with the endogenous variable) but has no independent effect on the dependent variable and is not correlated with the error term, thus allowing a researcher or analyst to uncover the true causal effect”

**Sources:**

- P. G. Wright, The Tariff on Animal and Vegetable Oils (1928)
- J. D. Angrist, G. W. Imbens, and D. B. Rubin, Identification of Causal Effects Using Instrumental Variables, J. Amer. Statist. Assoc. 91 (1996) 444–455

### Within-unit demeaning annihilates correlated time-invariant confounders

**Remember:** Subtracting each panel unit's time mean eliminates arbitrary unobserved fixed confounders correlated with regressors.

*True by definition.* Rank \#5915. MSC 62P20 (Applications of statistics to economics), 62J05. arXiv econ.EM, stat.ME. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A panel fixed-effects model assigns each longitudinal subject i an unrestricted time-invariant intercept α<sub>i</sub> in y<sub>it</sub> = α<sub>i</sub> + x<sub>it</sub>ᵀβ + ε<sub>it</sub>, estimated by applying OLS to within-subject time-demeaned variables.

**Problem.** Even when unobserved unit attributes α<sub>i</sub> are arbitrarily correlated with covariates x<sub>it</sub> (invalidating random-effects estimators), the within estimator remains unbiased and consistent for β as N → ∞.

**How the definition helps.** Projecting out the unit-indicator subspace annihilates all N nuisance intercepts α<sub>i</sub> identically without estimating them consistently (avoiding the Neyman–Scott incidental-parameters trap in linear models) (our own). Time-varying omitted confounders, measurement error amplified by differencing, and nonlinear panel models still break simple demeaning (our own).

**Wikipedia:** [Fixed effects model](https://en.wikipedia.org/wiki/Fixed_effects_model). It says: “In panel data analysis the term fixed effects estimator (also known as the within estimator) is used to refer to an estimator for the coefficients in the regression model including those fixed effects (one time-invariant intercept for each subject).”

**Sources:**

- J. M. Wooldridge, Econometric Analysis of Cross Section and Panel Data (2010)

### Cumulative income Lorenz curves pin down transfer-monotone inequality orders

**Remember:** Plotting cumulative income against population share gives a scale-free order equivalent to Pigou–Dalton transfers.

*True by definition.* Rank \#7679. MSC 62P25 (Applications of statistics to social sciences), 62P20. arXiv econ.GN, stat.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Lorenz curve L(p) plots the cumulative share of total income or wealth held by the poorest fraction p ∈ \[0, 1\] of a population, with twice the area between L(p) and the equality diagonal y = p equal to the Gini coefficient.

**Problem.** Atkinson's theorem proves that one distribution's Lorenz curve lies everywhere above another's if and only if every concave increasing social welfare function prefers it (equivalently, it arises via progressive Pigou–Dalton transfers).

**How the definition helps.** Normalizing both axes to cumulative proportions \[0, 1\] makes the curve scale- and population-invariant while turning progressive transfers into strict upward shifts of the convex graph (our own). Comparing crossing Lorenz curves requires choosing a specific scalar index such as Gini or Atkinson with explicit distributional weights (our own).

**Wikipedia:** [Lorenz curve](https://en.wikipedia.org/wiki/Lorenz_curve). It says: “It is often used to represent income distribution, where it shows for the bottom x% of households, what percentage (y%) of the total income they have.”

**Sources:**

- A. B. Atkinson, Journal of Economic Theory 2 (1970)

### Stratified hypergeometric conditioning powers Cochran–Mantel–Haenszel tests

**Remember:** Summing centered 2×2 cell counts across matched strata tests common association consistently even in sparse tables.

*True by definition.* Rank \#7709. MSC 62P10 (Applications of statistics to biology and medical sciences; meta analysis), 62H17. arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Cochran–Mantel–Haenszel (CMH) test sums the differences between observed and null-expected counts across K stratified 2 × 2 contingency tables, normalized by the sum of their exact hypergeometric variances.

**Problem.** Unlike unconditional maximum likelihood (which suffers Neyman–Scott inconsistency as strata K → ∞ with few subjects per stratum), the CMH test and common-odds-ratio estimator remain consistent across arbitrarily many sparse matched strata.

**How the definition helps.** Conditioning on each stratum's row and column margins eliminates K nuisance stratum parameters before summing independent score pieces across strata (our own). Detecting effect-measure modification (heterogeneous odds ratios across strata, where opposing signs cancel) requires a separate homogeneity test (our own).

**Wikipedia:** [Cochran–Mantel–Haenszel statistics](https://en.wikipedia.org/wiki/Cochran%E2%80%93Mantel%E2%80%93Haenszel_statistics). It says: “It allows an investigator to test the association between a binary predictor or treatment and a binary outcome such as case or control status while taking into account the stratification. Unlike the McNemar test, which can only handle pairs, the CMH test handles arbitrary strata sizes.”

**Sources:**

- N. Mantel and W. Haenszel, J. Natl. Cancer Inst. 22 (1959)

### Signal detection theory decouples perceptual sensitivity from response bias

**Remember:** Separating Gaussian distribution gap d′ from decision threshold c decouples perceptual accuracy from criterion bias.

*True by definition.* Rank \#9493. MSC 62P15 (Applications of statistics to psychology), 62F03. arXiv stat.AP, q-bio.NC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Signal detection theory models binary perceptual decisions as comparing a noisy internal variable (normal under noise vs shifted normal under signal) against an adjustable criterion threshold c, summarizing discriminability by d′ = Φ⁻¹(Hit) − Φ⁻¹(FA).

**Problem.** Varying motivation, stakes, or prior signal prevalence moves only the criterion c along a fixed ROC curve while leaving the sensitivity index d′ invariant, separating true sensory capacity from response conservatism.

**How the definition helps.** Converting hit and false-alarm rates to normal z-scores cancels the decision cutoff c identically upon subtraction, isolating the pure signal-to-noise separation d′ (our own). Testing equal-variance normality assumptions requires multi-criterion confidence-rating ROC curves (our own).

**Wikipedia:** [Detection theory](https://en.wikipedia.org/wiki/Detection_theory). It says: “The theory can explain how changing the threshold will affect the ability to discern, often exposing how adapted the system is to the task, purpose or goal at which it is aimed.”

**Sources:**

- D. M. Green and J. A. Swets, Signal Detection Theory and Psychophysics (1966)

### True-score error orthogonality pins down psychometric test reliability

**Remember:** Splitting observed test scores into true score plus uncorrelated error expresses reliability directly from variance ratios.

*True by definition.* Rank \#10296. MSC 62P15 (Applications of statistics to psychology), 91C05, 97D60. arXiv stat.AP, stat.ME. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Classical test theory decomposes an examinee's observed score X = T + E into a true score T = E\[X\] and a zero-mean measurement error E uncorrelated with T and with errors on parallel tests, defining reliability as ρ = Var(T)/Var(X).

**Problem.** Error orthogonality forces Var(X) = Var(T) + Var(E), immediately giving the Spearman–Brown prophecy formula for test lengthening, attenuation correction for correlations, and Cronbach's α lower bound on reliability.

**How the definition helps.** Uncorrelated additive errors make total score variance decompose additively across true and error components so correlation between parallel forms equals ρ directly (our own). Verifying tau-equivalence and separating item difficulty from person ability shift modern psychometrics to item response theory (our own).

**Wikipedia:** [Classical test theory](https://en.wikipedia.org/wiki/Classical_test_theory). It says: “It is a theory of testing based on the idea that a person's observed or obtained score on a test is the sum of a true score (error-free score) and an error score. Generally speaking, the aim of classical test theory is to understand and improve the reliability of psychological tests.”

**Sources:**

- F. M. Lord and M. R. Novick, Statistical Theories of Mental Test Scores (1968)

### Acceptance-number plans bound producer and consumer risks without full inspection

**Remember:** Accepting a lot iff sample defects ≤ c defines an exact OC curve controlling both producer and consumer defect risks.

*True by definition.* Rank \#11746. MSC 62P30 (Applications of statistics in engineering and industry; control charts), 62D05. arXiv stat.AP, stat.ME. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** An acceptance sampling plan draws a random sample of size n from a production lot and accepts the lot if and only if the number of defective items does not exceed a pre-specified acceptance number c.

**Problem.** The hypergeometric (or binomial) operating characteristic curve P<sub>a</sub>(p) pins down both the producer's risk at acceptable quality level and the consumer's risk at rejectable quality level without 100% or destructive testing.

**How the definition helps.** Reducing lot disposition to a single threshold c on sample defect count turns quality contracts into two elementary tail-probability inequalities solved for (n, c) (our own). Recognizing that acceptance sampling filters bad lots rather than improving process quality shifts prevention upstream to SPC (our own).

**Wikipedia:** [Acceptance sampling](https://en.wikipedia.org/wiki/Acceptance_sampling). It says: “Most often a producer supplies a consumer with several items and a decision to accept or reject the items is made by determining the number of defective items in a sample from the lot. The lot is accepted if the number of defects falls below where the acceptance number or otherwise the lot is rejected.”

**Sources:**

- H. F. Dodge and H. G. Romig, Sampling Inspection Tables (1944)

### Distinct test rates identify disease prevalence linearly

**Remember:** When diseased and healthy test rates satisfy p ≠ h, inverting r = h + (p − h)q identifies prevalence unbiasedly.

*Rules out counterexamples.* Rank \#13041. MSC 62P10 (Applications of statistics to biology and medical sciences; meta analysis). arXiv stat.AP, stat.ME. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Suppose a reading falls in a chosen set with known chance p for diseased people and h for healthy people, where p ≠ h. The prevalence estimate is (observed fraction in the set − h)/(p − h).

**Problem.** For independent readings from one population, the prevalence estimate is unbiased for the prevalence q, the fraction of people with the disease. Its mean squared error tends to zero as the sample grows.

**How the definition helps.** At prevalence q, a reading falls in the set with chance r = h + (p − h)q, and the prevalence estimate inverts that line (our own). The observed fraction of n readings has mean r, so the estimate has mean q and variance r(1 − r)/(n(p − h)²), which tends to zero (our own). If p = h, then r does not change with q, so the readings say nothing about prevalence (our own).

**Paper or page:** [Analysis of Diagnostics (Part I): Prevalence, Uncertainty Quantification, and Machine Learning](https://arxiv.org/abs/2309.00645v2). It says: “is an unbiased estimate of q that converges in mean-square as s → ∞”

**Sources:**

- [Analysis of Diagnostics (Part I): Prevalence, Uncertainty Quantification, and Machine Learning (arXiv 2309.00645v2)](https://arxiv.org/abs/2309.00645v2)

### Scaled chi-squared ratios make the F-distribution a universal ANOVA table

**Remember:** Taking the ratio of two independent mean-squares cancels σ² identically into one pivotal table indexed by (d₁, d₂).

*True by definition.* Rank \#3439. MSC 62Q05 (Statistical tables), 62E15. arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Snedecor's F-distribution with (d₁, d₂) degrees of freedom is the law of (U/d₁)/(V/d₂), where U \~ χ²<sub>d₁</sub> and V \~ χ²<sub>d₂</sub> are independent chi-squared random variables.

**Problem.** Because the unknown error variance σ² cancels identically between numerator and denominator mean squares, one universal table indexed solely by (d₁, d₂) powers exact ANOVA, linear-model nested tests, and two-sample variance ratios.

**How the definition helps.** Constructing F directly as a ratio of independent normalized chi-squared variables makes scale-invariance and exact reciprocity (1/F<sub>d₁,d₂</sub> =<sup>d</sup> F<sub>d₂,d₁</sub>) immediate one-line identities (our own). Robustness to non-normality—where variance-ratio F-tests become sensitive to kurtosis—carries the modeling caution (our own).

**Wikipedia:** [F-distribution](https://en.wikipedia.org/wiki/F-distribution). It says: “the F-distribution or F-ratio, also known as Snedecor's F distribution or the Fisher–Snedecor distribution (after Ronald Fisher and George W. Snedecor), is a continuous probability distribution that arises frequently as the null distribution of a test statistic, most notably in the analysis of variance (ANOVA) and other F-tests.”

**Sources:**

- R. A. Fisher, Proc. Int. Math. Congress Toronto (1924)

### The Studentized range pivot packs all pairwise mean tests into one table

**Remember:** Dividing the max–min sample mean range by pooled standard error gives one pivotal table controlling all k(k−1)/2 pairs.

*True by definition.* Rank \#7740. MSC 62Q05 (Statistical tables), 62J15. arXiv stat.ME. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Studentized range statistic q = (ȳ<sub>max</sub> − ȳ<sub>min</sub>) / (s/√n) divides the range of k independent normal sample means by an independent pooled root-mean-square standard error s/√n.

**Problem.** Its distribution depends only on (k, ν) and neither μ nor σ, so a single critical value q<sub>α,k,ν</sub> simultaneously guarantees exact familywise Type-I error α across all k(k − 1)/2 pairwise comparisons in Tukey's HSD test.

**How the definition helps.** Canceling μ by differencing and σ by dividing by pooled s makes the worst-case pairwise gap pivotal, and bounding the maximum range automatically bounds every smaller pair (our own). Extending exactness to unequal group sizes (Tukey–Kramer) shifts the proof work to Hayter's conservativeness theorem (our own).

**Wikipedia:** [Studentized range distribution](https://en.wikipedia.org/wiki/Studentized_range_distribution). It says: “Suppose that we take a sample of size n from each of k populations with the same normal distribution N(μ, σ2) and suppose that y¯min is the smallest of these sample means and y¯max is the largest of these sample means, and suppose s² is the pooled sample variance from these samples. Then the following statistic has a Studentized range distribution.”

**Sources:**

- J. W. Tukey, Biometrics 5 (1949)

### Mills ratio yields sharp rational bounds for extreme Gaussian tails

**Remember:** Dividing the normal survival tail by its density cancels exp(−x²/2) and gives elementary bounds x/(x²+1) &lt; m(x) &lt; 1/x.

*True by definition.* Rank \#8671. MSC 62Q05 (Statistical tables), 60E15. arXiv math.PR, stat.OT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Mills ratio of a continuous random variable X with density f and survival function F̄ is m(x) = F̄(x)/f(x), the exact reciprocal of the hazard rate.

**Problem.** For the standard normal law, integration by parts gives the elementary two-sided bound x/(x² + 1) &lt; m(x) &lt; 1/x for all x &gt; 0, evaluating extreme tail probabilities far beyond printed tables and pinning down truncated-normal expectations via the inverse Mills ratio.

**How the definition helps.** Factoring out the rapidly decaying Gaussian density φ(x) leaves a slowly varying rational-like ratio m(x) \~ 1/x amenable to repeated integration by parts and continued fractions (our own). Avoiding numerical cancellation in 1 − Φ(x) for large x shifts computation to continued fractions for m(x) directly (our own).

**Wikipedia:** [Mills ratio](https://en.wikipedia.org/wiki/Mills_ratio). It says: “In probability theory, the Mills ratio (or Mills's ratio) of a continuous random variable X is the function m(x):=F¯(x)f(x), where f(x) is the probability density function, and F¯(x):=Pr⁡\[X&gt;x\]=∫x+∞f(u)du is the complementary cumulative distribution function (also called survival function).”

**Sources:**

- J. P. Mills, Biometrika 18 (1926)

### Double-centering distances turns metric MDS into exact Gram eigendecomposition

**Remember:** Double-centering squared distances turns Euclidean dissimilarities into a Gram matrix whose eigenvectors recover points.

*True by definition.* Rank \#7767. MSC 62R20 (Statistics on metric spaces), 62H25, 91C15. arXiv stat.ME, stat.ML. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Classical multidimensional scaling (MDS) maps an n × n dissimilarity matrix D into low-dimensional Euclidean coordinates by forming the double-centered matrix B = −(1/2) H D<sup>(2)</sup> H and taking its top eigenvectors.

**Problem.** Schoenberg's theorem proves D is a Euclidean distance matrix if and only if B is positive semidefinite, in which case its positive eigenpairs reconstruct the exact point configuration up to rigid isometry.

**How the definition helps.** Expanding d<sub>ij</sub>² = ‖x<sub>i</sub>‖² + ‖x<sub>j</sub>‖² − 2⟨x<sub>i</sub>, x<sub>j</sub>⟩ shows that subtracting row and column means cancels the squared norms cleanly, exposing the centered Gram matrix X Xᵀ (our own). Embedding genuinely non-Euclidean or noisy dissimilarities shifts work to iterative stress minimization (non-metric MDS) (our own).

**Wikipedia:** [Multidimensional scaling](https://en.wikipedia.org/wiki/Multidimensional_scaling). It says: “Given a distance matrix with the distances between each pair of objects in a set, and a chosen number of dimensions, N, an MDS algorithm places each object into N-dimensional space (a lower-dimensional representation) such that the between-object distances are preserved as well as possible.”

**Sources:**

- W. S. Torgerson, Psychometrika 17 (1952)

### Minimal-support B-splines turn functional curve smoothing into banded algebra

**Remember:** Basis splines of minimal local support uniquely span every spline space while keeping functional regression matrices banded.

*True by definition.* Rank \#8703. MSC 62R10 (Functional data analysis), 65D07. arXiv stat.ME, math.NA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A B-spline of order n is a nonnegative piecewise polynomial of degree n − 1 over a knot sequence constructed to have the smallest possible compact support consistent with its smoothness.

**Problem.** The Curry–Schoenberg theorem proves that every spline of that degree and knot multiplicity has a unique B-spline expansion, making penalized functional regression and curve registration O(K)-sparse banded linear systems.

**How the definition helps.** Minimal local overlap means each basis function interacts only with its immediate neighbors, eliminating both Runge's polynomial oscillations and dense ill-conditioned Vandermonde matrices (our own). Choosing knot placement and roughness-penalty smoothing parameters carries the statistical tuning work (our own).

**Wikipedia:** [B-spline](https://en.wikipedia.org/wiki/B-spline). It says: “Any spline function of a specific degree can be uniquely expressed as a linear combination of B-splines of that degree over the same knots, a property that makes them versatile in mathematical modeling.”

**Sources:**

- C. de Boor, A Practical Guide to Splines (1978)

### Hash-row minima give sublinear Count–Min streaming frequency bounds

**Remember:** Hashing stream items into d counter rows and taking the minimum bounds frequency overestimation in sublinear memory.

*True by definition.* Rank \#9521. MSC 62R07 (Statistical aspects of big data and data science), 68W20. arXiv cs.DS, stat.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Count–Min sketch maintains a d × w table of counters indexed by d independent hash functions; each arriving item increments its d hashed cells, and its frequency estimate is the minimum across those d counters.

**Problem.** Using only O(ε⁻¹ log(1/δ)) space independent of stream universe size, every queried frequency never underestimates and exceeds the true count by at most ε‖a‖₁ with probability at least 1 − δ.

**How the definition helps.** Nonnegative stream counts make every hashed counter an upper bound on the true count, so taking the minimum across d independent rows amplifies Markov's tail bound exponentially to δ = e<sup>−d</sup> (our own). Handling negative turnstile updates requires replacing minima by signed medians in Count-Sketch (our own).

**Wikipedia:** [Count–min sketch](https://en.wikipedia.org/wiki/Count%E2%80%93min_sketch). It says: “In computing, the count–min sketch (CM sketch) is a probabilistic data structure that serves as a frequency table of events in a stream of data. It uses hash functions to map events to frequencies, but unlike a hash table uses only sub-linear space, at the expense of overcounting some events due to collisions.”

**Sources:**

- G. Cormode and S. Muthukrishnan, Journal of Algorithms 55 (2005)

### Detailed balance lets Metropolis–Hastings sample unnormalized posteriors

**Remember:** Enforcing pairwise reversibility π(x)P(x, y) = π(y)P(y, x) preserves π while cancelling its normalizing constant.

*True by definition.* Rank \#1184. MSC 62-08 (Computational methods for problems pertaining to statistics), 62F15. arXiv stat.CO, stat.ME. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Markov transition kernel P satisfies detailed balance for π if π(x)P(x, y) = π(y)P(y, x) for all x, y; Metropolis–Hastings enforces this by accepting proposal y \~ q(·\|x) with probability min(1, π(y)q(x\|y)/(π(x)q(y\|x))).

**Problem.** The Metropolis–Hastings chain has π as a stationary distribution while requiring only ratios π(y)/π(x), bypassing intractable normalizing constants in Bayesian posteriors.

**How the definition helps.** Summing π(x)P(x, y) = π(y)P(y, x) over x immediately yields ∑<sub>x</sub> π(x)P(x, y) = π(y), proving stationarity in one line (our own). Because the acceptance ratio depends only on π(y)/π(x), any unknown constant Z in π(x) = π̃(x)/Z cancels identically (our own).

**Wikipedia:** [Metropolis–Hastings algorithm](https://en.wikipedia.org/wiki/Metropolis%E2%80%93Hastings_algorithm). It says: “A sufficient but not necessary condition is detailed balance, which requires that each transition x → x' is reversible: for every pair of states x, x', the probability of being in state x and transitioning to state x' must be equal to the probability of being in state x' and transitioning to state x”

**Sources:**

- W. K. Hastings, Monte Carlo Sampling Methods Using Markov Chains and Their Applications, Biometrika 57 (1970) 97–109

### Infinite exchangeability represents data as conditionally i.i.d. given a prior

**Remember:** Finite permutation invariance makes an infinite sequence a conditionally i.i.d. mixture over a latent prior.

*True by definition.* Rank \#952. MSC 62A01 (Foundations and philosophical topics in statistics), 60G09, 62F15. arXiv math.ST, math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An infinite sequence of random variables X₁, X₂, … is exchangeable if every finite permutation of its indices leaves its joint distribution unchanged.

**Problem.** De Finetti's theorem states that every infinitely exchangeable sequence of Bernoulli (or real-valued) random variables is conditionally i.i.d. given a latent random probability measure, justifying a Bayesian prior over parameters.

**How the definition helps.** Permutation symmetry makes the empirical distribution of the first n observations converge almost surely to a random limiting law μ, and conditioning on μ removes order dependence completely (our own). Note that finite exchangeability alone can fail the mixture representation when correlations are negative, as in drawing without replacement (our own).

**Wikipedia:** [De Finetti's theorem](https://en.wikipedia.org/wiki/De_Finetti%27s_theorem). It says: “A sequence of random variables is called exchangeable if the joint distribution of the sequence is unchanged by any permutation of a finite set of indices.”

**Sources:**

- B. de Finetti, La prévision: ses lois logiques, ses sources subjectives, Ann. Inst. H. Poincaré 7 (1937) 1–68
- E. Hewitt and L. J. Savage, Symmetric measures on Cartesian products, Trans. Amer. Math. Soc. 80 (1955) 470–501

### Shortest two-part code length unifies likelihood fit and model complexity

**Remember:** Measuring model quality by universal code length turns statistical model selection into lossless data compression.

*Makes the theorem clean to state or prove.* Rank \#7967. MSC 62A01 (Foundations and philosophical topics in statistics), 62B10, 68Q32. arXiv math.ST, cs.LG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The minimum description length (MDL) principle assigns each model class M a universal code length L<sub>M</sub>(x<sup>n</sup>) = −log p<sub>M</sub>(x<sup>n</sup>) (such as normalized maximum likelihood or a two-part code encoding parameters plus residuals) and selects the model minimizing total description length.

**Problem.** Under the MDL criterion, Kraft's inequality turns prefix code lengths into probability distributions, automatically penalizing parametric complexity (asymptotically matching BIC's (k/2) log n penalty) to achieve consistent model selection.

**How the definition helps.** Identifying code length with negative log-probability makes maximizing likelihood equivalent to minimizing residual bits, while encoding a k-parameter model to O(n<sup>-1/2</sup>) precision costs (k/2) log n bits (our own). Computing exact normalized maximum likelihood regret requires bounding the complexity integral over the parameter space (our own).

**Wikipedia:** [Minimum description length](https://en.wikipedia.org/wiki/Minimum_description_length). It says: “Minimum description length (MDL) is a model selection principle where the shortest description of the data is judged to be the best model. MDL methods learn through a data compression perspective and are sometimes described as mathematical applications of Occam's razor.”

**Sources:**

- J. Rissanen, Modeling by Shortest Data Description, Automatica 14 (1978) 465–471
- P. D. Grünwald, The Minimum Description Length Principle (2007)

### Closed convex credal sets represent partial beliefs via lower expectations

**Remember:** Taking a closed convex set of probability laws reduces imprecise lower expectations to minima over extreme points.

*True by definition.* Rank \#11853. MSC 62A01 (Foundations and philosophical topics in statistics), 62C10. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A credal set K(X) is a closed convex set of probability distributions representing partial or imprecise belief about X. Its lower and upper previsions for a gamble f are E\_\[f\] = inf<sub>μ ∈ K(X)</sub> ∫ f dμ and E‾\[f\] = sup<sub>μ ∈ K(X)</sub> ∫ f dμ.

**Problem.** By the Krein–Milman theorem, every coherent lower prevision over a compact convex credal set is attained at its extreme points, and Walley's envelope theorem equates coherent imprecise probabilities with closed convex credal sets.

**How the definition helps.** Linearity of expectation in μ forces its minimum and maximum over a compact convex set to occur on the extreme points ext\[K(X)\], collapsing infinite imprecise inference to finite vertex checks in discrete models (our own). Updating via generalized Bayes' rule conditions each extreme point separately (our own).

**Wikipedia:** [Credal set](https://en.wikipedia.org/wiki/Credal_set), [Imprecise probability](https://en.wikipedia.org/wiki/Imprecise_probability). It says: “If a credal set K(X) is closed and convex, then, by the Krein–Milman theorem, it can be equivalently described by its extreme points ext\[K(X)\].”

**Sources:**

- I. Levi, The Enterprise of Knowledge (1980)
- P. Walley, Statistical Reasoning with Imprecise Probabilities (1991)

### Subset mass functions generalize probabilities into belief and plausibility bounds

**Remember:** Assigning mass m(B) to subsets splits probability into Bel(A) ≤ Pl(A) without forcing prior ignorance.

*True by definition.* Rank \#12179. MSC 62A01 (Foundations and philosophical topics in statistics), 62A86. arXiv math.ST, cs.AI. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** In Dempster–Shafer theory, a basic probability assignment distributes total mass 1 over nonempty subsets B of a frame Ω. The belief Bel(A) sums m(B) over subsets B ⊆ A, while plausibility Pl(A) sums m(B) over subsets intersecting A.

**Problem.** Belief and plausibility satisfy Bel(A) ≤ Pl(A) and Pl(A) = 1 − Bel(A<sup>c</sup>), recovering classical additive probability when mass sits only on singletons and recovering m uniquely from Bel via Möbius inversion on the subset lattice.

**How the definition helps.** Putting mass on multi-element sets distinguishes lack of evidence from evidence against A, since mass on Ω raises Pl(A) without raising Bel(A) (our own). Combining independent bodies of evidence multiplies masses on intersecting focal sets and renormalizes out empty intersections (our own).

**Wikipedia:** [Dempster–Shafer theory](https://en.wikipedia.org/wiki/Dempster%E2%80%93Shafer_theory). It says: “The theory allows one to combine evidence from different sources and arrive at a degree of belief (represented by a mathematical object called belief function) that takes into account all the available evidence.”

**Sources:**

- A. P. Dempster, Upper and Lower Probabilities Induced by a Multivalued Mapping, Ann. Math. Statist. 38 (1967) 325–339
- G. Shafer, A Mathematical Theory of Evidence (1976)

### Completeness lets Basu prove independence from ancillary statistics

**Remember:** An ancillary statistic's θ-free law forces independence from every boundedly complete sufficient statistic.

*Rules out counterexamples.* Rank \#2889. MSC 62B05 (Sufficient statistics and fields). arXiv stat.TH, math.ST. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A statistic T is sufficient if the conditional law of the data given T is the same for all θ. It is boundedly complete if every bounded g with Eθ\[g(T)\] = 0 for all θ has g(T) = 0 almost surely under every θ. An ancillary statistic has the same law under every θ.

**Problem.** A boundedly complete sufficient statistic is independent of every ancillary statistic. For example, the mean and variance of a normal sample are independent.

**How the definition helps.** For an ancillary event A, sufficiency makes Pθ(A ∣ T) − Pθ(A) one bounded function of T with mean zero, so completeness gives independence (our own). For a normal sample of fixed variance, the sample mean is complete sufficient and the sample variance is ancillary (our own). For uniform draws on \[0, θ\], the extrema are sufficient but not complete, and their nonconstant ratio is ancillary for samples larger than one (our own).

**Wikipedia:** [Basu's theorem](https://en.wikipedia.org/wiki/Basu%27s_theorem), [Completeness (statistics)](https://en.wikipedia.org/wiki/Completeness_%28statistics%29), [Ancillary statistic](https://en.wikipedia.org/wiki/Ancillary_statistic). It says: “Basu's theorem states that any boundedly complete and sufficient statistic is independent of any ancillary statistic.”

**Sources:**

- [D. Basu, On Statistics Independent of a Complete Sufficient Statistic, Sankhyā 15 (1955) 377–380](https://doi.org/10.1007/978-1-4419-5825-9_14)

### Convex f-divergences satisfy nonnegativity and data processing by Jensen's inequality

**Remember:** Defining D<sub>f</sub>(P ‖ Q) = ∫ f(dP/dQ) dQ for convex f (f(1)=0) gives nonnegativity and data processing by Jensen.

*True by definition.* Rank \#2913. MSC 62B10 (Statistical aspects of information-theoretic topics), 94A17. arXiv math.ST, math.IT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a convex function f : (0, ∞) → ℝ with f(1) = 0, the Csiszár f-divergence between probability measures P ≪ Q is D<sub>f</sub>(P ‖ Q) = ∫ f(dP/dQ) dQ, encompassing KL divergence (t log t), total variation (\|t − 1\|/2), squared Hellinger ((√t − 1)²), and χ² ((t − 1)²).

**Problem.** Every f-divergence is nonnegative, jointly convex in (P, Q), and satisfies the data-processing inequality D<sub>f</sub>(KP ‖ KQ) ≤ D<sub>f</sub>(P ‖ Q) for every Markov kernel K, with equality when K is sufficient.

**How the definition helps.** Applying Jensen's inequality globally gives D<sub>f</sub>(P ‖ Q) ≥ f(∫ (dP/dQ) dQ) = f(1) = 0, and applying conditional Jensen's inequality inside the Markov transition K averages the likelihood ratio before applying convex f, shrinking the divergence (our own).

**Wikipedia:** [F-divergence](https://en.wikipedia.org/wiki/F-divergence), [Data processing inequality](https://en.wikipedia.org/wiki/Data_processing_inequality). It says: “In probability theory, an f-divergence is a certain type of function Df(P‖Q) that measures the difference between two probability distributions P and Q. Many common divergences, such as KL-divergence, Hellinger distance, and total variation distance, are special cases of f-divergence.”

**Sources:**

- I. Csiszár, Information-Type Measures of Difference of Probability Distributions and Indirect Observations, Studia Sci. Math. Hungar. 2 (1967) 299–318
- F. Liese and I. Vajda, On Divergences and Informations in Statistics and Information Theory, IEEE Trans. Inform. Theory 52 (2006) 4394–4412

### A channel is more informative exactly when the other is its garbling

**Remember:** Experiment Q₁ dominates Q₂ for every decision task iff Q₂ is a random garbling of Q₁'s signal.

*Makes the theorem clean to state or prove.* Rank \#6811. MSC 62B15 (Theory of statistical experiments), 62C05. arXiv math.OC, math.ST. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** An observation channel gives, for each hidden state, a probability distribution on signals. Q₂ is a garbling of Q₁ if Q₂ comes from passing the signal of Q₁ through a second random map that does not see the state.

**Problem.** For finite state and signal spaces, Q₂ is a garbling of Q₁ exactly when Q₁ performs at least as well in every finite-action decision problem.

**How the definition helps.** A decision maker who sees Q₁ can apply the garbling and then copy any decision rule for Q₂, so Q₁ does at least as well (our own). Blackwell’s converse uses convex separation to find one garbling that works for every state (our own).

**Paper or page:** [Zero-Sum Games involving Teams against Teams: Existence of Equilibria, and Comparison and Regularity in Information](https://arxiv.org/abs/2206.12048v1). It says: “The information structure induced by channel Q₁ is more informative than the one induced by channel Q₂ for all single player decision problems with finite 𝕌.”

**Sources:**

- [Ian Hogeboom-Burr, Serdar Yüksel, Zero-Sum Games involving Teams against Teams: Existence of Equilibria, and Comparison and Regularity in Information, arXiv:2206.12048v1 (2022)](https://arxiv.org/abs/2206.12048v1)
- [David Blackwell, Equivalent Comparisons of Experiments, The Annals of Mathematical Statistics (1953)](https://doi.org/10.1214/aoms/1177729032)

### Likelihood ratios give minimal sufficiency

**Remember:** The likelihood-ratio vector collapses every redundant data feature, giving a minimal sufficient statistic.

*True by definition.* Rank \#11867. MSC 62B05 (Sufficient statistics and fields). arXiv stat.TH. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a finite family of strictly positive densities f₀, …, fₖ relative to one measure, the likelihood ratio vector at x has entries fᵢ(x)/f₀(x) for i = 1, …, k. It keeps the relative likelihoods and drops the common scale f₀(x) (our own).

**Problem.** The likelihood ratio vector is minimal sufficient. That is, it is sufficient, and every other sufficient statistic determines it apart from events of probability zero.

**How the definition helps.** Each density is f₀(x) times its ratio, so the factorization theorem makes the ratio vector sufficient (our own). Any sufficient statistic S gives fᵢ = h·gᵢ(S), so each ratio gᵢ(S)/g₀(S) is a function of S almost surely (our own).

**Wikipedia:** [Sufficient statistic](https://en.wikipedia.org/wiki/Sufficient_statistic). It says: “The collection of likelihood ratios {L(X ∣ θᵢ)/L(X ∣ θ₀)} for i = 1,…,k, is a minimal sufficient statistic if the parameter space is discrete {θ₀,…,θₖ}.”

**Sources:** none listed.

### Exchangeability makes the sorted sample sufficient, even when values repeat

**Remember:** Invariance under all permutations makes the sorted sample sufficient, even when observations repeat.

*True by definition.* Rank \#11887. MSC 62B05 (Sufficient statistics and fields), 62G30, 60G09. arXiv math.ST, math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Random variables X₁, …, Xₙ are exchangeable if every reordering of them has the same joint law, so the law cannot favour one order of the observed values over another.

**Problem.** For any exchangeable real random vector X, the conditional law of X given its order statistics does not depend on the law of X. Given the sorted values, X is a uniformly random reordering of them (Corollary 1).

**How the definition helps.** Exchangeability gives the conditional law by averaging over permutations (Theorem 1). Given the sorted sample, the conditional expectation of each bounded measurable g(X) is its average over all n! reorderings. Repeated values only repeat terms in that average, which still gives one conditional law for every exchangeable law (our own).

**Paper or page:** [Order statistics from exchangeable random variables are always sufficient](https://arxiv.org/abs/2206.00044v1). It says: “We show that the conditional distribution of (X₁,…,Xₙ) given (Y₁,…,Yₙ) does not depend on F.”

**Sources:**

- [Nickos Papadatos, Order statistics from exchangeable random variables are always sufficient, arXiv:2206.00044v1 (2022)](https://arxiv.org/abs/2206.00044v1)

### Square-root densities give Hellinger distance its triangle inequality

**Remember:** Embedding densities as √p in L² gives Hellinger distance ‖√p − √q‖₂/√2 its triangle inequality.

*True by definition.* Rank \#12735. MSC 62B10 (Statistical aspects of information-theoretic topics), 60B10. arXiv math.ST, math.PR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Choose densities p and q of P and Q relative to a common reference measure. The Hellinger distance is H(P, Q) = ‖√p − √q‖₂/√2, the L² distance between the square roots of the densities, scaled by 1/√2.

**Problem.** Hellinger distance is a metric on probability measures on the same measurable space. Its values lie between 0 and 1.

**How the definition helps.** Over one reference measure such as P + Q + R, H is a scaled L² distance, so it inherits the norm’s triangle inequality (our own). Expanding the square gives H² = 1 − ∫√(pq), which lies between 0 and 1 (our own). A change of densities shows that H does not depend on the reference measure (our own).

**Wikipedia:** [Hellinger distance](https://en.wikipedia.org/wiki/Hellinger_distance). It says: “The Hellinger distance forms a bounded metric on the space of probability distributions over a given probability space.”

**Sources:** none listed.

### Gaussian integration by parts proves shrinkage beats the sample mean for d ≥ 3

**Remember:** Stein's identity E\[(X − θ)g(X)\] = σ²E\[g'(X)\] gives an unbiased risk estimate proving inadmissibility for d ≥ 3.

*Makes the theorem clean to state or prove.* Rank \#1451. MSC 62C15 (Admissibility in statistical decision theory), 62H12. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Stein's lemma states that for X \~ N(θ, σ²) and weakly differentiable g with E\|g'(X)\| &lt; ∞, Cov(X, g(X)) = σ²E\[g'(X)\]; in ℝᵈ this defines Stein's unbiased risk estimate (SURE) for X + g(X).

**Problem.** For X \~ N(θ, I<sub>d</sub>) with d ≥ 3, the James–Stein shrinkage estimator (1 − (d − 2)/‖X‖²)X has strictly smaller squared-error risk than X at every θ ∈ ℝᵈ, making the sample mean inadmissible.

**How the definition helps.** Integrating by parts against the Gaussian density replaces the unknown θ inside E\[‖X + g(X) − θ‖²\] with d + E\[‖g(X)‖² + 2 div g(X)\] (our own). For g(X) = −(d − 2)X/‖X‖², the divergence term simplifies cleanly to −(d − 2)²/‖X‖² &lt; 0 whenever d ≥ 3 (our own).

**Wikipedia:** [Stein's lemma](https://en.wikipedia.org/wiki/Stein%27s_lemma), [James–Stein estimator](https://en.wikipedia.org/wiki/James%E2%80%93Stein_estimator). It says: “The theorem gives a formula for the covariance of one random variable with the value of a function of another, when the two random variables are jointly normally distributed.”

**Sources:**

- C. Stein, Inadmissibility of the Usual Estimator for the Mean of a Multivariate Normal Distribution, Proc. Third Berkeley Symp. 1 (1956) 197–206
- C. M. Stein, Estimation of the Mean of a Multivariate Normal Distribution, Ann. Statist. 9 (1981) 1135–1151

### Complete classes confine the search for optimal rules to Bayes rules and their limits

**Remember:** Defining complete classes via dominance lets convex separation prove Bayes rules and their limits suffice.

*True by definition.* Rank \#3655. MSC 62C07 (Complete class results in statistical decision theory), 62C15. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A class C of decision rules is complete if every rule outside C is strictly dominated in risk by some rule in C, and essentially complete if every outside rule is matched or improved by a rule in C.

**Problem.** Wald's complete class theorem proves that under compactness and lower-semicontinuity of the risk set, the closure of the Bayes rules forms a complete class—so every admissible rule is a Bayes rule or a limit of Bayes rules.

**How the definition helps.** Randomization makes the risk set S = {R(·, δ)} convex, so any admissible boundary point sits on a supporting hyperplane whose nonnegative normal vector defines a prior distribution making that rule Bayes (our own). Separating hyperplanes thus turn frequentist admissibility into Bayesian optimality in one geometric stroke (our own).

**Wikipedia:** [Complete class theorem](https://en.wikipedia.org/wiki/Complete_class_theorem). It says: “Thus, for every decision rule, either the rule may be reformulated as a Bayesian procedure (or a limit of a sequence of such), or there is a rule that is sometimes better and never worse.”

**Sources:**

- A. Wald, Statistical Decision Functions (1950)
- T. S. Ferguson, Mathematical Statistics: A Decision Theoretic Approach (1967)

### Divergence correction gives an unbiased risk estimate for any Gaussian estimator

**Remember:** Adding 2σ²∇·g(X) to ‖g(X)‖² turns Gaussian integration by parts into an exact unbiased MSE estimate.

*True by definition.* Rank \#3678. MSC 62C12 (Empirical decision procedures; empirical Bayes procedures), 62C15. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For X \~ N(θ, σ² I<sub>d</sub>) and an estimator θ̂(X) = X + g(X) with weakly differentiable g, Stein's unbiased risk estimate (SURE) is SURE(X) = dσ² + ‖g(X)‖² + 2σ² ∑ ∂g<sub>i</sub>/∂X<sub>i</sub>.

**Problem.** For any weakly differentiable g with finite moments, E\_θ\[SURE(X)\] = E\_θ\[‖θ̂(X) − θ‖²\] identically for every unknown mean θ ∈ ℝ<sup>d</sup>, enabling data-driven choice of shrinkage or wavelet thresholds.

**How the definition helps.** Expanding ‖X − θ + g(X)‖² leaves a cross term 2 E\[(X − θ)ᵀ g(X)\], which Gaussian integration by parts (Stein's lemma) converts directly into 2σ² E\[∇·g(X)\] with no trace of the unknown θ (our own). The divergence ∇·g(X) thus defines the estimator's exact effective degrees of freedom (our own).

**Wikipedia:** [Stein's unbiased risk estimate](https://en.wikipedia.org/wiki/Stein%27s_unbiased_risk_estimate). It says: “In statistics, Stein's unbiased risk estimate (SURE) is an unbiased estimator of the mean-squared error of "a nearly arbitrary, nonlinear biased estimator.”

**Sources:**

- C. M. Stein, Estimation of the Mean of a Multivariate Normal Distribution, Ann. Statist. 9 (1981) 1135–1151

### Strict convexity makes Bregman divergences uniquely minimized by conditional means

**Remember:** Defining D\_φ(x, y) via a strictly convex tangent gap makes E\[Y \| X\] the unique Bayes predictor.

*True by definition.* Rank \#4338. MSC 62C05 (General considerations in statistical decision theory), 62B10. arXiv math.ST, cs.LG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a differentiable strictly convex function φ, the Bregman divergence is D\_φ(x, y) = φ(x) − φ(y) − ⟨∇φ(y), x − y⟩, measuring the vertical gap between φ and its first-order Taylor expansion at y.

**Problem.** Every Bregman divergence satisfies a generalized Pythagorean identity, and conversely (Banerjee–Guo–Wang) a loss function has the conditional expectation E\[Y \| X\] as its unique Bayes minimizer for all distributions if and only if it is a Bregman divergence.

**How the definition helps.** Expanding E\[D\_φ(Y, a)\] − E\[D\_φ(Y, E\[Y\])\] cancels all terms linear in Y − E\[Y\], leaving simply D\_φ(E\[Y\], a) ≥ 0 with equality iff a = E\[Y\] by strict convexity (our own). Squared error (φ = ‖·‖²) and KL divergence (negative entropy) both fall out as immediate instances (our own).

**Wikipedia:** [Bregman divergence](https://en.wikipedia.org/wiki/Bregman_divergence). It says: “In mathematics, specifically statistics and information geometry, a Bregman divergence or Bregman distance is a measure of difference between two points, defined in terms of a strictly convex function; they form an important class of divergences.”

**Sources:**

- L. M. Bregman, The Relaxation Method of Finding the Common Point of Convex Sets, USSR Comput. Math. Math. Phys. 7 (1967) 200–217
- A. Banerjee, X. Guo, and H. Wang, On the Optimality of Conditional Expectation as a Bregman Predictor, IEEE Trans. Inform. Theory 51 (2005) 2664–2669

### Minimax risk guards against the worst parameter via least-favorable Bayes risk

**Remember:** Minimizing sup\_θ R(θ, δ) turns estimation into a zero-sum game matching the supremum of Bayes risks.

*True by definition.* Rank \#4369. MSC 62C20 (Minimax procedures in statistical decision theory), 62C10. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A decision rule δ<sub>M</sub> is minimax if it minimizes the worst-case risk sup<sub>θ ∈ Θ</sub> R(θ, δ) over all decision rules δ, attaining the minimax risk R\* = inf\_δ sup\_θ R(θ, δ).

**Problem.** By the minimax theorem, under regularity conditions inf\_δ sup\_π r(π, δ) = sup\_π inf\_δ r(π, δ), so a Bayes rule against a least-favorable prior whose risk never exceeds its Bayes risk is guaranteed minimax.

**How the definition helps.** Viewing nature as picking a prior π to maximize Bayes risk and the statistician as picking δ to minimize it makes every prior's Bayes risk an automatic lower bound on minimax risk: sup\_θ R(θ, δ) ≥ r(π, δ) ≥ r(π, δ\_π) (our own). Whenever an estimator matches that lower bound everywhere, minimaxity is proved in one line (our own).

**Wikipedia:** [Minimax estimator](https://en.wikipedia.org/wiki/Minimax_estimator). It says: “With problems of estimating a deterministic parameter (vector) θ∈Θ from observations x∈𝒳, an estimator (estimation rule) δM is called minimax if its maximal risk is minimal among all estimators of θ.”

**Sources:**

- A. Wald, Statistical Decision Functions (1950)
- E. L. Lehmann and G. Casella, Theory of Point Estimation, 2nd ed. (1998)

### Estimating the prior from pooled marginals mimics oracle Bayes rules

**Remember:** Expressing posterior means via the marginal density lets pooled data match the oracle Bayes rule without a prior.

*True by definition.* Rank \#5184. MSC 62C12 (Empirical decision procedures; empirical Bayes procedures), 62F15. arXiv stat.TH, math.ST. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An empirical Bayes procedure handles parallel estimation tasks (θ<sub>i</sub>, X<sub>i</sub>) with unknown common prior G by estimating G—or the resulting Bayes rule directly—from the pooled marginal distribution of X₁, …, X<sub>n</sub>.

**Problem.** In compound Gaussian or Poisson models, the Bayes posterior mean depends only on the marginal density f<sub>G</sub>(x) (via Tweedie's or Robbins' formula), so empirical Bayes achieves asymptotic optimality matching an oracle who knows G.

**How the definition helps.** Because the marginal f<sub>G</sub>(x) = ∫ p(x \| θ) dG(θ) encodes all information needed for Bayes shrinkage, pooling n parallel observations estimates f<sub>G</sub>(x) without ever specifying G in advance (our own). The hard work shifts to regularizing density or score ratios reliably from finite samples (our own).

**Wikipedia:** [Empirical Bayes method](https://en.wikipedia.org/wiki/Empirical_Bayes_method). It says: “Empirical Bayes methods are procedures for statistical inference in which the prior probability distribution is estimated from the data.”

**Sources:**

- H. Robbins, An Empirical Bayes Approach to Statistics, Proc. Third Berkeley Symp. 1 (1956) 157–163
- B. Efron, Tweedie's Formula and Selection Bias, J. Amer. Statist. Assoc. 106 (2011) 1602–1614

### Conditioning on a sufficient statistic forms an essentially complete class

**Remember:** Under convex loss, replacing δ(X) by E\[δ(X) \| T\] never raises risk, making T-based rules essentially complete.

*True by definition.* Rank \#5213. MSC 62C07 (Complete class results in statistical decision theory), 62B05. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given a sufficient statistic T(X) and a decision rule δ(X) taking values in a convex action space, its Rao–Blackwellization is δ\*(T) = E\[δ(X) \| T(X)\], which is a valid estimator independent of θ by sufficiency.

**Problem.** For every convex loss function L(θ, a), the rules depending on the data only through a sufficient statistic T form an essentially complete class, and strictly convex loss strictly lowers risk whenever δ is not already a function of T.

**How the definition helps.** Sufficiency guarantees E\[δ(X) \| T\] does not depend on θ, and conditional Jensen's inequality gives L(θ, E\[δ \| T\]) ≤ E\[L(θ, δ) \| T\] pointwise before taking the outer expectation (our own). Thus the entire decision-theoretic search collapses to functions of T alone (our own).

**Wikipedia:** [Rao–Blackwell theorem](https://en.wikipedia.org/wiki/Rao%E2%80%93Blackwell_theorem). It says: “The Rao–Blackwell theorem states that if δ(X) is any kind of estimator of a parameter θ, then the conditional expectation of δ(X) given T(X), where T is a sufficient statistic, is typically a better estimator of θ, and is never worse.”

**Sources:**

- C. R. Rao, Information and Accuracy Attainable in the Estimation of Statistical Parameters, Bull. Calcutta Math. Soc. 37 (1945) 81–91
- D. Blackwell, Conditional Expectation and Unbiased Sequential Estimation, Ann. Math. Statist. 18 (1947) 105–110

### Equalizer Bayes rules are minimax

**Remember:** A Bayes rule with constant risk across all parameters automatically minimizes worst-case risk.

*True by definition.* Rank \#6848. MSC 62C20 (Minimax procedures in statistical decision theory), 62C10. arXiv stat.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** An equalizer is a decision rule whose risk, or expected loss, is the same at every parameter value. A Bayes rule for a prior is a decision rule that minimizes the average risk under that prior.

**Problem.** If an equalizer with finite risk is a Bayes rule for some probability prior, it is minimax: it minimizes the worst-case risk.

**How the definition helps.** A Bayes rule has the least average risk under its prior, and for an equalizer that average equals the worst-case risk (our own). Each competitor’s worst risk is at least its average, which is at least the Bayes average (our own). The work lies in finding a prior whose Bayes rule has constant risk (our own).

**Wikipedia:** [Minimax estimator](https://en.wikipedia.org/wiki/Minimax_estimator). It says: “If a Bayes estimator has constant risk, it is minimax.”

**Sources:** none listed.

### Combining parallel tasks lets compound rules borrow strength across coordinates

**Remember:** Averaging loss across n parallel tasks turns the empirical parameter law into a prior for borrowing strength.

*Makes the theorem clean to state or prove.* Rank \#6876. MSC 62C25 (Compound decision problems in statistical decision theory), 62C12. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** In Robbins' compound decision problem, one observes independent data X₁, …, X<sub>n</sub> with arbitrary unknown parameters θ₁, …, θ<sub>n</sub> and evaluates a joint rule δ = (δ₁, …, δ<sub>n</sub>) by average component loss (1/n) ∑ L(θ<sub>i</sub>, δ<sub>i</sub>(X)).

**Problem.** Even when the parameters θ<sub>i</sub> are fixed and unrelated, a non-separable compound rule (such as James–Stein or empirical Bayes) asymptotically achieves the optimal risk of the oracle separable rule knowing the empirical distribution G<sub>n</sub> of (θ₁, …, θ<sub>n</sub>).

**How the definition helps.** Summing component risks averages L(θ<sub>i</sub>, t(X<sub>i</sub>)) against the empirical distribution G<sub>n</sub>, making the best separable rule identical to the Bayes rule under prior G<sub>n</sub> (our own). Estimating the marginal distribution from all n coordinates lets each coordinate borrow strength from the rest, beating coordinatewise estimation uniformly (our own).

**Wikipedia:** [James–Stein estimator](https://en.wikipedia.org/wiki/James%E2%80%93Stein_estimator), [Empirical Bayes method](https://en.wikipedia.org/wiki/Empirical_Bayes_method). It says: “Empirical Bayes methods are procedures for statistical inference in which the prior probability distribution is estimated from the data.”

**Sources:**

- H. Robbins, Asymptotically Subminimax Solutions of Compound Statistical Decision Problems, Proc. 2nd Berkeley Symp. (1951) 131–148
- B. Efron and C. Morris, Stein's Estimation Rule and Its Competitors—An Empirical Bayes Approach, J. Amer. Statist. Assoc. 68 (1973) 117–130

### Fano's inequality converts mutual information bounds into minimax error lower bounds

**Remember:** Reducing estimation to discrete hypothesis packing lets Fano's inequality turn KL caps into minimax bounds.

*Makes the theorem clean to state or prove.* Rank \#6900. MSC 62C20 (Minimax procedures in statistical decision theory), 62B10, 94A17. arXiv math.ST, math.IT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a discrete message V ∈ {1, …, M} observed through data X and reconstructed as V̂(X), Fano's inequality bounds the misclassification probability by P(V̂ ≠ V) ≥ 1 − (I(V; X) + log 2)/log M.

**Problem.** Packing a parameter space with M hypotheses at separation 2ε converts Fano's inequality into a sharp minimax risk lower bound R\* ≥ ε (1 − (max KL + log 2)/log M) across parametric and nonparametric models.

**How the definition helps.** Conditioning H(V \| X) on the error indicator E = 1(V̂ ≠ V) splits conditional entropy into binary entropy H<sub>b</sub>(E) plus at most P(E) log(M − 1), directly tying error probability to mutual information I(V; X) = H(V) − H(V \| X) (our own). Finding a large packing whose pairwise KL divergences stay below O(log M) then pins down the exact minimax rate (our own).

**Wikipedia:** [Fano's inequality](https://en.wikipedia.org/wiki/Fano%27s_inequality). It says: “It is used to find a lower bound on the error probability of any decoder as well as the lower bounds for minimax risks in density estimation.”

**Sources:**

- R. M. Fano, Transmission of Information (1961)
- A. B. Tsybakov, Introduction to Nonparametric Estimation (2009)

### Group equivariance makes risk constant on orbits and reduces optimality to one point

**Remember:** Requiring δ(g·x) = ḡ·δ(x) under a transitive group makes risk constant in θ, reducing optimality to one point.

*True by definition.* Rank \#7994. MSC 62C05 (General considerations in statistical decision theory), 62F10. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a decision problem invariant under a group G acting on data X and parameters Θ with loss L(ḡθ, g̃a) = L(θ, a), an estimator δ is equivariant if δ(g·x) = g̃·δ(x) for every g ∈ G.

**Problem.** When G acts transitively on Θ, every equivariant estimator has constant risk across all θ, so a uniformly minimum risk equivariant (MRE) estimator exists and is found by minimizing risk at a single reference parameter (giving the Pitman estimator for location).

**How the definition helps.** Changing variables by g in the risk integral shows R(ḡθ, δ) = R(θ, δ), collapsing an infinite family of competing risk values into a single scalar objective (our own). Conditioning on maximal invariants then solves the optimization explicitly at θ₀ (our own).

**Wikipedia:** [Invariant estimator](https://en.wikipedia.org/wiki/Invariant_estimator). It says: “The term equivariant estimator is used in formal mathematical contexts that include a precise description of the relation of the way the estimator changes in response to changes to the dataset and parameterisation”

**Sources:**

- E. J. G. Pitman, The Estimation of the Location and Scale Parameters of a Continuous Population of Any Given Form, Biometrika 30 (1939) 391–421
- E. L. Lehmann and G. Casella, Theory of Point Estimation, 2nd ed. (1998)

### Choquet integrals extend expected utility to non-additive capacities and beliefs

**Remember:** Integrating survival capacities ∫ ν(u ≥ t) dt generalizes expected utility and reconciles Ellsberg's paradox.

*True by definition.* Rank \#11512. MSC 62C86 (Statistical decision theory and fuzziness), 62C05, 28E10. arXiv math.ST, econ.TH. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For a nonnegative function f and a monotone capacity ν (a non-additive set function with ν(∅) = 0), the Choquet integral is ∫ f dν = ∫₀<sup>∞</sup> ν({x : f(x) ≥ t}) dt, reducing to Lebesgue integration when ν is additive.

**Problem.** Schmeidler's Choquet expected utility theorem shows that preferences obeying comonotonic independence are represented by a Choquet integral with respect to a unique capacity ν, reconciling ambiguity aversion in the Ellsberg paradox.

**How the definition helps.** Because the level-set formula uses only the monotonicity of ν rather than additivity, it remains linear on comonotonic acts (acts ordering states identically) while allowing subadditive or superadditive ambiguity weighting across complementary events (our own). When ν is 2-monotone, the Choquet integral equals the lower expectation over its core credal set (our own).

**Wikipedia:** [Choquet integral](https://en.wikipedia.org/wiki/Choquet_integral). It says: “Using the Choquet integral to denote the expected utility of belief functions measured with capacities is a way to reconcile the Ellsberg paradox and the Allais paradox.”

**Sources:**

- G. Choquet, Theory of Capacities, Ann. Inst. Fourier 5 (1954) 131–295
- D. Schmeidler, Subjective Probability and Expected Utility without Additivity, Econometrica 57 (1989) 571–587

### Γ-minimax rules minimize worst-case Bayes risk over a convex family of partial priors

**Remember:** Minimizing sup<sub>π ∈ Γ</sub> r(π, δ) interpolates smoothly between exact Bayes (singleton Γ) and full minimax.

*True by definition.* Rank \#11911. MSC 62C20 (Minimax procedures in statistical decision theory), 62C10. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given a class Γ of plausible prior distributions reflecting partial prior knowledge, a Γ-minimax decision rule minimizes the worst-case Bayes risk sup<sub>π ∈ Γ</sub> r(π, δ) over all decision rules δ.

**Problem.** Γ-minimax inference unifies pure Bayesianism (when Γ = {π₀}) and pure minimaxity (when Γ is all priors), and a Bayes rule for a Γ-least-favorable prior is Γ-minimax.

**How the definition helps.** Replacing the supremum over individual parameters θ by the supremum over a restricted prior set Γ preserves the convex minimax-Bayes saddlepoint structure while preventing absurdly pessimistic priors outside Γ from dominating the decision (our own).

**Wikipedia:** [Gamma-minimax inference](https://en.wikipedia.org/wiki/Gamma-minimax_inference). It says: “The decision rule selected must be the one that minimizes the supremum of the payoff over the priors in Γ, with Bayes and regret risk prioritized in a frequentist approach, and posterior expected loss and regret prioritized in a Bayesian one.”

**Sources:**

- H. Robbins, The Empirical Bayes Approach to Statistical Decision Problems, Ann. Math. Statist. 35 (1964) 1–20
- J. O. Berger, Statistical Decision Theory and Bayesian Analysis, 2nd ed. (1985)

### Supporting planes of convex functions give proper scores

**Remember:** Supporting planes of convex functions on the simplex characterize every proper probabilistic scoring rule.

*True by definition.* Rank \#12391. MSC 62C05 (General considerations in statistical decision theory), 91B06. arXiv stat.TH, econ.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let H be a convex function on probability vectors. A supporting plane of H at p is an affine function Lₚ that touches H at p and stays below H everywhere. The score built from H pays Lₚ(eᵢ) for the report p when outcome i occurs, where eᵢ puts probability one on i.

**Problem.** For finitely many outcomes, the score built from H is proper: reporting the true probability vector maximizes the expected score. If H is strictly convex, every other report has a strictly smaller expected score.

**How the definition helps.** Affinity makes the expected score of report p under truth q equal to Lₚ(q), which is at most H(q), the expected score of reporting q (our own). Strict convexity lets Lₚ touch H only at p, so every other report scores strictly less in expectation (our own).

**Paper or page:** [Optimal Scoring Rule Design under Partial Knowledge](https://arxiv.org/abs/2107.07420v3). It says: “Conversely, for every (strictly) convex function H: Δ(Ω)→ℝ, there exists a (strict) proper scoring rule such that the above condition hold.”

**Sources:**

- [Tilmann Gneiting and Adrian E. Raftery, Strictly Proper Scoring Rules, Prediction, and Estimation, Journal of the American Statistical Association 102 (2007) 359–378](https://doi.org/10.1198/016214506000001437)
- [Yiling Chen and Fang-Yi Yu, Optimal Scoring Rule Design under Partial Knowledge, arXiv 2107.07420](https://arxiv.org/abs/2107.07420v3)

### Pitman closeness compares estimators directly by probability of being closer to θ

**Remember:** Preferring A when P(\|A − θ\| &lt; \|B − θ\|) ≥ ½ compares estimators without needing finite moments or loss scales.

*Makes the theorem clean to state or prove.* Rank \#12565. MSC 62C05 (General considerations in statistical decision theory), 62F10. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Under the Pitman closeness criterion, estimator A is Pitman-closer than B for θ if P\_θ(\|A − θ\| &lt; \|B − θ\|) ≥ P\_θ(\|B − θ\| &lt; \|A − θ\|) for all θ (strictly for some θ), using Mahalanobis distance in higher dimensions.

**Problem.** Pitman closeness is invariant under strictly monotone transformations of loss and stays well-defined even for heavy-tailed distributions with infinite variance, though pairwise comparisons can be intransitive (like Condorcet voting).

**How the definition helps.** Comparing indicator events {\|A − θ\| &lt; \|B − θ\|} directly sidesteps moment existence and scalar loss calibration (our own). For symmetric unimodal error laws, Pitman closeness often agrees with median-unbiasedness and optimal equivariance, while its possible intransitivity warns why additive expected-risk orderings are special (our own).

**Wikipedia:** [Pitman closeness criterion](https://en.wikipedia.org/wiki/Pitman_closeness_criterion). It says: “Under this criterion, estimator A is preferred to estimator B if the probability that estimator A is closer to the true value than estimator B is greater than one half.”

**Sources:**

- E. J. G. Pitman, The 'Closest' Estimates of Statistical Parameters, Proc. Cambridge Philos. Soc. 33 (1937) 212–222
- J. P. Keating, R. L. Mason, and P. K. Sen, Pitman's Measure of Closeness (1993)

### Blocking backdoor paths identifies interventional effects from observational data

**Remember:** A covariate set Z blocking all backdoor paths into X identifies P(Y \| do(X)) by simple stratification.

*True by definition.* Rank \#2941. MSC 62D20 (Causal inference from observational studies), 62H22. arXiv stat.ME, stat.TH. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** In a causal directed acyclic graph, a set Z satisfies the backdoor criterion relative to (X, Y) if no node in Z is a descendant of X and Z d-separates (blocks) every path between X and Y that begins with an arrow into X.

**Problem.** Whenever Z satisfies the backdoor criterion, the interventional distribution under setting X = x is identified from observational data by the adjustment formula P(Y = y \| do(X = x)) = ∑<sub>z</sub> P(Y = y \| X = x, Z = z) P(Z = z).

**How the definition helps.** Deleting incoming arrows to X in the intervened graph leaves P(Z) and P(Y \| X, Z) unchanged because Z contains no descendants of X and blocks all non-causal paths into X (our own). The graphical rule replaces ad-hoc confounding checks with a pure path criterion (our own).

**Wikipedia:** [Bayesian network](https://en.wikipedia.org/wiki/Bayesian_network), [Do-calculus](https://en.wikipedia.org/wiki/Do-calculus). It says: “The effect of the action do(x) can still be predicted, however, whenever the back-door criterion is satisfied. It states that, if a set Z of nodes can be observed that d-separates (or blocks) all back-door paths from X to Y”

**Sources:**

- J. Pearl, Causal Diagrams for Empirical Research, Biometrika 82 (1995) 669–688
- J. Pearl, Causality, 2nd ed. (2009)

### Weighted residuals give two safeguards

**Remember:** Adding inverse-propensity weighted residuals to an outcome fit stays consistent if either model is right.

*True by definition.* Rank \#5238. MSC 62D20 (Causal inference from observational studies). arXiv stat.ME, stat.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The doubly robust formula averages over everyone a prediction plus a correction, m(X) + A(Y − m(X))/g(X). Here A indicates treatment, Y is the outcome, and X holds the pretreatment measurements. The function m predicts the outcome of treated people from X, and g(X) &gt; 0 estimates the treatment probability given X (our own).

**Problem.** Assume consistency of observed and potential outcomes, positive probabilities for both treatments given X, and conditional independence of treatment and potential outcomes given X. When the terms are integrable, the doubly robust formula equals the mean outcome if everyone were treated, provided m or g is correct (our own).

**How the definition helps.** The correction has mean zero when m is correct, and it exactly repairs m when g is correct (our own). With correct m, the errors of treated people average zero at each X (our own). With correct g, weighting treated people by 1/g restores the population, so the correction adds back what m missed (our own).

**Paper or page:** [Normalized Augmented Inverse Probability Weighting with Neural Network Predictions](https://arxiv.org/abs/2108.01768v2). It says: “The $DR$ estimator \\eqref {nAIPW} is consistent if either $\\hat {Q}<sup>k\\xrightarrow</sup> {p}Q<sup>k$</sup>, $k=0, 1$, or $\\hat {g}\\xrightarrow {p}g$.”

**Sources:**

- [Normalized Augmented Inverse Probability Weighting with Neural Network Predictions (arXiv 2108.01768v2)](https://arxiv.org/abs/2108.01768v2)

### Propensity scores balance measured covariates

**Remember:** Conditioning on treatment probability given covariates balances all measured confounders in one scalar.

*True by definition.* Rank \#6931. MSC 62D20 (Causal inference from observational studies), 97B10. arXiv stat.ME, stat.AP. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The propensity score is a person’s probability of receiving the first of two treatments given their pretreatment measurements.

**Problem.** Conditional on the propensity score, treatment is independent of the pretreatment measurements. Wherever the score lies strictly between zero and one, each treatment has positive conditional probability.

**How the definition helps.** Treatment given the score has probability equal to the average, over people with that score, of treatment given the measurements, which is the score itself (our own). So knowing the measurements as well cannot change the treatment probability (our own).

**Wikipedia:** [Propensity score matching](https://en.wikipedia.org/wiki/Propensity_score_matching). It says: “The propensity score e(x) is a balancing score.”

**Sources:**

- [P. R. Rosenbaum and D. B. Rubin, The central role of the propensity score in observational studies for causal effects](https://doi.org/10.1093/biomet/70.1.41)

### The log-partition function gives exponential-family moments by differentiation

**Remember:** The log-partition function A(η) of an exponential family generates every cumulant of T by differentiation.

*True by definition.* Rank \#2322. MSC 62E10 (Characterization and structure theory of statistical distributions), 62B05. arXiv stat.TH, math.ST. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** In a natural exponential family with density h(x) exp(η·T(x) − A(η)), the log-partition function A(η) is the logarithm of ∫ h(x) exp(η·T(x)) dx.

**Problem.** At each interior natural parameter η, the gradient of A is the mean of T, and its Hessian is the covariance matrix of T. For u with η + u in the natural parameter space, A(η + u) − A(η) is the cumulant generating function of T at u.

**How the definition helps.** The definition makes A(η + u) − A(η) the logarithm of the mean of exp(u·T), which is the cumulant generating function of T (our own). At an interior η it is finite near u = 0, so its gradient and Hessian there give the mean and covariance (our own).

**Wikipedia:** [Exponential family](https://en.wikipedia.org/wiki/Exponential_family). It says: “The reason for this is so that the moments of the sufficient statistics can be calculated easily, simply by differentiating this function.”

**Sources:** none listed.

### Gaussian MGF domination makes sub-Gaussian sums additive with exponential tails

**Remember:** Bounding E\[e<sup>tX</sup>\] ≤ exp(σ²t²/2) keeps independent sums sub-Gaussian with additive ∑σ<sub>i</sub>² and Chernoff tails.

*True by definition.* Rank \#3703. MSC 62E10 (Characterization and structure theory of statistical distributions), 60E15. arXiv math.ST, math.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A centered random variable X is sub-Gaussian with variance proxy σ² if its moment-generating function satisfies E\[e<sup>tX</sup>\] ≤ exp(σ²t²/2) for all t ∈ ℝ (equivalently, P(\|X\| ≥ u) ≤ 2 exp(−u²/C²)).

**Problem.** Independent sums ∑ X<sub>i</sub> of sub-Gaussian variables remain sub-Gaussian with variance proxy ∑ σ<sub>i</sub>², yielding nonasymptotic Hoeffding–Chernoff concentration bounds P(\|∑ X<sub>i</sub>\| ≥ u) ≤ 2 exp(−u²/(2 ∑ σ<sub>i</sub>²)).

**How the definition helps.** Independence multiplies the MGF upper bounds directly into exp((∑ σ<sub>i</sub>²)t²/2), and optimizing Markov's inequality P(S ≥ u) ≤ e<sup>−tu</sup> E\[e<sup>tS</sup>\] at t = u/∑ σ<sub>i</sub>² produces the Gaussian tail exponent in two lines (our own). Bounded variables satisfy the MGF bound via Hoeffding's lemma, bringing bounded and Gaussian noise under one roof (our own).

**Wikipedia:** [Sub-Gaussian distribution](https://en.wikipedia.org/wiki/Sub-Gaussian_distribution). It says: “More specifically, the tails of a subgaussian distribution are dominated by (i.e. decay at least as fast as) the tails of a Gaussian.”

**Sources:**

- R. Vershynin, High-Dimensional Probability (2018)
- M. J. Wainwright, High-Dimensional Statistics (2019)

### A natural parameter space with interior makes the sufficient statistic complete

**Remember:** A natural parameter space with nonempty interior makes the Laplace transform force ∑T to be complete.

*Rules out counterexamples.* Rank \#5265. MSC 62E10 (Characterization and structure theory of statistical distributions), 62B05. arXiv stat.TH, math.ST. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A natural exponential family has densities h(x) exp(θ · T(x) − A(θ)) relative to a common measure. Its parameter set has nonempty interior if it contains an open ball in ℝᵏ. A statistic S is complete if every function g with Eθ\[g(S)\] = 0 for all θ has g(S) = 0 almost surely.

**Problem.** For independent observations from the same family member, nonempty interior makes S = ∑ᵢ T(Xᵢ) complete. Each unbiased finite-variance function of S then has minimum variance among unbiased estimators and is unique up to almost sure equality.

**How the definition helps.** Up to a positive factor, the mean of g(S) is a Laplace transform in θ, known on the open ball (our own). A Laplace transform that vanishes on an open set comes from the zero measure, so a zero mean of g(S) throughout the ball forces g(S) = 0 almost surely (our own). Factorization gives sufficiency, and Lehmann–Scheffé gives the variance conclusion (our own). Without interior, for normal samples with mean θ ≠ 0 and variance θ², the sample variance and nX̄²/(n + 1) are distinct unbiased estimators of θ², both functions of S (our own).

**Wikipedia:** [Exponential family](https://en.wikipedia.org/wiki/Exponential_family). It says: “If Θ has nonempty interior in ℝᵏ, then given any IID samples ... the statistic ... is a complete statistic for θ.”

**Sources:** none listed.

### Exponential tilting centers sums so saddlepoint formulas stay sharp in the tails

**Remember:** Tilting f by e<sup>sx − K(s)</sup> moves the mean to x so a local CLT achieves O(1/n) relative error even in far tails.

*Makes the theorem clean to state or prove.* Rank \#6955. MSC 62E17 (Approximations to statistical distributions (nonasymptotic)). arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For an average X̄<sub>n</sub> of n i.i.d. draws with cumulant-generating function K(t), the saddlepoint approximation picks the tilt ŝ solving K'(ŝ) = x and approximates its density by √(n / (2π K''(ŝ))) exp(n\[K(ŝ) − ŝx\]).

**Problem.** Daniels' saddlepoint formula achieves O(1/n) relative error uniformly across the interior of the support—even far in the tails where Edgeworth expansions turn negative—and becomes exact for normal, gamma, and inverse Gaussian laws after renormalization.

**How the definition helps.** Exponential tilting embeds f in an exponential family whose mean is shifted directly to the evaluation point x, turning a difficult far-tail probability into a center-of-distribution local CLT where the normal approximation is sharpest (our own). The factor exp(n\[K(ŝ) − ŝx\]) then undoes the tilt exactly (our own).

**Wikipedia:** [Saddlepoint approximation method](https://en.wikipedia.org/wiki/Saddlepoint_approximation_method). It says: “The saddlepoint approximation method, initially proposed by Daniels (1954) is a specific example of the mathematical saddlepoint technique applied to statistics, in particular to the distribution of the sum of N independent random variables. It provides a highly accurate approximation formula for any PDF or probability mass function of a distribution, based on the moment generating function.”

**Sources:**

- H. E. Daniels, Saddlepoint Approximations in Statistics, Ann. Math. Statist. 25 (1954) 631–650
- R. W. Butler, Saddlepoint Approximations with Applications (2007)

### Hadamard directional derivatives lift the delta method to general functionals

**Remember:** Uniformity along convergent paths (Hadamard) is the exact derivative needed for the functional delta method.

*Rules out counterexamples.* Rank \#8024. MSC 62E20 (Asymptotic distribution theory in statistics), 62G20. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A map φ between normed spaces is Hadamard differentiable at θ tangentially to a subspace D₀ if there is a continuous linear map φ'\_θ such that (φ(θ + t<sub>n</sub> h<sub>n</sub>) − φ(θ))/t<sub>n</sub> → φ'\_θ(h) whenever t<sub>n</sub> → 0 and h<sub>n</sub> → h ∈ D₀.

**Problem.** The functional delta method proves that if r<sub>n</sub>(T<sub>n</sub> − θ) ⇒ T in a Banach space with T taking values in D₀, then r<sub>n</sub>(φ(T<sub>n</sub>) − φ(θ)) ⇒ φ'\_θ(T), covering quantiles, Kaplan–Meier survival curves, and bootstrap validity.

**How the definition helps.** Hadamard differentiability is strictly weaker than Fréchet differentiability (which fails for basic functionals like quantiles in sup-norm) yet strictly stronger than Gâteaux differentiability so it handles random perturbations h<sub>n</sub> → h via Skorokhod's almost-sure representation (our own).

**Wikipedia:** [Hadamard derivative](https://en.wikipedia.org/wiki/Hadamard_derivative), [Delta method](https://en.wikipedia.org/wiki/Delta_method). It says: “More generally, the delta method applies to Hadamard directionally differentiable functionals of stochastic processes that converge to a limiting process.”

**Sources:**

- A. W. van der Vaart, Asymptotic Statistics (1998)
- R. D. Gill, Non- and Semi-Parametric Maximum Likelihood Estimators and the von Mises Method, Scand. J. Statist. 16 (1989) 97–128

### Cumulant-weighted Hermite expansions sharpen normal laws via Edgeworth series

**Remember:** Expanding characteristic functions in cumulant powers of n<sup>-1/2</sup> yields Hermite corrections to the CLT.

*Makes the theorem clean to state or prove.* Rank \#9689. MSC 62E17 (Approximations to statistical distributions (nonasymptotic)), 62E20. arXiv math.ST, math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** An Edgeworth series expands the density or CDF of a standardized sum S<sub>n</sub> = n<sup>-1/2</sup> ∑ (X<sub>i</sub> − μ)/σ in powers of n<sup>-1/2</sup> as φ(x)\[1 + (κ₃/(6√n)) H₃(x) + O(1/n)\], weighting Hermite polynomials by normalized cumulants.

**Problem.** Under Cramér's smoothness condition on the characteristic function, truncating the Edgeworth expansion after r terms achieves uniform remainder o(n<sup>-r/2</sup>), sharpening the O(n<sup>-1/2</sup>) Berry–Esseen error and explaining second-order bootstrap accuracy.

**How the definition helps.** Because the rth cumulant of S<sub>n</sub> scales as n<sup>1 − r/2</sup>, expanding exp(∑<sub>r≥3</sub> κ<sub>r</sub> (it)<sup>r</sup> / (r! n<sup>r/2 − 1</sup>)) around the Gaussian factor e<sup>−t²/2</sup> and inverting the Fourier transform turns powers of (it) directly into Hermite derivatives of the normal density φ (our own).

**Wikipedia:** [Edgeworth series](https://en.wikipedia.org/wiki/Edgeworth_series). It says: “The key idea of these expansions is to write the characteristic function of the distribution whose probability density function f is to be approximated in terms of the characteristic function of a distribution with known and suitable properties, and to recover f through the inverse Fourier transform.”

**Sources:**

- P. Hall, The Bootstrap and Edgeworth Expansion (1992)

### Inverting cumulant expansions gives Cornish–Fisher quantile approximations directly

**Remember:** Inverting Edgeworth series expresses non-normal quantiles x<sub>p</sub> directly as a cumulant polynomial in z<sub>p</sub>.

*True by definition.* Rank \#10955. MSC 62E17 (Approximations to statistical distributions (nonasymptotic)). arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Cornish–Fisher expansion expresses the p-quantile x<sub>p</sub> of a standardized distribution in terms of the standard normal quantile z<sub>p</sub> and its skewness κ₃ and excess kurtosis κ₄: x<sub>p</sub> ≈ z<sub>p</sub> + (z<sub>p</sub>² − 1)κ₃/6 + (z<sub>p</sub>³ − 3z<sub>p</sub>)κ₄/24 − (2z<sub>p</sub>³ − 5z<sub>p</sub>)κ₃²/36.

**Problem.** For standardized sums or smooth statistics with known low-order cumulants, Cornish–Fisher delivers explicit nonasymptotic quantile approximations that adjust normal critical values for skewness and heavy tails.

**How the definition helps.** Setting the Edgeworth CDF expansion F<sub>n</sub>(x<sub>p</sub>) = Φ(z<sub>p</sub>) and reverting the power series in n<sup>-1/2</sup> swaps an implicit root-finding step for an explicit polynomial in z<sub>p</sub> weighted by cumulants (our own). Because high-order truncations can lose monotonicity in extreme tails, low-order terms work best in moderate tail regions (our own).

**Wikipedia:** [Cornish–Fisher expansion](https://en.wikipedia.org/wiki/Cornish%E2%80%93Fisher_expansion). It says: “In probability theory, the Cornish–Fisher expansion is an asymptotic expansion used to approximate the quantiles of a probability distribution based on its cumulants.”

**Sources:**

- E. A. Cornish and R. A. Fisher, Moments and Cumulants in the Specification of Distributions, Rev. Inst. Internat. Statist. 5 (1937) 307–320

### Posterior averaging gives likelihood ascent

**Remember:** Maximizing expected complete-data log-likelihood given observed data guarantees monotone likelihood ascent.

*True by definition.* Rank \#1468. MSC 62F10 (Point estimation), 62-08. arXiv stat.CO, stat.ME. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** An EM-type update averages the complete-data log likelihood over the missing values, using their current conditional law given the observations. It then picks a new parameter that does not lower this average.

**Problem.** Assume the current observed likelihood is positive and the conditional averages are finite. Any such update preserves or increases the observed likelihood (our own extension).

**How the definition helps.** The gain in this average is a lower bound on the gain in observed log likelihood (our own). The bound is Jensen’s inequality applied to the complete-data likelihood ratio under the current conditional law (our own).

**Paper or page:** [A review of Monte Carlo-based versions of the EM algorithm](https://arxiv.org/abs/2401.00945v1). It says: “Let θ ∈ Θ, and θ′ = M(θ) be the EM update from θ. Then ℓ(θ′) ≥ ℓ(θ).”

**Sources:**

- [A. P. Dempster, N. M. Laird and D. B. Rubin, Maximum Likelihood from Incomplete Data Via the EM Algorithm](https://doi.org/10.1111/j.2517-6161.1977.tb01600.x)
- [A review of Monte Carlo-based versions of the EM algorithm (arXiv 2401.00945v1)](https://arxiv.org/abs/2401.00945v1)

### Smooth positive priors let Bayes posteriors converge in TV to the MLE normal

**Remember:** A smooth prior positive at θ₀ looks flat at O(n<sup>-1/2</sup>) scale, merging credible sets with confidence sets.

*Rules out counterexamples.* Rank \#2347. MSC 62F12 (Asymptotic properties of parametric estimators), 62F15. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a locally asymptotically normal parametric model, a regular prior puts continuous, strictly positive density π(θ₀) &gt; 0 around the true parameter θ₀.

**Problem.** The Bernstein–von Mises theorem proves that as n → ∞, the posterior distribution P(θ \| X₁, …, X<sub>n</sub>) converges in total variation distance to N(θ̂<sub>n</sub>, n⁻¹ I(θ₀)⁻¹), so Bayesian credible intervals have asymptotically exact frequentist coverage.

**How the definition helps.** Zooming into the √n-neighborhood θ = θ₀ + h/√n makes the likelihood behave like a Gaussian shift with curvature n I(θ₀), while any smooth positive prior varies negligibly across O(n<sup>-1/2</sup>) and cancels out upon normalization (our own). Zero prior mass at θ₀ or infinite-dimensional parameters break this cancellation (our own).

**Wikipedia:** [Bernstein–von Mises theorem](https://en.wikipedia.org/wiki/Bernstein%E2%80%93von_Mises_theorem). It says: “It states that under some conditions, a posterior distribution converges in total variation distance to a multivariate normal distribution centered at the maximum likelihood estimator θ<sup>n</sup> with covariance matrix given by n−1ℐ(θ0)−1”

**Sources:**

- L. Le Cam, Asymptotic Methods in Statistical Decision Theory (1986)
- A. W. van der Vaart, Asymptotic Statistics (1998)

### Variational bounds tighten at the posterior

**Remember:** Bounding log p(x) by E<sub>q</sub>\[log(p(x, z)/q(z))\] leaves gap D<sub>KL</sub>(q ‖ p(·\|x)), tightening exactly at the posterior.

*True by definition.* Rank \#2970. MSC 62F15 (Bayesian inference). arXiv stat.ML. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For fixed data x and a trial density q on the hidden variable z, the variational lower bound is the q-average of log(p(x,z)/q(z)). Here p(x,z) is the joint density of the data and the hidden variable.

**Problem.** Suppose the log evidence log p(x) is finite and the trial expectation exists, possibly as minus infinity. The variational lower bound never exceeds the log evidence and equals it exactly when the trial and posterior densities agree almost everywhere.

**How the definition helps.** Write p(x,z) = p(x)p(z given x) inside the logarithm. The bound then equals log p(x) minus the relative entropy of q from the posterior p(z given x). Relative entropy is nonnegative and vanishes exactly when the two densities agree almost everywhere (our own).

**Wikipedia:** [Evidence lower bound](https://en.wikipedia.org/wiki/Evidence_lower_bound). It says: “= ln pθ(x) − Dᴋʟ(qφ(z\|x) \|\| pθ(z\|x)).”

**Sources:** none listed.

### Zero-score estimating equations unify MLE, least squares, and robust estimators

**Remember:** Defining estimators as zeros of sample averages ∑ψ(X<sub>i</sub>, θ) = 0 gives one unified sandwich asymptotic variance.

*Makes the theorem clean to state or prove.* Rank \#4399. MSC 62F10 (Point estimation), 62F35. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An M-estimator θ̂ solves an empirical estimating equation (1/n) ∑ ψ(X<sub>i</sub>, θ̂) = 0 (often the first-order condition for minimizing an empirical risk (1/n) ∑ ρ(X<sub>i</sub>, θ)), without requiring ψ to be a true log-likelihood score.

**Problem.** Under mild smoothness and identification E\[ψ(X, θ₀)\] = 0, √n(θ̂ − θ₀) is asymptotically normal with Huber–White sandwich covariance A⁻¹BA⁻ᵀ, where A = E\[∂\_θ ψ\] and B = E\[ψψᵀ\].

**How the definition helps.** Taylor-expanding (1/n) ∑ ψ(X<sub>i</sub>, θ̂) = 0 around θ₀ gives √n(θ̂ − θ₀) ≈ −A⁻¹ (1/√n) ∑ ψ(X<sub>i</sub>, θ₀), immediately yielding the sandwich law by the CLT (our own). When the model is correctly specified and ψ is the score, A = −B recovers the inverse Fisher information (our own).

**Wikipedia:** [M-estimator](https://en.wikipedia.org/wiki/M-estimator). It says: “More generally, an M-estimator may be defined to be a zero of an estimating function. Both non-linear least squares and maximum likelihood estimation are special cases of M-estimators.”

**Sources:**

- P. J. Huber, Robust Estimation of a Location Parameter, Ann. Math. Statist. 35 (1964) 73–101

### Regular estimators exclude Hodges' superefficient estimator

**Remember:** Requiring uniform limit laws along θ + h/√n rules out Hodges' superefficient counterexample.

*Rules out counterexamples.* Rank \#5290. MSC 62F12 (Asymptotic properties of parametric estimators). arXiv math.ST. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Fix an interior scalar parameter θ and, for each fixed real h, the local truth θₙ = θ + h/√n. An estimator Tₙ is regular at θ if √n(Tₙ − θₙ) converges under every local truth to one law that does not depend on h.

**Problem.** Take a locally asymptotically normal model, one whose local likelihood ratios match a normal mean model in the limit, with positive finite Fisher information I. Every regular estimator with finite limiting variance has limiting variance at least 1/I, the efficient variance.

**How the definition helps.** Regularity is the hypothesis of Hájek’s convolution theorem, which writes the limit law as a normal variable of variance 1/I plus independent noise (our own). So the limiting variance is at least 1/I (our own). In a normal mean model, Hodges’ estimator sets the sample mean to zero when its magnitude is below n⁻¹ᐟ⁴ (our own). At local truth h/√n it returns zero with probability tending to one, so its centered limit is −h and it is not regular (our own).

**Wikipedia:** [Hodges' estimator](https://en.wikipedia.org/wiki/Hodges%27_estimator). It says: “The existence of such a counterexample is the reason for the introduction of the notion of regular estimators.”

**Sources:**

- [Hájek, J. (1970). A characterization of limiting distributions of regular estimates. Zeitschrift für Wahrscheinlichkeitstheorie und verwandte Gebiete 14, 323–330.](https://doi.org/10.1007/BF00533669)

### Monotone likelihood ratios make one-sided most powerful tests exist

**Remember:** Likelihood ratios increasing in T(x) make one-sided cutoff tests uniformly most powerful for composite nulls.

*Makes the theorem clean to state or prove.* Rank \#6989. MSC 62F03 (Parametric hypothesis testing). arXiv stat.TH, math.ST. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A family has a monotone likelihood ratio in T if, for every θ₁ &lt; θ₂, the ratio fθ₂(x)/fθ₁(x) is a nondecreasing function of T(x), so larger T always favours larger θ. The ratio is taken where either density is positive, with value ∞ where only fθ₁ vanishes.

**Problem.** For θ ≤ θ₀ against θ &gt; θ₀, monotone likelihood ratios give a uniformly most powerful level-α test. It rejects above a cutoff in T and randomizes at equality as needed for size α at θ₀.

**How the definition helps.** Against any alternative θ &gt; θ₀, the Neyman–Pearson test rejects for a large likelihood ratio, which here means a large T, so one test is most powerful against all (our own). Monotone ratios also make its rejection probability nondecreasing in θ, so size α at θ₀ holds on the whole null (our own). This is the Karlin–Rubin argument.

**Wikipedia:** [Monotone likelihood ratio](https://en.wikipedia.org/wiki/Monotone_likelihood_ratio). It says: “If the family of random variables has the MLRP in T(X), a uniformly most powerful test can easily be determined for the hypothesis H₀ : θ ≤ θ₀ versus H₁ : θ &gt; θ₀.”

**Sources:**

- [S. Karlin and H. Rubin, The Theory of Decision Procedures for Distributions with Monotone Likelihood Ratio, Annals of Mathematical Statistics 27 (1956)](https://doi.org/10.1214/aoms/1177728259)

### Expectation-bounded e-variables multiply when the conditional bound holds

**Remember:** A nonnegative e-variable with null mean ≤ 1 stays valid when multiplied across sequential studies.

*True by definition.* Rank \#7015. MSC 62F03 (Parametric hypothesis testing), 62L10. arXiv math.ST, stat.ME. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An e-variable is a bet against the null hypothesis: a nonnegative statistic whose expected payout is at most 1 under every null law.

**Problem.** If E₁ is an e-variable from the first data and, under every null law, E₂ is nonnegative with conditional mean at most 1 given the first data, then E₁E₂ is an e-variable. This holds even if the choice of E₂ depends on the first data.

**How the definition helps.** Given the first data, the product has conditional mean at most E₁, and E₁ has mean at most one under every null law (our own). The product is nonnegative, so it is an e-variable (our own).

**Wikipedia:** [E-values](https://en.wikipedia.org/wiki/E-values). It says: “e-values of subsequent experiments (e.g. clinical trials concerning the same treatment) may simply be multiplied to provide a new, "product" e-value that represents the evidence in the joint experiment.”

**Sources:**

- [V. Vovk and R. Wang, E-values: calibration, combination and applications, Annals of Statistics 49 (2021) 1736–1754](https://doi.org/10.1214/20-AOS2020)

### Monotone constraints turn isotonic regression into closed convex cone projection

**Remember:** Minimizing ∑ w<sub>i</sub>(y<sub>i</sub> − θ<sub>i</sub>)² over θ₁ ≤ ⋯ ≤ θ<sub>n</sub> projects onto the monotone cone, solved in O(n) by pooling.

*True by definition.* Rank \#7041. MSC 62F30 (Parametric inference under constraints), 62G08. arXiv math.ST, stat.ME. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Isotonic regression estimates a vector θ = (θ₁, …, θ<sub>n</sub>) minimizing the weighted squared error ∑ w<sub>i</sub> (y<sub>i</sub> − θ<sub>i</sub>)² subject to the nondecreasing order constraint θ₁ ≤ θ₂ ≤ ⋯ ≤ θ<sub>n</sub>.

**Problem.** Because the monotone cone K = {θ₁ ≤ ⋯ ≤ θ<sub>n</sub>} is closed and convex, the isotonic fit exists uniquely, equals the left derivative of the greatest convex minorant of the cumulative sum diagram, and is computed exactly in O(n) time by the Pool Adjacent Violators Algorithm (PAVA).

**How the definition helps.** Hilbert-space projection onto a closed convex cone guarantees existence, uniqueness, and contraction automatically, while the KKT conditions force any active constraint θ<sub>i</sub> = θ<sub>i+1</sub> to replace adjacent violators by their weighted average (our own). The same projection solves constrained Gaussian MLE and Grenander monotone density estimation (our own).

**Wikipedia:** [Isotonic regression](https://en.wikipedia.org/wiki/Isotonic_regression). It says: “In statistics and numerical analysis, isotonic regression or monotonic regression is the technique of fitting a free-form line to a sequence of observations such that the fitted line is non-decreasing (or non-increasing) everywhere, and lies as close to the observations as possible.”

**Sources:**

- R. E. Barlow, D. J. Bartholomew, J. M. Bremner, and H. D. Brunk, Statistical Inference under Order Restrictions (1972)

### Error-contrast likelihood removes fixed-effect bias from variance fits via REML

**Remember:** Projecting y onto Kᵀy with KᵀX = 0 eliminates fixed effects β, yielding unbiased variance-component estimates.

*True by definition.* Rank \#8053. MSC 62F30 (Parametric inference under constraints), 62J05. arXiv stat.ME, math.ST. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a linear mixed model y = Xβ + ε with ε \~ N(0, V(θ)), restricted maximum likelihood (REML) maximizes the marginal log-likelihood of Kᵀy for a full-rank matrix K whose columns span the orthogonal complement of X (so KᵀX = 0).

**Problem.** REML completely eliminates the downward degrees-of-freedom bias of ordinary MLE for variance components (recovering exact RSS/(n − p) in ordinary linear regression) and depends only on the column space of X, not on the specific contrast matrix K.

**How the definition helps.** Because KᵀX = 0, Kᵀy \~ N(0, Kᵀ V(θ) K) carries zero trace of the nuisance fixed effects β, automatically accounting for the p degrees of freedom lost in estimating β (our own). Equivalently, REML is the marginal likelihood after integrating β out against a flat prior (our own).

**Wikipedia:** [Restricted maximum likelihood](https://en.wikipedia.org/wiki/Restricted_maximum_likelihood). It says: “In the case of variance component estimation, the original data set is replaced by a set of contrasts calculated from the data, and the likelihood function is calculated from the probability distribution of these contrasts, according to the model for the complete data set.”

**Sources:**

- H. D. Patterson and R. Thompson, Recovery of Inter-Block Information When Block Sizes Are Unequal, Biometrika 58 (1971) 545–554
- D. A. Harville, Bayesian Inference for Variance Components Using Only Error Contrasts, Biometrika 61 (1974) 383–385

### The Jeffreys prior does not depend on the choice of parameter

**Remember:** Choosing prior density proportional to √det I(θ) cancels Jacobians for reparameterization-invariant inference.

*True by definition.* Rank \#9714. MSC 62F15 (Bayesian inference), 62B11. arXiv math.ST. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a regular model, the Jeffreys prior has density proportional to √det I(θ). Here the Fisher information I(θ) is the expected outer product of the log-density gradient with itself.

**Problem.** Under a smooth invertible parameter change with smooth inverse, the Jeffreys prior in the new coordinates is the image of the original Jeffreys prior.

**How the definition helps.** By the chain rule, the information in the new coordinates is JᵀIJ, where J is the derivative matrix of the inverse change (our own). Its square-root determinant is \|det J\|√det I, exactly the change-of-variables factor for a density (our own).

**Wikipedia:** [Jeffreys prior](https://en.wikipedia.org/wiki/Jeffreys_prior). It says: “That is, the relative probability assigned to a volume of a probability space using a Jeffreys prior will be the same regardless of the parameterization used to define the Jeffreys prior.”

**Sources:**

- [Jeffreys, H. (1946). An invariant form for the prior probability in estimation problems. Proceedings of the Royal Society A 186, 453–461.](https://doi.org/10.1098/rspa.1946.0056)

### Fixed-confidence best-arm rules drop suboptimal arms to guarantee selection

**Remember:** Focusing solely on terminal selection lets adaptive elimination match inverse-gap-squared sample complexity.

*True by definition.* Rank \#10977. MSC 62F07 (Statistical ranking and selection procedures), 62L05. arXiv stat.ML, cs.LG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In best arm identification (statistical ranking and selection), an agent sequentially samples K populations (arms) with unknown means μ₁, …, μ<sub>K</sub> and stops at a random time τ to output the arm with largest mean with error probability at most δ.

**Problem.** Unlike regret minimization, fixed-confidence best-arm rules adaptively allocate samples proportional to inverse squared suboptimality gaps Δ<sub>i</sub>⁻² = (μ\* − μ<sub>i</sub>)⁻², matching the information-theoretic lower bound up to logarithmic factors.

**How the definition helps.** By focusing solely on terminal identification error rather than cumulative pull regret, the procedure can drop any arm whose upper confidence bound falls below another arm's lower bound and concentrate sampling on close contenders (our own). In Bechhofer's classical indifference-zone formulation, fixing a minimum gap Δ\* yields an exact worst-case sample size (our own).

**Wikipedia:** [Best arm identification](https://en.wikipedia.org/wiki/Best_arm_identification), [Multi-armed bandit](https://en.wikipedia.org/wiki/Multi-armed_bandit). It says: “The most common objective in multi-armed bandit games is to minimize the regret (i.e., play the best action as much as possible), but in BAI, the goal is to find the best arm as efficiently as possible.”

**Sources:**

- R. E. Bechhofer, A Single-Sample Multiple Decision Procedure for Ranking Means of Normal Populations, Ann. Math. Statist. 25 (1954) 16–39
- E. Kaufmann, O. Cappé, and A. Garivier, On the Complexity of Best-Arm Identification in Multi-Armed Bandit Models, J. Mach. Learn. Res. 17 (2016) 1–42

### Profile likelihood preserves maximum likelihood estimates under parameter maps

**Remember:** Maximizing out nuisance parameters at each α = g(θ) preserves the global MLE under any parameter map.

*True by definition.* Rank \#12741. MSC 62F10 (Point estimation). arXiv math.ST. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** To estimate α = g(θ), the profile likelihood at α is the largest likelihood L(θ) among parameters θ with g(θ) = α, the supremum over that group.

**Problem.** If θ̂ maximizes L, then g(θ̂) maximizes the profile likelihood, even when g is not one-to-one.

**How the definition helps.** Each group's supremum is at most the overall maximum, and the group containing θ̂ attains L(θ̂), so g(θ̂) wins (our own). A many-to-one g need not give a model indexed by α alone, and profiling supplies the missing likelihood (our own).

**Wikipedia:** [Maximum likelihood estimation](https://en.wikipedia.org/wiki/Maximum_likelihood_estimation). It says: “The equivariance property can be generalized to non-bijective transforms, although it applies in that case on the maximum of an induced likelihood function which is not the true likelihood in general.”

**Sources:**

- [P. W. Zehna, Invariance of maximum likelihood estimators, Annals of Mathematical Statistics 37 (1966) 744](https://doi.org/10.1214/aoms/1177699475)

### Graded membership functions extend crisp parametric rules to fuzzy statistical logic

**Remember:** Replacing {0, 1} indicators with membership maps μ : X → \[0, 1\] extends crisp parametric rules to fuzzy events.

*True by definition.* Rank \#13091. MSC 62F86 (Parametric inference and fuzziness), 62A86. arXiv math.ST, cs.LO. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A fuzzy set A on a universe X is defined by a membership function μ<sub>A</sub> : X → \[0, 1\] generalizing crisp indicator functions, with Zadeh's probability of a fuzzy event defined as P(A) = ∫ μ<sub>A</sub>(x) dP(x).

**Problem.** Defining fuzzy events via integrable membership functions \[0, 1\] preserves linearity of expectation, generalizes Neyman–Pearson randomized critical functions, and allows parametric hypothesis tests and estimators to handle imprecise linguistic data.

**How the definition helps.** Relaxing binary {0, 1} indicators to continuous \[0, 1\] weights turns crisp event probabilities P(A) = E\[1<sub>A</sub>\] seamlessly into expectations E\[μ<sub>A</sub>\], immediately aligning fuzzy events with randomized test functions φ(x) ∈ \[0, 1\] in parametric testing (our own).

**Wikipedia:** [Fuzzy set](https://en.wikipedia.org/wiki/Fuzzy_set), [Fuzzy logic](https://en.wikipedia.org/wiki/Fuzzy_logic). It says: “Fuzzy sets generalize classical sets, since the indicator functions (aka characteristic functions) of classical sets are special cases of the membership functions of fuzzy sets, if the latter only takes values 0 or 1.”

**Sources:**

- L. A. Zadeh, Probability Measures of Fuzzy Events, J. Math. Anal. Appl. 23 (1968) 421–427
- R. Viertl, Statistical Methods for Fuzzy Data (2011)

### Empirical process limits lift scalar CLTs to uniform Brownian-bridge convergence

**Remember:** Viewing √n(F̂<sub>n</sub> − F) in Skorokhod space lets Donsker's theorem yield all EDF test limits at once.

*Makes the theorem clean to state or prove.* Rank \#1917. MSC 62G20 (Asymptotic properties of nonparametric inference), 60F17. arXiv math.ST, math.PR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The empirical process indexed by a function class ℱ is G<sub>n</sub>(f) = √n (P<sub>n</sub> f − P f); for indicator functions of half-lines, it is √n(F̂<sub>n</sub>(x) − F(x)). A class ℱ is Donsker if G<sub>n</sub> converges weakly in ℓ<sup>∞</sup>(ℱ) to a tight Gaussian process.

**Problem.** Donsker's theorem proves that √n(F̂<sub>n</sub> − F) converges weakly in Skorokhod space to the Brownian bridge B(F(·)), immediately giving the limiting distributions of Kolmogorov–Smirnov, Cramér–von Mises, and all Hadamard-differentiable nonparametric estimators.

**How the definition helps.** Lifting convergence from single points to the whole function space turns every continuous functional of F̂<sub>n</sub>—such as sup-norms, L² integrals, and M-estimators—into a one-line application of the continuous mapping theorem (our own). Controlling uniform equicontinuity via metric or bracketing entropy is where the hard probabilistic work goes (our own).

**Wikipedia:** [Donsker's theorem](https://en.wikipedia.org/wiki/Donsker%27s_theorem), [Empirical process](https://en.wikipedia.org/wiki/Empirical_process). It says: “In probability theory, Donsker's theorem (also known as Donsker's invariance principle, or the functional central limit theorem), named after Monroe D. Donsker, is a functional extension of the central limit theorem for empirical distribution functions.”

**Sources:**

- M. D. Donsker, Justification and Extension of Doob's Heuristic Approach to the Kolmogorov–Smirnov Theorems, Ann. Math. Statist. 23 (1952) 277–281
- A. W. van der Vaart and J. A. Wellner, Weak Convergence and Empirical Processes (1996)

### RKHS norm penalties collapse infinite-dimensional regression to finite kernel sums

**Remember:** Penalizing empirical risk by an RKHS norm forces the infinite-dimensional minimizer into span{k(x<sub>i</sub>, ·)}.

*True by definition.* Rank \#2368. MSC 62G08 (Nonparametric regression and quantile regression), 46E22. arXiv stat.ML, math.ST. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A reproducing kernel Hilbert space (RKHS) H with positive-definite kernel k satisfies the reproducing property f(x) = ⟨f, k(x, ·)⟩<sub>H</sub> for every f ∈ H. Kernel ridge regression and SVMs minimize ∑ L(y<sub>i</sub>, f(x<sub>i</sub>)) + Ω(‖f‖<sub>H</sub>).

**Problem.** The Kimeldorf–Wahba–Schölkopf representer theorem proves that every minimizer f\* over the infinite-dimensional space H takes the finite form f\*(x) = ∑<sub>i=1</sub><sup>n</sup> α<sub>i</sub> k(x<sub>i</sub>, x), reducing nonparametric function estimation to an n-dimensional convex optimization.

**How the definition helps.** Splitting any f = f\_∥ + f\_⊥ relative to span{k(x₁, ·), …, k(x<sub>n</sub>, ·)} leaves every data evaluation f(x<sub>i</sub>) = ⟨f\_∥, k(x<sub>i</sub>, ·)⟩ unchanged while strictly increasing ‖f‖H² = ‖f∥‖² + ‖f\_⊥‖² whenever f\_⊥ ≠ 0 (our own). Thus the optimal orthogonal component f\_⊥ must vanish identically in one line (our own).

**Wikipedia:** [Representer theorem](https://en.wikipedia.org/wiki/Representer_theorem). It says: “a representer theorem is any of several related results stating that a minimizer f∗ of a regularized empirical risk functional defined over a reproducing kernel Hilbert space can be represented as a finite linear combination of kernel products evaluated on the input points in the training set data.”

**Sources:**

- G. Kimeldorf and G. Wahba, Some Results on Tchebycheffian Spline Functions, J. Math. Anal. Appl. 33 (1971) 82–95
- B. Schölkopf, R. Herbrich, and A. J. Smola, A Generalized Representer Theorem, COLT (2001) 416–426

### Finite VC dimension guarantees uniform empirical convergence over set classes

**Remember:** Bounding the largest shattered set (VC dimension d) caps patterns at O(n<sup>d</sup>) for distribution-free uniform LLNs.

*True by definition.* Rank \#3001. MSC 62G20 (Asymptotic properties of nonparametric inference), 68Q32. arXiv math.ST, cs.LG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Vapnik–Chervonenkis (VC) dimension of a collection C of subsets is the largest integer d for which some d points can be shattered—meaning C cuts out all 2<sup>d</sup> subsets of those points.

**Problem.** The Vapnik–Chervonenkis theorem proves that sup<sub>A ∈ C</sub> \|P<sub>n</sub>(A) − P(A)\| → 0 uniformly over all distributions P if and only if C has finite VC dimension d, yielding distribution-free generalization bounds of order √((d log n)/n).

**How the definition helps.** By the Sauer–Shelah lemma, finite VC dimension d caps the number of distinct restrictions of C to n points at O(n<sup>d</sup>) instead of 2<sup>n</sup>, so symmetrization and a union bound beat the exponential Hoeffding tail exp(−2nε²) uniformly over infinitely many sets (our own).

**Wikipedia:** [Vapnik–Chervonenkis theory](https://en.wikipedia.org/wiki/Vapnik%E2%80%93Chervonenkis_theory). It says: “Vapnik–Chervonenkis theory (also known as VC theory) was developed during 1960–1990 by Vladimir Vapnik and Alexey Chervonenkis. The theory is a form of computational learning theory, which attempts to explain the learning process from a statistical point of view.”

**Sources:**

- V. N. Vapnik and A. Ya. Chervonenkis, On the Uniform Convergence of Relative Frequencies of Events to Their Probabilities, Theory Probab. Appl. 16 (1971) 264–280

### Exponential EDF tail bounds yield exact finite-sample simultaneous confidence bands

**Remember:** Bounding P(sup \|F̂<sub>n</sub> − F\| &gt; ε) ≤ 2 e<sup>−2nε²</sup> gives an exact distribution-free simultaneous band for F.

*True by definition.* Rank \#4426. MSC 62G15 (Nonparametric tolerance and confidence regions), 62G30. arXiv math.ST, math.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For an empirical CDF F̂<sub>n</sub> of n i.i.d. draws from any CDF F, the DKW–Massart confidence band of level 1 − α sets L(x) = max(F̂<sub>n</sub>(x) − ε<sub>n</sub>, 0) and U(x) = min(F̂<sub>n</sub>(x) + ε<sub>n</sub>, 1) with half-width ε<sub>n</sub> = √(log(2/α)/(2n)).

**Problem.** The Dvoretzky–Kiefer–Wolfowitz–Massart inequality proves P(sup<sub>x</sub> \|F̂<sub>n</sub>(x) − F(x)\| &gt; ε) ≤ 2 exp(−2nε²) for all n ≥ 1 and all distributions F (continuous or discrete), guaranteeing simultaneous coverage P(L ≤ F ≤ U everywhere) ≥ 1 − α.

**How the definition helps.** Replacing pointwise Hoeffding bounds with a sharp uniform exponential tail over the entire real line turns F̂<sub>n</sub> ± ε<sub>n</sub> into an immediate nonasymptotic confidence band for the whole function F (our own). Massart's sharp constant 2 matches the exact two-sided Brownian bridge tail asymptotics with no asymptotic slack (our own).

**Wikipedia:** [Dvoretzky–Kiefer–Wolfowitz inequality](https://en.wikipedia.org/wiki/Dvoretzky%E2%80%93Kiefer%E2%80%93Wolfowitz_inequality). It says: “In the theory of probability and statistics, the Dvoretzky–Kiefer–Wolfowitz inequality (DKW inequality) provides a bound on the worst case distance of an empirically determined distribution function from its associated population distribution function.”

**Sources:**

- A. Dvoretzky, J. Kiefer, and J. Wolfowitz, Asymptotic Minimax Character of the Sample Distribution Function, Ann. Math. Statist. 27 (1956) 642–669
- P. Massart, The Tight Constant in the Dvoretzky–Kiefer–Wolfowitz Inequality, Ann. Probab. 18 (1990) 1269–1283

### Point-mass profile weights give empirical likelihood a nonparametric Wilks law

**Remember:** Maximizing ∏ p<sub>i</sub> on data weights subject to ∑ p<sub>i</sub> g(X<sub>i</sub>, θ) = 0 yields a nonparametric χ²<sub>d</sub> likelihood ratio.

*True by definition.* Rank \#6132. MSC 62G05 (Nonparametric estimation), 62G15. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For i.i.d. data X₁, …, X<sub>n</sub> and moment equations E\[g(X, θ)\] = 0, Owen's empirical likelihood ratio is R(θ) = sup {∏ (n p<sub>i</sub>) : p<sub>i</sub> ≥ 0, ∑ p<sub>i</sub> = 1, ∑ p<sub>i</sub> g(X<sub>i</sub>, θ) = 0}, profiling multinomial weights supported on the sample.

**Problem.** Owen's empirical likelihood theorem proves that −2 log R(θ₀) converges to χ²<sub>d</sub> under finite variance, producing data-shaped, range-respecting, transformation-invariant nonparametric confidence regions with no variance estimation needed.

**How the definition helps.** Optimizing ∑ log(n p<sub>i</sub>) via Lagrange multipliers collapses the n-dimensional simplex problem to a d-dimensional dual equation p<sub>i</sub> = \[n(1 + λᵀ g(X<sub>i</sub>, θ))\]⁻¹, whose quadratic expansion around λ = 0 automatically self-studentizes by the sample covariance into χ²<sub>d</sub> (our own).

**Wikipedia:** [Empirical likelihood](https://en.wikipedia.org/wiki/Empirical_likelihood). It says: “In probability theory and statistics, empirical likelihood (EL) is a nonparametric method for estimating the parameters of statistical models. It requires fewer assumptions about the error distribution while retaining some of the merits in likelihood-based inference.”

**Sources:**

- A. B. Owen, Empirical Likelihood Ratio Confidence Intervals for a Single Functional, Biometrika 75 (1988) 237–249
- A. B. Owen, Empirical Likelihood (2001)

### Threshold exceedances converge universally to the generalized Pareto tail family

**Remember:** Conditioning excesses X − u given X &gt; u collapses every extreme-value tail to one generalized Pareto family.

*True by definition.* Rank \#6159. MSC 62G32 (Statistics of extreme values; tail inference), 60G70, 62P12. arXiv math.ST, math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a distribution F and high threshold u, the excess distribution is F<sub>u</sub>(y) = P(X − u ≤ y \| X &gt; u). The generalized Pareto distribution (GPD) has survival function (1 + ξ y / σ)\_+<sup>-1/ξ</sup> (and exp(−y/σ) when ξ = 0).

**Problem.** The Pickands–Balkema–de Haan theorem proves that F lies in the max-domain of attraction of an extreme-value law with shape ξ if and only if its conditional excess law F<sub>u</sub> converges uniformly to GPD(σ(u), ξ) as u approaches the upper endpoint.

**How the definition helps.** Threshold stability—conditioning a GPD above a higher threshold gives another GPD with the same shape ξ—mirrors max-stability for block maxima, letting tail inference use every extreme observation above u rather than discarding all but one maximum per block (our own).

**Wikipedia:** [Pickands–Balkema–De Haan theorem](https://en.wikipedia.org/wiki/Pickands%E2%80%93Balkema%E2%80%93De_Haan_theorem), [Generalized Pareto distribution](https://en.wikipedia.org/wiki/Generalized_Pareto_distribution). It says: “Unlike the first theorem (the Fisher–Tippett–Gnedenko theorem), which concerns the maximum of a sample, the Pickands–Balkema–de Haan theorem describes the values above a threshold.”

**Sources:**

- J. Pickands III, Statistical Inference Using Extreme Order Statistics, Ann. Statist. 3 (1975) 119–131
- A. A. Balkema and L. de Haan, Residual Life Time at Great Age, Ann. Probab. 2 (1974) 792–804

### Curvature penalties collapse Sobolev regression to a finite natural cubic spline

**Remember:** Penalizing λ∫(f'')² reduces an infinite-dimensional Sobolev regression problem to a finite natural cubic spline.

*True by definition.* Rank \#8082. MSC 62G08 (Nonparametric regression and quantile regression), 62J05. arXiv math.ST, stat.ME. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given data (x₁, y₁), …, (x<sub>n</sub>, y<sub>n</sub>) with distinct x<sub>i</sub> and λ &gt; 0, the cubic smoothing spline minimizes ∑(y<sub>i</sub> − f(x<sub>i</sub>))² + λ ∫ (f''(x))² dx over all functions f with square-integrable second derivative.

**Problem.** Even though the minimization runs over an infinite-dimensional Sobolev space, the unique minimizer is always a finite-dimensional natural cubic spline with knots strictly at the observed x<sub>i</sub>.

**How the definition helps.** For any candidate f, the unique natural cubic spline g matching f at the n data points has identical data fit yet strictly smaller ∫(g'')² by integration by parts (our own). Thus the optimal function must lie in that n-dimensional spline subspace, turning optimization into a linear system (our own).

**Wikipedia:** [Smoothing spline](https://en.wikipedia.org/wiki/Smoothing_spline). It says: “Given the vector m̂ = (f̂(x₁), …, f̂(x<sub>n</sub>))ᵀ of fitted values, the sum-of-squares part of the spline criterion is fixed. It remains only to minimize ∫ f̂''(x)² dx, and the minimizer is a natural cubic spline that interpolates the points (x<sub>i</sub>, f̂(x<sub>i</sub>)).”

**Sources:**

- I. J. Schoenberg, Spline Functions and the Problem of Graduation, Proc. Natl. Acad. Sci. USA 52 (1964) 947–950
- G. Wahba, Spline Models for Observational Data (1990)

### Point-mass Gâteaux derivatives measure outlier bias and asymptotic variance

**Remember:** Differentiating T((1 − ε)F + εδ<sub>x</sub>) at ε = 0 measures outlier bias and gives asymptotic variance E\[IF²\].

*Makes the theorem clean to state or prove.* Rank \#8109. MSC 62G35 (Nonparametric robustness), 62F35. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a statistical functional T defined on distributions, Hampel's influence function at distribution F and point x is the directional derivative IF(x; T, F) = lim<sub>t → 0⁺</sub> \[T((1 − t)F + tδ<sub>x</sub>) − T(F)\] / t.

**Problem.** A bounded influence function guarantees bounded bias under infinitesimal contamination, and under regularity √n(T(F̂<sub>n</sub>) − T(F)) is asymptotically normal with variance ∫ IF(x; T, F)² dF(x).

**How the definition helps.** Viewing F̂<sub>n</sub> − F as a small perturbation around F linearizes T(F̂<sub>n</sub>) − T(F) ≈ (1/n) ∑ IF(X<sub>i</sub>; T, F) (our own). Since E<sub>F</sub>\[IF(X)\] = 0, the central limit theorem immediately turns E\[IF²\] into the asymptotic variance (our own).

**Wikipedia:** [Robust statistics](https://en.wikipedia.org/wiki/Robust_statistics). It says: “It describes the effect of an infinitesimal contamination at the point x on the estimate we are seeking, standardized by the mass t of the contamination (the asymptotic bias caused by contamination in the observations). For a robust estimator, we want a bounded influence function”

**Sources:**

- F. R. Hampel, The Influence Curve and Its Role in Robust Estimation, J. Amer. Statist. Assoc. 69 (1974) 383–393

### Rank cutoffs make the coverage of split conformal prediction distribution free

**Remember:** Thresholding at the ⌈(1 − α)(n + 1)⌉ calibration rank gives distribution-free predictive coverage.

*True by definition.* Rank \#9740. MSC 62G15 (Nonparametric tolerance and confidence regions), 62G30. arXiv stat.ME, stat.TH. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Split conformal prediction, for n calibration scores and 0 &lt; α &lt; 1, puts k = ⌈(1−α)(n+1)⌉. It accepts a candidate whose score is at most the kth smallest calibration score, or every candidate if k = n+1. The coverage fraction is the fraction of m future cases whose true score is accepted.

**Problem.** If n calibration and m future scores are jointly exchangeable and almost surely distinct, the coverage fraction’s law depends only on n, α and m. For fixed n with k ≤ n, the fraction converges in distribution to Beta(k,n+1−k) as m grows.

**How the definition helps.** Coverage counts the future scores at or below the kth calibration score, so it depends only on the rank positions of the scores (our own). Exchangeable distinct scores make all pooled orderings equally likely, so the coverage law matches that for independent uniform scores (our own). There the fraction tends to the kth of n uniform order statistics, which has law Beta(k,n+1−k) (our own). For k = n+1, everything is covered (our own).

**Paper or page:** [Universal distribution of the empirical coverage in split conformal prediction](https://arxiv.org/abs/2303.02770v2). It says: “Both distributions are universal, being determined solely by the nominal miscoverage level and the calibration sample size”

**Sources:**

- [Paulo C. Marques F, Universal distribution of the empirical coverage in split conformal prediction, Statistics &amp; Probability Letters, Volume 219, 2025, 110350.](https://arxiv.org/abs/2303.02770v2)

### Max-stability pins down every extreme-value limit to one three-parameter family

**Remember:** Requiring normalized maxima to be max-stable pins down all limit laws to the three-parameter GEV family.

*True by definition.* Rank \#9769. MSC 62G32 (Statistics of extreme values; tail inference), 60G70. arXiv math.ST, math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A nondegenerate distribution G is max-stable if for every n ≥ 1 there exist a<sub>n</sub> &gt; 0 and b<sub>n</sub> ∈ ℝ such that G(a<sub>n</sub> x + b<sub>n</sub>)ⁿ = G(x); the generalized extreme value (GEV) family unifies all such laws via one shape parameter ξ.

**Problem.** By the Fisher–Tippett–Gnedenko theorem, if normalized sample maxima (max<sub>i ≤ n</sub> X<sub>i</sub> − b<sub>n</sub>)/a<sub>n</sub> converge to a nondegenerate limit law, that limit must be max-stable and therefore belong to the GEV family.

**How the definition helps.** Splitting a block of kn observations into k blocks of size n forces any limit law G of normalized maxima to satisfy G(a<sub>k</sub> x + b<sub>k</sub>)<sup>k</sup> = G(x) (our own). Solving this functional equation restricts G completely to the Gumbel, Fréchet, and Weibull types (our own).

**Wikipedia:** [Generalized extreme value distribution](https://en.wikipedia.org/wiki/Generalized_extreme_value_distribution). It says: “By the extreme value theorem the GEV distribution is the only possible limit distribution of properly normalized maxima of a sequence of independent and identically distributed random variables.”

**Sources:**

- R. A. Fisher and L. H. C. Tippett, Limiting Forms of the Frequency Distribution of the Largest or Smallest Member of a Sample, Proc. Cambridge Philos. Soc. 24 (1928) 180–190
- B. Gnedenko, Sur la distribution limite du terme maximum d'une série aléatoire, Ann. of Math. 44 (1943) 423–453

### Lower and upper equivalence approximations define rough sets without models

**Remember:** Bracketing set X by equivalence classes inside (lower) and meeting X (upper) models vagueness nonparametrically.

*True by definition.* Rank \#12847. MSC 62G86 (Nonparametric inference and fuzziness), 62A86. arXiv cs.AI, math.ST. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given an indiscernibility equivalence relation R partitioning a universe U into equivalence classes \[x\]R, Pawlak's rough set approximates any subset X ⊆ U by its lower approximation R\*(X) = {x : \[x\]<sub>R</sub> ⊆ X} and upper approximation R<sup>\*</sup>(X) = {x : \[x\]<sub>R</sub> ∩ X ≠ ∅}.

**Problem.** Rough set approximations satisfy R\_\*(X) ⊆ X ⊆ R<sup>\*</sup>(X) with boundary region R<sup>\*</sup>(X) \\ R\_\*(X) measuring vagueness directly from observed attribute partitions without assuming prior probabilities or membership curves.

**How the definition helps.** Replacing membership functions by an equivalence relation induced directly by discrete data attributes generates exact interior and closure operators (a modal S5 algebra) whose inner/outer measures mirror Dempster–Shafer belief and plausibility (our own).

**Wikipedia:** [Rough set](https://en.wikipedia.org/wiki/Rough_set). It says: “In computer science, a rough set, first described by Polish computer scientist Zdzisław I. Pawlak, is a formal approximation of a crisp set (i.e., conventional set) in terms of a pair of sets which give the lower and the upper approximation of the original set.”

**Sources:**

- Z. Pawlak, Rough Sets, Internat. J. Comput. Inform. Sci. 11 (1982) 341–356

### Block medians tolerate heavy tails

**Remember:** Taking the median of disjoint block averages achieves sub-Gaussian tails using only finite variance.

*True by definition.* Rank \#13229. MSC 62G35 (Nonparametric robustness). arXiv stat.TH, stat.ME. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The median-of-means estimator splits independent observations into equal blocks and takes the median of the block means.

**Problem.** For n independent draws from one distribution with finite standard deviation σ, take K = ⌈8 log(1/δ)⌉ equal blocks, with 0 &lt; δ ≤ 1/2 and K dividing n. Then the median-of-means estimator is within 2σ√(K/n) of the mean with probability at least 1 − δ (our own bound).

**How the definition helps.** The median is off by more than a threshold only if at least half the block means are, and we call such blocks bad (our own). Chebyshev’s inequality makes each block bad with chance at most one quarter (our own). Hoeffding’s inequality then bounds the chance that half the independent blocks are bad by exp(−K/8) (our own).

**Paper or page:** [On importance sampling and independent Metropolis-Hastings with an unbounded weight function](https://arxiv.org/abs/2411.09514v2). It says: “Denote by μ̂₍MoM,ₙ₎ the MoM estimator computed with K blocks of size m.”

**Sources:**

- [On importance sampling and independent Metropolis-Hastings with an unbounded weight function (arXiv 2411.09514v2)](https://arxiv.org/abs/2411.09514v2)

### Graph separation equals clique factorization for strictly positive densities

**Remember:** Strict positivity lets Hammersley–Clifford equate undirected Markov properties with clique factorizations.

*Rules out counterexamples.* Rank \#3029. MSC 62H22 (Probabilistic graphical models), 60K35. arXiv math.ST, stat.ML. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Markov random field on an undirected graph G is a joint law where non-adjacent variables are conditionally independent given all others; a Gibbs field factors its density as a product of nonnegative functions over cliques of G.

**Problem.** By the Hammersley–Clifford theorem, a strictly positive probability density satisfies the Markov properties on G if and only if it is a Gibbs field factoring over the cliques of G.

**How the definition helps.** Strict positivity lets us take logarithms and apply Möbius inversion on subsets of vertices, where conditional independence kills every interaction term containing a non-adjacent pair (our own). Without positivity, hard zero constraints can create Markov laws that fail to factor over cliques (our own).

**Wikipedia:** [Hammersley–Clifford theorem](https://en.wikipedia.org/wiki/Hammersley%E2%80%93Clifford_theorem), [Markov random field](https://en.wikipedia.org/wiki/Markov_random_field). It says: “It states that a probability distribution that has a strictly positive mass or density satisfies one of the Markov properties with respect to an undirected graph G if and only if it is a Gibbs random field, that is, its density can be factorized over the cliques (or complete subgraphs) of the graph.”

**Sources:**

- G. R. Grimmett, A Theorem about Random Fields, Bull. London Math. Soc. 5 (1973) 81–84
- J. Besag, Spatial Interaction and the Statistical Analysis of Lattice Systems, J. Roy. Statist. Soc. B 36 (1974) 192–236

### High-dimensional aspect ratio pins covariance spectra to Marchenko–Pastur

**Remember:** As p/n → γ &gt; 0, sample covariance eigenvalues converge to the Marchenko–Pastur bulk \[σ²(1 − √γ)², σ²(1 + √γ)²\].

*Makes the theorem clean to state or prove.* Rank \#3062. MSC 62H10 (Multivariate distribution of statistics), 60B20. arXiv math.ST, math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an n × p data matrix X with i.i.d. mean-zero variance-σ² entries, the empirical spectral distribution μ<sub>p</sub> places mass 1/p at each eigenvalue of S<sub>n</sub> = (1/n) Xᵀ X, studied in the proportional regime p/n → γ ∈ (0, ∞).

**Problem.** The Marchenko–Pastur theorem proves that μ<sub>p</sub> converges weakly to an explicit density supported on \[σ²(1 − √γ)², σ²(1 + √γ)²\] (plus a point mass 1 − 1/γ at 0 if γ &gt; 1), proving sample covariance eigenvalues spread widely even when true Σ = σ²I.

**How the definition helps.** Working with the Stieltjes transform m(z) = ∫ (λ − z)⁻¹ dμ<sub>p</sub>(λ) turns the rank-one resolvent identity into a self-consistent quadratic equation whose algebraic root immediately yields the limiting density and exact spectral edges σ²(1 ± √γ)² (our own). This explains why classical PCA and sample covariance inversion break down when p is comparable to n (our own).

**Wikipedia:** [Marchenko–Pastur distribution](https://en.wikipedia.org/wiki/Marchenko%E2%80%93Pastur_distribution). It says: “In the mathematical theory of random matrices, the Marchenko–Pastur distribution, or Marchenko–Pastur law, describes the asymptotic behavior of singular values of large rectangular random matrices.”

**Sources:**

- V. A. Marchenko and L. A. Pastur, Distribution of Eigenvalues for Some Sets of Random Matrices, Math. USSR-Sb. 1 (1967) 457–483
- J. Yao, S. Zheng, and Z. Bai, Large Sample Covariance Matrices and High-Dimensional Data Analysis (2015)

### L₁-penalized precision likelihood recovers sparse Gaussian graphs in high dimensions

**Remember:** Maximizing log det Ω − tr(SΩ) − λ‖Ω‖₁ over Ω ≻ 0 stays convex and learns sparse Gaussian graphs for p &gt; n.

*True by definition.* Rank \#5317. MSC 62H12 (Estimation in multivariate analysis), 62H22. arXiv stat.ML, math.ST. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given sample covariance S, the graphical lasso estimates the precision matrix Ω = Σ⁻¹ by minimizing −log det Ω + tr(SΩ) + λ ‖Ω‖₁ over symmetric positive-definite matrices Ω ≻ 0.

**Problem.** Because −log det Ω is strictly convex and λ‖Ω‖₁ is convex, the graphical lasso has a unique positive-definite solution even when S is singular (p &gt; n), setting off-diagonal precision entries to exact zero to select a Gaussian conditional-independence graph.

**How the definition helps.** Parameterizing the Gaussian log-likelihood in the inverse covariance Ω (rather than Σ) makes the negative log-likelihood convex in Ω, so adding an L₁ penalty preserves global convexity while shrinking weak partial correlations identically to zero (our own). Block coordinate descent then solves each column as an ordinary Lasso regression (our own).

**Wikipedia:** [Graphical lasso](https://en.wikipedia.org/wiki/Graphical_lasso). It says: “Through the use of an L1 penalty, it performs regularization to give a sparse estimate for the precision matrix. In the case of multivariate Gaussian distributions, sparsity in the precision matrix corresponds to conditional independence between the variables therefore implying a Gaussian graphical model.”

**Sources:**

- J. Friedman, T. Hastie, and R. Tibshirani, Sparse Inverse Covariance Estimation with the Graphical Lasso, Biostatistics 9 (2008) 432–441
- O. Banerjee, L. El Ghaoui, and A. d'Aspremont, Model Selection Through Sparse Maximum Likelihood Estimation, J. Mach. Learn. Res. 9 (2008) 485–516

### Running-intersection clique trees turn graphical inference into message passing

**Remember:** Arranging triangulated cliques into a running-intersection tree makes two-pass exact marginalization local.

*True by definition.* Rank \#7071. MSC 62H22 (Probabilistic graphical models), 68T37. arXiv cs.AI, stat.ML. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A junction tree (clique tree) of a triangulated graphical model organizes its maximal cliques into a tree satisfying the running-intersection property: every variable appears in a connected subtree of cliques.

**Problem.** The Lauritzen–Spiegelhalter junction tree theorem proves that exact marginalization over every clique completes in two message-passing sweeps along the tree in time exponential only in treewidth (maximum clique size minus one), rather than total variables.

**How the definition helps.** Triangulating cycles eliminates global loops, and the running-intersection property guarantees that every separator S = C<sub>i</sub> ∩ C<sub>j</sub> d-separates the two halves of the tree, so summing out variables locally never needs to revisit them (our own). High treewidth remains the fundamental computational bottleneck (our own).

**Wikipedia:** [Junction tree algorithm](https://en.wikipedia.org/wiki/Junction_tree_algorithm). It says: “The junction tree algorithm (also known as 'Clique Tree') is a method used in machine learning to extract marginalization in general graphs. In essence, it entails performing belief propagation on a modified graph called a junction tree.”

**Sources:**

- S. L. Lauritzen and D. J. Spiegelhalter, Local Computations with Probabilities on Graphical Structures and Their Application to Expert Systems, J. Roy. Statist. Soc. B 50 (1988) 157–224

### Maximizing non-Gaussianity breaks rotational ambiguity to unmix ICA sources

**Remember:** Allowing at most one Gaussian source lets ICA recover the mixing matrix up to scale and permutation.

*Rules out counterexamples.* Rank \#7099. MSC 62H25 (Factor analysis and principal components; correspondence analysis). arXiv stat.ML, eess.SP. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Independent component analysis (ICA) models observed mixtures X = A S as a nonsingular linear transform of statistically independent latent sources S₁, …, S<sub>p</sub> where at most one source is Gaussian.

**Problem.** By the Darmois–Skitovich theorem (Comon's identifiability theorem), the mixing matrix A is identifiable up to permutation and rescaling of its columns, and maximizing non-Gaussianity (or minimizing mutual information) of wᵀX recovers the original sources.

**How the definition helps.** Second-order whitening removes all correlation but leaves an arbitrary orthogonal rotation because every rotated standard Gaussian stays independent (our own). Excluding multiple Gaussians ensures any nontrivial mixture is strictly more Gaussian than pure sources (by CLT/entropy), so extremal non-Gaussianity locks onto the true axes uniquely (our own).

**Wikipedia:** [Independent component analysis](https://en.wikipedia.org/wiki/Independent_component_analysis). It says: “In signal processing, independent component analysis (ICA) is a computational method for separating a multivariate signal into additive subcomponents. This is done by assuming that at most one subcomponent is Gaussian and that the subcomponents are statistically independent from each other.”

**Sources:**

- P. Comon, Independent Component Analysis, a New Concept?, Signal Process. 36 (1994) 287–314
- A. Hyvärinen, J. Karhunen, and E. Oja, Independent Component Analysis (2001)

### Continuous margins make copulas unique

**Remember:** Transforming continuous margins to uniform coordinates isolates dependence in a unique copula on \[0, 1\]ᵈ.

*Rules out counterexamples.* Rank \#8133. MSC 62H05 (Characterization and structure theory for multivariate probability distributions; copulas), 60E05. arXiv math.ST, math.PR. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A copula C is a joint distribution function on the unit cube whose coordinates are each uniform. It is a copula of the joint distribution function H with margins F₁, …, F<sub>d</sub> if H(x) = C(F₁(x₁), …, F<sub>d</sub>(x<sub>d</sub>)) for all x.

**Problem.** A joint distribution function with continuous margins has exactly one copula. This is the uniqueness part of Sklar’s theorem.

**How the definition helps.** The equation fixes C at every point whose coordinates are values of the margins (our own). Continuous margins reach every value strictly between zero and one, so H fixes C on the open cube, and continuity of C fixes the boundary (our own argument). Applying each Fᵢ to its own coordinate gives uniform coordinates and constructs the copula. For two constant coordinates, every bivariate copula gives the same joint law (our own counterexample).

**Wikipedia:** [Copula (statistics)](https://en.wikipedia.org/wiki/Copula_%28statistics%29). It says: “This implies that the copula is unique if the marginals Fᵢ are continuous.”

**Sources:** none listed.

### Quadratic-form density contours keep elliptical families closed under projections

**Remember:** Defining characteristic functions via exp(itᵀμ)ψ(tᵀΣt) keeps elliptical laws closed under linear projections.

*True by definition.* Rank \#8889. MSC 62H05 (Characterization and structure theory for multivariate probability distributions; copulas). arXiv math.ST, math.PR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A random vector X ∈ ℝ<sup>d</sup> has an elliptical distribution E<sub>d</sub>(μ, Σ, ψ) if its characteristic function takes the form φ<sub>X</sub>(t) = exp(i tᵀ μ) ψ(tᵀ Σ t) (so any density depends on x solely through the Mahalanobis form (x − μ)ᵀ Σ⁻¹ (x − μ)).

**Problem.** Elliptical families—including multivariate normal, multivariate t, and Cauchy laws—are closed under all affine maps, marginals, and conditional distributions, and preserve linear conditional expectations E\[X₁ \| X₂\].

**How the definition helps.** Because the characteristic function depends on t only through tᵀμ and tᵀΣt, substituting Aᵀt for AX + b keeps the exact same generator ψ with updated parameters (Aμ + b, AΣAᵀ) in one line (our own). Elliptical symmetry thus extends Gaussian multivariate geometry cleanly to heavy-tailed models (our own).

**Wikipedia:** [Elliptical distribution](https://en.wikipedia.org/wiki/Elliptical_distribution). It says: “In probability and statistics, an elliptical distribution is any member of a broad family of probability distributions that generalize the multivariate normal distribution. In the simplified two and three dimensional case, the joint distribution forms an ellipse and an ellipsoid, respectively, in iso-density plots.”

**Sources:**

- K.-T. Fang, S. Kotz, and K. W. Ng, Symmetric Multivariate and Related Distributions (1990)

### Minimum halfspace mass defines affine-equivariant multivariate Tukey depth

**Remember:** Scoring x by minimum closed-halfspace mass yields affine-equivariant Tukey depth contours and medians.

*True by definition.* Rank \#9795. MSC 62H05 (Characterization and structure theory for multivariate probability distributions; copulas), 62G35. arXiv math.ST, cs.CG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a distribution P on ℝ<sup>d</sup>, the Tukey (halfspace) depth of x ∈ ℝ<sup>d</sup> is D(x; P) = inf {P(H) : H is a closed halfspace with x ∈ H}.

**Problem.** Tukey depth is affine-invariant, vanishes at infinity, has nested convex upper level sets, attains at least 1/(d + 1) at the Tukey median (by Helly's theorem), and achieves a high breakdown point (at least 1/(d + 1), and up to 1/3 for symmetric laws).

**How the definition helps.** Invertible affine maps permute the family of all closed halfspaces, so taking the infimum over all halfspaces through x makes depth automatically affine-invariant without coordinates or moments (our own). Convexity of halfspace intersections forces every depth contour {x : D(x) ≥ α} to be convex, giving a canonical center-outward multivariate ordering (our own).

**Wikipedia:** [Tukey depth](https://en.wikipedia.org/wiki/Tukey_depth). It says: “Given a set of n points 𝒳n={X1,…,Xn} in d-dimensional space, Tukey's depth of a point x is the smallest fraction (or number) of points in any closed halfspace that contains x.”

**Sources:**

- J. W. Tukey, Mathematics and the Picturing of Data, Proc. ICM Vancouver (1975) 523–531
- D. L. Donoho and M. Gasko, Breakdown Properties of Location Estimates Based on Halfspace Depth and Projected Outlyingness, Ann. Statist. 20 (1992) 1803–1827

### Determinant ratios of scatter matrices define Wilks' lambda for multivariate tests

**Remember:** Taking Λ = det(E)/det(E + H) cancels Σ and factors into independent Betas, giving the exact MANOVA LRT.

*True by definition.* Rank \#9820. MSC 62H10 (Multivariate distribution of statistics), 62H15. arXiv math.ST, stat.ME. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For independent p × p Wishart matrices E \~ W<sub>p</sub>(Σ, n<sub>e</sub>) (within-group error) and H \~ W<sub>p</sub>(Σ, n<sub>h</sub>) (hypothesis effect), Wilks' lambda is the determinant ratio Λ = det(E) / det(E + H) = ∏ (1 + λ<sub>i</sub>)⁻¹, where λ<sub>i</sub> are eigenvalues of E⁻¹H.

**Problem.** Wilks' lambda is the exact n/2-root likelihood-ratio statistic for MANOVA and multivariate linear regression, is invariant under nonsingular linear transforms of responses, and distributes under H₀ as a product of independent Beta((n<sub>e</sub> + 1 − j)/2, n<sub>h</sub>/2) variables.

**How the definition helps.** Factoring det(A E Aᵀ)/det(A(E+H)Aᵀ) cancels (det A)² immediately, letting Σ = I<sub>p</sub> without loss of generality (our own). Bartlett's Cholesky decomposition of Wishart matrices then factors det(E)/det(E+H) into independent univariate Beta ratios in closed form (our own).

**Wikipedia:** [Wilks's lambda distribution](https://en.wikipedia.org/wiki/Wilks%27s_lambda_distribution). It says: “In statistics, Wilks' lambda distribution (named for Samuel S. Wilks), is a probability distribution used in multivariate hypothesis testing, especially with regard to the likelihood-ratio test and multivariate analysis of variance (MANOVA).”

**Sources:**

- S. S. Wilks, Certain Generalizations in the Analysis of Variance, Biometrika 24 (1932) 471–494
- K. V. Mardia, J. T. Kent, and J. M. Bibby, Multivariate Analysis (1979)

### The outer-product definition makes linear transforms of Wishart matrices Wishart

**Remember:** Defining Wishart matrices as sums of Gaussian outer products keeps linear transforms BWBᵀ Wishart.

*True by definition.* Rank \#12576. MSC 62H10 (Multivariate distribution of statistics), 62H05. arXiv math.ST. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Wishart law with scale V and n degrees of freedom is the law of ∑ GᵢGᵢᵀ, the sum of outer products of n independent centered normal vectors Gᵢ with covariance V. The scale V may be singular.

**Problem.** If W is Wishart with scale V, then CWCᵀ is Wishart with scale CVCᵀ for any compatible real matrix C. The number of degrees of freedom stays the same.

**How the definition helps.** Then CWCᵀ is the sum of the outer products of the vectors CGᵢ, which are independent centered normal vectors with covariance CVCᵀ (our own). A density definition cannot cover this, because CVCᵀ can be singular or n smaller than the output dimension (our own).

**Wikipedia:** [Wishart distribution](https://en.wikipedia.org/wiki/Wishart_distribution). It says: “Then the Wishart distribution is the probability distribution of the p × p random matrix S = GGᵀ = ∑ᵢ₌₁ⁿ gᵢgᵢᵀ known as the scatter matrix.”

**Sources:**

- [H. Uhlig, On singular Wishart and singular multivariate beta distributions, Annals of Statistics 22 (1994) 395–405](https://doi.org/10.1214/aos/1176325375)

### Weighted characteristic-function gaps make distance covariance detect independence

**Remember:** Integrating weighted characteristic-function gaps makes distance covariance vanish iff variables are independent.

*True by definition.* Rank \#13302. MSC 62H20 (Measures of association (correlation, canonical correlation, etc.)), 60E10. arXiv math.ST, math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Squared distance covariance integrates \|φ₍X,Y₎(t,s) − φₓ(t)φᵧ(s)\|², the gap between the joint characteristic function and the product of the marginal ones, over all nonzero frequencies t and s. The weight is the positive function 1/\[c(p)c(q)‖t‖ᵖ⁺¹‖s‖ᑫ⁺¹\], with c(k) = π⁽ᵏ⁺¹⁾ᐟ²/Γ((k+1)/2) for dimensions p and q (our own).

**Problem.** For random vectors X and Y with finite first moments, distance covariance is zero exactly when X and Y are independent (Theorem 3.2).

**How the definition helps.** With a positive weight, a zero integral forces the gap to vanish almost everywhere, and by continuity at every frequency (our own reasoning). Equal characteristic functions give equal laws, so the joint law is the product of the marginals. Ordinary covariance can miss dependence: for standard normal X and Y = X², the covariance E\[X³\] is zero (our own example).

**Paper or page:** [A Basic Treatment of the Distance Covariance](https://arxiv.org/abs/2206.10135v1). It says: “For all X and Y, 𝒱²(X,Y) = 0 if and only if X and Y are independent.”

**Sources:**

- [Dominic Edelmann, Tobias Terzer, Donald Richards, A Basic Treatment of the Distance Covariance, Sankhya, Series B, 83 (2021), S12-S25](https://arxiv.org/abs/2206.10135v1)
- [Gábor J. Székely, Maria L. Rizzo, and Nail K. Bakirov, Measuring and testing dependence by correlation of distances (2007)](https://doi.org/10.1214/009053607000000505)

### Sharp corners of the L₁ ball make the Lasso perform variable selection

**Remember:** Penalizing ‖β‖₁ replaces a smooth sphere with a pointed polytope, forcing exact zeros for sparse selection.

*True by definition.* Rank \#1938. MSC 62J07 (Ridge regression; shrinkage estimators (Lasso)). arXiv stat.ME, stat.ML. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For regularization parameter λ &gt; 0, the Lasso estimator minimizes the convex objective (1/2)‖y − Xβ‖₂² + λ‖β‖₁, equivalent to minimizing squared error inside an L₁ ball ‖β‖₁ ≤ t.

**Problem.** Unlike ridge regression, Lasso solutions lie on coordinate-axis faces of the L₁ polytope, setting small coefficients exactly to zero (reducing to soft-thresholding for orthonormal designs) while remaining globally convex.

**How the definition helps.** The subdifferential of \|β<sub>j</sub>\| jumps across \[−1, 1\] at β<sub>j</sub> = 0, so every coordinate whose correlation with the residual falls inside \[−λ, λ\] stays locked at exact zero (our own). Convexity avoids the NP-hard combinatorial search of subset selection (our own).

**Wikipedia:** [Lasso (statistics)](https://en.wikipedia.org/wiki/Lasso_%28statistics%29). It says: “In statistics and machine learning, lasso (least absolute shrinkage and selection operator; also Lasso, LASSO or L1 regularization) is a regression analysis method that performs both variable selection and regularization”

**Sources:**

- R. Tibshirani, Regression Shrinkage and Selection via the Lasso, J. Roy. Statist. Soc. B 58 (1996) 267–288

### Canonical links make GLM log-likelihoods concave with sufficient scores Xᵀy

**Remember:** Linking the exponential family's natural parameter to η = Xβ makes GLM log-likelihood concave with score Xᵀ(y − μ).

*True by definition.* Rank \#2396. MSC 62J12 (Generalized linear models (logistic models)), 62B05. arXiv math.ST, stat.ME. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A generalized linear model links the mean μ of an exponential-family response to a linear predictor η = Xβ via g(μ) = η; the canonical link sets η directly equal to the family's natural parameter θ.

**Problem.** Under the canonical link, Xᵀy is a sufficient statistic for β, the log-likelihood is concave in β, the score equations simplify to Xᵀ(y − μ(β)) = 0, and observed and expected Fisher information matrices coincide.

**How the definition helps.** Substituting θ = Xβ into ∑(y<sub>i</sub> θ<sub>i</sub> − A(θ<sub>i</sub>)) collapses the linear term to βᵀ(Xᵀy) and leaves −∑ A(x<sub>i</sub>ᵀβ), which is concave because A'' = Var ≥ 0 (our own). Differentiating once gives Xᵀ(y − μ) = 0, and differentiating twice depends on β only through A'' (our own).

**Wikipedia:** [Generalized linear model](https://en.wikipedia.org/wiki/Generalized_linear_model). It says: “When using a distribution function with a canonical parameter θ, the canonical link function is the function that expresses θ in terms of μ, i.e. θ = g(μ).”

**Sources:**

- J. A. Nelder and R. W. M. Wedderburn, Generalized Linear Models, J. Roy. Statist. Soc. A 135 (1972) 370–384
- P. McCullagh and J. A. Nelder, Generalized Linear Models, 2nd ed. (1989)

### Best linear unbiased prediction shrinks random effects toward the grand mean

**Remember:** Minimizing MSE over unbiased linear predictors in y = Xβ + Zu + ε yields Henderson's equations and shrinkage.

*True by definition.* Rank \#4453. MSC 62J05 (Linear regression; mixed models). arXiv stat.ME, math.ST. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In the linear mixed model y = Xβ + Zu + ε with fixed effects β, random effects u \~ (0, G), and errors ε \~ (0, R), the Best Linear Unbiased Predictor (BLUP) of kᵀβ + mᵀu minimizes expected squared prediction error E\[(ŵ − (kᵀβ + mᵀu))²\] among all linear predictors with zero bias.

**Problem.** Henderson's mixed-model theorem proves that BLUE β̂ and BLUP û solve a single joint linear system without inverting the full n × n covariance V = ZGZᵀ + R, automatically shrinking small-sample group estimates toward the grand mean (matching empirical Bayes under normality).

**How the definition helps.** Treating u as random with prior covariance G adds the ridge-like penalty G⁻¹ to the random-effect normal block, simultaneously guaranteeing invertibility and borrowing strength across groups in exact proportion to their signal-to-noise ratio (our own).

**Wikipedia:** [Best linear unbiased prediction](https://en.wikipedia.org/wiki/Best_linear_unbiased_prediction), [Mixed model](https://en.wikipedia.org/wiki/Mixed_model). It says: “In statistics, best linear unbiased prediction (BLUP) is used in linear mixed models for the estimation of random effects.”

**Sources:**

- C. R. Henderson, Best Linear Unbiased Estimation and Prediction under a Selection Model, Biometrics 31 (1975) 423–447
- G. K. Robinson, That BLUP Is a Good Thing: The Estimation of Random Effects, Statist. Sci. 6 (1991) 15–32

### Residual-weighted sandwich covariances keep OLS errors valid under heteroskedasticity

**Remember:** Plugging diag(e<sub>i</sub>²) into (XᵀX)⁻¹(XᵀΩX)(XᵀX)⁻¹ estimates Cov(β̂<sub>OLS</sub>) consistently without equal error variance.

*True by definition.* Rank \#5345. MSC 62J05 (Linear regression; mixed models), 62F12. arXiv econ.EM, stat.ME. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** For OLS regression y = Xβ + ε with independent errors of unknown varying variances σ<sub>i</sub>², the Eicker–Huber–White sandwich covariance estimator is V̂<sub>HC</sub> = (XᵀX)⁻¹ (∑ e<sub>i</sub>² x<sub>i</sub> x<sub>i</sub>ᵀ) (XᵀX)⁻¹, where e<sub>i</sub> = y<sub>i</sub> − x<sub>i</sub>ᵀβ̂.

**Problem.** White's theorem proves that V̂<sub>HC</sub> is consistent for the true asymptotic covariance of β̂<sub>OLS</sub> under arbitrary unknown heteroskedasticity—even though individual σ<sub>i</sub>² cannot be estimated consistently—keeping Wald tests and confidence intervals asymptotically valid.

**How the definition helps.** Although each single squared residual e<sub>i</sub>² is a noisy estimate of σ<sub>i</sub>², the meat matrix (1/n) ∑ e<sub>i</sub>² x<sub>i</sub> x<sub>i</sub>ᵀ averages over all n observations so individual noise cancels out by the law of large numbers, requiring only consistency of β̂ and finite fourth moments (our own).

**Wikipedia:** [Heteroskedasticity-consistent standard errors](https://en.wikipedia.org/wiki/Heteroskedasticity-consistent_standard_errors). It says: “These are also known as heteroskedasticity-robust standard errors (or simply robust standard errors), Eicker–Huber–White standard errors (also Huber–White standard errors or White standard errors), to recognize the contributions of Friedhelm Eicker, Peter J. Huber, and Halbert White.”

**Sources:**

- P. J. Huber, The Behavior of Maximum Likelihood Estimates under Nonstandard Conditions, Proc. 5th Berkeley Symp. (1967) 221–233
- H. White, A Heteroskedasticity-Consistent Covariance Matrix Estimator and a Direct Test for Heteroskedasticity, Econometrica 48 (1980) 817–838

### Additive sums of univariate smoothers beat the curse of dimensionality in GAMs

**Remember:** Modeling g(E\[Y\]) = β₀ + ∑ f<sub>j</sub>(x<sub>j</sub>) keeps 1D rate n<sup>-4/5</sup> in any dimension p and fits cleanly by backfitting.

*True by definition.* Rank \#5375. MSC 62J02 (General nonlinear regression), 62G08, 62J12. arXiv stat.ME, stat.ML. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A generalized additive model (GAM) links an exponential-family mean to predictors through a sum of unknown univariate smooth functions g(E\[Y \| X\]) = β₀ + f₁(X₁) + ⋯ + f<sub>p</sub>(X<sub>p</sub>), constrained by E\[f<sub>j</sub>(X<sub>j</sub>)\] = 0 for identifiability.

**Problem.** Stone's additive-model theorem proves that GAMs achieve the one-dimensional nonparametric convergence rate n<sup>-4/5</sup> independent of the number of predictors p (escaping the d-dimensional rate n<sup>-4/(4+d)</sup>), while penalized backfitting solves the global system iteratively via 1D smoothers.

**How the definition helps.** Restricting a p-dimensional regression surface to a sum of p univariate curves prevents exponential growth in local neighborhood volume while keeping every coordinate effect directly interpretable (our own). Cycling coordinatewise smoothing of partial residuals (backfitting) is block Gauss–Seidel on a positive-semidefinite penalized normal system (our own).

**Wikipedia:** [Generalized additive model](https://en.wikipedia.org/wiki/Generalized_additive_model). It says: “In statistics, a generalized additive model (GAM) is a generalized linear model in which the linear response variable depends linearly on unknown smooth functions of some predictor variables, and interest focuses on inference about these smooth functions.”

**Sources:**

- T. J. Hastie and R. J. Tibshirani, Generalized Additive Models (1990)
- C. J. Stone, Additive Regression and Other Nonparametric Models, Ann. Statist. 13 (1985) 689–705

### Combining L₁ and L₂ penalties restores strict convexity and groups predictors

**Remember:** Adding λ₁‖β‖₁ + λ₂‖β‖₂² keeps sparse Lasso corners while L₂ strict convexity selects correlated columns together.

*True by definition.* Rank \#7124. MSC 62J07 (Ridge regression; shrinkage estimators (Lasso)). arXiv stat.ME, stat.ML. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The elastic net estimates regression coefficients β by minimizing ½ ‖y − Xβ‖₂² + λ₁ ‖β‖₁ + (λ₂/2) ‖β‖₂², linearly combining the Lasso L₁ penalty and Ridge L₂ penalty.

**Problem.** Whenever λ₂ &gt; 0, the elastic net objective is strictly convex—guaranteeing a unique solution even when p &gt; n—lifts the Lasso's cap of selecting at most n variables, and enforces the grouping effect: identical or highly correlated predictors receive nearly equal coefficients.

**How the definition helps.** The L₁ kink still zeroes irrelevant coefficients, while the strictly convex L₂ quadratic makes splitting weight evenly across two identical columns strictly cheaper than loading all weight onto one (since 2(c/2)² &lt; c²), fixing the Lasso's arbitrary collinearity instability (our own).

**Wikipedia:** [Elastic net regularization](https://en.wikipedia.org/wiki/Elastic_net_regularization). It says: “In statistics and, in particular, in the fitting of linear or logistic regression models, the elastic net is a regularized regression method that linearly combines the L1 and L2 penalties of the lasso and ridge methods.”

**Sources:**

- H. Zou and T. Hastie, Regularization and Variable Selection via the Elastic Net, J. Roy. Statist. Soc. B 67 (2005) 301–320

### Specifying only mean and variance preserves consistent scores via quasi-likelihood

**Remember:** Solving DᵀV(μ)⁻¹(y − μ) = 0 uses only two moments, staying consistent under overdispersion or wrong correlation.

*True by definition.* Rank \#8911. MSC 62J12 (Generalized linear models (logistic models)), 62F10. arXiv stat.ME, math.ST. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Wedderburn's quasi-likelihood (and its longitudinal extension, Liang–Zeger generalized estimating equations, GEE) defines regression estimates by solving the quasi-score equations D(β)ᵀ V(μ)⁻¹ (y − μ(β)) = 0 using only a mean function μ(β) and working variance-covariance V(μ).

**Problem.** Whenever the mean model μ(β) is correctly specified, quasi-likelihood and GEE estimators remain consistent and asymptotically normal—with sandwich standard errors—even when the full distribution is unknown, overdispersed, or the working correlation matrix is misspecified.

**How the definition helps.** Because the estimating equation is linear in (y − μ), its expectation vanishes identically at the true β₀ regardless of higher moments or the choice of working covariance V(μ) (our own). Choosing V(μ) close to the true covariance improves efficiency (reaching the Gauss–Markov bound for score equations) without risking bias if wrong (our own).

**Wikipedia:** [Quasi-likelihood](https://en.wikipedia.org/wiki/Quasi-likelihood), [Generalized estimating equation](https://en.wikipedia.org/wiki/Generalized_estimating_equation). It says: “Regression beta coefficient estimates from the Liang-Zeger GEE are consistent, unbiased, and asymptotically normal even when the working correlation is misspecified, under mild regularity conditions.”

**Sources:**

- R. W. M. Wedderburn, Quasi-Likelihood Functions, Generalized Linear Models, and the Gauss–Newton Method, Biometrika 61 (1974) 439–447
- K.-Y. Liang and S. L. Zeger, Longitudinal Data Analysis Using Generalized Linear Models, Biometrika 73 (1986) 13–22

### Data overlap guarantees a unique finite logistic regression maximizer

**Remember:** Requiring no hyperplane to separate the two classes forces logistic log-likelihood to decay at infinity.

*Rules out counterexamples.* Rank \#8939. MSC 62J12 (Generalized linear models (logistic models)). arXiv stat.ME, stat.TH. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In binary logistic regression, give each observation the signed score ±xᵢ·β, with the plus sign for outcome one. The sample overlaps if no coefficient vector β makes every signed score nonnegative and at least one positive, so no direction separates the outcomes.

**Problem.** Assume the predictor matrix has linearly independent columns and the sample overlaps. Then exactly one finite coefficient vector maximizes the likelihood.

**How the definition helps.** Overlap and independent columns give every unit direction some negative signed score (our own). Compactness of the unit sphere makes this uniform, so the log likelihood tends to minus infinity as coefficients diverge, and strict concavity gives uniqueness (our own). With a separating direction, scaling it up improves the fit forever (our own).

**Wikipedia:** [Separation (statistics)](https://en.wikipedia.org/wiki/Separation_%28statistics%29). It says: “in case of a logistic regression with completely separated data the maximum appears at the parameter space's margin, leading to "infinite" estimates”

**Sources:**

- [A. Albert and J. A. Anderson, On the existence of maximum likelihood estimates in logistic regression models](https://doi.org/10.1093/biomet/71.1.1)

### Closed testing protects true hypotheses

**Remember:** Requiring every containing intersection hypothesis to reject controls family-wise error without extra penalty.

*Rules out counterexamples.* Rank \#12985. MSC 62J15 (Paired and multiple comparisons; multiple testing). arXiv stat.TH. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** Closed testing tests at level α, for each nonempty subset of a finite family of hypotheses, the claim that all its members are true. It rejects an original hypothesis only if every such claim containing it is rejected.

**Problem.** The chance of rejecting any true original hypothesis is at most α, even when some original hypotheses are false.

**How the definition helps.** Rejecting any true hypothesis requires rejecting the claim that all the true hypotheses hold, and that claim is true, so this happens with probability at most α. With two independent level-α tests of true hypotheses, separate testing errs at least once with probability 1 − (1 − α)² &gt; α for 0 &lt; α &lt; 1 (our own counterexample).

**Paper or page:** [Too Many, Too Improbable: testing joint hypotheses and closed testing shortcuts](https://arxiv.org/abs/2108.04731v3). It says: “by means of a closed testing procedure controls the FWER at level α in the strong sense.”

**Sources:**

- [Too Many, Too Improbable: testing joint hypotheses and closed testing shortcuts](https://arxiv.org/abs/2108.04731v3)
- [Marcus, Peritz, and Gabriel (1976), On closed testing procedures with special reference to ordered analysis of variance](https://doi.org/10.1093/biomet/63.3.655)

### Fuzzy membership weights blend local linear models into Takagi–Sugeno regression

**Remember:** Weighting local linear fits ∑ w̄<sub>k</sub>(x)(a<sub>k</sub>ᵀx + b<sub>k</sub>) by fuzzy rules yields universal smooth approximators.

*True by definition.* Rank \#12990. MSC 62J86 (Fuzziness, and linear inference and regression), 62J02. arXiv cs.LG, stat.ML. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Takagi–Sugeno (TS) fuzzy regression model (implemented adaptively in ANFIS) assigns each fuzzy rule k a normalized firing weight w̄<sub>k</sub>(x) ∈ \[0, 1\] (∑ w̄<sub>k</sub> = 1) and outputs the convex blend ŷ(x) = ∑ w̄<sub>k</sub>(x) (a<sub>k</sub>ᵀ x + b<sub>k</sub>) of local linear functions.

**Problem.** Takagi–Sugeno fuzzy inference systems are universal approximators of continuous functions on compact domains while remaining linear in the consequent parameters (a<sub>k</sub>, b<sub>k</sub>) for fixed memberships, enabling exact least-squares fitting of local slopes.

**How the definition helps.** Partitioning input space with overlapping fuzzy membership functions lets local linear regressions interpolate smoothly across regimes without hard piecewise jumps (our own). Fixing membership shapes turns global parameter estimation straight into weighted linear least squares, while gradient steps refine the fuzzy partitions (our own).

**Wikipedia:** [Adaptive neuro fuzzy inference system](https://en.wikipedia.org/wiki/Adaptive_neuro_fuzzy_inference_system). It says: “Its inference system corresponds to a set of fuzzy IF–THEN rules that have learning capability to approximate nonlinear functions. Hence, ANFIS is considered to be a universal estimator.”

**Sources:**

- T. Takagi and M. Sugeno, Fuzzy Identification of Systems and Its Applications to Modeling and Control, IEEE Trans. Syst. Man Cybern. 15 (1985) 116–132
- J.-S. R. Jang, ANFIS: Adaptive-Network-Based Fuzzy Inference System, IEEE Trans. Syst. Man Cybern. 23 (1993) 665–685

### Continuous design measures make optimal design convex

**Remember:** Replacing discrete run counts by a design measure makes information matrices convex and bounds support size.

*True by definition.* Rank \#7152. MSC 62K05 (Optimal statistical designs). arXiv stat.ME, math.ST. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An optimal experimental design minimizes a scalar criterion of the estimator covariance matrix over probability measures (approximate designs) on the experimental region rather than only integer run counts.

**Problem.** Because the set of information matrices of continuous design measures is convex and compact, directional derivatives certify global optimality and Carathéodory's theorem bounds the number of support points needed.

**How the definition helps.** Relaxing integer run counts to continuous design weights convexifies the feasible set of information matrices, turning combinatorial search into convex optimization (our own). Rounding continuous weights back to an exact finite sample size n carries the remaining discrete work (our own).

**Wikipedia:** [Optimal experimental design](https://en.wikipedia.org/wiki/Optimal_experimental_design). It says: “The optimality of a design depends on the statistical model and is assessed with respect to a statistical criterion, which is related to the variance-matrix of the estimator.”

**Sources:**

- F. Pukelsheim, Optimal Design of Experiments (1993)

### Strength-t orthogonal arrays balance every t-factor projection equally

**Remember:** Equal frequency of every ordered t-tuple in any t columns makes all effects up to order ⌊t/2⌋ orthogonal.

*True by definition.* Rank \#8153. MSC 62K15 (Factorial statistical designs), 05B15. arXiv stat.ME, math.CO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An orthogonal array of strength t is a table over a finite symbol set in which, for every choice of t columns, every ordered t-tuple of symbols appears the same number of times across the rows.

**Problem.** Any orthogonal array of strength 2 yields universally optimal orthogonal main-effect plans, and strength t ensures all factorial effects of order up to ⌊t/2⌋ are estimated independently without bias from effects up to order t − 1 − ⌊t/2⌋.

**How the definition helps.** Exact balance of every t-column projection forces cross-products of lower-order contrast vectors to vanish identically, making the model matrix block-diagonal (our own). Proving existence and Rao's lower bound on minimum run size N carries the combinatorial difficulty (our own).

**Wikipedia:** [Orthogonal array](https://en.wikipedia.org/wiki/Orthogonal_array). It says: “there is an integer t so that for every selection of t columns of the table, all ordered t-tuples of the symbols, formed by taking the entries in each row restricted to these columns, appear the same number of times. The number t is called the strength of the orthogonal array.”

**Sources:**

- A. S. Hedayat, N. J. A. Sloane, and J. Stufken, Orthogonal Arrays (1999)

### Mutually orthogonal Latin squares remove three or more nuisance factors

**Remember:** Superimposing Latin squares so every symbol pair appears once removes three or more nuisance factors without confounding.

*True by definition.* Rank \#12194. MSC 62K10 (Statistical block designs), 05B15. arXiv stat.ME, math.CO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Two Latin squares of order n are orthogonal (forming a Graeco–Latin square) if superimposing them produces all n² ordered pairs of symbols exactly once; a set of mutually orthogonal Latin squares has every pair orthogonal.

**Problem.** Superimposing k mutually orthogonal Latin squares allows k + 2 factors (rows, columns, and k symbol sets) to be estimated independently with zero mutual confounding in only n² runs.

**How the definition helps.** Distinctness of every superimposed symbol pair guarantees that each level of any factor meets every level of every other factor equally often, diagonalizing the ANOVA normal equations (our own). Determining which orders n admit k mutually orthogonal squares shifts the hard work to finite projective planes and the Bose–Shrikhande–Parker theorem (our own).

**Wikipedia:** [Mutually orthogonal Latin squares](https://en.wikipedia.org/wiki/Mutually_orthogonal_Latin_squares). It says: “In combinatorics, two Latin squares of the same size (order) are said to be orthogonal if when superimposed the ordered paired entries in the positions are all distinct.”

**Sources:**

- A. S. Hedayat, N. J. A. Sloane, and J. Stufken, Orthogonal Arrays (1999)

### Rerandomization enforces covariate balance while keeping randomization valid

**Remember:** Discarding allocations that fail a covariate-balance cutoff trims estimator variance while preserving randomization tests.

*Rules out counterexamples.* Rank \#12587. MSC 62K05 (Optimal statistical designs), 62D20. arXiv stat.ME. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** Restricted randomization (rerandomization) draws random treatment allocations repeatedly until a pre-specified covariate-balance criterion between treatment and control groups is satisfied.

**Problem.** Rerandomization eliminates unlucky severely imbalanced assignments, reducing the variance of the difference-in-means treatment estimator while retaining exact finite-sample randomization inference.

**How the definition helps.** Filtering out high-imbalance tails from the allocation distribution shrinks the covariate-explained component of estimation error by construction (our own). Accounting for the truncated reference distribution in non-Gaussian confidence intervals and avoiding post-hoc covariate selection carry the remaining work (our own).

**Wikipedia:** [Restricted randomization](https://en.wikipedia.org/wiki/Restricted_randomization). It says: “The goal of improving the balance between the treatment and control groups could be obtained using rerandomization, which is a form of restricted randomization in which allocations that fail a pre-specified covariate-balance criterion are discarded and the units are randomized again; this improves the precision of estimated treatment effects, but the analysis then has to account for the restriction.”

**Sources:**

- K. L. Morgan and D. B. Rubin, Annals of Statistics 40 (2012)

### D-optimality minimizes both confidence volume and peak prediction variance

**Remember:** Maximizing det M(ξ) minimizes confidence ellipsoid volume and max prediction variance by Kiefer–Wolfowitz.

*True by definition.* Rank \#13097. MSC 62K05 (Optimal statistical designs). arXiv math.ST, stat.ME. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a linear regression design measure ξ with p×p information matrix M(ξ) = ∫ f(x)f(x)ᵀ dξ(x), a D-optimal design maximizes det M(ξ) (equivalently log det M(ξ)).

**Problem.** By the Kiefer–Wolfowitz equivalence theorem, a design measure ξ\* is D-optimal if and only if it is G-optimal—minimizing the maximum standardized prediction variance sup<sub>x</sub> f(x)ᵀ M(ξ)⁻¹ f(x) across the design region.

**How the definition helps.** Concavity of log det M(ξ) makes optimality equivalent to nonpositive directional derivatives toward every point mass δ<sub>x</sub>, which algebraically reduces to f(x)ᵀM(ξ\*)⁻¹f(x) ≤ p (our own). Invariance under linear reparameterization of predictors follows because det(A M Aᵀ) = (det A)² det M (our own).

**Wikipedia:** [Optimal experimental design](https://en.wikipedia.org/wiki/Optimal_experimental_design). It says: “A popular criterion is D-optimality, which seeks to minimize \|(X'X)⁻¹\|, or equivalently maximize the determinant of the information matrix X'X of the design.”

**Sources:**

- J. Kiefer and J. Wolfowitz, The Equivalence of Two Extremum Problems, Canad. J. Math. 12 (1960) 363–366

### Optional stopping proves fair martingales cannot be beaten by peeking

**Remember:** Under uniform integrability, stopping a martingale at any non-anticipating time preserves its initial expectation.

*Rules out counterexamples.* Rank \#1492. MSC 62L10 (Sequential statistical analysis), 60G40. arXiv math.PR, math.ST. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Doob's optional stopping theorem asserts that for a martingale (M<sub>n</sub>) and a stopping time τ satisfying regularity (such as boundedness or uniform integrability), the stopped expectation satisfies E\[M\_τ\] = E\[M₀\].

**Problem.** It makes sequential hypothesis testing valid at arbitrary data-dependent stopping times: likelihood-ratio martingales and e-processes stay bounded in expectation at every stopping rule, blocking false-alarm inflation.

**How the definition helps.** Martingale fairness at every single step telescopes across adapted stopping indicators, leaving E\[M\_τ\] invariant once tail escape is excluded (our own). Ruling out unbounded doubling strategies (where M<sub>n</sub> hits 1 a.s. despite E\[M₀\] = 0) places the hard work in verifying uniform integrability or nonnegativity (our own).

**Wikipedia:** [Optional stopping theorem](https://en.wikipedia.org/wiki/Optional_stopping_theorem). It says: “the optional stopping theorem implies that, on average, nothing can be gained by stopping play based on the information obtainable so far (i.e., without looking into the future). Certain conditions are necessary for this result to hold true.”

**Sources:**

- J. L. Doob, Stochastic Processes (1953)

### Resetting negative log-likelihood sums makes CUSUM minimax-optimal

**Remember:** Flooring a running log-likelihood sum at zero turns quickest change detection into a minimax-optimal reflecting walk.

*True by definition.* Rank \#5401. MSC 62L10 (Sequential statistical analysis), 62P30, 93E10. arXiv math.ST, stat.ME. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Page's cumulative sum (CUSUM) statistic updates S<sub>n</sub> = max(0, S<sub>n−1</sub> + log(f₁(X<sub>n</sub>)/f₀(X<sub>n</sub>))) recursively and raises a change-point alarm the first time S<sub>n</sub> exceeds a threshold h.

**Problem.** Moustakides proved that among all stopping rules with a given average run length to false alarm, the CUSUM stopping time exactly minimizes Lorden's worst-case expected detection delay.

**How the definition helps.** Resetting S<sub>n</sub> to zero whenever evidence favors the pre-change law prevents arbitrarily negative pre-change drift from delaying detection once the distribution shifts (our own). Analyzing average run length and overshoot distributions shifts the work to renewal theory and Fredholm integral equations (our own).

**Wikipedia:** [CUSUM](https://en.wikipedia.org/wiki/CUSUM). It says: “In statistical quality control, the CUSUM (or cumulative sum control chart) is a sequential analysis technique developed by E. S. Page of the University of Cambridge. It is typically used for monitoring change detection.”

**Sources:**

- E. S. Page, Biometrika 41 (1954)
- G. V. Moustakides, Annals of Statistics 14 (1986)

### Two-boundary likelihood ratio stopping minimizes expected sample size

**Remember:** Stopping when the running likelihood ratio crosses A or B minimizes expected sample size among all valid tests.

*True by definition.* Rank \#6181. MSC 62L10 (Sequential statistical analysis), 62F03. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Wald's sequential probability ratio test (SPRT) observes i.i.d. data sequentially and stops at the first time the cumulative likelihood ratio Λ<sub>n</sub> = ∏ f₁(X<sub>i</sub>)/f₀(X<sub>i</sub>) falls outside (B, A), rejecting H₀ if Λ<sub>n</sub> ≥ A and accepting if Λ<sub>n</sub> ≤ B.

**Problem.** Among all sequential tests with Type I and II errors at most those of an SPRT, the SPRT minimizes expected sample size simultaneously under both H₀ and H₁ (Wald–Wolfowitz theorem), with error bounds α ≤ (1 − β)/A and β ≤ B(1 − α).

**How the definition helps.** Changing measure from P₀ to P₁ on the rejection event {Λ\_τ ≥ A} gives 1 − β = E₀\[Λ\_τ 1(reject)\] ≥ A·α in one line (our own). Dynamic programming with Bayes costs shows the optimal continuation region is a single interval in posterior odds, which is an SPRT (our own).

**Wikipedia:** [Sequential probability ratio test](https://en.wikipedia.org/wiki/Sequential_probability_ratio_test). It says: “The sequential probability ratio test (SPRT) is a specific sequential hypothesis test, developed by Abraham Wald and later proven to be optimal by Wald and Jacob Wolfowitz.”

**Sources:**

- A. Wald, Sequential Tests of Statistical Hypotheses, Ann. Math. Statist. 16 (1945) 117–186
- A. Wald and J. Wolfowitz, Optimum Character of the Sequential Probability Ratio Test, Ann. Math. Statist. 19 (1948) 326–339

### Posterior probability matching makes Thompson sampling self-exploring

**Remember:** Sampling parameters from the posterior and acting greedily explores uncertain arms automatically with optimal regret.

*True by definition.* Rank \#6199. MSC 62L05 (Sequential statistical design), 62F15. arXiv stat.ML, stat.ME. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Thompson sampling selects each action sequentially by drawing a parameter vector from the current Bayesian posterior distribution and choosing the action that maximizes expected reward under that sampled parameter.

**Problem.** By matching each arm's selection probability to its posterior probability of being optimal, Thompson sampling achieves both optimal finite-time Bayesian regret and asymptotic Lai–Robbins frequentist optimality.

**How the definition helps.** Randomizing over posterior uncertainty injects exploration strictly proportional to remaining epistemic doubt without hand-tuned confidence bonuses (our own). Proving frequentist concentration bounds and computing exact posteriors in non-conjugate structured bandits carry the hard work (our own).

**Wikipedia:** [Thompson sampling](https://en.wikipedia.org/wiki/Thompson_sampling). It says: “Thompson sampling, named after William Rae Thompson, is a heuristic for choosing actions that address the exploration–exploitation dilemma in the multi-armed bandit problem. It consists of choosing the action that maximizes the expected reward with respect to a randomly drawn belief.”

**Sources:**

- W. R. Thompson, Biometrika 25 (1933)

### Divergent yet square-summable step sizes let noisy iterates find unknown roots

**Remember:** Choosing step sizes with ∑a<sub>n</sub> = ∞ and ∑a<sub>n</sub>² &lt; ∞ makes Robbins–Monro noisy iterates converge to the true root.

*Rules out counterexamples.* Rank \#8174. MSC 62L20 (Stochastic approximation). arXiv math.ST, math.PR. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** To solve M(θ) = α using only noisy evaluations Y<sub>n</sub> with E\[Y<sub>n</sub> \| θ<sub>n</sub>\] = M(θ<sub>n</sub>), the Robbins–Monro iteration updates θ<sub>n+1</sub> = θ<sub>n</sub> − a<sub>n</sub>(Y<sub>n</sub> − α) using positive step sizes satisfying ∑ a<sub>n</sub> = ∞ and ∑ a<sub>n</sub>² &lt; ∞.

**Problem.** Under monotonicity around the unique root θ\* and bounded noise variance, θ<sub>n</sub> converges to θ\* almost surely and in L² without ever observing M(θ) directly.

**How the definition helps.** Requiring ∑ a<sub>n</sub> = ∞ lets iterates travel arbitrarily far from any starting guess θ₀, while ∑ a<sub>n</sub>² &lt; ∞ ensures the cumulative noise martingale ∑ a<sub>n</sub> ε<sub>n</sub> has finite variance and converges (our own). Violating either sum either freezes short of θ\* or keeps oscillating forever (our own).

**Wikipedia:** [Stochastic approximation](https://en.wikipedia.org/wiki/Stochastic_approximation). It says: “The Robbins–Monro algorithm, introduced in 1951 by Herbert Robbins and Sutton Monro, presented a methodology for solving a root finding problem, where the function is represented as an expected value.”

**Sources:**

- H. Robbins and S. Monro, A Stochastic Approximation Method, Ann. Math. Statist. 22 (1951) 400–407

### Markov state propagation makes sequential Bayesian estimation recursive

**Remember:** Factoring state evolution and observations via Markov independence updates posterior estimates recursively online.

*True by definition.* Rank \#8192. MSC 62L12 (Sequential estimation), 62M20. arXiv stat.ME, math.ST. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Sequential Bayesian estimation models an evolving parameter or state as a Markov chain observed through conditionally independent measurements, propagating the posterior density forward by predict-and-update recursions.

**Problem.** Every new observation updates the current posterior solely through its likelihood without storing or reprocessing raw historical measurements, unifying Kalman filters, particle filters, and online Bayes estimators.

**How the definition helps.** Markov conditional independence makes the current posterior a sufficient summary of the entire past history for all future inference (our own). Computing high-dimensional normalizing integrals when models are non-Gaussian shifts the work to sequential Monte Carlo and variational approximations (our own).

**Wikipedia:** [Sequential estimation](https://en.wikipedia.org/wiki/Sequential_estimation). It says: “It includes a Markov process for the state propagation and measurement process for each state, which yields some typical statistical independence relations.”

**Sources:**

- M. Ghosh, N. Mukhopadhyay, and P. K. Sen, Sequential Estimation (1997)

### A single static threshold secures half the omniscient prophet's reward

**Remember:** Stopping at the first draw exceeding half the prophet's expected maximum guarantees at least half the offline optimum.

*True by definition.* Rank \#8961. MSC 62L15 (Optimal stopping in statistics), 60G40. arXiv math.PR, cs.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A prophet inequality compares the expected payoff of an online stopping rule observing independent random draws X₁, …, X<sub>n</sub> sequentially from known distributions against E\[max<sub>i</sub> X<sub>i</sub>\], the payoff of a prophet who sees all realizations in advance.

**Problem.** Krengel–Sucheston–Garling and Samuel-Cahn proved that even a single fixed threshold T = (1/2)E\[max<sub>i</sub> X<sub>i</sub>\] (or the median of max<sub>i</sub> X<sub>i</sub>) guarantees an online stopper at least (1/2)E\[max<sub>i</sub> X<sub>i</sub>\], and the constant 1/2 is sharp.

**How the definition helps.** Decomposing E\[X\_τ\] into the threshold T when stopping occurs plus excess above T bounds the gap directly by (max<sub>i</sub> X<sub>i</sub> − T)\_+ via union bound and independence (our own). Sharpening constants for i.i.d. draws (0.745) or combinatorial matroid constraints carries the deeper research work (our own).

**Wikipedia:** [Prophet inequality](https://en.wikipedia.org/wiki/Prophet_inequality). It says: “a prophet inequality is a bound on the expected value of a decision-making process that handles a sequence of random inputs from known probability distributions, relative to the expected value that could be achieved by a "prophet" who knows all the inputs (and not just their distributions) ahead of time.”

**Sources:**

- U. Krengel and L. Sucheston, Bull. Amer. Math. Soc. 83 (1977)
- E. Samuel-Cahn, Annals of Probability 12 (1984)

### Data-driven stopping achieves fixed-precision estimation without known σ²

**Remember:** Sampling until a running variance criterion triggers delivers fixed-width confidence intervals impossible at fixed n.

*Makes the theorem clean to state or prove.* Rank \#9850. MSC 62L12 (Sequential estimation). arXiv math.ST, stat.ME. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A sequential estimation procedure uses a pre-defined stopping rule N that monitors running sample statistics (such as sample variance s<sub>n</sub>²) and halts sampling once target precision is reached.

**Problem.** Whereas Dantzig proved no fixed-sample-size procedure can give a bounded-length confidence interval for a normal mean with unknown variance, Stein's two-stage and Chow–Robbins sequential rules achieve exact or asymptotically exact fixed-width coverage.

**How the definition helps.** Letting sample size adapt to the observed variance estimate matches n inversely to true precision automatically (our own). Proving asymptotic efficiency E\[N\]/n\* → 1 and controlling coverage overshoot as half-width shrinks to zero carry the renewal-theoretic proof work (our own).

**Wikipedia:** [Sequential analysis](https://en.wikipedia.org/wiki/Sequential_analysis). It says: “In statistics, sequential analysis or sequential hypothesis testing is statistical analysis where the sample size is not fixed in advance. Instead data is evaluated as it is collected, and further sampling is stopped in accordance with a pre-defined stopping rule as soon as significant results are observed.”

**Sources:**

- C. Stein, Annals of Mathematical Statistics 16 (1945)
- Y. S. Chow and H. Robbins, Annals of Mathematical Statistics 36 (1965)

### Confidence sequences bound false alarms

**Remember:** Demanding P\_θ(θ ∈ C<sub>t</sub> for all t) ≥ 1 − α lets analysts peek and stop adaptively without error inflation.

*True by definition.* Rank \#12859. MSC 62L10 (Sequential statistical analysis). arXiv stat.ME, stat.TH. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A confidence sequence at level 1−α is a sequence of random sets Cₜ that, with probability at least 1−α, all contain the true parameter at once. In symbols, Pθ(θ ∈ Cₜ for every t) ≥ 1−α for every θ.

**Problem.** Signal a change the first time the sets seen so far have empty intersection. If the parameter never changes, the chance of ever signaling is at most α.

**How the definition helps.** If every set contains the unchanged parameter, so does their intersection, which is then nonempty (our own). So a signal requires some set to miss the parameter, which has probability at most α (our own).

**Paper or page:** [Sequential change detection via backward confidence sequences](https://arxiv.org/abs/2302.02544v1). It says: “controls the probability of false alarm (PFA) at level α.”

**Sources:**

- [Sequential change detection via backward confidence sequences (arXiv 2302.02544v1)](https://arxiv.org/abs/2302.02544v1)

### Wold decomposition splits stationary series into predictable plus white-noise MA

**Remember:** Splitting any stationary process into deterministic plus causal white-noise MA(∞) gives exact linear prediction.

*True by definition.* Rank \#2419. MSC 62M20 (Inference from stochastic processes and prediction), 60G10. arXiv math.PR, math.ST. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Wold's representation theorem decomposes any covariance-stationary process uniquely as Y<sub>t</sub> = ∑<sub>j=0</sub><sup>∞</sup> b<sub>j</sub> ε<sub>t−j</sub> + η<sub>t</sub>, an orthogonal sum of a causal square-summable moving average of one-step innovations ε<sub>t</sub> and a linearly deterministic process η<sub>t</sub>.

**Problem.** Optimal h-step linear prediction collapses immediately to truncating the causal series at j ≥ h, with exact prediction error variance σ² ∑<sub>j=0</sub><sup>h−1</sup> b<sub>j</sub>².

**How the definition helps.** Defining innovations ε<sub>t</sub> as Hilbert-space projections orthogonal to the closed past span builds an orthonormal basis of uncorrelated shocks automatically (our own). Linking the purely nondeterministic condition η<sub>t</sub> = 0 to Szegő's integrability criterion ∫ log f(ω) dω &gt; −∞ carries the deeper spectral work (our own).

**Wikipedia:** [Wold's theorem](https://en.wikipedia.org/wiki/Wold%27s_theorem). It says: “every covariance-stationary time series Yt can be written as the sum of two time series, one deterministic and one stochastic.”

**Sources:**

- H. Wold, A Study in the Analysis of Stationary Time Series (1938)

### Stationary linear combinations of I(1) series yield cointegration equilibria

**Remember:** A stationary linear combination of integrated series eliminates spurious regression and equates to error correction.

*True by definition.* Rank \#3086. MSC 62M10 (Time series, auto-correlation, regression, etc. in statistics (GARCH)), 62P20, 91B84. arXiv econ.EM, math.ST. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Several time series that are each integrated of order d (requiring d differences to become stationary) are cointegrated if a nontrivial linear combination of them is integrated of a strictly lower order (such as stationary I(0)).

**Problem.** The Granger representation theorem proves that I(1) series are cointegrated if and only if they admit an error-correction representation, and OLS estimates the cointegrating vector at super-consistent rate n⁻¹.

**How the definition helps.** Canceling common stochastic trends along the cointegrating subspace projects nonstationary drift onto a stationary equilibrium residual (our own). Testing cointegrating rank in multivariate systems shifts the work to Johansen's reduced-rank canonical-correlation likelihood (our own).

**Wikipedia:** [Cointegration](https://en.wikipedia.org/wiki/Cointegration). It says: “if several time series are individually integrated of order d (meaning they require d differences to become stationary) but a linear combination of them is integrated of a lower order, then those time series are said to be cointegrated.”

**Sources:**

- R. F. Engle and C. W. J. Granger, Econometrica 55 (1987)

### Recursive conditional variance models volatility clustering in ARCH/GARCH

**Remember:** Letting conditional variance evolve linearly in past squared shocks captures volatility clustering with uncorrelated errors.

*True by definition.* Rank \#3723. MSC 62M10 (Time series, auto-correlation, regression, etc. in statistics (GARCH)), 62P05. arXiv econ.EM, q-fin.ST. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An ARCH/GARCH model specifies innovations ε<sub>t</sub> = σ<sub>t</sub> z<sub>t</sub> with i.i.d. standardized shocks z<sub>t</sub> and conditional variance σ<sub>t</sub>² evolving linearly in past squared innovations ε<sub>t−i</sub>² and past conditional variances σ<sub>t−j</sub>².

**Problem.** The series remains an uncorrelated martingale difference with constant unconditional variance (when α + β &lt; 1) while producing heavy unconditional tails and persistent volatility bursts, with exact quasi-MLE via recursion.

**How the definition helps.** Making σ<sub>t</sub>² predictable (deterministic given F<sub>t−1</sub>) keeps conditional log-likelihoods closed-form Gaussian sums without integrating out latent volatility states (our own). Verifying strict stationarity and fourth-moment conditions for asymptotic normality of QMLE carries the probabilistic work (our own).

**Wikipedia:** [Autoregressive conditional heteroskedasticity](https://en.wikipedia.org/wiki/Autoregressive_conditional_heteroskedasticity). It says: “ARCH models are commonly employed in modeling financial time series that exhibit time-varying volatility and volatility clustering, i.e. periods of swings interspersed with periods of relative calm (this is, when the time series exhibits heteroskedasticity).”

**Sources:**

- R. F. Engle, Econometrica 50 (1982)
- T. Bollerslev, Journal of Econometrics 31 (1986)

### Frequency-domain spectral ratios solve Wiener minimum-MSE linear filtering

**Remember:** Transforming Wiener–Hopf orthogonality into frequency space yields the optimal stationary filter as a spectral ratio.

*True by definition.* Rank \#4479. MSC 62M20 (Inference from stochastic processes and prediction), 62M15. arXiv math.ST, stat.ME. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Wiener filter is the linear time-invariant filter applied to a noisy stationary observation that minimizes mean squared error relative to an unobserved target stationary process with known signal and noise spectra.

**Problem.** For two-sided filtering, the optimal transfer function is simply S<sub>xy</sub>(ω)/S<sub>yy</sub>(ω), and for causal real-time filtering, Wiener–Hopf spectral factorization yields the exact closed-form optimal filter.

**How the definition helps.** Stationarity turns the MSE orthogonality equations into a convolution that Fourier transformation diagonalizes into scalar division at every frequency (our own). Enforcing causality when only past data are observed shifts the hard work to analytic Wiener–Hopf factorization (our own).

**Wikipedia:** [Wiener filter](https://en.wikipedia.org/wiki/Wiener_filter). It says: “the Wiener filter (named after Norbert Wiener) is a filter used to produce an estimate of a desired or target random process by linear time-invariant (LTI) filtering of an observed noisy process, assuming known stationary signal and noise spectra, and additive noise. The Wiener filter minimizes the mean square error between the estimated random process and the desired process.”

**Sources:**

- N. Wiener, Extrapolation, Interpolation, and Smoothing of Stationary Time Series (1949)

### Multiplying local conditionals bypasses intractable normalizing constants

**Remember:** Besag's pseudolikelihood multiplies full local conditionals, bypassing intractable Gibbs partition functions consistently.

*True by definition.* Rank \#4507. MSC 62M40 (Random fields; image analysis), 62F10. arXiv stat.ME, math.ST. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Besag's pseudolikelihood approximates the joint likelihood of a spatial Markov random field by the product ∏<sub>i</sub> p\_θ(x<sub>i</sub> \| x<sub>−i</sub>) of each site's full conditional probability given its neighbors.

**Problem.** Maximizing the pseudolikelihood avoids computing the exponentially intractable global normalizing constant Z(θ) of Gibbs/Ising fields yet remains strongly consistent and asymptotically normal as lattice size grows.

**How the definition helps.** Because each full conditional normalizes over only a single site's state space, Z(θ) cancels out identically while preserving the exact conditional score equations at the true parameter (our own). Computing sandwich asymptotic variances (since local conditionals are correlated) and coping with efficiency loss near phase transitions carry the hard work (our own).

**Wikipedia:** [Pseudolikelihood](https://en.wikipedia.org/wiki/Pseudolikelihood). It says: “The practical use of this is that it can provide an approximation to the likelihood function of a set of observed data which may either provide a computationally simpler problem for estimation, or may provide a way of obtaining explicit estimates of model parameters. The pseudolikelihood approach was introduced by Julian Besag in the context of analysing data having spatial dependence.”

**Sources:**

- J. Besag, The Statistician 24 (1975)

### Forward–backward expectations make Baum–Welch ascend HMM likelihoods

**Remember:** Combining forward–backward state posteriors with closed-form M-steps guarantees monotone HMM likelihood ascent.

*True by definition.* Rank \#5428. MSC 62M05 (Markov processes: estimation; hidden Markov models), 62F10. arXiv stat.ME, stat.ML. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Baum–Welch algorithm is the expectation–maximization (EM) procedure for hidden Markov models, computing posterior state and transition occupancy counts via the forward–backward recursion and re-estimating parameters by normalization.

**Problem.** Each Baum–Welch iteration runs in linear time O(T·K²) in sequence length T and is guaranteed never to decrease the observed-data log-likelihood.

**How the definition helps.** Latent Markov factorization makes complete-data sufficient statistics purely pairwise transition and emission counts, so both the E-step recursion and M-step ratios are closed form (our own). Preventing floating-point underflow via log-scaling and escaping local maxima carry the practical work (our own).

**Wikipedia:** [Baum–Welch algorithm](https://en.wikipedia.org/wiki/Baum%E2%80%93Welch_algorithm). It says: “the Baum–Welch algorithm is a special case of the expectation–maximization algorithm used to find the unknown parameters of a hidden Markov model (HMM). It makes use of the forward-backward algorithm to compute the statistics for the expectation step.”

**Sources:**

- L. E. Baum, T. Petrie, G. Soules, and N. Weiss, Annals of Mathematical Statistics 41 (1970)

### Importance-weighted particles extend recursive filtering to nonlinear states

**Remember:** Propagating weighted state particles with resampling generalizes Kalman filtering to nonlinear non-Gaussian systems.

*True by definition.* Rank \#5454. MSC 62M20 (Inference from stochastic processes and prediction), 65C05. arXiv stat.CO, stat.ME. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A particle filter (sequential Monte Carlo method) approximates the sequence of filtering posteriors of a general nonlinear, non-Gaussian state-space model by a cloud of weighted random particles updated via proposal propagation, likelihood weighting, and resampling.

**Problem.** As the particle count N → ∞, empirical particle expectations converge to exact nonlinear filtering integrals with O(N⁻¹/²) error uniformly in time under mixing conditions.

**How the definition helps.** Representing arbitrary posterior densities as weighted empirical point masses bypasses closed-form conjugacy, while resampling kills negligible weights before degeneracy explodes (our own). Preventing path degeneracy in high dimensions and proving time-uniform convergence carry the Feynman–Kac semigroup analysis (our own).

**Wikipedia:** [Particle filter](https://en.wikipedia.org/wiki/Particle_filter). It says: “Particle filtering uses a set of particles (also called samples) to represent the posterior distribution of a stochastic process given the noisy and/or partial observations. The state-space model can be nonlinear and the initial state and noise distributions can take any form required.”

**Sources:**

- N. J. Gordon, D. J. Salmond, and A. F. M. Smith, IEE Proc. F 140 (1993)
- P. Del Moral, Feynman–Kac Formulae (2004)

### Fourier transforming autocovariance diagonalizes stationary time-series filters

**Remember:** Defining spectral density as the Fourier transform of autocovariance turns linear filters into pointwise products.

*True by definition.* Rank \#6226. MSC 62M15 (Inference from stochastic processes and spectral analysis), 62M10, 70L05. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a weakly stationary series with summable autocovariance γ(h), the spectral density is f(ω) = (1/(2π)) ∑<sub>h</sub> γ(h) exp(−iωh), recovering γ(h) = ∫<sub>−π</sub><sup>π</sup> exp(iωh) f(ω) dω.

**Problem.** By the Wiener–Khinchin–Herglotz theorem, f(ω) ≥ 0 is nonnegative, passing X<sub>t</sub> through a linear filter ∑ c<sub>k</sub> X<sub>t−k</sub> multiplies its spectral density pointwise by \|∑ c<sub>k</sub> exp(−iωk)\|², and periodogram frequencies are asymptotically uncorrelated.

**How the definition helps.** Time-shift convolution of covariances becomes pointwise multiplication in the Fourier basis (our own). Nonnegativity of f(ω) is equivalent to positive semidefiniteness of the Toeplitz autocovariance sequence γ(h) (our own).

**Wikipedia:** [Wiener–Khinchin theorem](https://en.wikipedia.org/wiki/Wiener%E2%80%93Khinchin_theorem), [Spectral density](https://en.wikipedia.org/wiki/Spectral_density). It says: “the Wiener–Khinchin theorem ... states that the power spectral density of a wide-sense-stationary random process is equal to the Fourier transform of that process's autocorrelation function.”

**Sources:**

- M. B. Priestley, Spectral Analysis and Time Series (1981)
- P. J. Brockwell and R. A. Davis, Time Series: Theory and Methods, 2nd ed. (1991)

### Latent Markov independence factors HMM likelihoods into linear-time matrix products

**Remember:** Conditioning observations on a latent Markov chain turns exponential path sums into linear-time recursions.

*True by definition.* Rank \#6250. MSC 62M05 (Markov processes: estimation; hidden Markov models). arXiv stat.ME, stat.ML. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A hidden Markov model pairs an unobserved Markov chain (X<sub>t</sub>) on K states with observations (Y<sub>t</sub>) that are conditionally independent given (X<sub>t</sub>), each Y<sub>t</sub> depending solely on the current state X<sub>t</sub>.

**Problem.** Although summing the joint likelihood over K<sup>T</sup> hidden state paths looks exponential in length T, the forward–backward algorithm computes the exact likelihood and all state posteriors in O(TK²) time.

**How the definition helps.** Because the joint density factors as ∏ P(X<sub>t</sub> \| X<sub>t−1</sub>) P(Y<sub>t</sub> \| X<sub>t</sub>), distributing the sum over X₁, …, X<sub>T</sub> sequentially reduces it to T multiplications by K×K transition-emission matrices (our own). The same factorization powers Viterbi decoding and Baum–Welch EM updates (our own).

**Wikipedia:** [Hidden Markov model](https://en.wikipedia.org/wiki/Hidden_Markov_model). It says: “an HMM has an additional requirement that the outcome of Y at time t = t₀ must be "influenced" exclusively by the outcome of X at t = t₀ and that the outcomes of X and Y at t &lt; t₀ must be conditionally independent of Y at t = t₀ given X at time t = t₀.”

**Sources:**

- L. E. Baum and T. Petrie, Statistical Inference for Probabilistic Functions of Finite State Markov Chains, Ann. Math. Statist. 37 (1966) 1554–1563

### Gaussian random fields lift multivariate normality to spatial domains

**Remember:** Requiring every finite spatial slice to be Gaussian makes conditioning, marginalization, and interpolation closed form.

*True by definition.* Rank \#6284. MSC 62M40 (Random fields; image analysis), 60G15. arXiv math.PR, stat.ME. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Gaussian random field (GRF) over a multidimensional spatial domain is a random function f(x) whose values at every finite collection of locations have a joint multivariate normal distribution determined solely by mean and covariance functions.

**Problem.** Any spatial conditioning, linear functional, or predictive distribution remains Gaussian with closed-form conditional mean and variance, while Markov fields encode local graph structure directly as zeros in the precision matrix.

**How the definition helps.** Closure of multivariate Gaussians under marginalization and conditioning transfers finite-dimensional linear algebra intact to spatial fields (our own). Overcoming O(n³) dense covariance factorizations shifts modern spatial inference to sparse precision GMRFs and spectral approximations (our own).

**Wikipedia:** [Gaussian random field](https://en.wikipedia.org/wiki/Gaussian_random_field). It says: “In statistics, a Gaussian random field (GRF) is a random field involving Gaussian probability density functions of the variables. A one-dimensional GRF is also called a Gaussian process.”

**Sources:**

- R. J. Adler and J. E. Taylor, Random Fields and Geometry (2007)

### Testing an AR(1) unit root shifts null asymptotics to Brownian functionals

**Remember:** Reparametrizing AR(1) in first differences tests the unit-root boundary ρ = 1 via a pivotal Brownian functional.

*Makes the theorem clean to state or prove.* Rank \#7183. MSC 62M02 (Markov processes: hypothesis testing), 62M10. arXiv econ.EM, math.ST. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Dickey–Fuller test rewrites the Markovian AR(1) model Y<sub>t</sub> = ρY<sub>t−1</sub> + ε<sub>t</sub> as ΔY<sub>t</sub> = (ρ − 1)Y<sub>t−1</sub> + ε<sub>t</sub> and tests the unit-root null hypothesis ρ = 1 against stationarity \|ρ\| &lt; 1.

**Problem.** Under the unit-root null, the ordinary least-squares estimator converges at super-consistent rate n⁻¹ rather than n⁻¹/², and the t-statistic converges to a non-Gaussian functional of Brownian motion free of nuisance parameters.

**How the definition helps.** Differencing isolates δ = ρ − 1 directly so the unit-root boundary becomes a zero-slope test whose functional CLT limit is free of σ² (our own). Tabulating the skewed Dickey–Fuller null quantiles and adjusting for deterministic drifts or trends carry the inferential work (our own).

**Wikipedia:** [Dickey–Fuller test](https://en.wikipedia.org/wiki/Dickey%E2%80%93Fuller_test). It says: “In statistics, the Dickey–Fuller test tests the null hypothesis that a unit root is present in an autoregressive (AR) time series model.”

**Sources:**

- D. A. Dickey and W. A. Fuller, J. Amer. Stat. Assoc. 74 (1979)

### Whittle likelihood diagonalizes Toeplitz Gaussian likelihoods in frequency space

**Remember:** Approximating Toeplitz log-likelihoods via periodogram ratios replaces O(n³) inversions with O(n log n) sums.

*True by definition.* Rank \#7203. MSC 62M15 (Inference from stochastic processes and spectral analysis), 62M10. arXiv math.ST, stat.ME. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Whittle log-likelihood replaces the exact Gaussian time-domain quadratic form xᵀΣ(θ)⁻¹x + log det Σ(θ) by the frequency-domain sum ∑<sub>k</sub> \[log f\_θ(ω<sub>k</sub>) + I<sub>n</sub>(ω<sub>k</sub>)/f\_θ(ω<sub>k</sub>)\] over Fourier frequencies.

**Problem.** By Szegő's limit theorem for Toeplitz matrices, the Whittle maximizer is consistent and achieves the same Cramér–Rao asymptotic efficiency as exact Gaussian MLE at O(n log n) FFT cost, even for long-memory models.

**How the definition helps.** Asymptotic diagonalization of Toeplitz covariances in the Fourier basis turns matrix determinants and inverses into scalar logarithms and divisions at each frequency (our own). Correcting finite-sample boundary leakage via data tapers or de-biased Whittle corrections carries the modern refinement work (our own).

**Wikipedia:** [Whittle likelihood](https://en.wikipedia.org/wiki/Whittle_likelihood). It says: “In statistics, Whittle likelihood is an approximation to the likelihood function of a stationary Gaussian time series. It is named after the mathematician and statistician Peter Whittle, who introduced it in his PhD thesis in 1951.”

**Sources:**

- P. Whittle, Arkiv för Matematik 2 (1953)

### Linear excitation kernels turn Hawkes processes into branching trees

**Remember:** Summing past excitation kernels maps self-exciting Hawkes arrivals to a branching process stable iff ∫φ &lt; 1.

*True by definition.* Rank \#8215. MSC 62M09 (Non-Markovian processes: estimation), 60G55. arXiv math.PR, stat.ME. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A linear Hawkes process is a self-exciting point process whose conditional intensity at time t equals a baseline rate μ(t) plus the sum ∑<sub>t<sub>k</sub> &lt; t</sub> φ(t − t<sub>k</sub>) of nonnegative excitation kernels triggered by all past arrivals.

**Problem.** Viewing each past event's kernel as generating independent 'daughter' Poisson arrivals embeds the non-Markovian Hawkes process as a Galton–Watson branching cluster process, proving stationarity iff the branching ratio ∫₀<sup>∞</sup> φ(u) du &lt; 1.

**How the definition helps.** Linear superposition of past kernels decouples immigrant bursts into independent branching trees, yielding closed-form mean intensity, exact log-likelihoods, and EM cluster estimation (our own). Extending stability and likelihood inference to nonlinear or inhibitory kernels carries the harder research work (our own).

**Wikipedia:** [Hawkes process](https://en.wikipedia.org/wiki/Hawkes_process). It says: “The integral ∫0∞ϕ(t)dt is the average number of daughters of each arrival and is called the branching ratio. Thus viewing some arrivals as descendants of earlier arrivals, we have a Galton–Watson branching process.”

**Sources:**

- A. G. Hawkes, Biometrika 58 (1971)

### The Matérn smoothness parameter ν controls exact field differentiability

**Remember:** A single Matérn parameter ν tunes spatial covariance so a Gaussian field is exactly m-times differentiable iff ν &gt; m.

*True by definition.* Rank \#8244. MSC 62M30 (Inference from spatial processes), 60G15, 86A32. arXiv stat.ME, math.ST. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Matérn covariance function specifies stationary isotropic spatial covariance between points at distance d using modified Bessel functions with scale ρ and smoothness parameter ν &gt; 0, interpolating between exponential (ν = 1/2) and Gaussian (ν → ∞) kernels.

**Problem.** A Gaussian random field with Matérn covariance is exactly m-times mean-square differentiable if and only if ν &gt; m, and its spectral density decays algebraically as (κ² + ‖ω‖²)<sup>−ν − d/2</sup>, matching fractional SPDE precision operators.

**How the definition helps.** Controlling high-frequency spectral decay explicitly via ν avoids the unrealistically analytic sample paths forced by squared-exponential kernels while preserving isotropy and closed-form SPDE Markov representations (our own). Estimating range and smoothness separately under infill asymptotics—where only the microergodic ratio is consistently estimable—carries the statistical subtlety (our own).

**Wikipedia:** [Matérn covariance function](https://en.wikipedia.org/wiki/Mat%C3%A9rn_covariance_function). It says: “It specifies the covariance between two measurements as a function of the distance d between the points at which they are taken. Since the covariance only depends on distances between points, it is stationary. If the distance is Euclidean distance, the Matérn covariance is also isotropic.”

**Sources:**

- M. L. Stein, Interpolation of Spatial Data: Some Theory for Kriging (1999)

### Lagged differences whiten AR(p) errors in the Augmented Dickey–Fuller test

**Remember:** Adding lagged first differences absorbs higher-order autocorrelation so unit-root testing keeps one universal limit law.

*True by definition.* Rank \#9873. MSC 62M07 (Non-Markovian processes: hypothesis testing), 62M10. arXiv econ.EM, stat.ME. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Augmented Dickey–Fuller (ADF) test augments the unit-root regression ΔY<sub>t</sub> = δY<sub>t−1</sub> + ε<sub>t</sub> with p − 1 lagged differences ΔY<sub>t−1</sub>, …, ΔY<sub>t−p+1</sub> to test for a unit root in general AR(p) or non-Markovian linear processes.

**Problem.** Including lagged differences whitens serial correlation in the innovations so the t-statistic on δ = 0 converges to the exact same pivotal Dickey–Fuller Brownian distribution regardless of short-run dynamics.

**How the definition helps.** Lagged differences are stationary I(0) regressors that are asymptotically orthogonal to the I(1) level Y<sub>t−1</sub>, leaving the unit-root t-distribution invariant while cleaning up nuisance autocorrelation (our own). Selecting lag order p accurately to balance size distortion against power loss carries the practical difficulty (our own).

**Wikipedia:** [Augmented Dickey–Fuller test](https://en.wikipedia.org/wiki/Augmented_Dickey%E2%80%93Fuller_test). It says: “In statistics, an augmented Dickey–Fuller test (ADF) tests the null hypothesis that a unit root is present in a time series sample. The alternative hypothesis depends on which version of the test is used, but is usually stationarity or trend-stationarity.”

**Sources:**

- S. E. Said and D. A. Dickey, Biometrika 71 (1984)

### Testing partial-sum residual energy reverses the unit-root null in KPSS

**Remember:** Taking trend-stationarity as the null via squared partial sums cleanly separates transitory shocks from unit roots.

*Makes the theorem clean to state or prove.* Rank \#10991. MSC 62M07 (Non-Markovian processes: hypothesis testing), 62M10. arXiv econ.EM, stat.ME. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Kwiatkowski–Phillips–Schmidt–Shin (KPSS) test specifies trend-stationarity as the null hypothesis against a random-walk unit-root alternative, measuring the normalized average squared partial sum of detrended residuals.

**Problem.** Reversing the null hypothesis complements unit-root tests (which have low power near unity), distinguishing persistent non-Markovian unit-root shocks from mean-reverting trend-stationary series.

**How the definition helps.** Under stationarity, normalized partial sums converge to a Brownian bridge whose L² energy has a known Cramér–von Mises limit, whereas a unit root makes the statistic diverge at rate n (our own). Estimating the long-run variance consistently under serial correlation carries the nonparametric HAC bandwidth work (our own).

**Wikipedia:** [KPSS test](https://en.wikipedia.org/wiki/KPSS_test). It says: “Kwiatkowski–Phillips–Schmidt–Shin (KPSS) tests are used for testing a null hypothesis that an observable time series is stationary around a deterministic trend (i.e. trend-stationary) against the alternative of a unit root.”

**Sources:**

- D. Kwiatkowski, P. C. B. Phillips, P. Schmidt, and Y. Shin, Journal of Econometrics 54 (1992)

### Increment variograms yield optimal spatial kriging without knowing the mean

**Remember:** Modeling increment variance 2γ(h) = Var(Z(x + h) − Z(x)) yields BLUP kriging without assuming a known global mean.

*True by definition.* Rank \#13104. MSC 62M30 (Inference from spatial processes), 62H11. arXiv stat.ME, stat.AP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** An intrinsically stationary random field Z(x) has constant mean and increment variance 2γ(h) = Var(Z(x + h) − Z(x)) depending only on spatial lag h, where γ(h) is the semivariogram; ordinary kriging predicts Z(x₀) by ∑ w<sub>i</sub> Z(x<sub>i</sub>) with ∑ w<sub>i</sub> = 1.

**Problem.** Ordinary kriging minimizes mean squared prediction error among all linear unbiased predictors (BLUP) using only the variogram γ, even when the covariance function does not exist or the global mean is unknown.

**How the definition helps.** Because ∑ w<sub>i</sub> = 1 makes the prediction error ∑ w<sub>i</sub>(Z(x<sub>i</sub>) − Z(x₀)) depend purely on differences, the unknown mean cancels and the error variance expands entirely in terms of γ(x<sub>i</sub> − x<sub>j</sub>) (our own). A single Lagrange multiplier then gives the optimal weights as a linear system (our own).

**Wikipedia:** [Variogram](https://en.wikipedia.org/wiki/Variogram), [Kriging](https://en.wikipedia.org/wiki/Kriging). It says: “Under suitable assumptions of the prior, kriging gives the best linear unbiased prediction (BLUP) at unsampled locations.”

**Sources:**

- G. Matheron, Principles of Geostatistics, Econ. Geol. 58 (1963) 1246–1266
- N. Cressie, Statistics for Spatial Data, rev. ed. (1993)

### Convex fuzzy numbers lift stochastic process algebra to nested α-cut intervals

**Remember:** Requiring convex normalized membership on ℝ reduces fuzzy time-series operations cleanly to α-cut interval arithmetic.

*True by definition.* Rank \#13405. MSC 62M86 (Inference from stochastic processes and fuzziness), 03E72. arXiv stat.ME, math.ST. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A fuzzy number is a convex, normalized fuzzy set on the real line ℝ whose α-cuts form a nested family of closed real intervals encoding imprecise numerical observations in a stochastic process.

**Problem.** Convexity ensures every α-cut is a single closed interval, so Zadeh's extension principle coincides with interval arithmetic level by level, enabling well-defined fuzzy expectations, autocovariances, and forecasts.

**How the definition helps.** Restricting to convex normalized membership prevents disconnected multi-interval cuts, making arithmetic operations closed and monotone across levels α ∈ (0, 1\] (our own). Managing interval-spread widening across recursive time-series lags carries the modeling challenge (our own).

**Wikipedia:** [Fuzzy number](https://en.wikipedia.org/wiki/Fuzzy_number). It says: “A fuzzy number is thus a special case of a convex, normalized fuzzy set of the real line.”

**Sources:**

- R. Viertl, Statistical Methods for Fuzzy Data (2011)

### Counting-process martingales unify survival asymptotics across censoring

**Remember:** Subtracting integrated predictable intensity from a counting process makes survival residuals zero-mean martingales.

*True by definition.* Rank \#2447. MSC 62N01 (Censored data models), 60G55. arXiv math.ST, math.PR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A counting process N(t) tracks cumulative non-decreasing integer event counts over time; subtracting its predictable compensator A(t) = ∫₀<sup>t</sup> Y(s)λ(s) ds yields a zero-mean local martingale M(t) = N(t) − A(t).

**Problem.** Andersen and Gill's martingale framework proves uniform consistency, exact variance formulas, and functional Gaussian limits simultaneously for Nelson–Aalen, Kaplan–Meier, log-rank, and Cox estimators under general censoring and truncation.

**How the definition helps.** Predictability of the risk-set indicator Y(s) makes stochastic integrals ∫ H(s) dM(s) orthogonal martingales whose quadratic variation is directly observable from jump sizes (our own). Checking the Rebolledo martingale central limit conditions and Lindeberg jump bounds carries the proof work (our own).

**Wikipedia:** [Counting process](https://en.wikipedia.org/wiki/Counting_process). It says: “A counting process is a stochastic process {N(t),t≥0} with values that are non-negative, integer, and non-decreasing: N(t)≥0. N(t) is an integer. If s≤t then N(s)≤N(t).”

**Sources:**

- P. K. Andersen, Ø. Borgan, R. D. Gill, and N. Keiding, Statistical Models Based on Counting Processes (1993)

### Risk sets cancel baseline hazards

**Remember:** Conditioning on the risk set at each event time cancels the unknown baseline hazard in Cox partial likelihood.

*True by definition.* Rank \#3746. MSC 62N02 (Estimation in survival analysis and censored data), 62P10. arXiv stat.AP, stat.ME. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a proportional hazards model, subject i has event rate λ₀(t)rᵢ at time t, a common baseline rate λ₀(t) times the subject’s own multiplier rᵢ. The risk set at time t is the set of subjects who have not yet had the event.

**Problem.** For independent subjects with continuous event times and complete follow-up, condition on an event time t with positive total rate and on the risk set at t. Subject i of the risk set is then the one who fails with probability rᵢ/∑ⱼ rⱼ, the sum taken over the risk set.

**How the definition helps.** At one event time, all at-risk subjects share the same baseline rate, so it cancels from each subject's share of the total rate (our own). Subject i's share λ₀(t)rᵢ/∑ⱼ λ₀(t)rⱼ is just rᵢ/∑ⱼ rⱼ, the sum taken over the risk set (our own).

**Wikipedia:** [Proportional hazards model](https://en.wikipedia.org/wiki/Proportional_hazards_model). It says: “The first factor is the partial likelihood shown below, in which the baseline hazard has "canceled out".”

**Sources:**

- [D. R. Cox, Regression Models and Life-Tables](https://doi.org/10.1111/j.2517-6161.1972.tb00899.x)

### Renewal equations pin down long-run failure rates for any lifetime law

**Remember:** Conditioning on the first replacement time gives a recursive renewal equation whose long-run failure rate is always 1/μ.

*True by definition.* Rank \#4537. MSC 62N05 (Reliability and life testing), 60K05. arXiv math.PR, stat.ME. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A renewal process counts successive component replacements separated by i.i.d. positive lifetimes with finite mean μ; its expected count m(t) = E\[N(t)\] satisfies the renewal integral equation m(t) = F(t) + (m \* F)(t).

**Problem.** The elementary renewal theorem proves m(t)/t → 1/μ as t → ∞ regardless of lifetime shape, and the renewal-reward theorem sets long-run cost per unit time equal to E\[cycle cost\]/E\[cycle length\].

**How the definition helps.** Because the process regenerates identically after every replacement, conditioning on the first failure decouples the future into a shifted copy of itself (our own). Proving Blackwell's sharper local rate m(t + h) − m(t) → h/μ for non-lattice lifetimes carries the coupling proof work (our own).

**Wikipedia:** [Renewal theory](https://en.wikipedia.org/wiki/Renewal_theory). It says: “The renewal function m(t) (expected number of arrivals) and reward function g(t) (expected reward value) are of key importance in renewal theory. The renewal function satisfies a recursive integral equation, the renewal equation.”

**Sources:**

- D. R. Cox, Renewal Theory (1962)

### Risk-set conditioning turns survival comparison into hypergeometric scores

**Remember:** Conditioning on risk sets at each event time sums uncorrelated hypergeometric scores to test survival equality.

*True by definition.* Rank \#12862. MSC 62N03 (Testing in survival analysis and censored data), 62G10. arXiv stat.ME, math.ST. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** At each observed event time t<sub>j</sub> with d<sub>j</sub> total events among n<sub>j</sub> at-risk subjects (n<sub>1j</sub> in group 1), the log-rank statistic sums the centered group-1 event counts O<sub>1j</sub> − E<sub>1j</sub>, where E<sub>1j</sub> = d<sub>j</sub> n<sub>1j</sub>/n<sub>j</sub>.

**Problem.** Under equal survival laws and non-informative censoring, the log-rank increments are uncorrelated with known hypergeometric variances, making (∑(O<sub>1j</sub> − E<sub>1j</sub>))² / ∑ V<sub>j</sub> asymptotically χ²(1) without parametric assumptions.

**How the definition helps.** Conditioning on the history up to t<sub>j</sub> makes each 2×2 event table hypergeometric with mean E<sub>1j</sub> and zero conditional mean increment (our own). This martingale-difference structure guarantees zero covariance across distinct event times, so variances simply add (our own).

**Wikipedia:** [Logrank test](https://en.wikipedia.org/wiki/Logrank_test). It says: “The logrank test, or log-rank test, is a hypothesis test to compare the survival distributions of two samples. It is a nonparametric test and appropriate to use when the data are right skewed and censored”

**Sources:**

- N. Mantel, Evaluation of Survival Data and Two New Rank Order Statistics Arising in Its Consideration, Cancer Chemother. Rep. 50 (1966) 163–170
- R. Peto and J. Peto, Asymptotically Efficient Rank Invariant Test Procedures, J. Roy. Statist. Soc. A 135 (1972) 185–207

### Monotone non-additive capacities generalize survival bounds under ambiguity

**Remember:** Relaxing probability additivity to monotonicity yields fuzzy measures whose Choquet integrals bound vague lifetimes.

*True by definition.* Rank \#13235. MSC 62N86 (Fuzziness, and survival analysis and censored data), 28E10. arXiv math.ST, stat.ME. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A fuzzy measure (Choquet capacity) is a normalized set function g with g(∅) = 0, g(Ω) = 1 satisfying monotonicity (A ⊂ B ⇒ g(A) ≤ g(B)) in place of classical probability additivity.

**Problem.** Paired with the Choquet integral, non-additive capacities represent upper and lower survival envelopes for partially specified or fuzzy component failure dependencies without assuming independence.

**How the definition helps.** Dropping strict additivity while retaining monotonicity preserves integration of nonnegative lifetimes via horizontal survival tail integrals ∫₀<sup>∞</sup> g(T &gt; t) dt (our own). Calibrating superadditive versus subadditive interactions across many components carries the elicitation complexity (our own).

**Wikipedia:** [Fuzzy measure theory](https://en.wikipedia.org/wiki/Fuzzy_measure_theory). It says: “In mathematics, fuzzy measure theory considers generalized measures in which the additive property is replaced by the weaker property of monotonicity. The central concept of fuzzy measure theory is the fuzzy measure (also capacity, see ), which was introduced by Choquet in 1953”

**Sources:**

- Z. Wang and G. J. Klir, Generalized Measure Theory (2009)

### Inverse-covariance weighting makes GMM efficient from moment equations alone

**Remember:** Minimizing an inverse-covariance quadratic norm of zero-mean moments achieves semiparametric efficiency without a likelihood.

*True by definition.* Rank \#3121. MSC 62P20 (Applications of statistics to economics), 62F12. arXiv econ.EM, math.ST. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Hansen's Generalized Method of Moments (GMM) estimates θ from overidentified zero-mean moment conditions E\[g(X, θ₀)\] = 0 by minimizing the weighted quadratic form ḡ<sub>n</sub>(θ)ᵀ W ḡ<sub>n</sub>(θ) of sample moment averages.

**Problem.** Choosing the optimal weighting matrix W\* = Ω⁻¹ (the inverse long-run moment covariance) achieves the smallest asymptotic variance possible using those moment conditions, and n·Q<sub>n</sub>(θ̂) yields Hansen's J-test for overidentifying validity.

**How the definition helps.** Formulating inference through a quadratic norm of sample moments handles more equations than parameters seamlessly while optimal inverse-covariance weighting extracts maximum orthogonal information (our own). Avoiding finite-sample bias when moment counts grow or instruments are weak shifts the hard work to continuously updated GMM (our own).

**Wikipedia:** [Generalized method of moments](https://en.wikipedia.org/wiki/Generalized_method_of_moments). It says: “The GMM estimators are known to be consistent, asymptotically normal, and most efficient in the class of all estimators that do not use any extra information aside from that contained in the moment conditions.”

**Sources:**

- L. P. Hansen, Econometrica 50 (1982)

### Local continuity turns a cutoff into a regression discontinuity experiment

**Remember:** Continuity of potential outcomes across an assignment threshold identifies causal effects locally as a jump limit.

*Rules out counterexamples.* Rank \#3766. MSC 62P20 (Applications of statistics to economics), 62D20. arXiv econ.EM, stat.ME. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A sharp regression discontinuity design (RDD) assigns treatment deterministically whenever a running score X crosses a cutoff c, identifying the local average treatment effect at X = c as the jump lim<sub>x↓c</sub> E\[Y\|X=x\] − lim<sub>x↑c</sub> E\[Y\|X=x\].

**Problem.** If potential outcome expectations are continuous at c (no precise manipulation of the running variable across the cutoff), units just above and just below c are locally comparable as in a randomized trial without knowing confounders.

**How the definition helps.** Taking one-sided limits at the boundary makes every smooth confounder match continuously from both sides, isolating the discontinuous treatment jump (our own). Balancing local-polynomial bandwidth bias against variance and testing for running-variable sorting around c carry the econometric inference work (our own).

**Wikipedia:** [Regression discontinuity design](https://en.wikipedia.org/wiki/Regression_discontinuity_design). It says: “By comparing observations lying closely on either side of the threshold, it is possible to estimate the average treatment effect in environments where random assignment to conditions is unfeasible.”

**Sources:**

- J. Hahn, P. Todd, and W. Van der Klaauw, Econometrica 69 (2001)

### Block-constant edge probabilities make community recovery sharp in SBMs

**Remember:** Fixing edge probabilities purely by latent node communities turns network clustering into exact spectral threshold theory.

*True by definition.* Rank \#5480. MSC 62P25 (Applications of statistics to social sciences), 62R07. arXiv stat.ML, math.ST. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A stochastic block model (SBM) partitions n graph vertices into k latent communities and generates edges independently with probabilities P<sub>ab</sub> depending only on the community memberships of the endpoints.

**Problem.** The expected adjacency matrix has rank at most k with piecewise-constant eigenvectors, yielding sharp information-theoretic phase transitions (Kesten–Stigum and Chernoff–Hellinger thresholds) for partial and exact community recovery.

**How the definition helps.** Blockwise exchangeability compresses the n²-parameter network into a low-rank k × k probability matrix whose spectral gap separates community structure from random-graph noise (our own). Reaching the exact recovery threshold in sparse regimes shifts the work to semidefinite relaxations and non-backtracking belief propagation (our own).

**Wikipedia:** [Stochastic block model](https://en.wikipedia.org/wiki/Stochastic_block_model). It says: “The stochastic block model is a generative model for random graphs. This model tends to produce graphs containing communities, subsets of nodes characterized by being connected with one another with particular edge densities.”

**Sources:**

- P. W. Holland, K. B. Laskey, and S. Leinhardt, Social Networks 5 (1983)
- E. Abbe, J. Mach. Learn. Res. 18 (2018)

### Singleton counts estimate the probability mass of unseen species via Good–Turing

**Remember:** The fraction of singly observed species N₁/n estimates the missing probability mass of all unseen species nonparametrically.

*True by definition.* Rank \#6308. MSC 62P12 (Applications of statistics to environmental and related topics), 62G05. arXiv math.ST, stat.ME. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Good–Turing frequency estimation adjusts the estimated probability of species seen r times to (r + 1)N<sub>r+1</sub>/(n N<sub>r</sub>), and estimates the total probability mass of all hitherto unseen species by the singleton proportion N₁/n.

**Problem.** Regardless of how many unknown species exist or how skewed their abundances are, the Good–Turing missing-mass estimator N₁/n is nearly unbiased and achieves dimension-free concentration around the true unseen probability.

**How the definition helps.** A leave-one-out symmetry shows that an unseen species in n − 1 draws becomes a singleton on the n-th draw with the exact same probability as missing mass (our own). Smoothing noisy high-frequency counts N<sub>r</sub> and handling extreme heavy tails carry the practical refinement work (our own).

**Wikipedia:** [Good–Turing frequency estimation](https://en.wikipedia.org/wiki/Good%E2%80%93Turing_frequency_estimation). It says: “Good–Turing frequency estimation is a statistical technique for estimating the probability of encountering an object of a hitherto unseen species, given a set of past observations of objects from different species.”

**Sources:**

- I. J. Good, Biometrika 40 (1953)

### Compound-Poisson surplus bounds insurer ruin exponentially in reserve

**Remember:** Solving the Lundberg moment-generating equation bounds ultimate insurer ruin exponentially by e<sup>−Ru</sup>.

*True by definition.* Rank \#7235. MSC 62P05 (Applications of statistics to actuarial sciences and financial mathematics), 60K05. arXiv q-fin.RM, math.PR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** In collective risk ruin theory (the Cramér–Lundberg model), an insurer's surplus U(t) = u + ct − ∑<sub>i=1</sub><sup>N(t)</sup> X<sub>i</sub> starts at capital u, collects premium at rate c, and pays compound-Poisson claims X<sub>i</sub>.

**Problem.** Whenever premiums include a positive safety loading and claim sizes have light exponential tails, the Lundberg adjustment coefficient R &gt; 0 gives the exact exponential upper bound ψ(u) ≤ e<sup>−Ru</sup> on ultimate ruin probability.

**How the definition helps.** Exponential tilting by e<sup>−RU(t)</sup> turns the surplus process into a martingale at the unique positive root R of the cumulant equation, so optional stopping bounds ruin immediately (our own). Heavy-tailed subexponential claims lack an adjustment coefficient and shift ruin asymptotics to single-big-jump tail integrals (our own).

**Wikipedia:** [Ruin theory](https://en.wikipedia.org/wiki/Ruin_theory). It says: “In actuarial science and applied probability, ruin theory (sometimes risk theory or collective risk theory) uses mathematical models to describe an insurer's vulnerability to insolvency/ruin. In such models key quantities of interest are the probability of ruin, distribution of surplus immediately prior to ruin, and deficit at time of ruin.”

**Sources:**

- S. Asmussen and H. Albrecher, Ruin Probabilities (2010)

### Linear Bayes projection gives Bühlmann's exact variance-ratio credibility weight

**Remember:** Projecting the Bayesian predictive mean onto linear rules blends individual and collective claims by variance ratio.

*True by definition.* Rank \#8269. MSC 62P05 (Applications of statistics to actuarial sciences and financial mathematics), 62C10, 91G05. arXiv q-fin.RM, stat.ME. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Bühlmann's credibility estimator sets the risk premium to μ̂ = z x̄ + (1 − z)μ, the minimum-MSE linear approximation to the Bayes predictive mean, with credibility weight z = n/(n + v/a) determined by within-risk variance v and between-risk variance a.

**Problem.** Without specifying full parametric prior or likelihood families, credibility theory achieves optimal linear experience rating and collapses automatically to the exact Bayes posterior mean in conjugate exponential families.

**How the definition helps.** Restricting Bayes risk minimization to affine combinations of observations reduces the problem to Hilbert-space projection requiring only first and second moments (our own). Estimating the structural variance components v and a robustly across heterogeneous policyholders carries the empirical-Bayes work (our own).

**Wikipedia:** [Credibility theory](https://en.wikipedia.org/wiki/Credibility_theory). It says: “Technically speaking, the problem is to find the best linear approximation to the mean of the Bayesian predictive density, which is why credibility theory has many results in common with linear filtering as well as Bayesian statistics more broadly.”

**Sources:**

- H. Bühlmann and A. Gisler, A Course in Credibility Theory and its Applications (2005)

### Trial-factor calibration corrects the look-elsewhere effect in physics searches

**Remember:** Adjusting local p-values by the global upcrossing rate prevents parameter scans from mistaking noise for physics.

*Rules out counterexamples.* Rank \#11007. MSC 62P35 (Applications of statistics to physics), 62J15. arXiv physics.data-an, stat.AP. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The look-elsewhere effect is the inflation of false-discovery probability when maximizing a test statistic across an unknown nuisance parameter (such as particle mass), quantified by the global p-value versus local p-value ratio (the trials factor).

**Problem.** Using Rice–Davies and Gross–Vitells upcrossing bounds on the chi-squared random field converts a local significance peak into an accurate global p-value without prohibitive Monte Carlo simulation in extreme 5σ tails.

**How the definition helps.** Replacing the pointwise null distribution at a fixed mass by the supremum distribution of the profile-likelihood process over the full search window eliminates post-hoc peak-picking bias (our own). Extending upcrossing geometry to multi-dimensional search spaces shifts the work to Euler-characteristic heuristics for random fields (our own).

**Wikipedia:** [Look-elsewhere effect](https://en.wikipedia.org/wiki/Look-elsewhere_effect). It says: “The look-elsewhere effect is a phenomenon in the statistical analysis of scientific experiments where an apparently statistically significant observation may have actually arisen by chance because of the sheer size of the parameter space to be searched.”

**Sources:**

- E. Gross and O. Vitells, Eur. Phys. J. C 70 (2010)

### Tail averaging makes expected shortfall coherent and convex, fixing Value-at-Risk

**Remember:** Averaging losses past the α-quantile stays subadditive and convex, fixing Value-at-Risk's diversification flaw.

*True by definition.* Rank \#12597. MSC 62P05 (Applications of statistics to actuarial sciences and financial mathematics), 62C05. arXiv stat.AP, stat.ME. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A risk measure ρ is coherent if it is monotone, translation-invariant, positively homogeneous, and subadditive (ρ(X + Y) ≤ ρ(X) + ρ(Y)); expected shortfall ES\_α averages the α-worst tail quantiles (1/α) ∫₀<sup>α</sup> VaR<sub>u</sub>(X) du.

**Problem.** Unlike Value-at-Risk—which can penalize diversification by violating subadditivity—expected shortfall is coherent and admits the Rockafellar–Uryasev convex variational formula inf\_γ \[γ + (1/α)E\[(L − γ)₊\]\].

**How the definition helps.** Writing ES\_α as the supremum of expectations over probability densities bounded by 1/α makes subadditivity immediate because suprema of linear functionals are subadditive (our own). The Rockafellar–Uryasev formula then turns portfolio tail-risk minimization into a convex linear program (our own).

**Wikipedia:** [Expected shortfall](https://en.wikipedia.org/wiki/Expected_shortfall), [Coherent risk measure](https://en.wikipedia.org/wiki/Coherent_risk_measure). It says: “A coherent risk measure is a function that satisfies properties of monotonicity, sub-additivity, homogeneity, and translational invariance.”

**Sources:**

- P. Artzner, F. Delbaen, J.-M. Eber, and D. Heath, Coherent Measures of Risk, Math. Finance 9 (1999) 203–228
- R. T. Rockafellar and S. Uryasev, Optimization of Conditional Value-at-Risk, J. Risk 2 (2000) 21–41

### Cornish–Fisher cumulant series adapt normal tables to skewed quantiles

**Remember:** Expanding arbitrary quantiles as Hermite polynomials in normal quantiles corrects normal tables for skewness and kurtosis.

*True by definition.* Rank \#9898. MSC 62Q05 (Statistical tables), 62E20. arXiv math.ST, stat.CO. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Cornish–Fisher expansion expresses the α-quantile of a standardized random variable asymptotically as a polynomial in the standard normal quantile z\_α weighted by the distribution's skewness, excess kurtosis, and higher cumulants.

**Problem.** Inverting the Edgeworth density series turns standard normal table quantiles into accurate critical values for non-normal test statistics, sample means, and financial risk quantiles without computing bespoke tables.

**How the definition helps.** Using cumulants (which scale cleanly as n<sup>−(r−2)/2</sup> for sums) aligns the quantile correction powers directly with Hermite polynomials in z\_α (our own). Truncated Cornish–Fisher expansions can lose monotonicity in extreme tails if skewness or kurtosis is large (our own).

**Wikipedia:** [Cornish–Fisher expansion](https://en.wikipedia.org/wiki/Cornish%E2%80%93Fisher_expansion). It says: “In probability theory, the Cornish–Fisher expansion is an asymptotic expansion used to approximate the quantiles of a probability distribution based on its cumulants. It is named after E. A. Cornish and R. A. Fisher, who first described the technique in 1937.”

**Sources:**

- E. A. Cornish and R. A. Fisher, Rev. Inst. Int. Stat. 5 (1937)

### Adjacent-dataset likelihood bounds make differential privacy composable

**Remember:** Bounding output probability ratios across neighboring datasets makes ε-privacy immune to post-processing and composable.

*True by definition.* Rank \#1514. MSC 62R07 (Statistical aspects of big data and data science), 68P27. arXiv cs.CR, stat.ML. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A randomized mechanism M is ε-differentially private if for every pair of datasets D, D′ differing in one individual record and every measurable output set S, P(M(D) ∈ S) ≤ e<sup>ε</sup> P(M(D′) ∈ S).

**Problem.** Differential privacy is closed under arbitrary data-independent post-processing, composes additively across k sequential queries (with budget kε, or O(√k ε) under relaxed (ε, δ)-DP), and is achieved constructively by adding Laplace noise scaled to global sensitivity.

**How the definition helps.** Expressing privacy as a uniform worst-case log-likelihood-ratio bound on adjacent inputs makes chain-rule multiplication give composition and data-processing inequality give post-processing in one line (our own). Optimizing accuracy–privacy minimax rates for high-dimensional statistical estimators carries the hard statistical work (our own).

**Wikipedia:** [Differential privacy](https://en.wikipedia.org/wiki/Differential_privacy). It says: “Differential privacy (DP) is a mathematically rigorous framework for releasing statistical information about datasets while protecting the privacy of individual data subjects.”

**Sources:**

- C. Dwork, F. McSherry, K. Nissim, and A. Smith, TCC (2006)

### Covariance eigenfunctions give the optimal L² basis for functional PCA

**Remember:** Diagonalizing a random function's covariance operator yields uncorrelated scores and minimal finite-rank L² error.

*True by definition.* Rank \#3792. MSC 62R10 (Functional data analysis), 60G12. arXiv stat.ME, math.ST. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Functional principal component analysis (FPCA) expands a square-integrable random function X(t) in the orthonormal L² eigenfunctions φ<sub>k</sub>(t) of its integral covariance operator (the Karhunen–Loève basis).

**Problem.** The Karhunen–Loève theorem proves that truncating to the top K eigenfunctions achieves the smallest possible integrated mean squared error among all K-dimensional bases, with mutually uncorrelated scalar scores ξ<sub>k</sub> = ⟨X − μ, φ<sub>k</sub>⟩.

**How the definition helps.** Mercer's spectral decomposition of the compact self-adjoint covariance operator turns infinite-dimensional random curves into a countable sequence of orthogonal scalar coordinates ranked by eigenvalue variance (our own). Estimating eigenfunctions from sparsely and noisily observed curve grids shifts the work to nonparametric covariance smoothing (our own).

**Wikipedia:** [Functional principal component analysis](https://en.wikipedia.org/wiki/Functional_principal_component_analysis). It says: “FPCA represents functional data in the most parsimonious way, in the sense that when using a fixed number of basis functions, the eigenfunction basis explains more variation than any other basis expansion.”

**Sources:**

- J. O. Ramsay and B. W. Silverman, Functional Data Analysis (2005)

### Log-linear expansions map contingency models onto toric exponential families

**Remember:** Expanding log cell probabilities additively maps discrete interaction models onto toric varieties with marginal sufficiency.

*True by definition.* Rank \#7261. MSC 62R01 (Algebraic statistics), 62H17. arXiv stat.ME, math.ST. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A hierarchical log-linear model represents the logarithms of multi-way contingency-table cell probabilities as a linear combination of main-effect and interaction terms over subsets of categorical variables.

**Problem.** Exponentiating turns every log-linear model into a toric exponential family whose minimal sufficient statistics are exact marginal table totals, making MLE exist uniquely whenever the observed margin lies in the interior of the marginal polytope.

**How the definition helps.** Logarithms convert multiplicative independence constraints into linear subspaces, aligning statistical sufficiency directly with convex marginal polytopes and binomial toric ideals (our own). Diagnosing boundary MLEs when sampling zeros push margins onto proper faces of the polytope carries the polyhedral geometry work (our own).

**Wikipedia:** [Log-linear analysis](https://en.wikipedia.org/wiki/Log-linear_analysis). It says: “Log-linear analysis is a technique used in statistics to examine the relationship between more than two categorical variables. The technique is used for both hypothesis testing and model building.”

**Sources:**

- S. Sullivant, Algebraic Statistics (2018)

### Procrustes quotienting strips translation, rotation, and scale from shapes

**Remember:** Aligning landmark configurations by optimal orthogonal matrices factors out rigid poses to define Riemannian shape distance.

*True by definition.* Rank \#7284. MSC 62R30 (Statistics on manifolds), 62H11. arXiv stat.ME, math.ST. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Procrustes analysis defines statistical shape as the equivalence class of landmark configurations modulo translation, isotropic scaling, and rotation, superimposing two shapes by minimizing Frobenius distance over orthogonal transformations.

**Problem.** The optimal aligning rotation has a closed-form singular-value-decomposition solution (the Kabsch–Procrustes theorem), endowing Kendall's quotient shape space with an exact Riemannian geometry for mean shapes and tangent-space PCA.

**How the definition helps.** Factoring out the similarity group removes nuisance camera or coordinate-frame poses before averaging, while the trace identity converts orthogonal optimization directly into SVD (our own). Handling non-landmark continuous curves or reflection constraints (det R = +1) requires elastic shape metrics and sign corrections on the smallest singular value (our own).

**Wikipedia:** [Procrustes analysis](https://en.wikipedia.org/wiki/Procrustes_analysis). It says: “an orthogonal Procrustes problem is a method which can be used to find out the optimal rotation and/or reflection (i.e., the optimal orthogonal linear transformation) for the Procrustes Superimposition (PS) of an object with respect to another.”

**Sources:**

- I. L. Dryden and K. V. Mardia, Statistical Shape Analysis (2016)

### The von Mises–Fisher law makes resultant vectors sufficient on spheres

**Remember:** Projecting an isotropic Gaussian onto S<sup>p−1</sup> yields a spherical exponential family whose resultant vector is sufficient.

*True by definition.* Rank \#8302. MSC 62R30 (Statistics on manifolds), 62H11. arXiv stat.ME, math.ST. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The von Mises–Fisher distribution on the unit sphere S<sup>p−1</sup> ⊂ ℝ<sup>p</sup> has density f(x; μ, κ) = C<sub>p</sub>(κ) exp(κ μᵀx) with mean direction μ ∈ S<sup>p−1</sup> and concentration parameter κ ≥ 0.

**Problem.** It is the maximum-entropy distribution on the sphere for a fixed mean resultant vector, and the normalized sample resultant ∑ x<sub>i</sub> / ‖∑ x<sub>i</sub>‖ is the exact maximum likelihood estimator of mean direction μ.

**How the definition helps.** Restricting an isotropic Gaussian to ‖x‖ = 1 drops the quadratic term to a constant, leaving a linear exponential family in x whose sufficient statistic is the vector sum ∑ x<sub>i</sub> (our own). Inverting the Bessel-ratio equation A<sub>p</sub>(κ̂) = R̄ for concentration κ̂ carries the numerical work (our own).

**Wikipedia:** [Von Mises–Fisher distribution](https://en.wikipedia.org/wiki/Von_Mises%E2%80%93Fisher_distribution). It says: “In directional statistics, the von Mises–Fisher distribution (named after Richard von Mises and Ronald Fisher), is a probability distribution on the (p−1)-sphere in ℝp. If p=2 the distribution reduces to the von Mises distribution on the circle.”

**Sources:**

- K. V. Mardia and P. E. Jupp, Directional Statistics (2000)

### Minimizing expected squared distance extends the mean to any metric space

**Remember:** Defining the Fréchet mean as argmin<sub>p</sub> E\[d(p, X)²\] extends averaging and laws of large numbers to curved spaces.

*True by definition.* Rank \#12870. MSC 62R20 (Statistics on metric spaces), 62R30. arXiv math.ST, stat.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a random element X in a metric space (M, d), a Fréchet (or Karcher) mean is any point p ∈ M minimizing the expected squared distance F(p) = E\[d(p, X)²\], with sample Fréchet mean minimizing (1/n) ∑ d(p, X<sub>i</sub>)².

**Problem.** This variational definition requires no addition or scalar multiplication, reduces to the usual mean on ℝᵈ, is unique on nonpositively curved (CAT(0)) spaces, and yields a strong law of large numbers for empirical means.

**How the definition helps.** Replacing the linear formula (1/n)∑ X<sub>i</sub> with the extremal characterization argmin E\[d(p, X)²\] frees averaging from vector-space coordinates (our own). On Hadamard/CAT(0) spaces, strict convexity of d(·, x)² guarantees uniqueness and M-estimator consistency (our own).

**Wikipedia:** [Fréchet mean](https://en.wikipedia.org/wiki/Fr%C3%A9chet_mean). It says: “In mathematics and statistics, the Fréchet mean is a generalization of centroids to metric spaces, giving a single representative point or central tendency for a cluster of points.”

**Sources:**

- M. Fréchet, Les éléments aléatoires de nature quelconque dans un espace distancié, Ann. Inst. H. Poincaré 10 (1948) 215–310
- H. Karcher, Riemannian Center of Mass and Mollifier Smoothing, Comm. Pure Appl. Math. 30 (1977) 509–541

### Markov-kernel deficiency metrizes experiments so equivalence transfers all risks

**Remember:** Measuring how closely a Markov kernel garbles E into F metrizes experiments so equivalence transfers risk.

*Makes the theorem clean to state or prove.* Rank \#6635. MSC 62B15 (Theory of statistical experiments), 62C05. arXiv math.ST, stat.TH. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** The Le Cam deficiency δ(E, F) of statistical experiment E = {P\_θ} relative to F = {Q\_θ} is inf<sub>K</sub> sup\_θ ‖K P\_θ − Q\_θ‖<sub>TV</sub> over all Markov kernels K, and the Le Cam distance is Δ(E, F) = max(δ(E, F), δ(F, E)).

**Problem.** Le Cam's randomization criterion states that δ(E, F) ≤ ε if and only if for every decision problem with loss in \[0, 1\] and every procedure in F, some procedure in E achieves risk within ε uniformly over θ.

**How the definition helps.** Relaxing Blackwell's exact garbling K P\_θ = Q\_θ to uniform total-variation closeness ε turns an exact preorder into a pseudometric Δ(E, F) so asymptotic equivalence Δ(E<sub>n</sub>, F<sub>n</sub>) → 0 transfers every bounded-loss minimax and Bayes limit theorem at once (our own). Constructing the approximating Markov kernel K for nonparametric models (such as density estimation vs. Gaussian white noise) is where the deep work lives (our own).

**Wikipedia:** [Deficiency (statistics)](https://en.wikipedia.org/wiki/Deficiency_%28statistics%29). It says: “In statistics, the deficiency is a measure to compare a statistical model with another statistical model. The concept was introduced in the 1960s by the French mathematician Lucien Le Cam, who used it to prove an approximative version of the Blackwell–Sherman–Stein theorem.”

**Sources:**

- L. Le Cam, Asymptotic Methods in Statistical Decision Theory (1986)
- E. Torgersen, Comparison of Statistical Experiments (1991)

### Riemannian Fisher metrics turn probability families into statistical manifolds

**Remember:** Endowing {p\_θ} with the Fisher metric and dual connections gives exponential families a Pythagorean KL law.

*Makes the theorem clean to state or prove.* Rank \#7620. MSC 62B11 (Information geometry (statistical aspects)), 53B12. arXiv math.ST, math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A statistical manifold is a smooth manifold of probability distributions equipped with the Fisher information Riemannian metric g<sub>ij</sub>(θ) = E\_θ\[∂<sub>i</sub> log p\_θ · ∂<sub>j</sub> log p\_θ\] together with Amari's dual affine connections (e- and m-connections).

**Problem.** On an exponential family, the natural and expectation coordinates are mutually flat under the dual connections, so KL divergence obeys a generalized Pythagorean theorem D(p ‖ r) = D(p ‖ q) + D(q ‖ r) at orthogonal projections.

**How the definition helps.** Viewing score functions ∂<sub>i</sub> log p\_θ as tangent vectors makes Fisher information an intrinsic inner product independent of parameterization, and conjugating the flat exponential connection across this metric produces the mixture connection whose geodesics give exact orthogonal projections for MLE (our own).

**Wikipedia:** [Statistical manifold](https://en.wikipedia.org/wiki/Statistical_manifold), [Information geometry](https://en.wikipedia.org/wiki/Information_geometry). It says: “In mathematics, a statistical manifold is a Riemannian manifold, each of whose points is a probability distribution. Statistical manifolds provide a setting for the field of information geometry. The Fisher information metric provides a metric on these manifolds.”

**Sources:**

- S. Amari and H. Nagaoka, Methods of Information Geometry (2000)

### Sufficiency invariance singles out the Fisher–Rao metric on statistical manifolds

**Remember:** The Fisher inner product defines the unique Riemannian metric on models invariant under sufficient statistics.

*True by definition.* Rank \#9281. MSC 62B11 (Information geometry (statistical aspects)), 62B10. arXiv math.ST, stat.TH. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a smooth parametric manifold of distributions p(x \| θ), the Fisher–Rao metric is the Riemannian inner product g<sub>ij</sub>(θ) = E\_θ\[∂<sub>i</sub> log p(X \| θ) · ∂<sub>j</sub> log p(X \| θ)\], equal to the local Hessian of KL divergence.

**Problem.** By Chentsov's theorem, up to a positive constant factor, the Fisher–Rao metric is the unique Riemannian metric on finite-state statistical models that is invariant under sufficient statistics (Markov embeddings).

**How the definition helps.** Requiring distance to stay unchanged under sufficient statistics and contract under coarse-graining forces the metric tensor to be symmetric under state relabeling and splitting (our own). Pulling back the Euclidean metric on the positive orthant via the square-root map p ↦ 2√p recovers Fisher–Rao directly (our own).

**Wikipedia:** [Fisher information metric](https://en.wikipedia.org/wiki/Fisher_information_metric). It says: “By Chentsov's theorem, the Fisher information metric on statistical models is the only Riemannian metric (up to rescaling) that is invariant under sufficient statistics.”

**Sources:**

- C. R. Rao, Information and Accuracy Attainable in the Estimation of Statistical Parameters, Bull. Calcutta Math. Soc. 37 (1945) 81–91
- N. N. Chentsov, Statistical Decision Rules and Optimal Inference (1972)

### Under log loss, minimum excess risk equals conditional mutual information

**Remember:** Defining excess risk under log loss turns the gap to an oracle knowing W into I(W; Y \| X, Z<sup>n</sup>).

*True by definition.* Rank \#11248. MSC 62C10 (Bayesian problems; characterization of Bayes procedures), 94A17. arXiv cs.LG, cs.IT. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let W be the unknown model parameter, Zⁿ the training data, X a new input and Y its outcome. Log loss charges minus the log of the forecast probability of the observed outcome. Minimum excess risk is the best expected loss for Y using (X,Zⁿ) minus the best using (X,Zⁿ,W), each best taken over all forecast rules.

**Problem.** For discrete Y with finite conditional entropy given (X,Zⁿ), minimum excess risk under log loss equals the conditional mutual information I(W;Y given X,Zⁿ).

**How the definition helps.** Gibbs’ inequality makes the true conditional law the best forecast, and its expected log loss is the conditional entropy of Y given the information (our own). The difference H(Y given X,Zⁿ) − H(Y given X,Zⁿ,W) is the conditional mutual information (our own).

**Paper or page:** [Minimum Excess Risk in Bayesian Learning](https://arxiv.org/abs/2012.14868v2). It says: “For the log loss, MERₗₒg = I(W; Y \| X, Zⁿ).”

**Sources:**

- [Aolin Xu, Maxim Raginsky, Minimum Excess Risk in Bayesian Learning, arXiv:2012.14868v2 (2021)](https://arxiv.org/abs/2012.14868v2)

### Asymptotic absolute continuity transfers null limits to local alternatives

**Remember:** Requiring P<sub>n</sub>(A<sub>n</sub>) → 0 to imply Q<sub>n</sub>(A<sub>n</sub>) → 0 lets Le Cam's third lemma shift null Gaussian limits to alternatives.

*Makes the theorem clean to state or prove.* Rank \#10696. MSC 62E20 (Asymptotic distribution theory in statistics), 62F05. arXiv math.ST, stat.TH. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A sequence of probability measures Q<sub>n</sub> is contiguous to P<sub>n</sub> (Q<sub>n</sub> ◁ P<sub>n</sub>) if for every sequence of measurable events A<sub>n</sub>, P<sub>n</sub>(A<sub>n</sub>) → 0 implies Q<sub>n</sub>(A<sub>n</sub>) → 0—an asymptotic version of absolute continuity.

**Problem.** If (T<sub>n</sub>, log(dQ<sub>n</sub>/dP<sub>n</sub>)) converges under P<sub>n</sub> to a joint normal law with log-likelihood mean −σ²/2 and variance σ², then Q<sub>n</sub> ◁ P<sub>n</sub> and under Q<sub>n</sub> the limit of T<sub>n</sub> shifts cleanly by Cov(T, L) without recomputing its distribution (Le Cam's third lemma).

**How the definition helps.** Contiguity prevents Q<sub>n</sub> from escaping onto null-negligible sets, so integrating any bounded function against the limiting likelihood ratio exp(L) transfers expectations directly from P<sub>n</sub> to Q<sub>n</sub> (our own). Completing the square in the Gaussian exponent produces the exact mean shift Cov(T, L) (our own).

**Wikipedia:** [Contiguity (probability theory)](https://en.wikipedia.org/wiki/Contiguity_%28probability_theory%29). It says: “In probability theory, two sequences of probability measures are said to be contiguous if asymptotically they share the same support. Thus the notion of contiguity extends the concept of absolute continuity to the sequences of measures.”

**Sources:**

- L. Le Cam, Locally Asymptotically Normal Families of Distributions, Univ. Calif. Publ. Statist. 3 (1960) 37–98
- A. W. van der Vaart, Asymptotic Statistics (1998)

### Local quadratic likelihood expansions reduce general models to a Gaussian shift

**Remember:** Expanding local log-likelihood ratios quadratically around θ + h/√n reduces efficiency to a Gaussian shift model.

*Makes the theorem clean to state or prove.* Rank \#4122. MSC 62F12 (Asymptotic properties of parametric estimators), 62B15. arXiv math.ST, stat.TH. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A sequence of models is locally asymptotically normal (LAN) at θ if the local log-likelihood ratio log(dP<sub>n, θ+h/√n</sub>/dP<sub>n, θ</sub>) expands as hᵀΔ<sub>n</sub> − (1/2)hᵀI\_θ h + o<sub>P</sub>(1) with Δ<sub>n</sub> → N(0, I\_θ).

**Problem.** Under LAN, the local experiments converge to a single Gaussian shift experiment N(h, I\_θ⁻¹), immediately yielding the Hájek–Le Cam convolution theorem and local asymptotic minimax lower bound.

**How the definition helps.** The quadratic expansion matches the exact log-likelihood ratio of observing one draw from N(I\_θ h, I\_θ) (our own). All optimal-testing and efficiency questions in complex parametric models then collapse to trivial calculations for a Gaussian mean (our own).

**Wikipedia:** [Local asymptotic normality](https://en.wikipedia.org/wiki/Local_asymptotic_normality). It says: “In statistics, local asymptotic normality is a property of a sequence of statistical models, which allows this sequence to be asymptotically approximated by a normal location model, after an appropriate rescaling of the parameter.”

**Sources:**

- L. Le Cam, Locally Asymptotically Normal Families of Distributions, Univ. Calif. Publ. Statist. 3 (1960) 37–98
- J. Hájek, A Characterization of Limiting Distributions of Regular Estimates, Z. Wahrscheinlichkeitstheorie 14 (1970) 323–330

### Separating joint laws from products makes a kernel criterion detect independence

**Remember:** Embedding laws into an RKHS makes HSIC vanish iff the joint law equals the product of its marginals.

*True by definition.* Rank \#9305. MSC 62H20 (Measures of association (correlation, canonical correlation, etc.)), 46E22, 62H15. arXiv stat.ML, math.ST. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A kernel sends each probability law to a mean feature vector in a Hilbert space, and it is characteristic if distinct laws get distinct means. A kernel on a product space is ℐ-characteristic if each joint law that differs from the product of its marginals has a different mean. The Hilbert–Schmidt independence criterion is the squared distance between the mean of a joint law and the mean of the product of its marginals.

**Problem.** Let k₁ and k₂ be bounded characteristic kernels on two second-countable spaces, which are spaces with a countable base. The Hilbert–Schmidt independence criterion of the product kernel k₁ ⊗ k₂ is zero exactly when the two variables are independent.

**How the definition helps.** The criterion is zero exactly when the two means agree, and ℐ-characteristic turns that into joint law equals product law, which is independence. The work is Theorem 3(i): the product of two characteristic kernels is ℐ-characteristic. By our own observation, this asks less than separating every pair of laws on the product space.

**Paper or page:** [Characteristic and Universal Tensor Product Kernels](https://arxiv.org/abs/1708.08157v4). It says: “If k₁ and k₂ are characteristic, then k₁ ⊗ k₂ is ℐ-characteristic.”

**Sources:**

- [Zoltan Szabo, Bharath K. Sriperumbudur, Characteristic and Universal Tensor Product Kernels, Journal of Machine Learning Research 18(233):1-29, 2018](https://arxiv.org/abs/1708.08157v4)
- [Arthur Gretton, Olivier Bousquet, Alex Smola, and Bernhard Schölkopf, Measuring Statistical Dependence with Hilbert-Schmidt Norms (2005)](https://doi.org/10.1007/11564089_7)

### Swappable knockoffs give fair signs

**Remember:** Swap-invariant knockoff copies give null feature scores independent fair signs for exact finite-sample FDR control.

*True by definition.* Rank \#13214. MSC 62J15 (Paired and multiple comparisons; multiple testing). arXiv stat.ME. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Knockoffs are copies of the inputs, one each, whose joint law with the inputs is unchanged by swapping any set of inputs with their copies. The copies are conditionally independent of the outcome given the original inputs. Each pair gets one score, and swapping that pair flips the sign of its score and leaves the other scores unchanged.

**Problem.** Call an input null if it is independent of the outcome given all other inputs. For knockoffs, given all score magnitudes and the scores of the inputs that are not null, the nonzero null scores have independent, equally likely signs.

**How the definition helps.** For a null input, swapping it with its copy leaves the law of the data unchanged yet flips only its own score. Separate swaps connect any two sign patterns of the null scores, so every pattern has the same conditional probability. The work is constructing copies with the required joint law.

**Paper or page:** [FDR Controlled Multiple Testing for Union Null Hypotheses: A Knockoff-based Approach](https://arxiv.org/abs/2106.12719v3). It says: “(W₁, ⋯, Wₚ) =ᵈ (W₁ · ε₁, ⋯, Wₚ · εₚ).”

**Sources:**

- [FDR Controlled Multiple Testing for Union Null Hypotheses: A Knockoff-based Approach](https://arxiv.org/abs/2106.12719v3)

### Bounding every loss by one e-value lets the data choose the loss

**Remember:** An e-variable S ≥ 0 with null E\[S\] ≤ 1 bounding every task's loss controls Type-I risk even for data-chosen tasks.

*True by definition.* Rank \#11262. MSC 62L10 (Sequential statistical analysis), 62C05. arXiv stat.TH. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** An e-variable is a nonnegative statistic S whose expectation is at most one under every law in the null hypothesis. A decision rule is compatible with S if, for every decision task, the loss of the rule's decision under the null is at most S.

**Problem.** Under every null law, the expected loss of a compatible rule is at most one even when the data select the task measurably.

**How the definition helps.** Compatibility bounds the loss of every task by the same S, so it also bounds the loss of whichever task the data select. Taking expectations under the null gives expected loss at most E\[S\] ≤ 1. The paper also proves a converse: every rule with this Type-I risk control is compatible with some e-variable.

**Paper or page:** [Beyond Neyman-Pearson: e-values enable hypothesis testing with a data-driven alpha](https://arxiv.org/abs/2205.00901v3). It says: “With e-values it is straightforward, since they provide Type-I risk control in a generalized Neyman-Pearson setting with the decision task (a general loss function) determined post-hoc, after observation of the data”

**Sources:**

- [Peter Grünwald, Beyond Neyman-Pearson: e-values enable hypothesis testing with a data-driven alpha, arXiv:2205.00901v3 (2022)](https://arxiv.org/abs/2205.00901v3)

### Girsanov measure change gives explicit diffusion likelihood ratios

**Remember:** Shifting drift via the stochastic exponential turns diffusion hypothesis testing into an explicit likelihood ratio.

*True by definition.* Rank \#1757. MSC 62M02 (Markov processes: hypothesis testing), 60H10. arXiv math.PR, math.ST. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Girsanov's theorem characterizes equivalent changes of probability measure P ↦ Q on path space via the Doléans–Dade stochastic exponential Radon–Nikodym derivative, transforming a Brownian motion with drift into a Q-Brownian motion.

**Problem.** Two diffusions sharing the same diffusion coefficient σ(X<sub>t</sub>) induce equivalent path measures whose exact log-likelihood ratio is an Itô stochastic integral, making Neyman–Pearson tests and MLE for drift parameters explicit.

**How the definition helps.** Absolute continuity on path space reduces infinite-dimensional trajectory testing to an explicit quadratic-variation-normalized stochastic integral (our own). Verifying Novikov's condition so the stochastic exponential is a true martingale (not merely a local martingale) carries the hard analytic work (our own).

**Wikipedia:** [Girsanov theorem](https://en.wikipedia.org/wiki/Girsanov_theorem). It says: “The theorem plays a significant role in the general theory of stochastic processes, where it provides the key result that if Q is a measure being absolutely continuous with respect to P, then every P-semimartingale is also a Q-semimartingale.”

**Sources:**

- I. V. Girsanov, Theory Probab. Appl. 5 (1960)
- R. S. Liptser and A. N. Shiryaev, Statistics of Random Processes (1977)

### Replacing each forecast by its bin mean removes calibration loss

**Remember:** Splitting Brier score into calibration plus refinement lets running bin averages eliminate calibration penalty.

*Makes the theorem clean to state or prove.* Rank \#12313. MSC 62M20 (Inference from stochastic processes and prediction), 91A26. arXiv econ.TH, stat.ML. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Group the rounds into bins by forecast value. The Brier score is the average squared gap between forecast and outcome. The refinement score is the average squared deviation of each outcome from the mean outcome of its bin.

**Problem.** Take forecasts from a fixed finite set and outcomes, both in \[0,1\], and replace each forecast by the past mean outcome of its bin. After t rounds, the Brier score of the new forecasts is at most the original refinement score plus O((log t)/t).

**How the definition helps.** The Brier score splits into calibration plus refinement, so refinement is the best Brier score that one forecast per bin can reach (our own explanation). The new rule tracks each bin's mean outcome using past outcomes only, so it pays only a small learning cost. Theorem 3 bounds that cost by O((log t)/t). On a first visit to a bin, any forecast in \[0,1\] serves.

**Paper or page:** ["Calibeating": Beating Forecasters at Their Own Game](https://arxiv.org/abs/2209.04892v2). It says: “The Brier score is the sum of the calibration score and the refinement score”

**Sources:**

- [Dean P. Foster, Sergiu Hart, "Calibeating": Beating Forecasters at Their Own Game, arXiv:2209.04892v2 (2022); Theoretical Economics 18 (2023), 4, 1441-1474](https://arxiv.org/abs/2209.04892v2)

### Restricted isometry lets convex ℓ₁ minimization recover exact sparse signals

**Remember:** Near-isometry on 2s-sparse vectors lets convex ℓ₁ minimization recover exact s-sparse signals from few measurements.

*True by definition.* Rank \#2171. MSC 62R07 (Statistical aspects of big data and data science), 94A12. arXiv math.ST, cs.IT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A sensing matrix A satisfies the Restricted Isometry Property (RIP) of order s with constant δ<sub>s</sub> ∈ (0, 1) if (1 − δ<sub>s</sub>)‖x‖₂² ≤ ‖Ax‖₂² ≤ (1 + δ<sub>s</sub>)‖x‖₂² holds for every vector x with at most s nonzero entries.

**Problem.** Candès and Tao proved that when δ<sub>2s</sub> &lt; √2 − 1, solving tractable convex ℓ₁ minimization recovers every s-sparse signal exactly (and stably under noise) from only m = O(s log(d/s)) random linear measurements.

**How the definition helps.** Uniform near-orthogonality across all small coordinate subspaces ensures no sparse difference lies in the kernel of A, forcing the ℓ₁ cone to meet the affine measurement subspace uniquely at the true sparse vector (our own). Proving random Gaussian or Fourier matrices satisfy RIP with optimal m—while deterministic verification is NP-hard—carries the concentration work (our own).

**Wikipedia:** [Restricted isometry property](https://en.wikipedia.org/wiki/Restricted_isometry_property). It says: “In linear algebra, the restricted isometry property (RIP) characterizes matrices which are nearly orthonormal, at least when operating on sparse vectors. The concept was introduced by Emmanuel Candès and Terence Tao and is used to prove many theorems in the field of compressed sensing.”

**Sources:**

- E. J. Candès and T. Tao, IEEE Trans. Inform. Theory 51 (2005)

### Training-span compression makes Hilbert metric learning finite

**Remember:** Projecting a positive operator onto the span of training differences keeps all distances and makes learning finite.

*True by definition.* Rank \#12532. MSC 62R07 (Statistical aspects of big data and data science). arXiv stat.ML. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A learned metric on a real Hilbert space sets the squared distance of a difference v to ⟨v, Av⟩. Here A is a bounded self-adjoint operator that is strictly positive on nonzero vectors. The compression of A to the training span, which contains every training difference, sends each v there to the orthogonal projection of Av onto it.

**Problem.** For a loss depending only on training distances, the infimum over these operators equals the infimum on the training span. Every minimizer on the span extends to the whole space.

**How the definition helps.** Compression keeps every training distance, since projecting Av does not change its inner product with a training difference v (our own). Conversely, an admissible operator on the span extends to the whole space by acting as the identity on the orthogonal complement. So both searches reach the same loss values, and minimizers on the span extend.

**Paper or page:** [Representer Theorems for Metric and Preference Learning: Geometric Insights and Algorithms](https://arxiv.org/abs/2304.03720v2). It says: “And both solutions have the same optimal value.”

**Sources:**

- [Peyman Morteza (2025), Representer Theorems for Metric and Preference Learning: Geometric Insights and Algorithms](https://arxiv.org/abs/2304.03720v2)

### Bottleneck distance makes persistence diagrams Lipschitz-stable to data noise

**Remember:** Multiscale topological birth–death diagrams are Lipschitz-stable under data noise in bottleneck distance.

*Makes the theorem clean to state or prove.* Rank \#13287. MSC 62R40 (Topological data analysis). arXiv stat.TH, math.ST. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A persistence diagram encodes a nested filtration of simplicial complexes by the multiset of birth–death pairs (b, d) of homological features (plus the diagonal b = d); bottleneck distance is W<sub>∞</sub>(X, Y) = inf\_φ sup<sub>x</sub> ‖x − φ(x)‖<sub>∞</sub> over bijections φ.

**Problem.** By the stability theorem of Cohen-Steiner, Edelsbrunner, and Harer, perturbing a tame filtering function by at most ε in L∞ shifts its persistence diagram by at most ε in bottleneck distance.

**How the definition helps.** Adjoining the diagonal with infinite multiplicity lets short-lived noise features match cleanly to zero-persistence points without breaking bijections (our own). Interleaving the sublevel filtrations by ε then bounds every feature's birth and death shift by ε (our own).

**Wikipedia:** [Persistent homology](https://en.wikipedia.org/wiki/Persistent_homology). It says: “The bottleneck distance is a natural metric on the space of persistence diagrams given by W<sub>∞</sub>(X, Y) := inf<sub>φ: X → Y</sub> sup<sub>x ∈ X</sub> ‖x − φ(x)‖<sub>∞</sub>, where φ ranges over bijections. A small perturbation in the input filtration leads to a small perturbation of its persistence diagram in the bottleneck distance.”

**Sources:**

- D. Cohen-Steiner, H. Edelsbrunner, and J. Harer, Stability of Persistence Diagrams, Discrete Comput. Geom. 37 (2007) 103–120
